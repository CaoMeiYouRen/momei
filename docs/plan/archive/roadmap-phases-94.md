# 第九十四阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第九十四阶段：首屏性能、规则债续航与覆盖率有效性（2026-12-07 ~ 2026-12-09，已审计归档）

> 立项日期 **2026-12-07**；准入依据：用户 2026-12-07 在 [第九十四阶段候选草案](../phase-94-candidates.md) 选择「甲：A+B+C」，并追加「继续打磨页面性能，让首屏渲染更快一点，提高 Lighthouse 指标」；据此以「甲 + H」立项。H 为 backlog 长期主线 #8 的性能切片，A / B 为 #10 规则债切片，C 为 #1 覆盖率切片。本阶段 4 大条目 / 9 小条目，按 94.1 → 94.2 → 94.3 → 94.4 顺序推进，每条目独立 Review Gate。

**阶段目标**: 先把首页首屏指标拉到可验证的新基线（CLS **0.21 → ≤0.10**、桌面 Perf **59 → ≥70** / LCP **2413ms → ≤2200ms**、移动 Perf **50 → ≥60** / LCP **2454ms → ≤2400ms**）；再把 `no-unsafe-return` typed 五目录 **4 → 0** 并补断言；继续清零 `explicit-module-boundary-types` 剩余目录；最后把 branches **80.77% → ≥81.0%** 或 functions **88.31% → ≥88.6%**。

**容量基线**: 4 大条目 / 9 小条目 / 约 11-14 commits；单条目 2-4 commits，按「性能 → 规则债 → 规则债 → 覆盖率」顺序执行。

**不做范围**: 不做候选 D（UI 非字阶 90 条 / 暗色 tint）、E（i18n 第三轮）、F（图表 POC）、duplicate ≤0.28%、全站字号归一、`explicit-function-return-type` / `prefer-nullish-coalescing` 千级项；不重写首页信息架构、不删除统计脚本、不放宽 Lighthouse / CWV / 包体 / 覆盖率阈值；不合并 PR #1142；不启动会员 / 播客 / 视频 / 语种扩展。

**确认档与止损（规划规范 §3.3）**: H（1.8）、A（2.33）、B（1.75）、C（1.75）均 >1.5，按常规准入；H 为用户明确追加的排期项并置于首位。H kill-switch：若指标在中位数口径下不可稳定复现，或 SSR / 缓存语义改动导致 SEO、hydration 或视觉回归，回退该切片并保留归因记录；A / B kill-switch：单切片出现无法判定的签名误判或运行期回归即停止该切片；C kill-switch：无法在不写低价值测试的前提下达标，保留现基线并把剩余量退回 backlog #1。

**回滚边界**: 94.1 回退对应性能提交并恢复原占位 / 设置加载路径，指标回落到开工基线；94.2 / 94.3 仅回退类型与断言切片，规则主配置保持 `[0]`；94.4 仅回退测试。所有条目均不改动已归档阶段文档。

| 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- |
| **94.1 首屏性能与 Lighthouse 指标优化** | 首页 CLS 归因与修复、首屏关键路径改进、前后指标证据 | 3 小条目 / 3-4 commits |
| **94.2 静态规则债第十二批 `no-unsafe-return` 与未覆盖余量** | typed 五目录 4 → 0，断言脚本与 weekly 接入，余量登记 | 2 小条目 / 2-3 commits |
| **94.3 静态规则债第十三批 `explicit-module-boundary-types` 剩余目录** | 服务端四目录清零、断言扩面、#262 回写 | 2 小条目 / 3-4 commits |
| **94.4 覆盖率有效性：branches ≥81.0% 或 functions ≥88.6%** | 6-10 模块失败 / 边界补测，同源复算 | 2 小条目 / 3 commits |

### 94.1 首屏性能与 Lighthouse 指标优化

- **目标**: 降低首页首屏布局位移与关键路径阻塞，让 Lighthouse 指标从「门禁下限」回到可比较的健康区间：CLS ≤0.10、桌面 Perf ≥70 / LCP ≤2200ms、移动 Perf ≥60 / LCP ≤2400ms（3 次中位数）。
- **优先级**: P1（用户 2026-12-07 明确追加，首项执行）。
- **范围**: 94.1.1 归因评估（Lighthouse trace / LCP 元素 / layout-shift 来源 / `app.vue` 顶层 `await initializeAppSettings()` 对 TTFB 的影响 / 首页 latest CSR 取舍），产出 `docs/design/governance/2026-12-07-phase94-first-screen-performance.md`；94.1.2 修复 CLS（稳定占位高度或 SSR 骨架，优先最小改动）；94.1.3 首屏关键路径改进（至少一项：设置加载、资源优先级、首屏渲染策略），并回填前后指标。
- **验收**: 首页 CLS ≤0.10 为硬门槛；桌面 Perf ≥70 与移动 Perf ≥60 至少达成其一，另一项给出未达归因且 LCP 不高于开工基线；`test:perf:budget:strict` 不退化；`test:visual` / parity 通过或差异逐条归因；同一脚本前后对比表与截图落盘 `artifacts/review-gate/`；SEO 元信息与 SSR 首屏 HTML 不因改动缺失。
- **不做**: 不重写首页信息架构；不删除统计 / 外链脚本；不为分数降可访问性；不放宽 CWV / Lighthouse / 包体阈值；不与规则债、覆盖率改动混在同一提交。
- **依赖**: 可构建的 `.output` 与本地 Lighthouse / CWV 脚本；CI `Build & Lighthouse` 作为最终裁决；首页现有延迟渲染与 `useClientEffectGuard` 机制。
- **交付物**: 归因评估文档、性能改动、前后指标表、截图与 CI 证据。
- **风险**: 本机 Lighthouse 噪声大；SSR / 缓存语义改动可能影响 SEO 与 hydration；占位高度调整会改变视觉基线。回滚边界见阶段头。
- **双轴**: 重要 4 / 紧急 3 / 排期（2026-12-07，用户追加）。

