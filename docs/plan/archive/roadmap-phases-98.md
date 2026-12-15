# 路线图分片：第九十八阶段

> 从 [路线图](../roadmap.md) 迁出的单阶段规划正文；完整验收与收口见 [待办归档分片](./todo-archive-phases-98.md)。

---

## 第九十八阶段：治理续航（规则债、组件库对齐与 UI / 文档收口）（已审计归档）

-   **主题**: 治理续航（组合己 = 候选 B + C + D + F；含受控档 B 1.5 / C 1.4）。
-   **目标**: 规则债第十五批（规则升档与面外余量收口）、UI 非字阶 85 条判定与暗色 tint 核验/替换、caomei-ui 1.7.0 消费对齐、文档规范体量压缩与 line-count candidate 并入门禁。
-   **范围**: `no-unsafe-call` 复算与断言；`unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 面外余量；`AppAvatar` 与 `DataTable` 1.7.0 能力消费；`testing.md` / `development.md` 压缩与默认行数门禁；63 条非字阶逐档判定与批准档位替换；暗色 tint S2 核验。
-   **结果**: 4/4 大条目 / 8 小条目闭环：规则债第十五批（`no-unsafe-call` 0 命中升 error；三条规则升 error + `governance:check:strict-rule-faces`；`unbound-method` 365 / 72 登记 boundary）；字号 off-scale 85 → 65、token 377 → 397（85.56%），其余 14 个取值 / 42 条保持原值或待人工审查（含 1 条视觉回退）；`AppAvatar` xlarge / attrs、`manualSorting`、列 `minWidth`、`selectionColumnWidth=52px`、表级 `#header` 回迁；`testing.md` 374 / `development.md` 528，candidate 阈值并入默认门禁。
-   **不做**: 候选 A（覆盖率）/ E（性能基线）/ G（文档前门 P2）不纳入；千级 ESLint 规则；`.vue` / `packages/*` typed 断言面；设计令牌数值改动；9 个待人工审查字号档位与 S2 暗色 tint 修复（登记人工审查）。
-   **归档**: [todo-archive-phases-98.md](./todo-archive-phases-98.md)
