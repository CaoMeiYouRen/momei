# 第九十五阶段候选草案

> **状态**: **已立项**。用户 2026-12-09 在本候选页选择「丙：A+B+C+D+E」；据此正式规划为第九十五阶段（5 大条目 / 11 小条目），见 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)。本文件在阶段归档时迁入 `docs/plan/archive/`。

- 起草日期: 2026-12-09
- 上一阶段: 第九十四阶段已于 2026-12-09 审计归档（4 大条目 / 9 小条目全部闭环），归档结论见 [项目计划](../roadmap.md)
- 当前执行面（立项前 2026-12-09 18:00 快照）: `todo.md` 无进行中阶段；`git status` 干净，`master` 与 `origin/master` 同步（`e969894f`）。现状：第九十五阶段已立项，起草提交 `1bff6e28`，其后 master 由并行开发推进至 `1e10d82d`
- 阶段主题建议: 规则债面外收口、治理索引断言化与覆盖率有效性续推

## 一、前置盘点（2026-12-09 18:00）

| 项 | 当前事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 远端 CI | master `e969894f` 的 Test / CodeQL / Deploy VitePress / TODO-to-Issue / Publish Docker 全部 success；`67e2e229` 与 `383e2952` 的 Test 曾失败，已由后续提交修正 | 基线干净，无需先修 CI |
| open PR | 无。2026-12-09 按用户指令关闭 7 个 Dependabot PR（#1148 / #1142 / #1150 / #1174 / #1167 / #1166 / #1162）与 #1176 | 本阶段无 PR 待处置；依赖窗口只做观察 |
| open issue | 仅 issue #262（ESLint 严格规则分批跟踪），最近一次代理回写为 94.3 结论（2026-12-08 回写、2026-12-09 归档），之后无新活动 | 规则债主线继续有效；按去重规则不重复评论 |
| 依赖安全 | `pnpm security:alerts` 上次 2026-12-05 Pass；6 条 allowlist（5 high / 1 low）均 `reviewBy 2027-05-14`；下次安全审计 2026-12-12 | 本阶段只做常规复核，不做热修 |
| 归档一致性 | `docs:check:planning-docs` / `archive-index` / `line-count` / `links` / `markers` / `source-of-truth` / `i18n` 七项全绿（2026-12-09 复跑） | 新阶段闸门 Step 8 通过，无阻塞基座问题 |
| 文档 freshness | `source-of-truth:candidate` 报 16 份翻译文档 96 / 37 天未维护（en-US / zh-TW / ko-KR / ja-JP 各 4 份）；must-sync 面有 en-US `index.md` 与 `guide/quick-start.md` **两条** 96 天 warning | 非阻塞；若做需逐篇核对内容而非改 `last_sync` |
| 覆盖率 | branches **81.03%**（22,816 / 28,154）、statements **90.83%**、functions 88.36%、lines 90.96%；干净全量 707 文件 / 6,777 例（+1 跳过）EXIT 0（94.4 收口） | 计划内剩余 3 模块未补测：`use-tts-volcengine-direct`（59 未覆盖分支）、`use-asr-direct`（45）、`ai/tts`（39） |
| 结构复用 | `duplicate-code` 实测 **0.30%**（37 clones / 531 行，2026-12-07 复算；backlog 基线记 0.31% / 545 行，2026-12-02） | 认证页骨架（145 行，占 26.6%）按用户决定暂停，0.28% 目标本阶段仍不可达 |
| 国际化 | `i18n:audit:duplicates` **48 组 / 107 keys / 17 组跨模块**；`i18n:audit:missing` 0 | 剩余多为模块内语义差异，边际收益最低 |
| 字号 | 462 条 `font-size:` 声明 / token 化 **370（80.09%）** / 口径内等值待替换 0 / 非字阶 90 条 / scss 变量 2 条（2026-12-09 复跑） | 等值替换线已收口；剩余 90 条须逐档设计判定 |
| 包体 | `coreEntryJs` **299.38 / 310KB**、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.95 / 14KB（94.1 收口） | 异步面余量 5.51KB，图表类 POC 仍无安全余量 |
| ESLint 规则债 | `governance:audit:eslint-debt` 2026-12-09 复跑：12 切片 / warning 0 / 显式豁免 0；面外余量：`explicit-module-boundary-types` **3**（`i18n/config` 2 / `plugins` 1）、`no-unsafe-member-access` **4 / 2 文件**、`no-unsafe-assignment` **8 / 3 文件**（含 1 个测试文件）、`no-unsafe-return` 0 | 规模最小、边界最清晰；第十四批只做面外收口，不碰千级项 |
| 治理索引 | `governance:check:index`（report 模式，2026-12-09 复跑）：文档 100 / 已索引 80 / allowlist 15 / 未登记 **5** | 5 份为近两阶段治理评估文档；report 模式意味着复发通道仍开 |
| 回归窗口 | `docs/reports/regression/current.md` **8 条 / 已达 `maxEntries = 8`** | 阶段收口写新记录前须先滚动归档最旧窗口 |
| 审计节奏 | security 上次 2026-12-05（下次 12-12）；UI 上次 2026-12-04（下次 12-11）；`uiOpenBlockers = 0`、`uiFindingsPendingReverify = 2` | 周期未到；UI-B01 / UI-B02 复验随下周 UI 审计 |
| 发布状态 | 最新 release **v1.33.0**（2026-12-05）；此后 master 累积 **97** 个提交（`git log v1.33.0..HEAD`，2026-12-09 复算） | 发版由用户手动触发，不阻塞阶段立项 |

