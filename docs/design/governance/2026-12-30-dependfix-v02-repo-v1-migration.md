# momei dependfix v0.2 repo-v1 迁移落地记录（2026-12-30）

> 依据：用户 2026-12-30 明确指示「momei 迁移试点开始迁移」，并确认最小活跃迁移集、审批元数据与落地范围。本轮只做**本地提交**：不 push、不发布、不触发 release / tag / workflow_dispatch、不重启、不改旧门禁/发布门禁、不删除旧双台账。
> 规范：[dependfix 告警豁免文件规范 v0.2](https://github.com/CaoMeiYouRen/dependfix/blob/master/docs/design/governance/2026-12-29-dependfix-waivers-spec-v0.2.md)、[安全开发规范 §5.3](../../standards/security.md#53-发布前安全告警门禁-release-security-alert-gate)。

## 1. 迁移范围与审批

- 新增机器事实源 **`.github/dependfix-waivers.json`**（`schemaVersion: 2`，固定路径）落地 **3 条活跃 High**：
  1. `momei-allow-ghsa-42h4-gpjh-8xhf-domutils`：Dependabot domutils `#319` / `GHSA-42h4-gpjh-8xhf` / `CVE-2026-145165`，`scope: runtime`，`manifestPath: pnpm-lock.yaml`，`installedVersion: 2.8.0`（2027-01-02 按当前 GitHub alert `version_requirement` 重新对齐，见 §6；2026-12-31 曾对齐 3.2.2，见 §5），`category: mitigated`（2026-12-31 由 `no-fix` 修正，见 §5），2 项 `compensatingControls`，`ticket: docs/design/governance/2026-12-23-domutils-allowlist-exception.md`；`owner/approvedBy: CaoMeiYouRen`，`approvedAt: 2026-12-30`，`reviewBy = expiresAt = 2027-03-31`。
  2. `momei-allow-ghsa-67qx-9g9r-35qr-domutils`：Dependabot domutils `#320` / `GHSA-67qx-9g9r-35qr` / `CVE-2026-145164`，字段同上（`installedVersion: 2.8.0`、`category: mitigated`，2 项 `compensatingControls` 覆盖 getFeed 不可达与受控邮件模板路径），`reviewBy = expiresAt = 2027-03-31`。
  3. `momei-exc-43`：Code Scanning `#43` / `js/bad-tag-filter` / `location: scripts/docs/check-doc-markers.mjs`（`alertNumber: 43` 仅审计）、`category: false-positive`（dismissed High 唯一允许类别）、`reason` 按规范改写并去除尖括号（原文 `--!>` 不合法）、`ticket: docs/design/governance/2026-11-03-release-security-gate-dismissed-fail-closed.md`、`reviewBy = expiresAt = 2027-05-15`。
- 审批元数据由用户 2026-12-30 明确授权：`owner = approvedBy = CaoMeiYouRen`，`approvedAt = 2026-12-30`；日期满足 `approvedAt < expiresAt <= approvedAt + 180 天` 与 `approvedAt <= reviewBy <= expiresAt`。
- 未迁入项：5 条 stale High（extract-zip ×2 / braces / zod / picomatch，当前无 open 告警且 legacy `unusedWaiverEntries=5`）不写入新文件，留待旧门禁退役时清理；`deepmerge`（low）按 v0.2「仅 High 可登记」不纳入。

## 2. 告警刷新与只读验证（2026-12-30）

- 告警刷新（`gh api` 只读）：Dependabot open 13 条（domutils #315–#320，含 #319/#320 high；**新增 tar #324/#325 high（GHSA-q6pp-gp3x-fc7h / GHSA-qxp6-2fh7-hvwj，版本 8.0.5，patched 8.1.4/8.1.5）**及 tar #326–#330 medium/low）；Code Scanning open 0、dismissed 5（#43 false positive + #39–#42 test-only observe）。
- `dependfix gate --profile daily --repo CaoMeiYouRen/momei --waiver-source repo-v1 --code-scanning --fail-on high`（本地 `310f35ed` CLI，只读）：
  - 台账健康度：**有效条目 3 / 无效条目 0 / 无效文件 0**；`unusedWaiverEntries=0`、`expiredWaiverEntries=0`、`reviewDueEntries=0`；
  - 3 条豁免全部命中（domutils #319/#320 当时为 `no-fix`，2026-12-31 修正为 `mitigated` 并见 §5；Code Scanning #43 `false-positive`）；#39–#42 命中内置 **test-only observe**（`observedAlerts=4`、`observedOutOfScope=4`，非豁免）；
  - 因新出现的 tar #324/#325 high 尚未处理且不在本轮授权范围，gate 结论为 `block`（effectiveUnfixed=2）；本次迁移覆盖的 3 条活跃 High 无非预期漏放行。
- `dependfix gate-reconcile --profile daily --legacy-format momei-dual --fail-on high`：
  - 决策：legacy `momei-dual` = **block / exit 1**；repo-v1 = **block / exit 1**；**`equivalentDecision = true`**；
  - 18 条告警中：等价 15（含 **#39–#42 `equivalentObserved = 4`**）；**missing-in-repo-v1 = 0**、误放行 0、更宽松 0、更严格 0、告警缺失/多出 0；
  - 豁免元数据差异 3（旧 allowlist 无 `category`/`expiresAt` 字段，repo-v1 补齐后 `waived-metadata-different`；非决策差异，符合迁移预期）；`alertsWaived = 3`、`effectiveUnfixed = 2`（均为 tar #324/#325）、`observedOutOfScope = 4` 双侧一致；`unusedWaiverEntries` legacy 5 vs repo-v1 0（stale 5 条未迁移）；`waiverValidEntries` legacy 9 vs repo-v1 3。
  - 证据：`artifacts/dependfix-v02-pilot/2026-12-30/momei-repo-v1-gate.{json,md}`、`momei-reconcile-after.{json,md}`（gitignored）。

## 3. 旧双台账与发布门禁状态（未切换）

- `.github/security/dependency-risk-allowlist.json`（`version: 1`，8 条）与 `.github/security/security-alert-exceptions.json`（`version: 2`，#43）**保留不删**，旧门禁 `scripts/security/*` 与 `pnpm security:alerts` / `security:audit-deps` **继续为发布权威**；未改旧门禁脚本、未切 `release` 到 repo-v1、未改 workflow。
- 新文件仅供 dependfix repo-v1 只读预览/后续迁移验证使用；其不自动读取旧台账，旧台账也不读取新文件。
- 旧台账退役条件（后续另行授权）：dependfix v0.2 / 迁移流程获正式切换授权 → 等价双跑通过并保留旧台账至少一个发布周期或维护者明确确认 → 清理旧台账与 stale 条目并同步 `docs/standards/security.md` / review 检查点矩阵。

## 4. 本轮未执行与后续授权项

- 未 push、未发布、未触发 release / tag / workflow_dispatch；未重启；未读/打印真实 secret；未改 `AGENTS.md`。
- **残余新告警**：tar #324/#325 high（以及 #326–#330 medium/low）在本轮授权范围之外，legacy 与 repo-v1 均阻断；需另行安排 `tar` override 升级（`>=8.1.5` 覆盖两条 high）或按 §5.3 审批。`domutils` medium ×4 仍为既有观察项。
- 后续需用户授权：推送本仓提交；由旧门禁切换到 repo-v1 发布路径（需迁移 PR + 等价双跑 + 审批/审计记录）；旧双台账与 stale 5 条退役清理。

## 5. 2026-12-31 豁免字段对齐修正

- **背景**：dependfix 批次报告本仓 2 个 High 未修复。只读核查确认两条 domutils waiver 的 `installedVersion: 2.8.0` 与 GitHub alert `dependency.version_requirement: 3.2.2` 不一致，且 `category: no-fix` 与已存在修复版 4.1.0（因 cheerio@1.2.0 不兼容而保留 3.2.2）语义不符。
- **修正**（仅 `.github/dependfix-waivers.json` 两条 domutils 条目，`momei-exc-43`、旧双台账与发布门禁未改）：`installedVersion` 由 `2.8.0` 对齐为 `3.2.2`；`category` 由 `no-fix` 改为 `mitigated`；`reason` 补充“4.1.0 修复版存在但父链 cheerio@1.2.0 / html-to-text / mjml 不兼容”的说明；保留 `compensatingControls`、`owner/approvedBy: CaoMeiYouRen`、`approvedAt: 2026-12-30`、`reviewBy = expiresAt = 2027-03-31` 与 ticket。
- **验证**（2026-12-31，dependfix CLI 2.1.0 只读）：repo-v1 gate `pass` / exit 0，`alertsWaived=3`、`effectiveUnfixed=0`、`alertsBlocking=0`、`unusedWaiverEntries=0`；legacy gate 保持 `pass`（3 waived / 0 unfixed）；`momei-exc-43` false-positive 与 #39–#42 test-only observe 不变。
- **发布口径**：`mitigated` 用于 dependfix repo-v1 统一忽略/门禁；旧双台账仍为发布权威，release 未切换 repo-v1；如后续切换发布路径，仍需按 v0.2 受控授权与等价双跑。

## 6. 2027-01-02 发布前检查豁免版本再次对齐

- **背景**：2027-01-02 发布前检查（caomei-ui 1.9.2 升级后、HEAD `14cf97fc`）中，GitHub Dependabot 对同两条 domutils 告警重新评估后 `dependency.version_requirement` 由 `3.2.2` 变为 `2.8.0`（lockfile 同时保留 2.8.0 / 3.2.2 / 4.1.2，漏洞范围含两版本）；repo-v1 waiver 精确匹配 `installedVersion`，导致只读 repo-v1 gate 由 pass 变为 `block`（`unfixed=2`、`unusedWaiverEntries=2`）。legacy gate 与 `pnpm security:alerts` 仍 pass（发布权威仍为旧双台账，未受影响）。
- **修正**（最小改动，仅 `.github/dependfix-waivers.json` 两条 domutils 条目的 `installedVersion` 与 `reason` 中的 `version_requirement` 文本）：`installedVersion` 由 `3.2.2` 对齐为当前 alert 的 `2.8.0`（lock 同时保留 2.8.0/3.2.2 的补偿控制与豁免范围不变）；`category`、`compensatingControls`、`owner/approvedBy: CaoMeiYouRen`、`approvedAt = 2026-12-30`、`reviewBy = expiresAt = 2027-03-31` 与 ticket 均未变；`momei-exc-43` 与旧双台账未改。
- **验证**（2027-01-02，dependfix CLI 2.1.0 只读）：repo-v1 gate `pass` / exit 0（`alertsWaived=3`、`effectiveUnfixed=0`、`alertsBlocking=0`、`unusedWaiverEntries=0`、`observed=4`）；legacy gate 保持 `pass`；`pnpm security:alerts` Review Gate Pass、`security:audit-deps` Pass、`security:validate-overrides` Pass。
- **风险与后续**：Dependabot `version_requirement` 在 lock 同时含 2.8.0/3.2.2 时可能再次在 3.2.2/2.8.0 间选择；repo-v1 精确版本匹配再次失配时将按同一流程对齐或由 owner 决定是否改为不限制 `installedVersion`（当前不放宽）。旧双台账仍为发布权威，repo-v1 发布切换仍待另行授权。
