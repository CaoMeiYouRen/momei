# 2026-12-04 UI 基线审计

> 来源：`artifacts/ui-audit/REPORT.md`（gitignored 原始报告）；本文件是提交入库的精简摘要。
> 环境：TEST_MODE 种子数据、Playwright Chromium、`zh-CN` + `en-US` 关键页、light / dark。

## 1. 结论

-   **审计时结论：Reject**。发现 2 个 blocker、8 个 warning、3 个 suggest。
-   **当前状态：blocker 已修复，待复验**。修复提交为 `4d4988f5`（管理端暗色 hero / 强调色文本对比度）与 `7387725d`（阅读宽度、空态、表格标题省略）。
-   **audit-depth**：`standard`
-   **范围**：公开页 `/`、`/posts`、`/posts/[slug]`、`/about`、`/categories`、`/tags`、`/friend-links`、`/login`；登录态 `/settings`、`/admin`、`/admin/posts`。
-   **覆盖矩阵**：light / dark × 390 / 768 / 1440 × zh-CN；4 个关键公开页补 en-US × 1440 × light / dark。74 个页面 / 主题 / 视口组合，44 张截图，0 导航失败，0 页面级横向溢出。
-   **未覆盖边界**：320 / 360 / 1024 / 1920 视口；ja-JP / ko-KR；RTL（项目无 RTL 语言）；hover / focus / active 逐态矩阵仅抽样。

## 2. Findings

### 2.1 Blocker

| ID | 位置 | 问题 | 状态 | 证据 / 修复 |
| :--- | :--- | :--- | :--- | :--- |
| UI-B01 | `styles/pages/_admin-dashboard.scss` | 暗色 hero 被浅色硬编码渐变覆盖，标题与 eyebrow 对比度不足（eyebrow 2.76:1） | `fixed`，待复验 | `artifacts/ui-audit/admin-dark-1440.png`；`4d4988f5` 改用语义面 `color-mix` 派生渐变 |
| UI-B02 | `components/article-card.vue` | 「阅读更多」14px accent 文本浅色卡片上 3.67:1，低于 4.5:1 | `fixed`，待复验 | `artifacts/ui-audit/home-light-1440.png`；`4d4988f5` 增加文字型 accent token |

### 2.2 Warning

| ID | 位置 | 问题 | 状态 |
| :--- | :--- | :--- | :--- |
| UI-W01 | `pages/posts/post-detail.scss` | 正文行宽超出 65ch 建议 | `fixed`（`7387725d`） |
| UI-W02 | 全仓正文 / 标题 | 缺 `text-wrap: balance` / `pretty` | `deferred`，登记 follow-up |
| UI-W03 | `pages/admin/index.vue` | 热门标签 / 分类空态只有标题 | `fixed`（`7387725d`） |
| UI-W04 | `pages/admin/posts/index.vue` | 390 下表格标题裁切且无省略号 | `fixed`（`7387725d`） |
| UI-W05 | `pages/admin/snippets/capture.vue`、`components/admin/snippets/snippet-quick-capture.vue` | `:focus` 移除 outline 且无替代焦点环 | `deferred`，登记 follow-up |
| UI-W06 | `components/article-sponsor.vue`、`components/admin/posts/post-history-panel.vue` | `<div @click>` 键盘不可达 | `deferred`，登记 follow-up |
| UI-W07 | `pages/admin/posts/[id].vue` | 仅 `100vh`，缺 `dvh` 回退 | `deferred`，登记 follow-up |
| UI-W08 | `/` 首页 | Hydration mismatch；全站既有 `NUXT_E1001` | `deferred`，单独立项 |

### 2.3 Suggest

| ID | 问题 | 状态 |
| :--- | :--- | :--- |
| UI-S01 | 约 20+ 处 `transition: all` | `deferred`，已纳入 UI 审计 suggest 收口 |
| UI-S02 | 111 处 `font-size` 字面量（与字号治理基线口径不同） | `deferred`，按字号治理计划分批 |
| UI-S03 | 邮件模板预览硬编码 `#f8fafc` | `deferred`，先确认是否模拟邮件客户端 |

## 3. 已排除的假阳性

-   `/friend-links` hero 白字对比度 1:1：背景是深色渐变，探针只读 `background-color` 误判；截图确认可读。
-   纯图标按钮缺可访问名：抽查页面均通过 `:label` 映射 `aria-label`。
-   页面级横向溢出：74 个组合 `scrollWidth - clientWidth` 均为 0。
-   `snippets/capture.vue` 的 `100vh`：下一行已有 `100dvh` 回退。

## 4. 证据

-   截图（44 张）与原始数据：`artifacts/ui-audit/`（gitignored）
-   关键文件：`home-light-1440.png`、`posts-light-390.png`、`post-detail-light-1440.png`、`admin-dark-1440.png`、`admin-hero-dark-crop.png`、`admin-posts-light-390.png`
-   原始报告：`artifacts/ui-audit/report.json`
-   静态扫描配方：全局 `ui-validator` 的 `references/static-audit.md`

## 5. 后续动作

1.  下一次周审计复验 UI-B01 / UI-B02，补 before/after 证据后把状态改为 `verified`。
2.  warning / suggest 的 `deferred` 项必须有后续载体与复查条件；blocker 不得 `deferred`。
3.  首页 hydration mismatch 与 `NUXT_E1001` 不混入 UI 设计债，单独立项处理。
4.  审计完成后更新 `audit-status.json` 与 [审计记录索引](./index.md)。
