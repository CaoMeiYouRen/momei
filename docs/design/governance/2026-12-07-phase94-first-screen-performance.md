# 94.1.1 首页首屏性能归因（2026-12-07）

> 对应第九十四阶段 94.1.1：在改动任何首屏行为前，先定位 CLS / LCP 的真实来源，并给出可验证的修复候选与回滚边界。正式规划见 [项目计划](../../plan/roadmap.md)，候选评估见 [第九十四阶段候选草案](../../plan/phase-94-candidates.md)。

## 1. 结论摘要

- 首页 Lighthouse `performance` 的主要短板是 **CLS ≈0.33–0.38**，而不是 TBT（桌面 0ms）或服务端响应（TTFB 0ms）。
- 5 条 layout-shift 全部指向 `section.newsletter`，但根因不在订阅表单本身，而是两段布局变化叠加：
    1. **延迟区段在约 530ms 插入到订阅区上方**，把订阅区整体下推约 264px；
    2. **订阅区占位高度 13rem（208px）与最终表单约 289px 不一致**，懒加载后高度跳变。
- FCP 与 LCP 同为 **2.3s**，属于首次绘制资源 / 解析受限；当前首屏 JS 约 299KB、CSS 约 110KB（12+ 文件）、未使用 JS 约 306KB。若 CLS 修复后 Perf 仍未达 70，再评估关键路径收敛。
- 推荐修复顺序：**F2 订阅占位高度对齐 → F3 latest 骨架服务端化 → F1 延迟区段稳定壳层**；三者均为布局稳定性改动，不改变数据加载策略与 SEO 语义。

## 2. 基线（2026-12-07 本机，3 次中位数）

| 页面 | Perf | LCP | CLS | TBT | 备注 |
| :--- | ---: | ---: | ---: | ---: | :--- |
| 首页（desktop） | **55** | 2.41s | **0.329** | 0ms | 单次 Run 1 受外链影响 LCP 14.2s，已按中位数剔除 |
| 文章详情（desktop） | 64 | 2.72s | 0.042 | 121ms | 对照页 |
| 分类 / 标签 / 归档（desktop） | 73 | 2.26s | 0.000 | 0–1ms | 对照页，CLS 为 0 |
| 首页（mobile） | **39** | 2.41s | **0.351** | 2565ms | TBT 受共享主机负载影响 |
| 分类 / 归档（mobile） | 57 / 72 | 2.26s | 0.052 / 0.000 | 2433 / 1089ms | CWV 门禁因 TBT 环境抖动失败 2 项 |

- 桌面门禁：**PASS**（首页 LCP / CLS / TBT 已登记环境豁免，performance 分数下限 35）。
- 移动门禁：**FAIL 2 项**（`categories` / `archives` 的 TBT 超绝对上限），与 2026-12-01 已记录的共享主机 TBT 抖动一致，不以本机结论判定应用回归。
- 证据：`.lighthouseci/cwv-desktop.json`、`.lighthouseci/cwv-mobile.json`、`artifacts/perf/lhci-home/`、`artifacts/perf/cls-entries.json`、`artifacts/perf/cls-0.5s.png` ~ `cls-6.0s.png`（artifacts 为 gitignore）。

## 3. 归因证据

### 3.1 Lighthouse layout-shifts

单次首页采集（desktop）CLS **0.3815**，共 5 条 layout-shift，`node` 全部为：

```text
div.layout-default > main.layout-default__main > div.home-page > section.newsletter
```

| # | shift score |
| :--- | ---: |
| 1 | 0.1198 |
| 2 | 0.0965 |
| 3 | 0.0712 |
| 4 | 0.0665 |
| 5 | 0.0275 |
| **合计** | **0.3815** |

### 3.2 Playwright `layout-shift` 逐条来源（desktop 1440×900）

探针脚本在 `addInitScript` 中注册 `PerformanceObserver({ type: 'layout-shift', buffered: true })`，总 CLS **0.2331**（与 Lighthouse 的差异来自采集时机与模拟节流，不改变来源判断）：

| 时间 | shift | 主要来源与位移 |
| ---: | ---: | :--- |
| 530ms | 0.1094 | `section.newsletter` y 352 → 616（+264px）；`section.about-preview` 被推出视口；header nav 轻微位移 |
| 555ms | 0.0235 | `section.newsletter` 高度 272 → 64；`about-preview` 从 0 变为 y=808 |
| 568ms | 0.0178 | `about-preview` 高度 92 → 188；`newsletter` y 712 → 616 |
| 584ms | 0.0824 | `newsletter` 高度 64 → 289；`about-preview` y 712 → 707 |

### 3.3 代码路径

