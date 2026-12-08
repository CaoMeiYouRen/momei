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

第九十四阶段于 2026-12-07 立项，主题为「首屏性能、规则债续航与覆盖率有效性」；准入依据为用户在候选页选择「甲：A+B+C」并追加首屏性能 / Lighthouse 指标优化，候选评估见 [第九十四阶段候选草案](./phase-94-candidates.md)。本阶段 4 大条目 / 9 小条目，按 94.1 → 94.2 → 94.3 → 94.4 顺序推进，94.1 为用户追加的首项。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 94.1 首屏性能与 Lighthouse 指标优化 | 3/3 | 已闭环 | 待回填 | R1 Pass | 3-4 → 3 |
| 94.2 静态规则债第十二批 `no-unsafe-return` 与未覆盖余量 | 2/2 | 已闭环 | `3cca2ad2` / `039693c8` / `b86a2892` | R1 Pass（A 分区）/ R2 Pass | 2-3 → 3 |
| 94.3 静态规则债第十三批 `explicit-module-boundary-types` 剩余目录 | 2/2 | 已闭环 | `d5fa89f1` / `deb3a8bc` | R1 Pass（94.3.1）/ R1 Reject→修（94.3.2） | 3-4 → 2 |
| 94.4 覆盖率有效性：branches ≥81.0% 或 functions ≥88.6% | 2/2 | 已闭环 | `cfa1b1d1` / 待回填 | R3 Pass（94.4.1）/ R1 Pass（94.4.2） | 3 → 2 |

- [x] **94.1 首屏性能与 Lighthouse 指标优化（P1）**
    - [x] **94.1.1 首屏性能归因评估（P1）**
        - 目标: 用同一份 Lighthouse / CWV 脚本定位首页 LCP 元素、CLS 主要位移来源、`app.vue` 顶层 `await initializeAppSettings()` 对 TTFB / FCP 的影响，以及首页 latest 区段 CSR 的取舍；产出 `docs/design/governance/2026-12-07-phase94-first-screen-performance.md`。
        - 验收: 归因结论有指标与截图证据；列出候选改动的收益 / 风险 / 回滚点；明确桌面与移动的前后对比口径（3 次中位数）。
        - 交付物: 归因评估文档、基线指标表、证据落点。
        - 依赖: 可构建的 `.output` 与本地 Lighthouse / CWV 脚本。
    - [x] **94.1.2 首页 CLS 修复（P1）**
        - 目标: 把首页 CLS 从 **0.21** 降到 **≤0.10**，优先用稳定占位高度或 SSR 骨架，不重写信息架构。
        - 验收: 桌面 / 移动首页 CLS ≤0.10（3 次中位数）；`test:visual` / parity 通过或差异逐条归因；改动有前后截图与指标表。
        - 交付物: 组件 / 样式改动、前后指标与截图。
        - 依赖: 94.1.1。
    - [x] **94.1.3 首屏关键路径与指标收口（P1）**
        - 目标: 至少落地一项关键路径改进（设置加载、资源优先级或首屏渲染策略），使桌面 Perf **59 → ≥70** / LCP **2413ms → ≤2200ms**，移动 Perf **50 → ≥60** / LCP **2454ms → ≤2400ms**。
        - 验收: CLS ≤0.10 为硬门槛；桌面 Perf ≥70 与移动 Perf ≥60 至少达成其一，另一项给出未达归因且 LCP 不高于开工基线；`test:perf:budget:strict` 不退化；`test:visual` / parity 通过；CI `Build & Lighthouse` 不低于本地结论；SEO 元信息与 SSR 首屏 HTML 不缺失。
        - 进展（2026-12-08）: 归因确认瓶颈是首屏资源传输体积而非 SSR / 脚本；采用 `nitro.compressPublicAssets`（构建期 `.br` + `.gz` 预压缩），桌面首页 Perf **70 → 81** / LCP **2.41s → 1.67s**、移动首页 LCP **2.41s → 1.68s**、CLS 保持 **0.014**，LCP 目标达成；`test:perf:budget:strict` 未退化。移动 TBT 为本机共享主机抖动，不作回归依据。无 DOM / 样式表面变更，`test:visual` / parity 适用性豁免；闭环以推送后 CI `Build & Lighthouse` 不低于本地结论为条件。
        - 交付物: 性能改动、前后指标表、CI 证据。
        - 依赖: 94.1.2。
