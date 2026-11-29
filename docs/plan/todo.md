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
| 88.1 覆盖率第二十七批 | 3/3 | 已闭环 | `15ba5089`、`a73898c5`、`f738b528`、`f12e4840` | Pass | 3 → 3 commits |
| 88.2 静态规则债第八批 | 1/1 | 已闭环 | `ed949b63`、`09f56e8d`、`991e34eb`、`56f55825`、`8ae75fad`~`ceca8e0f`（4 提交） | Pass（5 切片，234 命中清零） | 1 → 8 commits |
| 88.3 结构复用第五批 | 1/1 | 已闭环 | `c96665fe` | Pass（评估路径） | 1 → 1 commit |
| 88.4 回归入口与窗口治理 | 1/1 | 已闭环 | `511acc20` | Pass | 1 → 1 commit |

### 第八十八阶段：质量滚动治理 VIII（进行中，2026-11-28 立项）

> 阶段规划、验收标准、kill-switch 与回滚边界见 [项目计划](./roadmap.md#第八十八阶段质量滚动治理-viii进行中)。范围按 backlog 既有优先级选定（#1 覆盖率、#10 规则债、#2 结构复用、#9 回归入口），理由见 roadmap 准入结论；小条目默认独立提交、独立审计。

- [x] **88.1 覆盖率第二十七批（P1）**
    - [x] **88.1.1 服务 / 工具 / 数据库模块补测（P1）**
        - 目标: 补测 `server/utils/storage/s3.ts`、`server/database/post-version-repair.ts`、`server/services/public-settings.ts` 至 statements ≥85%。
        - 验收: 三模块定向覆盖率分别 **100% / 100% / 93.61%**；断言覆盖空值、非法输入、legacy 回退与保存路径，不放宽阈值。
        - 交付物: 3 个测试文件（新增 2、扩展 1）。
        - 依赖: 86 阶段同源基线。
    - [x] **88.1.2 同源 statements 复算与全量回归（P1）**
        - 目标: 干净全量 `test:coverage`，复算同源 statements 并记录与本批增量。
        - 验收: 全量 EXIT 0；同源 statements ≥88.8%（**最终达成 88.80%**：40,132 statements 中覆盖 35,640；669 文件通过 + 1 跳过、6,341 例通过 + 1 跳过，全量 EXIT 0）。
        - 交付物: coverage 记录与证据落盘。
        - 依赖: 88.1.1 用例；缺口由 88.1.3 回补。
    - [x] **88.1.3 性能脚本门禁代码补测（P1，验收回补）**
        - 目标: 补测 `scripts/perf/cwv-baseline.mjs` 的纯函数（指标提取 / 中位数聚合 / 参数解析）与采集主流程，回补第八十七阶段新增分母。
        - 验收: `cwv-baseline.mjs` statements ≥60%（**81.64%**）；同源 statements ≥88.8%（**88.80% 达成**，35,640 / 40,132；本轮 +81 条覆盖：waitForServer 注入、dependency-risk 错误分支、bundle-budget 产物 fixture、simple-duplicates 报告、run-e2e 进程封装）；全量 EXIT 0。
        - 交付物: 测试用例、定向覆盖率证据（`artifacts/review-gate/2026-11-28-phase88-item1.3-perf-coverage.md`）。
        - 依赖: 88.1.2 的缺口清单；剩余缺口按三切片（waitForServer 注入 / dependency-risk 错误分支 / 其余 CLI 入口）继续补。
- [x] **88.2 静态规则债第八批（P1）**
    - [x] **88.2.1 `no-unsafe-member-access` 目录切片第一批（P1）**
        - 目标: 按 inventory 目录分桶完成单批 ≤120 命中清零；规则维持 `[0]`，以 `pnpm governance:check:unsafe-member-access` 作为断言载体。
        - 验收: 已达成——根项目 typed 生产 TS 面（`server/` + `composables/` + `utils/` + `middleware/` + `plugins/`）单规则复算 **0 命中**（`pnpm governance:check:unsafe-member-access`，已接入 `regression:weekly` 必过步；首轮 3 处残留 `installation.ts:337/340/343` 已收敛）；`pnpm lint` 0 error；规则维持 `[0]`（升档待 `.vue` 豁免与 `packages/*` 口径另议）。
        - 交付物: 代码修正、inventory 证据、issue 回写。
        - 依赖: `eslint-debt-targets.mjs` slice。
- [x] **88.3 结构复用第五批（P2）**
    - [x] **88.3.1 duplicate 收敛或给出不收敛依据（P2）**
        - 目标: 对 36 clones / 531 行做一次收敛尝试，或逐条给出不合并理由。
        - 验收: duplicate ≤0.28% 且无新增 clone，或评估依据完整且 strict 通过（**走评估路径**：Top 10 逐条判定 + 其余 26 组分类 + 下一批候选；duplicate 实测 **37 clones / 545 行 / 0.31%**，strict Pass —— 较立项时的 36 / 531 / 0.30% 新增 1 个 clone / 14 行）。
        - 交付物: `docs/design/governance/2026-11-28-duplicate-code-review.md`、前后数据。
        - 依赖: `duplicate-code:check:strict`。
- [x] **88.4 回归入口与窗口治理（P2）**
    - [x] **88.4.1 最旧回归记录滚动归档（P2）**
        - 目标: 把 2026-11-22 caomei-ui 维护批次迁入 `docs/reports/regression/archive/`，窗口回到 ≤7 条。
        - 验收: 归档分片 + 索引登记；`docs:check:markers` / `line-count` 通过；无失效锚点。
        - 交付物: 归档分片、索引条目。
        - 依赖: 回归归档 4 列索引规范。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
