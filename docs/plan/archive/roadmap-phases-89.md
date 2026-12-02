# 第八十九阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第八十九阶段：质量、门禁与性能三线推进（2026-12-01 ~ 2026-12-02）

> 立项日期 **2026-12-01**；准入依据：用户 2026-12-01 选择「全纳入·三期推进」；候选评估与评分过程见 [第八十九阶段候选草案](../phase-89-candidates.md)。本阶段 4 大条目 / 8 小条目，按三期独立收口、独立 Review Gate；期 1 完成后再复核期 2 / 期 3 基线。执行明细见 [待办事项归档](../todo-archive.md)。

| 期次 | 大条目 | 核心交付 | 计划容量 |
|:---|:---|:---|:---|
| 期 1 | **89.1 覆盖率冲刺与 `no-unsafe-assignment` 首批** | 同源 statements ≥ 89.5%；typed 生产面 `no-unsafe-assignment` 清零并新增机检断言脚本 | 2 小条目 / 3-4 commits |
| 期 1 | **89.2 门禁复发通道收口** | `docs:check:source-of-truth` 接入 PR / release required + 负向验证留痕；`archive/index.md` 自述数字机检 | 2 小条目 / 3-4 commits |
| 期 2 | **89.3 CWV 首页门禁与包体二次收紧** | 首页 CWV 在门禁下有真实约束；`coreEntryJs` / `keyCss` 收紧以 CI 实测为准 | 2 小条目 / 3-4 commits |
| 期 3 | **89.4 结构复用收敛与脚本治理** | duplicate ≤ 0.28%；复审遗留 suggest 全部关闭或登记理由 | 2 小条目 / 4-5 commits |

### 89.0 前置处置（已随立项完成）

1. **回归窗口口径修复与滚动归档**：`assessRegressionLogWindow` 的 `NON_RECORD_HEADINGS` 补入固定 `说明` 节，使真实记录不再被判成「记录数 + 1」超限；新增单测锁定「说明节不计入活动记录」。此前该误判会让「窗口是否已满」取决于说明节是否存在，且此前的 `docs/plan/archive/index.md` 自述被写成 `entryCount = 9`（**已超限**），掩盖了真实条目数。修复后同批归档最旧窗口（2026-11-23 第八十二阶段收口前回归 → `docs/reports/regression/archive/2026-11-23-phase82-pre-close.md`），活动窗口由 8 条降为 **7 条 / 100 行（余 1 条）**。
2. **事实源镜像补齐**：立项前 `pnpm docs:check:source-of-truth` 有 **9 条硬阻塞（❌）+ 2 条软警告（⚠️ tier 超期）**。9 条硬阻塞全部处置——en-US / zh-TW / ko-KR / ja-JP 的 `guide/deploy.md`、`guide/variables.md` 补齐 2026-11-30 的安装令牌、`TRUST_PROXY`、出站安全与 Demo 生产开关内容（8 条），en-US `standards/security.md` 补齐 §1.1 实现约束（含发布审核一条；该镜像的 Dependabot 源 token 条目此前已存在，本批未重复追加）。2 条软警告（en-US `index.md`、en-US `guide/quick-start.md`）属 60 天软上限，仅观察不阻断。

### 89.1 覆盖率冲刺与 `no-unsafe-assignment` 首批（期 1）

- **89.1.1 覆盖率第二十八批**：从候选池选 4-6 个低覆盖模块补齐，同源 statements 由 **88.80%（35,640 / 40,132）** 提升到 **≥ 89.5%**（约需 +281 条）；距 90% 的剩余缺口按 89.1.x 后续批次推进，不在本批强行凑数。
    - 验收：同源 statements ≥ 89.5% 且全量 `pnpm test:coverage` EXIT 0；新增测试不写低价值铺量断言。
    - 不做：不为覆盖率放宽阈值；不为达标写恒真断言。
- **89.1.2 `no-unsafe-assignment` 首批清零**：规则在主配置维持 `[0]`，按目录分桶清零 typed 生产面（`server` / `composables` / `utils` / `middleware` / `plugins`），2026-12-01 复算 **74 命中**（`server/utils` 39 / `server/api` 23 / `server/services` 5 / `server/database` 4 / `composables` 2 / `utils/shared` 1）；同时新增 `governance:check:unsafe-assignment` 断言脚本并接入 weekly 必过步，沿用 member-access 的 ESLint API 临时提级模式。
    - 口径说明：`governance:inventory:eslint-rules` 的全生产面快照（2026-11-26）为 **210 命中 / 70 文件**，差异来自 `.vue`、`lib/`、`types/`、`pages/`、`components/` 等未纳入 typed 断言面的目录；本批只承诺 typed 五目录 0 命中，其余目录单独评估。
    - 验收：typed 五目录单规则复算 0 命中；断言脚本命中即 exit 1 且有失败路径单测；weekly 必过步生效。
    - 不做：不用 `ts-ignore` / `any` 逃逸；不把 `.vue` 与 `packages/*` 纳入 typed 断言面（口径未定）。

