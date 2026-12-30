# I-W05 首页文章卡片「阅读更多」链接文案收口（2026-12-30）

> 依据：用户 2026-12-30 选定下一阶段组合甲（D + F，可选 I-W05）。本条目处理 [2026-12-26 周审计](../../reports/audit/2026-12-26-weekly.md) 登记的 UI-W05：首页文章卡片 2 处通用链接文案 `Read More` 触发 Lighthouse SEO `link-text`。不含 W04 / W06 或其他未授权项。

## 1. 改动

- `components/article-card.vue`：`article-card__read-more` 链接保留可见文案 `common.read_more`，追加视觉隐藏的上下文 `<span class="article-card__read-more-context">: {{ post.title }}</span>`，让链接文本与可访问名包含目标文章标题；可见布局、字号、颜色与图标不变。
- 新增 scoped `.article-card__read-more-context` 样式（`position: absolute; width/height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;`），不使用 `display: none` / `visibility: hidden`，确保辅助技术与链接文本仍可读取上下文。
- 未修改 i18n 语言包或新增字号 / 颜色 token。

## 2. UI 验证（ui-validator，deep）

- **audit-depth**: deep（涉及主题 / 响应式 / i18n 链接文案；单组件但跨主题与语言矩阵）。
- **覆盖矩阵**：`zh-CN` / `en-US` × `light` / `dark` × 视口 `320 / 375 / 390 / 768 / 1024 / 1440 / 1920`，共 28 个真实浏览器运行（Playwright Chromium，`TEST_MODE` 种子数据，`reducedMotion`）。
- **结果**：28/28 运行中每个 `.article-card__read-more` 的 `innerText` 均包含对应文章标题（例如 `阅读更多` + `Hello Momei Test` / `Read More` + `Hello Momei Test`，隐藏 span 以换行分隔）；视觉隐藏 span 均为 `position: absolute`、`width: 1px`、`height: 1px`、`overflow: hidden`、`clip-path: inset(50%)`；链接可见高度约 16px；未知 console error 0；`375 / 390 / 768 / 1024 / 1440 / 1920` 横向溢出 0，`320` 的 12px 横向溢出为既有文章卡片最小宽度 + 容器内边距导致（`.article-card` 宽 300px、左边距 32px，隐藏 span 位于 241–242px 内，本改动未引入溢出，登记为既有观察项）。
- **Lighthouse**：本地 `TEST_MODE` 产物首页 `lhci collect` 单次采集（请求 `/` 在默认语言协商下落至 `/en-US`），SEO `link-text` 分数 **1**、失败项 0（修复前见 2026-12-26 周审计 2 处通用链接）。
- **证据**：`artifacts/ui-audit/2026-12-30-i-w05/report.json`、`lighthouse-link-text.json` 与 28 张截图（gitignored）。

## 3. U1–U6 自检

| 项 | 结论 | 说明 / 证据 |
| :--- | :--- | :--- |
| U1 空态 / 加载 / 错误 | 不适用 | 未改动列表数据面、加载与错误态 |
| U2 文字层级 | 是 | 未新增字号 / 字重 / 颜色样式；沿用既有 token |
| U3 主操作与状态可辨 | 是 | 链接可访问名包含文章标题；未改主操作按钮 |
| U4 分组与边框 | 不适用 | 未改卡片分组、间距或边框 |
| U5 阅读宽度与排版 | 是 | 375 / 768 / 1440 截图核验布局与阅读宽度无变化；无新增固定宽度 |
| U6 对比度与暗色等价 | 是 | 未改颜色 / 主题 token；28 个 light / dark 运行链接颜色与布局一致 |

## 4. 状态与残余

- **UI-W05**：`fixed` + `verified`（真实浏览器与 Lighthouse `link-text` 证据）。
- **未覆盖边界**：未做全站逐页 axe 矩阵；`320` 横向溢出为既有卡片布局问题（不在 I-W05 范围，登记后续观察）；未重新运行完整视觉快照基线（仅验证可见布局与计算样式未变）。
- 未启动 W04（全局 muted 对比度）、W06（首页 CLS / `llms.txt`）或 C / G / H / E。

## 相关文档

- [下一阶段规划评估（2026-12-30）](./2026-12-30-next-phase-planning-evaluation.md)
- [2026-12-26 周审计](../../reports/audit/2026-12-26-weekly.md)
- [界面自检清单](../ui-review-checklist.md)
