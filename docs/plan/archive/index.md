# 规划文档深度归档治理

本文档是 `roadmap.md` 与 `todo-archive.md` 的深度归档管理入口，负责定义读写压力阈值、主窗口保留范围、后续分片策略与归档触发条件。

## 1. 适用范围

- `docs/plan/roadmap.md`: 保留项目总路线、当前阶段与近线归档结论，不承担无限增长的全量历史正文。
- `docs/plan/todo-archive.md`: 保留最近若干阶段的完整归档块与近线收口依据，不长期充当所有历史阶段的唯一全文容器。
- `docs/plan/backlog.md`: 只保留长期主线、待上收候选与待跟踪项；已上收 / 已闭合 / 已完成的短期候选整条迁入 `docs/plan/archive/backlog-resolved-candidates.md`，主文档不留历史摘要。
- `docs/reports/regression/current.md`: 继续沿用独立活动窗口治理，不并回规划文档。

## 2. 当前基线（2026-12-10）

- `roadmap.md`: `597` 行（`docs:check:line-count` 口径），处于健康窗口（第一至第五十三阶段与第五十四至第六十七阶段已迁入区间分片；第六十八至第九十五阶段分别迁入 `roadmap-phases-68.md` ~ `roadmap-phases-95.md`；当前无进行中阶段）。
- `todo-archive.md`: `485` 行（`docs:check:line-count` 口径），健康窗口（主窗口保留第七十一至第九十五阶段共 25 个近线归档块；深度归档索引已改为 4 列表格，倒序覆盖 15 个 todo 分片；第六十五至第六十八阶段、第六十九阶段、第七十阶段分别迁入 `todo-archive-phases-65-68.md`、`todo-archive-phases-69.md`、`todo-archive-phases-70.md`）。
- `backlog.md`: `252` 行（`docs:check:line-count` 口径），处于健康窗口（长期主线 12 条 + 短期候选 4 条 + 周期性回归验证层 + 跨主线待跟踪项；caomei-ui `1.4.0 → 1.6.0` 升级已上收第九十三阶段 93.1 并迁入 `archive/backlog-resolved-candidates.md`；第八十九阶段上收条目回填到主线 #1 / #2 / #6 / #8 / #10，第九十阶段上收条目回填到 #1 / #9 / #10 / #12，第九十一阶段立项回填到 #1 / #5 / #10，第九十二阶段立项与归档回填 #1 / #5 / #8 / #10 + UI 审计 suggest 回填 #11，第九十三阶段立项与归档回填 #1 / #10 / #11，第九十四阶段立项回填 #1 / #8 / #10，第九十五阶段立项与归档回填 #1 / #5 / #6 / #9 / #10 / #11，已闭合条目统一迁入 `archive/backlog-resolved-candidates.md`；`#1 覆盖率基线 functions **88.43%**（`8,369 / 9,463`）/ statements **90.96%**（`37,232 / 40,929`）/ branches **81.26%**（`22,903 / 28,184`，95.3 收口、目标差 39 延后）、#2 0.30%（37 clones / 531 行，2026-12-07 复算）、#8 首页 CLS **0.014** / 桌面 Perf **81**（2026-12-09 94.1 收口；LCP 1.67s；移动 Perf 71 受本机 TBT 抖动影响，以 CI 为准）、#10`no-unsafe-member-access`typed 五目录 0 命中（inventory 余 4 / 2 文件，未纳入断言面）、`no-unsafe-assignment`typed 五目录 0 命中（inventory 余 5 / 2 文件，已接入断言脚本）、`no-unsafe-return`typed 五目录 0 命中（inventory 余 4 / 4 文件，94.2 上收）、`restrict-template-expressions` typed 生产 TS 面 0 命中（含 `lib/` / `types/`，91.2 清零）、`explicit-module-boundary-types`断言面 13 目录 0 命中（92.2 / 93.2 / 94.3 分批清零；面外余 3 / 2 文件已登记）、#11 字号 token **376 / 463（81.21%）**、非字阶 85、`transition: all` 0、等值待替换 0）。
- `todo.md`: `36` 行（`wc -l` 口径；该文件未纳入 `docs:check:line-count` 目标），当前无进行中阶段（第九十五阶段已于 2026-12-10 归档；95.3 按用户指示延后）。
- `docs/reports/regression/current.md`: `112` 行（`docs:check:line-count` 口径），**8 条阶段记录 + 固定说明节**（`entryCount = 8`，已达 `maxEntries = 8` 上限）——第九十至第九十五阶段收口 6 条 + 2026-12-02 发版前回归 1 条 + 2026-12-05 92.5 UI 审计修复 1 条；更早窗口依次迁入 `archive/2026-12-02-phase89-close.md`、`archive/2026-11-29-phase88-close.md`、 `archive/2026-11-27-phase87-close.md`、`archive/2026-11-27-phase86-close.md`、`archive/2026-11-26-phase85-close.md`、`archive/2026-11-26-workflow-precheck.md`、`archive/2026-11-25-phase84-close.md`、`archive/2026-11-24-phase83-close.md`、`archive/2026-11-23-phase82-pre-close.md`、`archive/2026-11-22-caomei-ui-1-4-0.md`、`archive/2026-11-18-to-2026-11-21.md`；长度阈值以 `scripts/docs/check-line-count.mjs` 为单点，条数以 `LOG_WINDOW_LIMITS.maxEntries` 为单点。

