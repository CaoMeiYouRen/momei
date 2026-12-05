# security-guardian 项目覆盖（momei）

> 本文件覆盖全局 `security-guardian` 的默认规则；冲突时以本文件为准。技能正文与 references 由全局 canonical 版本维护，本文件只写项目差异。
> 权威事实源：[安全规范](../../../docs/standards/security.md)、[AGENTS.md](../../../AGENTS.md) 的「审计策略」与 [审计执行规范](../../../docs/standards/audit.md)。

## 1. 项目鉴权入口（必查）

-   **HTTP 接口**：`server/api/**` 必须核对 `server/utils/permission.ts` 的 `requireAuth` / `requireRole` / `requireAdmin` / `requireAdminOrAuthor` 是否被实际调用；只出现在注释、类型或未执行分支里视为缺失。
-   **WebSocket / 实时路由**：`server/ws/**` 或 Nitro WebSocket 路由必须核对 `requireWsAuth` / `requireWsRole` / `requireWsAdminOrAuthor`。
-   **作者级资源**：文章、页面、媒体、评论等作者可写资源，必须同时校验“已登录 + 资源归属”，不能只校验登录态。
-   **公开接口**：明确声明公开的读取接口仍需核对输入校验、速率限制、缓存键是否可被越权污染；不能因为“只读”跳过审计。

## 2. 本项目的敏感面

-   登录 / 会话 / Better Auth、管理员与作者角色边界、站点设置写入、AI 供应商密钥、Webhook 与定时任务令牌。
-   文件上传 / 导出 / 远程抓取、外部 feed 同步、MCP 与外部 skill 接入。
-   发布前安全告警门禁与两套台账，口径见 [安全规范 §5.3](../../../docs/standards/security.md#53-发布前安全告警门禁-release-security-alert-gate)。

## 3. 项目命令与证据

| 用途 | 命令 / 位置 |
| :--- | :--- |
| Dependabot / Code Scanning 告警门禁 | `pnpm security:alerts` |
| 依赖漏洞风险 | `pnpm security:audit-deps` |
| 每日依赖审计 | `pnpm security:audit-deps:daily` |
| override 补丁地板校验 | `pnpm security:validate-overrides` |
| 告警豁免台账 | `.github/security/security-alert-exceptions.json` |
| 依赖风险允许清单 | `.github/security/dependency-risk-allowlist.json` |
| 审计摘要落点 | `docs/reports/audit/` |
| 发版门禁 | `pnpm release:check` / `release:check:full` 内的 `audit:release:check` |

-   **critical 不可豁免**：critical 告警必须修复，两套台账均不生效。
-   **high 受控豁免**：仅限无可用补丁或本窗口无法完成，必须登记原因、复核日期与追踪载体。
-   **fail-closed**：告警数据源读取失败不得写成“无告警”；按 [安全规范 §5.3](../../../docs/standards/security.md#53-发布前安全告警门禁-release-security-alert-gate) 处理。

## 4. 审计节奏与触发

-   审计等级、周期与发版门禁以 [审计执行规范](../../../docs/standards/audit.md) 与 `AGENTS.md` 的「审计策略」表为准；本文件不重复周期数值。
-   每周审计由 OpenChamber 定时任务触发，重点覆盖本周安全敏感 diff；每月至少一次深审。
-   触发专项安全审计的条件：登录 / 会话 / 权限 / 输入校验 / 数据写入 / 密钥 / 外部请求 / 安全配置改动、Dependabot / Code Scanning / 安全公告、外部访问面变化、安全修复落地。
-   修复类审计必须给出“修复前失败 / 修复后通过 / 绕过用例 / 对称入口 / fail-closed”证据；没有复现或等价验证只能算缓解，不能算完成。

## 5. 输出要求

-   每条发现给出：位置（`file:line` 或函数）、风险面、利用条件、影响、修复方向。
-   结论落在「确证命中 / 待核 / 未命中 / 误报 / 已修复待复验」之一；没有证据的猜测只能进「待核」。
-   审计摘要写入 `docs/reports/audit/`，同步更新 `docs/reports/audit/audit-status.json` 与项目 todo。
