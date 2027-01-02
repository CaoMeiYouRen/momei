# 安全开发规范 (Security Development Standards)

## 0. 事实源与边界 (Source & Scope)

### 0.1 唯一事实源
本文档是安全开发的详细实施规范，定义具体的安全控制措施和技术要求。

本文档与 `AGENTS.md` 第 7 节"安全与行为红线"的关系是**引用而非重复**：
- `AGENTS.md` 第 7 节定义项目级安全红线和禁止行为
- 本文档作为 `AGENTS.md` 第 7.2 节"终端操作安全"的详细实施规范，提供具体的技术要求和操作准则

### 0.2 非目标内容
以下内容不属于本规范范围：
- **Web 应用防火墙 (WAF) 配置**: 属于基础设施层面，请参考部署文档
- **数据库加密方案**: 属于运维安全范畴
- **CDN 安全配置**: 属于部署架构文档
- **API 响应时间**: 属于性能规范范围，参考 [性能基准与优化规范](./performance.md)

### 0.3 权限实现权威源
权限校验的技术实现以 `server/utils/permission.ts` 中的函数为准：
- `requireAuth(event)`: 校验用户是否已登录
- `requireAdmin(event)`: 校验用户是否为管理员
- `requireAdminOrAuthor(event)`: 校验用户是否为管理员或作者
- `requireRole(event, roles)`: 校验用户是否具有指定角色
- `requireWsAuth(request)`: WebSocket 场景校验用户是否已登录
- `requireWsRole(request, roles)`: WebSocket 场景校验用户是否具有指定角色
- `requireWsAdminOrAuthor(request)`: WebSocket 场景校验用户是否为管理员或作者

## 1. 身份验证与授权 (Authentication & Authorization)

-   **严格鉴权**: 所有涉及用户数据的 API 必须通过 `auth.global.ts` 或具体的路由中间件校验 `session`。
-   **权限最小化**: 严格区分角色权限。由于用户可能拥有多个角色（以逗号分隔），严禁使用 `role === 'admin'` 等判等逻辑。必须使用 `hasRole(role, 'admin')` 或 `isAdmin(role)` 等工具函数进行包含性校验。
-   **密码安全**: 严禁在数据库中存储明文密码。使用 Better-Auth 默认的安全哈希机制。

### 1.1 实现约束 (Implementation Guardrails)

以下约束由代码实现兜底，评审与新增接口时必须保持：

