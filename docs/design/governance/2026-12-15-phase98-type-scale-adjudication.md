# 第九十八阶段 98.2.1 非字阶字号逐档判定与暗色 tint 核验（2026-12-15）

> 对应 98.2.1：对 `artifacts/governance/font-sizes-inventory-latest.md`（2026-12-14 复跑：声明 464 / token 377（81.25%）/ off-scale 85 / scss 变量 2）中的 **63 条待设计确认非字阶声明**逐档判定；并按 UI 自检 S2 核验暗色 tint（`primary-50/100`、`surface-0`）。正式目标见 [项目计划](../../plan/roadmap.md) 与 [待办](../../plan/todo.md) 98.2。
> 事实源：`pnpm governance:inventory:font-sizes`；字号字阶单点为 `styles/main.scss` 的 `--m-font-size-*`。

## 1. 判定口径

- 与既有字阶 token 计算值差 **≤0.4px** 的档位归入该 token（沿用 95.4 的亚像素替换口径）。
- 低于最小档（`xs` 0.75rem）或高于最大档（`4xl` 2.25rem）且属展示 / 徽标微字的档位登记例外，保持原值。
- 与最近字阶差 >0.4px、会影响版式或首屏排版的档位登记为**待人工审查**，本批不替换，保持原值。
- 不按现值批量强制归一；不改设计令牌数值。

## 2. 逐档判定（63 条 / 17 个取值，无遗漏）

