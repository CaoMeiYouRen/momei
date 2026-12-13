# 第九十六阶段候选草案

> **状态**: **组合戊已选定（2026-12-13）**。本文件是 [项目规划规范 §4.5 Step 7](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 下一阶段闸门的评估结论；用户选定候选 H（文档前门与分层）为第九十六阶段，A–G 顺延第九十七阶段候选。**2026-12-13 第九十六阶段归档后，组合甲（A + B + C）立项为第九十七阶段「质量续航」并已同日审计归档**；D / E / F / G 维持不纳入。

- 起草日期: 2026-12-10
- 上一阶段: 第九十五阶段已于 2026-12-10 审计归档（4 条闭环 + 95.3 按用户指示延后），归档结论见 [项目计划](../../plan/roadmap.md)
- 当前执行面（2026-12-10 18:00 快照）: `todo.md` 无进行中阶段；`git status` 干净；`master` 与 `origin/master` 同步于 `bc4c6e2e`
- 阶段主题建议: 覆盖率收口、语音直连缺陷修复与规则债续航

## 一、前置盘点（2026-12-10 18:00）

| 项 | 当前事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 远端 CI | master `bc4c6e2e` 的 Test / CodeQL / Deploy VitePress / TODO-to-Issue / Publish Docker 全部 success（Test run `48446652326`，2026-12-10 01:14Z）；Daily Dependency Risk Audit 与 Security Auto Fix 当日 success | 基线干净，无需先修 CI |
| open PR | 无 | 无 PR 待处置；依赖窗口只做观察 |
| open issue | 仅 #262（ESLint 严格规则分批跟踪），最后活动为 2026-12-09 95.1 回写，之后无新评论 / 新状态 | 规则债主线继续有效；按去重规则不重复评论 |
| 依赖安全 | `security:alerts` 上次 2026-12-05 Pass，6 条 allowlist 均 `reviewBy 2027-05-14`；下次安全审计 2026-12-12 | 本阶段只做常规复核，不做热修；不因「只是升版」跳过大版本纪律 |
| 归档一致性 | 本轮复跑 `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth,i18n}` 与 `governance:check:index:strict` 八项全绿（治理索引 74 文档 / 72 已索引 / 2 allowlist / 未登记 0，2026-12-10 归档后复算） | 新阶段闸门 Step 8 通过，无阻塞基座问题 |
| 文档 freshness | `source-of-truth` 只报 2 条 soft warning：en-US `index.md` 与 `guide/quick-start.md` 97 天未维护（源未变） | 非阻塞；若做须逐篇核对内容，不得只抬 `last_sync` |
| 覆盖率 | branches **81.26%**（22,903 / 28,184）、statements **90.96%**、functions 88.43%、lines 91.1%；干净全量 709 文件 / 6,822 例（+1 跳过）EXIT 0（95.3 收口，末 2 例在全量测量后追加，下批复算略高） | 目标 ≥81.4% 差 **39** 分支；剩余可测业务分支集中在 `server/services/ai/tts.ts`（37）与 TTS / ASR 守卫型分支 |
| 结构复用 | `duplicate-code` 实测 **0.30%**（37 clones / 531 行，1253 sources，2026-12-10 复跑，review gate Pass） | 认证页骨架（145 行 / 26.6%）按用户决定暂停，0.28% 目标仍不可达 |
| 国际化 | `i18n:audit:duplicates` **40 组 / 90 keys / 17 组跨模块**（2026-12-10 复跑）；`i18n:audit:missing` 0；五语一致 | 剩余多为模块内同义串（如 `listmonk_access_token` / `memos_access_token`），边际收益递减 |
| 字号 | 463 条 `font-size:` 声明 / token 化 **376（81.21%）** / 可等价替换 0 / 非字阶 **85**（其中 **63 档待设计确认**）/ scss 变量 2（2026-12-10 复跑） | 等值替换线已收口；剩余 63 档属设计判断，须用户 / 设计确认后才可动 |
| 包体 | 第九十四阶段收口口径：`coreEntryJs` **299.38 / 310KB**（余 10.62KB）、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.95 / 14KB | 异步面余量 5.51KB，图表类 POC 仍无安全余量 |
| ESLint 规则债 | 12 个已处理切片复跑 warning **0** / 显式豁免 0（2026-12-09 artifact）；`explicit-module-boundary-types` 面外 3 → 0 且断言面 13 目录（95.1）；`no-unsafe-*` 面外残留 3 处已登记边界；非千级 `[0]` 规则里只剩 `no-unsafe-call` 未开工，`unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 已在生产 TS 面 `[1]`、`no-unnecessary-condition` 由 governance 脚本提级 | 下一批是「补面外余量 + 升 error / 接入断言」形态，而非从零清零；千级项不在本阶段范围 |
| 治理索引 | `governance:check:index:strict` 已升为 weekly / PR 必过（95.2）；未登记 0 | 复发通道基本关闭，剩余为新增文档的日常登记 |
| 回归窗口 | `docs/reports/regression/current.md` 8 条 / 已达 `maxEntries = 8`，最近一条为 2026-12-10 第九十五阶段收口 | 阶段收口写新记录前须先滚动归档最旧窗口 |
| 审计节奏 | security 上次 2026-12-05（下次 12-12）；UI 上次 2026-12-04（下次 12-11）；`uiOpenBlockers = 0`、`uiFindingsPendingReverify = 2` | 周期未到；UI-B01 / UI-B02 复验随本周 UI 审计 |
| 发布状态 | 最新 release **v1.33.0**（2026-12-05）；此后 master 累积 **126** 个提交（`git log v1.33.0..HEAD`，2026-12-10 复算） | 发版由用户手动触发，不阻塞阶段立项 |

> 说明: 覆盖率、包体为 2026-12-09 / 12-10 第九十五阶段收口口径；`duplicate-code` / i18n / 字号 / 治理索引 / docs 八项为本轮（2026-12-10）复跑；ESLint 面外余量见候选 D，立项开工时须重跑单规则复算。

## 二、候选评估

> **候选来源**: A–E 来自 [backlog](../../plan/backlog.md) 长期主线的当期切片，F–G 为短期 / 一次性候选或跟踪项，无跨阶段打包。

### 候选 A：覆盖率有效性收口 —— `ai/tts` 业务分支与 TTS / ASR 守卫分支

- **来源**: backlog 长期主线 **#1**（测试覆盖率与有效性治理）当期切片（95.3 延后量的直接延续）。
- **范围**: ① `server/services/ai/tts.ts` 未覆盖业务分支 **37 条**（计费回滚、podcast 检查点、成本估算兜底，行号清单见 [95.3 覆盖率缺口记录](./2026-12-09-phase95-coverage-gap.md)）；② `use-tts-volcengine-direct` / `use-asr-direct` 的守卫型迟到事件分支（TTS 7 + ASR 11 = 18 条，可测）；③ 结构性不可达 10 条（空载荷 base64 兜底）**不再投入**，按失败 / 边界优先只补真实路径。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches **≥81.4%**（按当次分母重算 `ceil(0.814 × 分母)`，本次快照需 **+39**）；statements 不低于 90.96%；新增用例覆盖真实失败 / 边界路径，不补恒真断言，不新增 `.skip` / `c8 ignore`，不放宽阈值。
- **不做**: 不补 `.vue` 模板分支（需视觉回归，单独立项）；不为数字铺量 `scripts/**`；`server/services/post-distribution.ts`（45 条）留独立批次；剩余量未达目标时按 kill-switch 保留现基线并退回 backlog #1。
- **风险**: 主要风险是为凑分支写"能跑到但无断言价值"的用例；须坚持失败 / 边界优先，未达目标允许按 kill-switch 收口。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 5 / Difficulty 3 / Risk 1 → **Score 2.0**；双轴 重要 3 / 紧急 3 / 建议 延后（治理节奏内推进）。

### 候选 B：`use-asr-direct` 在 `CONNECTING` 阶段 `stop()` 的悬挂修复

- **来源**: backlog 长期主线 **#1** 遗留治理项（95.3 复算时登记）。
- **范围**: `composables/use-asr-direct.ts` 的 `connectVolcengineWebSocket` 在 `stop()` 先置 `ws = null` 后，`socket.onclose` 因 `ws !== socket` 早退，`connect()` Promise 既不 resolve 也不 reject；`composables/use-post-editor-voice.ts` 的 `await connect()` 因此可能永久悬挂。修复方向：早退分支在 `!settled` 时 `rejectOnce`（或等价收敛），并保留「迟到事件不触发重连」的既有守卫语义。
- **验收**: 新增定向用例覆盖「CONNECTING 中 stop → connect 立即 reject 且不重连」「OPEN 后 stop → 仍按原语义走 800ms 延迟关闭」；`pnpm exec vitest run composables/use-asr-direct*` 通过；`pnpm typecheck` / `pnpm lint` 0 error；不引入 `any` / `ts-ignore`。
- **不做**: 不重构直连状态机；不改服务端回落策略；不与覆盖率补测混在同一提交。
- **风险**: 低。改动集中在单个早退分支，但需确认 `onerror` / `onclose` / `onopen` 三条守卫语义一致，避免把真实错误吞掉。
- **容量**: 1 大条目 / 1 小条目 / 约 1-2 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.75**；双轴 重要 3 / 紧急 3 / 建议 延后。

### 候选 C：国际化重复组第四轮（40 → ≥32）

- **来源**: backlog 长期主线 **#5**（国际化运行时加载与文案复用治理）。
- **范围**: 从剩余 40 组中挑选「模块内对象语义不同、但可安全上收」的字段（如 `admin-settings` 的 `listmonk_access_token` / `memos_access_token` 同值 `Access Token`），目标收敛 **≥8 组**，同步更新 `scripts/i18n/duplicate-group-allowlist.json` 与复核日期。
- **验收**: `i18n:audit:duplicates:gate` 通过且无失效 allowlist；`i18n:check-sync` 五语一致；`i18n:audit:missing` 保持 0；跨模块 key 合并前确认目标路由会加载该模块。
- **不做**: 不强行合并跨模块对象语义；不为降组数破坏既有 key 语义（95.5 的 `role_user` 即因目标路由不加载而保留）。
- **风险**: 低；主要是语义判断与五语同步成本，边际收益最低。
- **容量**: 1 大条目 / 1 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 / 建议 延后。

### 候选 D：规则债第十五批 —— 未开工规则与面外余量收口

- **来源**: backlog 长期主线 **#10**（依赖与静态规则债治理），issue #262 跟踪。
- **范围**: 95.1 已把 `explicit-module-boundary-types` 面外 3 命中清零并把断言面扩到 13 目录；`no-unsafe-*` 面外残留 3 处（better-auth `$store` atom 的 payload 泛型 `any`）已登记为未覆盖边界，不强行断言。`governance:audit:eslint-debt` 现有 12 切片均为已清零规则（warning 0 / 显式豁免 0），本批改做「未开工规则 + 已开规则的面外余量」：① `no-unsafe-call`（唯一仍全仓 `[0]` 的 typed 安全规则）复算命中后按文件分片清零；② `unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 已在生产 TS 面 `[1]`，复算测试 / 脚本 / `.vue` 面余量，可清零的收口、达标项升 `[2]` 并接入 weekly 断言；③ `no-unnecessary-condition` 现由 governance 脚本临时提级，评估固化为配置层。**不碰千级项**（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）。
- **验收**: 所选规则在处置面内 0 命中 / 0 新增显式豁免；负向夹具 1 → EXIT 1、移除后 EXIT 0；`pnpm lint` / `pnpm typecheck` / 定向测试通过；规则在主配置维持 `[0]`（避免一次性全仓阻断）；回写 issue #262。
- **不做**: 不处理千级规则；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零用 `any` / `ts-ignore` / `eslint-disable` 逃逸。
- **风险**: 中低。切片选择依赖复算结果，边界不清时容易把"业务上真可能为 null"的分支误删。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.5**（边界档，需用户确认才受控纳入）。**kill-switch**: 复算发现所选切片 warning > 60 或需改动业务判定语义 → 退回 backlog，改换更小切片。

### 候选 E：UI 非字阶 63 档设计确认与暗色 tint

- **来源**: backlog 长期主线 **#11**（UI 视觉质量与界面自检治理）。
- **范围**: 95.4 已逐档判定 90 条非字阶，落地 5 处 ≤0.4px 替换后剩 **85 条**，其中 **63 档待设计确认**（0.65 / 0.7 / 0.8 / 0.9rem、1.2 / 1.35 / 1.75 / 2 / 2.5 / 3rem 等，含 `.section__title` 的 1.75rem）；另暗色 tint（`primary-50/100`、`surface-0`）属 UI 自检 S2 专项。
- **验收**: 63 档逐档有「归入既有字阶 / 登记例外」结论；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；浏览器证据写入 `artifacts/review-gate/`；`lint:css` 通过。
- **不做**: 不按现值批量替换；不改设计令牌数值；不为过视觉门禁放宽预算。
- **风险**: 档位涉及设计判断，`.section__title` 改动会改变首屏版式；本机视觉基线与容器字体栅格化漂移（95.4 已抽样确认），parity 只能以 CI 为裁决。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，须用户明确确认）。**kill-switch**: 任一改动页 parity 差异无法逐条归因，或非字阶数量未下降 → 停止替换并回退该批。**前置**: 需用户 / 设计确认档位取舍，未确认前只做评估不允许批量替换。

### 候选 F：caomei-ui 图表 POC（`/admin/ai` 单页）

- **来源**: backlog 长期主线 **#12**（caomei-ui 高级组件接入）期 2 预研。
- **范围**: 只对 `/admin/ai` 使用统计一个代表页接入 `CaomeiChart`（`echarts` + `vue-echarts`），先建视觉基线与包体测量，再决定是否全量。
- **验收**: 图表可读性截图、`test:perf:budget:strict` 不越线、parity 通过。
- **不做**: 未验证前不替换其他页面；不与功能条目混提。
- **风险**: `echarts` 体积大，异步面仅余 **5.51KB**，大概率触发包体预算，需独立异步 chunk 与重新定标评估，返工概率高。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 3 / Difficulty 4 / Risk 4 → **Score 0.75**；按 [§3.3](../../standards/planning.md#33-准入基准-decision-rules) ≤1.0 **不建议上收**，保留为技术预研候选。

### 候选 G：Postgres Tier 3（Bot 分级缓存 + Vercel KV）

- **来源**: backlog 长期主线 **#4**（Postgres 查询、CPU 与连接生命周期平衡治理）。
- **范围**: 在 Tier 2（`routeRules` ISR/SWR + Upstash Redis）已上线基础上评估 Tier 3 Bot 分级缓存与 Vercel KV 选型；先做设计文档与成本 / 配额测算。
- **验收**: 设计文档落 `docs/design/governance/`；给出「哪些请求不该碰库」的可复核矩阵。
- **不做**: 本批不直接改线上缓存策略；不在无 live sample 的情况下宣称收益。
- **风险**: 依赖 Vercel 侧配置与费用，且收益须用 `pg_stat_statements` / 函数日志复核，无法在仓库内闭环。
- **评分**: 不单独计分（**需用户决策**：基础设施与成本口径未定，本阶段只登记，不上收）。

### 候选 H：文档前门与分层（2026-12-13 增补，issue #1178）

- **来源**: 上游提案 [cmyr-skills-agents 2026-12-13-momei-docs-front-door](https://github.com/CaoMeiYouRen/cmyr-skills-agents/blob/a0a3ddc/docs/proposals/2026-12-13-momei-docs-front-door.md)，对应 issue #1178；设计工件见 [文档前门与分层设计](./2026-12-13-docs-front-door)。
- **范围**: ① 前门：README 5 语 ≤180、文档首页 5 语 ≤80、quick-start 5 语 ≤120（首代码块 ≤25）、root 导航 5 项 + GitHub；② 分层：guide 侧栏拆「使用 / 开发 / 参考」，内部文档收进折叠「项目」，新增 `docs/project/index.md` 与四个 how-to（写文章与发布、AI 翻译、从 Hexo 迁移、排障）；③ 门禁：`docs/index.md` / `docs/project/index.md` 纳入 `check-line-count`，README 180/240、quick-start 120/160；④ 同批同步受影响的 4 语镜像与 `roadmap` 镜像。
- **验收**: 前门行数与首代码块达标；首页无内部卡片；侧栏 4 组且 `legal-templates` 入参考组；`docs:build` / `source-of-truth` / `line-count` / `links` / `markers` / `planning-docs` / `i18n` / `lint-md` / `governance:check:index:strict` 全绿；1440 / 375 浏览器核验通过。
- **不做**: 不物理迁移内部文档；不移动 guide 三页；不新增 `check:front-door` 脚本；不批量标 `source-only`；不改运行时、部署配置、数据库或 i18n 键。
- **风险**: 中低。主要风险是镜像 freshness 联动面（23 个翻译镜像 + 4 个 README 镜像）与 5 个 README 的同批修剪；按「先源页面、后镜像、逐项跑 source-of-truth」执行。
- **容量**: 3 大条目 / 8 小条目 / 约 9 commits（按源页面 + 镜像拆批，单 commit ≤10 文件 / ≤800 新增行）。
- **评分**: Value 4 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.67**；双轴 重要 4 / 紧急 3 / 建议 排期（2026-12-13）。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
| :--- | :--- | :--- |
| **甲（推荐）** | A + B + C | 覆盖率收口（Score 2.0）+ 语音直连缺陷修复（1.75）+ i18n 第四轮（1.67）；3 大条目 / 4 小条目，无受控档位，风险最低，且 B 是可验证的真实缺陷修复 |
| 乙 | A + B + C + D | 再加规则债第十五批；4 大条目 / 6 小条目，D 为 1.5 边界档，需用户确认切片 |
| 丙 | A + B | 最小组合；2 大条目 / 3 小条目，只做质量线，i18n 退回 backlog #5 |
| 丁 | A + B + C + E | 再加 UI 非字阶；4 大条目 / 6 小条目，E 为 1.4 受控档且**前置需设计确认**，未确认前不可开工 |
| **戊（已选定）** | H | 文档前门与分层；3 大条目 / 8 小条目，前门整改与镜像同步同批完成。2026-12-13 用户确认以本组合立项为第九十六阶段，A–G 顺延第九十七阶段候选 |

> 排除项：候选 F（Score 0.75，保留预研）、候选 G（需用户决策的基础设施，仅登记）。`duplicate-code` 0.28% 受认证页骨架暂停约束，本阶段不上收。候选 H 已于 2026-12-13 按组合戊立项，A–G 不在本阶段范围。

## 四、立项落盘清单（组合戊执行记录）

1. `docs/plan/roadmap.md`: 写入第九十六阶段标题、组合、容量基线、执行顺序、「不做范围」、kill-switch 与回滚边界。
2. `docs/plan/todo.md`: 写入当前进行中阶段进度表与逐条验收点，替换「暂无进行中阶段」。
3. `docs/plan/backlog.md`: 候选 H 的 P2 后续切片（`check:front-door`、guide 目录迁移、翻译范围收敛）登记为短期候选，不重复候选正文。
4. `docs/i18n/{en-US,zh-TW,ko-KR,ja-JP}/plan/roadmap.md`: 同步阶段状态与摘要。
5. 本候选草案留在 `docs/design/governance/`（已在 [治理索引](./index.md) 登记），阶段归档时不再迁入 `docs/plan/archive/`。

## 相关文档

- [项目计划](../../plan/roadmap.md)
- [待办事项](../../plan/todo.md)
- [长期规划与积压项](../../plan/backlog.md)
- [项目规划规范](../../standards/planning.md)