-   **安装接口**：`/api/install/*`（`status` 除外）必须经过安装守卫；支持 `MOMEI_INSTALL_TOKEN`，未配置时默认仅允许回环/私网来源，公网安装必须显式开启 `MOMEI_ALLOW_PUBLIC_INSTALL`。禁止恢复“首个注册用户自动成为管理员”的隐式提权。
-   **来源 IP 与限流**：限流 key 必须只包含 pathname，不得包含 query string；只有 `TRUST_PROXY=true` 时才读取 `X-Forwarded-For`，且部署方必须保证反向代理覆盖该请求头。
-   **上传**：上传路径前缀必须拒绝 `.` / `..`；危险扩展名（HTML/SVG/JS/PHP/Shell 等）始终拒绝；本地存储写入前必须校验最终路径位于存储根目录内。
-   **出站请求**：友链巡检、外部 Feed、AI 图片回源、音频探测与 Web Push 必须使用带 SSRF 校验的出站请求工具，拒绝私网/回环/链路本地/云元数据地址，并对重定向逐跳复检。
-   **定时任务**：生产环境的 `/_scheduled` 与 `/api/tasks/run-scheduled` 必须配置 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN`，不得仅凭可伪造请求头触发。
-   **发布审核**：普通作者的 `published` / `scheduled` 请求必须统一转为 `pending`；只有 `admin` 可以直接发布或设置定时发布，禁止作者通过定时任务绕过审核。
-   **评论**：评论读写前必须复用文章可见性校验；游客评论在配置验证码时必须校验验证码。
-   **邮件**：把用户输入拼入邮件 HTML 前必须转义，禁止直接拼接昵称、正文或邮箱。
-   **Demo / Test 模式**：生产环境默认禁用，需 `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true` 显式开启；生产 Demo 密码不得使用默认弱口令。

## 2. 数据安全 (Data Security)

-   **输入校验**: 所有 API 输入必须使用 `zod` 或类似工具进行模式校验，严禁直接信任 `getQuery` 或 `readBody` 的结果。
-   **防止注入**: 使用 Drizzle ORM 或类似工具的参数化查询，严禁拼接 SQL 字符串。
-   **敏感信息屏蔽**: API 返回结果前必须脱敏（如隐藏邮箱中间部分、去掉密码字段等）。
-   **Secrets 管理**: 严禁将 API Keys、数据库密码等提交至 Git。必须使用 `.env` 环境文件并在 `nuxt.config.ts` 中声明。

## 3. Web 安全防护 (Web Protection)

-   **XSS 防护**: 默认使用 Vue 的模板转义。对于 `v-html` 的使用必须进行严格审计。
-   **CSRF 防护**: 确保 API 启用了必要的 CSRF Token 校验或使用 SameSite Cookie 策略。
-   **CORS 策略**: 生产环境严禁配置 `Access-Control-Allow-Origin: *`。

## 4. 日志与监控 (Logging & Monitoring)

-   **日志审计**: 重要操作（登录、删除、权限变更）必须记录审计日志。
-   **无敏感信息日志**: 日志输出中严禁包含密码、Token、详细身份证据等信息。

## 5. 依赖与供应链安全 (Dependency & Supply Chain Security)

### 5.1 依赖审计

-   **定期更新**: 关注依赖包的安全漏洞公告（Dependabot / `pnpm audit`），高危告警优先处理。
-   **最小化依赖**: 引入新包需经过必要性评估，优先使用官方或社区公认的安全库。
-   **审计进 CI**: 依赖安全审计应纳入 CI 或定期回归任务，本地抽查不能代替流水线检查。

### 5.2 供应链信任边界 (Supply Chain Trust Boundary)

引入新依赖、MCP server、外部 skill/agent，或采纳 AI 推荐的包时，必须执行来源验证，不得默认信任：

1.  **AI 推荐包来源验证**: AI 推荐的包名常有相当比例在官方 registry 中不存在（幻觉包，研究实测至少 5.2% 的商业模型与 21.7% 的开源模型会推荐不存在的包，见 *We Have a Package for You! A Comprehensive Analysis of Package Hallucinations in Code-Generating LLMs*，Spracklen et al.，arXiv:2406.10279，USENIX Security 2025）。引入前必须在官方 registry 实际检索确认存在性，并核验拼写（typosquatting，如 `lodahs` vs `lodash`），不得凭包名直接安装。
2.  **钉版本 + 锁文件**: 依赖必须钉版本并提交锁文件（`pnpm-lock.yaml`）；CI / Dockerfile / 自动化脚本中的工具版本使用不可变版本（tag / SHA），禁止浮动标签。
3.  **外部技能 / agent / MCP 先验来源**: 引入外部 skill、agent 或 MCP server 前，必须核对来源仓库 URL 与维护组织是否为可信主体；警惕伪装成"有用文档 / 技能"诱导信任的投毒载体（TrustFall 教训），先验来源核验详见 [AI 资产治理规范 §2.2](./ai-governance.md#22-外部同步或平台提供资产)。
4.  **依赖方向约束**: 新增内部包或依赖时，遵守 [开发规范 §2.4 目录规划与依赖约束](./development.md#24-目录规划与依赖约束-directory-structure--dependencies) 的单向依赖约束，禁止循环依赖与应用层互依。

### 5.3 发布前安全告警门禁 (Release Security Alert Gate)

发布前必须执行 `pnpm security:alerts`（Dependabot / Code Scanning）与 `pnpm security:audit-deps`（pnpm audit）；release workflow 已将 `security:alerts` 作为独立步骤 `Run security alert gate` 执行，两者均接入 `release:check:full`。

-   **扫描范围**: Dependabot 与 Code Scanning 的 `open` 与 `dismissed` 都必须读取；`auto_dismissed` 不参与阻断。任一状态读取失败都按数据源缺口处理，不得只读 `open` 就判定通过。
-   **critical**: 一律不得存在，**被 dismiss 也算存在**；必须修复，或移除 / 替换受影响依赖与能力，不允许任何形式的豁免；两套台账对 critical 均不生效。
-   **high**: `open` 仅在 `no-fix`（上游无可用修复版本）或 `hard-fix`（本发布窗口无法完成）时可登记例外；`dismissed` 仅可按 `false-positive` 登记，且 `reason` 必须写明原 dismiss 原因。Code Scanning 必须按实例 `location` 登记，同一 rule 的其他实例不连带放行。
-   **moderate / medium 及以下**: 不阻断，随常规依赖升级消解；不得登记进 high 豁免台账。
-   **Code Scanning 范围外**: 位于 `tests/` 路径或带 test 分类的告警按仅观察处理，不计作豁免；`critical` 不受此范围外例外，仍按发布红线阻断。
-   **CodeQL 剥离逻辑告警**: `js/incomplete-multi-character-sanitization` / `js/bad-tag-filter` 会把单次 `replace` 剥离 `<script>` / `<!--` 判红。修复优先改为手写扫描（大小写不敏感、嵌套配对、标签名边界），且**未闭合时必须保留剩余内容**，否则会吞掉后续正文导致守卫漏扫；不得静默 `dismiss`。
-   **台账**: `.github/security/security-alert-exceptions.json` 为告警豁免台账（`version: 2`），字段至少包含 `id`、`source`、`severity`、`category`、`target`、`reason`、`review`、`tracking`、`expiresAt`；`target` 在 Dependabot 为包名、Code Scanning 为 rule id；Code Scanning 另需 `location`（实例文件路径），Dependabot 的 `path`（依赖路径）仅在数据源提供依赖链时校验（如 `pnpm audit` fallback）。`reason` 必须原样包含 GitHub 的 dismiss reason（如 `won't fix` / `tolerable_risk` / `used in tests`）。`expiresAt` 为 ISO 日期，到期即失效并重新阻塞；条件形式写在 `review` 中并由发布前人工复核。`critical` 与 `moderate` / `low` 不得登记。
-   **双台账分工**: `security-alert-exceptions.json` 处理 GitHub 告警级豁免；`dependency-risk-allowlist.json` 处理 `pnpm audit` 的依赖路径级风险。`pnpm audit` 绿灯不等于可发布，`audit.ignore` 不构成发布豁免。
-   **dependfix v0.2 repo-v1 迁移试点（2026-12-30，momei；2026-12-31 对齐）**: 新增机器事实源 `.github/dependfix-waivers.json`（`schemaVersion: 2`），落地 3 条活跃 High 豁免（domutils `#319/#320` 于 2026-12-31 对齐 `version_requirement: 3.2.2` 并改为 `mitigated`、2027-01-02 按当前 GitHub alert `version_requirement: 2.8.0` 重新对齐——存在修复版 4.1.0 但 cheerio@1.2.0 不兼容，保留补偿控制与 2027-03-31 到期；Code Scanning `#43` `false-positive` 不变；`owner/approvedBy: CaoMeiYouRen`、`approvedAt: 2026-12-30`）。**旧双台账（`dependency-risk-allowlist.json` / `security-alert-exceptions.json`）与旧门禁继续为发布权威**；未修改旧门禁脚本、未切换 `release` 到 repo-v1；仅以 dependfix CLI 只读验证（repo-v1 gate Pass：3 waived / 0 unfixed；#39–#42 test-only observe 等价）。旧台账退役与 repo-v1 发布切换需另行授权（等价双跑 + 审批/审计记录 + 保留一个发布周期或维护者确认）；详见 [repo-v1 迁移落地记录](../design/governance/2026-12-30-dependfix-v02-repo-v1-migration.md) §5。
-   **Weekly / Release 的 Dependabot 源 token**: `GITHUB_TOKEN` 的 `permissions.security-events` 只覆盖 Code Scanning，读取 Dependabot alerts 会 403；Weekly 与 Release 必须注入 `SECURITY_ALERTS_TOKEN`（workflow 表达式为 `secrets.GH_TOKEN || secrets.GITHUB_TOKEN`）。未配置时按既有 fail-closed 条目回退 `pnpm audit` 并标记降级；已配置但返回 401 / 403 时按 fail-closed 判 Reject，不得把该源降级为 warning。
-   **依赖台账复核日期**: `dependency-risk-allowlist.json` 的每条记录必须带 `reviewBy`（`YYYY-MM-DD`，UTC 自然日），`security:audit-deps` 会打印逐条剩余天数；`reviewBy` 过期或未登记即在 `--mode=error` 下判失败，30 天内到期给提醒，`--mode=warn` 只打印不判红。
-   **fail-closed**: 401 / 403 / 404、超时、429 / 5xx 重试耗尽、响应非数组、严重级别无法判定 → 判失败，不得视为“无告警”。仅当缺少 Dependabot 读取 token 时，允许回退 `pnpm audit` 并在证据中标记为降级（`fallback`）；权限、网络与响应异常仍按失败处理。Code Scanning 无等价回退，读取失败即阻断。
-   **dismissed / fail-closed 阻断**: `security:alerts` 不传 `--transition-mode`；`dismissed` high+ 与 fail-closed 数据源缺口均直接阻断，只允许按 `false-positive` 台账放行。过渡期退出依据与逐条处置见 [发布安全门禁 dismissed 与 fail-closed 对齐](../design/governance/2026-11-03-release-security-gate-dismissed-fail-closed.md)。
-   **分页口径**: GitHub Dependabot alerts API **不支持** `page` 参数（带 `page` 直接 HTTP 400），必须按响应 `Link` 头的 `rel="next"` 翻页；Code Scanning 支持 `page`，但统一走 `Link` 头最稳。
-   **执行位置**: 预检必须在版本提升之前；阻断检查在发布动作之前；周回归复用同一门禁。
-   **豁免有期限**: 到期或上游发布可用补丁后必须复核并移除条目，不得长期挂账。