> 说明：覆盖率 / 包体为 2026-12-09 第九十四阶段收口口径；ESLint / 字号 / 治理索引为 2026-12-09 当日复跑；`no-unsafe-*` 面外余量为 2026-12-08 复算、随 94.2 于 2026-12-09 归档的处置结论，立项开工时须重跑单规则复算并按新分桶调整切片。

## 二、候选评估

> **候选来源**: 本页 8 个候选全部来自 [backlog](../backlog.md) 长期主线的当期切片，**无短期 / 一次性候选**；各候选首行标注对应主线编号。

### 候选 A：规则债第十四批 —— 断言面外面清零

- **来源**: backlog 长期主线 **#10**（依赖与静态规则债治理）当期切片。
- **范围**: ① `explicit-module-boundary-types` 面外 **3 命中**（`i18n/config` 2、`plugins` 1）清零，并把断言脚本目标目录扩到覆盖这两个位置；② `no-unsafe-member-access`（4 / 2）与 `no-unsafe-assignment`（8 / 3，含 1 个测试文件）逐项处置：能安全清零的并入本批（测试文件命中按「测试面是否纳入」单独判定），其余登记为未覆盖边界并写明理由（`.vue` 不适用 typed 规则、`packages/*` 非 type-aware）；③ 回写 issue #262。
- **验收**: 三规则在处置面内复算 0 命中 / 0 显式豁免；断言脚本负向夹具 1 → EXIT 1、移除后 EXIT 0；`pnpm lint` / `pnpm typecheck` / 定向测试通过；无 `any` / `ts-ignore` / `eslint-disable` 逃逸；规则在主配置维持 `[0]`。
- **不做**: 不处理千级 `explicit-function-return-type`（1465）与 `prefer-nullish-coalescing`（1419）；不把 `.vue` / `packages/*` 纳入 typed 断言面；不与功能修复混在同一提交。
- **风险**: 极小改动面；主要风险是为清零把 `unknown` 强断言成具体类型而掩盖真实形状，须坚持「先收窄再消费」。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**；双轴 重要 3 / 紧急 2 / 延后（按治理节奏推进）。

### 候选 B：治理索引断言化与 5 份未登记文档清理

- **来源**: backlog 长期主线 **#6**（文档事实源、翻译与分层归档治理）与 **#9**（脚本资产、量化口径与回归入口治理）交叉切片。
- **范围**: ① 把 5 份未登记治理文档补进 [治理索引](../../design/governance/index.md)：`2026-12-01-bundle-budget-evaluation` / `2026-12-01-cwv-home-gate` / `2026-12-01-typed-rule-zeroing` / `2026-12-02-caomei-advanced-components-evaluation` / `2026-12-02-duplicate-code-evaluation`；② 新增 `governance:check:index:strict`（`--mode=error`）入口，把 `regression:weekly` 中现有的 warning 基线步骤（`required: false`）提为必过步，并接入 PR docs 面；③ 补负向验证与单测（未登记夹具 → EXIT 1）。
- **验收**: report `unregisteredCount = 0`；负向夹具 1 → EXIT 1 → 移除 → EXIT 0；weekly 与 PR 面接入留痕；`docs:check:links` / `docs:check:markers` 通过；`scripts/README.md` 层级说明同步。
- **不做**: 不批量删除历史治理文档；不为通过门禁放宽 allowlist 理由要求；不把 report 模式入口直接改语义（保留报告入口，另加 strict 入口）。
- **风险**: 低。索引链接写成行内路径时须核对 `.md` 省略写法与 `docs:check:links` 的兼容性（历史上 extensions 省略可过）。
- **容量**: 1 大条目 / 3 小条目 / 约 3-4 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**；双轴 重要 3 / 紧急 3 / 延后（按 §3.5 均 ≤3 归延后；复发通道敞口已在 2026-12-09 收口边界登记）。

### 候选 C：覆盖率有效性续推 —— 计划内剩余 3 模块

