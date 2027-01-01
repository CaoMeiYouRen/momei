# 规划文档深度归档治理

本文件是 `roadmap.md`、`todo-archive.md` 与 backlog 的归档管理入口：定义各文档的保留边界、阈值、分片策略与基线数字。**本文件只写规则与当前基线，不写逐轮执行流水**——每轮收口的过程记录写在各阶段归档块与 [回归窗口](../../reports/regression/current.md)。

## 1. 文档职责边界

- `docs/plan/roadmap.md`：只保留**阶段摘要表 + 索引**；阶段正文、验收标准与收口结论一律在 `todo-archive` 分片。
- `docs/plan/todo.md`：只保留当前阶段执行面；无进行中阶段时保留占位进度表。
- `docs/plan/todo-archive.md`：只保留**深度归档索引**（阶段 → 分片映射）与归档规则，不保留任何阶段正文。
- `docs/plan/backlog.md`：只保留短期候选、周期回归入口与待跟踪项的**最终结论**；长期主线见 `backlog-long-term.md`，历史见 `archive/backlog-long-term-history.md`。
- `docs/design/governance/`：承载阶段候选草案、专项评估与治理结论；候选草案不再落 `docs/plan/`。
- `docs/reports/regression/current.md`：独立活动窗口治理，不并回规划文档。

## 2. 当前基线（2027-01-01）

- `roadmap.md`: `76` 行（`docs:check:line-count` 口径），摘要表 + 索引；第 71–100 阶段逐阶段一行，第 1–70 阶段按区间索引到分片。
- `todo-archive.md`: `48` 行（`docs:check:line-count` 口径），**0 个近线归档块**，深度归档索引覆盖 **22 个 todo 分片**（`todo-archive-phases-01-10.md` ~ `todo-archive-phases-100.md`）。
- `backlog.md`: `101` 行（`docs:check:line-count` 口径），短期候选 8 条 + 周期回归入口 + 待跟踪项；长期主线拆至 `backlog-long-term.md`。
- `todo.md`: `36` 行（`wc -l` 口径；未纳入 `docs:check:line-count` 目标），无进行中阶段（第一百阶段已于 2026-12-30 审计归档，保留占位进度表）。
- `docs/reports/regression/current.md`: `112` 行（`docs:check:line-count` 口径），**8 条记录 + 固定说明节**（`entryCount = 8`，`maxEntries = 8`）。条数与长度阈值分别以 `scripts/regression/run-periodic-regression.mjs` 与 `scripts/docs/check-line-count.mjs` 为单点。

## 3. 阈值定义

- `roadmap.md`：健康 `<= 200` 行；warning `201–300`；必须拆分 `> 300`。摘要表只增行不加段，单阶段新增内容必须写进分片。
- `todo-archive.md`：健康 `<= 120` 行；warning `121–200`；必须拆分 `> 200`。索引表扩大可通过区间合并控制行数。
- `backlog.md`：健康 `<= 160` 行；warning `161–240`；必须拆分 `> 240`（长期主线或待跟踪项再行外置）。
- 行数阈值以 `scripts/docs/check-line-count.mjs` 为单点；本文件 §2 的自述数字由 `docs:check:archive-index` 机检。

## 4. 主窗口保留策略

- `roadmap.md`：只保留「当前状态 + 项目概况 + 阶段摘要表 + 长期方向 + 规划规则指针」。新增阶段只加一行摘要；不得把阶段规划正文写回本文件。
- `todo-archive.md`：只保留索引与规则；新增阶段收口必须直接写入分片并在本文件登记一行。
- `backlog.md`：短期候选保留表格与最小范围 / 非目标 / 前置条件；执行批次、指标变化与判定过程只写一处（阶段归档块或治理文档），本文件不重复。

## 5. 分片策略

