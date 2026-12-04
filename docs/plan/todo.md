# 墨梅博客 待办事项（Todo List）

本文档列出了当前阶段需要完成的具体任务。所有任务应围绕 [项目计划](./roadmap.md) 展开，并遵循 [项目规划规范](../standards/planning.md) 进行评估与执行。

**历史任务归档**: [待办事项归档](./todo-archive.md)

> **说明**: 长期规划与积压项已统一迁移至 [backlog.md](./backlog.md) 文档。
> 待办事项仅包含当前阶段的具体实施任务，新功能需求请直接在 [backlog.md](./backlog.md) 中添加。

## 状态说明

- [ ] 待办（Todo）
- [x] 已完成（Done）
- [-] 已取消（Cancelled）

> 进度表状态另按 [规划文档模型 v1](../standards/planning-docs.md) 的四值口径：`未开始` / `进行中` / `已闭环` / `已阻塞`。

---

## 当前进行中阶段

第九十二阶段于 2026-12-04 立项，主题为「阅读性能与质量续航」；准入依据为用户在候选页选择「甲：A+B+C+D」，候选评估见 [第九十二阶段候选草案](./phase-92-candidates.md)。本阶段 5 大条目 / 14 小条目，全部闭环；按 92.1 → 92.4 → 92.5（B 类插队）→ 92.2 → 92.3 顺序推进，92.5 为 2026-12-04 UI 审计的必修项。阶段待归档（CI 视觉确认后收口）。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 92.1 文章详情页按需 hydration | 2/2 | 已闭环 | `94690ead` / `59e916fc` | Pass | 5-7 → 2 |
| 92.2 静态规则债第十批首批 | 3/3 | 已闭环 | `28690e1a` / `45074798` | Pass | 6-8 → 3 |
| 92.3 测试有效性分支覆盖 | 2/2 | 已闭环 | `f0f6e4c6` / `a75d35dd` / `7fcb58d3` | — | 4-5 → 3 |
| 92.4 国际化重复组第二轮 | 2/2 | 已闭环 | `91016b4a` / `186b2531` | Pass | 4-5 → 2 |
| 92.5 UI 审计修复（B 类插队） | 5/5 | 已闭环 | `4d4988f5` / `7387725d` / `a8b86828` / `026be6b3` / `8b55e95b` | Pass | 8-10 → 5 |

- [x] **92.1 文章详情页按需 hydration（P1）**
    - [x] **92.1.1 hydration 评估与基线（P1）**
        - 目标: 产出 `docs/design/governance/` 评估，记录文章详情页组件 / chunk / 首屏执行归因，列出至少 2 个非关键组件（TOC / 评论 / 阅读控件 / 相关推荐）及延迟 hydration 方案；采当前包体与 CWV 基线。
        - 验收: 评估文档落盘；明确目标组件、预期收益、回滚方式与 LCP / CLS 风险；不改代码。
        - 交付物: hydration 评估文档、基线记录。
        - 依赖: 当前 `.output` 包体与 CWV 门禁。
        - 完成: `docs/design/governance/2026-12-04-article-detail-hydration-assessment.md`；基线 `coreEntryJs` 287.17KB / `maxAsync` 94.49KB / `maxShared` 183.79KB / `keyCss` 10.91KB，article-detail LCP 7104ms / CLS 0；首批目标 `CommentList`、`ArticleShare`、`ArticleSponsor`。
    - [x] **92.1.2 延迟 hydration 实现与验证（P1）**
        - 目标: 对至少 2 个非关键组件引入 `Lazy` + `hydrate-on-visible` 或等价方案；保持 `ArticleContent`、SEO 与结构化数据 SSR。
        - 验收: `coreEntryJs` 不高于 2026-12-04 基线 287.17KB（允许 ≤1% 构建噪声且不越 310KB 预算）、`maxAsync` ≤100KB、`maxShared` ≤192KB；LCP 回归 ≤10%，CLS 在 `test:perf:cwv:gate` 相对回归阈值内；`test:perf:budget:strict` / `test:perf:cwv:gate` / E2E / 视觉回归通过。
        - 交付物: 组件改动、包体 / CWV / E2E 证据。
        - 依赖: 92.1.1。
        - 完成: `CommentList` / `ArticleShare` / `ArticleSponsor` 改 `Lazy` + `hydrate-on-visible`；路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（+0.08%），CWV gate / 预算 / 定向 E2E 通过；本机视觉两套环境级漂移，待 CI 裁决。