- **来源**: backlog 长期主线 **#1**（测试覆盖率与有效性治理）当期切片（94.4.1 已排定的剩余模块）。
- **范围**: 按 94.4.1 已排定的计划补齐 `composables/use-tts-volcengine-direct.ts`（59 未覆盖分支）、`composables/use-asr-direct.ts`（45）、`server/services/ai/tts.ts`（39），失败 / 边界优先；目标 branches **81.03% → ≥81.4%**（按分母不变、严格口径需 **+102 分支**，即 22,918 / 28,154；规划按 +105 留缓冲）。本切片只走 branches 口径：functions ≥88.6% 需 +23 函数，而这 3 个模块未覆盖函数合计约 10，**不纳入本候选验收**。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算达目标；新增用例覆盖真实失败 / 边界路径（权限拒绝、超时、中止、非法状态迁移），不补恒真断言；无新增 `.skip` / `c8 ignore`；阈值不放宽。
- **不做**: 不补 `.vue` 模板条件分支（需视觉回归，单独立项）；不为数字铺量 `scripts/**`；`server/services/post-distribution.ts`（45 条）留待独立批次评估；未达目标按 kill-switch 保留现基线并把剩余量退回 backlog #1。
- **风险**: TTS / ASR 直连涉及计时器、流式分片与中止，需 fake timers 与 `AbortController` 模拟；新增测试文件会改变分母，目标须留缓冲；本地 coverage 缓存有既有 `virtual:intlify-i18n` 解析缺陷，以 CI 为裁决。
- **容量**: 1 大条目 / 3 小条目 / 约 3-5 commits。
- **评分**: Value 2 / Alignment 5 / Difficulty 3 / Risk 1 → **Score 1.75**；双轴 重要 3 / 紧急 2 / 延后。

### 候选 D：UI 非字阶字号与暗色 tint 收口

- **来源**: backlog 长期主线 **#11**（UI 视觉质量与界面自检治理）当期切片。
- **范围**: ① 对剩余 **90 条非字阶 `font-size`** 逐档判定，能归入既有字阶的直接替换、确属例外（16px 防缩放、邮件画布）补注释保留；② 复核暗色 tint 与 `.section__title` 的 `1.75rem` 存量；③ 需要浏览器取证页交 `ui-validator` 留档。
- **验收**: `governance:inventory:font-sizes` 非字阶数量下降且口径内等值待替换保持 0；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；`lint:css` 通过；浏览器证据写入 `artifacts/review-gate/`。
- **不做**: 不按现值批量替换；不改设计令牌数值；不为通过视觉门禁放宽预算；不把字段文案同义检查写入 `AGENTS.md`。
- **风险**: 字号档位涉及设计判断，容易把「看起来差一点」误当等值；本机视觉基线与 CI 存在字体渲染漂移。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**；属「1.0 < Score ≤ 1.5」档，须用户在本候选页明确确认后才可受控纳入，并在阶段文本标注档位、纳入理由与 kill-switch。**kill-switch**: 任一批次出现 `governance:inventory:font-sizes` 非字阶数量未下降、或改动页 parity 差异无法逐条归因 → 停止替换并把该批回退，改走评估路径登记；**纳入理由**: 等值替换线已收口，非字阶存量是字号归一主线的直接延续。

### 候选 E：国际化重复组第三轮

- **来源**: backlog 长期主线 **#5**（国际化运行时加载与文案复用治理）当期切片。
- **范围**: 从剩余 48 组中挑选「模块内对象语义不同、但可安全上收」的字段，目标收敛 **≥ 8 组**，同步更新 `scripts/i18n/duplicate-group-allowlist.json` 与复核日期。
- **验收**: `i18n:audit:duplicates:gate` 通过且无失效 allowlist；`i18n:check-sync` 五语一致；`i18n:audit:missing` 保持 0。
- **不做**: 不强行合并跨模块对象语义；不为降组数破坏既有 key 语义。
- **风险**: 低；主要是文案语义判断与五语同步成本。
- **容量**: 1 大条目 / 1 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 / 延后（边际收益最低）。

### 候选 F：翻译 freshness 收口（16 份 96 / 37 天漂移）

- **来源**: backlog 长期主线 **#6**（文档事实源、翻译与分层归档治理）翻译域切片。
- **范围**: 对 `docs/i18n/{en-US,zh-TW,ko-KR,ja-JP}` 的 `index` / `guide/{enhanced-pack,features,quick-start}` 共 16 份文档逐篇与中文源核对：内容一致者更新 `last_sync` 并记录核对依据，内容已漂移者按当前源重译；`source-of-truth:candidate` 口径归零。
- **验收**: `docs:check:source-of-truth:candidate` 不再报告上述 16 份；`docs:check:i18n` 通过；不出现「只改日期未核对」的记录。
- **不做**: 不把 `last_sync` 批量抬期应付检查；不改翻译 tier 阈值。
- **风险**: 四语 × 4 份，核对工作量大且价值低；若只抬日期会构成事实失真（规范明令禁止）。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.5**（边界档，需用户确认才受控纳入）。**kill-switch**: 核对中发现源已变更且需要实质重译超过 4 份 → 停止本批并把重译量退回 backlog；**纳入理由**: must-sync 面存在 96 天以上漂移，且规范禁止只抬 `last_sync`。

