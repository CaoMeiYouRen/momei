# 2026-12-23 domutils 2.8.0 / 3.2.2 HIGH 受控豁免

> 规范依据：[安全开发规范 §5.3](../../standards/security.md#53-发布前安全告警门禁-release-security-alert-gate)（high 仅在 `no-fix` 时可登记带期限例外）。
> 台账：`.github/security/dependency-risk-allowlist.json`（`reviewBy: 2027-03-31`）；dependfix v0.2 迁移试点已同步登记 3 条活跃 High 中的 domutils 条目于 `.github/dependfix-waivers.json`（schemaVersion 2，`approvedAt: 2026-12-30`，`category` 于 2026-12-31 修正为 `mitigated`——存在修复版 4.1.0 但 cheerio@1.2.0 不兼容，见迁移记录 §5；`installedVersion` 2026-12-31 对齐 3.2.2，2027-01-02 发布前检查按当前 GitHub alert `version_requirement=2.8.0` 重新对齐，见迁移记录 §6），**旧 allowlist 仍为发布权威**，见 [repo-v1 迁移落地记录](./2026-12-30-dependfix-v02-repo-v1-migration)。

## 1. 告警与受影响范围

| 告警 | 级别 | 受影响范围 | 修复版本 | 本仓解析版本 |
|:---|:---|:---|:---|:---|
| `GHSA-42h4-gpjh-8xhf` / `CVE-2026-145165`（`removeSubsets()` 深层/宽文档 CPU 过高） | high | `domutils >=1.3.0 <=4.0.2` | `>=4.1.0`（最新 4.1.2） | `2.8.0`、`3.2.2`（`4.x` 链已于 `6e57a0bf` 升至 `4.1.2`） |
| `GHSA-67qx-9g9r-35qr` / `CVE-2026-145164`（`getFeed()` 嵌套 item 媒体对象放大） | high | `domutils >=2.8.0 <=4.0.2` | `>=4.1.0`（最新 4.1.2） | `2.8.0`、`3.2.2` |

旧链来源：`2.8.0` 经 `mjml → mjml-core → htmlnano → posthtml → posthtml-parser → htmlparser2@7.2.0 → domutils`；`3.2.2` 经 `cheerio@1.0.0/1.2.0`（`mjml-core` / `juice`）、`html-to-text@10.0.1 → htmlparser2@10.1.0`、`mjml-parser-xml@5.4.1` / `postcss-html@2.0.0 → htmlparser2@9.1.0`、`css-select@5.2.2/6.0.0`、`cheerio-select@2.1.0` 等。`4.0.2` 链（`sanitize-html → htmlparser2@12`）已通过 `htmlparser2@12>domutils: 4.1.2` 修复。

> 修复版本口径：`pnpm audit` 的 `patched_versions` 显示 `>=4.0.3`，但 npm 上 domutils 在 `4.0.2` 之后直接发布 `4.1.0`（不存在 `4.0.3`）；GitHub Advisory 的 `first_patched_version` 为 `4.1.0`，当前最新为 `4.1.2`，本豁免按 `4.1.0+` 口径跟踪上游。

## 2. 不可安全修复原因（2026-12-23 复核）

- npm 最新稳定版仍未迁移到 domutils 4：`cheerio@1.2.0` 依赖 `domutils ^3.2.2`，`html-to-text@10.0.1` 依赖 `htmlparser2 ^10.1.0`，`mjml@5.4.1` 的 `mjml-core` 钉 `htmlnano 3.3.1` / `cheerio ^1.2.0` / `juice ^11.1.1`，`cheerio-select@2.1.0` 依赖 `domutils ^3.0.1`；`mjml 6.0.0-alpha.1` 实验版同样未迁移。
- GitHub Advisory 明确 domutils 3.x 无修复，且 `cheerio@1.2.0` 不兼容 domutils 4。
- 隔离探针实测：强制全局 `domutils 4.1.2` 后 `cheerio` 的 `load` / `find` / `append` 均抛 `adapter.isTag is not a function`（domhandler 6 与 5 不兼容），会破坏 `mjml` / `juice` 邮件渲染。
- 替换 `mjml` / `html-to-text` 属大型运行时改造，且 mjml 链仍会带入旧 domutils；`pnpm patchedDependencies` 回移补丁不改锁文件版本，`pnpm audit` 仍报 high 且运行时补丁风险高。故选择受控豁免而非强行升级。

## 3. 补偿控制与风险边界

- `getFeed`：本仓不调用 `htmlparser2.parseFeed` / `getFeed`（外部 feed 解析用 `fast-xml-parser`，RSS/Atom 生成用 `feed@6.0.0`），该漏洞路径不可达。
- `removeSubsets`：仅由 `css-select` 在多根节点查询（`cheerio .find()`）时调用，本仓经 `mjml` / `juice` 处理受控邮件模板输入，无不可信 HTML 直接进入该链路；未削弱任何 lint / typecheck / test / build 门禁。
- 台账 `approvedPaths` 按 `pnpm audit --json` 实际命中的 154 条路径精确列出；新增路径不会被豁免，`security:audit-deps` 会继续阻断。
- `4.x` 链已通过 parent-scoped override 修复；`axios` 告警已于 `6e57a0bf` 清零。

## 4. 责任与复审计划

- **责任**：项目所有者（`CaoMeiYouRen`）。
- **复审触发**：每次依赖升级 PR、周安全审计、发布前安全审计；重点跟踪 `cheerio`、`html-to-text`、`mjml`、`htmlparser2` 是否升级支持 domutils 4.1.0+。
- **退出条件**：上游支持 domutils 4.1.0+ 并完成依赖升级后，立即删除两条 allowlist 条目与 `domutils 4.1.2` 之外的旧链残余；或到期前由项目所有者复审续期。
- **到期日**：`2027-03-31`（`reviewBy`），过期即由 `security:audit-deps` 在 error 模式判红。

## 5. 验证证据

- `pnpm security:audit-deps`：relevant risks 2（均 allowlisted），review gate Pass，allowlist 8 scheduled / 0 expired / 0 due soon / 0 missing。
- `pnpm security:alerts`：high+ blocking 0，2 条 domutils 告警 allowlisted，Review Gate Pass（未 dismiss 任何 Dependabot 告警）。
- `pnpm security:validate-overrides`：Pass。
- 隔离探针与审计快照保留在 gitignored `artifacts/probe-domutils4/`。
