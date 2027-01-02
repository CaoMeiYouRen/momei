# 审计记录

本目录存放安全审计与 UI 审计的**精简摘要**，用于跨 session 复现最近一次审计、追踪 finding 状态与发版门禁。原始截图、大 JSON 与控制台日志留在 gitignored 的 `artifacts/`，不进入本目录。

-   政策与参数：[AGENTS.md §7.7](../../../AGENTS.md) 与 [审计执行规范](../../standards/audit.md)
-   机器可读状态：[audit-status.json](./audit-status.json)
-   发版门禁：`pnpm audit:release:check`
-   到期检查：`pnpm audit:cadence:check`

## 1. 记录规范

-   文件名：`<YYYY-MM-DD>-<类型>.md`，类型为 `weekly`、`monthly`、`release` 或 `baseline`。
-   每份摘要必须包含：结论、audit-depth、覆盖矩阵、findings 与状态、证据路径、未覆盖边界、后续动作。
-   finding 状态只有 `open` / `fixed` / `verified` / `deferred`；`fixed` 只表示代码已改，`verified` 必须有 before/after 证据；blocker 不得 `deferred`。
-   审计完成后同步更新 `audit-status.json` 与本索引；未同步视为未闭环。

## 2. 审计记录

| 日期 | 类型 | 结论 | 摘要 | 备注 |
| :--- | :--- | :--- | :--- | :--- |
| 2027-01-02 | Release（安全 + UI + 周回归，发布前检查） | Pass（安全 / UI / 周回归；未发布，等待授权） | [2027-01-02-release.md](./2027-01-02-release.md) | 安全：high+ blocking 0，domutils high ×2 mitigated 豁免；repo-v1 waiver `installedVersion` 对齐 2.8.0 后 repo-v1 gate pass；周回归 0 blocker / 2 非阻断 warning（eslint-debt 默认 heap OOM 已 6144MB 重跑、probe:build-geometry 本机登录 429）；UI：30 次浏览器矩阵 0 溢出/0 未命名按钮/0 错误，visual 55 passed / mobile 28 passed / parity 82 passed 1 环境失败；预期版本 1.35.1；定时 Release run `53294574976` 已取消未发布 |
| 2026-12-26 | Weekly（安全 + UI + 周回归） | Pass（安全 / UI / 周回归） | [2026-12-26-weekly.md](./2026-12-26-weekly.md) | 安全：high+ blocking 0，domutils high ×2 受控豁免、medium ×4 观察；UI：2 处可访问名称 warning 修复并复验（反馈入口移动端按钮、主题预设选择器），2 处 label 误报排除，对比度 4.49:1 等开放观察项登记；周回归 25 PASS / 1 warning（`probe:build-geometry` 本机登录 429） |
| 2026-12-17 | Release（安全） | Pass | [2026-12-17-release.md](./2026-12-17-release.md) | 发版前安全审计：alerts open 0 / blocking 0；audit-deps relevant risks 0；`GHSA-5jjc-xf58-p4qh`（high）已修复并随 v1.35.0 发布，公告已公开、CVE 已申请 |
| 2026-12-12 | Weekly（安全 + UI + 周回归） | Pass（安全 / UI / 周回归） | [2026-12-12-weekly.md](./2026-12-12-weekly.md) | B01/B02 `verified`；W05 焦点环修复复验；UI-W09 按 owner 决策关闭（U5 更新为随内容列）；UI-W10 修复并复验（5 个视口 overflow 0） |
| 2026-12-04 | UI baseline | Reject（审计时）→ blocker 已复验 | [2026-12-04-ui-baseline.md](./2026-12-04-ui-baseline.md) | 2 个 blocker 已由 `4d4988f5`、`7387725d` 修复；2026-12-12 周审计完成 before/after 复验（见上） |
| 2026-12-05 | Security | Pass | 本页 §3 | `pnpm security:audit-deps`：relevant risks 0，review gate Pass |

## 3. 最近一次安全记录

-   日期：2027-01-02（发布前检查）
-   数据源：`pnpm security:alerts`（GitHub API）+ `pnpm audit`（release policy，registry.npmjs.org）+ `security:validate-overrides` + Secret Scanning（GitHub API）
-   结果：high+ blocking 0（alerts total 13 / open 8 / dismissed 5；high+ relevant 7 / excepted 1 / allowlisted 2）；relevant risks 2（domutils 2.8.0/3.2.2 两条 high 受控豁免，reviewBy 2027-03-31）；allowlist 0 expired / 0 due soon / 8 scheduled / 0 missing；Dependabot open 8 为 domutils high ×2 + medium ×4 + glob medium/low ×2；Code Scanning open 0（dismissed 5：#43 false-positive 例外、#39–#42 测试代码观察）；Secret Scanning open 0；repo-v1 waiver `installedVersion` 对齐 2.8.0 后 repo-v1 gate pass（legacy 仍为发布权威）
-   发布窗口（`v1.35.0..14cf97fc`，97 提交）：parse5 8.1.1、axios 1.21.0 / domutils 4.x 链 4.1.2、domutils 受控豁免与 dependfix repo-v1 迁移试点、node-forge 1.6.0、tar / minimatch / js-yaml / ws 安全 override、dependfix action 2.1.0、子包 ESLint 10（dev）、caomei-ui 1.9.1 / 1.9.2；无应用鉴权 / 权限 / 会话 / 输入校验 / 外部请求面变更；`utils/shared/validate.ts` 仅删注释
-   未覆盖：线上部署实际依赖版本；Dependabot 数据源依赖 GitHub API 权限；上游 cheerio/mjml/html-to-text 迁移 domutils 4.1+ 的后续复核；Dependabot `version_requirement` 在 2.8.0/3.2.2 间波动的再对齐。

## 4. 调度

-   周审计：OpenChamber 定时任务，每周五 21:00（Asia/Shanghai）。
-   月深审：OpenChamber 定时任务，每月 1 日 10:00（Asia/Shanghai）。
-   发版前：由 `release:check` / `release:check:full` 调用 `audit:release:check`。
-   GitHub Actions 只运行静态检查，不调用 AI；定时任务缺席时以本目录的 `lastAudit` 与 `audit:cadence:check` 提示逾期。