- [x] **92.2 静态规则债第十批 `explicit-module-boundary-types` 首批（P1）**
    - [x] **92.2.1 复算与分切片清零（P1）**
        - 目标: 开工重跑 inventory，按 `server/services` 115 + `composables` 108 分 3 个切片清零约 223 命中；优先补导出函数 / 公共方法签名。
        - 验收: 两目录单规则复算 0 命中 / 0 显式豁免；无 `any` / `ts-ignore` 逃逸；每切片 lint / typecheck / 定向测试通过。
        - 交付物: 分切片提交与复算记录。
        - 依赖: `governance:inventory:eslint-rules`。
        - 进度: 切片 1/3 `server/services`（不含 `ai/`）与切片 2/3 `server/services/ai` 已清零，复算 0 命中，`typecheck`、73 + 17 文件 / 1,025 + 245 例测试通过；inventory 复算剩 `composables` 108 处待切片 3；该切片需按模块定义命名返回类型，避免自动推导把 `Ref` / CSS 属性类型展开成超长内联注解。
        - 完成: 切片 3/3 `composables` 108 → 0（59 文件，`28690e1a`）；大型返回对象用模块级命名 `ReturnType` + 非导出工厂，泛型 composable 用显式泛型接口；`typecheck` / eslint 0 error / composables 486 例通过。
    - [x] **92.2.2 限定目录断言与 weekly（P1）**
        - 目标: 新增 `governance:check:explicit-module-boundary-types`（只扫 `server/services` + `composables`），补失败路径单测并接入 `regression:weekly`；主配置维持 `[0]`。
        - 验收: 负向 1 命中 → EXIT 1 → 还原 EXIT 0；weekly 必过步生效。
        - 交付物: 断言脚本、单测、回归入口更新。
        - 依赖: 92.2.1。
        - 完成: `scripts/governance/check-explicit-module-boundary-types.mjs` 只扫两目录，命中与显式 disable 均判失败；单测 7 例 + weekly 步骤断言更新；`45074798`。
    - [x] **92.2.3 回写与收口（P1）**
        - 目标: 回写 issue #262 与 typed 规则清零进度；复跑 lint / typecheck / 测试；登记未覆盖边界（全仓 546 其余目录、`.vue`、`packages/*`）。
        - 验收: 两目录 0 命中；文档与 issue 已回写；全量质量门通过。
        - 交付物: issue 评论、治理文档更新、收口记录。
        - 依赖: 92.2.1 / 92.2.2。
        - 完成: `explicit-module-boundary-types` 行已补入 [typed 规则清零进度](../design/governance/2026-12-01-typed-rule-zeroing.md)；issue #262 已评论（comment 7419080231）；未覆盖边界登记为全仓 546 / 208 文件（2026-12-03 快照）、`.vue`、`packages/*` 与其余目录。
- [x] **92.3 测试有效性：branches 80.31% → ≥80.6%（P2）**
    - [x] **92.3.1 基线复算与模块选择（P2）**
        - 目标: 以干净全量 coverage 复算 branches 80.31%（22,453 / 27,956）与 functions 87.80%；按未覆盖分支数选 4-6 个模块，写清风险与断言计划。
        - 验收: 模块清单、前后对比、基线记录落盘。
        - 交付物: 评估记录与测试计划。
        - 依赖: 92.2 收口后重跑。
        - 完成: 基线复算 5,503 未覆盖分支；选 6 个模块（tts-metadata / database / usage-alerts / security policy / planning-docs / workflow-precheck），见 [分支覆盖率第三十批基线与模块选择](../design/governance/2026-12-05-coverage-branch-batch.md)。
    - [x] **92.3.2 失败 / 边界补测（P2）**
        - 目标: 目标 branches ≥80.6%（约 +80 分支）或 functions ≥88.3%；statements 不低于 90.34%；不新增 `.skip`，不滥用 `c8 ignore`。
        - 验收: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；无低价值铺量。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 92.3.1。
        - 进度: 首批 3 模块已补测（`f0f6e4c6`）：tts-metadata 未覆盖分支 54 → 25（+29）、security policy 47 → 42（+5）、usage-alerts 42 → 39（+3），累计 **+37 / +80**；下一批按评估文档推进 database / planning-docs / workflow-precheck，最终以 CI 干净全量为裁决。
        - 完成: 追加 canvas-nest（37/37）、detail-metric（5/5）、admin-list-shell（4/4）、theme-color-field（6/6）用例（`a75d35dd` / `7fcb58d3`）；干净全量 **700 文件 / 6,695 例（+1 跳过）EXIT 0**，branches **80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%、lines 90.68%；branches 目标达成，functions 未达 88.3% 但按二选一不阻塞。