- `roadmap` 分片：`roadmap-phases-<起>[-<止>].md`，已落地 `01-10`、`11-21`、`22-24`、`25-31`、`32-41`、`42-53`、`54-67` 与 `68` ~ `100` 单阶段分片；新增阶段可先写单阶段分片，再按区间合并。
- `todo-archive` 分片：`todo-archive-phases-<起>[-<止>].md`，已落地 `01-10`、`11-21`、`22-24`、`25-31`、`32-41`、`42-45`、`46-49`、`50-51`、`52-57`、`58-60`、`61-63`、`64`、`65-68`、`69`、`70`、`71-80`、`81-95`、`96`、`97`、`98`、`99`、`100`。新增分片必须保持区间连续并同步登记 `todo-archive.md` 与本文件 §2。
- 候选草案：统一落在 `docs/design/governance/[YYYY-MM-DD]-phase<编号>-candidates.md` 并登记 [治理索引](../../design/governance/index.md)；历史候选（89–95）保留在 `docs/plan/archive/` 作为规划工件，不再迁移。
- `archive/backlog-resolved-candidates.md`：承接已上收 / 已闭合的短期候选与跟踪项，按日期分组追加。
- `archive/backlog-long-term-history.md`：承接长期主线的批次执行流水（2026-12-10 迁出），此后不再回写主文档。

## 6. 最近一次收口

- **2026-12-30（第一百阶段归档）**：性能基线刷新与治理收口，新增 `todo-archive-phases-100.md` / `roadmap-phases-100.md`；组合甲 D（CWV 桌面 / 移动基线真实重采，commit `de801d05`）、F（documented-missing 1→0、comment-drift 141/1/6/176→136/0/0/176）与可选 I-W05（首页链接文案 + 28 格 UI 验证 / Lighthouse `link-text` 1）并入；机检与 Review 证据见当阶段归档块。
- **2026-12-29（第九十九阶段归档）**：质量与性能续航收口，新增 `todo-archive-phases-99.md` / `roadmap-phases-99.md`；caomei-ui 1.9.0 / 1.9.1 升级、覆盖率 branches 81.69%、`unbound-method` `tests/**` 清零与 `strict-rule-faces` 扩面、Refresh Visual Reference run 52317719933 参考态刷新与 8 条 parity allowlist 清零并入；机检与 CI 证据见当阶段归档块。
- **2026-12-15（第九十八阶段归档）**：治理续航收口，新增 `todo-archive-phases-98.md` / `roadmap-phases-98.md`；规则债第十五批、UI 非字阶 85 → 64、caomei-ui 1.7.0 消费对齐、文档压缩与 line-count 门禁并入；机检与 CI 证据见当阶段归档块。
- **2026-12-13（第九十七阶段归档）**：质量续航收口，新增 `todo-archive-phases-97.md` / `roadmap-phases-97.md`；branches 81.43%、ASR `CONNECTING` 悬挂修复、重复组 40 → 32；机检与定向证据见当阶段归档块。
- **2026-12-13（第九十六阶段归档）**：文档前门与分层收口，新增 `todo-archive-phases-96.md` / `roadmap-phases-96.md`；README / 首页 / quick-start 五语与导航分层、四个 how-to、行数与时序门禁同步；机检与浏览器证据见当阶段归档块。
- **2026-12-10（第九十五阶段归档 + 规划文档结构收敛）**：`roadmap.md` 改为摘要索引、`todo-archive.md` 改为纯索引并把 71–95 阶段迁入 `todo-archive-phases-71-80.md` / `81-95.md`、`backlog.md` 拆出 [长期主线](../backlog-long-term.md) 与 [执行流水](./backlog-long-term-history.md)、候选草案迁入 `docs/design/governance/`；机检与 CI 结论见当阶段归档块。

## 7. 相关入口

- 当前路线图: [../roadmap.md](../roadmap.md)
- 待办归档索引: [../todo-archive.md](../todo-archive.md)
- 长期主线: [../backlog-long-term.md](../backlog-long-term.md)
- 规划文档模型 v1: [../../standards/planning-docs.md](../../standards/planning-docs.md)
- 治理索引: [../../design/governance/index.md](../../design/governance/index.md)
- 回归记录入口: [../../reports/regression/index.md](../../reports/regression/index.md)
