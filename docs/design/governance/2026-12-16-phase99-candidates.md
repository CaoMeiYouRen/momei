# 第九十九阶段候选草案

> **状态**: 起草（2026-12-16，待用户选定组合）。本文件是 [项目规划规范 §4.5](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 下一阶段闸门的评估结论；只做候选评估与组合建议，不写入 `todo.md` / `roadmap.md`，立项须用户选定组合后另行落盘。

- 起草日期: 2026-12-16
- 上一阶段: 第九十八阶段已于 2026-12-15 审计归档（4/4 大条目闭环），见 [项目计划](../../plan/roadmap.md) 与 [待办归档](../../plan/archive/todo-archive-phases-98.md)
- 当前执行面（2026-12-16 快照）: `todo.md` 无进行中阶段；`git status` 干净；`master` 与 `origin/master` 同步于 `29d2e799`（wisdom 蒸馏提交）；上一提交 `f1250d38` 的 CI 五个 workflow 全 success；`29d2e799` CI 运行中（上游状态见 [Actions](https://github.com/CaoMeiYouRen/momei/actions)）
- 阶段主题建议: **质量与性能续航**（待组合选定后定名）

## 一、前置盘点（2026-12-16）

| 项 | 当前事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 工作区与远端同步 | `git status` 干净；`HEAD` 与 `@{u}` 同为 `29d2e799` | 基座干净，可直接进入下一阶段评估 |
| 远端 CI | `f1250d38` 的 Test / CodeQL / Deploy VitePress / TODO-to-Issue / Publish Docker 全部 success；Test run `49579575021`（Visual Mobile 首次由 TEST_MODE 播种竞态失败后 rerun 通过）；`29d2e799` 运行中 | 无需先修 CI |
| open PR | 0 | 无 PR 待处置 |
| open issue | #262（`app/github-actions`，ESLint 规则债跟踪；2026-12-15 已回写第九十八阶段 98.1 结论） | 不重复评论；#262 继续承接规则债候选 |
| 依赖安全 | `security:alerts` Pass（2026-12-15 复跑：high+ blocking 0；4 条 medium Dependabot 随 `mjml / cheerio / glob` 升级链；Code Scanning #43 dismissed false-positive 至 2027-05-15） | 无安全插队项；medium 不纳入本阶段 |
| 审计节奏 | [audit-status.json](../../reports/audit/audit-status.json)：最近安全 / UI 审计 2026-12-12；`uiOpenBlockers = 0`、`uiFindingsPendingReverify = 0` | 无发版阻断 |
| 工作区清洁（Step 8） | `docs:check:{line-count,planning-docs,archive-index,links,markers,source-of-truth,i18n}` 全绿；planning-docs 进度表 0/0、归档索引 20/20 分片、v1 归档块 18；治理索引 79 文档 / 77 已索引 / 2 allowlist / 未登记 0（本草案落盘后 80 / 78 / 2 / 0）；默认 `line-count` 0 warning | 新阶段闸门 Step 8 通过 |
| 覆盖率 | 2026-12-13 97.1 收口：branches **81.43%**（22,969 / 28,208）、statements **91.00%**（37,290 / 40,980）、functions 88.43%；干净全量 713 文件 / 6,874 例（+1 跳过）EXIT 0（98 阶段未改动覆盖率基线） | 候选 A 目标 ≥81.6%：按当前分母 `ceil(0.816 × 28,208) = 23,018`，需 **+49** 分支 |
| 覆盖率分桶（12-13 `coverage-final.json`） | 生产 TS 未覆盖分支 Top：`use-post-editor-voice.ts` **64/195**、`use-post-translation-ai.runtime.ts` 46/135、`server/database/index.ts` 45/86、`post-distribution.ts` **45/307**、其余见 [95.3 缺口记录](./2026-12-09-phase95-coverage-gap.md) | 候选 A 的主切片来源 |
| ESLint 规则债 | 2026-12-15 98.1 收口：`no-unsafe-call` 0 命中升 error + `governance:check:unsafe-call`；`no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 0 命中升 error + `governance:check:strict-rule-faces`；`unbound-method` 生产 TS `[1]`、**测试面 365 命中 / 72 文件**（其中 `tests/` 47 命中 / 15 文件、同位 `.test.ts` 318 命中 / 57 文件）；千级项 `explicit-function-return-type` 1465 / `prefer-nullish-coalescing` 1419 维持 `[0]` | 候选 B 只取 `tests/` 47 命中 / 15 文件小切片（低于 kill-switch 60），同位测试余量登记 |
| 字号与暗色 tint | 2026-12-15 98.2 收口：464 声明 / token **397（85.56%）** / off-scale **65**；9 个取值 25 条待人工审查、5 个取值 17 条例外、`pages/feedback.vue:143` 1 条按视觉回退；S2 探针确认暗色 `--m-primary-50/100` 仍近白，`setting-explanation-card` 顶部近白渐变 | 候选 C 是设计确认前置项：9 档字号取舍与暗色 tint token 修复均需用户设计确认 |
| 国际化 / 覆盖率以外复用 | `i18n:audit:duplicates` 32 组 / 74 keys / 17 跨模块，missing 0；`duplicate-code` 0.30%（38 clones / 539 行 / 1258 sources） | 剩余边际收益递减；不设独立候选 |
| 文档与脚本 | 默认 `docs:check:line-count` 0 warning（`testing.md` 374 / `development.md` 528，candidate 阈值已并入）；`governance:check:scripts` 88 脚本 / 6 仅文档引用 / 0 临时残留 / 1 documented-missing（`scripts/check-global-skills.mjs` 文案误报）；comment-drift 176 漂移 / 141 高复杂缺注释 / 6 复述 / 1 TODO（2026-12-15 复跑） | 候选 F 处理脚本误报与注释漂移首批；其余文档维护保持观察 |
| 性能 / 视觉门禁 | 包体：`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 20.02 / 24KB；CWV 基线 JSON 仍为 2026-11-27 高负载快照；视觉门禁 41 路由 / 83 项，98.3.2 意图变更在 `admin-posts-list` / `admin-ai-tasks-list` / `admin-settings-theme` 留有 allowlist 待参考态刷新清零 | 候选 D（性能校准）与候选 G（参考态刷新）来源 |
| 回归窗口 | `docs/reports/regression/current.md` 111 行 / **8 条**（达 `maxEntries = 8` 上限） | 下一阶段收口写新记录前须先滚动归档最旧窗口 |

## 二、候选评估

> **候选来源**: A / B / C / D / F 来自 [长期主线](../../plan/backlog-long-term.md) #1 / #10 / #11 / #8 / #9；E 来自 [backlog 短期候选 #5](../../plan/backlog.md)；G 来自第九十八阶段 98.3.2 / 1.7.0 遗留视觉允许清单。评分沿用 `(Value + Alignment) / (Difficulty + Risk)`。

### 候选 A：覆盖率收口至 ≥81.6%（主线 #1）

- **来源**: 长期主线 **#1**（测试覆盖率与有效性治理）；97.1 收口基线 81.43%。
- **范围**: ① `server/services/post-distribution.ts` 未覆盖分支 **45**；② `composables/use-post-editor-voice.ts` 未覆盖分支 **64**（含直连 / 代理回落、取消与媒体输入失败路径）；③ 开工先按当次分母重算目标（当前口径 `ceil(0.816 × 28,208) − 22,969 = +49`）；余量不足时同批补 `use-post-translation-ai.runtime.ts` 或 `server/database/index.ts`，不铺量 `scripts/**`。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches **≥81.6%**、statements 不低于 91.00%；新增用例覆盖真实失败 / 边界路径，不补恒真断言、不新增 `.skip` / `c8 ignore`、不放宽阈值；证据写 `artifacts/review-gate/` 与覆盖率记录。
- **不做**: 不补 `.vue` 模板分支；不补 95.3 / 97.1 已登记结构性或迟到守卫分支；不扫 scripts；不为凑数铺量。
- **风险**: `use-post-editor-voice` 依赖媒体 / AudioContext mock，成本过高时按 kill-switch 改用替代切片；分母漂移导致目标不可达时保留基线并退回主线 #1。**kill-switch**: 切片需改动业务行为或测试基座无法稳定在预算内 → 记录并改换切片。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**。

### 候选 B：规则债第十六批 —— `unbound-method` 测试面小切片（主线 #10）

- **来源**: 长期主线 **#10**（依赖与静态规则债治理），issue #262；98.1 收口登记余量 365 命中 / 72 文件。
- **范围**: ① 清零 `tests/**` 面 47 命中 / 15 文件（`vi.mocked(obj.method)` / `expect(obj.method)` 方法引用改类型安全的 mock 别名或等价写法，不改业务行为、不使用 `eslint-disable`）；② 复算 `tests/` 与同位 `.test.ts` 分开计数，同位余量 318 / 57 继续登记不强行全清；③ 评估是否将 `governance:check:strict-rule-faces` 扩到 `tests/` 面（仅当 0 命中/0 豁免成立）；④ 回写 issue #262。
- **验收**: `tests/**` 面 `@typescript-eslint/unbound-method` 0 命中 / 0 新豁免；定向单测通过；`pnpm lint` / `pnpm typecheck` 通过；断言脚本负向夹具 1 → EXIT 1、还原 0；issue #262 回写。
- **不做**: 不碰千级项（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）；不在本批清同位 `.test.ts` 318 命中；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零放宽断言或删除用例。
- **风险**: 47 命中低于 kill-switch 60，但 `expect(obj.method)` 的断言改写需保留调用断言等价性；若改写导致断言强度下降或审计连续 Reject，按 kill-switch 回退该批。**kill-switch**: 切片命中继续增长 >60 或需改动业务语义 → 退回主线 #10 重选切片。
- **容量**: 1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.5**。

### 候选 C：UI 暗色 tint S2 修复与 9 档字号人工审查（主线 #11，受控档）

- **来源**: 长期主线 **#11**；98.2 收口遗留的人工审查项。
- **范围**: ① 以 98.2.1 探针（`artifacts/review-gate/2026-12-15-phase98-98.2.1-tint-probe.json`）为依据，评估并修复 `.dark` 下 `--m-primary-50/100` 近白 tint（建议向 `--m-surface` 混合），核验 `setting-explanation-card` 等 26+14 处消费与四套主题；② 由用户 / 设计确认 9 个待人工审查字号取值（`0.92 / 1.05 / 1.2 / 1.35 / 1.4 / 1.75 / 1.8 / 2 / 2.5rem`，25 条）取舍后仅替换批准档位；③ 暗色 / 浅色对比度与视觉探针证据写 `artifacts/review-gate/`。
- **验收**: 暗色 tint 修复后说明卡等面板不再出现近白面板，浅 / 深对比度计算值达标（文字 ≥4.5:1、大字号 ≥3:1，tint 底按混合后实际底色算）；批准字号替换后 off-scale 计数按清单下降；改动页 `test:visual` / parity 通过或差异逐条归因；`pnpm lint:css` 通过。
- **不做**: 不改未获确认的字号档位；不改设计令牌数值与 4 套主题预设的品牌色；不为过视觉门禁放宽预算；不顺手重做视觉体系。
- **风险**: 暗色 token 影响全站 4 套主题与多处暗色基线，需先做 token 影响面矩阵与主题抽检；字号 `.section__title` 改动影响首屏。**前置**: 用户 / 设计确认暗色 tint 目标值与 9 档字号取舍。**kill-switch**: 任一主题 / 改动页差异无法逐条归因，或 off-scale 未下降 → 停止替换并回退该批。
- **容量**: 1-2 大条目 / 3-4 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，须用户明确确认）。

### 候选 D：性能基线与包体校准（主线 #8，受控档）

- **来源**: 长期主线 **#8**；98 候选 E 顺延。
- **范围**: ① 定位入口 `keyCss` 20.02KB 增长来源（caomei-ui 基础层 / 全局 token 桥接 / MDI 子集），给出拆分或收紧结论；② 以当前产物复测并重采 `.github/perf/cwv-baseline(.mobile).json`（记录被测 commit、环境、3 次中位数）；③ 评估 `maxAsyncChunkJs`（94.49 / 100KB）与 `maxSharedChunkJs`（183.79 / 192KB）收紧可行性，任何阈值调整走性能规范三处联动。
- **验收**: 归因矩阵与复测证据落 `docs/design/governance/`；重采后 `pnpm test:perf:cwv:gate` 与 `pnpm test:perf:cwv:mobile` 通过（或按 kill-switch 保留旧基线并记录原因）；若调整预算，`pnpm test:perf:budget:strict` 通过且三处同步。
- **不做**: 无复测数据时不调整阈值；不把实测值与门禁配额混写；不引入新图表库等包体扩张。
- **风险**: Lighthouse 受共享主机与外链超时影响，本机与 CI 水位差可能无法一次对齐。**kill-switch**: 复测波动无法归因或重采后 CI 门禁持续失真 → 保留现行基线与预算，只落归因文档并回写主线 #8。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档）。

### 候选 E：文档前门 P2 后续切片（短期候选 #5）

- **来源**: [backlog 短期候选 #5](../../plan/backlog.md)（issue #1178 的 P2）；[文档前门与分层设计](./2026-12-13-docs-front-door.md) §8。
- **范围**: ① `check:front-door` / `check:human-docs` 脚本、测试与接线；② guide 目录迁移与 stub / redirect 方案；③ 翻译范围收敛：内部文档 `source-only` 标注、`llms.txt`、ADR 模板。
- **验收**: 新脚本负向夹具 1 → EXIT 1、修复后 0；`docs:build`、七项 docs 门禁与 `governance:check:index:strict` 全绿；链接、i18n 目录与镜像 freshness 无漂移；涉及导航变化时 1440 / 375 浏览器核验通过。
- **不做**: 不改博客运行时、部署配置、数据库或 i18n 业务键；不批量重写历史文档。
- **风险**: 目录迁移牵动 23+ 镜像、链接与 rewrite；范围跨三块，需按「脚本 → 目录迁移 → 翻译收敛」分批；单批超 10 文件需拆。**kill-switch**: 链接 / 镜像联动无法在本阶段内闭环时，只收口脚本与测试，迁移退回 backlog 短期候选 #5。
- **容量**: 2 大条目 / 4 小条目 / 约 6-8 commits（若只做脚本可缩为 1 大条目 / 2 小条目）。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，需用户确认容量）。

### 候选 F：脚本误报修正与注释漂移首批收口（主线 #9 / #3）

- **来源**: 长期主线 **#9**（脚本资产治理）与 #3（注释治理）；2026-12-15 复跑 `governance:check:scripts` 1 documented-missing（`scripts/check-global-skills.mjs` 文案误报，实际路径在 `scripts/ai/`）、`comment-drift` 176 漂移 / 141 高复杂缺注释 / 6 复述 / 1 TODO。
- **范围**: ① 修正脚本治理文档 / 注释里对 `check-global-skills.mjs` 的过时路径，清零 documented-missing；② 对 `comment-drift` 做首批排序：优先清理 6 条疑似复述与 1 条 TODO/临时口吻，再按「高复杂导出函数缺注释」选 ≤5 文件补高价值契约 / 兼容性注释；③ 不把注释漂移一次性铺量。
- **验收**: `governance:check:scripts` documented-missing 0；所选注释文件 lint / typecheck / 定向测试通过；`governance:audit:comment-drift` 复算所选候选下降，未选面积保持登记；`governance:check:scripts` / docs 门禁通过。
- **不做**: 不批量给 141 个高复杂函数加模板化注释；不改业务逻辑；不恢复暂停的注释治理主线全量批次。
- **风险**: 低；注释与文档路径修正可能影响 handbook 口径，需按文档规范同步。**kill-switch**: 注释改动引入 diff 噪声或无法归因 → 只保留脚本误报修正并回写主线。
- **容量**: 1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**。

### 候选 G：视觉参考态刷新与 allowlist 清零（98.3.2 / 1.7.0 遗留）

- **来源**: 第九十八阶段 98.3.2 与 1.7.0 升级遗留；`tests/visual/parity-budget.json` 中 `admin-posts-list-*`、`admin-ai-tasks-list-*` allowlist 及 `admin-settings-theme-*` 待参考态刷新清零。
- **范围**: ① 运行 `Refresh Visual Reference` 工作流重采 CI 参考态与 `reference-manifest.json`；② `pnpm prune:parity-allowlist -- --dry-run` 核对后清零到期 allowlist（按 testName 归零，note 保留历史）；③ 复跑 `pnpm test:visual:parity` 并同步 [偏差处置表](./visual-parity-deviation-register.md)。
- **验收**: 参考态与当前态同源、目标 allowlist 清零、parity 通过；偏差处置表与 `parity-budget.json` note 同步；不手改 note 历史语义。
- **不做**: 不为清零放宽预算；不用本机字体渲染覆盖 CI 参考态；不顺手修改业务 UI。
- **风险**: 低；工作流需在 ubuntu runner 执行并下载 artifact；若新参考态引入其它路由差异，按流程归因或保留 allowlist。**kill-switch**: 工作流产物与当前 HEAD 不一致或下载失败 → 保留原参考态与 allowlist，登记等待下次刷新。
- **容量**: 0-1 大条目 / 1 小条目 / 约 1-2 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**。

### 不纳入本批的观察项

- **Live2D `hitTest` 空值异常**: 重开条件未命中，维持仅登记。
- **`use-post-editor-voice` 取消后回落代理 WS**: 97.2 遗留 warning；仅在候选 A 切片触及时评估。
- **重复代码 ≤0.28%**: 认证页骨架暂停后结构性不可达。
- **i18n 重复组 32 → 更低**: 剩余多为动态 key 与跨模块语义，边际收益递减。
- **caomei-ui 图表 POC / Postgres Tier 3**: 前者保留预研；后者需用户决策基础设施与成本口径。
- **依赖 medium 告警 / Dependabot Updates run `49557994321` failure**: 2026-12-16 已修复——`css-what` 通过 pnpm override 升至 8.1.0 关闭 3 条 medium 告警并恢复 Dependabot 更新；剩余 `glob` 7 链 1 条 medium 已在 dependabot.yml 登记受控 ignore（上游移除 glob 7 依赖后复核），不占阶段容量。
- **`admin-taxonomy-page.vue` 917 行 max-lines warn**、**分类 / 标签弹窗初始焦点**、**Live2D** 等保留在 backlog 待跟踪。

## 三、组合建议（供审批）

| 组合 | 内容 | 容量（大 / 小 / commits） | 说明 |
| :--- | :--- | :---: | :--- |
| **甲（推荐）** | A + B + G | 2 / 5 / 7-9 | 覆盖率 ≥81.6% + `unbound-method` `tests/` 47 切片 + 视觉参考态/allowlist 清零；全部非受控项，无设计确认前置，风险最低；B 低于 kill-switch 60，G 为低成本维护 |
| 乙 | A + B + F + G | 3 / 7 / 9-12 | 甲再加脚本误报与注释漂移首批；适合想同时收口治理小债的容量 |
| 丙 | A + B + D + G | 3 / 7 / 10-13 | 甲再加性能基线与包体校准（受控档 1.4，需确认） |
| 丁 | A + C + G | 3 / 6 / 8-12 | 覆盖率 + UI 暗色 tint / 9 档字号（受控档，需用户设计确认前置）+ 视觉清零 |
| 戊 | C + D + E | 4 / 9 / 13-18 | 设计与性能/文档前门三线；两项受控，适合单独排期、与覆盖率解耦 |
| 己 | A + B + F + D + E + G | 5 / 11 / 15-20 | 全量候选；受控项与容量均大，仅建议在用户确认所有设计 / 容量条件后考虑 |

> 排除项：受控档 C / D / E 未获用户明确确认不纳入；观察项不纳入；`unbound-method` 同位 `.test.ts` 318 命中不在候选 B 范围。

## 四、下一步

1. 用户从组合表选定一个组合（可增删候选），并确认受控档的前置条件（如选 C 需给出暗色 tint 与 9 档字号设计口径）。
2. 选定后按 [项目规划规范 §4.5 Step 4](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 写入 `roadmap.md` / `todo.md` / `backlog*.md` 与四语 roadmap 镜像；本候选草案留在 `docs/design/governance/` 并在 [治理索引](./index.md) 登记，不迁入 `docs/plan/archive/`。

## 相关文档

- [项目计划](../../plan/roadmap.md)
- [待办事项](../../plan/todo.md)
- [长期规划与积压项](../../plan/backlog.md)
- [长期主线任务](../../plan/backlog-long-term.md)
- [第九十八阶段候选草案](./2026-12-15-phase98-candidates.md)
- [项目规划规范](../../standards/planning.md)