## 6. 终端命令与自动化安全 (CLI & Automation Security)

在执行任何自动化脚本或终端操作时，必须遵循以下安全准则：

-   **环境检查**: 在执行任何 shell 命令之前，必须先检查当前的操作系统 (Windows, Linux, macOS) 和运行环境 (CMD, PowerShell, Bash 等)，确保命令语法的兼容性。
-   **路径校验**: 在执行涉及文件或文件夹删除的命令 (如 `rm`, `dir /s`, `rd` 等) 前，必须显式验证目标路径的存在性及有效性。
-   **空路径规避**: 严禁将空字符串、未定义的变量或通配符（如 `/*`）单独作为路径参数传递给删除命令。严禁执行类似于 `rm -rf /` 或 `rm -rf $EMPTY_VAR/*` 的高危操作。

## 7. 不可简化清单 (Non-Negotiable Checklist)

以下项目绝对不能简化，无论采用何种实现策略：

- **输入校验**: 所有 API 输入必须经过 `zod` 或类似工具校验
- **鉴权逻辑**: 涉及用户数据的接口必须有正确的权限边界
- **XSS 防护**: 用户输入渲染到页面前必须转义或清理
- **SQL 注入防护**: 必须使用参数化查询，严禁拼接 SQL
- **敏感信息脱敏**: API 返回前必须隐藏密码、Token 等字段
- **错误处理**: 关键操作的异常不能静默吞掉，必须记录或抛出
- **国际化文本**: UI 文本必须使用 `$t()` 包裹，不能硬编码

定制建议：
- 支付系统：增加"幂等性检查"和"审计日志"
- 数据迁移：增加"回滚路径"和"数据校验"
- 前端组件：增加"键盘导航"和"屏幕阅读器标签"
