## 第八十八阶段：质量滚动治理 VIII（已审计归档）

> 本文件为立项规划原文，归档时仅改状态与补实际结束时间；结论见 [roadmap 主文档](../roadmap.md#第八十八阶段质量滚动治理-viii已审计归档) 与 [todo-archive](../todo-archive.md)。

**时间表**: 2026-11-28 ~ 待定（按里程碑滚动，不预设结束日）

**目标**: 承接 backlog 长期主线 #1（覆盖率与测试有效性）、#10（依赖与静态规则债）、#2（结构复用）与 #9（脚本资产与回归入口治理），把质量债继续按可复算口径往下压：覆盖率第二十七批补测 3 个服务 / 工具 / 数据库模块并复算同源 statements；静态规则债第八批对 `no-unsafe-member-access` 做目录切片清零（规则维持 `[0]`，由 `governance:check:unsafe-member-access` 断言 0 命中；升 `warning`/`error` 需另立决策）；结构复用给出 duplicate 收敛或「不收敛」的实测依据；回归窗口把最旧记录滚动归档，恢复窗口余量。不新增业务功能、不放宽阈值、不改变运行期行为。

**准入结论**: 用户于 2026-11-28 指令「归档第八十七阶段后，从 backlog 按优先级规划并立项下一阶段」，未指定范围；按 backlog 既有优先级（#1 重要 5 / 紧急 3 排期，为质量线最高项；#10 次之）选定「质量滚动治理 VIII」并说明理由：短期候选池 7 条均为「延后」象限（会员 / 播客 / AI 视频 / 语种扩展），不满足上收条件；性能（#8）与文档（#6）刚由第八十七阶段收口，不重复上收。准入前置复核：第八十七阶段已归档（`todo.md` 占位行）、`git fetch` 后与 `@{u}` 同步、工作区干净；基线 coverage 同源 statements **88.59%**（35,306 / 39,853）、duplicate **0.30%**（36 / 531）、`coreEntryJs` 301,492 B / 310KB、CWV 门禁待 CI 复跑。

**候选评分**（4 维矩阵 = 准入；双轴 = 排序）:

| 候选 | Value | Alignment | Difficulty | Risk | Score | 双轴 | 结论 |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- | :--- |
| 质量滚动治理 VIII（覆盖率 + 规则债 + 复用 + 回归窗口） | 4 | 4 | 3 | 2 | **1.60** | 5 / 3 → 排期 | Score>1.5 直接准入；按既有优先级选定 |
| 依赖与合并治理延续（major 门禁观察 / merge queue） | 4 | 5 | 4 | 4 | **1.125** | 4 / 3 → 排期 | 确认档，需外部授权（测试仓库 / 发布窗口），本阶段不纳入 |
| 会员 / 播客 / AI 视频 | 3 | 2 | 5 | 5 | **0.50** | 3 / 2 → 延后 | 低于准入线，不入阶段 |

> 双轴只决定顺序，不构成启动授权；本阶段范围由用户「按 backlog 优先级」指令与既有双轴快照共同确定。

**阶段容量与执行顺序**: 4 个大条目 / 5 个小条目（默认容量 4–6 / 建议 10–15；本条按下限收敛，避免半交付）；启动顺序 `88.1 → 88.4 → 88.2 → 88.3`，P1 优先；单轮交付以 88.1.1 / 88.1.2 为目标，其余条目按轮次继续。

**不做范围（阶段级）**: 不新增业务功能；不改路由 / API / 数据契约；不放宽覆盖率阈值、duplicate 基线、包体预算或任何 allowlist；不升级 major 依赖；不为覆盖率写低价值铺量断言，不为规则清零加 `ts-ignore` / `any`；不做需要发布窗口或外部仓库授权的验证。

1. **覆盖率第二十七批（P1）**
    - **目标**: 补测 `server/utils/storage/s3.ts`（55.0%）、`server/database/post-version-repair.ts`（58.1%）、`server/services/public-settings.ts`（34.0%），并复算同源 statements。
    - **优先级**: P1。
    - **范围**: 三个模块及其测试文件（`tests/server/utils/storage/s3.test.ts`、`tests/database/post-version-repair.test.ts`、`tests/server/services/public-settings.get.test.ts` 与既有 `public-settings.test.ts`）。
    - **验收标准**:
        - 88.1.1：三个模块 statements 均 ≥85%（实测 100% / 100% / 93.61%），断言覆盖失败与边界分支而非只跑 happy path。
        - 88.1.2：干净全量 `test:coverage` EXIT 0，同源 statements ≥**88.8%**（+0.2pp），文件数与用例数与上一次收口对齐说明；不放宽阈值。**Kill-switch**: 若全量受既有并发 flake 阻断，按「孤立复跑 + CI 裁决」登记，不以单文件结果替代同源口径。**实测**：全量 EXIT 0（664 文件通过 + 1 跳过、6,291 例通过 + 1 跳过），raw statements 88.24%（35,388 / 40,100），同文件集口径约 88.67%——未达 88.8%，缺口来自第八十七阶段新增的 `scripts/perf/cwv-baseline.mjs`（17.23% 覆盖，约 197 条未覆盖）计入分母；缺口由 88.1.3 回补。
        - 88.1.3（验收回补）：补测 `scripts/perf/cwv-baseline.mjs` 纯函数与采集主流程；验收为 `cwv-baseline.mjs` statements ≥60% 且同源 statements ≥88.8%。**实测（最终）**：`cwv-baseline.mjs` **81.64%**（218/267）；全量 raw statements **88.80%**（35,640 / 40,132）达成 88.8%，缺口由 `waitForServer` 注入、`check-dependency-risk` 错误分支、`check-bundle-budget` 产物 fixture、`audit-simple-duplicates` 报告、`run-e2e` 进程封装五个切片补齐。
    - **不做什么**: 不为数字补无判别力断言（如 `not.toThrow()`）；不改被测实现去迁就测试。
    - **依赖**: 第八十六阶段同源基线；本机 vitest coverage 干净跑口径（清缓存 + `--maxWorkers=4`）。
    - **交付物**: 测试用例、定向覆盖率证据、全量 coverage 记录。
    - **风险**: 全量 coverage 受并发 flake 影响；mock 过度会把真实分支挡在覆盖率外。

2. **静态规则债第八批（P1）**
    - **目标**: 承接 backlog #10 下一候选 `no-unsafe-member-access`（288 命中），按目录分桶完成第一批清零；规则在主配置维持 `[0]`，以 `pnpm governance:check:unsafe-member-access` 作为「0 命中」的唯一机检断言（已接入 `regression:weekly` 必过步）。
    - **优先级**: P1。
    - **范围**: `governance:inventory:eslint-rules` 输出的目录切片（单批 ≤120 命中，优先 `server/**` 与 `composables/**`）。
    - **验收标准**: 单批命中清零并留 inventory 复算证据；无 `ts-ignore` / `any` 逃逸；`pnpm lint` 0 error；issue #262 回写本批范围；未清零部分登记剩余分桶。**Kill-switch**: 若单批需改 >15 文件或触及对外契约，缩到单目录并登记余量。
    - **不做什么**: 不把规则升 `error` 直到全清；不为消警告改写业务语义；不跨批夹带 `no-unsafe-assignment`。
    - **依赖**: inventory 脚本单切片能力；`eslint-debt-targets.mjs` 的 slice 定义。
    - **交付物**: 代码修正、inventory 证据、issue 回写。
    - **风险**: typed 规则在 `.vue` 与 tests 的既有豁免边界；大范围改动引入行为漂移。

3. **结构复用第五批（P2）**
    - **目标**: 对当前 0.30% duplicate 给出一次收敛尝试或实测「不收敛」依据，避免长期只报数字。
    - **优先级**: P2。
    - **范围**: `duplicate-code:check` 的 clone 清单（36 clones / 531 行）中可同源重构的候选。
    - **验收标准**: duplicate ≤**0.28%** 且无新增 clone；或按「候选逐条判定 + 不合并理由」给出实测依据并通过 strict 门禁。
    - **不做什么**: 不合并跨包同形不同源；不为指标牺牲可读性；不触碰刚取消的认证页骨架（用户已决定暂停）。
    - **依赖**: `duplicate-code:check:strict`；第八十六阶段复算口径。
    - **交付物**: 重构改动或评估结论、duplicate 前后数据。
    - **风险**: clone 结构变化会冲击基线，余量不足 0.01pp。

4. **回归入口与窗口治理（P2）**
    - **目标**: 把回归活动窗口从 8/8 条降到健康余量，避免下一阶段收口超限；保持 `LOG_WINDOW_LIMITS` 单点不被放宽。
    - **优先级**: P2。
    - **范围**: `docs/reports/regression/current.md` 的最旧记录（2026-11-22 caomei-ui 1.3.0 → 1.4.0 维护批次）与 `docs/reports/regression/archive/` 索引。
    - **验收标准**: 最旧记录整体迁入归档分片并登记索引，活动窗口 ≤7 条；`docs:check:markers` / `line-count` 通过；无外部节名锚点引用被破坏（迁前 grep 复核）。
    - **不做什么**: 不删记录、不改历史正文、不放宽 `maxEntries`。
    - **依赖**: 归档索引 4 列规范。
    - **交付物**: 归档分片、索引条目、窗口记录。
    - **风险**: 若有外部文档引用该节名锚点，需同步改写指向。

**验证矩阵（阶段级）**:

| 层级 | 命令 / 检查 | 适用条目 |
| :--- | :--- | :--- |
| V0 | `pnpm lint`、`pnpm lint:css`、`pnpm typecheck`、`pnpm lint:md` | 全部 |
| V1 | 定向 `vitest run`（3 个模块测试）+ 定向 `--coverage` 数据 | 1 |
| V2 | 干净全量 `pnpm test:coverage` | 1 |
| V3 | `governance:inventory:eslint-rules` 单切片复算 | 2 |
| V4 | `duplicate-code:check:strict` | 3 |
| V5 | `docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` | 全部 |
| RG | `pnpm test`（全量单测）；证据落 `artifacts/review-gate/2026-11-28-phase88-*.md` | 全部 |

**回滚边界（阶段级）**:

- 88.1：新增测试文件可独立删除；若全量 coverage 因新增用例出现 flake，撤回对应用例并登记。
- 88.2：按切片 revert 代码修正，规则面与 `eslint-debt-targets.mjs` 同步回退。
- 88.3：重构按文件 revert；只影响 `duplicate-code` 基线。
- 88.4：归档只移动记录，回退时把分片内容搬回 `current.md` 并删除索引条目。