## 3. 阈值定义

### 3.1 `roadmap.md`

- 健康窗口: `<= 800` 行。
- warning 触发: `801 - 900` 行，或当前正式阶段之外的历史阶段正文已经明显影响“当前阶段 + 近线归档结论”的阅读效率。
- 强制分片: `> 900` 行，或新增阶段规划前已经无法在单页内快速定位“当前阶段目标、上一阶段归档结论、长期路线图”。

### 3.2 `todo-archive.md`

- 健康窗口: `<= 500` 行。
- warning 触发: `501 - 700` 行，或单次阶段归档已经让早期阶段检索明显拖慢当前阶段收口。
- 强制分片: `> 700` 行，或下一次阶段归档追加后，主文档已不适合作为近线归档窗口继续维护。
- 行数是唯一硬约束，归档块数量只作观察项；v1 索引表形态见 [规划文档模型 v1](../../standards/planning-docs.md)。

## 4. 主窗口保留策略

### 4.1 `roadmap.md`

- 主文档优先保留：项目概况、长期路线、当前阶段正式规划、最近若干阶段的审计归档摘要。
- 更早且已稳定的阶段，应迁移到后续深度归档分片，只在主文档保留阶段摘要与索引入口。

### 4.2 `todo-archive.md`

- 主文档优先保留最近若干阶段的完整块，确保当前阶段收口、最近发版复盘与相邻阶段对比仍可直接完成；保留数量以行数阈值为准，块数只作观察项，不单独触发迁移。
- 更早阶段在进入分片后，应整体迁移，禁止把验收标准、审计结论与验证记录拆散到多个位置。

## 5. 后续分片策略

- `roadmap.md` 深度归档优先按阶段区间切分；当前已落地 `docs/plan/archive/roadmap-phases-01-10.md`、`roadmap-phases-11-21.md`、`roadmap-phases-22-24.md`、`roadmap-phases-25-31.md`、`roadmap-phases-32-41.md`、`roadmap-phases-42-53.md`、`roadmap-phases-54-67.md`、`roadmap-phases-68.md`、`roadmap-phases-69.md`、`roadmap-phases-70.md`、`roadmap-phases-71.md`、`roadmap-phases-72.md`、`roadmap-phases-73.md`、`roadmap-phases-74.md`、`roadmap-phases-75.md`、`roadmap-phases-76.md`、`roadmap-phases-77.md`、`roadmap-phases-78.md`、`roadmap-phases-79.md`、`roadmap-phases-80.md`、`roadmap-phases-81.md`、`roadmap-phases-82.md`、`roadmap-phases-83.md`、`roadmap-phases-84.md`、`roadmap-phases-85.md`、`roadmap-phases-86.md`、`roadmap-phases-87.md`、`roadmap-phases-88.md`、`roadmap-phases-89.md`、`roadmap-phases-90.md`、`roadmap-phases-91.md`、`roadmap-phases-92.md`、`roadmap-phases-93.md`、`roadmap-phases-94.md` 与 `roadmap-phases-95.md`。
- 阶段候选草案随对应阶段立项 / 归档一同迁入本目录：`phase-89-candidates.md` ~ `phase-95-candidates.md`（`docs/plan/` 只保留进行中或待准入阶段的候选草案）。
- `todo-archive.md` 深度归档优先按阶段区间切分；已落地 `docs/plan/archive/todo-archive-phases-01-10.md`、`todo-archive-phases-11-21.md`、`todo-archive-phases-22-24.md`、`todo-archive-phases-25-31.md`、`todo-archive-phases-32-41.md`、`todo-archive-phases-42-45.md`、`todo-archive-phases-46-49.md`、`todo-archive-phases-50-51.md`、`todo-archive-phases-52-57.md`、`todo-archive-phases-58-60.md`、`todo-archive-phases-61-63.md`、`todo-archive-phases-64.md`、`todo-archive-phases-65-68.md`、`todo-archive-phases-69.md` 与 `todo-archive-phases-70.md`。
- 现有 15 个 todo 分片与 35 个 roadmap 分片全部符合 `todo-archive-phases-<起>[-<止>].md` / `roadmap-phases-<起>[-<止>].md` 命名式，不安排改名批次；新增分片必须按命名式创建并同步登记 `todo-archive.md` 索引表与本文件。
- 若未来阶段数继续显著增长，再评估按年份或半年度拆分，而不是重新把旧正文塞回主文档。
- `docs/plan/archive/backlog-resolved-candidates.md` 承接 backlog 的已上收 / 已闭合 / 已完成短期候选与跟踪项；每次清理追加一个按日期分组的小节，旧条目不再回写 backlog。
- 主文档只保留摘要、索引与最近窗口，不再复制完整历史正文。

## 6. 本轮结论与下一步