### 89.2 门禁复发通道收口（期 1）

- **89.2.1 `source-of-truth` 接入必过门禁**：把 `docs:check:source-of-truth`（建议连同 `line-count` / `planning-docs`）接入 `test.yml` PR 面或 `release:check` required 列表，并做负向验证（改一行 roadmap → 应红 → 还原 → 绿）；CI 需 `fetch-depth: 0` 以获取完整 git 历史。
    - 验收：负向验证有留痕（红 → 还原 → 绿）；PR CI 或 release required 明确生效；weekly / PR 分工在文档写明。
    - 不做：不放宽任何阈值；不为变绿只改镜像 `last_sync` 而不改内容。
- **89.2.2 归档索引自述数字机检**：把 `docs/plan/archive/index.md` 的自述数字纳入机检，消除「文档自述无人校验」；机检范围须包含 §2「当前基线」的 roadmap / todo-archive / backlog / todo / current 行数与近线归档块数，以及 §6 中残留的阶段级行数陈述（本轮只修了 §2，§6 的 `roadmap.md` 483 行 / `todo-archive.md` 411 行仍为 pre-existing 陈旧值）。本次立项已同步修正该文件中「回归窗口 entryCount = 9 已超限」的过期陈述。
    - 验收：机检对故意改错的数字判红，并有失败路径单测。
    - 不做：不把自述数字改成「见脚本输出」式空指针逃避校验。

### 89.3 CWV 首页门禁与包体二次收紧（期 2）

- **89.3.1 首页 CWV 真实约束**：在 CI（有外网）重采桌面 / 移动 CWV 基线，使 `home` 回落到正常水位；若无法重采，则对 `home` 显式登记环境豁免并把 Lighthouse `performance` 分类分数纳入 `evaluateCwvGate`。二选一，不接受「门禁存在但对首页近乎失效」的现状。
    - 验收：首页 CWV 在门禁下有真实约束（重采基线或分数闸门，含单测）；`test:perf:cwv:gate` / `:mobile` 在 CI 水位下 Pass。
    - 不做：不做入口 hydration 重构（需独立预研）；不为分数做无归因改动。
- **89.3.2 包体二次收紧评估**：评估 `coreEntryJs` 310 → **300KB**、`keyCss` 16 → **14KB** 的可行性，以 CI 实测为准（当前 294.43KB / 10.91KB；若按 300KB / 14KB 计，余量约 **1.8% / 22%**）。
    - 验收：收紧有实测依据且 `test:perf:budget:strict` 通过；`BUDGETS` / `bundle-baseline.json` / `performance.md §4.1` 三处联动同步。
    - 不做：不机械回落；阈值收紧导致后续 PR 误红时回退并登记原因。

### 89.4 结构复用收敛与脚本治理（期 3）

- **89.4.1 duplicate ≤ 0.28%**：2026-12-01 实测 **38 clones / 560 行 / 0.32%**（较草案 37 / 545 / 0.31% 因安全修复批次新增 1 clone / 15 行）；按 `2026-11-28-duplicate-code-review.md` 点名的候选切片收敛（`tts-openai` ↔ `tts-siliconflow` 21 行、阈值编辑器 15 行等），并为新出现的 clone 逐条判定。
    - 验收：duplicate ≤ 0.28% 且无新增 clone，或给出逐条不合并依据；`duplicate-code:check:strict` 通过。
    - 不做：不合并跨包同形不同源代码；不重启认证页骨架（用户已决定暂停）。
- **89.4.2 复审遗留 suggest 清理**：关闭第八十八阶段遗留 RG-S01（恒真断言）/ S02（字节累计未锁）/ S03（`cwv-baseline` SIGKILL 死分支与 `waitForReady` 未入 try）/ S08（raw 别名漂移）/ S09（测试残留 `.tmp-*`），每项要么修复要么在治理文档登记理由。
    - 验收：5 项全部关闭或有登记理由；改动项有对应测试或用例说明。

> **阶段风险与观察项**：① 覆盖率每 0.1pp 约需 40 条，边际成本上升，89.1.1 不承诺一次到 90%；② `source-of-truth` 接入 PR 面会增加 PR 检查时长（需完整 git 历史）；③ CWV 阈值校准过紧会让后续 PR 误红；④ duplicate 从 0.32% → 0.28% 需削约 **70 行**（按 `560 / 0.32% ≈ 17.5 万` 扫描行估算），clone 结构变化会冲击基线余量；⑤ 回归窗口在 89.0 口径修复并归档最旧窗口后为 **7 条 / 100 行（余 1 条）**，本期新增记录前无须再次归档，收口记录写入后回到 8 条上限。