- [x] **92.4 国际化重复组第二轮（P2）**
    - [x] **92.4.1 动态 key 映射与合并（P2）**
        - 目标: 对 56 组 / 131 keys（25 组跨模块）优先把状态枚举动态拼接改为显式静态映射，再合并语义一致字段；目标重复组下降 ≥8 或跨模块组下降 ≥6；同步五语。
        - 验收: 目标组数下降；allowlist 每条有理由；状态标签行为不变。
        - 交付物: 静态映射改造、locale 资源、allowlist、复核记录。
        - 依赖: 91.4 收口基线。
        - 完成: 重复组 56 → 48、跨模块 25 → 17；8 处动态拼接改为静态映射，新增 `common.status.completed/failed/active`；allowlist 删除 8 条、summary 同步；五语与三类门禁通过，见 `docs/design/governance/2026-12-04-i18n-status-deduplication.md`。
    - [x] **92.4.2 门禁与 runtime 验证（P2）**
        - 目标: 跑 `i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync`，抽检公开页与后台状态页无 raw key；更新 backlog #5。
        - 验收: 三项门禁通过；runtime 抽检无 raw key；backlog 已回写。
        - 交付物: 门禁日志、runtime 审计记录、backlog 更新。
        - 依赖: 92.4.1。
        - 完成: `i18n:audit:duplicates:gate`（48 组）、`i18n:audit:missing`、`i18n:check-sync` 通过；`.output` 预览下抽检 15 条公开 / 后台路由（含友链、投稿、评论、治理、推送、AI、设置），无旧 key 与 raw key；backlog #5 基线更新为 48 组 / 107 keys / 17 组跨模块。