- 本轮（2026-12-10）完成第九十五阶段归档收口：`roadmap.md` 迁出第九十五阶段正文至 `roadmap-phases-95.md`（主窗口保留摘要表 + 归档结论，行数见 §2）；`todo-archive.md` 收录第九十五阶段 v1 归档块（25 个近线块，行数见 §2）；`todo.md` 置为无进行中阶段（占位行，`36` 行）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-10`；`backlog.md` 回填 #1（95.3 延后、81.26%）、#5（40 组）、#6/#9（95.2）、#10（95.1）、#11（95.4 闭环，63 档留待设计）；候选草案迁入 `archive/phase-95-candidates.md`；回归窗口把最旧 2026-12-02 第八十九阶段窗口迁入 `reports/regression/archive/2026-12-02-phase89-close.md` 并写入阶段收口记录（8 条）；CI Test run `48374350500` 全绿。
- 本轮（2026-12-09）完成第九十四阶段归档收口：`roadmap.md` 迁出第九十四阶段正文至 `roadmap-phases-94.md`（主窗口保留摘要表 + 归档结论，`579` 行）；`todo-archive.md` 收录第九十四阶段 v1 归档块（`473` 行，24 个近线块）；`todo.md` 置为无进行中阶段（占位行，`36` 行）；回归窗口把最旧 2026-11-29 第八十八阶段窗口迁入 `reports/regression/archive/2026-11-29-phase88-close.md` 并写入阶段收口记录（8 条）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-09`；`backlog.md` 回填 #1 基线（branches 81.03%）、#8 / #10 的 94 切片闭环；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth,i18n}` 全绿。

- 本轮（2026-12-07）完成第九十四阶段立项：用户选择「甲：A+B+C」并追加首屏性能 / Lighthouse 优化，4 大条目 / 9 小条目写入 `roadmap.md` 与 `todo.md`（94.1 首屏性能 → 94.2 `no-unsafe-return` → 94.3 `explicit-module-boundary-types` 剩余目录 → 94.4 覆盖率）；`backlog.md` 回填 #1 / #8 / #10 的上收阶段与目标；四语 roadmap 摘要同步为进行中并保持 `last_sync: 2026-12-07`；候选评估见 `archive/phase-94-candidates.md`。

- 本轮（2026-12-07）完成第九十三阶段归档收口：`roadmap.md` 迁出第九十三阶段正文至 `roadmap-phases-93.md`（主窗口保留摘要表 + 归档结论，`567` 行）；`todo-archive.md` 收录第九十三阶段 v1 归档块（`461` 行，23 个近线块）；`todo.md` 置为无进行中阶段（占位行，`36` 行）；回归窗口把最旧 2026-11-27 第八十七阶段窗口迁入 `reports/regression/archive/2026-11-27-phase87-close.md` 并写入阶段收口记录（8 条）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-07`；`backlog.md` 回填 #1 / #10 / #11 的 93.x 完成结果；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿。

- 本轮（2026-12-05）完成第九十三阶段立项：用户选择「甲：A+C+B+D」，4 大条目 / 10 小条目写入 `roadmap.md` 与 `todo.md`（93.1 caomei-ui 1.6.0 与依赖窗口 → 93.3 UI suggest → 93.2 规则债 → 93.4 覆盖率）；`backlog.md` 将 caomei-ui 短期候选 #5 迁入 `archive/backlog-resolved-candidates.md`，并回填 #1 / #10 / #11 的上收阶段；四语 roadmap 摘要同步为进行中并抬 `last_sync: 2026-12-05`；候选评估与组合见 `archive/phase-93-candidates.md`。

- 本轮（2026-12-05）完成第九十二阶段归档收口：`roadmap.md` 迁出第九十二阶段正文至 `roadmap-phases-92.md`（主窗口保留摘要表 + 归档结论）；`todo-archive.md` 收录第九十二阶段 v1 归档块（22 个近线归档块）；`todo.md` 置为无进行中阶段；回归窗口把最旧 2026-11-27 第八十六阶段窗口迁入 `reports/regression/archive/2026-11-27-phase86-close.md` 并写入阶段收口记录（8 条）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-05`；`backlog.md` 回填 #1 / #5 / #8 / #10 的 92.x 完成结果；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿。