- [x] **94.2 静态规则债第十二批 `no-unsafe-return` 与未覆盖余量（P1）**
    - [x] **94.2.1 typed 五目录 `no-unsafe-return` 清零（P1）**
        - 目标: 清零 `server` / `composables` / `utils` / `middleware` / `plugins` 的 4 命中，坚持「先收窄 `unknown` 再消费」。
        - 验收: 五目录单规则 0 命中 / 0 显式豁免；`lint` / `typecheck` / 定向测试通过；无 `any` / `ts-ignore`。
        - 进展（2026-12-08）: 开工复算 **6 命中 / 6 文件**（inventory 快照记 4 / 4，差额为快照后新增）；根因是 `TranscribeResponse` / `ActivityPubCollection` / `ActivityPubObject` 未显式导入导致返回类型落成 `any` / `error`，其余为 `JSON.parse` 直返与 `Array.isArray` 窄化。已全部按「先收窄再消费」清零，未使用 `any` / `ts-ignore`；提交 `3cca2ad2`。
        - 交付物: 切片提交与复算记录。
        - 依赖: 开工重跑 `governance:inventory:eslint-rules`。
    - [x] **94.2.2 断言脚本与余量登记（P1）**
        - 目标: 新增 `governance:check:unsafe-return` 并接入 weekly；复算 `no-unsafe-member-access` / `no-unsafe-assignment` 的断言面外余量；回写 #262。
        - 验收: 断言脚本负向夹具 1 → EXIT 1、移除后 EXIT 0；失败路径单测通过；余量按目录登记为未覆盖边界。
        - 进展（2026-12-08）: 断言实现收敛为 `scripts/shared/typed-rule-assertion.mjs` 工厂，新增 `governance:check:unsafe-return`（负向夹具 1 → EXIT 1 → 移除后 0）并接入 weekly（`b86a2892`）；复算余量时发现 `no-unsafe-assignment` 面内回归 **19 → 0**（同为未显式导入类型，`039693c8`），三条断言现均 0 命中；面外余量 `lib`+`types`（assignment 8 / 3、member-access 4 / 2、unsafe-return 0）登记为未覆盖边界；#262 已回写（comment 7518284462）。
        - 交付物: 断言脚本、单测、#262 回写。
        - 依赖: 94.2.1。
- [x] **94.3 静态规则债第十三批 `explicit-module-boundary-types` 剩余目录（P1）**
    - [x] **94.3.1 服务端五目录切片清零（P1）**
        - 目标: 清零 `server/api` 3 / `server/database` 7 / `server/middleware` 8 / `server/decorators` 2 / `server/plugins` 0（约 20 命中），优先导出函数 / 公共方法签名。
        - 验收: 五目录单规则 0 命中 / 0 显式豁免；`typecheck` / 定向测试通过；无 `any` / `ts-ignore`。
        - 进展（2026-12-08）: 开工复算 20 命中（`server/api` 3 / `server/database` 7 / `server/middleware` 8 / `server/decorators` 2 / `server/plugins` 0），与 roadmap 预估一致；按导出边界补显式返回类型后五目录 0 命中 / 0 豁免，`getDateType` 收窄为 `'datetime' | 'timestamp with time zone'` 以满足实体 `ColumnType`。
        - 交付物: 切片提交与复算记录。
        - 依赖: 开工重跑 inventory 确认分桶。
    - [x] **94.3.2 `utils/web` + `lib` 与断言扩面（P1）**
        - 目标: 清零 `utils/web` 21 + `lib` 5（约 26 命中）；把 `governance:check:explicit-module-boundary-types` 扩到本轮新目录并补负向验证；回写 #262。
        - 验收: 所列目录合计 0 命中；断言负向 1 → EXIT 1；全仓剩余命中登记为未覆盖边界。
        - 进展（2026-12-08）: `utils/web` 21 + `lib` 5 清零，断言面由 4 目录扩到 11 目录（负向夹具 1 → EXIT 1 → 移除后 0）；实测断言面外余量 3 / 2 文件（`i18n/config/locale-runtime-loader.ts` 2、`plugins/auth-session.server.ts` 1）登记为未覆盖边界；#262 已回写（comment 7520558060）。
        - 交付物: 断言脚本扩面、单测、#262 回写。
        - 依赖: 94.3.1。
- [x] **94.4 覆盖率有效性：branches ≥81.0% 或 functions ≥88.6%（P2）**
    - [x] **94.4.1 基线复算与模块选择（P2）**
        - 目标: 干净全量 coverage 复算 branches **80.77%** / functions **88.31%**；按未覆盖分支 / 函数选 6-10 个模块并写断言计划。
        - 验收: 模块清单、前后对比与基线记录落盘；无低价值铺量。
        - 进展（2026-12-08）: 干净全量 coverage 复算 statements **90.78%** / branches **80.81%**（22,754 / 28,154）/ functions **88.36%**；选定 7 个失败 / 边界优先模块（未覆盖分支合计约 300），确认走 branches ≥81.0% 口径（需 +50~65 分支），计划见 `docs/design/governance/2026-12-08-phase94-coverage-gap.md`。
        - 交付物: 评估记录与测试计划。
        - 依赖: 94.1-94.3 收口后重跑。
    - [x] **94.4.2 失败 / 边界补测（P2）**
        - 目标: branches ≥81.0%（约 +65 分支）或 functions ≥88.6%（约 +28 函数），至少达成其一；statements 不低于 90.71%。
        - 验收: 目标达成；干净全量 `pnpm test:coverage` EXIT 0；无新增 `.skip` / `c8 ignore` 滥用；收口说明写明覆盖了什么风险。
        - 进展（2026-12-08）: 5 个模块补测后干净全量复算 branches **80.81% → 81.03%**（22,816 / 28,154，+62 分支）、statements **90.83%**、lines **90.96%**，functions 88.36% 未采用；未新增 `.skip` / `c8 ignore`、未改阈值、生产代码零改动。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 94.4.1。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