### 94.2 静态规则债第十二批 `no-unsafe-return` 与未覆盖余量

- **目标**: 把 `no-unsafe-return` 在 typed 五目录的 4 命中清零，新增断言并接入 weekly；复算 `no-unsafe-member-access` / `no-unsafe-assignment` 的断言面外余量。
- **优先级**: P1。
- **范围**: 94.2.1 清零 typed 五目录（`server` / `composables` / `utils` / `middleware` / `plugins`）并保持「先收窄 `unknown` 再消费」；94.2.2 新增 `governance:check:unsafe-return`、失败路径单测、weekly 必过步，复算并登记另外两条规则的未覆盖余量，回写 #262。
- **验收**: 单规则复算 0 命中 / 0 显式豁免；断言脚本负向夹具 1 → EXIT 1、移除后 EXIT 0；`lint` / `typecheck` / 定向测试通过；无 `any` / `ts-ignore` / `eslint-disable` 逃逸；规则主配置维持 `[0]`。
- **不做**: 不把 `.vue` / `packages/*` / 测试 / 脚本纳入断言面；不清零 `lib` / `types` 个位数余量（登记为未覆盖边界）；不同批处理千级规则。
- **依赖**: 开工重跑 `governance:inventory:eslint-rules` 复算；复用 `check-unsafe-assignment.mjs` 的结构。
- **交付物**: 代码修复、断言脚本与单测、#262 回写、复算记录。
- **风险**: 把返回 `any` 误改为类型断言会掩盖真实形状；以「先收窄再消费」与负向用例约束。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（治理节奏）。

### 94.3 静态规则债第十三批 `explicit-module-boundary-types` 剩余目录

- **目标**: 在 92.2 / 93.2 已清零 `server/services` + `composables` + `server/utils` + `utils/shared` 的基础上，继续清零全仓生产 TS 剩余约 **47** 命中（2026-12-07 复算：`utils/web` 21 / `server/middleware` 8 / `server/database` 7 / `lib` 5 / `server/api` 3 / `server/decorators` 2 / `plugins` 1），并把断言面扩到新目录。
- **优先级**: P1。
- **范围**: 94.3.1 服务端五目录（`server/api` + `server/database` + `server/middleware` + `server/decorators` + `server/plugins`，约 20 命中）；94.3.2 `utils/web` + `lib`（约 26 命中）+ 断言扩面 + #262 回写。`.vue` / `packages/*` 与其它非生产面登记为未覆盖边界。
- **验收**: 所列目录单规则 0 命中 / 0 显式豁免；断言脚本负向 1 → EXIT 1；`lint` / `typecheck` / 定向测试通过；全仓剩余命中登记（预期仅 `.vue` / `packages/*` 等未覆盖面）。
- **不做**: 不清零 `.vue` / `packages/*`；不改全局 `strict`；不混入 `explicit-function-return-type` / `prefer-nullish-coalescing`；不把纯类型改动与功能修复混提。
- **依赖**: 开工重跑 inventory 确认分桶；93.2 的断言脚本与负向夹具可复用。
- **交付物**: 分切片提交、断言扩面与单测、#262 回写。
- **风险**: 返回类型展开为超长内联对象，评审面积大；纯类型改动运行期风险低。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（治理节奏）。

### 94.4 覆盖率有效性：branches ≥81.0% 或 functions ≥88.6%

- **目标**: 在 93.4 的 branches **80.77%** / functions **88.31%** 基础上补一档，保持失败 / 边界优先。
- **优先级**: P2。
- **范围**: 94.4.1 干净全量 coverage 复算并选 6-10 个未覆盖分支 / 函数集中的模块，写断言计划；94.4.2 补测，目标 branches ≥81.0%（约 +65 分支）或 functions ≥88.6%（约 +28 函数），至少达成其一，statements 不低于 90.71%。
- **验收**: 目标达成；干净全量 `pnpm test:coverage` EXIT 0；新增用例覆盖真实失败 / 边界路径；无新增 `.skip` / `c8 ignore` 滥用；同源前后对比落盘。
- **不做**: 不为数字铺量；不补恒真断言；`admin-taxonomy-page.vue` 未拆分前不硬做；不放宽覆盖率阈值。
- **依赖**: 94.1-94.3 收口后重跑 coverage，避免改动影响分母。
- **交付物**: 模块清单、测试提交、coverage 产物、收口说明。
- **风险**: 边际成本上升；新增源码改变分母；本地 coverage 缓存存在既有 `virtual:intlify-i18n` 解析缺陷，以 CI 为裁决。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（质量线）。

> **阶段风险与观察项**: ① 回归窗口已达 8/8 上限，阶段收口写入新记录前必须先把最旧窗口迁入 `docs/reports/regression/archive/`；② 94.1 是本阶段最大不确定项，指标以同环境中位数与 CI 为裁决，不得用放宽阈值代替归因；③ 94.2 / 94.3 只承诺所列目录，不承诺全仓清零；④ 94.4 以同源复算为准，未达按 kill-switch 保留现基线；⑤ ESLint 分桶为 2026-12-03 快照，开工必须重跑；⑥ PR #1142（glob 15）保持 draft，本阶段不合并。

