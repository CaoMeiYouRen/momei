# 审计执行规范（安全 / UI）

本文档定义墨梅博客的安全审计与 UI 审计如何在本项目落地：等级、节奏、触发、执行入口、证据落点与发版门禁。上游 [审计节奏](https://github.com/CaoMeiYouRen/cmyr-skills-agents/blob/master/standards/audit-cadence.md) 只定义政策正文，本项目只声明参数与执行方式，不重复抄写政策。

## 1. 项目参数

| 项 | 值 |
| :--- | :--- |
| tier | `important` |
| externalExposure | `public-web` |
| securityCadence | `weekly` |
| uiCadence | `weekly + release` |
| lastAudit | `2026-12-04`（最近一次全站 UI 审计） |
| nextAudit | `2026-12-11` |
| confirmedBy | `owner` |
| confirmedAt | `2026-12-05` |
| evidencePath | `docs/reports/audit/` |

-   `important` 由项目所有者确认，原因：项目提供公网页面与 API，涉及登录 / 会话 / 权限 / 管理员与作者边界 / 敏感站点配置。
-   降级为 `normal` 必须由项目所有者书面确认，并在 `docs/reports/audit/audit-status.json` 写入 `downgradeApprovedBy`、`downgradeReason`、`downgradeExpiresAt`；未登记时 `audit:cadence:check` 按 `important` 处理。
-   外部暴露面、认证方式、数据范围或发布节奏变化时立即重评，否则至少每年复查一次。

## 2. 审计节奏

| 周期 | 安全 | UI |
| :--- | :--- | :--- |
| 每周 | `quick` / `standard` 巡检 + 本周安全敏感 diff 定向审计 | `quick` / `standard` 巡检 + 本周 UI diff 定向审计 |
| 每月 | 至少一次 `deep` 或完整威胁面复核 | 至少一次 `deep` 或完整矩阵审计 |
| 每次发版前 | 安全告警门禁 + 安全敏感改动专项证据 | 至少一次覆盖当前发布窗口的 UI 审计摘要 |

-   周期是**最低要求**，不是上限。
-   纯视觉回归（`toHaveScreenshot`）只证明“没漂移”，不证明“设计合格”，不能替代 UI 审计。
-   无 UI 面的改动不强制浏览器审计，但必须在摘要中记录“不适用”与理由。

## 3. 触发条件

### 3.1 安全专项审计

-   改动触及登录、会话、权限、角色、租户边界、输入校验、数据写入、文件访问、外部请求、密钥、日志脱敏或安全配置。
-   出现 Dependabot / Code Scanning / 安全公告（含 dismissed / fixed 待复验）。
-   外部访问面变化（新增公开路由、开放端口、第三方回调、上传能力、SSRF 面）。
-   安全修复落地后：按 `security-guardian` 的修复复验口径给出“修复前失败 / 修复后通过 / 绕过用例 / 对称入口 / fail-closed”证据。
-   发版包含上述安全敏感改动。

### 3.2 UI 专项审计

-   新建或修改页面、组件、布局、表单、弹窗、表格、导航。
-   改动排版、间距、对齐、截断、响应式、暗色、i18n、动效或组件语义。
-   改动设计 token、组件库、主题、字体、图标体系。
-   每次发版前。

专项深度按改动面选择：

| 改动面 | 最低深度 |
| :--- | :--- |
| 单组件、局部样式、纯 token | `quick` |
| 页面、表单、表格、响应式、弹窗 | `standard` |
| 排版 / 布局 / i18n / 主题 / 跨路由 / 设计系统 | `deep` |

## 4. 执行入口

| 用途 | 入口 |
| :--- | :--- |
| 周审计 | OpenChamber 定时任务 `momei 周审计（安全 + UI）`，每周五 21:00（Asia/Shanghai） |
| 月深审 | OpenChamber 定时任务 `momei 月度深审（安全 + UI）`，每月 1 日 10:00（Asia/Shanghai） |
| 手动触发 | 在 OpenChamber 任务面板运行上述任务，或直接向 `@code-auditor` 发起审计 |
| 到期检查 | `pnpm audit:cadence:check`（只读，默认 warning） |
| 发版门禁 | `pnpm audit:release:check`，已接入 `release:check` / `release:check:full` |
| 安全告警门禁 | `pnpm security:alerts`、`pnpm security:audit-deps` |
| 周回归静态检查 | `pnpm regression:weekly`（只做静态检查与既有回归，不调用 AI） |

-   周 / 月调度以 OpenChamber 定时任务为准；GitHub Actions 不接入 AI，只承担静态检查，避免把“定时跑脚本”误当成“已完成审计”。
-   OpenChamber 定时任务只负责产出审计记录与更新状态，不自动修改业务代码、不自动提交、不自动推送。
-   `regression:weekly` 可以继续运行既有静态回归，但不作为 AI 审计的替代入口。

## 5. 证据与闭环

### 5.1 安全证据

-   审计范围、威胁面、发现（严重级别 / 可利用性 / 影响）、修复或缓解、复验结果、残余风险。
-   告警类审计写清：数据源、读取时间、状态（open / dismissed / fixed）、是否命中、豁免依据。
-   修复类审计按 `security-guardian` 的复验口径给出失败前 / 修复后 / 绕过用例 / 对称入口 / fail-closed 证据。

### 5.2 UI 证据

-   结论、audit-depth、覆盖矩阵、findings、状态（`open` / `fixed` / `verified` / `deferred`）、before/after 证据、未覆盖边界。
-   原始截图与大 JSON 放 gitignored 的 `artifacts/ui-audit/`；必须提交一份精简摘要到 `docs/reports/audit/`。
-   `fixed` 只表示代码已改；`verified` 必须附受影响矩阵的 before/after 证据；blocker 不得 `deferred`。

### 5.3 状态文件

`docs/reports/audit/audit-status.json` 是机器可读事实源，至少包含：

-   `tier`、`externalExposure`、`securityCadenceDays`、`uiCadenceDays`
-   `lastSecurityAudit`、`lastUiAudit`、`lastUiAuditSummary`
-   `uiOpenBlockers`、`uiFindingsPendingReverify`
-   `updatedAt`、`notes`

每次审计完成后同步更新该文件与 `docs/reports/audit/index.md`；未同步视为未闭环。

## 6. 发版门禁

-   安全：`pnpm security:alerts` 与 `pnpm security:audit-deps` 保持 required；critical 不可豁免，high 仅按台账受控豁免。
-   UI：`pnpm audit:release:check` 检查当前发布窗口的 UI 审计摘要是否存在、是否在周期内、是否存在 `open` blocker；存在 `open` blocker 或缺失摘要即阻断。
-   `uiFindingsPendingReverify > 0` 时给出 warning，要求在下次周审计补齐 before/after 复验，不直接阻断发版。
-   审计结论为 `Reject` 时不得进入发版；blocker 必须关闭并 `verified`。

## 7. 职责

-   `@full-stack-master`：在涉及安全敏感面或 UI 面的任务中触发专项审计，提供变更范围与已查证事实。
-   `@code-auditor`：执行安全 / UI 审计，给出 `Pass` / `Reject`、问题分级与证据；维护 finding 状态。
-   `@ui-validator`：执行浏览器侧验证，产出覆盖矩阵与截图证据。
-   `@documentation-specialist`：同步审计摘要、规范与索引，不虚构未执行的审计。
-   `@product-manager`：确认 `important` 等级、降级记录与审计逾期处置。