- 本轮（2026-12-02）完成第八十九阶段归档收口：`roadmap.md` 迁出第八十九阶段正文至 `roadmap-phases-89.md`（主窗口保留摘要表 + 最近阶段归档结论，`500` 行）；`todo-archive.md` 收录第八十九阶段 v1 归档块（`483` 行，20 个近线块）；`todo.md` 置为无进行中阶段（占位行，`36` 行）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-02`；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿。
- 本轮（2026-12-03）完成第九十阶段归档收口：`roadmap.md` 迁出第九十阶段正文至 `roadmap-phases-90.md`（主窗口保留摘要表 + 归档结论）；`todo-archive.md` 收录第九十阶段 v1 归档块（495 行，21 个近线块）；`todo.md` 置为无进行中阶段（占位行，36 行）；回归窗口把最旧 2026-11-25 第八十四阶段窗口迁入 `reports/regression/archive/2026-11-25-phase84-close.md` 并写入阶段收口记录（8 条）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-03`；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿。
- 本轮（2026-12-02）完成第九十阶段立项：用户准入「全部纳入·三期推进」，5 大条目 / 10 小条目写入 `roadmap.md` 与 `todo.md`（期 1 门禁噪声 + 依赖窗口 → 期 2 覆盖率跨 90% + 规则债 → 期 3 富文本替换）；`backlog.md` 回填 #1 / #9 / #10 / #12 的上收阶段与目标；四语 roadmap 摘要镜像同步为进行中；候选评分与立项复算见 `archive/phase-90-candidates.md`。
- 本轮（2026-12-04）完成第九十二阶段立项：用户选择「甲：A+B+C+D」，4 大条目 / 9 小条目写入 `roadmap.md` 与 `todo.md`（92.1 文章详情 hydration → 92.2 `explicit-module-boundary-types` 首批 → 92.3 branches ≥80.6% → 92.4 i18n 第二轮）；`backlog.md` 回填 #1 / #5 / #8 / #10 的上收阶段与目标；四语 roadmap 摘要同步为进行中；候选评分与组合见 `archive/phase-92-candidates.md`。
- 本轮（2026-12-04）完成第九十一阶段归档收口：`roadmap.md` 迁出第九十一阶段正文至 `roadmap-phases-91.md`（主窗口保留摘要表 + 归档结论，534 行）；`todo-archive.md` 收录第九十一阶段 v1 归档块并把第七十阶段迁入 `todo-archive-phases-70.md`（437 行，21 个近线块）；`todo.md` 置为无进行中阶段（占位行，36 行）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-12-04`；回归窗口把最旧 2026-11-26 workflow pre-check 迁入 `reports/regression/archive/2026-11-26-workflow-precheck.md` 并写入阶段收口记录（8 条）；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 全绿。
- 本轮（2026-12-03）完成第九十一阶段立项：用户准入「甲：A+B+C+D」，4 大条目 / 9 小条目写入 `roadmap.md` 与 `todo.md`（91.1 依赖窗口收口，含 #1136 的 glob overrides 抬版 → 91.2 `restrict-template-expressions` 规则债 → 91.3 分支覆盖 80% → 91.4 i18n 重复组收敛）；`backlog.md` 回填 #1 / #5 / #10 的上收阶段与目标，并更新 #10 的 nuxt 4.7 待跟踪；四语 roadmap 摘要镜像同步为进行中并抬 `last_sync: 2026-12-03`；候选评分与组合见 `archive/phase-91-candidates.md`。


> **维护约定**: 本文件中的行数声明必须与 `pnpm docs:check:line-count` 输出逐字对账后再写入；任何涉及 `docs/plan/` 文件的增删改后，先复跑脚本再更新本文件，防止声明漂移。

- 本轮（2026-11-05）完成第七十阶段归档收口：`roadmap.md` 迁出第七十阶段正文至 `roadmap-phases-70.md`（主窗口仅保留阶段摘要表 + 最近阶段归档结论）；`todo-archive.md` 收录第七十阶段归档块，并把第六十四阶段整体迁入 `todo-archive-phases-64.md`，主窗口保留第六十五至第七十阶段共 6 个近线窗口；`todo.md` 已清空已完成阶段正文（2026-11-05 快照：当时无进行中阶段；2026-11-06 已立项第七十一阶段）；`backlog.md` 同步 #10 的 B3 完成状态、剩余迁移面（482 处 / 40 类、图标 411 处、token 1,442 处）与 #1 的覆盖率基线（80.66%）。
- 本轮（2026-11-08）完成第七十一阶段归档收口：`roadmap.md` 迁出第七十一阶段正文至 `roadmap-phases-71.md`（主窗口仅保留阶段摘要表 + 最近阶段归档结论）；`todo-archive.md` 收录第七十一阶段归档块，主窗口保留第六十五至第七十一阶段共 7 个近线窗口；`todo.md` 已清空已完成阶段正文（2026-11-08 快照：无进行中阶段，第七十二阶段待准入）；`backlog.md` 同步 #10 的 B4 完成状态、剩余面（46 处 / 14 类、图标 0、token 1,420）与 #1 的覆盖率基线（79.23%）。
- 本轮（2026-11-09）完成第七十二阶段归档收口：`roadmap.md` 迁出第七十二阶段正文至 `roadmap-phases-72.md`（主窗口仅保留阶段摘要表 + 最近阶段归档结论）；`todo-archive.md` 收录第七十二阶段归档块，主窗口保留第六十五至第七十二阶段共 8 个近线窗口；`todo.md` 已清空已完成阶段正文（2026-11-09 快照：无进行中阶段）；`backlog.md` 同步 #10 迁移收口、#1 覆盖率第十三批基线（81.83%）与 #11 三处层序偏差待跟踪。
- `docs/reports/regression/current.md` 本轮滚动归档：第七十阶段 6 个窗口（条目 5 覆盖率 / 1a / 1b-1c / 2c / 3 / 4）整体迁入 `reports/regression/archive/2026-11-05-phase70-close.md`；活动窗口保留阶段收口门禁窗口与第六十九阶段条目 2 / 3 两个窗口（`105` 行，健康窗口）。条目 2a / 2b 窗口已在阶段内分别归档。
- `roadmap.md` 当前保留第一至第五十三阶段的索引 / 摘要、第五十四至第六十七阶段摘要表、第六十八至第九十五阶段摘要与归档结论；行数与阈值状态见 §2「当前基线」（由 `docs:check:line-count` 与 `docs:check:archive-index` 机检）；第八十六至第九十五阶段正文已分别迁入 `roadmap-phases-86.md` / `roadmap-phases-87.md` / `roadmap-phases-88.md` / `roadmap-phases-89.md` / `roadmap-phases-90.md` / `roadmap-phases-91.md`、`roadmap-phases-92.md`、`roadmap-phases-93.md`、`roadmap-phases-94.md` 与 `roadmap-phases-95.md`。
- `todo-archive.md` 当前保留近线阶段的归档块，块数与行数见 §2「当前基线」；第六十五至第六十八阶段、第六十九阶段与第七十阶段已分别迁入 `todo-archive-phases-65-68.md`、`todo-archive-phases-69.md`、`todo-archive-phases-70.md`。
- 本轮（2026-11-28）完成第八十七阶段归档收口：`roadmap.md` 迁出第八十七阶段正文至 `roadmap-phases-87.md`（主窗口保留摘要表 + 最近阶段归档结论，`466` 行）；`todo-archive.md` 收录第八十七阶段 v1 归档块（6 项齐全，`459` 行）；`todo.md` 置为无进行中阶段（占位行）；`backlog.md` 的 #6 / #8 已回写第八十七阶段上收状态与 #6 两条待跟踪项处置；四语 roadmap 摘要镜像与三语 planning 摘要同步至 `last_sync: 2026-11-28`；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 全绿。
- 本轮（2026-11-29）完成第八十八阶段归档收口：`roadmap.md` 迁出第八十八阶段正文至 `roadmap-phases-88.md`（主窗口保留摘要表 + 最近阶段归档结论，`483` 行）；`todo-archive.md` 收录第八十八阶段 v1 归档块（`471` 行，19 个近线块）；`todo.md` 置为无进行中阶段（占位行，34 行）；四语 roadmap 摘要镜像改为归档态并抬 `last_sync: 2026-11-29`；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 全绿。
- 后续：第八十一阶段已于 2026-11-21 审计归档；第八十二阶段已于 2026-11-23 审计归档；第八十三阶段已于 2026-11-24 审计归档（4 条滚动治理全部闭环）；第八十四阶段已于 2026-11-24 立项（6 条），再下一阶段候选来源见 [backlog](../backlog.md)，按 §4.5 Step 7 在准入时重新评估。

- 本轮（2026-11-14）完成第七十五阶段归档收口：`roadmap.md` 迁出第七十五阶段正文至 `roadmap-phases-75.md`（主窗口 `261` 行）；`todo-archive.md` 收录第七十五阶段归档块并把第六十九阶段迁入 `todo-archive-phases-69.md`，主窗口保留第七十至第七十五阶段共 6 个近线窗口（`234` 行）；`todo.md` 已清空当前阶段（无进行中阶段）；回归窗口保留 4 条（含说明节，3 个活动窗口，`51` 行）。

- 本轮（2026-11-15）完成第七十六阶段归档与第七十七阶段立项：`roadmap.md` 迁出第七十六阶段正文至 `roadmap-phases-76.md`，并把第七十七阶段 6 条规划正文写入主窗口（`317` 行）；`todo-archive.md` 收录第七十六阶段归档块，主窗口保留第七十至第七十六阶段共 7 个近线窗口（`258` 行）；`backlog.md` 同步 #1 第十八批上收、#6 归档链接治理上收、#9 零引用组件扫描、#11 字号归一第一批、#17 devcontainer 上收与认证会话待跟踪项上收，并修正 #5 / #8 / #10 的过期「进行中 / 筹备中」状态、按 2026-11-15 inventory 复算 #10 候选命中（`263` 行）；回归窗口 `74` 行 / 5 条；本文件 §2 / §5 的行数与分片清单同步更新。


- 本轮（2026-11-16）完成第七十七阶段归档收口：`roadmap.md` 迁出第七十七阶段正文至 `roadmap-phases-77.md`（主窗口 `297` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第七十七阶段归档块，主窗口保留第七十至第七十七阶段共 8 个近线窗口（`292` 行）；`todo.md` 已清空当前阶段（无进行中阶段）；归档链接治理把 `archive` 纳入 `docs:check:links`（扫描面 `354` 个 md，0 失效）；回归窗口 `87` 行 / 7 条（含 2026-11-16 阶段收口回填）；本文件 §2 / §5 的行数与分片清单同步更新。

- 本轮（2026-11-18）完成第七十八阶段归档收口：`roadmap.md` 迁出第七十八阶段正文至 `roadmap-phases-78.md`（主窗口 `318` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第七十八阶段归档块，主窗口保留第七十至第七十八阶段共 9 个近线窗口（`319` 行）；`todo.md` 已清空当前阶段（无进行中阶段）；`backlog.md` 同步 #1 覆盖率第十九批（85.99%）、#6 治理索引、#9 周回归接线、#10 规则债第三批与 picomatch 台账、#11 字号第二批与 `AppAvatar`（`268` 行，`wc -l` 口径 267）；回归窗口把 2026-11-15 的 5 个窗口滚动归档到 `reports/regression/archive/2026-11-15-to-2026-11-17-phase76-78.md`；本文件 §2 / §5 / §7 的行数与分片清单同步更新。

- 本轮（2026-11-18）完成 backlog 候选池清理（文档-only，不涉及阶段规划）：12 条已上收 / 已闭合短期候选与 9 条已完成跟踪项整条迁入 [backlog-resolved-candidates.md](./backlog-resolved-candidates.md)，并复核 9 项过时跟踪项（`ai:check`、DatePicker `id`、parity 参考态张数、`continue-on-error`、`p-fluid`、回归窗口双口径、en-US 同步债务、治理索引缺口、归档链接盲区）；`backlog.md` `268` → `240` 行，待上收候选重排为 7 条并补旧编号对照；同步刷新 #2 / #8 基线、补齐 #10 的回归覆盖矩阵行、清理 #5 / #11 的「已上收」残留叙述。

- 本轮（2026-11-21）立项第八十一阶段「质量底线与债务收口」：用户于候选页确认方案 A（5 条，ROI 均值 `2.42`）；`roadmap.md` 写入 5 条完整规划（`424` 行，`docs:check:line-count` 口径），`todo.md` 同步 5 个大条目 / 17 个小条目与 6 列进度表（`141` 行，`wc -l` 口径）；`backlog.md` 回填 #1 / #6 / #10 / #11 的「最近一次上收阶段」（`228` 行，`wc -l` 口径）；四语种 roadmap 摘要同步「第八十一阶段已立项」并刷新 `last_sync`。

- 本轮（2026-11-23）完成第八十二阶段归档收口：`roadmap.md` 迁出第八十二阶段正文至 `roadmap-phases-82.md`（主窗口 `389` 行，仅保留概览表与归档结论）；`todo-archive.md` 收录第二个 v1 归档块（6 项 + 标记），主窗口保留第七十至第八十二阶段共 13 个近线归档块（`399` 行）；`todo.md` 已清空当前阶段（`38` 行，进度表为占位行）；`backlog.md` 同步 #1 覆盖率 87.27%、#2 重复率 0.32%、#10 规则债第五批与 `migration-*` 待跟踪、#11 等值待替换 28（`231` 行）；四语种 roadmap 摘要改为「已审计归档」；新增 `roadmap-phases-82.md` 并登记 §5 / §7 与 `roadmap.md` 索引；阶段收口回归首跑被 `pages/submit` 并发 flake 阻断，逐项复验后 Pass（statements 87.27%），证据见 `artifacts/review-gate/2026-11-23-phase82-close.md`。

## 7. 相关入口

- 当前路线图: [../roadmap.md](../roadmap.md)
- 当前待办归档: [../todo-archive.md](../todo-archive.md)
- 规划文档模型 v1: [../../standards/planning-docs.md](../../standards/planning-docs.md)
- 路线图分片: [roadmap-phases-01-10.md](./roadmap-phases-01-10.md)、[roadmap-phases-11-21.md](./roadmap-phases-11-21.md)、[roadmap-phases-22-24.md](./roadmap-phases-22-24.md)、[roadmap-phases-25-31.md](./roadmap-phases-25-31.md)、[roadmap-phases-32-41.md](./roadmap-phases-32-41.md)、[roadmap-phases-42-53.md](./roadmap-phases-42-53.md)、[roadmap-phases-54-67.md](./roadmap-phases-54-67.md)、[roadmap-phases-68.md](./roadmap-phases-68.md)、[roadmap-phases-69.md](./roadmap-phases-69.md)、[roadmap-phases-70.md](./roadmap-phases-70.md)、[roadmap-phases-71.md](./roadmap-phases-71.md)、[roadmap-phases-72.md](./roadmap-phases-72.md)、[roadmap-phases-73.md](./roadmap-phases-73.md)、[roadmap-phases-74.md](./roadmap-phases-74.md)、[roadmap-phases-75.md](./roadmap-phases-75.md)、[roadmap-phases-76.md](./roadmap-phases-76.md)、[roadmap-phases-77.md](./roadmap-phases-77.md)、[roadmap-phases-78.md](./roadmap-phases-78.md)、[roadmap-phases-79.md](./roadmap-phases-79.md)、[roadmap-phases-80.md](./roadmap-phases-80.md)、[roadmap-phases-81.md](./roadmap-phases-81.md)、[roadmap-phases-82.md](./roadmap-phases-82.md)、[roadmap-phases-83.md](./roadmap-phases-83.md)、[roadmap-phases-84.md](./roadmap-phases-84.md)、[roadmap-phases-85.md](./roadmap-phases-85.md)、[roadmap-phases-86.md](./roadmap-phases-86.md)、[roadmap-phases-87.md](./roadmap-phases-87.md)、[roadmap-phases-88.md](./roadmap-phases-88.md)、[roadmap-phases-89.md](./roadmap-phases-89.md)、[roadmap-phases-90.md](./roadmap-phases-90.md)、[roadmap-phases-91.md](./roadmap-phases-91.md)、[roadmap-phases-92.md](./roadmap-phases-92.md)、[roadmap-phases-93.md](./roadmap-phases-93.md)、[roadmap-phases-94.md](./roadmap-phases-94.md)、[roadmap-phases-95.md](./roadmap-phases-95.md)。
- 待办归档分片: [todo-archive-phases-01-10.md](./todo-archive-phases-01-10.md)、[todo-archive-phases-11-21.md](./todo-archive-phases-11-21.md)、[todo-archive-phases-22-24.md](./todo-archive-phases-22-24.md)、[todo-archive-phases-25-31.md](./todo-archive-phases-25-31.md)、[todo-archive-phases-32-41.md](./todo-archive-phases-32-41.md)、[todo-archive-phases-42-45.md](./todo-archive-phases-42-45.md)、[todo-archive-phases-46-49.md](./todo-archive-phases-46-49.md)、[todo-archive-phases-50-51.md](./todo-archive-phases-50-51.md)、[todo-archive-phases-52-57.md](./todo-archive-phases-52-57.md)、[todo-archive-phases-58-60.md](./todo-archive-phases-58-60.md)、[todo-archive-phases-61-63.md](./todo-archive-phases-61-63.md)、[todo-archive-phases-64.md](./todo-archive-phases-64.md)、[todo-archive-phases-65-68.md](./todo-archive-phases-65-68.md)、[todo-archive-phases-69.md](./todo-archive-phases-69.md)、[todo-archive-phases-70.md](./todo-archive-phases-70.md)
- 短期候选解决归档: [backlog-resolved-candidates.md](./backlog-resolved-candidates.md)
- 回归记录入口: [../../reports/regression/index.md](../../reports/regression/index.md)

- 本轮（2026-11-18）完成第七十九阶段归档收口：`roadmap.md` 迁出第七十九阶段正文至 `roadmap-phases-79.md`（主窗口 `334` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第七十九阶段归档块，主窗口保留第七十至第七十九阶段共 10 个近线窗口（`344` 行）；`todo.md` 已清空当前阶段（无进行中阶段，`33` 行）；`backlog.md` 同步 `networkidle` 明确保留与 `@vite-pwa/nuxt` 2.0.1 保留结论（`239` 行）；回归窗口 `51` 行 / 3 条（含 2026-11-18 阶段收口回填）；新增 `roadmap-phases-79.md` 并登记本索引 §7。

- 本轮（2026-11-19）立项第八十阶段「功能与体验收口」：用户于候选页确认方案 A（6 条，ROI 均值 `2.00`）；`roadmap.md` 写入 6 条完整规划（`364` 行），`todo.md` 同步执行面（`79` 行）；`backlog.md` 将 CLI 断点续传与首页缓存解耦迁入短期候选解决归档，并回填 #1 / #9 / #10 / #11 的「最近一次上收阶段」（`228` 行）；四语种 roadmap 摘要同步「第八十阶段已立项」并刷新 `last_sync`。

- 本轮（2026-11-19）完成第八十阶段归档收口：`roadmap.md` 迁出第八十阶段正文至 `roadmap-phases-80.md`（主窗口 `350` 行，仅保留摘要表与近线归档结论）；`todo-archive.md` 收录第八十阶段归档块，主窗口保留第七十至第八十阶段共 11 个近线归档块（`366` 行）；`todo.md` 已清空当前阶段（`34` 行，无进行中阶段）；`backlog.md` 回填第八十阶段 6 条上收条目的完成结果（`228` 行），`archive/backlog-resolved-candidates.md` 同步；四语种 roadmap 摘要把「已立项」改为「已审计归档」；回归窗口把 2026-11-16 / 2026-11-17 两个窗口滚动归档到 `reports/regression/archive/2026-11-16-to-2026-11-17-phase78-79.md`，活动窗口保留 2026-11-18 / 2026-11-19 两个窗口（`46` 行）；阶段收口 `regression:phase-close` 本机第 3 次运行 **Pass**（statements 86.33%，33,935 / 39,306）。

- 本轮（2026-11-20）采纳规划文档模型 v1（issue #1071）：`todo.md` 增加 6 列进度表（空阶段占位行）；`todo-archive.md` 索引改为 4 列表格，倒序覆盖 14 个 todo 分片；新增 [规划文档模型 v1](../../standards/planning-docs.md) 与 `pnpm docs:check:planning-docs`；主窗口阈值维持 500，分片命名无需改名；`backlog.md` 候选字段规范化延后至长期主线 #6。变更说明见 [落地说明](../../design/governance/2026-11-20-planning-document-model-v1.md)。

- 本轮（2026-11-21）完成第八十一阶段归档收口：`roadmap.md` 迁出第八十一阶段正文至 `roadmap-phases-81.md`（主窗口 `372` 行，仅保留概览表与归档结论）；`todo-archive.md` 收录首个 v1 归档块（6 项 + 标记），主窗口保留第七十至第八十一阶段共 12 个近线归档块（`387` 行）；`todo.md` 已清空当前阶段（`36` 行，进度表为占位行）；`backlog.md` 回填 #1 / #6 / #10 / #11 的第八十一阶段完成结果（`230` 行）；四语种 roadmap 摘要改为「已审计归档」；新增 `roadmap-phases-81.md` 并登记 §5 / §7 与 `roadmap.md` 索引。

- 本轮（2026-11-23）立项第八十三阶段「规则面收口与文档/覆盖率滚动治理」：用户于候选页确认方案 A（4 条滚动治理）；`roadmap.md` 写入 4 条完整规划（`452` 行，`docs:check:line-count` 口径），`todo.md` 同步 4 个大条目 / 12 个小条目与 6 列进度表（`113` 行，`wc -l` 口径）；`backlog.md` 回填 #1 / #6 / #10 / #11 的「最近一次上收阶段」（`233` 行，`docs:check:line-count` 口径）；四语种 roadmap 摘要同步「第八十三阶段已立项」。

- 本轮（2026-11-24）完成第八十三阶段归档收口：`roadmap.md` 迁出第八十三阶段正文至 `roadmap-phases-83.md`（主窗口 `406` 行）；`todo-archive.md` 收录第八十三阶段归档块（`411` 行，14 个近线归档块）；`todo.md` 已清空当前阶段（`38` 行）；`backlog.md` 回填 #1 / #6 / #10 / #11 结果并登记 #9 inventory 盲区（`234` 行）；回归窗口 `91` 行 / **6 个活动窗口、7 条记录**（`entryCount` 口径含说明节，含 2026-11-24 补跑归因）；本文件 §2 / §5 的行数与分片清单同步更新。

- 本轮（2026-11-24）立项第八十四阶段「治理收尾与规则面/运行时缺陷收敛」：用户在候选页确认「A+B+C 全量纳入」（6 条，ROI 均值 `1.75`，其中静态规则与 i18n ALS 为 1.0–1.5 确认档并带 kill-switch）；`roadmap.md` 写入 6 条完整规划（`491` 行），`todo.md` 同步 6 大条目 / 19 小条目与 6 列进度表（`156` 行），`backlog.md` 回填 #1 / #2 / #6 / #9 / #10 / #11 并标注 #5 已由条目 6 承接（`234` 行），四语 roadmap 摘要同步「第八十四阶段已立项」。

- 本轮（2026-11-25）完成第八十四阶段归档收口：`roadmap.md` 迁出第八十四阶段正文至 `roadmap-phases-84.md`（主窗口 `422` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第八十四阶段 v1 归档块（`423` 行）；`todo.md` 已清空当前阶段（`39` 行，进度表为占位行）；`backlog.md` 回填 #1（覆盖率 87.92%）/ #2（0.31%）/ #9（inventory 盲区已解决）/ #10（规则清零与 glob 收窄）/ #11（字号口径清零）并把 i18n ALS 真正修复留在 #5；四语 roadmap 摘要改为「已审计归档」并刷新 `last_sync`。

- 本轮（2026-11-27）完成第八十六阶段归档收口：`roadmap.md` 迁出第八十六阶段正文至 `roadmap-phases-86.md`（主窗口 `449` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第八十六阶段 v1 归档块（`447` 行）；`todo.md` 已清空当前阶段（`36` 行，进度表为占位行）；`backlog.md` 回填覆盖率 / 字号 token / CWV / MDI 子集与 merge queue 观察；回归窗口新增 2026-11-27 阶段收口窗口；四语 roadmap 摘要改为「已审计归档」并刷新 `last_sync`。
- 本轮（2026-11-26）完成第八十五阶段归档收口：`roadmap.md` 迁出第八十五阶段正文至 `roadmap-phases-85.md`（主窗口 `432` 行，仅保留摘要表与归档结论）；`todo-archive.md` 收录第八十五阶段 v1 归档块（`435` 行，16 个近线归档块）；`todo.md` 已清空当前阶段（`35` 行，进度表为占位空表）；`backlog.md` 新增待上收候选 #6「列表骨架屏视觉基线」（`241` 行）；回归窗口新增 2026-11-26 阶段收口窗口；四语 roadmap 摘要改为「已审计归档」并刷新 `last_sync`。

- 本轮（2026-11-25）立项第八十五阶段「移动端访问体验优化（公开页）」：用户给出主题「继续优化移动端访问体验（不含 admin 页面）」；`roadmap.md` 写入 5 条完整规划（移动视觉门禁 / 阅读页 / 壳层触控 / 表单输入 / 列表密度，ROI 均值 1.44），`todo.md` 同步 5 大条目 / 14 小条目与 6 列进度表（85.3–85.5 确认档待用户确认，未确认前实际排期 2 大 / 6 小）；四语 roadmap 摘要同步「第八十五阶段已立项」。
