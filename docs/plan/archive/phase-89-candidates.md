# 第八十九阶段候选草案（已采纳，保留为决策记录）

> **状态**: 2026-12-01 用户准入「全纳入·三期推进」，正式规划已落盘到 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)；本文保留候选评估过程、评分与风险作为决策记录，不再作为未立项草案维护。立项后的基线复算与口径修正见文档末尾「立项复算」一节。

- 起草日期: 2026-11-29
- 前置事实（起草当日复算）: 同源 statements **88.80%**（35,640 / 40,132）；duplicate **37 clones / 545 行 / 0.31%**；`no-unsafe-member-access` 生产面 0 命中（234 清零，断言入口 `governance:check:unsafe-member-access`）；`coreEntryJs` 294.43 / 310KB、`maxAsync` 93.18 / 100KB、`maxShared` 183.80 / 192KB、`keyCss` 10.91 / 16KB；回归窗口 **9 条 / 113 行（超 `maxEntries=8`，开工前须先归档）**。

## 候选 A：覆盖率 90% 冲刺 + `no-unsafe-assignment` 首批（质量线）

- **范围**: ① 覆盖率第二十八 / 二十九批，从候选池选 4-6 个模块补齐（目标同源 ≥**89.5%**，距 90% 还差 482 条时按两阶段推进）；② `no-unsafe-assignment`（230 命中）按目录分桶清零首批（单批 ≤120），沿用 `governance:check:unsafe-member-access` 的断言模式新增对应脚本。
- **验收**: 同源 statements ≥89.5% 且全量 `test:coverage` EXIT 0；`no-unsafe-assignment` 首批命中 0 + 新断言脚本接入 weekly 必过步；lint/typecheck/test/docs 全绿。
- **不做**: 不写低价值铺量断言；不为清零加 `ts-ignore`/`any`；不把 `.vue` 与 `packages/*` 纳入 typed 断言面（口径未定）。
- **容量**: 2 大条目 / 4-5 小条目 / 约 6-8 commits。
- **风险**: 覆盖率每 0.1pp 约需 40 条，边际成本上升；`no-unsafe-assignment` 改动面比 member-access 更分散。
- **评分**: Value 4 / Alignment 5 / Difficulty 3 / Risk 2 → **Score 1.80**；双轴 5 / 3 → 排期（建议首排）。

## 候选 B：门禁复发通道收口 + 文档自述校验（治理线）

- **范围**: ① 把 `docs:check:source-of-truth`（建议连同 `line-count` / `planning-docs`）接入 `test.yml` PR 面或 `release:check` required 列表，并做负向验证（改一行 roadmap → 应红 → 还原）；② 把 `docs/plan/archive/index.md` 的自述数字（行数 / 记录数 / 阶段状态）纳入机检，消除「文档自述无人校验」；③ 回归窗口 `NON_RECORD_HEADINGS` 是否纳入「说明」节（口径统一决策）+ 单测。
- **验收**: 负向验证有留痕（红 → 还原 → 绿）；`docs:check:*` 新增校验有失败路径单测；weekly / PR CI 分工在文档写明。
- **不做**: 不放宽任何阈值；不为了变绿改镜像 `last_sync` 而不改内容。
- **容量**: 1-2 大条目 / 3-4 小条目 / 约 4-5 commits。
- **风险**: 接入 PR 面会增加 PR 检查时长（source-of-truth 需完整 git 历史，浅克隆需 `fetch-depth: 0`）。
- **评分**: Value 4 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 2.00**；双轴 4 / 4 → 首排。

## 候选 C：CWV 首页门禁修复 + 包体二次收紧（性能线）

- **范围**: ① 在 CI（有外网）重采桌面 / 移动 CWV 基线，使 `home` 回落到正常水位；或对 `home` 显式登记环境豁免并把 `performance` 分类分数纳入 `evaluateCwvGate`（阈值校准后）；② 评估把 `coreEntryJs` 由 310KB 收紧到 300KB、`keyCss` 由 16KB 收紧到 14KB 的可行性（以 CI 实测为准，不机械回落）。
- **验收**: 首页 CWV 在门禁下有真实约束（重采基线或分数闸门二选一）；预算收紧有实测依据且 `test:perf:budget:strict` 通过；规范三处联动同步。
- **不做**: 不做入口 hydration 重构（需独立预研）；不为分数做无归因改动。
- **容量**: 1-2 大条目 / 3 小条目 / 约 4 commits。
- **风险**: 需 CI 运行窗口与外网；阈值校准若过紧会让后续 PR 误红。
- **评分**: Value 4 / Alignment 4 / Difficulty 3 / Risk 3 → **Score 1.33**（确认档）；双轴 3 / 2 → 延后。

