## 第八十七阶段：性能 CWV、包体与文档治理（已审计归档）

> 本文件为立项规划原文，归档时仅改状态与补实际结束时间；结论见 [roadmap 主文档](../roadmap.md#第八十七阶段性能-cwv包体与文档治理已审计归档) 与 [todo-archive](../todo-archive.md)。

**时间表**: 2026-11-27 ~ 待定（按里程碑滚动，不预设结束日）

**目标**: 承接 backlog 长期主线 #8（性能与 Core Web Vitals）与 #6（文档事实源治理），把性能面从「一次性采集」推进为可判定的回归门禁，并关闭该主线两条已登记待跟踪项。性能侧：按实测收紧三项包体配额、为 shared chunk 单列预算并产出异步面归因、把 CWV 采集升级为带绝对上限与相对基线的 `--assert` 门禁并补齐移动形态基线；文档侧：把「准入前 `git fetch` + open PR / major 复核」挂到可执行检查点、清理 3 处恒为 `unset` 的 `--surface-ground` 死声明、评估 i18n 镜像同步窗口的可执行性。不新增业务功能，不放宽任何阈值、预算或视觉基线。

**准入结论**: 用户于 2026-11-27 人工决策「准入第八十七阶段，范围 C —— 性能 CWV 与包体 + 文档治理（对应 backlog 主线 8 + 6）」，并明确不夹带其它主线；同日先前的「暂不开工、保持空阶段」决定已被本次准入覆盖。准入前置复核：第八十六阶段已审计归档、`todo.md` 无进行中阶段；`git fetch` 后 HEAD `c1f378cd` 与 `@{u}` 同步、工作区干净；基线实测 `coreEntryJs` **301,492 B（294.43KiB）/ 335KB**、`maxAsyncChunkJs` 95,415 B / 130KB、`keyCss` 11,170 B（10.91KiB）/ 62KB、CWV 桌面双跑（2026-11-26）LCP 3.92–4.52s、首页 CLS 0.142。

**候选评分**（4 维矩阵 = 准入；双轴 = 排序）:

| 候选 | Value | Alignment | Difficulty | Risk | Score | 双轴 | 结论 |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- | :--- |
| C 性能 CWV 与包体 + 文档治理 | 4 | 4 | 3 | 2 | **1.60** | 性能 3 / 2、文档 3 / 2 → 延后 | Score>1.5 直接准入；用户 2026-11-27 指定；纳入全阶段 |

> 双轴只决定排序、不构成启动授权；本阶段范围由用户指令直接指定，故不因「延后」象限阻断。

**阶段容量与执行顺序**: 4 个大条目 / 8 个小条目（默认容量 4–6 / 建议 10–15）；启动顺序 `87.1 → 87.2 → 87.3 → 87.4`，P1 优先。若超时按「次级保留 87.2.2 → 87.4.1 → 87.3.1 → 87.3.2」依次移出；硬收益集为 87.1.1 / 87.1.2 / 87.2.1。

**不做范围（阶段级）**: 不新增业务功能；不改路由 / API / 数据契约；不重做设计体系；不放宽包体预算、CWV 阈值、视觉基线或任何 allowlist；不启动文章详情页按需 hydration 重构与入口打包重构（保留 backlog #8 下一方向，须独立预研）；不做需要发布窗口或外部授权的操作（发布、CI 权限变更、外部仓库验证）；不夹带 backlog 其它主线条目。

1. **包体预算重定标与 shared chunk 单列预算（P1）**
    - **目标**: 依据 86.4.2 与本阶段实测收紧 `coreEntryJs` / `maxAsyncChunkJs` / `keyCss` 三项配额，并把长期混在异步面的 shared chunk 单列预算，产出异步面 Top 贡献者归因。
    - **优先级**: P1。
    - **范围**: `scripts/perf/check-bundle-budget.mjs`、`.github/perf/bundle-baseline.json`、`docs/standards/performance.md` §4.1、`tests/scripts/check-bundle-budget*.test.ts`、新增治理报告 `docs/design/governance/2026-11-27-bundle-budget-recalibration.md`。
    - **验收标准**:
        - 87.1.1：三处联动（脚本 `BUDGETS` / baseline `metrics` / 性能规范 §4.1）把 `coreEntryJs` 335→**310KB**、`maxAsync` 130→**100KB**、`keyCss` 62→**16KB**，各保留 ≥4% 余量；`pnpm test:perf:budget:strict` 通过；预算记录重定标依据与前后值。
        - 87.1.2：新增 `maxSharedChunkJsGzipBytes` 单列预算（实测 183.80KiB → 配额 **192KB**）与 `topAsyncChunks` 归因字段；报告落盘，治理报告记录异步面 Top 5、shared chunk 身份（markdown-it 栈）与「不在入口 payload、被 6 个 chunk 导入」的判定依据。**Kill-switch**: 若收紧后 strict 失败且差异 >5%，撤回三配额收紧、只保留 shared 单列预算与归因，按实测 +8% 重定标并登记原因。
    - **不做什么**: 不为达标删除功能或延迟加载影响可见体验；不把 shared chunk 从预算面排除；不改 `manifest-entry-preload` 度量口径。
    - **依赖**: `.output` 生产构建产物；现有 budget 单测。
    - **交付物**: 脚本与测试改动、baseline 更新、性能规范同步、治理报告、前后对比数据。
    - **风险**: 收紧过紧导致后续 PR 误红；shared 与 maxAsync 口径重叠需在文档讲清。

2. **CWV 回归门禁与移动形态基线（P1）**
    - **目标**: 把 `test:perf:cwv` 从「只采集」升级为可判定的 `--assert` 门禁（绝对上限 + 相对基线回归），并补齐移动形态基线。
    - **优先级**: P1（87.2.1）、P2（87.2.2）。
    - **范围**: `scripts/perf/cwv-baseline.mjs`、`package.json`、`.github/perf/cwv-baseline.json`、`.github/perf/cwv-baseline.mobile.json`、`tests/scripts/cwv-baseline-gate.test.ts`、`docs/standards/performance.md` §3.3。
    - **验收标准**:
        - 87.2.1：`--assert` / `--baseline` 落地，判定为双闸——绝对上限 LCP≤6000ms / CLS≤0.30 / TBT≤800ms，相对基线增长 >25% 且超过噪声下限（LCP 300ms / CLS 0.02 / TBT 100ms）；页面采集失败、指标缺失、空报告均判失败；判定逻辑为纯函数且有单测；`test:perf:cwv:gate` 可执行且 PASS。
        - 87.2.2：桌面与移动双形态各产出 5 路由基线 JSON；与 2026-11-26 桌面双跑对比记录 LCP / CLS / TBT 与波动；移动形态登记为**新增覆盖**（无 before，如实说明）。**Kill-switch**: 移动形态本机波动 >25% 时只登记桌面基线 + 移动「未覆盖原因」，不伪造指标、不改门禁阈值。
    - **不做什么**: 不把 web.dev "good" 线直接当门禁（TEST_MODE 基线长期高于 good，会把既有环境基线误判为回归）；不改 weekly 的 required 状态；不改 Lighthouse 采集配置口径。
    - **依赖**: `.output` 生产构建；本机 Chrome / `@lhci/cli`。
    - **交付物**: 门禁实现与单测、基线 JSON、对比记录、规范同步。
    - **风险**: 环境波动导致误报；移动形态采集耗时。

3. **文档治理：准入前置门禁挂接与幻影 token 清理（P2）**
    - **目标**: 关闭 backlog #6 的两条待跟踪——把「准入前 `git fetch` + open PR / major 复核」挂到可执行检查点，并清理 3 处恒为 `unset` 的 `--surface-ground` 死声明。
    - **优先级**: P2。
    - **范围**: `.github/skills/code-quality-auditor/references/review-checklist.md`、`.github/agents/product-manager.agent.md`、`docs/standards/planning.md` §4.5 Step 7、`pages/goto/[code].vue`、`pages/admin/external-links/index.vue`、`docs/plan/backlog.md` #6。
    - **验收标准**:
        - 87.3.1：评审清单出现可判定的「准入前复核（fetch / open PR / major）」条目；产品经理准入清单同步；planning §4.5 Step 7 由「待挂接」改为「已挂接（含落点）」；`docs:check:{links,markers}` 通过。
        - 87.3.2：`--surface-ground`（无 `m-` 前缀）全仓 0 命中；按「死声明删除声明、保持视觉」处置，不引入 `--m-*` 替换以避免视觉基线漂移；`pnpm typecheck` / `lint` / `lint:css` 通过；`test:perf:budget:strict` 通过。
    - **不做什么**: 不改 planning 流程正文结构；不为死声明补背景色（会改变渲染并触发 parity 重采）；不动 `--m-surface-ground` 等有效 token。
    - **依赖**: 现有 docs 门禁与视觉基线。
    - **交付物**: 清单 / 规范改动、代码清理、backlog 状态回写、diff 证据。
    - **风险**: 清单改动被当作纯文档而绕过评审；未来若确需该背景，将以视觉变更形式重新引入。

4. **文档治理：i18n 镜像同步窗口可执行性评估（P2）**
    - **目标**: 评估把翻译镜像窗口 `must-sync 60 / summary-sync 120` 天收紧到 `30 / 90` 的可执行性，给出维持或收紧的结论与量化依据。
    - **优先级**: P2。
    - **范围**: `scripts/docs/check-source-of-truth.mjs`（只读分析）、`docs/guide/translation-governance.md`、`docs/i18n/*/plan/roadmap.md` 的提交间隔与 `last_sync` 样本、新增报告 `docs/design/governance/2026-11-27-i18n-sync-window-review.md`。
    - **验收标准**: 以最近 10 个阶段 roadmap 源提交间隔与镜像 `last_sync` 分布为样本，产出「收紧 / 维持」结论与量化依据；若收紧则同批改脚本 tier 上限与治理文档并跑 `docs:check:source-of-truth`；若维持则记录不收紧依据与下一复核条件。
    - **不做什么**: 不为凑结论批量补 `last_sync`；不改镜像正文内容（本阶段只判定窗口）。
    - **依赖**: git 历史可读。
    - **交付物**: 评估报告、必要的脚本 / 文档改动。
    - **风险**: 样本量小导致结论不稳；一旦收紧，历史镜像会立即判红。

**验证矩阵（阶段级）**:

| 层级 | 命令 / 检查 | 适用条目 |
| :--- | :--- | :--- |
| V0 | `pnpm lint`、`pnpm lint:css`、`pnpm typecheck`、`pnpm lint:md` | 全部 |
| V1 | `pnpm exec vitest run tests/scripts/check-bundle-budget*.test.ts tests/scripts/cwv-baseline-gate.test.ts` | 1 / 2 |
| V2 | `pnpm test:perf:budget:strict`（`coreEntryJs` / `maxAsyncChunkJs` / `maxSharedChunkJs` / `keyCss` / `prIncrementJs`） | 1 / 3.2 |
| V3 | `pnpm test:perf:cwv:gate`（桌面）与 `pnpm test:perf:cwv:mobile`（移动） | 2 |
| V4 | `pnpm docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` | 全部 |
| RG | `pnpm test`（全量单测）、`pnpm build`；证据落 `artifacts/review-gate/2026-11-27-phase87-*.md` | 全部 |

**回滚边界（阶段级）**:

- 87.1：预算回退只需 revert 脚本 `BUDGETS` 与 baseline `metrics`（同批）+ 规范段落，无需重新构建。
- 87.2：`--assert` 为增量开关，revert 脚本即回到「只采集」；基线 JSON 可单独保留（无基线路径不受影响）。
- 87.3.1：清单 / 规范为独立文档 revert；87.3.2：3 处死声明按文件 revert，删除的是恒无效声明，无视觉变更。
- 87.4：若判定收紧，可先以 `--mode=warn` 观察一个阶段再转 error；回退为脚本 tier 常量与治理文档段落同批 revert。