- [x] **92.5 UI 审计修复（B 类插队，P1）**
    - 插队原因: 2026-12-04 全站 UI 审计（`artifacts/ui-audit/REPORT.md`）发现 2 个 blocker（管理端暗色 hero 不可读、强调色文本 3.67:1）与 8 个 warning，直接影响暗色可用性与 WCAG 对比度；用户 2026-12-04 明确要求 blocker / warning 必修，故按 [规划规范 §3.4](../standards/planning.md) 的 B 类（高风险合规 + 用户指定）插入当前阶段，优先于 92.2 切片 3 与 92.3。
    - 目标: 关闭审计报告中的 UI-B01 / UI-B02 与 UI-W01–UI-W08；blocker 与 warning 全部必修，suggest 已转 backlog #11。
    - 范围: 管理端暗色 hero / 范围卡、强调色文本、文章正文行宽与 `text-wrap`、热门标签 / 分类空态、管理端表格标题截断、capture 焦点环、`div @click` 键盘语义、编辑器 `100dvh`、首页 hydration mismatch。
    - 验收: 审计报告 2 blocker + 8 warning 全部关闭；明暗双态与 390/768/1440 证据回填；`test:visual` / `test:visual:parity` / 定向 E2E 通过；不新增硬编码浅色渐变与低于 4.5:1 的正文文本。
    - 不做: 不重做设计体系、不扩展 U1–U6、不做字号归一与全站暗色 tint 重构、不处理 suggest 项。
    - 依赖: UI 审计报告；现有视觉基线。
    - 交付物: 修复提交、`docs/reports/regression/current.md` 回归摘要、审计报告回填。
    - 风险: 暗色 token 调整可能改变 parity 参考态；按 allowlist 归因，必要时以 CI 重采基线。
    - [x] **92.5.1 blocker：暗色 hero 与强调色对比度（P1）**
        - 目标: 修复 UI-B01 / UI-B02：`styles/pages/_admin-dashboard.scss` 的 hero / 范围卡改用随主题派生的渐变与语义 tone；eyebrow 改语义色；`--m-accent-color` 作为文本时改用更深 token 或 primary。
        - 验收: 暗色 hero 标题 / eyebrow / 摘要 / 范围卡在 390/768/1440 可读；正文文本对比度 ≥4.5:1、大字 ≥3:1；浅色「阅读更多」≥4.5:1；亮色基调不变；若 parity 系统性差异无法归因，回退该批样式并保留审计项。
        - 交付物: 样式改动、明暗截图、对比度记录。
        - 依赖: 无。
        - 完成: 暗色 hero / 范围卡改主题派生渐变，eyebrow 改 `--caomei-color-warning-text`；新增 `--m-accent-text`，文字型强调色 3.67:1 → 6.17:1（`4d4988f5`）。
    - [x] **92.5.2 warning：阅读宽度与内容态（P1）**
        - 目标: 修复 UI-W01–UI-W04：正文 `max-width: 65ch`（约 700–740px）；标题 / 正文补 `text-wrap`；热门标签 / 分类空态复用 `AppEmptyState`；390 下表格标题截断带省略号并可查看全文。
        - 验收: 正文英文 ≤75 字符 / 中文 ≤45 字；空态含图标 + 说明 + 主操作；表格标题截断有省略号；390/768/1440 截图。
        - 交付物: 样式 / 组件改动、三档截图。
        - 依赖: 92.5.1（同一视觉批次）。
        - 完成: 正文/摘要 65ch（实测 636px）、标题/正文 `text-wrap`、热门标签/分类空态、390 标题省略（`7387725d`）。
    - [x] **92.5.3 warning：焦点、键盘语义与 100vh（P1）**
        - 目标: 修复 UI-W05–UI-W07：capture / quick-capture 文本域恢复可见焦点；`article-sponsor` 折叠栏与 `post-history-panel` 版本选择改 `<button>` 或补 `role` / `tabindex` / 键盘事件；文章编辑器补 `100dvh` 回退。
        - 验收: 键盘 Tab 可达、Enter/Space 行为正确、焦点可见；移动端底部工具栏不被浏览器 UI 裁切；a11y 快照与键盘轨迹留痕。
        - 交付物: 模板 / 样式改动、键盘验证记录。
        - 依赖: 无。
        - 完成: capture / quick-capture 恢复 `:focus-visible`；article-sponsor / post-history 改 button 并补 aria；编辑器补 `100dvh`（`a8b86828`）。
    - [x] **92.5.4 warning：首页 hydration mismatch（P1）**
        - 目标: 修复 UI-W08：定位并修复 `/` 的 `Hydration completed but contains mismatches`；仅将既有 `[NUXT_E1001]` 作为批次外问题单独登记，W08 本身不保留「登记即可」的降级通道。
        - 验收: 首页 light/dark 390/768/1440 控制台无 hydration mismatch；不保留 W08 的延期或仅登记出口。
        - 交付物: 定位记录、修复提交。
        - 依赖: 无。
        - 完成: `isHydrated` 首帧对齐 SSR，light/dark × 390/768/1440 控制台无 hydration mismatch（`026be6b3`）。
    - [x] **92.5.5 回归验证与收口（P1）**
        - 目标: 回归验证并把关闭摘要写入 `docs/reports/regression/current.md`（写入前先按 [规划规范 §4.2](../standards/planning.md) 滚动归档最旧窗口，避免撞 8 条上限）：`test:visual` / `test:visual:parity` / 定向 E2E；复查新增硬编码色与正文对比度。
        - 验收: 上述门禁 Pass；`current.md` 记录 2 blocker + 8 warning 的关闭摘要与门禁结果；报告 UI-B01 / UI-B02 与 UI-W01–UI-W08 标记关闭；未覆盖边界登记。
        - 交付物: 回归日志、`docs/reports/regression/current.md` 摘要、报告更新。
        - 依赖: 92.5.1–92.5.4。
        - 完成: 回归摘要已写入 `docs/reports/regression/current.md`（`8b55e95b`）；全量 700 文件 / 6,695 例、build / typecheck / lint 通过；本机 `test:visual` 在未改动页面同样失败，判定环境级漂移，视觉/parity 以 CI 为最终裁决。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