## 候选 D：结构复用收敛 + 脚本治理（长期债线）

- **范围**: ① duplicate 从 0.31% 收敛到 ≤0.28%（下一批候选已在 `2026-11-28-duplicate-code-review.md` 点名：`tts-openai` ↔ `tts-siliconflow` 21 行、阈值编辑器 15 行）；② 复审遗留 suggest 清理（RG-S01/S02/S03/S08/S09：恒真断言、字节累计未锁、`cwv-baseline` SIGKILL 死分支与 waitForReady 未入 try、raw 别名漂移、测试残留 `.tmp-*`）。
- **验收**: duplicate ≤0.28% 且无新增 clone，或给出逐条不合并依据；suggest 项全部关闭或有登记理由；strict 门禁通过。
- **不做**: 不合并跨包同形不同源；不重启认证页骨架（用户已决定暂停）。
- **容量**: 2 大条目 / 4 小条目 / 约 5 commits。
- **风险**: 0.31% → 0.28% 需削约 55 行，clone 结构变化会冲击基线余量。
- **评分**: Value 3 / Alignment 3 / Difficulty 2 / Risk 2 → **Score 1.50**；双轴 4 / 4 → 首排。

## 组合建议（供审批）

| 组合 | 内容 | 说明 |
| :--- | :--- | :--- |
| 甲（推荐） | A + B | 质量线冲刺 + 把「门禁复发通道」这一已复发两次的缺口一次关死；两线互补（A 需要 B 的 PR 门禁兜底） |
| 乙 | B + C | 治理 + 性能；适合想先解决「门禁可信度 + 首页 CWV 假保护」两类结构性问题 |
| 丙 | A 单线 | 预算最紧时只做覆盖率与规则债，B/C/D 顺延 |

> 审批提示：候选 A/B 双向轴均为「首排」，但阶段准入仍是人工决定；无论选哪个组合，**开工前必须先归档回归窗口最旧记录**（起草时为 9 条 > `maxEntries=8`；立项复算后已归档 2026-11-23 窗口，现为 7 条）。

## 立项复算（2026-12-01）

用户选择「全纳入·三期推进」，四组候选全部纳入并按期次拆为 4 大条目 / 8 小条目，正文见 [项目计划](../roadmap.md) 的第八十九阶段章节。立项时对起草数据做了复算与口径修正：

| 项 | 起草值（2026-11-29） | 立项复算（2026-12-01） | 说明 |
|:---|:---|:---|:---|
| 同源 statements | 88.80% | 88.80%（沿用，未重跑全量 coverage） | 89.1.1 开工时按当期全量 coverage 重新取数 |
| duplicate | 37 clones / 545 行 / 0.31% | **38 clones / 560 行 / 0.32%** | 增量来自 2026-11-30 安全修复批次；89.4.1 目标相应按 ≤ 0.28% 从 0.32% 起算 |
| `no-unsafe-assignment` | 230（backlog 2026-11-21 快照） | **74**（typed 五目录）/ **210**（inventory 全生产面 2026-11-26） | 230 已过期；89.1.2 只承诺 typed 五目录 0 命中 |
| 回归窗口 | 9 条 / 113 行（超限） | **7 条 / 100 行（余 1 条）** | 原判超限是把固定 `说明` 节当成一条记录；89.0 修口径后再归档最旧窗口（2026-11-23，8 → 7） |
| `docs:check:source-of-truth` | 未单独统计 | **9 条硬阻塞 ❌ + 2 条软警告 ⚠️** | 9 条硬阻塞已在 89.0 补齐；2 条 ⚠️ 为 `must-sync` 60 天软上限（en-US `index.md` / `guide/quick-start.md`），不阻断 |

候选 B 的「回归窗口 `NON_RECORD_HEADINGS` 是否纳入说明节」一项已作为前置处置（89.0）完成，不再占用阶段容量；候选 B 剩余两项（`source-of-truth` 接必需门禁、归档索引自述机检）保留为 89.2.1 / 89.2.2。
