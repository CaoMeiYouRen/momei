# 第九十九阶段候选草案（2026-12-26 复核）

> **状态**: 起草（2026-12-16）→ **复核更新（2026-12-21，待用户选定组合）** → **事实同步补记（2026-12-24，见 §五）** → **下一阶段复核（2026-12-26，见 §六）** → **组合甲已选定并立项（2026-12-26，用户决策卡）**。用户选择组合甲 **H + A + B + G** 立项为第九十九阶段；候选 C / D / E / F 与观察项不纳入本阶段。本文件是 [项目规划规范 §4.5](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 下一阶段闸门的评估结论；只做候选评估、组合建议与决策清单，不写入 `todo.md` / `roadmap.md`，**已按用户 2026-12-26 决策卡选择组合甲并另行落盘至 `todo.md` / `roadmap.md`**；**第九十九阶段已于 2026-12-29 审计归档**，候选 C / D / E / F 评估见 [CDEF 评估](./2026-12-28-phase99-cdef-evaluation.md)。文件名沿用 2026-12-16 以保持既有引用稳定。

- 起草日期: 2026-12-16；复核日期: 2026-12-21；事实同步: 2026-12-24；下一阶段复核: 2026-12-26；立项: 2026-12-26
- 上一阶段: 第九十八阶段已于 2026-12-15 审计归档（4/4 大条目闭环），见 [项目计划](../../plan/roadmap.md) 与 [待办归档](../../plan/archive/todo-archive-phases-98.md)
- 当前执行面（2026-12-21 复核）: `todo.md` 无进行中阶段；`git status` 干净；`master` 与 `origin/master` 同步于 `f4600ee1`（`chore(deps): 升级 semantic-release-cmyr-config 至 1.1.2`，已推送；前序 `709be845` dependfix 口径、`2ccc11cb` caomei-ui 1.8.0）；该提交触发的 5 个 workflow 全部 success；open PR 0；open issue 仅 #262
- 阶段主题: **质量与性能续航**（组合甲 = 候选 H + A + B + G，2026-12-26 立项）

## 一、前置盘点（2026-12-21 复核）

| 项 | 当前事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 工作区与远端同步 | `git status` 干净；`HEAD` = `origin/master` = `f4600ee1`（0 ahead / 0 behind） | 基座干净，可直接进入下一阶段评估 |
| 远端 CI | `f4600ee1` push 触发：Test（50653000083，2026-12-20 UTC，9m35s，24 个 job 全 success）、CodeQL（50652999371）、Publish Docker Image（50653000164）、Deploy VitePress site to Pages（50653000182）、Run TODO to Issue（50653000183）全部 success；2026-12-21 定时 Daily Dependency Risk Audit / Security Auto Fix 亦 success | 无需先修 CI |
| open PR / issue | open PR 0；open issue 仅 #262（`app/github-actions`，ESLint 规则债跟踪）；#1178（文档前门提案）已于 2026-12-14 关闭 | 不重复评论；#262 继续承接规则债候选；文档前门 P2 余项保留在短期候选 #5 |
| 依赖安全 / 审计节奏 | [audit-status.json](../../reports/audit/audit-status.json)：最近安全审计 2026-12-17（`security:alerts` open 0 / blocking 0，`audit-deps` relevant risks 0，`validate-overrides` 通过）；最近 UI 审计 2026-12-12，`uiOpenBlockers = 0`、`uiFindingsPendingReverify = 0` | 无安全插队项；无发版阻断 |
| 文档与治理门禁 | `docs:check:{line-count,planning-docs,archive-index,links,markers,source-of-truth,i18n}` 全绿；治理索引 82 文档 / 80 已索引 / 2 allowlist / 未登记 0 | 新阶段闸门 Step 8 通过 |
| 覆盖率 | 本地 `coverage/coverage-final.json`（2026-12-13 97.1 收口）精确计数：statements **91.00%**（37,290 / 40,980）、branches **81.43%**（22,969 / 28,208）、functions **88.43%**（8,382 / 9,479）；CI `f4600ee1` Test run 50653000083 的 Coverage 汇总（2026-12-20 UTC）：statements **91.04%**、branches **81.4%**、functions **88.78%**（98.3 / 1.8.0 后源码微调，本地 coverage 文件未重跑） | 候选 A 目标 ≥81.6%：以 CI 最新 81.4% 与本地精确计数估算需 **+50~60 分支**；**立项时必须用最新 HEAD 的 `pnpm test:coverage` 同源复算**后再锁定目标 |
| 覆盖率分桶（12-13 `coverage-final.json`，立项时复算） | 生产 TS 未覆盖分支 Top：`use-post-editor-voice.ts` **64/195**、`use-post-translation-ai.runtime.ts` 46/135、`server/database/index.ts` 45/86、`post-distribution.ts` **45/307**；其余见 [95.3 缺口记录](./2026-12-09-phase95-coverage-gap.md) | 候选 A 的主切片来源；1.8.0 后分桶可能微调，开工先复算 |
| ESLint 规则债 | 2026-12-15 98.1 收口：`no-unsafe-call` 0 命中升 error + `governance:check:unsafe-call`；`no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 0 命中升 error + `governance:check:strict-rule-faces`；`unbound-method` 生产 TS `[1]`、**2026-12-21 HEAD 复算：测试面 370 命中 / 75 文件**（`tests/` 50 命中 / 16 文件、同位 `.test.ts` 320 命中 / 59 文件；98.1 收口历史值为 365 / 72，差异来自 12-17 lint 依赖适配与测试变更，新增 `tests/client/components/post-toc-drawer.test.ts` 3 处）；千级项 `explicit-function-return-type` 1465 / `prefer-nullish-coalescing` 1419 维持 `[0]` | 候选 B 只取 `tests/` 50 命中 / 16 文件小切片（低于 kill-switch 60，余量 10），同位测试余量登记 |
| 字号与暗色 tint | 2026-12-15 98.2 收口：464 声明 / token **397（85.56%）** / off-scale **65**；9 个取值 25 条待人工审查、5 个取值 17 条例外、`pages/feedback.vue:143` 1 条按视觉回退；S2 探针确认暗色 `--m-primary-50/100` 仍近白 | 候选 C 是设计确认前置项：9 档字号取舍与暗色 tint token 修复均需用户设计确认 |
| 国际化 / 复用 | `i18n:audit:duplicates` 32 组 / 74 keys / 17 跨模块，missing 0；duplicate-code 2026-12-21 复跑 **38 clones / 539 行 / 0.30%**（Pass，基线 0.5% / 48 clones） | 剩余边际收益递减；不设独立候选 |
| 文档与脚本 | 默认 `docs:check:line-count` 0 warning；`governance:check:scripts` 88 脚本 / 6 仅文档引用 / 0 临时残留 / 1 documented-missing（`scripts/check-global-skills.mjs` 文案误报，实际为 `scripts/ai/check-global-skills.mjs`）；comment-drift 176 漂移 / 141 高复杂缺注释 / 6 复述 / 1 TODO（2026-12-16 复跑） | 候选 F 处理脚本误报与注释漂移首批；其余文档维护保持观察 |
| 性能 / 视觉门禁 | 包体（2026-12-19 1.8.0 升级后 `test:perf:budget:strict` 实测）：`coreEntryJs` **256.58 / 310KB**、`maxAsync` **95.01 / 100KB**、`maxShared` **189.83 / 192KB**、`keyCss` **27.67 / 32KB**、`prIncrementJs` −37.85 / 20KB；`keyCss` 预算 2026-12-17 由 24KB 重定标到 32KB；CWV 基线快照 `timestamp = 2026-11-27`（提交 `942b10a6`，2026-11-28；后续需按当前 HEAD 复测）；视觉门禁 41 路由 / 83 项，parity allowlist **8 条**（`admin-posts-list` / `admin-ai-tasks-list` / `admin-settings-theme` / `admin-snippets-capture` 各浅深 1 条），reference-manifest `generatedAt = 2026-12-09T07:04:51Z` | 候选 D（性能校准）与候选 G（参考态刷新/allowlist 清零）来源 |
| 回归窗口 | `docs/reports/regression/current.md` 111 行 / **8 条**（`entryCount = 8`，达 `maxEntries = 8` 上限） | 下一阶段收口写新记录前须先滚动归档最旧窗口 |
| caomei-ui | 当前已安装 **1.8.0**（2026-12-19 升级，见 [1.8.0 升级记录](./2026-12-19-caomei-ui-1.8.0-upgrade.md)）；**1.9.0 已于 2026-12-20T15:27Z 发布**：无破坏性 API、无新增运行时依赖；含 MultiSelect 宽度上限根声明移除（修复 1.8.0 双 token 绕过）、`registerLocale()` 运行期响应、Select/AutoComplete `required` / `aria-required`、Dialog `maximizable`、`--caomei-z-global`、DataTable `tableStyle`、Rating 半星命中区及 Vuetify / PrimeVue 迁移文档更新 | **新增候选 H**：建议作为阶段前置小条目，先于候选 G 执行，避免参考态刷新两次 |

## 二、候选评估

> **候选来源**: A / B / C / D / F 来自 [长期主线](../../plan/backlog-long-term.md) #1 / #10 / #11 / #8 / #9；E 来自 [backlog 短期候选 #5](../../plan/backlog.md)；G 来自第九十八阶段 98.3.2 / 1.7.0 遗留视觉允许清单；H 为 2026-12-21 复核新增的 caomei-ui 1.9.0 依赖升级。评分沿用 `(Value + Alignment) / (Difficulty + Risk)`。

### 候选 A：覆盖率收口至 ≥81.6%（主线 #1）

- **来源**: 长期主线 **#1**（测试覆盖率与有效性治理）；最新 CI 基线 81.4%（2026-12-20），本地精确基线 81.43%（22,969 / 28,208，2026-12-13）。
- **范围**: ① `server/services/post-distribution.ts` 未覆盖分支 **45**；② `composables/use-post-editor-voice.ts` 未覆盖分支 **64**；③ 开工先在最新 HEAD 重跑同源 `pnpm test:coverage` 复算分母与目标（按当前口径约 **+50~60 分支**；余量不足时同批补 `use-post-translation-ai.runtime.ts` 或 `server/database/index.ts`，不铺量 `scripts/**`）。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches **≥81.6%**、statements 不低于 91.0%；新增用例覆盖真实失败 / 边界路径，不补恒真断言、不新增 `.skip` / `c8 ignore`、不放宽阈值；证据写 `artifacts/review-gate/` 与回归记录。
- **不做**: 不补 `.vue` 模板分支；不补 95.3 / 97.1 已登记结构性或迟到守卫分支；不扫 scripts；不为凑数铺量。
- **风险**: `use-post-editor-voice` 依赖媒体 / AudioContext mock，成本过高时按 kill-switch 改用替代切片；分母与分桶以立项时复算为准。**kill-switch**: 切片需改动业务行为或测试基座无法稳定在预算内 → 记录并改换切片。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**。

### 候选 B：规则债第十六批 —— `unbound-method` 测试面小切片（主线 #10）

- **来源**: 长期主线 **#10**（依赖与静态规则债治理）（`issue #262` 已于 2026-12-23 按 not planned 关闭，跟踪改以长期主线 #10 为准）；2026-12-21 HEAD 复算测试面 **370 命中 / 75 文件**（`tests/` 50 / 16、同位 `.test.ts` 320 / 59；98.1 收口历史值 365 / 72，差异来自 12-17 lint 依赖适配与测试变更）。
- **范围**: ① 清零 `tests/**` 面 50 命中 / 16 文件（含 `tests/client/components/post-toc-drawer.test.ts` 3 处；`vi.mocked(obj.method)` / `expect(obj.method)` 方法引用改类型安全的 mock 别名或等价写法，不改业务行为、不使用 `eslint-disable`）；② 复算 `tests/` 与同位 `.test.ts` 分开计数，同位余量 320 / 59 继续登记不强行全清；③ 评估是否将 `governance:check:strict-rule-faces` 扩到 `tests/` 面（仅当 0 命中 / 0 豁免成立）；④ 回写 [长期主线 #10](../../plan/backlog-long-term.md) 计数口径（`issue #262` 已关闭，不回写 issue）。
- **验收**: `tests/**` 面 `@typescript-eslint/unbound-method` 0 命中 / 0 新豁免；定向单测通过；`pnpm lint` / `pnpm typecheck` 通过；断言脚本负向夹具 1 → EXIT 1、还原 0；长期主线 #10 计数口径已同步。
- **不做**: 不碰千级项（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）；不在本批清同位 `.test.ts` 320 命中；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零放宽断言或删除用例。
- **风险**: 50 命中低于 kill-switch 60（余量 10），但 `expect(obj.method)` 的断言改写需保留调用断言等价性；若改写导致断言强度下降或审计连续 Reject，按 kill-switch 回退该批。**kill-switch**: 切片命中继续增长 >60 或需改动业务语义 → 退回主线 #10 重选切片。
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
- **范围**: ① 定位入口 `keyCss` 当前 27.67 / 32KB 的增长来源（caomei-ui 基础层 / 全局 token 桥接 / MDI 子集），给出拆分或收紧结论；② 以当前 HEAD（含 1.8.0 / 后续 H 1.9.0）产物复测并重采 `.github/perf/cwv-baseline(.mobile).json`（记录被测 commit、环境、3 次中位数）；③ 评估 `maxAsyncChunkJs`（95.01 / 100KB）与 `maxSharedChunkJs`（189.83 / 192KB）收紧可行性，任何阈值调整走性能规范三处联动。
- **验收**: 归因矩阵与复测证据落 `docs/design/governance/`；重采后 `pnpm test:perf:cwv:gate` 与 `pnpm test:perf:cwv:mobile` 通过（或按 kill-switch 保留旧基线并记录原因）；若调整预算，`pnpm test:perf:budget:strict` 通过且三处同步。
- **不做**: 无复测数据时不调整阈值；不把实测值与门禁配额混写；不引入新图表库等包体扩张。
- **风险**: Lighthouse 受共享主机与外链超时影响，本机与 CI 水位差可能无法一次对齐；1.9.0 可能改变入口 CSS/组件样式归属。**kill-switch**: 复测波动无法归因或重采后 CI 门禁持续失真 → 保留现行基线与预算，只落归因文档并回写主线 #8。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档）。

### 候选 E：文档前门 P2 后续切片（短期候选 #5，受控/容量确认档）

- **来源**: [backlog 短期候选 #5](../../plan/backlog.md)（issue #1178 的 P2，issue 已 2026-12-14 关闭）；[文档前门与分层设计](./2026-12-13-docs-front-door.md) §8。触发条件原文为「前门回归 ≥1 次或下一阶段有容量」；当前未发生前门回归，故是否纳入取决于用户是否给予容量。
- **范围**: ① `check:front-door` / `check:human-docs` 脚本、测试与接线；② guide 目录迁移与 stub / redirect 方案；③ 翻译范围收敛：内部文档 `source-only` 标注、`llms.txt`、ADR 模板。
- **验收**: 新脚本负向夹具 1 → EXIT 1、修复后 0；`docs:build`、七项 docs 门禁与 `governance:check:index:strict` 全绿；链接、i18n 目录与镜像 freshness 无漂移；涉及导航变化时 1440 / 375 浏览器核验通过。
- **不做**: 不改博客运行时、部署配置、数据库或 i18n 业务键；不批量重写历史文档。
- **风险**: 目录迁移牵动 23+ 镜像、链接与 rewrite；范围跨三块，需按「脚本 → 目录迁移 → 翻译收敛」分批；单批超 10 文件需拆。**kill-switch**: 链接 / 镜像联动无法在本阶段内闭环时，只收口脚本与测试，迁移退回 backlog 短期候选 #5。
- **容量**: 全量 2 大条目 / 4 小条目 / 约 6-8 commits；最小切片（只做脚本 + 测试 + 接线）1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**（受控档，需用户确认容量）。

### 候选 F：脚本误报修正与注释漂移首批收口（主线 #9 / #3）

- **来源**: 长期主线 **#9**（脚本资产治理）与 #3（注释治理）；2026-12-16 复跑 `governance:check:scripts` 1 documented-missing（`scripts/check-global-skills.mjs` 文案误报，实际路径在 `scripts/ai/`）、`comment-drift` 176 漂移 / 141 高复杂缺注释 / 6 复述 / 1 TODO。
- **范围**: ① 修正脚本治理文档 / 注释里对 `check-global-skills.mjs` 的过时路径（涉及 `2026-12-15-phase98-candidates.md`、`docs/reports/audit/2026-12-12-weekly.md`、`scripts/ai/check-global-skills.mjs` 等引用），清零 documented-missing；② 对 `comment-drift` 做首批排序：优先清理 6 条疑似复述与 1 条 TODO/临时口吻，再按「高复杂导出函数缺注释」选 ≤5 文件补高价值契约 / 兼容性注释；③ 不把注释漂移一次性铺量。
- **验收**: `governance:check:scripts` documented-missing 0；所选注释文件 lint / typecheck / 定向测试通过；`governance:audit:comment-drift` 复算所选候选下降，未选面积保持登记；`governance:check:scripts` / docs 门禁通过。
- **不做**: 不批量给 141 个高复杂函数加模板化注释；不改业务逻辑；不恢复暂停的注释治理主线全量批次。
- **风险**: 低；注释与文档路径修正可能影响 handbook 口径，需按文档规范同步。**kill-switch**: 注释改动引入 diff 噪声或无法归因 → 只保留脚本误报修正并回写主线。
- **容量**: 1 大条目 / 2 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**。

### 候选 G：视觉参考态刷新与 allowlist 清零（98.3.2 / 1.7.0 遗留；1.8.0 升级另重采 3 张静态视觉基线，未新增 parity allowlist）

- **来源**: 第九十八阶段 98.3.2 与 1.7.0 升级遗留（1.8.0 升级仅重采 3 张 `__screenshots__` 静态基线，未改 `parity-budget.json`）；`tests/visual/parity-budget.json` 中 `admin-posts-list-*`、`admin-ai-tasks-list-*`、`admin-settings-theme-*`、`admin-snippets-capture-*` 共 **8 条 allowlist** 待参考态刷新清零；reference-manifest 最后生成于 2026-12-09。
- **范围**: ① 运行 `Refresh Visual Reference` 工作流重采 CI 参考态与 `reference-manifest.json`；② `pnpm prune:parity-allowlist -- --dry-run` 核对后清零到期 allowlist（按 testName 归零，note 保留历史）；③ 复跑 `pnpm test:visual:parity` 并同步 [偏差处置表](./visual-parity-deviation-register.md)；若同时执行候选 H（caomei-ui 1.9.0），**先完成 H 再刷新**，避免参考态刷新两次。
- **验收**: 参考态与当前态同源、目标 allowlist 清零、parity 通过；偏差处置表与 `parity-budget.json` note 同步；不手改 note 历史语义。
- **不做**: 不为清零放宽预算；不用本机字体渲染覆盖 CI 参考态；不顺手修改业务 UI。
- **风险**: 低；工作流需在 ubuntu runner 执行并下载 artifact；若新参考态引入其它路由差异，按流程归因或保留 allowlist。**kill-switch**: 工作流产物与当前 HEAD 不一致或下载失败 → 保留原参考态与 allowlist，登记等待下次刷新。
- **容量**: 0-1 大条目 / 1 小条目 / 约 1-2 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**。

### 候选 H（2026-12-21 新增）：caomei-ui 1.9.0 升级与 1.8.0 绕过收敛（前置小条目）

- **来源**: caomei-ui 1.9.0 已于 2026-12-20 发布（当前仓库锁定 `^1.8.0`；1.8.0 升级记录见 [2026-12-19-caomei-ui-1.8.0-upgrade](./2026-12-19-caomei-ui-1.8.0-upgrade.md)）。可选版本核对：`npm view caomei-ui@1.9.0` 可解析；release notes 声明无破坏性 API、无新增运行时依赖。
- **范围**: ① `package.json` `^1.8.0` → `^1.9.0`、lockfile 与安装；② 复核 1.9.0 变化：MultiSelect 宽度上限根声明移除（修复 1.8.0 回归；`pages/admin/migrations/link-governance.scss` 的 `&__field, &__filters` 中 1.8.0 新增的冗余 `--caomei-multi-select-max-width: 100%` 可收敛回单一 `--caomei-select-max-width`）、`registerLocale()` 运行期响应（评估是否简化 `plugins/caomei-locale.ts` 的静态注册说明）、Dialog 头部 `.caomei-dialog__actions` DOM 包裹层（检查是否会破坏现有样式 / 测试选择器，`maximizable` 默认关闭）、Select/AutoComplete `required`（默认关闭，是否按需接线由后续条目决定）、`--caomei-z-global` / DataTable `tableStyle` / Rating 半星（momei 未用 Rating，其余为可选能力）；③ 按 1.7→1.8 的「同环境 1.8↔1.9 截图对照 + CI 等价字体环境」方法做视觉回归与（必要时）基线重采；④ 若与候选 G 同阶段，先 H 后 G。
- **验收**: `package.json` / lockfile 升至 1.9.0；`pnpm lint` / `typecheck` / `test` / `build` / `test:visual` / `test:visual:parity` / `test:visual:mobile` / `test:perf:budget:strict` 通过，差异逐张归因；升级记录落 `docs/design/governance/` 并登记索引；不做无授权的新功能消费。
- **不做**: 不顺手引入 Dialog maximizable / Select required 的新交互功能；不改主题 / token 设计；不放宽视觉预算与门禁。
- **风险**: 低-中：1.9.0 为附加式小版本，主要风险是 Dialog header DOM 包裹层 / 样式钩子、Rating 未用、视觉基线若有变化需按预期归因；若需重采多张基线，先确认与基线变化一致（可复用 1.8.0 的 `FONTCONFIG_FILE` CI 等价环境方法）。**kill-switch**: 若出现无法归因的视觉/行为回归或上游包问题，停在 1.8.0 并向 caomei-ui 反馈，不阻塞主组合其余候选。
- **容量**: 0-1 大条目 / 1-2 小条目 / 约 2-3 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**（按前置小条目的排序分；用于排期顺序，不单独作为阶段主候选）。

### 不纳入本批的观察项

- **Live2D `hitTest` 空值异常**: 重开条件未命中，维持仅登记。
- **`use-post-editor-voice` 取消后回落代理 WS**: 97.2 遗留 warning；仅在候选 A 切片触及时评估。
- **重复代码 ≤0.28%**: 0.30% 后剩余多为低收益小 clone，认证页骨架暂停后结构性空间有限；暂不单列。
- **i18n 重复组 32 → 更低**: 剩余多为动态 key 拼接与跨模块对象语义，边际收益递减。
- **caomei-ui 图表 POC / Postgres Tier 3**: 前者保留预研；后者需用户决策基础设施与成本口径。
- **Vuetify 迁移指南**: 1.9.0 上游新增该文档，但 momei 不使用 Vuetify，不构成候选；PrimeVue 迁移页的 1.8.0 注意事项可作为后续文档维护参考。
- **依赖 medium 告警 / Dependabot 更新**: 2026-12-17 安全审计后 open high+/blocking 0；剩余受控项见 `audit-status.json`，不占阶段容量。

## 三、组合建议（2026-12-21 更新，供审批）

| 组合 | 内容 | 容量（大 / 小 / commits） | 说明 |
| :--- | :--- | :---: | :--- |
| **甲（推荐）** | **H + A + B + G**（先 H，最后 G） | 2-4 / 6-7 / 8-12 | H 作为前置小条目（2-3 commits）先收敛 1.8.0 绕过与依赖债；A 覆盖率 ≥81.6%；B `unbound-method` `tests/` 50 切片；G 参考态/allowlist 清零（在 H 之后刷新）。全部非受控项，无设计确认前置，风险最低；B 低于 kill-switch 60，G 为低成本维护，H 为低风险补丁升级 |
| 乙 | 甲 + F | 3-5 / 8-9 / 10-15 | 加脚本误报修正与注释漂移首批（Score 1.67，低成本治理小债） |
| 丙 | 甲 + E（最小切片） | 3-5 / 8-9 / 10-15 | 文档前门 P2 只做 `check:front-door` / `check:human-docs` 脚本 + 测试 + 接线（需用户确认容量）；全量 P2 为 4-6 / 10-11 / 14-20，建议拆出后单列 |
| 丁 | 甲 + D | 3-5 / 8-9 / 11-16 | 加性能基线与包体/ CWV 校准（受控档 1.4，需确认 CWV 重采与阈值收紧口径；H 后产物口径更稳） |
| 戊 | 甲 + C | 3-6 / 9-11 / 12-18 | 加 UI 暗色 tint 与 9 档字号（受控档，需用户设计确认前置） |
| 己 | A + B + C + D + E + F + G + H | 7-10 / 17-19 / 23-33 | 全量候选（含 E 全量）；受控项与容量均大，仅建议在所有设计 / 容量条件确认后考虑，建议分期 |

> 容量口径：组合表 = 各纳入候选分项加总（大条目 / 小条目 / commits），区间取分项估算的最小与最大；候选分项见 §二。

> 排除项：受控档 C / D / E 未获用户明确确认不纳入；观察项不纳入；`unbound-method` 同位 `.test.ts` 320 命中不在候选 B 范围；H 不单独成阶段。

## 四、决策清单（请用户选择）

1. **阶段准入**：是否现在立项第九十九阶段？（选项：立项 / 暂缓并保留候选；本文件不自行立项）
2. **组合选择**：甲（推荐：H+A+B+G）/ 甲+F / 甲+E 最小切片 / 甲+D / 甲+C / 全量分期 / 自定义增删。
3. **caomei-ui 1.9.0 定位**：推荐作为**组合内前置小条目 H**（先于 G 执行；同步收敛 1.8.0 `--caomei-multi-select-max-width` 绕过、评估 `registerLocale` 简化）；若暂不想升，则把 H 列为后续独立条目并保持 1.8.0。
4. **文档前门 P2（候选 E）**：不纳入（默认）/ 仅脚本+测试最小切片（1 大 / 2 小，约 2-3 commits）/ 全量三块（2 大 / 4 小，约 6-8 commits，需确认容量）。
5. **受控档 C / D 是否纳入**：若纳入 C，请给暗色 tint 目标值（如向 `--m-surface` 混合）与 9 个字号取值的取舍；若纳入 D，请确认 CWV 重采口径与可接受的预算收紧幅度。
6. **开工前置复算（执行确认，非二选一）**：① 在选定后的最新 HEAD 运行同源 `pnpm test:coverage` 重算 A 的分支分母与目标；② H 执行完再触发 G 的 `Refresh Visual Reference`；③ 回归窗口当前 8/8 满档，阶段开工前或收口前先滚动归档最旧记录。

## 五、2026-12-24 事实同步补记

> 仅同步 2026-12-21 复核后发生的事实变化与跟踪口径，不改变候选范围、评分、组合建议与决策清单；上文 §一 的 12-21 快照保持原样。

| 项 | 2026-12-24 事实 | 对本文件的影响 |
| :--- | :--- | :--- |
| 执行面 | `HEAD` = `origin/master` = `29e78bb7`（`ci(workflows): 移除 TODO to Issue 工作流`）；`todo.md` 仍无进行中阶段 | 立项仍待用户选定组合（§四 决策清单未变） |
| open issue | **0**：`#262` 于 2026-12-23 按 not planned 关闭（TODO-to-Issue workflow 误建，非真实需求，workflow 已移除） | 候选 B 的「回写 issue #262」口径失效，已改为回写长期主线 #10；规则债跟踪以 [长期主线 #10](../../plan/backlog-long-term.md) 与项目规划文档为准 |
| open PR | 3 条 Dependabot **draft** major PR：#1229 `@vercel/blob` 3.0.0、#1221 `eslint-config-cmyr` 3.0.0、#1213 `dependfix/dependfix` 2.0.0（semver-major 排除自动合并，owner 已评论转 draft） | 无新活动、不重复评论；暂不进入本阶段组合，需专项评估 |
| 远端 CI | `29e78bb7` 的 Test / CodeQL / VitePress Pages / Publish Docker 全 success；2026-12-24 Daily Dependency Risk Audit 与 Security Auto Fix success | 无需先修 CI |


## 六、2026-12-26 下一阶段复核

> 复核范围：只读核对最新仓库 / CI / 安全告警 / 测试 / 视觉基线 / 候选池；**不创建或启动第九十九阶段，不改 `todo.md` 当前阶段，不改 `roadmap.md` 阶段正文，不实现代码 / 配置 / 依赖**。上文 §一–§五 保持 12-21 / 12-24 历史快照原样，本节为 2026-12-26 的复核事实与建议。

### 6.1 前置盘点（2026-12-26，只读）

| 项 | 2026-12-26 事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 执行面 | `HEAD` = `origin/master` = `764fb9e1`（`docs(plan): 同步第九十九候选与主线 #10 的 #262 关闭事实`），`git status` 干净；`todo.md` 无进行中阶段 | 仍停留在候选评估层，立项须用户选定组合后按 [项目规划规范 §4.5](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 另行落盘 |
| open PR / issue | open issue **0**；open PR 3 条 Dependabot **draft** major PR：#1229 `@vercel/blob` 3.0.0、#1221 `eslint-config-cmyr` 3.0.0、#1213 `dependfix/dependfix` 2.0.0 | 与 12-24 一致，不进入本阶段组合，需专项评估；不重复评论 |
| 远端 CI | `764fb9e1` 的 Test / Deploy VitePress site to Pages / Publish Docker Image / CodeQL（2026-12-25 UTC）全部 success；Weekly Regression（2026-12-25）success；Daily Dependency Risk Audit / Security Auto Fix（2026-12-26）success；`Run TODO to Issue` 已随 workflow 移除 | 无需先修 CI；`764fb9e1` 相对 12-24 仅规划文档变更 |
| 依赖安全 / 审计节奏 | `pnpm security:audit-deps` **Pass**：relevant risks 2 均为 domutils 2.8.0/3.2.2 的受控豁免（`GHSA-42h4-gpjh-8xhf` / `GHSA-67qx-9g9r-35qr`，`reviewBy: 2027-03-31`），allowlist **8 scheduled / 0 expired / 0 due soon / 0 missing**；axios 与 domutils 4.1.2 链已修复；原始 `pnpm audit --json` 仍显示 domutils high 2 + moderate 4（受控豁免内既有残余）。`pnpm audit:cadence:check` 提示安全审计逾期 2 天（上次 2026-12-17）、UI 审计逾期 7 天（上次 2026-12-12） | 无新增 high 插队、无发版阻断；审计节奏逾期为独立观察项，建议阶段前或由定时任务补做，**不占阶段容量**；Dependabot major draft PR 维持不纳入 |
| 测试 / 覆盖率 | 最新本地全量测试基线为 2026-12-23 移除 TODO 守卫测试后 **716 文件通过 / 1 跳过，6,916 用例通过 / 1 跳过**；本地 `coverage/coverage-final.json` 仍为 2026-12-13（statements 91.00% / branches 81.43% / functions 88.43%），12-20 CI Coverage 为 statements 91.04% / branches 81.4% / functions 88.78%； 12-25 CI Test 全绿；**2026-12-26 weekly 复算见 [长期主线 #1](../../plan/backlog-long-term.md)（statements 91.04% / branches 81.41% / functions 88.78% / lines 91.18%）** | 候选 A 的分支分母与分桶必须在最新 HEAD 重跑同源 `pnpm test:coverage` 复算后锁定 |
| 视觉基线 | `tests/visual/parity-budget.json` **82 项（41 路由 × 浅/深）**，非空 allowlist **8 条**（`admin-posts-list` 11,289 / 11,241、`admin-ai-tasks-list` 10,976 / 11,211、`admin-settings-theme` 17,410 / 17,360、`admin-snippets-capture` 4,928 / 4,928，浅 / 深各 1 条）；`tests/visual/parity/reference-manifest.json` 的 `generatedAt = 2026-12-09T07:04:51Z`；12-25 CI 视觉 job 全 success | 候选 G 仍有效，且必须排在候选 H（caomei-ui 1.9.0）之后刷新，避免参考态刷新两次 |
| 性能 / 包体 | `.github/perf/bundle-baseline.json` `timestamp = 2026-12-17`；1.8.0 后 `test:perf:budget:strict` 快照 coreEntryJs 256.58 / 310KB、maxAsync 95.01 / 100KB、maxShared 189.83 / 192KB、keyCss 27.67 / 32KB；CWV 基线 `timestamp = 2026-11-27` 未重采 | 候选 D 仍有效；若纳入需按当前 HEAD（含 H）复测 CWV 与包体，不得无数据调整阈值 |
| 回归窗口 | `docs/reports/regression/current.md` 8 条（8/8 满档，含 2026-12-15 第九十八阶段收口） | 下一阶段收口写新记录前须先滚动归档最旧窗口 |
| caomei-ui | `package.json` 锁 `^1.8.0`；npm latest 仍为 `1.9.0`（2026-12-20T15:27Z 发布，无更新版本） | 候选 H 仍有效；建议保持阶段前置小条目 |
| 候选池 | 短期候选 8 条（3 休眠保留池 + 5 待上收；文档前门 P2 为 #5，已列候选 E）；长期主线 12 条（#1 覆盖率、#8 性能、#9 脚本、#10 依赖 / 规则债、#11 UI、#12 高级组件等） | 候选来源与 12-21 / 12-24 一致，无新增候选；观察项保持不纳入 |

### 6.2 候选复核矩阵（2026-12-26）

| 候选 | 目标 / 切片 | 可证伪验收 | 依赖 / 前置 | 风险 / kill-switch | 粗估 | 复核结论 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A 覆盖率**（主线 #1） | 干净全量 branches **≥81.6%**、statements ≥91.0%；切片 `post-distribution.ts`（45 分支）+ `use-post-editor-voice.ts`（64 分支），开工按复算缺口调整 | 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches ≥81.6%、statements ≥91.0%；新增用例覆盖失败 / 边界，无恒真断言、无新 `.skip` / `c8 ignore`、不放宽阈值；证据落 `artifacts/review-gate/` 与回归记录 | 开工在最新 HEAD 重跑 `pnpm test:coverage` 复算分母与分桶（本地文件仍为 12-13，CI 12-20 为 81.4%） | `use-post-editor-voice` 媒体 mock 成本过高 → 改换 `use-post-translation-ai.runtime.ts` 或 `server/database/index.ts` 切片；需改动业务语义或基座不稳即 kill-switch | 1 大 / 2 小 / 3-4 commits | 保留（甲内） |
| **B 规则债 `unbound-method`**（主线 #10） | `tests/**` 50 命中 / 16 文件清零；复算 `tests/` 与同位 `.test.ts` 分开计数；评估 `strict-rule-faces` 扩面仅当 0 命中 / 0 豁免成立；回写主线 #10 | `tests/**` 面 0 命中 / 0 新豁免；定向单测通过；`lint` / `typecheck` 通过；断言脚本负向夹具 1 → EXIT 1、还原 0；主线 #10 口径同步 | 开工复算 12-21 基线（370 / 75，`tests/` 50 / 16）；`issue #262` 已关闭，不再回写 issue | 50 命中低于 kill-switch 60（余量 10）；`expect(obj.method)` 改写需保调用断言等价；命中 >60 或需改业务语义退主线 #10 | 1 大 / 2 小 / 2-3 commits | 保留（甲内） |
| **C UI 暗色 tint 与 9 档字号**（主线 #11，受控） | 修复 `.dark` 下 `--m-primary-50/100` 近白；仅替换用户 / 设计确认的 9 档字号（25 条） | 暗色说明卡等面板不再近白、浅 / 深对比度达标（文字 ≥4.5:1、大字号 ≥3:1）；批准字号替换后 off-scale 计数下降；改动页 `test:visual` / parity 通过或逐条归因；`lint:css` 通过 | **用户 / 设计确认**暗色 tint 目标值与 9 档字号取舍；4 套主题影响面矩阵 | 全站 4 主题与暗色基线、字号影响首屏；任一主题差异无法归因或 off-scale 未下降 → 停止并回退 | 1-2 大 / 3-4 小 / 4-6 commits | 受控档，待用户确认 |
| **D 性能基线与包体校准**（主线 #8，受控） | 定位 `keyCss` 27.67 / 32KB 增长来源；按当前 HEAD 重采 CWV 基线（记录 commit / 环境 / 3 次中位数）；评估 `maxAsync`（95.01 / 100KB）与 `maxShared`（189.83 / 192KB）收紧；本轮不得无数据调阈值 | 归因矩阵与复测证据落 `docs/design/governance/`；重采后 `test:perf:cwv:gate` 与 `test:perf:cwv:mobile` 通过（或保留旧基线并记录原因）；若调预算则 `test:perf:budget:strict` 通过且三处联动同步 | 在候选 H（caomei-ui 1.9.0）之后复测口径更稳；需用户确认 CWV 重采与预算收紧口径 | 共享主机 Lighthouse 波动 / 外链超时、1.9.0 可能改变入口 CSS 归属；复测无法归因 → 只落归因文档并回写主线 #8 | 1 大 / 2 小 / 3-4 commits | 受控档，待用户确认 |
| **E 文档前门 P2**（短期候选 #5，受控 / 容量确认） | 最小切片：`check:front-door` / `check:human-docs` 脚本 + 测试 + 接线；全量：再加 guide 目录迁移 / stub 与翻译范围收敛 | 新脚本负向夹具 1 → EXIT 1、修复后 0；`docs:build`、七项 docs 门禁与 `governance:check:index:strict` 全绿；链接、i18n 目录与镜像 freshness 无漂移；导航变化时 1440 / 375 浏览器核验通过 | 触发条件「前门回归 ≥1 或下一阶段有容量」当前未发生回归，纳入取决于用户是否给容量 | 目录迁移牵动 23+ 镜像、链接与 rewrite；kill-switch：无法在本阶段闭环则只收口脚本与测试，迁移退回短期候选 #5 | 最小切片 1 大 / 2 小 / 2-3 commits；全量 2 大 / 4 小 / 6-8 commits | 受控 / 容量确认档，待用户确认 |
| **F 脚本误报与注释漂移首批**（主线 #9 / #3） | 修正 `check-global-skills.mjs` 路径文案误报（documented-missing 清零）；清理 6 条疑似复述与 1 条 TODO / 临时口吻，再选 ≤5 个高复杂导出文件补契约注释 | `governance:check:scripts` documented-missing 0；所选文件 `lint` / `typecheck` / 定向测试通过；`governance:audit:comment-drift` 复算所选候选下降；`governance:check:scripts` / docs 门禁通过 | 开工复算 12-16 基线（88 脚本 / 1 documented-missing；comment-drift 176 / 141 / 6 / 1） | 低；注释改动引入 diff 噪声或无法归因 → 只保留脚本误报修正 | 1 大 / 2 小 / 2-3 commits | 可选（甲 + F） |
| **G 视觉参考态刷新与 allowlist 清零**（98.3.2 / 1.7.0 遗留） | 运行 `Refresh Visual Reference` 重采 CI 参考态与 `reference-manifest.json`；`prune:parity-allowlist -- --dry-run` 核对后清零 8 条 allowlist；复跑 parity 并同步偏差处置表 | 参考态与当前态同源、目标 allowlist 清零、`test:visual:parity` 通过；偏差处置表与 `parity-budget.json` note 同步；不手改历史 note 语义 | **必须在候选 H（caomei-ui 1.9.0）完成后刷新**；工作流需 ubuntu runner 并下载 artifact | 低；新参考态引入其它路由差异时按流程归因或保留 allowlist；产物与 HEAD 不一致 / 下载失败 → 保留原参考态与 allowlist | 0-1 大 / 1 小 / 1-2 commits | 保留（甲末） |
| **H caomei-ui 1.9.0 升级**（阶段前置小条目） | `package.json` `^1.8.0` → `^1.9.0`、刷新 lock 与安装；复核 MultiSelect 宽度根声明移除（收敛 1.8.0 `--caomei-multi-select-max-width: 100%` 绕过）、`registerLocale()` 运行期响应、Dialog 头部 DOM 包裹层、Select / AutoComplete `required`（默认关闭，按需不接线）、Rating 未用等；必要时按 1.8.0 方法做视觉对照与基线重采并落升级记录 | `package.json` / lock 为 1.9.0；`lint` / `typecheck` / `test` / `build` / `test:visual` / `test:visual:parity` / `test:visual:mobile` / `test:perf:budget:strict` 通过，差异逐张归因；升级记录落 `docs/design/governance/` 并登记索引；不做无授权新功能消费 | npm latest 已核为 1.9.0（无破坏性 API、无新增运行时依赖）；先于 G 执行 | 低-中：Dialog header 包裹层 / 样式钩子可能影响相似选择器、视觉基线需按预期归因；无法归因回归 → 停在 1.8.0 并向 caomei-ui 反馈，不阻塞其余候选 | 0-1 大 / 1-2 小 / 2-3 commits | 建议前置小条目（保留） |

> 不纳入本批的观察项维持 §二 末「不纳入本批的观察项」：Live2D `hitTest`、`use-post-editor-voice` 取消回落代理 WS、重复代码 ≤0.28%、i18n 重复组继续降低、caomei-ui 图表 POC / Postgres Tier 3、Vuetify 迁移指南、依赖 medium 告警 / Dependabot 更新（3 条 draft major PR 需专项评估）。`pnpm audit:cadence:check` 的审计延迟提醒同样作为独立观察项，不占阶段容量。

### 6.3 已选定组合与裁定记录（2026-12-26）

- **已选定组合**：用户 2026-12-26 决策卡（`dec_953b1794`）选择 **甲 = H + A + B + G**（先 H，最后 G），容量 2-4 大 / 6-7 小 / 8-12 commits；已立项为第九十九阶段，执行面见 [待办事项](../../plan/todo.md)，阶段主题定为 **「质量与性能续航」**。
- **已裁定项**：
  1. 第九十九阶段已于 2026-12-26 立项（未纳入 C / D / E / F 与观察项）。
  2. 组合选定为甲 = H + A + B + G；候选 C / D / E / F 不纳入本阶段。
  3. 候选 H（caomei-ui 1.9.0）作为阶段前置条目 99.1 先执行；候选 E 继续保留在 [backlog 短期候选 #5](../../plan/backlog.md)，未获本阶段容量；受控档 C / D 不纳入。
  4. 3 条 Dependabot draft major PR（#1229 / #1221 / #1213）继续不纳入，另行专项评估。
- **执行确认项（非待用户裁定）**：
  1. 99.2 开工时在最新 HEAD 重跑同源 `pnpm test:coverage` 复算 A 的分母与分桶（2026-12-26 weekly 基线：branches 81.41%，22,869 / 28,089）。
  2. 99.1 完成后执行 99.4 的 `Refresh Visual Reference`（仅非发布工作流，进入 99.4 时由用户 / 项目所有者明确确认；当前轮不触发）。
  3. 回归窗口 8/8 满档，阶段前/收口前滚动归档最旧记录（2026-12-26 已归档 2026-12-05 窗口）。
  4. 99.3 开工时复算 `unbound-method`（2026-12-21 基线 370 / 75，`tests/` 50 / 16）。
  5. 安全 / UI 审计节奏提示为独立观察项，由定时任务或单独任务补做，不占阶段容量。

## 相关文档

- [第九十八阶段候选草案](./2026-12-15-phase98-candidates.md)
- [文档前门与分层设计](./2026-12-13-docs-front-door.md)
- [caomei-ui 1.8.0 升级与视觉回归记录](./2026-12-19-caomei-ui-1.8.0-upgrade.md)
- [长期规划与积压项](../../plan/backlog.md) / [长期主线](../../plan/backlog-long-term.md)
- [项目计划](../../plan/roadmap.md) / [待办事项](../../plan/todo.md)
- [视觉一致性偏差处置表](./visual-parity-deviation-register.md)