| 取值 | 数量 | 命中位置（file:line） | 判定 | 依据 / 计算值 |
| :--- | ---: | :--- | :--- | :--- |
| `0.65rem` | 1 | `components/admin/calendar/calendar-view.vue:406` | 登记例外（保留原值） | 低于最小档 xs（0.75rem），属徽标级微字；替换为 xs 会 +1.6px（约 +15%），不替换 |
| `0.7rem` | 10 | `components/app-footer.vue:272`、`components/travellings-link.vue:106`、`components/admin/admin-taxonomy-page.vue:879`、`components/admin/calendar/calendar-view.vue:374`、`components/admin/calendar/calendar-view.vue:386`、`components/admin/calendar/kanban-view.vue:202`、`components/admin/posts/post-editor-header.vue:644`、`components/admin/posts/post-media-preview-cell.vue:235`、`pages/admin/posts/index.vue:797`、`styles/_layout.scss:75` | 登记例外（保留原值） | 低于最小档 xs；10 处角标 / 页脚微字，替换为 xs 会 +0.8px，保留 |
| `0.8rem` | 11 | `components/app-notifications.vue:318`、`components/article-sponsor.vue:281`、`components/article-sponsor.vue:290`、`components/admin/calendar/calendar-view.vue:331`、`components/admin/calendar/kanban-view.vue:216`、`components/admin/posts/post-audit-dialog.scss:17`、`components/admin/posts/post-audit-dialog.scss:67`、`pages/installation.vue:638`、`pages/feedback.vue:143`、`pages/friend-links.vue:771`、`styles/pages/_admin-dashboard.scss:30` | 归入 `--m-font-size-xs-wide`（10 条已替换；`pages/feedback.vue:143` 回退保留 `0.8rem`） | 0.8125rem 与 0.8rem 差 +0.2px（≤0.4px 阈值）；`feedback.vue` 因 parity 超预算回退（见 §6） |
| `0.9rem` | 9 | `components/app-notifications.vue:306`、`components/article-sponsor.vue:325`、`components/admin/ai/stats-overview.vue:348`、`components/admin/calendar/kanban-view.vue:158`、`components/admin/settings/ai-quota-policies-editor.vue:556`、`components/admin/settings/ai-cost-factors-editor.vue:272`、`components/admin/settings/ai-alert-thresholds-editor.vue:338`、`pages/goto/[code].vue:198`、`pages/admin/index.vue:458` | 归入 `--m-font-size-sm`（已批准，98.2.2 替换） | 0.875rem 与 0.9rem 差 -0.4px（≤0.4px 阈值边界） |
| `0.92rem` | 1 | `pages/installation.vue:351` | 待人工审查（保留原值） | 距最近档 sm-relaxed（0.95rem）差 +0.48px，超 0.4px 阈值；发布安装页标题，改版式风险 |
| `1.05rem` | 1 | `pages/posts/post-detail.scss:355` | 待人工审查（保留原值） | 距 md（1rem）差 -0.8px / md-wide（1.1rem）差 +0.8px；正文摘要，超阈值 |
| `1.15rem` | 1 | `components/app-search.vue:191` | 归入 `--m-font-size-lg`（已批准，98.2.2 替换） | 1.125rem 与 1.15rem 差 -0.4px（≤0.4px 阈值） |
| `1.2rem` | 2 | `components/admin/ai/stats-overview.vue:408`、`pages/friend-links.vue:536` | 待人工审查（保留原值） | 距 xl（1.25rem）差 +0.8px，超阈值 |
| `1.35rem` | 2 | `pages/friend-links.vue:570`、`pages/friend-links.vue:623` | 待人工审查（保留原值） | 距 xl 差 -1.6px / 2xl 差 +2.4px，超阈值 |
| `1.4rem` | 1 | `styles/pages/_admin-dashboard.scss:92` | 待人工审查（保留原值） | 距 2xl（1.5rem）差 +1.6px / xl 差 -2.4px，超阈值 |
| `1.75rem` | 3 | `components/legal-agreement-page.vue:241`、`pages/posts/post-detail.scss:72`、`styles/main.scss:192` | 待人工审查（保留原值） | 含 `.section__title`（`styles/main.scss:192`）；距 3xl（1.875rem）+2px / 2xl（1.5rem）-4px，首屏版式风险，人工确认 |
| `1.8rem` | 1 | `styles/_rendering.scss:24` | 待人工审查（保留原值） | 距 3xl（1.875rem）差 +1.2px，超阈值 |
| `2rem` | 8 | `components/comment-list.vue:136`、`components/confirm-delete-dialog.vue:81`、`components/admin/ai/metric-card.vue:62`、`error.vue:110`、`pages/benefits.vue:406`、`pages/installation.vue:272`、`pages/settings.vue:120`、`styles/components/_dashboard-metric-card.scss:33` | 待人工审查（保留原值） | 距 3xl（1.875rem）差 -2px，8 处标题 / 指标，超阈值 |
| `2.5rem` | 6 | `components/taxonomy-post-page.vue:280`、`components/admin/ai/metric-card.vue:56`、`components/admin/posts/_editor-panel-shared.scss:58`、`components/admin/posts/post-audit-dialog.scss:22`、`pages/index.vue:333`、`pages/submit.vue:280` | 待人工审查（保留原值） | 距 4xl（2.25rem）差 -4px，展示型标题 / 指标，超阈值 |
| `3rem` | 4 | `components/commercial-link-section.vue:231`、`pages/benefits.vue:419`、`pages/goto/[code].vue:160`、`pages/posts/post-detail.scss:218` | 登记例外（保留原值） | 高于最大档 4xl（2.25rem），展示型标题档位，保留 |
| `3.5rem` | 1 | `pages/index.vue:324` | 登记例外（保留原值） | 高于最大档 4xl，展示型标题档位，保留 |
| `3.75rem` | 1 | `pages/about.vue:253` | 登记例外（保留原值） | 高于最大档 4xl，展示型标题档位，保留 |
- 合计核对：`1+10+11+9+1+1+1+2+2+1+3+1+8+6+4+1+1 = 63`。
- 汇总：**归入既有字阶 3 个取值 / 计划 21 条、实替换 20 条（`feedback.vue:143` 回退）**（`0.8rem` 10、`0.9rem` 9、`1.15rem` 1）；**登记例外 5 个取值 / 17 条**（`0.65rem` 1、`0.7rem` 10、`3rem` 4、`3.5rem` 1、`3.75rem` 1）；**待人工审查 9 个取值 / 25 条**（`0.92rem` 1、`1.05rem` 1、`1.2rem` 2、`1.35rem` 2、`1.4rem` 1、`1.75rem` 3、`1.8rem` 1、`2rem` 8、`2.5rem` 6）。

## 3. 用户确认记录

- 2026-12-15 用户回复确认：「**A. 全部按建议。但如果引起了视觉效果过大的变化，则应该回退。如果有不确定的，记录下来由人工审查。**」
- 据此：`0.8rem` / `0.9rem` / `1.15rem` 三档进入 98.2.2 替换；其余 14 个取值按上表保持原值，其中 9 个取值记录为待人工审查；若替换页视觉变化过大，按 kill-switch 回退对应批次并在本文件登记。

## 4. 暗色 tint 核验（UI 自检 S2 专项）

浏览器探针（Chromium 1440×900，`TEST_MODE` 种子数据，`html.dark`；脚本与结果见 `artifacts/review-gate/probe-phase98-982-tint.mjs`、`artifacts/review-gate/2026-12-15-phase98-98.2.1-tint-probe.json`，截图 `artifacts/review-gate/2026-12-15-phase98-982-{settings,calendar,home,userSettings}-dark.png`）：

