# 文章详情页按需 hydration 评估与基线（2026-12-04）

第九十二阶段条目 92.1.1 的事实源。本批只做评估，不改页面代码；实现与实测见后续 92.1.2。

## 1. 结论摘要

- 文章详情页 `pages/posts/[id].vue` 当前把目录、阅读控件、分享、赞助、订阅、评论与相关推荐放在同一路由 chunk 内一次性 hydration；其中 **评论 / 分享 / 赞助** 均位于正文之后，首屏不可见，适合 `Lazy` + `hydrate-on-visible`。
- **目录（`TableOfContents`）与正文（`ArticleContent`）共享 markdown-it 渲染栈**，正文必须保持 SSR / 首屏 hydration，目录不是拆包收益点；本批不延迟目录。
- **阅读控件（`ReaderControls`）会恢复用户持久化的阅读模式**（`use-reader-mode` 在组件 `onMounted` 中应用 `body` 类与 CSS 变量）。延迟 hydration 会让已启用阅读模式的用户出现样式闪回，列为保留项，不进入首批。
- 首批选择 **`CommentList`、`ArticleShare`、`ArticleSponsor`** 三个非首屏组件，满足“至少 2 个”的验收下限，并保留按组件独立回退能力。

## 2. 基线口径与采集结果（2026-12-04）

| 指标 | 实测 | 配额 | 余量 | 采集方式 |
| :--- | ---: | ---: | ---: | :--- |
| `coreEntryJs` | 287.17KB | 310KB | 22.83KB / 7.4% | `pnpm test:perf:budget`（`.output` 产物，gzip level 9） |
| `maxAsyncChunkJs` | 94.49KB（`gfK6PfEd.js`） | 100KB | 5.51KB | 同上 |
| `maxSharedChunkJs` | 183.79KB（`DSqX67NI.js`） | 192KB | 8.21KB | 同上 |
| `keyCss` | 10.91KB | 14KB | 3.09KB | 同上 |
| `prIncrementJs` | −7.26KB | 20KB | — | 同上 |

CWV 基线取 `.github/perf/cwv-baseline.json`（2026-11-27 桌面 prod，3 次采样中位数）：

| 页面 | LCP | CLS | TBT |
| :--- | ---: | ---: | ---: |
| `article-detail` | 7104ms | 0 | 0ms |

本机 CWV 受外链可达性影响，按 [性能规范 §4](./../../standards/performance.md) 以 CI 为最终裁决；本表用于 92.1.2 的“相对回归 ≤10% / 门禁阈值内”对照。

## 3. 组件与 chunk 归因

### 3.1 页面组件清单（`pages/posts/[id].vue`）

| 组件 | 位置 | 首屏可见 | 客户端职责 | 归因 |
| :--- | :--- | :---: | :--- | :--- |
| `ArticleContent` | 正文 | 是 | markdown 渲染、代码复制、表格增强、图片灯箱 | 保留，必须 SSR |
| `TableOfContents` | 侧栏 | 桌面是 / 移动否 | 二次 markdown 解析生成标题、锚点滚动 | 保留（共享 markdown-it，非收益点） |
| `PostTocDrawer` | 标题下方 | 移动是 | 目录抽屉 | 保留（依赖目录） |
| `ReaderControls` | 浮动控件 | 是 | 阅读模式设置、持久化恢复 | 保留（样式闪回风险） |
| `CommentList` | 页脚 | 否 | 拉取评论、回复、表单 | **首批延迟** |
| `ArticleShare` | 页脚 | 否 | 分享面板、复制链接、二维码 | **首批延迟** |
| `ArticleSponsor` | 页脚 | 否 | 社交 / 赞助链接、二维码 | **首批延迟** |
| `SubscriberForm` | 页脚 | 否 | 订阅表单 | 已是独立 chunk（`BAk0YW7n.js` / `BI49-jep.js`），本批不重复处理 |
| 相关推荐 / 上下篇 | 页脚 | 否 | 纯 SSR 链接，无客户端状态 | 无需 hydration 改造 |
| `AdPlacement` | 侧栏 / 正文 | 部分 | 广告位加载 | 不在本批范围（第三方脚本时序敏感） |

### 3.2 chunk 归因

