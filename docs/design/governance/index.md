# 专项设计与治理索引 (Governance & Delta Index)

本文档收录跨模块专项设计、治理契约、迁移方案、执行态补充与阶段复盘。它们不再与模块总设计混放，避免 `docs/design/modules/` 同时承担“稳定总览”和“增量治理”两类职责。

使用约定：

- 模块的稳定高层入口统一放在 [模块总设计索引](../modules/index.md)。
- 本目录只保留专项结论、治理边界、迁移契约、执行矩阵与阶段复盘。
- 若某份专项文档已经无法代表当前实现，应收敛为更短的 delta 文档，或直接归档 / 删除。

## 系统治理与运行时边界


- **[Backlog 双轴优先级决策](./2026-11-26-backlog-dual-axis-priority)**: issue #1098 的落地依据；记录与 4 维准入矩阵的分工、评分锚点取舍、候选表边界与阶段留痕方式。
- **[文档规范压缩说明](./2026-11-23-docs-standards-compression)**: `documentation.md` / `planning.md` 回到候选行数线内的压缩理由、逐节映射与影响边界。
- **[i18n 镜像同步窗口可执行性评估](./2026-11-27-i18n-sync-window-review)**：以 roadmap 源提交间隔与四语 `last_sync` 为样本，判定维持 `must-sync 60 / summary-sync 120`，并给出重开评估的触发条件与「摘要锚点核对」候选。
- **[文档维护陷阱清单](./documentation-maintenance-traps)**: [文档规范 §5.4](../../standards/documentation.md#54-规划与治理维护陷阱) 的逐项展开，承接 marker 成对、锚点与相对链接深度、表格插入行、数字可复算等长期维护陷阱。

- **[系统配置深度解耦与统一化](./system-config-unification)**: `system.md` 的配置治理补充，聚焦来源解释、锁定与审计口径。
- **[存量代码注释治理与注释漂移治理](./comment-drift-governance)**: 第三十阶段治理切片文档，聚焦设置来源判定、locale 归一化与请求上下文挂载链路的高价值注释补强。
- **[ESLint / 类型债与规则收紧治理](./eslint-type-debt-tightening)**: 第三十阶段治理切片文档，聚焦 `utils/shared` 生产源码范围的 `no-explicit-any` 上收、命中清单与回滚边界。
- **[脚本治理与量化基线设计](./script-governance)**: 聚合 backlog、planning、development 中分散的 script-first 规则，聚焦长期脚本资产、量化口径、固定回归接入顺序与首批新增治理脚本候选。
- **[配置项多语言国际化与回退治理](./settings-i18n-fallback-governance)**: `system.md` / `i18n.md` 的联合治理补充，聚焦管理员可编辑配置的结构化多语言存储、旧值兼容与统一回退链。
- **[Windows 本地 Dev / Build 性能治理](./windows-dev-build-performance-governance)**: 本地 Windows 生命周期治理文档，聚焦首请求阻塞、构建尾耗时、量化脚本与后续切片边界。外部调研报告见 `research-output/nuxt-windows-build-slow-2026-06-04.md`。
- **[Post 元数据统一化迁移方案](./post-metadata-unification)**: `blog.md` / `system.md` 之间的跨模块专项文档，聚焦 `Post` 元数据模型统一与迁移。
- **[依赖 override 区间与 patched 版本对齐校验](./2026-09-03-dependency-override-patched-version-validation)**: `pnpm-workspace.yaml` 的 override 区间必须同时满足「装到的最高版本 ≥ advisory patched 阈值」，配套 `security:validate-overrides`。
- **[Dependabot major 升级自动合并门禁](./2026-11-26-dependabot-major-merge-guard)**: 以检测脚本 + `Dependabot Major Guard` 检查 + `semver-major` 标签阻止 major 升级自动合并，minor / patch 维持原节奏；含回滚边界。
- **[发布前安全门禁 dismissed 与 fail-closed 对齐](./2026-11-03-release-security-gate-dismissed-fail-closed)**: `security:alerts` 的 dismissed high+ 与数据源缺口判定口径，规范正文见 [安全开发规范 §5.3](../../standards/security.md)。
- **[domutils 2.8.0 / 3.2.2 HIGH 受控豁免](./2026-12-23-domutils-allowlist-exception)**: `GHSA-42h4-gpjh-8xhf` / `GHSA-67qx-9g9r-35qr` 上游无兼容补丁且强升 domutils 4.1.0+ 破坏 cheerio@1.2.0 的兼容性证据、风险边界与 `2027-03-31` 复审计划；旧台账见 `.github/security/dependency-risk-allowlist.json`，dependfix repo-v1 登记为 `mitigated` / `installedVersion: 2.8.0`（2027-01-02 对齐当前 alert，见 [repo-v1 迁移记录](./2026-12-30-dependfix-v02-repo-v1-migration) §6）。
- **[momei dependfix v0.2 repo-v1 迁移落地记录](./2026-12-30-dependfix-v02-repo-v1-migration)**: 2026-12-30 新增 `.github/dependfix-waivers.json` 3 条活跃 High 豁免（domutils #319/#320 于 2026-12-31 对齐 3.2.2 并修正为 mitigated + Code Scanning #43 false-positive），只读 gate/reconcile 与 test-only observe 等价证据；旧双台账保留权威、release 未切换。
- **[2027-01-01 Open PR 处置记录（2026-12-31 用户裁定）](./2027-01-01-open-pr-disposition)**: 2027-01-01 对 6 个 Dependabot open PR 逐条审查：合并 #1254/#1252/#1251/#1248，保留 #1237（候选 G 前置）与 draft #1221（子包 ESLint 10 迁移前置）；含 diff override/锁文件补齐与残余待决。
- **[2027-01-02 PR #1237 与 #1221 推进记录](./2027-01-02-pr-1237-1221-disposition)**: 用户 2027-01-01 裁定推进两 PR；#1237 dependfix 2.1.0 输入/权限/Node 兼容核对 + legacy 与 repo-v1 等价双跑后合并（`a4c9c40c`）；#1221 由 master 子包 ESLint 10 + eslint-config-cmyr 3.0.0 迁移覆盖并关闭；repo-v1 发布门禁切换仍待授权。
- **[tar override 升级与 html-minifier 孤儿依赖移除记录](./2026-12-30-tar-override-upgrade-and-html-minifier-removal)**: 2026-12-30 CI 阻断修复；`tar` override `^8.0.5` → `^8.2.3`（覆盖两条 high），移除无修复且未使用的 `html-minifier`（html-minifier-terser@7.2.0）根依赖与 externals 条目；`security:audit-deps` 恢复 Pass。
- **[minimatch 11.x override 抬升记录](./2026-12-30-minimatch-override-bump)**: 2026-12-30 修复 Dependabot Updates `security_update_not_possible` 与 alert #331（GHSA-p9q2-3w37-w9wr，medium）；minimatch 11.x 地板抬到 `^11.0.25` 并新增 `minimatch@^11.0.0` 版本区间 override，lock 收敛为 `11.0.31`。
- **[包体余量与 MDI CSS 子集化](./2026-11-27-bundle-budget-mdi-subset)**：keyCss 60.49KiB → 10.92KiB gzip，删除 418KB 未使用图标 CSS；含 top 贡献者与不瘦身实测依据。
- **[非字阶字号评估与 token 化](./2026-11-27-font-size-tokenization)**: 3 个高频非字阶字号抽为等值 token（+50 条，覆盖率 59.57% → 70.43%），其余 102 条按分组理由保留。
- **[CWV 断言门禁与移动形态基线](./2026-11-27-cwv-assert-gate-and-mobile-baseline)**：`--assert` 双闸（绝对上限随基线 ×1.5 放大 + 相对基线 25% 回归）、fail-closed 判定、桌面与移动基线文件与共享主机环境边界。
- **[重复代码收敛评估](./2026-12-02-duplicate-code-evaluation)**：0.32% → 0.31% 的两处落地、未达 ≤0.28% 的结构性原因（认证页骨架暂停）与跨包同形不合并判定（第八十九阶段 89.4 事实源）。
- **[包体预算重定标与 shared chunk 单列预算](./2026-11-27-bundle-budget-recalibration)**：三项配额按实测收紧（`coreEntryJs` 310KB / `maxAsync` 100KB / `keyCss` 16KB）并新增 shared chunk 192KB 上限；含 top 异步 chunk 归因与 markdown-it 共享包判定。
- **[包体预算 keyCss 重定标（2026-12-12）](./2026-12-12-bundle-budget-recalibration)**：`keyCss` 14KB → 24KB，解除 Release 的 `test:perf:budget:strict` 阻断；含 1.7.0 升级既有漂移证据、三处联动与入口 CSS 增长来源跟进。
- **[包体预算 keyCss 重定标（2026-12-17）](./2026-12-17-bundle-budget-recalibration)**：`keyCss` 24KB → 32KB，解除 Nuxt 4.7 / Vite 8.4 / Rolldown 1.5 升级后组件 CSS 合并进入口样式导致的 Release 阻断；含新旧产物字节对照、三处联动与总 CSS/首屏 JS 下降证据。
- **[文章详情页按需 hydration 评估与基线](./2026-12-04-article-detail-hydration-assessment)**：第九十二阶段 92.1.1 的事实源；记录路由 chunk / 共享 markdown 栈 / CWV 基线、三个非首屏组件的延迟 hydration 选型与回滚边界。
- **[质量门阈值重定标](./2026-11-05-quality-gate-recalibration)**: 首屏包体、重复代码 clone 数与 E2E 环境性失败的重定标依据（用户确认选项 A）。
- **[Node 26 运行时基线评估与单点化](./2026-11-14-node-26-runtime-baseline)**: `.nvmrc` 为唯一版本声明，Dockerfile / workflows 为其副本。
- **[GitHub 协作边界与推送授权治理](./2026-11-12-github-collaboration-and-push-authorization)**: 人工协作与定时任务共用同一套边界，权威口径见 [Git 工作流规范 §6–§7](../../standards/git.md)。
- **[管理端单测等待口径与 networkidle 处置结论](./2026-11-18-test-flake-waiting-and-networkidle)**: 第七十九阶段条目 1 的事实源，记录「交互 → 等待可观测状态 → 断言」的统一辅助与 `networkidle` 明确保留结论。
- **[`@vite-pwa/nuxt` 2.0.1 追溯评估与去留结论](./2026-11-18-vite-pwa-nuxt-2-retrospective)**: 第七十九阶段条目 6 的事实源，记录 major 静默落地后的影响面、构建产物实测、保留结论与回滚步骤。
- **[多包发布架构设计](./package-publishing)**: `packages/` 子包的自动化 npm 发布与 OIDC Trusted Publishing 方案。

## AI、国际化与自动化专项

- **[AI 成本治理与多用户配额](./ai-cost-governance)**: `ai.md` 的治理补充，聚焦额度、失败扣额与后台审计口径。
- **[ASR 性能与体验优化](./asr-performance-optimization)**: `asr.md` 的专项优化，聚焦临时凭证、压缩与异步追踪。
- **[国际化扩展与多语言 SEO 统一设计](./i18n-seo-unification)**: `i18n.md` 的专项扩展，聚焦 Locale Registry、语言就绪度与 SEO 契约统一。
- **[国际化字段治理与共享文案边界收敛](./i18n-field-governance)**: `i18n.md` 的执行态治理补充，聚焦 missing blocker、运行时加载边界、共享 key 准入标准与第三十阶段关闭口径。
- **[国际化状态文案去重与静态映射](./2026-12-04-i18n-status-deduplication)**：第九十二阶段 92.4.1 的事实源；状态类重复组 56 → 48、跨模块 25 → 17，记录 common 状态键、8 处动态拼接静态映射与 allowlist 收敛。
- **[请求级 i18n 上下文（ALS）缺陷评估与处置决策](./2026-11-24-i18n-als-locale-resolution)**: `server/middleware/i18n.ts` 的 ALS 注入失效缺陷三案比较（框架级 asyncContext / 显式传参 / 保持现状），本批按 kill-switch 采用「保持运行时行为 + 修正事实陈述」，实施前置与跟踪条件见 backlog #5。
- **[CLI / MCP 自动化能力扩展设计](./cli-mcp-automation)**: 自动化工具链专项文档，聚焦 CLI、MCP 与脚本化协作边界。
- **[OpenCode + GitHub Codespaces 提供商收敛集成方案](./opencode-codespaces-provider-integration-plan)**: 聚焦 Hermes 编排下的 Codespaces 执行链路，并将模型提供商收敛为 opencode-go / deepseek。
- **[CLI / MCP API 客户端代码复用优化方案](./cli-mcp-api-client-reuse)**: CLI 与 MCP 包的 API 客户端代码复用治理文档，覆盖 Phase 54 阶段一与 Phase 55 阶段二的接口扩展与方法补齐。
- **[文章批量翻译编排能力评估](./batch-translation-orchestration)**: `ai.md` / `cli-mcp-automation.md` 的专项评估文档，聚焦批次范围冻结、父子任务模型、确认流与 Serverless 边界。
- **[i18n 首屏翻译命中矩阵与回退策略](./i18n-first-screen-hit-matrix)**: 加载链路、首屏路由模块命中矩阵与缺失回退口径。

## 文档、规范与流程治理

- **[破坏性提交人工审查](./2026-11-21-breaking-change-human-review)**: 记录 `!` / `BREAKING CHANGE:` 提交的人工确认门、`Breaking-Review:` 记录格式、squash 合并与机检节奏；规范本体见 [开发规范 §2.7](../../standards/development.md)。
- **[规划文档模型 v1 落地说明](./2026-11-20-planning-document-model-v1)**: 定义阶段 / 大条目 / 小条目三级粒度、6 列进度表、4 列归档索引与 6 项归档块字段；规范本体见 [规划文档模型 v1](../../standards/planning-docs.md)。
- **[docs:check:source-of-truth freshness 判定重构](./2026-08-29-docs-source-of-truth-freshness-redesign)**: 治理改动单点说明；规范本体见 [文档规范 §6.3](../../standards/documentation.md) 与 [翻译治理指南 §2.1](../../guide/translation-governance.md)。
- **[API 测试分层规则](./api-test-layering)**: 固化 API 测试文件的目录归属，消除 `tests/server/api/` 与 `server/api/**/*.test.ts` 双轨并存。
- **[Nuxt 4.5.0 `$fetch` mock 失效与修复工作流](./2026-07-23-nuxt-450-fetch-mock)**: 测试规范 §9 / §10 的事实源；记录 auto-import 变更导致 `vi.stubGlobal` 失效的排查路径与「最小复现 → 定向 subset → 批量修复 → CI 裁决」工作流。
- **[Session Wisdom 蒸馏机制](./session-wisdom-distillation)**: `.session/wisdom.md` 的临时知识点提纯规则与永久落点。
- **[文档前门与分层设计（momei 试点）](./2026-12-13-docs-front-door)**: 第九十六阶段设计工件；定义人类前门与项目治理的分层、README / 首页 / quick-start / 导航合同、行数门禁接线与 P2 后续切片。上游来源为 issue #1178。
- **[第九十六阶段候选草案](./2026-12-10-phase96-candidates)**: 下一阶段闸门的前置盘点（CI / PR / issue / 安全 / 覆盖率 / 复用 / i18n / 字号 / 包体 / 规则债）与候选 A–H 的范围、验收、风险、评分和组合建议；候选 H 为文档前门，已按组合戊立项为第九十六阶段，A–G 顺延第九十七阶段候选。候选草案自本阶段起统一落 `docs/design/governance/`。
- **[第九十九阶段候选草案](./2026-12-16-phase99-candidates)**: 下一阶段闸门前置盘点（2026-12-16 起草，2026-12-21 复核，2026-12-24 事实同步，2026-12-26 下一阶段复核）与候选 A–H（覆盖率/规则债/UI 暗色 tint/性能/文档前门/脚本注释/视觉参考态/caomei-ui 1.9.0）范围、验收、风险、评分、组合建议与决策清单；2026-12-26 复核结论：推荐组合仍为甲（H+A+B+G）；用户 2026-12-26 决策卡选择组合甲并立项为第九十九阶段。
- **[第九十八阶段候选草案](./2026-12-15-phase98-candidates)**: 下一阶段闸门的前置盘点（2026-12-15 CI / issue / 安全 / 覆盖率 / 规则债 / 字号 / 包体 / 文档 / 脚本）与候选 A–G 的范围、验收、风险、评分和组合建议；候选 B / C / D / F 已选定（组合己）并立项为第九十八阶段，A / E / G 顺延。

## 内容分发、订阅与执行态补充

- **[第三方分发解耦与投递控制](./content-distribution-governance)**: `third-party.md` 的分发治理补充，聚焦外部分发状态机与投递边界。
- **[渠道分发模板与标签适配方案](./content-distribution-template-tag-adaptation)**: `content-distribution-governance.md` 的增量方案，聚焦渠道内容模板与标签适配收口。
- **[外部 RSS / RSSHub 聚合挂载设计](./subscription-external-feed-aggregation)**: `subscription.md` 的专项增量文档，聚焦外部源统一接入、缓存降级与首页挂载模型。
- **[可缓存公开接口清单](./cacheable-api-inventory)**: `blog.md` / `system.md` 的运行期治理补充，聚焦已接入统一缓存复用层的公开读接口、TTL、失效策略与观测 namespace。
- **[迁移链接治理与云端资源重写设计](./migration-link-governance)**: 对象存储域名切换与旧站链接修复的统一管线。

## 组件库迁移与视觉一致性

- **[caomei-ui 高级组件接入评估（富文本 / 图表 / 二维码）](./2026-12-02-caomei-advanced-components-evaluation)**: 期 1 富文本替换方案、期 2 图表 POC 的包体与视觉前置、二维码不排期结论。
- **[PrimeVue → caomei-ui 迁移方案](./2026-09-18-primevue-to-caomei-ui-migration-plan)**: 迁移批次、组件映射、样式层叠与验收质量门（§8.2 截图识别层）。
- **[视觉一致性门禁](./2026-10-13-visual-parity-gate)**: 逐路由「当前渲染 vs 迁移前 PrimeVue 参考态」门禁的落地方式、分级预算、参考态采集与上游反馈路径。
- **[视觉一致性偏差处置表](./visual-parity-deviation-register)**: 已接受偏差的区域 / 差异像素 / 通道①~④ 处置 / 责任人登记。
- **[界面自检清单与视觉债治理计划](./2026-10-26-ui-review-checklist-plan)**: 从通用 UI 规则中筛出 U1–U6 检查项、筛选口径、执行切片与验收标准（候选，待上收）。
- **[需向上游 caomei-ui 反馈的问题清单](./2026-09-25-caomei-ui-upstream-feedback)**: 迁移中实测确认的库侧缺口与文档缺口及上游落点。
- **[B4 迁移清单（开工基座与现取复核）](./2026-11-06-b4-migration-inventory)**: 未迁移路由与文件映射、参考态纳入清单、在册族扩族策略。
- **[PrimeVue token 映射表（`--p-*` → `--caomei-*` / `--m-*`）](./2026-11-08-primevue-token-mapping)**: 由 `governance:check:token-map:doc` 校验文档与映射脚本一致。
- **[字号治理：字阶 token 与首批试点](./2026-11-13-font-size-scale-pilot)**: 字阶定义、分桶表快照与试点范围（数字以 `governance:inventory:font-sizes` 为准）。
- **[93.1 依赖窗口与 caomei-ui 1.6.0 升级](./2026-12-06-phase93-dependency-window)**: 升级适配、依赖告警处置与 PR #1142 结论。
- **[caomei-ui 1.7.0 升级与视觉回归](./2026-12-12-caomei-ui-1.7.0-upgrade)**: 同环境 1.6.0 ↔ 1.7.0 截图对照、Select 落点 / 分页文案 / 4–5px 抗锯齿归因与四类交互探针。
- **[caomei-ui 1.8.0 升级与视觉回归](./2026-12-19-caomei-ui-1.8.0-upgrade)**: 1.7.0 ↔ 1.8.0 消费面审计（焦点表达 / Message 图标对齐）、CI 等价字体环境复现、基线重采 3 张与 MultiSelect 宽度回归修复。
- **[caomei-ui 1.9.0 升级与视觉回归](./2026-12-26-caomei-ui-1.9.0-upgrade)**: 1.8.0 ↔ 1.9.0 消费面审计（MultiSelect 宽度根声明移除与 link-governance 绕过收敛、`registerLocale` 运行期响应、Dialog actions 包裹层）、视觉/parity/mobile 结果与已知本机 Gravatar 环境归因。
- **[caomei-ui 1.9.1 升级与适配记录](./2026-12-26-caomei-ui-1.9.1-upgrade)**: 1.9.0 ↔ 1.9.1 消费面复核（DataTable 非受控分页回写去重、Button reduced-motion 加载指示、`@tanstack/vue-table` 9.3.4 联动、`minimumReleaseAge` 同批豁免）、workaround 复核与质量门/视觉结果。
- **[caomei-ui 1.9.2 升级与适配记录](./2027-01-02-caomei-ui-1.9.2-upgrade)**: 1.9.1 ↔ 1.9.2 消费面复核（FormItem 隐藏控件聚焦、SelectButton / Slider 窄屏边界、`reka-ui` 2.13.1 与 `@tanstack/vue-table` 9.3.8 联动、`minimumReleaseAge` 豁免更新）、包产物对照与质量门/预算结果。
- **[第九十九阶段后续候选 C/D/E/F 评估](./2026-12-28-phase99-cdef-evaluation)**: 2026-12-28 评估报告（可行性/风险/成本/安全兼容/优先级；建议 D+F 下一阶段首批、C 需设计确认、E 暂缓；不自动立项/实施）。
- **[下一阶段规划评估（2026-12-30）](./2026-12-30-next-phase-planning-evaluation)**: 2026-12-30 只读复核后的下一阶段候选评估（C/D/E/F 延续 + G 安全门禁 repo-v1 切换、H Dependabot major、I UI 观察项；推荐甲 D+F，含容量估算、验收标准与待用户裁定点；不立项/不改阶段状态）。
- **[F 脚本路径误报与注释漂移首批清理（2026-12-30）](./2026-12-30-f-script-path-and-comment-cleanup)**: 2026-12-30 F 收口记录；documented-missing 1→0、comment-drift 141/1/6/176 → 136/0/0/176（1 TODO + 6 复述 + 5 契约注释），保留残余观察口径。
- **[I-W05 首页文章卡片「阅读更多」链接文案收口（2026-12-30）](./2026-12-30-i-w05-home-read-more-link-text)**: 2026-12-30 可选 I-W05 收口；隐藏上下文补文章标题、Lighthouse `link-text` 通过，含 28 格真实浏览器矩阵、U1–U6 自检与 320 既有溢出残余。
- **[2026-12-30 CWV 基线重采与包体复核（候选 D）](./2026-12-30-cwv-baseline-refresh)**: 2026-12-30 D 收口；按 HEAD `de801d05` 真实重采桌面 / 移动 CWV 基线（5 路由 × 3 次），记录环境与 commit、前后对比、门禁判定解释与包体预算复核；门禁阈值未改。
- **[node-forge 1.6.0 安全升级记录](./2026-12-29-node-forge-160-security-upgrade)**: 2026-12-29 将 override `node-forge` 升至 `^1.6.0`，修复 GHSA-9qhm-wq3j-j774 / GHSA-q5xr-2c22-5qfr 等 HIGH/low/moderate（仅 listhen/Nuxt dev 传递，生产 .output 不含）；含 frozen/typecheck/build/test 与 listhen HTTPS 证书冒烟。
- **[93.3.2 字号字面量 token 化评估](./2026-12-07-phase93-type-scale-evaluation)**: 32 处 SCSS 变量 + 13 处 `0.8125rem` 的精确替换方案、`xs-wide` 取值与 inventory 预期。

## 性能、缓存与流量

- **[94.1.1 首页首屏性能归因](./2026-12-07-phase94-first-screen-performance)**: 首页 CLS 0.33–0.38 的 layout-shift 来源、F1–F4 修复候选与验证口径；结论为延迟区段下推 + 订阅占位高度不一致。
- **[包体二次收紧评估](./2026-12-01-bundle-budget-evaluation)**: `keyCss` 16 → 14KB 收紧依据、实测余量与 `coreEntryJs` 维持 310KB 的理由（第八十九阶段 89.3 事实源）。
- **[首页 CWV 断言门禁](./2026-12-01-cwv-home-gate)**: 首页登记环境豁免并把 Lighthouse `performance` 分数纳入门禁的判定口径与重采基线（第八十九阶段 89.3 事实源）。
- **[入口包体构成与首屏 JS 收敛](./2026-11-13-entry-bundle-composition)**: `coreEntryJs` / `keyCss` 的口径与首屏收敛结论。
- **[性能优化历史记录](./performance-optimization-log)**: 已实施的性能优化条目与验证口径（阈值以 [性能规范](../../standards/performance.md) 为准）。
- **[Postgres 流量治理](./postgres-traffic-governance)**: 网络传输与 `pg_stat_statements` 开销分析及减列 / 缓存结论。
- **[Vercel 缓存穿透与 Bot 流量治理](./vercel-cache-bot-governance)**: 边缘缓存命中、Bot 流量与函数启停循环的处置记录。

## 质量与覆盖率治理

- **[99.2.1 覆盖率基线与切片锁定](./2026-12-26-phase99-coverage-gap)**: 第九十九阶段 99.2.1 的同源复算（branches 81.41%，22,869 / 28,089，目标 +52 分支）与 `post-distribution.ts` / `use-post-editor-voice.ts` 切片锁定。
- **[93.4 覆盖率基线与补测](./2026-12-07-phase93-coverage-baseline)**: 6 模块补测前后对比、风险与断言计划，functions 87.94% → 88.31%。
- **[94.4.1 覆盖率基线与模块选择](./2026-12-08-phase94-coverage-gap)**: 干净全量复算（branches 80.81% / functions 88.36%）、7 个失败优先模块与断言计划，确认走 branches ≥81.0% 口径。
- **[typed 生产面规则清零进度](./2026-12-01-typed-rule-zeroing)**: `no-unsafe-*` / `no-unnecessary-condition` / `restrict-template-expressions` / `explicit-module-boundary-types` 的分批清零、断言面（95.1 起 13 目录）与断言面外余量登记。
- **[95.3.1 覆盖率基线与 3 模块计划](./2026-12-09-phase95-coverage-gap)**: 干净全量复算（branches 81.04% / statements 90.85% / functions 88.41%，708 文件 / 6,784 例）、目标 +101 分支换算与 TTS / ASR / `ai/tts` 断言计划。
- **[98.2.1 非字阶字号逐档判定与暗色 tint 核验](./2026-12-15-phase98-type-scale-adjudication)**: 63 条 / 17 取值逐档结论（3 档 21 条归入字阶、5 档 17 条例外、9 档 25 条待人工审查）与 S2 暗色 tint 核验结论。
- **[95.4 非字阶字号逐档判定](./2026-12-09-phase95-type-scale-adjudication)**: 90 条逐档判定（5 处判定可替换但按 kill-switch 回退）、22 条例外登记（3 处 16px 已补注释）、63 条待设计确认与暗色 tint 边界；parity 82/82 失败故本批无渲染变化。


## 已归档文档入口

- 历史阶段规划稿、已完成评估、一次性执行记录与阶段分析报告统一迁入 [archive/](./archive/index.md)；本索引只登记**当前在役**的专项事实源。
- 已归档文档清单（含 2026-12-10 迁入的 29 份评估 / 批次记录）由 [archive/index.md](./archive/index.md) 单点维护，本文件不再逐项枚举。
