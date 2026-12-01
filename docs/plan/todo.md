# 墨梅博客 待办事项（Todo List）

本文档列出了当前阶段需要完成的具体任务。所有任务应围绕 [项目计划](./roadmap.md) 展开，并遵循 [项目规划规范](../standards/planning.md) 进行评估与执行。

**历史任务归档**: [待办事项归档](./todo-archive.md)

> **说明**: 长期规划与积压项已统一迁移至 [backlog.md](./backlog.md) 文档。
> 待办事项仅包含当前阶段的具体实施任务，新功能需求请直接在 [backlog.md](./backlog.md) 中添加。

## 状态说明

- [ ] 待办（Todo）
- [x] 已完成（Done）
- [-] 已取消（Cancelled）

> 进度表状态另按 [规划文档模型 v1](../standards/planning-docs.md) 的四值口径：`未开始` / `进行中` / `已闭环` / `已阻塞`。

---

## 当前进行中阶段

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 89.1 覆盖率冲刺与 `no-unsafe-assignment` 首批 | 2/2 | 已闭环 | 待提交 | Pass | 2 → 0 小条目 |
| 89.2 门禁复发通道收口 | 2/2 | 已闭环 | 待提交 | Pass | 2 → 0 小条目 |
| 89.3 CWV 首页门禁与包体二次收紧 | 2/2 | 进行中 | 待提交 | 待审计 | 2 → 0 小条目 |
| 89.4 结构复用收敛与脚本治理 | 2/2 | 进行中 | 待提交 | 待审计 | 2 → 0 小条目 |

### 第八十九阶段：质量、门禁与性能三线推进（进行中，2026-12-01 立项）

> 阶段规划、验收标准与风险见 [项目计划](./roadmap.md#第八十九阶段质量门禁与性能三线推进进行中)。范围由用户 2026-12-01 准入「全纳入·三期推进」，候选评分与立项复算见 [候选草案](./phase-89-candidates.md)。前置处置（89.0）已随立项提交：回归窗口 `说明` 节口径修复 + 最旧窗口（2026-11-23）归档（窗口 8 → 7 条）+ 9 条事实源硬阻塞镜像补齐。期次顺序：期 1（89.1 + 89.2）→ 期 2（89.3）→ 期 3（89.4），每期独立收口与独立 Review Gate。

- [x] **89.1 覆盖率冲刺与 `no-unsafe-assignment` 首批（P1）**
    - [x] **89.1.1 覆盖率第二十八批（P1）**
        - 目标: 从候选池选 4-6 个低覆盖模块补齐，同源 statements 由 **88.80%**（35,640 / 40,132）提升到 **≥ 89.5%**（约需 +281 条）。
        - 验收: 同源 statements ≥ 89.5% 且全量 `pnpm test:coverage` EXIT 0；断言优先覆盖失败 / 边界；不为达标写恒真断言。
        - 交付物: 测试文件、coverage 记录与同源复算说明。
        - 依赖: 第八十八阶段收口基线；干净全量跑口径（清缓存 + `--fsModuleCache=false`）。
    - [x] **89.1.2 `no-unsafe-assignment` 首批清零与断言脚本（P1）**
        - 目标: typed 生产面（`server` / `composables` / `utils` / `middleware` / `plugins`）**74 命中**分桶清零；新增 `governance:check:unsafe-assignment` 并接入 `regression:weekly` 必过步。
        - 验收: 单规则复算 0 命中；断言脚本命中即 exit 1 且有失败路径单测；规则在主配置维持 `[0]`；issue #262 回写。
        - 交付物: 代码修正、断言脚本、单测、inventory / debt 证据。
        - 依赖: `scripts/governance/check-unsafe-member-access.mjs` 的 ESLint API 临时提级模式。
- [x] **89.2 门禁复发通道收口（P1）**
    - [x] **89.2.1 `source-of-truth` 接必需门禁与负向验证（P1）**
        - 目标: 把 `docs:check:source-of-truth`（连同 `line-count` / `planning-docs`）接入 `test.yml` PR 面或 `release:check` required，并做负向验证留痕；CI 需 `fetch-depth: 0`。
        - 验收: 负向验证记录（改一行 roadmap → 红 → 还原 → 绿）；PR CI 或 release required 明确生效；weekly / PR 分工写入文档。
        - 交付物: workflow 改动、负向验证 evidence、文档说明。
        - 依赖: 现有 weekly 回归已覆盖三项检查。
    - [x] **89.2.2 归档索引自述数字机检（P1）**
        - 目标: 把 `docs/plan/archive/index.md` 的自述数字（行数 / 记录数 / 阶段状态）纳入机检；立项时已修正「回归窗口 entryCount = 9 已超限」的过期陈述。
        - 验收: 故意改错数字判红，并有失败路径单测；不把自述改成无校验的指针。
        - 交付物: 检查脚本 + 单测 + 索引条目。
        - 依赖: `scripts/docs/check-planning-docs.mjs` 的解析能力。
- [ ] **89.3 CWV 首页门禁与包体二次收紧（P2）**
    - [x] **89.3.1 首页 CWV 真实约束（P2）**
        - 目标: 在 CI（有外网）重采桌面 / 移动 CWV 基线使 `home` 回到正常水位；若不可行则登记 `home` 环境豁免并把 Lighthouse `performance` 分类分数纳入 `evaluateCwvGate`，二选一。
        - 验收: 首页 CWV 在门禁下有真实约束（含单测）；`test:perf:cwv:gate` / `:mobile` 在 CI 水位下 Pass。
        - 交付物: 基线文件或闸门代码、单测、治理文档。
        - 依赖: CI 运行窗口与外网；第八十七阶段 `--assert` 双闸门禁。
    - [x] **89.3.2 包体二次收紧评估（P2）**
        - 目标: 评估 `coreEntryJs` 310 → **300KB**、`keyCss` 16 → **14KB**（当前 294.43KB / 10.91KB）。
        - 验收: 收紧有实测依据且 `test:perf:budget:strict` 通过；`BUDGETS` / `bundle-baseline.json` / `performance.md §4.1` 三处联动同步。
        - 交付物: 预算改动或「不收紧」评估结论。
        - 依赖: 当前包体实测数据。
- [ ] **89.4 结构复用收敛与脚本治理（P3）**
    - [x] **89.4.1 duplicate 收敛到 ≤ 0.28%（P2）**
        - 目标: 从 **38 clones / 560 行 / 0.32%** 收敛到 ≤ 0.28%（约削 **70 行**，按 `560 / 0.32% ≈ 17.5 万` 扫描行估算），按 `2026-11-28-duplicate-code-review.md` 候选切片推进。
        - 验收: duplicate ≤ 0.28% 且无新增 clone，或逐条给出不合并依据；`duplicate-code:check:strict` Pass。
        - 交付物: 重构改动或评估结论 + 前后数据。
        - 依赖: `duplicate-code:check` 与 review gate 产物。
    - [x] **89.4.2 复审遗留 suggest 清理（P3）**
        - 目标: 关闭 RG-S01（恒真断言）/ S02（字节累计未锁）/ S03（`cwv-baseline` SIGKILL 死分支与 `waitForReady` 未入 try）/ S08（raw 别名漂移）/ S09（测试残留 `.tmp-*`）。
        - 验收: 5 项全部关闭或有登记理由；改动项有对应测试或用例说明。
        - 交付物: 代码修正、测试、登记说明。
        - 依赖: 第八十八阶段独立审查报告。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