- 文章详情路由 chunk：`Brbf8LWJ2.js`，**56,690 B 原始 / 17,354 B gzip**。`CommentList`、`ArticleShare`、`ArticleSponsor`、`ReaderControls`、`TableOfContents` 的模板字符串均命中该 chunk，说明它们同属路由 chunk 的首屏 hydration 面。
- 共享 markdown 渲染栈：`DSqX67NI.js`，**634,228 B 原始 / 183.79KB gzip**，即 `maxSharedChunkJs` 的 183.79KB；由 `ArticleContent` 与 `TableOfContents` 共同消费，属 `maxShared` 预算内的既有基线，本批不拆。
- 入口 chunk 由 `test:perf:budget` 的 manifest 口径统计（287.17KB）；路由 chunk 不计入 `coreEntryJs`，延迟 hydration 的直接收益体现在**路由 chunk 的首屏执行量与主线程占用**，而非入口字节下降。

> 归因方式：`.output/public/_nuxt` 产物内按组件模板唯一字符串反查 chunk，再以 `gzip -9` 复算。未使用 `nuxi analyze`，避免为评估额外引入构建；逐组件拆分后的真实字节以 92.1.2 构建产物为准。

## 4. 延迟 hydration 方案

### 4.1 选型

```vue
<LazyCommentList v-if="!post.locked" :post-id="post.id" hydrate-on-visible />
<LazyArticleShare v-if="!post.locked" ... hydrate-on-visible />
<LazyArticleSponsor v-if="!post.locked" ... hydrate-on-visible />
```

- 使用 Nuxt 内置 `Lazy` 前缀 + `hydrate-on-visible`（默认 IntersectionObserver 进入视口触发），组件仍由 SSR 输出静态结构，SEO 与首屏布局不变。
- 评估过 `hydrate-on-idle` / `hydrate-on-interaction`：评论与分享属滚动到达型内容，`visible` 与用户意图最匹配；`idle` 会在首屏空闲时提前加载，收益被削弱。
- 不引入 `defineLazyHydrationComponent` 自定义包装，避免新增抽象；先用框架指令验证收益。

### 4.2 预期收益

- 移出首屏 hydration 面的是三个页脚组件的模板与交互逻辑；评论组件含表单、列表与请求触发，是三者中最大的一块。
- 由于路由 chunk 仅 17.35KB gzip，预期收益为**首屏主线程执行量下降**与评论请求延后到接近视口，而非 `coreEntryJs` 大幅下降；92.1.2 以 `coreEntryJs` 不高于 287.17KB（≤1% 噪声且不越 310KB）、`maxAsync` ≤100KB、`maxShared` ≤192KB 作为硬门禁。

### 4.3 风险与控制

| 风险 | 表现 | 控制 |
| :--- | :--- | :--- |
| LCP 回归 | 延迟 hydration 不应影响正文与首屏；若组件占位改变布局可能间接影响 | 保持 SSR 输出；`test:perf:cwv:gate` 相对基线 ≤10% 且门禁阈值内 |
| CLS | 评论 / 分享 / 赞助区域占位高度变化 | 组件外层沿用现有页脚布局；视觉回归对照 32 张基线 |
| 交互延迟 | 滚动到评论区才水合，首次点击前可能有极短窗口 | `hydrate-on-visible` 默认提前量足够；E2E 覆盖评论加载与分享按钮 |
| 水合不匹配 | `Lazy` 组件 SSR 与客户端激活边界 | 仅对无首屏副作用的展示型组件启用；保留逐组件回退 |
| 阅读模式闪回 | 阅读控件延迟恢复持久化设置 | 本批不延迟 `ReaderControls` |

## 5. 回滚边界

- 按组件独立回退：删除对应 `Lazy` 前缀与 `hydrate-on-visible` 即恢复原行为，不涉及数据或接口。
- 若任一组件导致 LCP / CLS / 视觉回归，先回退该组件，保留其余组件收益；全部回退即回到 2026-12-04 基线。
- 不调整包体 / CWV / 视觉 / 覆盖率阈值来“变绿”。

## 6. 验证矩阵（92.1.2 执行）