| 项 | 暗色计算值 / 实测 | 结论 |
| :--- | :--- | :--- |
| `--m-primary-50` | `color-mix(in srgb, #94a3b8, #fff 95%)`（近白，约 `rgb(250,251,252)`） | **遗留问题**：暗色下仍为 light tint |
| `--m-primary-100` | `color-mix(in srgb, #94a3b8, #fff 90%)`（近白，约 `rgb(245,247,250)`） | **遗留问题**：暗色下仍为 light tint |
| `--m-surface-0` | `#020617`（等于 `--m-surface` 页面基面） | 暗色下为基面；未出现亮面异常 |
| `.setting-explanation-card`（`/admin/settings`） | `background-image: linear-gradient(color(srgb 0.979 0.982 0.986 / 0.55) 0px, transparent 100%)` | 顶部存在近白渐变面板（对应 U6 / S2 已知问题） |
| 大面积纯色亮块扫描（`main *`，面积 ≥4000px²，偏亮 luminance >0.75） | 0 处 | 无其它大面积纯色亮块；渐变卡片需单独登记 |

- **S2 结论**：暗色 tint 存在遗留的 light-tint 语义问题（`primary-50/100` 暗色仍由 white 混合生成，说明卡渐变等消费点在暗色下出现近白面板）；消费者涉及 4 套主题预设与 26+14 处引用。按用户「不确定的记录下来由人工审查」，**本批不修改暗色 token 值**（避免未经确认的跨主题暗色基线重采），登记为人工审查项；建议后续将 `.dark` 的 `--m-primary-50/100` 改为向 `--m-surface` 混合的暗色 tint，并同步暗色对比度与全站视觉基线复验。`surface-0` 暗色语义正常，不改。
- 证据落点：`artifacts/review-gate/2026-12-15-phase98-98.2.1-tint-probe.json`、四张暗色截图（同目录）。

## 5. 相关文档

- [95.4 非字阶字号逐档判定（上一轮）](./2026-12-09-phase95-type-scale-adjudication.md)
- [UI 自检清单](../ui-review-checklist.md)
- [界面自检清单与视觉债治理计划](./2026-10-26-ui-review-checklist-plan.md)

## 6. 98.2.2 按确认清单替换与视觉验证（2026-12-15）

- 替换范围：仅本文件 §2 已批准的三档 —— `0.8rem`（计划 11 条，实际 10 条；`pages/feedback.vue:143` 回退）→ `var(--m-font-size-xs-wide)`、`0.9rem`（9 条）→ `var(--m-font-size-sm)`、`1.15rem`（1 条）→ `var(--m-font-size-lg)`，实际替换 20 条；未替换任何例外 / 待人工审查档位，未改设计令牌数值与暗色 tint token。
- 复算（`pnpm governance:inventory:font-sizes`，2026-12-15）：声明 464 / token **397（85.56%，原 377 / 81.25%）** / off-scale **65（原 85）** / scss 变量 2；`0.9rem` / `1.15rem` 字面量清零，`0.8rem` 仅余 1 条（`pages/feedback.vue:143` 回退项）。
- **视觉回退（kill-switch）**：98.2.2 推送后 CI 首轮（run `49576428266`）`Visual Screenshots` 通过，但 `feedback-light` / `feedback-dark` parity 差异 6,289 / 6,518px 超 reader 预算 2,000px（根因：`feedback-page__eyebrow` 12.8px → 13px 引起 hero 行盒与下方卡片亚像素位移）；按用户「视觉变化过大则回退」约束，仅回退 `pages/feedback.vue:143` 一条并保持 `0.8rem` 原值，其余已替换页无超差；回退后复算 token 85.56% / off-scale 65。
- 浏览器探针（`artifacts/review-gate/2026-12-15-phase98-98.2.2-font-probe.json`，截图 `artifacts/review-gate/2026-12-15-phase98-982-*-light.png`）：首页 / 日历 / 反馈 / 管理后台 / 设置 / 友链等 7 页计算的 13px / 14px / 18px 命中符合 token 映射（如 `calendar-view__weekday` 13px、`feedback-page__eyebrow` 13px、日历页签 14px、首页说明 18px）；页面级横向溢出均为 false，无换行 / 溢出 / 布局位移（`admin/settings` 与 `/settings` 的 2 处内部滚动为既有 `caomei-tabs__list` / 隐藏 file input，不是本次字号导致）。变化幅度 ≤0.4px，不触发「视觉变化过大回退」。
- 验证：`pnpm lint:css` / `pnpm lint`（0 error）/ `pnpm typecheck` 通过；定向 11 套件 46 例通过。本机 visual / parity 存在环境级字体漂移，最终视觉以 CI 裁决；若 CI 出现无法归因差异，按用户约束回退对应值批次并在此登记。
- 未替换项：5 个例外取值（17 条）与 9 个待人工审查取值（25 条）保持原值；S2 暗色 tint 遗留问题保持登记待人工审查。