### 候选 G：caomei-ui 图表 POC（`/admin/ai` 单页）

- **来源**: backlog 长期主线 **#12**（caomei-ui 高级组件接入）期 2 预研。
- **范围**: 只对 `/admin/ai` 使用统计一个代表页接入 `CaomeiChart`（`echarts` + `vue-echarts`），先建视觉基线与包体测量，再决定是否全量。
- **验收**: 图表可读性截图、`test:perf:budget:strict` 不越线、parity 通过。
- **不做**: 未验证前不替换其他页面；不与富文本或功能条目混提。
- **风险**: `echarts` 体积大，异步面仅余 **5.51KB**；很可能触发包体预算，需独立异步 chunk 与预算评估，返工概率高。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 3 / Difficulty 4 / Risk 4 → **Score 0.75**；按 [§3.3](../../standards/planning.md#33-准入基准-decision-rules) ≤1.0，**不建议上收**，保留为技术预研候选。

### 候选 H：依赖窗口观察（nuxt 4.7 构建内存回归）

- **来源**: backlog 长期主线 **#10**（依赖与静态规则债治理）依赖窗口跟踪项。
- **范围**: 跟踪 nuxt 4.7 / `@nuxt/kit` 组合与 `better-sqlite3` / `music-metadata` / `commitizen` / `changesets-changelog-github` 的 major 升级通道；上游修复构建内存回归或 CI 内存提升后按「读 BREAKING CHANGES → 组件清单重数 → 三层回归 → 包体复测」重开。
- **验收**: 有明确保留 / 重开结论与触发条件；`security:alerts` / `security:audit-deps` Pass。
- **不做**: 不在 16GB 环境硬推 nuxt 4.7；不改 Major Guard；不为消 PR 强升父链。
- **风险**: 上游无修复则整条无进展；已按 kill-switch 回退一次。
- **容量**: 并入候选 A 的依赖复核小节，不单独立项。
- **评分**: 不单独计分（跟踪型，无独立交付物）。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
| :--- | :--- | :--- |
| **甲（推荐）** | A + B + C | 规则债面外收口 + 治理索引断言化 + 覆盖率续推；3 大条目 / 8 小条目，全部 Score ≥ 1.75，无受控档位，风险最低 |
| 乙 | A + B + C + D | 在甲基础上加 UI 非字阶字号收口；4 大条目 / 10 小条目，D 为 Score 1.4 受控档，需用户明确确认 |
| 丙 | A + B + C + D + E | 再加国际化第三轮；5 大条目 / 11 小条目（处于推荐区间中位偏上，仍在 4–6 / ≤20 内），E 边际收益最低 |
| 丁 | A + B + F | 用翻译 freshness 替代覆盖率；3 大条目 / 7 小条目，F 为 1.5 边界档，需用户确认 |
| 戊 | B + C | 最小组合；2 大条目 / 6 小条目，规则债 A 退回 backlog |
| 己 | A + B | 只做两条治理线；2 大条目 / 5 小条目，覆盖率退回 backlog #1 |

> 排除项：候选 G（Score 0.75，建议保留预研）、候选 H（跟踪型，无独立交付物，不并入 95.1，仅保留跟踪）；`duplicate-code` 0.28% 目标受认证页骨架暂停约束，本阶段不上收。

## 四、立项落盘清单（待审批后执行）

1. `docs/plan/roadmap.md`: 写入第九十五阶段标题、组合、容量基线、执行顺序、「不做范围」、kill-switch 与回滚边界；若所选组合含 D / F，另标注受控档位、纳入理由与各自 kill-switch（§3.3 要求）。
2. `docs/plan/todo.md`: 写入当前进行中阶段进度表与逐条验收点，替换「暂无进行中阶段」。
3. `docs/plan/backlog.md`: 按所选组合**实际包含**的候选更新对应主线的「最近一次上收阶段」与「下一次可切片方向」——A→#10、B→#6 / #9、C→#1、D→#11、E→#5、F→#6；不更新未纳入组合的主线。
4. `docs/i18n/{en-US,zh-TW,ko-KR,ja-JP}/plan/roadmap.md`: 同步阶段状态与摘要。
5. 本候选草案在阶段归档时迁入 `docs/plan/archive/` 并登记 [归档索引](./index.md)。