| 检查 | 命令 | 判定 |
| :--- | :--- | :--- |
| 包体预算 | `pnpm test:perf:budget:strict` | Pass；`coreEntryJs` ≤287.17KB + 1% 噪声且 ≤310KB |
| CWV | `pnpm test:perf:cwv:gate` | 相对基线 LCP ≤10%，CLS 在阈值内 |
| 单元 / 组件 | `pnpm exec vitest run components/comment-list.test.ts components/article-share.test.ts components/article-sponsor.test.ts`（按实际文件） | 全绿 |
| E2E | 文章详情相关 Playwright 用例 | 评论加载、分享、赞助交互可用 |
| 视觉 | `pnpm test:visual` 定向文章详情页 | 与既有基线一致 |

## 7. 本批非目标

- 不延迟 `ArticleContent`、SEO / 结构化数据、首屏元信息。
- 不改造目录的 markdown 解析链路，不拆 markdown-it 共享栈。
- 不调整广告位加载时序，不新增第三方依赖。
- 不放宽任何包体、CWV、视觉或覆盖率阈值。

## 8. 实施结果（92.1.2，2026-12-04）

### 8.1 改动

`pages/posts/[id].vue` 将三个页脚组件改为 Nuxt 内置按需 hydration：

- `LazyCommentList` + `hydrate-on-visible`
- `LazyArticleShare` + `hydrate-on-visible`
- `LazyArticleSponsor` + `hydrate-on-visible`

`ArticleContent`、`TableOfContents`、`ReaderControls`、SEO / 结构化数据与正文 SSR 均未改动。

### 8.2 构建产物

| 指标 | 改动前 | 改动后 | 判定 |
| :--- | ---: | ---: | :--- |
| 文章详情路由 chunk | 56,690 B 原始 | 36,613 B 原始 | −20,077 B；评论 / 分享 / 赞助拆为 11,445 + 5,261 + 5,259 B 异步 chunk |
| `coreEntryJs` | 287.17KB | 287.39KB | +0.22KB（0.08%，≤1% 噪声，≤310KB） |
| `maxAsyncChunkJs` | 94.49KB | 94.49KB | 不变，≤100KB |
| `maxSharedChunkJs` | 183.79KB | 183.79KB | 不变，≤192KB |
| `keyCss` | 10.91KB | 10.91KB | 不变，≤14KB |

### 8.3 浏览器实测（本地 `.output` + Chromium，1440×900）

- 首屏未滚动时：`.comment-system` 已由 SSR 输出，仍为 loading 占位；`/api/posts/<id>/comments` 请求数 = 0。
- 滚动进入评论区后：评论组件水合，请求数 = 1，loading 结束并进入空列表态。
- 分享组件：滚动到视口后点击主按钮，`article-share__dialog` 可见；`article-share__title` 计算样式 `font-size: 20px` / `color: rgb(15, 23, 42)`。
- 赞助组件：当前测试库唯一公开文章的作者未配置社交 / 赞助链接，`v-if` 不渲染，无法做点击取证；由组件单测（`components/article-sponsor.test.ts`）与类型检查覆盖，SSR 逻辑未改。
- 截图：`artifacts/review-gate/2026-12-04-92.1.2-before-scroll.png`、`2026-12-04-92.1.2-after-scroll.png`。

### 8.4 门禁与已知环境偏差

| 检查 | 结果 |
| :--- | :--- |
| `pnpm test:perf:budget` | Pass（见 §8.2） |
| `pnpm test:perf:cwv:gate`（`CHROME_PATH` 指向 Playwright Chromium） | Pass；article-detail LCP 2.74s / CLS 0.030 / TBT 39ms（本机网络恢复后的水位，门禁 5 页面全过） |
| E2E `tests/e2e/posts.e2e.test.ts` | 2 passed |
| 组件测试 comment-list / article-share / article-sponsor | 28 passed（7 文件） |
| `pnpm test:visual` | 25/37 失败，全部为 admin / installation 页面，差异比例约 1%，与本改动无交集 |
| `pnpm test:visual:parity` | 82/83 失败（含未受影响的首页、列表、后台路由），post-detail 未归因差异 0.318% / 0.372% |

视觉两套在本机为环境级基线漂移（同一轮构建下未受影响路由同样失败），不作为本条代码信号；以 CI 视觉 / parity 结果为最终裁决。若 CI 仅 post-detail 失败，则按组件独立回退 `Lazy` 前缀复测。

