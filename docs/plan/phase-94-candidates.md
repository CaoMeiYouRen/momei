# 第九十四阶段候选草案

> **状态**: **未立项**，仅作候选评估与审批材料；未写入 [项目计划](./roadmap.md) 与 [待办事项](./todo.md)。用户选定组合后，再按 [项目规划规范 §4.5 Step 7](../standards/planning.md#step-7-下一阶段规划闸门) 的立项清单落盘。

- 起草日期: 2026-12-07
- 上一阶段: 第九十三阶段已于 2026-12-07 审计归档（4 大条目 / 10 小条目全部闭环），归档结论见 [项目计划 §第九十三阶段](./roadmap.md#第九十三阶段组件库维护规则债与-ui-收口已审计归档)
- 当前执行面: `todo.md` 无进行中阶段；`git status` 干净，master 与 `origin/master` 同步
- 阶段主题建议: 静态规则债续航、覆盖率有效性续推与 UI 非字阶收口

## 一、前置盘点（2026-12-07）

| 项 | 当前事实 | 对下一阶段的影响 |
|:---|:---|:---|
| 远端 CI | master `97b605c8` 的 Test run `47736189589` success；前一提交 `a1b744b3` 的 Test 曾失败，已由 `97b605c8` 的窗口测试修正 | 基线干净，无需先修 CI |
| open PR | 仅 PR #1142（glob `14.0.7 → 15.0.0`，draft）；Major Guard `FAILURE`（major 守卫按设计拦截），Build / Test / Unit / Coverage / E2E / Visual / Lighthouse 均 success | glob 15 与父链（commitizen / rimraf）不兼容，维持 draft；本阶段不硬推 |
| open issue | 仅 issue #262（ESLint 严格规则分批跟踪）；最近一次代理回写为 2026-12-06 的 93.2 结论，之后无新活动 | 规则债主线继续有效；按去重规则不重复评论 |
| 依赖安全 | `pnpm security:alerts` Pass：high+ blocking 0、source failure 0；6 条 allowlist（5 high / 1 low）均 `reviewBy 2027-05-14`；Code Scanning 1 条 high 为已驳回误报 | 无需热修；本阶段只做常规依赖窗口复核 |
| 覆盖率 | functions **88.31%**（8,330 / 9,432）、statements **90.71%**、branches **80.77%**、lines **90.84%**；干净全量 703 文件 / 6,706 例（+1 跳过）EXIT 0 | statements 90%+ 已达成；branches / functions 仍有切片空间 |
| 结构复用 | `pnpm duplicate-code:check` 实测 **37 clones / 531 行 / 0.30%**（2026-12-07 复算，较 92 阶段 545 行再降 14 行） | 距 ≤0.28% 仍受认证页骨架暂停约束，本阶段不硬做 |
| 国际化 | `pnpm i18n:audit:duplicates` 实测 **48 组 / 107 keys / 17 组跨模块**（与 92.4 收口一致）；`i18n:audit:missing` 长期 0 | 剩余多为模块内语义差异，边际收益下降 |
| 字号 | `pnpm governance:inventory:font-sizes` 实测 **462 条声明 / 370 条 token 化（80.09%）/ 口径内等值待替换 0 / 非字阶 90 条** | 等值替换线已收口；剩余 90 条须逐档设计判定 |
| 包体 | `coreEntryJs` **299.38 / 310KB**、`maxAsync` **94.49 / 100KB**、`maxShared` **183.79 / 192KB**、`keyCss` **10.94 / 14KB**（93.4 收口） | 异步面仅余 5.51KB，图表类 POC 仍不具备安全余量 |
| ESLint 候选 | `explicit-module-boundary-types` 四目录已清零，全仓余约 **353**；`no-unsafe-return` **4 / 4**、`no-unsafe-member-access` **4 / 2**、`no-unsafe-assignment` **5 / 2**（2026-12-03 inventory 快照，开工须重跑复算）；`explicit-function-return-type` 1465 / 278、`prefer-nullish-coalescing` 1419 / 257；2026-12-07 复跑 `governance:audit:eslint-debt` 为 **12 切片 / warning 0 / 显式豁免 0** | 规模最小、边界最清晰的是 `no-unsafe-return` 与三规则未覆盖余量；千级项本阶段不碰 |
| 审计节奏 | security 上次 2026-12-05（下次 12-12）、UI 上次 2026-12-04（下次 12-11）；UI `uiOpenBlockers = 0`，`uiFindingsPendingReverify = 2` | 周期未到；2 条待复验项可随 UI 批次处理 |
| 回归窗口 | `docs/reports/regression/current.md` **8 条 / 已达 `maxEntries = 8`** | 阶段收口写入新记录前须先把最旧窗口迁入归档 |
| 发布状态 | 最新 release v1.33.0（2026-12-05）；此后 master 累积 10 个提交 | 是否发版由用户手动触发，候选阶段启动不阻塞发布 |

> 说明：覆盖率与包体为 2026-12-07 第九十三阶段收口口径；duplicate / i18n / 字号为 2026-12-07 当日复算；ESLint 为 2026-12-03 inventory 快照，立项开工时须重跑 `governance:inventory:eslint-rules` 并按新分桶调整切片。

## 二、候选评估

### 候选 A：静态规则债第十二批 `no-unsafe-return` 与未覆盖余量复算

- **范围**: ① 把 `no-unsafe-return` 在 typed 五目录（`server` / `composables` / `utils` / `middleware` / `plugins`）的 **4 命中 / 4 文件**清零，新增 `governance:check:unsafe-return` 断言脚本并接入 `regression:weekly` 必过步；② 复算 `no-unsafe-member-access`（4 / 2）与 `no-unsafe-assignment`（5 / 2）在断言面外目录的余量，能安全清零的并入本批，不能的登记未覆盖边界；③ 回写 issue #262。
- **验收**: 单规则复算 0 命中 / 0 显式豁免；断言脚本负向夹具 1 → EXIT 1、移除后 EXIT 0；`pnpm lint` / `pnpm typecheck` / 定向测试通过；无 `any` / `ts-ignore` / `eslint-disable` 逃逸；规则在主配置维持 `[0]`。
- **不做**: 不把 `.vue`、`packages/*`、测试与脚本纳入 typed 断言面；不清零 `lib/` / `types/` 的个位数余量（单列为未覆盖边界）；不同批处理千级 `explicit-function-return-type` / `prefer-nullish-coalescing`。
- **风险**: 极小改动面；主要风险是把「返回 any」误改为类型断言而掩盖真实形状，须坚持「先收窄 `unknown` 再消费」口径。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**；双轴 重要 3 / 紧急 2 / 延后（按治理节奏推进）。

### 候选 B：静态规则债第十三批 `explicit-module-boundary-types` 剩余目录

- **范围**: 在 92.2（`server/services` + `composables`）与 93.2（`utils/shared` + `server/utils`）已清零的基础上，继续清零剩余约 **353** 命中，优先 `server/api`、`server/database`、`server/middleware`、`server/plugins` 四个服务端目录，按目录分 2 个切片；`governance:check:explicit-module-boundary-types` 目标目录随切片扩展；规则维持 `[0]`；回写 #262。
- **验收**: 新增目录单规则复算 0 命中 / 0 显式豁免；断言脚本负向 1 → EXIT 1；`lint` / `typecheck` / 定向测试通过；全仓剩余命中与 `.vue` / `packages/*` 未覆盖面登记。
- **不做**: 不清零 `.vue` / `packages/*`；不改全局 `strict`；不把纯类型改动与功能修复混在同一提交。
- **风险**: 返回类型可能展开为超长内联对象，评审面积大；纯类型改动运行期风险低。
- **容量**: 1 大条目 / 2 小条目 / 约 5-7 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**；双轴 重要 3 / 紧急 2 / 延后。

### 候选 C：覆盖率有效性：branches ≥ 81.0% 与 functions ≥ 88.6%

- **范围**: 从 coverage 报告选取 6-10 个「分支或函数未覆盖」的高价值模块补测，失败 / 边界断言优先；目标 branches **80.77% → ≥ 81.0%**（约 +65 分支）、functions **88.31% → ≥ 88.6%**（约 +28 函数），两项至少达成其一并以同源复算为准。
- **验收**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算达到目标；新增用例覆盖真实失败 / 边界路径，不补恒真断言；未达时按 kill-switch 保留现基线并把剩余量退回 backlog #1。
- **不做**: 不为数字铺量；不补纯视觉噪声组件；`components/admin/admin-taxonomy-page.vue` 未拆分前不硬做。
- **风险**: 边际成本上升（每 +0.1pp 约需 40 条）；新增源码会改变分母，目标须预留缓冲；本地 coverage 缓存存在既有 `virtual:intlify-i18n` 解析缺陷，以 CI 为裁决。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 2 / Alignment 5 / Difficulty 3 / Risk 1 → **Score 1.75**；双轴 重要 3 / 紧急 2 / 延后。

### 候选 D：UI 非字阶字号与暗色 tint 收口（backlog #11）

- **范围**: ① 对剩余 **90 条非字阶 `font-size`** 逐档判定，能归入既有字阶的直接替换、确属例外（如 16px 防缩放、邮件画布）补注释保留；② 复核暗色 tint 与 2 条已修复待复验的 UI blocker（`UI-B01` / `UI-B02`），需要浏览器取证的交 `ui-validator` 留档；③ 评估字段文案同义检查是否收窄为 UI 自检 U7（此前观察期已满）。
- **验收**: `governance:inventory:font-sizes` 非字阶数量下降且无口径内等值待替换；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；`lint:css` 通过；浏览器证据写入 `artifacts/review-gate/`。
- **不做**: 不按现值批量替换；不改设计令牌数值；不为通过视觉门禁放宽预算；不把 U7 直接写入 `AGENTS.md`。
- **风险**: 字号档位涉及设计判断，容易把「看起来差一点」误当等值；视觉基线与本机字体渲染存在漂移，以 CI 为最终裁决。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 2 → **Score 1.4**；双轴 重要 3 / 紧急 2 / 延后。按 [§3.3](../standards/planning.md#33-准入基准-decision-rules) 属「1.0 < Score ≤ 1.5」档，须用户在本候选页明确确认后才可受控纳入，并在阶段文本标注档位与 kill-switch。

### 候选 E：国际化重复组第三轮

- **范围**: 从剩余 48 组中挑选「模块内对象语义不同、但可安全上收」的字段，目标收敛 **≥ 8 组**，同步更新 `scripts/i18n/duplicate-group-allowlist.json` 与复核日期。
- **验收**: `i18n:audit:duplicates:gate` 通过且无失效 allowlist；`i18n:check-sync` 五语一致；`i18n:audit:missing` 保持 0。
- **不做**: 不强行合并跨模块对象语义；不为降组数破坏既有 key 语义。
- **风险**: 低；主要是文案语义判断与五语同步成本。
- **容量**: 1 大条目 / 1 小条目 / 约 2-3 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 / 延后（边际收益最低）。

### 候选 F：caomei-ui 图表 POC（`/admin/ai` 单页）

- **范围**: 只对 `/admin/ai` 使用统计一个代表页接入 `CaomeiChart`（`echarts` + `vue-echarts`），先建视觉基线与包体测量，再决定是否全量。
- **验收**: 图表可读性截图、`test:perf:budget:strict` 不越线、parity 通过。
- **不做**: 未验证前不替换其他页面；不与富文本或功能条目混提。
- **风险**: `echarts` 体积大，异步面仅余 **5.51KB**；很可能触发包体预算，需独立异步 chunk 与预算评估，存在返工。
- **容量**: 1 大条目 / 2 小条目 / 约 4-6 commits。
- **评分**: Value 3 / Alignment 3 / Difficulty 4 / Risk 4 → **Score 0.75**；按 [§3.3](../standards/planning.md#33-准入基准-decision-rules) 属 ≤1.0，本阶段**不建议上收**，保留为技术预研候选。

### 候选 G：依赖窗口与 glob 15 收口

- **范围**: 复核 glob 14 父链是否有兼容补丁；若上游发布，升级并按 #1142 路径重跑；否则维持 `glob 7.2.3` dev-only 受控接受并保留 #1142 draft。
- **验收**: `security:alerts` / `security:audit-deps` Pass；PR 有明确保留或关闭结论。
- **不做**: 不为消 PR 强行升级父链；不放宽 Major Guard。
- **风险**: 上游不兼容，短期无解；收益低。
- **容量**: 并入候选 A 的依赖复核小节，不单独立项。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 2 → **Score 1.25**；双轴 重要 2 / 紧急 2 / 延后（跟踪型）。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
|:---|:---|:---|
| 甲（推荐） | A + B + C | 规则债续航 + 覆盖率有效性；3 大条目 / 6 小条目，全部 Score ≥ 1.75，无受控档位 |
| 乙 | A + B + C + D | 在甲基础上加 UI 非字阶收口；4 大条目 / 8 小条目，D 为 Score 1.4 受控纳入，需用户明确确认 |
| 丙 | A + B | 只做规则债两批；2 大条目 / 4 小条目，容量最轻，覆盖率退回 backlog #1 |
| 丁 | A + B + C + D + E | 全部治理线；5 大条目 / 9 小条目，容量偏满，E 边际收益最低 |
| 戊 | A | 最小批次；1 大条目 / 2 小条目，最快收口 |

> 推荐甲：A 是 issue #262 中规模最小、边界最清晰的一批，可快速把断言面补齐；B 延续已跑通两轮的 `explicit-module-boundary-types` 治理；C 保持覆盖率有效性节奏且不冲击 90% 主线。D 的 Score 为 1.4，若用户希望一并收口 UI 剩余项，可选乙，但须在阶段文本标注受控纳入理由与 kill-switch。F 本阶段不建议上收；E 留待后续；G 并入 A 的依赖复核，不单列。

## 四、立项落盘清单（用户选定组合后执行）

1. `docs/plan/roadmap.md`: 写入第九十四阶段标题、组合、容量基线、执行顺序、「不做范围」、kill-switch 与回滚边界。
2. `docs/plan/todo.md`: 写入 6 列进度表与大 / 小条目验收摘要；大条目 8 要素齐全。
3. `docs/plan/backlog.md`: A / B 补记「最近一次上收阶段」，主线卡片保留；C 保留主线；若选 D 同步 #11 状态。
4. `docs/i18n/*/plan/roadmap.md`: 同步阶段状态与摘要，抬 `last_sync`。
5. 准入提交前重新 `git fetch`，复核 open PR #1142、Dependabot 自动合并与审计到期状态。

## 五、风险与未覆盖

- 回归窗口已达 8/8 上限；本阶段收口写入新记录前必须先把最旧窗口迁入 `docs/reports/regression/archive/`。
- 规则债只承诺候选 A / B 所列目录，不承诺全仓清零；`.vue`、`packages/*`、`lib/`、`types/` 仍为未覆盖面。
- 覆盖率以同源复算为准，新增源码会改变分母；未达目标按 kill-switch 保留现基线并把剩余量退回 backlog #1。
- UI 非字阶 90 条须逐档设计判定，不得按现值批量替换；本机视觉基线字体漂移以 CI 为最终裁决。
- 图表 POC 受异步包体 5.51KB 余量约束，未做独立预算评估前不进入实施。
- ESLint 数字为 2026-12-03 快照，立项开工时必须重跑 `governance:inventory:eslint-rules` 并按新分桶重排切片。

## 六、相关文档

- [项目计划](./roadmap.md)
- [待办事项](./todo.md)
- [长期规划与积压项](./backlog.md)
- [项目规划规范](../standards/planning.md)
- [第九十三阶段候选草案](./phase-93-candidates.md)
- [typed 生产面规则清零进度](../design/governance/2026-12-01-typed-rule-zeroing.md)
