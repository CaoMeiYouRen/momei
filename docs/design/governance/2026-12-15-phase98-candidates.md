# 第九十八阶段候选草案

> **状态**: **组合己已选定（2026-12-15）**。用户在候选页选择丙并备注 `BCDF`，按自定义组合己（候选 B + C + D + F）立项为第九十八阶段，含受控档 B（1.5 边界）与 C（1.4，需设计确认；经用户确认纳入）；A / E / G 与观察项顺延。本文件是 [项目规划规范 §4.5](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 下一阶段闸门的评估结论；**第九十八阶段已于 2026-12-15 审计归档**，A / E / G 与观察项顺延。

- 起草日期: 2026-12-15
- 上一阶段: 第九十七阶段已于 2026-12-13 审计归档（3/3 大条目闭环），见 [项目计划](../../plan/roadmap.md)
- 当前执行面（2026-12-15 02:00 快照）: `todo.md` 无进行中阶段；`git status` 干净；`master` 与 `origin/master` 同步于 `2b01f70a`
- 阶段主题: **治理续航（规则债、组件库对齐与 UI / 文档收口）**（组合己 = 候选 B + C + D + F）

## 一、前置盘点（2026-12-15）

| 项 | 当前事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 工作区与远端同步 | `git status` 干净；`HEAD` 与 `@{u}` 同为 `2b01f70a`（fetch 后 0/0）；无未提交改动 | 基座干净，可直接进入候选评估 |
| 远端 CI | `2b01f70a` 的 Test / CodeQL / Deploy VitePress / TODO-to-Issue / Publish Docker 全部 success；前序 `69353a0f` 的 Test 失败为 `archive-index` 自述行数漂移，已在 `2b01f70a` 修复 | 无需先修 CI；本批规划不承接 CI 修复 |
| open PR | 0 | 无 PR 待处置 |
| open issue | #1178（OWNER，2026-12-13 已回写建议关闭；2026-12-15 用户确认关闭，P2 余项在 [backlog 短期候选 #5](../../plan/backlog.md)）；#262（bot，ESLint 规则债跟踪，最后活动 2026-12-09） | 不重复评论；#1178 已关闭；#262 继续承接规则债候选（98.1） |
| 依赖安全 | `security:alerts` Pass（2026-12-14 复跑：high+ blocking 0；4 条 medium Dependabot 随 `mjml / cheerio / glob` 升级链；Code Scanning #43 为 dismissed false-positive）；`security:audit-deps` Pass（0 relevant risks；allowlist 6 scheduled / 0 expired / 0 due soon） | 无安全插队项；medium 不纳入本阶段 |
| 审计节奏 | [audit-status.json](../../reports/audit/audit-status.json)：最近安全 / UI 审计 2026-12-12；`uiOpenBlockers = 0`、`uiFindingsPendingReverify = 0` | 无发版阻断；UI 候选不承接未复验项 |
| 工作区清洁（Step 8） | `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth,i18n}` 与 `governance:check:index:strict` 全绿；planning-docs 进度表 0/0、归档索引 19/19 分片、v1 块 17；治理索引 77 文档 / 75 已索引 / 2 allowlist / 未登记 0（本草案落盘前快照；落盘后 78 / 76 / 2 / 0）；links 453 / markers 402（落盘后 454 / 403） | 新阶段闸门 Step 8 通过，无阻塞基座问题 |
| 发布状态 | 最新 release **v1.34.0**（2026-12-12）；`git log v1.34.0..HEAD` 35 个提交 | 发版由用户手动触发，不阻塞阶段立项 |
| 覆盖率 | 2026-12-13 97.1 收口：branches **81.43%**（22,969 / 28,208）、statements **91.00%**（37,290 / 40,980）、functions 88.43%；干净全量 713 文件 / 6,874 例（+1 跳过）EXIT 0 | 奠定 ≥81.6% 目标基线（当前分母需 +49）；下一批以 `post-distribution.ts` 与 `use-post-editor-voice.ts` 为主 |
| 覆盖率分桶（12-13 `coverage-final.json` 复算） | 生产 TS 未覆盖分支 Top：`use-post-editor-voice.ts` **64/195**、`use-post-translation-ai.runtime.ts` **46/135**、`server/database/index.ts` **45/86**、`post-distribution.ts` **45/307**、`use-post-editor-translation.ts` 36/217、`ai/base.ts` 34/175、`ai/post-automation.ts` 34/171、`0-installation.ts` 33/70、`external-feed/parser.ts` 33/133、`cost-governance.ts` 33/177 | 候选 A 的切片来源；`.vue` 模板分支与 scripts 不在扫描面 |
| ESLint 规则债 | 12 个已清零切片 warning 0 / 显式豁免 0（2026-12-13 artifact）；typed 断言 6 条 weekly 必过 0 命中；`no-unsafe-call` 在 2026-12-04 inventory 为 0 命中 / 0 文件（`[0]`）；`unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 生产 TS 面 `[1]`；`no-unnecessary-condition` 由脚本临时提级；千级项 `explicit-function-return-type` 1,465 / `prefer-nullish-coalescing` 1,419 维持 `[0]` | 下一批是「复算 + 升档 + 断言固化」形态；千级项不纳入 |
| 字号 | 2026-12-15 复跑：464 条 `font-size:` 声明 / token 化 **377（81.25%）** / off-scale **85** / scss 变量 2 / 可等价替换 0；63 档待设计确认（2026-12-09 95.4 判定） | 剩余属设计判断，需用户 / 设计确认后才可批量替换 |
| 国际化 | 2026-12-15 复跑：`i18n:audit:duplicates` **32 组 / 74 keys / 17 组跨模块**；`missing` 0；`check-sync` 五语一致 | 剩余多为动态 key 拼接与跨模块对象语义，边际收益递减 |
| 结构复用 | 2026-12-14 复跑：`duplicate-code` **0.30%**（38 clones / 539 行 / 177,155 总行数 / 1,258 sources）；距 ≤0.28% 目标约需再削 **43** 行（≤496 行；backlog 既有 70 行估算按旧口径，切片时以复跑为准） | 认证页骨架按用户决定暂停，0.28% 仍不可达 |
| 包体 / CWV | `bundle-baseline`（2026-12-12）：`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 20.02 / 24KB；`.github/perf/cwv-baseline(.mobile).json` 仍为 2026-11-27 高负载快照（首页 LCP 13.87s / 13.93s），94.1.3 已测得桌面 1.67s / 移动 1.68s 但未重采 | keyCss 增长来源与 CWV 基线刷新为候选 E；预算不变默认 |
| 文档与脚本 | `docs:check:line-count:candidate` 2 warning（`testing.md` 413 > 380、`development.md` 615 > 580）；`governance:check:scripts` 86 脚本 / 6 仅文档引用 / 0 临时残留 / 1 documented-missing（`scripts/check-global-skills.mjs` 文案误报）；`comment-drift`（2026-12-12）172 drift / 141 高复杂缺注释 / 6 复述 / 1 todo | 候选 F 收口文档体量；comment-drift 与脚本误报维持观察 / 小修 |
| 回归窗口 | `docs/reports/regression/current.md` 99 行 / 7 条（≤8 上限） | 本阶段收口写新记录前须先滚动归档最旧窗口 |
| 归档一致性 | `docs/plan/archive/` roadmap 与 todo-archive 分片覆盖区间对齐（19/19）；`todo.md` / `roadmap.md` / `backlog.md` / `backlog-long-term.md` 无已归档阶段正文或批次流水残留 | 无归档漂移 |

> 说明: 覆盖率数字为 2026-12-13 97.1 收口口径；分桶由同批 `coverage-final.json` 复算；字号、i18n、duplicate-code、安全与治理索引为本轮（2026-12-15 / 12-14）复跑；ESLint 规则债开工时须再跑 `governance:inventory:eslint-rules` 单规则复算。

## 二、候选评估

> **候选来源**: A / B / E / F 来自 [长期主线](../../plan/backlog-long-term.md) 当期切片，D 来自 [backlog 待跟踪项](../../plan/backlog.md)，G 来自 [短期候选 #5](../../plan/backlog.md)，C 为第九十六阶段候选 E 的顺延。命名映射：第九十六阶段候选 D（规则债第十五批）= 本文件候选 B；候选 E（UI 非字阶）= 本文件候选 C。

### 候选 A：覆盖率收口至 ≥81.6%（主线 #1 当期切片）

- **来源**: 长期主线 **#1**（测试覆盖率与有效性治理）；97.1 收口基线。
- **范围**: ① `server/services/post-distribution.ts` 未覆盖分支 **45**（主切片）；② `composables/use-post-editor-voice.ts` 未覆盖分支 **64**（主切片，含直连 / 代理回落、取消与媒体输入失败路径）；③ 目标缺口按当次分母重算（当前口径 `ceil(0.816 × 28,208) − 22,969 = +49`），两主切片合计 109，余量吸收分母漂移；不足时按同批补 `use-post-translation-ai.runtime.ts`（46）或 `server/database/index.ts`（45），不铺量 scripts。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches **≥81.6%**（按当次分母 `ceil(0.816 × 分母)`），statements 不低于 91.00%；新增用例覆盖真实失败 / 边界路径，不补恒真断言，不新增 `.skip` / `c8 ignore`，不放宽阈值；证据写 `artifacts/review-gate/` 与覆盖率缺口记录。
- **不做**: 不补 `.vue` 模板分支；不补 95.3 / 97.1 已判定结构性或迟到守卫分支（`ai/tts` 余 7 / TTS 直连 24 / ASR 4）；不扫 `scripts/**`；不为凑数铺量。
- **风险**: `use-post-editor-voice` 依赖媒体 / AudioContext mock，若测试基座成本过高，按 kill-switch 改用 `use-post-translation-ai.runtime.ts` / `database/index.ts` 等替代切片；若分母漂移导致目标不可达，按 kill-switch 保留现基线并退回主线 #1。**边界**: 若切片触及 97.2 登记的「取消后回落代理 WS」分支，仅评估并记录，不擅自扩为行为修复（跟踪项重开条件未命中）。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**。

### 候选 B：规则债第十五批 —— 规则升档与面外余量收口

- **来源**: 长期主线 **#10**（依赖与静态规则债治理），issue #262；第九十六阶段候选 D 顺延（1.5 边界档，第九十七阶段未纳入）。
- **范围**: ① `no-unsafe-call` 开工复算（2026-12-04 inventory 为 0 命中 / 0 文件，configured `[0]`）：有命中则按文件分片清零，仍为 0 则补断言 / 升档评估；② 复算 `unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 在测试 / 脚本 / `.vue` 面的余量，可清零的收口、达标项升 `[2]` 并接入 weekly 断言；③ 评估 `no-unnecessary-condition` 从 governance 脚本临时提级固化为配置层（注明 `.vue` / `packages/*` 未覆盖面口径）；④ 负向夹具 1 → EXIT 1，移除后 EXIT 0。
- **验收**: 所选规则在处置面 0 命中 / 0 新增显式豁免；复算与负向验证落证据；`pnpm lint` / `pnpm typecheck` / 定向测试通过；主配置维持 `[0]`（避免一次性全仓阻断）；回写 issue #262。
- **不做**: 不碰千级项（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零使用 `any` / `ts-ignore` / `eslint-disable` 逃逸。
- **风险**: 中低。切片选择依赖复算结果，边界不清时容易把业务上真可能为 null 的分支误删。**kill-switch**: 所选切片 warning > 60 或需改动业务判定语义 → 退回 backlog，改换更小切片。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.5**（边界档，需用户确认才受控纳入）。

### 候选 C：UI 非字阶 85 条判定与暗色 tint（受控档）

- **来源**: 长期主线 **#11**（UI 视觉质量与界面自检治理）；第九十六阶段候选 E 顺延（1.4 受控档，需设计确认）。
- **范围**: ① 63 档待设计确认（0.65 / 0.7 / 0.8 / 0.9rem、1.2 / 1.35 / 1.75 / 2 / 2.5 / 3rem 等，含 `.section__title` 的 1.75rem）逐档给出「归入既有字阶 / 登记例外」结论；② 仅对用户 / 设计确认的档位做替换，off-scale 85 条（2026-12-15 复算）随批准清单下降；③ 暗色 tint（`primary-50/100`、`surface-0`）按 UI 自检 S2 专项核验与修复。
- **验收**: 63 档逐档结论落治理文档并经用户确认；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；浏览器证据写 `artifacts/review-gate/`；`pnpm lint:css` 通过；off-scale 计数按批准清单复算下降。
- **不做**: 不按现值批量替换；不改设计令牌数值；不为过视觉门禁放宽预算；未确认前不进入批量替换。
- **风险**: 档位涉及设计判断，`.section__title` 改动会改变首屏版式；本机视觉基线与容器字体栅格化漂移（95.4 已抽样确认），parity 以 CI 为裁决。**kill-switch**: 任一改动页 parity 差异无法逐条归因，或非字阶数量未下降 → 停止替换并回退该批。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，须用户明确确认；前置：用户 / 设计确认档位取舍）。

### 候选 D：caomei-ui 1.7.0 消费对齐（四项）

- **来源**: [backlog 待跟踪项](../../plan/backlog.md)「上游组件库反馈（caomei-ui）1.7.0 可用、待按需采用」；`caomei-ui` 已为 `^1.7.0`，相关 API 已在 `node_modules/caomei-ui` 类型定义中核对。
- **范围**: ① `AppAvatar` 的 `xlarge` 映射从 `lg` + 64px 盒改为 `xlarge`，把 `loading` / `decoding` / `crossorigin` / `referrerpolicy` 显式转给 `CaomeiAvatar`（落到内部 `<img>`）；② `/admin/users` 等服务端排序消费处传 `manualSorting`，同步 `use-admin-list.ts`（1.7.0 的 `lazy` 仍只映射分页）；③ DataTable 列 `minWidth` 承载 `15rem` 类声明，`selectionColumnWidth="52px"` 对齐 `/admin/posts` 选择列；④ 评估并采用 DataTable 表级 `#header` / `#footer`（位于横向滚动容器内，工具条须保留外层全宽包装）。
- **验收**: 定向组件 / composable 测试；受影响管理页 `test:visual` 或浏览器探针通过；`pnpm lint` / `pnpm typecheck` 通过；backlog「1.7.0 可用、待按需采用」四项按实际结果清空或保留边界说明。
- **不做**: 不升级或切换组件库版本；不改无关页面表格与头像；不为使用新 API 重构现有组件结构。
- **风险**: 低。主要是表格列宽 / 表级插槽的视觉回归与 `use-admin-list` 行为回归；用现有视觉门禁与定向用例兜底。
- **容量**: 1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**。

### 候选 E：性能基线与包体校准（keyCss 归因 + CWV 基线重采）

- **来源**: 长期主线 **#8**（站点性能与 Core Web Vitals 持续优化）；[keyCss 重定标记录](./2026-12-12-bundle-budget-recalibration.md) 后续；`.github/perf/cwv-baseline(.mobile).json` 仍为 2026-11-27 高负载快照。
- **范围**: ① 定位入口 `keyCss` 10.95KB → 20.02KB 增长来源（caomei-ui 基础层 / 全局 token 桥接 / MDI 子集），给出拆分或收紧结论；② 以当前产物复测并重采 `.github/perf/cwv-baseline(.mobile).json`（记录被测 commit、环境、3 次中位数），核对本地与 CI 水位差；③ 评估 `maxAsyncChunkJs`（94.49 / 100KB）与 `maxSharedChunkJs`（183.79 / 192KB）收紧可行性；任何阈值调整必须走 [性能规范](../../standards/performance.md) 三处联动。
- **验收**: 归因矩阵与复测证据落 `docs/design/governance/`；重采后 `pnpm test:perf:cwv:gate` 与 `pnpm test:perf:cwv:mobile` 通过（或按 kill-switch 保留旧基线并记录原因）；若调整预算，`pnpm test:perf:budget:strict` 通过且三处同步；不得只写叙述性结论。
- **不做**: 不在无复测数据时调整阈值；不把实测值与门禁配额混写；不引入新图表库或其他包体扩张。
- **风险**: Lighthouse 实验室指标受共享主机与外链超时影响，本机与 CI 水位差可能无法一次对齐；**kill-switch**: 复测波动无法归因或重采后 CI 门禁持续失真 → 保留现行基线与预算，只落归因文档并把后续观察回写主线 #8。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，需用户确认才受控纳入）。

### 候选 F：文档规范体量压缩与 `line-count` candidate 并入门禁

- **来源**: 长期主线 **#6**（文档事实源、翻译与分层归档治理）下一次切片方向；`docs:check:line-count:candidate` 当前 2 warning。
- **范围**: ① 压缩 `docs/standards/testing.md`（413 → ≤380）与 `docs/standards/development.md`（615 → ≤580），把细节指针化到既有治理 / 模块文档，保持规范判断口径不减量；② 压缩前先与 [review-checklist](../../../.github/skills/code-quality-auditor/references/review-checklist.md) 同类清单对表（避免双口径 / 静默减量）；③ 将 `candidate` 阈值并入默认 `docs:check:line-count`（脚本基线 + `docs:build` / 发版前 / weekly 自动覆盖）。
- **验收**: `docs:check:line-count:candidate` 0 warning；合并后 `docs:check:line-count` 与 `docs:build` 全绿；`lint-md` / `docs:check:links` / `markers` / `source-of-truth` 通过；压缩前后条款映射写入治理记录。
- **不做**: 不通过删条款或放宽阈值达标；不改其他规范文件；不触碰 `docs/plan/` 阶段归档。
- **风险**: 压缩规范文档易静默减量，必须先与检查清单对表并逐节映射；`docs:build` 扫描面变化可能影响其他文档，需先跑 candidate baseline 确认仅两处 warning。
- **容量**: 1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**。

### 候选 G：文档前门 P2（短期候选 #5）

- **来源**: [backlog 短期候选 #5](../../plan/backlog.md)（issue #1178 P2）；设计工件 [文档前门与分层设计](./2026-12-13-docs-front-door.md) §8。
- **范围**: ① `check:front-door` / `check:human-docs` 脚本、测试与接线；② guide 目录迁移与 stub / redirect 方案；③ 翻译范围收敛：内部文档 `source-only` 标注、`llms.txt`、ADR 模板。
- **验收**: 新脚本负向夹具 1 → EXIT 1、修复后 0；`docs:build`、七项 docs 门禁与 `governance:check:index:strict` 全绿；链接、i18n 目录与镜像 freshness 无漂移；涉及导航变化时 1440 / 375 浏览器核验通过。
- **不做**: 不改博客运行时、部署配置、数据库或 i18n 业务键；不批量重写历史文档。
- **风险**: 中低。目录迁移牵动 23+ 镜像、链接与 rewrite；范围跨三块，需按「脚本 → 目录迁移 → 翻译收敛」分批提交，单批超 10 文件需拆。**kill-switch**: 目录迁移的链接 / 镜像联动无法在本阶段内闭环时，只收口脚本与测试，迁移退回 backlog 短期候选 #5。
- **容量**: 2 大条目 / 4 小条目 / 约 6-8 commits（若只做脚本可缩为 1 大条目 / 2 小条目）。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档；短期候选双轴 重要 3 / 紧急 2 / 建议 延后，触发条件「下一阶段有容量」需用户确认）。

### 不纳入本批的观察项

- **Live2D `hitTest` 空值异常**: 已登记待跟踪项；当前未证明显著占用 Sentry 事件预算，重开条件未命中，维持仅登记。
- **`use-post-editor-voice` 取消后回落代理 WS**: 97.2 遗留 warning，跟踪项重开条件未命中；仅在候选 A 切片触及时评估。
- **重复代码 ≤0.28%**: 认证页骨架按用户决定暂停，目标结构性不可达。
- **i18n 重复组 32 → 更低**: 剩余多为动态 key 拼接与跨模块对象语义，边际收益递减。
- **caomei-ui 图表 POC / Postgres Tier 3**: 前者 Score 0.75 保留预研；后者需用户决策基础设施与成本口径。
- **依赖 medium 告警**: 随 `mjml / cheerio / glob` 上游升级链处理，不占阶段容量。
- **comment-drift 172 / 141 与 `governance:check:scripts` 文案误报**: 主线 #3 仍暂停（候选组未定）；脚本误报可在顺手批次小修，不单独成条。

## 三、组合建议（供审批）

| 组合 | 内容 | 容量（大 / 小 / commits） | 说明 |
| :--- | :--- | :---: | :--- |
| **甲（推荐）** | A + D + F | 3 / 6 / 7-10 | 覆盖率 ≥81.6% + caomei-ui 1.7.0 消费对齐 + 文档体量收口；全部 Score >1.5，无受控项，无设计确认前置，风险最低 |
| 乙 | A + D + F + B | 4 / 8 / 10-14 | 再加规则债第十五批（1.5 边界档，需用户确认切片并保留 kill-switch） |
| 丙 | B + C | 2 / 4 / 7-10 | 治理双项：规则债（1.5）+ UI 非字阶与暗色 tint（1.4，需设计确认）；对应第九十六阶段未决的候选 D / E（本文件候选 B / C） |
| 丁 | A + D + E + F | 4 / 8 / 10-14 | 再加性能基线与包体校准（1.4 受控档，含 keyCss 归因与 CWV 重采，保留 kill-switch） |
| 戊 | A + D + F + G | 5 / 10 / 13-18 | 再加文档前门 P2（1.4 受控档，2 大条目；短期候选双轴 重要 3 / 紧急 2 / 建议 延后） |
| **己（已选定）** | B + C + D + F | 4 / 8 / 11-16 | 用户 2026-12-15 选择（候选页选丙并备注 `BCDF`）：规则债第十五批（1.5 边界档）+ UI 非字阶与暗色 tint（1.4 受控档）+ caomei-ui 1.7.0 消费对齐（2.0）+ 文档体量压缩与 line-count candidate 并入门禁（2.0） |

> 排除项：候选 E / G 为受控档，未获用户明确确认不纳入；候选 A 顺延长期主线 #1；观察项不纳入。

## 四、立项落盘清单（组合己执行记录）

1. `docs/plan/roadmap.md`: 写入第九十八阶段标题、组合、容量基线、执行顺序、「不做范围」、kill-switch 与回滚边界。
2. `docs/plan/todo.md`: 写入当前进行中阶段进度表与逐条验收点，替换「暂无进行中阶段」。
3. `docs/plan/backlog.md` / `backlog-long-term.md`: 被抽取的长期主线 #6 / #10 / #11 只更新「状态 / 当前基线 / 下一次切片方向」各一行，不堆叠流水；候选 D 对应的 1.7.0 待跟踪项改写为已上收至 98.3。
4. `docs/i18n/{en-US,zh-TW,ko-KR,ja-JP}/plan/roadmap.md`: 同步阶段状态与摘要。
5. 本候选草案留在 `docs/design/governance/`（已在 [治理索引](./index.md) 登记），阶段归档时不再迁入 `docs/plan/archive/`。

## 相关文档

- [项目计划](../../plan/roadmap.md)
- [待办事项](../../plan/todo.md)
- [长期规划与积压项](../../plan/backlog.md)
- [长期主线任务](../../plan/backlog-long-term.md)
- [项目规划规范](../../standards/planning.md)