- `pages/index.vue`：`shouldHydrateSecondarySections` 初值为 `false`；`onMounted` 中 `runWhenIdle(revealSecondarySections, { timeout: 5000, fallbackDelay: 2200 })` 触发后，近期热门 / 全站热门 / 外链动态三个 `section` 才进入 DOM，且位于订阅区之前。
- `pages/index.vue`：订阅区未水合时渲染 `.newsletter__placeholder`，`min-height: 13rem`（208px）；`LazySubscriberForm` 水合后实际高度约 289px（18rem 量级）。
- `pages/index.vue`：latest 区段使用 `useAppFetch(..., { lazy: true, server: false })`，首屏先渲染空的 `.posts-grid`（`v-if="!isHydrated"`），再替换为骨架 / 卡片；本次 trace 未把 latest 列为主要来源，但同属潜在位移点，应一并加固。
- `app.vue`：服务端 `await initializeAppSettings()` 拉取主题与站点配置；本次 TTFB 为 0ms、FCP=LCP=2.3s，说明当前首屏瓶颈不是 SSR 设置阻塞，而是 CSS / JS 资源与解析。设置加载改造不在本批优先项。

## 4. 修复候选

### F1：延迟区段稳定壳层（推荐）

- 做法：三个延迟区段在首屏即渲染容器与骨架卡片（服务端可见），仅把数据请求与交互水合延后；骨架高度与真实卡片一致，空数据时按区段整体折叠并保留占位。
- 预期：消除 530ms 的 +264px 下推（约 0.109 shift）。
- 风险：空数据折叠仍可能产生位移；需要按 390 / 768 / 1440 三档校准骨架高度；视觉参考态可能变化。
- 回滚：恢复 `v-if="shouldHydrateSecondarySections"` 门控即可。

### F2：订阅占位高度对齐（推荐，低风险）

- 做法：把 `.newsletter__placeholder` 的 `min-height` 从 13rem 调到与表单一致（桌面约 18rem，移动端按实测），或直接渲染表单壳层。
- 预期：消除 555–584ms 的 272→64→289 高度跳变（约 0.123 shift）。
- 风险：不同断点表单高度不同，需用 `clamp()` / 断点值校准；空态与错误态高度需复核。
- 回滚：恢复 13rem。

### F3：latest 区段骨架服务端化（推荐，低风险）

- 做法：首屏不再渲染空 `.posts-grid`，改为服务端渲染 3 张固定尺寸骨架卡片；水合后替换为真实卡片。
- 预期：消除 latest 区段的潜在位移，改善感知速度；不改变 `server: false` 的数据策略。
- 风险：骨架与真实卡片高度不一致时仍会位移；需复用现有 `post-card-skeleton` 尺寸。
- 回滚：恢复空占位。

### F4：FCP / LCP 关键路径收敛（条件触发）

- 做法：若 CLS 修复后 Perf 仍 <70，再评估关键 CSS 内联、非首屏组件 CSS / JS 延迟、入口包体拆分。
- 约束：`coreEntryJs` 当前 299.38 / 310KB、`maxAsync` 94.49 / 100KB，余量有限；任何拆分须先过 `test:perf:budget:strict`。
- 不在本批优先：FCP=LCP=2.3s 且 TTFB=0ms，CLS 是更高性价比的分数杠杆。

## 5. 94.1.2 / 94.1.3 范围建议

- 94.1.2：F2 + F3 先行（改动面小、可独立回滚），复测；若 CLS 仍 >0.10，再落 F1 壳层。
- 94.1.3：复测桌面 / 移动 3 次中位数；CLS ≤0.10 为硬门槛，桌面 Perf ≥70 与移动 Perf ≥60 至少达成其一；未达再触发 F4，且必须保留包体预算。

## 6. 验证与回滚

- 指标：`pnpm test:perf:cwv:gate`（桌面）与 `pnpm test:perf:cwv:mobile`（移动），3 次中位数；CI `Build & Lighthouse` 为最终裁决。
- 归因复核：Playwright `layout-shift` 探针前后对比，位移条目数应下降且无新增来源。
- 视觉：`pnpm test:visual` 与 `pnpm test:visual:parity`；骨架高度调整需附 390 / 768 / 1440 截图。
- 包体：`pnpm test:perf:budget:strict` 不退化。
- SEO：首页 SSR HTML 仍包含标题 / 描述 / canonical；不因骨架化移除可索引内容。
- 回滚：按 F1 / F2 / F3 各自独立回退；指标回落到本文件基线即视为回滚完成。

## 7. 未覆盖边界

- 本机 Lighthouse 受共享主机负载影响，移动 TBT 波动大；移动门禁失败 2 项为环境抖动，非应用回归。
- 外链统计脚本不可达时首页 LCP 会被抬到 13–14s 量级，已由环境豁免处理；本文件不据此判定应用性能。
- latest 区段 CSR 的 SEO 取舍沿用 2026-09-03 记录，本批不改数据加载策略。
- 未覆盖：真实 Vercel 边缘缓存 / 冷启动场景；如需评估，另立专项。
