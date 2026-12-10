# 2026-09-18 PrimeVue → caomei-ui UI 组件库迁移方案（已授权执行）

- 日期：2026-09-18（2026-09-20 更新：库侧前置已归档、消费路径已确定、方案 A 三阶段获授权；2026-09-22 更新：目标依赖由 `caomei-ui@0.1.0` 上移到 `0.2.0`，样式入口与并存期包体口径随上游破坏性变更重定，见 §3.6；2026-09-25 更新：上游 0.3.0 已发布并调整目标基线口径，见 §3.7；2026-10-13 更新：补记上游 0.4.0~0.6.0 变更基线与目标依赖静默漂移的复测收口，见 §3.8；2026-10-24 更新：升级并锁定 0.7.0（locale 子路径化 BREAKING 判定与复测），见 §3.9；2026-11-01 更新：目标基线提升到 `1.0.0-rc.1`（token 角色扩展与静态外观影响、批次轨迹重切为 69–71 三段），见 §3.10 / §7；2026-11-03 更新：升级到 `1.0.0` GA（运行时产物与 rc.1 逐字节一致），见 §3.11；2026-11-09 更新：第七十二阶段条目 4 完成 PrimeVue 卸载、`--p-*` / `p-*` 清零与包体配额回落，见 §8.4.2）
- 性质：**迁移评估与执行方案**。本文档为文档产物，**不含任何代码改动**；迁移已授权开工。
- 状态：**已收口**（第七十二阶段条目 4 已于 2026-11-09 完成 PrimeVue 卸载与包体回落，见 §8.4.2；第六十九阶段已于 2026-11-03 完成并归档；**第七十阶段 B3 表单与设置已于 2026-11-03 立项并写入 roadmap / todo，条目 1a（`1.0.0` GA 升级）已完成**）。库侧前置（caomei-ui Phase 7 第二阶段，含 M5）已于 2026-09-19 完成归档；`caomei-ui@0.2.0` 已于 2026-09-22 发布（覆盖库侧 Phase 11 M1~M5，含包形态破坏性变更），迁移目标依赖随之更新；momei 侧按方案 A 三阶段轨迹推进，第六十七阶段为首个执行阶段——接入基座已按 0.1.0 落地，**已于 2026-09-24 重锚到 0.2.0**（`keyCss` 配额回落 70KB，见 §3.6 与 §8.4.1）；`caomei-ui@0.3.0` 升级与基线复测**已于 2026-09-26 完成**（第六十八阶段条目 1，见 §3.7），其后依赖经 Dependabot 单包路径静默抬版到 **`0.6.0`**（该轮已按升级纪律补做复测）；2026-10-24 由维护批次**升级并锁定 `0.7.0`**（见 §3.9），漂移已**于 2026-10-13 按升级纪律补做阅读、复测与文档对齐**（见 §3.8 与 [回归记录归档分片](../../reports/regression/archive/2026-10-13-phase68-caomei-drift-060.md)）；**2026-11-01 立项、2026-11-03 归档，第六十九阶段已完成**，目标依赖提升为 `1.0.0-rc.1` 并纳入浮层族与 locale 接线（见 §3.10 / §7）。
- 事实源边界：库侧能力面、映射表、有意差异与验收判定口径以 caomei-ui 仓库的治理文档为**唯一事实源**（见 §13）；本文档只承载 momei 侧现状基线、批次编排、momei 侧执行动作与开工前置条件，不重复库侧明细。
- 回链主文档：[UI 设计](../ui.md)（组件库章节在迁移收尾前仍描述 PrimeVue，迁移执行时同步）。
- 上游动因：[2026-08 PrimeVue 5 许可证变更专项评估](./2026-08-29-primevue-5-license-change-evaluation.md)。
- 跟踪载体：[backlog.md](../../plan/backlog.md) 长期主线第 10 条。

## 1. 背景与迁移动因

PrimeVue 5 起并入 **PrimeUI 商业许可**、不再作为开源软件发布，与 momei「MIT + 用户自部署」模型结构性冲突。既有专项评估已判定 Dependabot PR #688 为 No-Go，并将 `primevue` / `@primevue/*` / `@primeuix/*` 长期屏蔽在 4.x。

随后果是：**锁定的 PrimeVue 4.5.5 成为终点依赖**——MIT 授权本身永久有效，但官方未承诺 v4 的长期安全维护窗口，功能与安全更新预期停止。为规避 PrimeUI 商业许可风险并恢复组件库的许可证稳定性，需要迁移到许可证可控、可持续维护的组件库。

选择 **caomei-ui** 的依据：

1. 自研、MIT 许可、许可证风险可由项目自行控制，不会重复踩到同类「许可证转向」。
2. 技术栈一致：Vue 3 + Reka UI + TypeScript，与 momei 的 Nuxt 4 / Vue 3 兼容。
3. 已具备迁移基础设施：Nuxt 模块、自动导入 resolver、样式与主题预设（含 `momei` 预设）、`CaomeiConfigProvider` i18n 注入。
4. 库侧已按 momei 实际用法做过覆盖度核对与能力面补齐（见 §13 的可行性评估与使用复核台账）。

> 迁移范围仅限**组件库与图标体系**。momei 未使用 Tailwind，不涉及 utility 框架迁移；`@primevue/forms` 依赖存在但零使用。

## 2. 评估结论

**结论：可行（有条件），按 C3「分批全量」推进；2026-09-19 起开工条件已满足。**

- **能力面已无不可逾越的阻塞**：库侧对 momei 59 个 PrimeVue 组件的覆盖核对结果为「需新组件 11/11 已交付、需增强受检 24 项 = 完全交付 8 / 部分交付 16 / 完全未交付 0」；部分交付项的剩余缺口全部为「库侧可补的增强」或「一次性机械改写」，不存在「PrimeVue 有、caomei-ui 结构上做不到」的能力。
- **唯一结构性差距已消解**：DataTable 列级插槽（`#body` / `#header`）已由库侧以 `#cell-{key}` / `#header-{key}` 交付；momei 侧 `<Column>` 153 次无需改写为 render 函数。
- **原唯一阻塞已解除（2026-09-19）**：caomei-ui **M5「浮层与展示类」10 项已全部交付**（M5-1 ~ M5-10），caomei-ui Phase 7 第二阶段已归档，B1 出口条件（补齐项带单测与文档、DataTable 列插槽有中英迁移示例、库侧 `pnpm verify` 通过）已达成——最后一次全量 `pnpm verify` 为 71 文件 / 1368 例通过。因此 B2 / B3 / B4 不再受库侧阻塞。
- **消费路径已确定（2026-09-19，2026-09-22 更新）**：`caomei-ui@0.2.0` 已发布至 npm（MIT，导出 `.` / `./nuxt` / `./resolver` / `./theme.css`），CI / Docker / Vercel 可按常规 npm 依赖解析；本地联调需要未发布改动时改用 `file:` 协议。
- **momei 侧新增强制项**：迁移期间必须建立**视觉验证回归**（单元 / E2E / 截图三层，见 §8.2），并在迁移前采集 PrimeVue 基线。此项为第六十七阶段的先行主线，不建立则不满足逐批验收口径。
- **上游 0.2.0 已发布并改变两项关键前提（2026-09-22）**：① 样式入口由单体 `caomei-ui/styles.css` 改为基础层 `caomei-ui/theme.css` + 逐模块组件 CSS（打包器按需 tree-shaking），本方案原「双库并存期包体膨胀（`keyCss` +15.3KB gzip）」的前提消失，见 §3.6 与 §8.4.1；② 库侧 Phase 11 M3 补齐了 Select 分组、Tag 可选态、AutoComplete 严格模式、DropdownMenu 嵌套子菜单等能力，§6 的映射与差异清单需同步。目标依赖由 `0.1.0` 上移到 `0.2.0`（仍精确锁定）。

三条先决条件（承自可行性评估）的当前状态：

1. 库侧两张映射表（token / 图标）与并存隔离策略评审通过——**已由 caomei-ui 交付**。
2. 迁移前视觉基线采集完成且可复现（列表 / 表单 / 浮层各 1 页）——**待第六十七阶段完成，并升级为可自动比对的截图回归**。
3. 双库并存按路由 / 页面白名单隔离，禁止同一路由内混用两套组件——**待第六十七阶段落地载体**。

上述三条之外另有版本相关约束，分两条：① **B0b 硬前置**——接入基座的 `0.1.0 → 0.2.0` 重锚与 `keyCss` 复测回落（口径已复测澄清，见 §8.4.1）须先于 B0b 完成，**已完成**（见 §3.6）；该条不满足时 B0b 视觉基线会建立在即将被替换的样式形态上，属无效基线。② **收尾前待执行条目（不门控 B0b）**——目标基线升级到 `caomei-ui@0.3.0`（`package.json` 精确锁定）**已于 2026-09-26 完成**（第六十八阶段条目 1）；`0.3.0` 无包形态破坏性变更、exports 面与 `0.2.0` 一致（见 §3.7），不替换样式入口形态，故不构成 B0b 前置。

## 3. 现状基线（momei 侧）

### 3.1 依赖与集成方式

| 项 | 现状（2026-09-18，HEAD `179f186f`） |
| :--- | :--- |
| PrimeVue 版本 | `primevue@^4.5.5`、`@primevue/nuxt-module@^4.5.5`、`@primeuix/themes@2.0.3`、`primeicons@^8.0.1` |
| 接入 | Nuxt 模块（`nuxt.config.ts` `modules`）；`definePreset(Aura, …)` 自定义 `MomeiPreset`（灰阶 primary + light/dark surface 映射） |
| 暗色模式 | `darkModeSelector: '.dark'` |
| CSS 层叠 | `cssLayer.order: 'primevue, momei-base, momei-overrides'` |
| locale | 模块 `locale: zh_CN` + `plugins/primevue-i18n.ts`（监听 Vue-i18n 切换 `primelocale`） |
| 显式导入 | 以 Nuxt 自动导入为主；显式 `from 'primevue/*'` 以 `useToast` / `useConfirm` 为主 |
| unstyled / pt | 无全局 unstyled；`pt` 仅 2 个文件 |
| Tailwind | 未使用、未安装——迁移不涉及 utility 框架 |
| 图标来源 | `primeicons` 字体 + `@mdi/font`（2 处）；无 lucide / iconify / heroicons / tabler 导入 |

### 3.2 用量与耦合面（迁移工作量驱动项）

统计口径见 §3.4；**下表数字已于 2026-09-20（第六十七阶段 M1）用 `pnpm governance:count:primevue-usage` 重新取数**，命令与脚本入口见 §3.4。

| 类别 | 计数（2026-09-20 重取） | 口径 / 说明 |
| :--- | ---: | :--- |
| PrimeVue 组件种类 | **59** | `.vue` 开标签识别，组件名取自 `@primevue/metadata@4.5.5` |
| 组件开标签用法 | **1515** | 分布于 **148** 个 `.vue`（应用 `.vue` 共 179 个，占比 83%） |
| 图标字符串 `pi pi-*` | **629 处 / 145 文件 / 129 唯一** | 唯一数比 2026-09-18 记录的 128 多 1，因本次口径含 `pi pi-spin` 旋转修饰类 |
| 主题 token `--p-*` | **1403 处**（`var()` 实际引用 **1323**）/ **114 唯一** / **134 文件** | Top 前缀（按**唯一 token 名数**）：`surface` 18、`primary` 17、`orange` 7、`red` 7、`blue` 6、`green` 6 |
| PrimeVue 组件 class `p-*` | **211 处 / 50 文件** | 口径 `(?<![\w-])p-[a-z][a-z0-9-]*`（比 2026-09-18 的 190/47 更宽，含 `p-button-label` 等内部类）；Top：`p-error`、`p-datatable-sm`、`p-dialog-content`、`p-invalid` |
| 含 PrimeVue 选择器（`.p-*`） | **122 处**；**SCSS/CSS 6 文件** + **`.vue` 26 文件** | 2026-09-18 记录的「20 文件」承自库侧资产文档、口径不可复现（审计 RG-W03），已由本行替换 |
| 选择器打穿 | `:deep(` **119**、`:global(` **47** | 打穿组件内部结构，是样式耦合的主要风险面 |
| 列模板体系 | `<Column>` **153**、`#body` **123**、`slotProps` **163** | 迁移的最大结构性改写面（`<Column>` 涉及 20 个文件） |

Top 10 组件热点：Button 356、InputText 178、Column 153、Tag 127、Select 73、Message 51、ToggleSwitch 47、InputNumber 39、Dialog 37、Divider 37。

### 3.3 命令式 API、浮层锚点与测试耦合

| 类别 | 现状（2026-09-20 重取） | 迁移影响 |
| :--- | :--- | :--- |
| `useToast` | **42 文件**（口径：出现 `useToast(` 的文件数） | 机械映射到 caomei-ui `useToast` |
| `useConfirm` | **14 文件** | 回调式 `require()` → Promise 式 `confirm()` |
| `.toggle(event)` 锚点浮层 | **7 处**（生产 `.vue` 6 处 / 5 文件，另有 1 处测试文件命中） | 依赖「以事件坐标为锚点」定位，需结构改写为声明式 trigger（库侧 M5-4 已定案为声明式写法） |
| `useDialog` / `$primevue` | 0 | 无影响 |
| vitest `vi.mock('primevue/*')` | **19 文件**（18 个测试文件 + `tests/testSetup.ts`；2026-09-20 快照，现行 25 个 mock 文件，见 §10） | 需同步改写 |
| E2E `p-*` class 断言 | **23 处 / 3 文件**（2026-09-20 快照；现行口径 11 处 / 3 文件，见 §10） | 需同步改写 |

### 3.4 口径与可复现性

**取数入口（第六十七阶段 M1 新增，取代此前的一次性人工统计）**：

```bash
pnpm governance:count:primevue-usage
# 等价：node scripts/governance/count-primevue-usage.mjs --output=artifacts/governance/primevue-usage-latest.json
```

输出 `artifacts/governance/primevue-usage-latest.json`（机器可读）与同名 `.md`（人读摘要）。组件名清单来自仓库内提交的 `scripts/governance/data/primevue-components.json`（由 `@primevue/metadata@4.5.5` 生成，升级 primevue 主版本时需重新生成），避免运行期依赖传递依赖解析。

- 组件用量按「`.vue` 内开标签计数」：`(?<![\w$])<Name(?=[\s/>]|$)`，前置守卫排除 TS 泛型（如 `ref<Tag[]>`）与更长名字的前缀误命中。
- 图标按 `pi pi-[a-z0-9-]+` 命中计数（含 `pi pi-spin`，故唯一数比库侧口径多 1）。
- token 按 `--p-[a-z0-9-]+` 命中计数，`var()` 引用另行统计。
- 「含 PrimeVue 选择器」按 `.p-[a-z][a-z0-9-]*` 在 SCSS / CSS 与 `.vue` 内分别统计；**此前「20 文件」为库侧口径、不可复现，已废弃**。
- 计数会随源码演进失效；**迁移开工前与每批收尾都必须在目标 commit 上重新取数**（`pnpm governance:count:primevue-usage`），不得直接沿用本文档数字作为验收基准。

### 3.5 目标依赖（2026-11-03 复核）

| 项 | 目标值 | 说明 |
| :--- | :--- | :--- |
| 包名与版本 | **当前 `caomei-ui@^1.2.0`**（2026-11-14 维护批次升级并退出人工升级通道，见 §3.12；历史轨迹见 §3.6 ~ §3.11） | 许可证 MIT；`0.2.0` 发布于 2026-09-22T12:21:29Z、`0.3.0` 发布于 2026-09-24T10:47:52Z；`0.3.0` 升级与基线复测已于 2026-09-26 完成（第六十八阶段条目 1），其后经 Dependabot 单包路径抬版至 `0.5.0`（2026-09-30 发布）、`0.6.0`（2026-10-08 发布）与 `0.7.0`（2026-10-20），前两次**已于 2026-10-13 补做升级纪律要求的阅读、复测与文档对齐**，`0.7.0` 于 2026-10-24 维护批次完成（见 §3.8 / §3.9） |
| 导出面 | `.` / `./nuxt` / `./resolver` / `./theme.css` / `./package.json` | **`./styles.css` 已在 0.2.0 移除**；`./theme.css` → `dist/styles/index.css`（基础层）。接入面所需入口齐备 |
| peer 依赖 | `vue@^3.5.0`、`@nuxt/kit@^4.0.0` | momei 侧均已满足 |
| 运行时依赖 | `reka-ui@2.10.4`、`@lucide/vue@^1.48.0`、`@tanstack/vue-table@9.2.4`、`@internationalized/date@3.12.4` | 由 caomei-ui 自带；**momei 若在自身模板中直接使用 `@lucide/vue` 图标，须在 momei 侧显式声明该依赖**（pnpm 严格 node_modules 不允许直接引用传递依赖） |
| 版本策略 | 迁移期锁定精确版本；**迁移期已于 2026-11-09 结束**，自 1.2.0 起改用 `^1.2.0` 并交回 Dependabot 常规更新（§3.12），升级平稳性由上游回归 + 本仓质量门保证 | 库侧「版本与兼容策略」明示 0.x **不承诺**语义化兼容，`minor` 可含破坏性变更（`styles.css → theme.css` 即为例证）；每次升级须先读目标版本 `BREAKING CHANGES` 并重跑该批回归，不得静默升级。**2026-10-13 补强**：精确锁定并不阻止依赖机器人在精确值上继续抬版（`0.3.0 → 0.5.0 → 0.6.0` 即由此发生），迁移收尾前须为 `caomei-ui` 配置 Dependabot `ignore` 或改走人工升级路径，见 §3.8 |
| 消费前提 | 产物保留逐模块 CSS import，**裸 Node ESM 不能直接 `import` 包根**（`ERR_UNKNOWN_FILE_EXTENSION: .css`） | momei 走 Nuxt / Vite 打包器，满足前提；momei 侧任何 Node 脚本不得直接 import `caomei-ui` 包根 |
| 本地联调 | `"caomei-ui": "file:../caomei-ui"` | 仅在需要使用未发布改动时启用；切换后需重跑 `pnpm install`（`file:` 为硬链接，重建后须重装）；**该形态不得进入提交** |

### 3.6 上游 0.2.0 变更基线与影响（2026-09-22）

`caomei-ui@0.2.0` 覆盖库侧 Phase 11（组件样式按需化与能力增强）的代码改动，含一处**破坏性包形态变更**。库侧明细以 caomei-ui 的 [CHANGELOG](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/CHANGELOG.md) 与[发布指南 §9 包形态与兼容性](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/guide/release.md)为唯一事实源；下表只列**对本方案有影响**的项，momei 侧结论与动作以本方案为准。

| 0.2.0 变更 | 事实（momei 侧实测 / 库侧披露） | 对本方案的影响 |
| :--- | :--- | :--- |
| **样式入口破坏性变更** | 移除 `./styles.css`，改为 `./theme.css`（基础层：tokens + 暗色 + `.caomei-root` + 品牌预设；实测 5,880 B / gzip 1,089 B）；组件样式改逐模块产出（`unbundle + css.inject`，约 73 个组件 CSS；`dist/` 下共 75 个 CSS，含基础层与图标样式），由打包器 tree-shaking 按需丢弃 | §5.1 接入面、§5.7 层叠决策、§8.4.1 包体口径需按新形态改写；**并存期 `keyCss` 膨胀前提消失**——原 +15.3KB gzip 来自单体 167,585 B 样式，现仅基础层约 1KB gzip，组件样式随消费方 chunk 归属（`keyCss` 口径已复测澄清，见 §8.4.1） |
| **Nuxt 模块语义调整** | `injectStyles` 由注入 `styles.css` 改为注入 `theme.css`（基础层）；模块选项面（`prefix` / `darkMode` / `injectStyles` / `theme`）不变 | momei 的 `caomeiUI: { injectStyles: true }` 无需改配置即可继续工作，但注入物变为基础层；**注入点须唯一**（模块 / resolver / 显式 import 不可重复注入），见 §5.7 约束 3 |
| **组件能力增强（库侧 M3）** | `CaomeiSelectGroup`（Select 分组选项）；Tag `selectable` + `selected`；Badge `offset`；DropdownMenu `model` 支持嵌套子菜单（≤3 层）+ 逐条目 class；ButtonGroup / SplitButton `role="group"` + `groupLabel`；AutoComplete `strict` | §6.1 能力面与 §6.3 差异清单同步：原「库侧未实现、momei 零用量」的 `Menu` 子菜单已交付；AutoComplete `strict` 为差异 #1（Select `filter` → AutoComplete）提供了保持原「自由文本不写入模型」语义的手段 |
| **样式治理（库侧 M2）** | 尺寸档位选择器归一为 `:where()`（特异性降为 0，默认值由基类 `var(…, fallback)` 消费）；触发器收敛为库内包装组件并启用 `unstyled`；同规则重复声明清理 + 机检守卫 | `:where()` 降低了库侧尺寸档位特异性，momei 侧选择器覆盖更易生效；但定制仍优先走 `--caomei-*` token（见 §5.7 约束 1） |
| **质量装置（库侧 M3-5 / M4）** | 计算样式取证装置（`capture:styles` + 冻结基线）与组件级 a11y 审计（axe-core，含例外清单）入库并接入库侧周期回归 | 与 momei §8.2 三层回归的「计算样式 / 截图」层同源，方法可借鉴；**不替代** momei 侧自建三层回归的强制要求 |
| **组件清单** | 自动导入组件由 78 → **79**（新增 `CaomeiSelectGroup`）；包根导出 88 项 | §5.1 的「组件清单 77 项」口径更新为 79 |
| **0.x 兼容策略** | 库侧新增「版本与兼容策略」页：0.x **不承诺**语义化兼容；破坏性变更在 CHANGELOG 与发布指南披露；建议下游**精确锁定**并升级后复跑 typecheck / build | §5.6 的精确锁定策略由库侧策略背书；每次升级必须重跑该批回归 |

**momei 侧由此产生的动作**（登记到第六十七阶段接入基座主线）：把已落地的 `caomei-ui@0.1.0` 基座**重锚到 0.2.0**——升级依赖、确认 `injectStyles` 注入物为 `theme.css`、复测 `pnpm test:perf:budget` 的 `keyCss` 并按 §8.4.1 回落并存期配额。**该动作须在 B0b 视觉基线采集之前完成**，以免基线建立在 0.1.0 形态上。**已于 2026-09-24 完成**（第六十七阶段 M1b，验证见 [回归记录](../../reports/regression/archive/2026-09-20-to-2026-09-25-phase67-migration.md) M1b 节）。

### 3.7 上游 0.3.0 变更基线与影响

`caomei-ui@0.3.0` 已于 2026-09-24 发布（npm `dist-tags.latest = 0.3.0`），**无 `BREAKING CHANGES`**。库侧明细以 caomei-ui 的 [CHANGELOG](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/CHANGELOG.md) 与[发布指南 §9 包形态与兼容性](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/guide/release.md)为唯一事实源；下表只列**对本方案有影响**的项，momei 侧结论与动作以本方案为准。

| 0.3.0 变更 | 事实（上游披露 / momei 侧实测） | 对本方案的影响 |
| :--- | :--- | :--- |
| **包形态** | 无破坏性变更；exports 面（`.` / `./nuxt` / `./resolver` / `./theme.css` / `./package.json`）与 deps / peerDeps 与 `0.2.0` 完全一致 | 不需重定样式入口、不需重定 `injectStyles` 唯一性口径（§5.7 约束 3 继续有效）；升级风险显著低于 `0.1.0 → 0.2.0` 的重锚 |
| **DataTable 能力增强** | 可折叠分组、多列排序与降序优先、行展开、行分组 | **0.3.0 已交付、momei 零用量**（`expandableRows` / `rowGroup` / `multiSort` / `collapsedRowGroups` 全库检索零命中）；§6 的映射与差异清单同步为该口径，不产生迁移收益、不构成阻塞 |
| **TagsInput 新组件** | 上游组件页标注「稳定」 | momei 零用量（全库检索零命中）；§5.1 的组件清单已按 `0.3.0` 重数为 **80 项**（`79 + TagsInput`，2026-09-26，第六十八阶段条目 1） |

其余 `0.3.0` 变更（docs 类 5 项与文档站导航栏 768–959px 横向溢出修复）经核对属库侧文档面，对 momei 接入面无影响、无动作。

**momei 侧由此产生的动作**：`0.3.0` 升级（含组件清单按 `0.3.0` 重数、`keyCss` 口径复测，见 §8.4.1）**已于 2026-09-26 完成**（第六十八阶段条目 1）——升级前已读 `0.3.0` `CHANGELOG` 确认无 `BREAKING CHANGES`；`package.json` / `pnpm-lock.yaml` 精确锁定 `0.3.0`；视觉回归 10/10、定向单测 25/25 与试点页 E2E 7/7 通过；`keyCss` 实测 60,896 字节（口径澄清见 §8.4.1）；组件消费清单按 `0.3.0` 重数仍为 B2 试点 5 族 8 处。验证见 [回归记录归档分片](../../reports/regression/archive/2026-09-26-phase68-item1-upgrade-030.md)。

### 3.8 上游 0.4.0~0.6.0 变更基线与目标依赖漂移收口（2026-10-13）

第六十八阶段条目 1 完成后，`caomei-ui` 经两次 Dependabot 单包升级再次抬版（`0.3.0 → 0.5.0`，2026-10-06；`0.5.0 → 0.6.0`，2026-10-11），两次提交只改 `package.json` / `pnpm-lock.yaml`，未按 §5.6 的升级纪律留阅读记录与复测，本文档与规划文档也仍停在 `0.3.0` 口径。本节的收口动作与证据见 [回归记录归档分片](../../reports/regression/archive/2026-10-13-phase68-caomei-drift-060.md)；此处只落 momei 侧结论。库侧明细仍以 caomei-ui 的 [CHANGELOG](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/CHANGELOG.md) 与[发布指南 §9 包形态与兼容性](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/guide/release.md)为唯一事实源。

| 项 | 事实（上游披露 / momei 侧实测） | 对本方案的影响 |
| :--- | :--- | :--- |
| **BREAKING CHANGES** | `0.4.0` / `0.5.0` / `0.6.0` 三段 `CHANGELOG` 均**无** `BREAKING CHANGES`；exports 面与 `0.3.0` 一致 | 不需重定样式入口、不需重定 `injectStyles` 唯一性口径（§5.7 约束 3 继续有效） |
| **主题 token 取值** | `src/styles/theme.css` 的 `v0.3.0 → v0.6.0` 差异仅选择器 `:root` → `:root, [data-preset='minimal']` 与注释（既有默认预设正式命名为「极简」），**无 token 值增删改**；`presets/*.css` 未变 | §5.2 的桥接映射与「不启用 `data-preset='momei'`」决策不受影响；缺省渲染与 `0.3.0` 逐值一致（视觉回归零像素差异佐证） |
| **基础层字节变化** | 新增 `@import './field-shell.css'`（0.4.0「抽离字段外壳共享样式层并迁移 4 组件」），基础层 5,880 B / gzip 1,089 B → **9,492 B / gzip 1,719 B** | 该层是 `keyCss` 唯一的 caomei-ui 贡献来源；`keyCss` 实测 60,896 → **61,311 B**（+415 B），未越 70KB 配额，见 §8.4.1 |
| **组件清单** | 自动导入组件 `80 → 81` 项，唯一新增为 `0.5.0` 的 `CaomeiRichTextEditor`（momei 零用量） | §5.1 的组件清单口径更新为 **81 项** |
| **上游缺口闭合** | `0.4.0` 交付 Button `iconOnly`、DataTable `--caomei-data-table-pagination-justify` token、Select 触发器 `#value` 插槽，正好闭合 [上游反馈清单](./2026-09-25-caomei-ui-upstream-feedback.md) 的 1.3 / 1.4 / 1.5（三项均标为「真实缺口」） | §5.5 / §6 的行内补丁建议（本地图标按钮类、分页对齐选择器覆盖）不再是必需项；B2 剩余页应改按库侧原生能力与 `0.6.0` 口径引用依据指针 |
| **其余变更面** | 0.4.0 soft 变体底色 8%、选择器拼写修正、字段外壳归一；0.5.0 浮层 z-index 语义门禁、模态内浮层层级修正；0.6.0 DataTable 排序指示条常驻占位、组件背景色与阴影更新、Tabs 与 a11y 修正 | 均为库侧能力增强与缺陷修正，momei 当前消费面（试点 5 族）零命中；第六十九阶段处理浮层时需按 `0.6.0` 的 z-index / 层级契约复核 |

**升级纪律补强**：精确锁定只能固定声明值，**不能阻止依赖机器人在精确值上继续抬版**（本次即 `0.3.0 → 0.5.0 → 0.6.0`）。**已上收（2026-11-01）**：为 `caomei-ui` 在 `.github/dependabot.yml` 配置 `ignore`（或改为人工升级）列为第六十九阶段条目 1 的执行范围，使「读 `BREAKING CHANGES` + 重跑该批回归」成为唯一入口；该动作不再作为收尾延后项。

### 3.9 上游 0.7.0 升级基线与影响（2026-10-24）

`caomei-ui@0.7.0` 于 2026-10-20 发布，2026-10-24 由维护批次升级并完成升级纪律要求的复测。事实与影响：

| 项 | 事实（上游披露 / momei 侧实测） | 对本方案的影响 |
| :--- | :--- | :--- |
| **BREAKING CHANGES** | locale 内建语言改为「预注册 + 按需子路径」：包根只保留 `zh-CN` / `en-US`；`zh-TW` / `ja-JP` / `ko-KR` / `es-ES` / `fr-FR` / `de-DE` / `ru-RU` / `pt-BR` 须经 `caomei-ui/locale/<code>` 子路径引入并 `registerLocale()`；`caomeiLocales` 变为**已注册表**，未注册语言回落 `zh-CN` 并在非生产环境告警 | momei 当前未调用 `provideLocale` / `CaomeiConfigProvider`，组件内建文案本就回落 `zh-CN` → **升级本身不产生行为变化**；将来接线时须注册在用的 `zh-TW` / `ja-JP` / `ko-KR` 三个语种 |
| **exports 面** | 新增 `./locale/{de-de,es-es,fr-fr,ja-jp,ko-kr,pt-br,ru-ru,zh-tw}`；`.` / `./nuxt` / `./resolver` / `./theme.css` 不变 | 接入面与样式入口无变化，不需重定 `injectStyles` 唯一性口径 |
| **依赖** | `reka-ui@2.10.4` / `@tanstack/vue-table@9.2.4` / `@internationalized/date@3.12.4` / `@vavt/cm-extension@2.0.0` 与 0.6.0 时期已解析版本**完全一致**；新增 optional peer `echarts@^6` / `vue-echarts@^8`（Chart 按需加载） | 锁文件只有 `caomei-ui` 一条变更，无传递依赖漂移；Chart 不消费则不安装 peer |
| **基础层** | `dist/styles/index.css` 与 `0.6.0` **sha256 完全相同**（9,492 B） | `keyCss` 贡献 0 |
| **已消费组件** | button / select / auto-complete / data-table / tag / badge / switch / checkbox / textarea / input / input-group / avatar / tabs 的运行时 JS/CSS **零变化**（`FileUpload` 为 PrimeVue 侧用法，caomei 侧零用量）（仅 `.d.ts` 类型文件差异） | 视觉基线层 16/16 零差异；parity 侧无版本相关漂移（唯一失败项在 0.6.0 上复现同数值，见下） |
| **组件清单** | 自动导入组件 `81 → 95` 项（+14）：`CaomeiAlert`、`CaomeiChart`、`CaomeiTooltip`（含 Trigger/Content/Arrow/Provider）、`CaomeiMenu` / `CaomeiSubMenu` / `CaomeiMenuItem`、`CaomeiBreadcrumb` / `CaomeiBreadcrumbItem`、`CaomeiRow`、`CaomeiCol` | §5.1 口径更新为 **95 项**；第六十九阶段的浮层批次可直接用 `CaomeiTooltip` 承接 `v-tooltip`，`Menu` / `Breadcrumb` 可用于 B4 导航 |
| **其余变更面** | 修复 769–1023px 响应式空档；抽取 `warnDev` 共享工具；`Message` / `ButtonGroup` / `RichTextEditor` 样式哈希变化（momei 零消费） | 门禁截图为 1440×900，不受响应式修复影响 |

**验证（2026-10-24）**: `pnpm typecheck` 0 error；`pnpm lint` 0 error（8 warning 均为既有）；定向 87 用例通过；`pnpm test:visual` **16/16**（14 张截图 + 2 条 token 断言）；`pnpm test:visual:parity` **33/34**（唯一失败 `admin-marketing-form-dialog-light` 为**升级前既有漂移**——实测差异 128,174px / 9.89%、按允许清单扣减后未归因 114,174px / 8.81%；在 `0.6.0` 上复跑得到完全相同的数值与超差区域，弹窗宽度 680→543，已登记 backlog 待重采参考态并归因；**2026-10-28 已闭环**：根因为页面 scoped 的 `&__dialog` 对 teleport 浮层失效（非参考态漂移、与版本无关），改用 `:style` 归位并按实测重登记允许清单，见[偏差处置表](./visual-parity-deviation-register.md)与 backlog；证据见本地 `artifacts/review-gate/2026-10-24-caomei-ui-070-parity-*.json`（按仓库约定不入库））；`pnpm test:perf:budget:strict` 通过（`keyCss` 59.84KB / 70KB，未反弹；0.7.0 批次复测口径，与 0.6.0 批次的 61,311 B 差 35 B 未逐项归因）。

**有意未做（延后）**: 接入 `CaomeiConfigProvider` + `registerLocale` 让后台内建文案跟随应用语言——属功能变更（ja-JP / ko-KR / zh-TW 的后台文案会从 `zh-CN` 变为本语种），登记为第六十九阶段切片，不混入版本升级批次。

### 3.10 上游 1.0.0-rc.1 升级基线与影响（2026-11-01）

`caomei-ui@1.0.0-rc.1` 于 2026-10-30 发布（`dist-tags.next`；`latest` 仍为 `0.7.0`）。按用户 2026-11-01 的硬要求，本仓目标基线提升到 `1.0.0-rc.1` 及以上，由第六十九阶段条目 1 执行升级。事实核对口径：`npm pack` 取 0.7.0 与 rc.1 产物逐项对比 + 上游 `CHANGELOG` 阅读（库侧明细以上游 [CHANGELOG](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/CHANGELOG.md) 为唯一事实源，本表只列对本方案有影响的项）。

| 1.0.0-rc.1 变更 | 事实（上游披露 / momei 侧实测） | 对本方案的影响 |
| :--- | :--- | :--- |
| **BREAKING CHANGES** | `CHANGELOG` **无 💥 段**，未声明破坏性变更；`0.7.0 → 1.0.0-rc.1` 的 major 跳变对应「1.0 稳定化」而非形态破坏 | 不需重定接入面；但**不得**据此判定「零视觉差异」——见下方 token 与体积行 |
| **engines** | `node >= 22`（`0.7.0` 为 `>= 20`） | 本仓 `engines.node = 24.x`、CI 为 `lts/*`，满足；CI 若固定到 `< 22` 须先升级 |
| **包形态** | exports 面与 0.7.0 完全一致（`.` / `./nuxt` / `./resolver` / `./theme.css` / 8 个 `./locale/<code>` / `./package.json`）；`caomei-ui/nuxt` 模块产物**逐字相同**（`diff` 空）；运行时依赖（`reka-ui@2.10.4` / `@lucide/vue@^1.48.0` / `@tanstack/vue-table@9.2.4` / `@internationalized/date@3.12.4` / `@vavt/cm-extension@^2.0.0`）与 0.7.0 一致 | 无接入面变化、无锁文件传递依赖漂移；`injectStyles` 唯一性口径（§5.7 约束 3）继续有效 |
| **token 面** | 基础层 token 由 68 增至 **74**（按 `--caomei-*:` 唯一声明计数）：新增 `--caomei-color-{primary,success,warning,danger,neutral}-text` 与 `--caomei-color-control-border`；**无重命名、无删除**，既有 token 值不变 | 桥接**不会失效**，但必须补接 6 个新角色；不补则浅色态状态文字与控件边界回落库默认（与 momei 主题脱钩，用户换主色后不同步）。注意 `-primary-text` 必须跟随运行时主色（见结论 2） |
| **消费面变化** | 20 余组件改消费 `-text` 角色（tag / badge / message / button / select / data-table / stepper / tabs / toast / breadcrumb / float-label / confirm-dialog / data-view / auto-complete / file-upload / multi-select / dropdown-menu 等）；Button（secondary / outline）的 `border-color` 由 `-color-border` 改为 `-color-control-border` | **静态外观变更**：迁移页的按钮 / 输入 / 选择器边框变深（浅色默认 `#8a8b8d`）；浅色态 Tag / Message 的状态文字改深档。这是本批必须重采基线的原因 |
| **对比度修复（承接 #12）** | 上游以 `-text` 角色取代「tone 直接当文字 / 边框色」，`tag` 组件样式注释明示 8% soft 底在 6 预设 × 明暗下均 ≥ 4.5:1；tone 仅用于 soft 底色 | **由上游角色承接 backlog 短期候选 #12**，但上游保证只在其默认 token 值下成立——momei 用 Aura 色板覆盖 `-text` 后须**实测** soft 8% 底对比度（light / dark 均 ≥ 4.5）才算闭合；原方案「把 tone 改 light `-700` / dark `-400`」作废（改 tone 会连带动 soft 底色，反而偏离上游契约） |
| **行为修复** | `DataTable` 横向滚动容器键盘可达；行选择全选作用域与 `lazy` 页内状态 | 15 条已迁移列表路由需定向回归（选择语义 / 分页 / 键盘可达） |
| **交互变化** | Button 新增 hover / active 状态反馈（`transition` 增 `color`） | 静态截图不受影响；若后续补交互态基线须按新契约采集 |
| **基础层体积** | `dist/styles/index.css` 9,492 B → **20,595 B**；gzip 1,683 B → **2,824 B**。增量来源：`forest` / `ink` / `sakura` 三套新设计预设（每套 light + dark + auto ≈ 2.8 KB raw）与 6 个新角色 | `keyCss` 预判 **+750 B（按 0.6.0 批次约 0.66 的合并压缩收益折算）~ +1,141 B（无合并收益上界，即基础层 gzip 增量）**（现 61,311 B / 70 KB 配额，不越线）；三套未消费预设对每个下游是纯负担，**拟登记**为上游可反馈项（截至 2026-11-01 尚未入清单） |
| **组件清单** | 自动导入组件仍 **95 项**，与 0.7.0 逐项一致（`dist/nuxt/components.js` 的 `caomeiComponents` 对比为空） | §5.1 的清单口径不变 |
| **locale** | 子路径清单与 0.7.0 一致（`zh-tw` / `ja-jp` / `ko-kr` / `es-es` / `fr-fr` / `de-de` / `ru-ru` / `pt-br`），预注册仍为 `zh-CN` / `en-US` | 第六十九阶段条目 3 的接线方式不变（§5.4 / §5.6） |

**momei 侧结论**：

1. **升级不是「复跑即绿」批次**。与 `0.7.0`（基础层 sha256 与 `0.6.0` 相同、已消费组件运行时零变化）不同，rc.1 同时改了 token 消费面与基础层体积，因此条目 1 必须**重采 18 条 `test:visual` 用例（14 张截图 + 2 条桥接 + 2 条对比度契约；立项时口径为 16 条，实测已增至 18）+ 重校准 34 条 parity 允许清单**，并把「控件边界深于 PrimeVue 并存观感」登记为有意偏差，禁止以放宽阈值代替归因。
2. **桥接扩展口径**：`-text` 按模式感知接线——**`primary` 取 `var(--p-primary-700)`（dark `var(--p-primary-400)`）**，因为本仓主色由用户在运行时配置、`--p-primary-*` 由 `composables/use-theme.ts` 动态生成，写死 Aura 静态蓝 `--p-blue-700` 会让用户换主色后状态文字仍为蓝色；`danger` 取 `--p-red-700` / `-400`；`success` / `warning` 取 `--p-{green,orange}-800` / `-400`（`-700` 在 8% soft 底上仅约 4.68 / 4.78，落到 `bg-elevated` 即跌破 4.5；`-800` 与上游同档，且该色板由 PrimeVue 运行期注入，静态产物 grep 不到）；`neutral` **不得**复用 tone（`--p-text-muted-color`），改写 `color-mix(in srgb, var(--p-text-color) 85%, var(--p-surface-card))`——tone == text 正是 rc.1 要拆开的形态（实测仅 4.26），派生值则随主题自适应。暗色用 `html:root.dark` 后排块（特异性 `0,2,1`）压过库侧 `:is(.dark, …)`（`0,1,0`）与桥接自身的 `html:root`（`0,1,1`）——**该压制结论按 0.7.0 选择器形态推断，rc.1 新增三套预设后的选择器集合未逐条核对，以条目 1 的契约测试（light / dark 计算值断言）为准**。`--caomei-color-control-border` **不桥接**，采用上游 3:1 默认（用户 2026-11-01 决策），避免把控件可达性缺口继续顺延到 B4。
3. **版本锁定**：精确锁定 `1.0.0-rc.1`，预发布通道**不写范围**（`^` / `>=` 会同时跨 rc 与 GA）；`1.0.0` GA 发布后按同一升级纪律另立批次。精确锁定不拦机器人，故 `dependabot.yml` 的 `ignore` 列为条目 1 的执行范围（§3.8 / §5.6）。
4. **轨迹重切**：2026-11-01 复算的剩余迁移面为 PrimeVue `1,161 处 / 146 文件`、浮层族并集约 `100 文件`（生产文件口径，排除 `*.test.ts`）、`primeicons 556 处 / 142 文件`；原 69 / 70 两段无法覆盖，故重切为 69–71 三段（67 / 68 归档结论不变，总跨度 67–71）；依据与批次表见 §7。

> 说明：本节此前的「目标基线 / 预判」写于立项时；**实际取值以本小节实测结论与 `styles/main.scss` 为准**。

**实测结论（2026-11-01，第六十九阶段条目 1 完成）**：升级已落地，`package.json` / `pnpm-lock.yaml` 精确锁定 `1.0.0-rc.1`（无 `file:` 形态），锁文件仅 `caomei-ui` 一条包记录变更（安装时被顺带重解析的 `tslib@2.9.1` 已手工还原，避免无关 churn）。

| 验证项 | 实测 | 结论 |
| :--- | :--- | :--- |
| 视觉基线层 | `pnpm test:visual` **18/18**（14 条截图 + 2 条桥接契约 + 2 条对比度契约）；基线更新 10 张（5 个已迁移路由 × 2 主题），2 个未迁移页零差异；逐页差异 656 ~ 3,840px（0.051% ~ 1.129%，阈值 0 逐像素口径，线状占比 0.80–0.99） | 通过，差异归因到两个新角色 |
| 门禁层 parity | **34/34**；`control-border` 使控件边框整体变深，**33/34 条**带内差异变化（仅 `admin-marketing-overview-dark` 未变，28 条超出 225px 噪声带），已按同一次运行的实测值全量重校准（声明值 = 实测）；`admin-users-list-light` 的区域 0 / 1 几何重叠一并消除；复跑残差 ≤ 225px（0.017%，运行间渲染噪声） | 通过，增长已登记 |
| 归因探针 | link-governance：控件边界 8,187 / 8,190px、状态文字 0；ai-tasks：控件边界 3,416px、状态文字 251 / 259px | 增量全部来自本批两个 token 角色 |
| 包体 | `keyCss` **62,382 B（60.92KiB）/ 70KB**（较 0.7.0 批次 61,276 B **+1,106 B**，较 0.6.0 批次 +1,071 B），落在预判区间；`coreEntryJs` 341,231 B / 360KB；`maxAsyncChunkJs` 55,914 B / 130KB；`prIncrementJs` 4,223 B / 20KB | 通过，`keyCss` 增量归因到基础层 |
| 对比度（soft 8% 底，内容面 / 次级面） | 浅色 primary 8.72 / 8.08、success 6.66 / 6.17、warning 6.74 / 6.24、danger 5.83 / 5.40、neutral 10.36 / 9.60；暗色 8.21 / 7.44、9.75 / 8.85、7.68 / 6.99、6.43 / 5.88、11.38 / 10.34 | 全部 ≥ 4.5，**闭合 backlog 短期候选 #12** |
| 质量门 | `typecheck` 0 / `lint` 0 error / `lint:css` 通过；定向单测 **70/70**（含新增版本锁定守卫） | 通过 |

未归因项：`coreEntryJs` 相对 0.3.0 基线口径 +4,223 B 未逐项归因（rc.1 的组件 JS 仅 `data-table` +883 B，属路由 chunk，不构成入口增量；`prIncrementJs` 4,223 B 即该差值的门禁口径），保留为观察项。三套新增预设无条件进入基础层**尚未登记**到上游反馈清单，列为候选。`DataTable` 两处上游修复的运行时行为回归（键盘可达、全选 / lazy 语义）未在本批执行，转第七十一阶段全量 E2E。

### 3.11 上游 1.0.0 GA 基线（2026-11-03 实测，第七十阶段条目 1a）

`caomei-ui@1.0.0` 于 **2026-11-02** 发布，`dist-tags.latest` 由 `0.7.0` 切换为 `1.0.0`（`next` 仍指向 `1.0.0-rc.1`）。§3.10 结论 3 约定「GA 发布后按同一升级纪律另立批次」，故在第七十阶段开工基座内执行升级。

**实测口径**：`npm pack` 分别取 `1.0.0` 与 `1.0.0-rc.1` 产物，解包后 `diff -rq` 全量比对（两版本均为 432 个文件）。

| 类别 | 差异 |
| :--- | :--- |
| `.js` / `.mjs` / `.css` / `.vue` | **零差异**（全量 `diff -rq` 无命中） |
| `dist/styles/index.css` | 20,595 B，sha256 `ac48aa0b…2591e0` **两版本一致** |
| `package.json` | 仅 `version` 字段 `1.0.0-rc.1` → `1.0.0` |
| README（中 / 英） | 版本叙事更新（`latest` 指向 `1.0.0`、1.x 语义化兼容承诺与发布通道说明） |
| `.d.ts`（28 个） | 仅**成员顺序**变化：27 个文件在按行排序后逐文件相等，`data-table.vue.d.ts` 的差异是单行 emit 联合类型内部顺序（排序后仍不等）；成员集合与签名无增删 |

**结论**：

1. **零运行时影响**：GA 与 rc.1 的执行期产物逐字节一致，视觉、行为、包体与 token 面均无变化；升级不构成「非静默批次」，但当时**仍须**走人工批准入口（`APPROVED_VERSIONS` + 独立提交）并复跑 `test:visual` / `test:visual:parity` / `keyCss` 留证，不得以「无差异」为由跳过纪律（§3.8 / §5.6）。该人工入口已于 2026-11-14 退役，见 §3.12。
2. **`.d.ts` 顺序变化对 `vue-tsc` 无影响**：类型成员集合与签名未变，仅生成顺序不同；条目 1a 以 `pnpm typecheck` 全量通过为验收。
3. **对本阶段的影响**：条目 1c 的参考态采集必须在 GA 升级**之后**执行，使参考态 = 「迁移前源码 + 目标依赖」，避免升级与页面迁移两个变量叠加在同一批视觉归因上。
4. **`latest` 语义变化**：当时依赖声明为精确版本、`dependabot.yml` 的 `ignore`（`>=1.0.0-rc.2`）拦住机器人抬版；该策略已于 2026-11-14 撤销，现按常规依赖由 Dependabot 更新（§3.12）。

**实测结论（2026-11-03，第七十阶段条目 1a 完成）**：

| 验证项 | 实测 | 结论 |
| :--- | :--- | :--- |
| 锁定与安装 | `package.json` / 锁文件均为 `1.0.0`；`pnpm install --frozen-lockfile` 通过（2719 entries supply-chain policy）；`node_modules/caomei-ui` 与 GA tarball `diff -rq` 为空 | 通过 |
| 锁文件改动面 | `pnpm-lock.yaml` **5 处（+5/−5）**（importer specifier / version、package 键 + integrity、snapshot 键）；`pnpm add` 顺带重解析的 `electron-to-chromium` / `node-releases` / `rollup@4.66.0` 已手工还原 | 通过，无无关漂移 |
| 视觉基线层 | `pnpm test:visual` **18/18**，零差异 | 通过 |
| 门禁层 parity | `pnpm test:visual:parity` **34/34**，未归因差异 0 | 通过 |
| 包体 | `keyCss` **61.79KB / 70KB**、`coreEntryJs` **357.41KB / 360KB**、`maxAsyncChunkJs` **55.45KB / 130KB**、`prIncrementJs` **0.00KB / 20KB** | 通过，零变化 |
| 质量门 | `typecheck` 0 / `lint` 0 error / 版本守护单测 2/2 / `pnpm test` 580 files、5,142 passed、1 skipped | 通过 |

未覆盖边界：`.d.ts` 顺序变化未做逐 prop 语义比对（判据为成员集合一致 + 全量 `typecheck`）；E2E 未重跑（无业务 / 样式改动，运行时产物逐字节一致）。证据见回归记录 2026-11-03「第七十阶段条目 1a」窗口。

### 3.12 1.2.0 升级与退出人工升级通道（2026-11-14）

PrimeVue 于 2026-11-09 卸载后 `caomei-ui` 成为唯一组件库，迁移期结束；维护批次把依赖由 `1.0.0` 升到 `1.2.0`，同时撤销「人工升级」通道，恢复与其他依赖一致的 Dependabot 常规更新。

**上游变更阅读（1.1.0 / 1.2.0）**：两版均无 `BREAKING CHANGES`。1.1.0 新增 `CaomeiForm` / `CaomeiFormItem` 组合层、`data-density="touch"` 移动端密度轴（未设置属性时逐值不变）、`--caomei-hit-target-min`（24px）与关闭 / 清空类按钮的不可见命中区（视觉盒不变）。1.2.0 新增 `DatePicker` 的 `selectionMode="range"`、Toast 逐语气覆盖钩子（缺省回退全局 token，未覆盖时零变化）与 DataTable 密度 / 选择列钩子（默认值等于现值）。

**API 差分（tarball 逐文件比对）**：

| 面 | 变化 |
| :--- | :--- |
| 组件 | 新增 `CaomeiForm` / `CaomeiFormItem`；无组件移除 |
| props | **0 个移除**；唯一新增为 `date-picker.selectionMode`（`v-model` 静态类型扩为 `Date \| [Date, Date] \| null`） |
| 导出 | 仅新增 `CaomeiForm` / `CaomeiFormItem`；`useToast` / `useConfirm` / `useLocale` / `registerLocale` 签名不变 |
| token | 仅新增 `--caomei-hit-target-min`；无移除；`dist/styles/index.css` 20,595 → 21,225 B（+630 B） |
| 依赖 / peer | 与 `1.0.0` 完全一致（`reka-ui 2.10.4` 等）；`@lucide/vue ^1.48.0` 由现仓 `^1.70.0` 满足；`node >=22` 满足 |

**实测（本仓，node 24.22.1）**：

| 验证项 | 实测 | 结论 |
| :--- | :--- | :--- |
| 安装 | `pnpm add caomei-ui@1.2.0` 后 `--frozen-lockfile` 通过；锁文件仅 2 处版本行变化 | 通过 |
| `typecheck` | 0 error | 通过 |
| `build` | success（2m15s） | 通过 |
| 包体 | `coreEntryJs` 280.63 → **280.85** / 335 KB（+0.22 KB）、`keyCss` 59.12 → **59.41** / 62 KB（+0.29 KB）、`maxAsyncChunkJs` 92.79 / 130 KB 不变、`prIncrementJs` 0.22 KB / 20 KB | 通过 |
| 视觉基线层 | `pnpm test:visual` **32/32** | 通过 |
| 门禁层 parity | `pnpm test:visual:parity` **83/83**，残差与升级前同序（`post-detail` 32px / 803px 头像区） | 通过 |
| 全量单测 | `pnpm test` 608 文件通过 / 1 跳过（共 609）、5,451 例通过 / 1 跳过（共 5,452；版本守护 2 例随文件退役） | 通过 |

**通道变更**：删除 `.github/dependabot.yml` 的 `caomei-ui` `ignore`，并把 `tests/modules/caomei-ui-version-pin.test.ts`（精确锁定 + `APPROVED_VERSIONS` 守卫）一并退役——该守卫的语义是「禁止自动升级」，与「交回 Dependabot」互斥；版本稳定性改由上游回归 + 本仓质量门承接。依赖声明改为 `^1.2.0`。

**未覆盖边界**：1.1.0 / 1.2.0 新增能力（Form 组合层、DatePicker range、Toast 逐语气钩子、`data-density`）本批只做升级、不做采纳，按需另立切片；`caomei-hit-target` 引入的 `position: relative` 对「子元素绝对定位依赖外层定位上下文」的页面存在潜在影响，当前 83 条 parity 与 32 条基线未见差异。

### 3.13 1.4.0 升级与三段视觉契约回归（2026-11-22）

`caomei-ui@1.4.0` 于 2026-11-21 发布；本仓在维护批次内由 `^1.3.0` 升到 `^1.4.0`，按 §3.8 / §5.6 的升级纪律完成上游阅读、API 差分、包体与三段视觉回归。1.x 语义化策略下 `1.4.0` 无 `BREAKING CHANGES`，exports 面与 1.3.0 逐键一致（13 键），无导出 / prop 移除。

**上游变更阅读（tarball 逐文件比对）**：

| 面 | 1.3.0 → 1.4.0 变化 | 对本仓的影响 |
| :--- | :--- | :--- |
| 组件清单 | 自动导入组件 **97 → 116**（+19）：`ActionSheet` / `BackTop` / `Cell` / `CellGroup` / `Cascader` / `Descriptions` / `DescriptionsItem` / `Empty` / `InputOtp` / `Popconfirm` / `Rating` / `Result` / `Tabbar` / `TabbarItem` / `Timeline` / `TimelineItem` / `TimePicker` / `Transfer` / `TooltipText` | 均为 `Caomei*` 前缀，与本地组件无同名冲突；本批不采纳新组件 |
| 依赖 | `@tanstack/vue-table` **9.2.4 → 9.3.1**；其余运行时依赖与 peer 不变 | 锁文件仅 `caomei-ui` / `table-core` / `vue-table` 三条变更，无无关漂移 |
| 基础层 | `dist/styles/index.css` 23,086 → **23,906 B**（+820 B）；新增 4 个 `--caomei-safe-area-*` token，无删除 / 改义 | `keyCss` 60.21KB / 62KB，未越线 |
| DataTable | 新增受控列可见性 / 列顺序 / 列宽、列宽拖拽手柄、固定表头与限高滚动、`selectAllScope`、`cellTooltips`；表头与默认单元格经 `CaomeiTooltipText` 包装 | 表头行高与逐格 DOM 有静态变化；本批不采纳受控列能力 |
| 溢出提示 | 新增 `CaomeiTooltipText` 溢出检测；Button / Tag / Dialog 关闭按钮 / Paginator / SplitButton / Toolbar 接入内建提示；Button 新增 `tooltip` 选项 | 默认开启，图标按钮在悬停 / 键盘聚焦时出现提示；静态截图只在提示展开时变化 |
| 浮层 a11y | Select / MultiSelect / AutoComplete / DropdownMenu / Popover / DatePicker / ColorPicker 展开态给背景兄弟节点补 `inert` + `aria-hidden` | 面板外元素在展开期间不可聚焦 / 不可点击；E2E 关键流与 admin 工作流已回归 |
| i18n / 移动端 | 数字与文件体积跟随注入语言格式化、日期组件 locale 跟随；固定定位件接入安全区与 `dvh` 回退 | 本仓已接 `CaomeiConfigProvider`，内建数字格式随语言变化；移动端安全区为新能力 |

**本仓必须修复的上游形态回归**：

1. **`CaomeiButton` 根节点变为 fragment**：1.4.0 用内建 `CaomeiPassthrough` 承载「有 / 无提示」两态，组件根不再是单个 `<button>`。Vue 无法把父组件的 scoped 属性下传到 fragment 根，`<button>` 只保留 caomei 自身 `data-v-*`，导致父级 scoped class 选择器（如 `.mobile-only`、`.remove-btn`、`.submit-btn`）**静默失效**——实测表头 `mobile-only` / `compact-admin-posts` 按钮在桌面端全部显示。全仓扫描后共 **35 个 class 选择器 / 25 个文件**（含 SCSS `&__` 嵌套产物），统一改为 `:deep()` 锚定祖先 scope 属性；`docs/design/ui.md` 同步补充该约束。
2. **`CaomeiTooltipText` 基线对齐改变行盒**：包装默认 `display: inline-block` + 基线对齐，表头行高 **32.59 → 35.69px**，表格与空态整体下推 3px。`styles/main.scss` 增加未分层 `.caomei-tooltip-text { vertical-align: top }`，保留 `scrollWidth` / `clientWidth` 溢出检测能力并把行高恢复为 1.3.0 值；`admin-comments-list` 明暗两态因此无需重采基线。
3. **`CaomeiButton__content` 改为单行截断契约**：`display: block` + `min-width: 0` + `max-width: 100%` + `white-space: nowrap` + `overflow: hidden`，按钮文本不再随 flex 收缩换行。主题画廊卡片页脚按钮的自然宽度成为列最小内容宽，卡片宽度 **188 → 200px**（+12px），`admin-theme-gallery-dialog` 明暗两态按实测重采基线；其余 32 条 `test:visual` 用例零差异。该变化属上游为「按钮文本截断 + 溢出提示」建立的契约，不做反向补偿。

**实测（本仓，Node 26.13.1）**：

| 验证项 | 实测 | 结论 |
| :--- | :--- | :--- |
| 安装与锁文件 | `pnpm add caomei-ui@1.4.0` 后 `--frozen-lockfile` 通过；锁文件 13 行变更，仅 `caomei-ui` / `@tanstack/{table-core,vue-table}` | 通过 |
| `typecheck` / `lint` / `lint:css` | 0 error（lint 10 + 3 既有 warning）；`lint:css` 通过 | 通过 |
| `build` | success（2m52s） | 通过 |
| 视觉基线层 | `pnpm test:visual` **32/32**（画廊 2 条按上述按钮契约重采） | 通过 |
| 门禁层 parity | `pnpm test:visual:parity` **82/83**；唯一失败 `user-settings-dark` 3199px / 0.247%（区域 80×120，`/settings` 头像），与本机 `TEST_MODE` 数据态差异同源，CI 复跑 83/83 | 通过（本机已知偏差） |
| 全量单测 | 638 文件通过 / 2 失败 / 1 跳过（共 641）、6061 例通过；2 例均为并发负载下的既有 flake（`marketing-campaign-list` loading 断言、`external-links` 统计弹窗 fetch 计数），逐文件孤立复跑 **28/28** 通过 | 通过（flake 已证伪） |
| E2E | `test:e2e:critical` **19/19**；`admin` + `admin-workflow` **246 passed / 3 flaky**（既有 `Frame load interrupted` 等） | 通过 |
| 包体 | `coreEntryJs` **291.63KB / 335KB**、`maxAsyncChunkJs` 92.56KB / 130KB、`keyCss` **60.21KB / 62KB**、`prIncrementJs` 11.01KB / 20KB | 通过 |

**未覆盖边界**：1.4.0 新增能力（受控列可见性 / 顺序 / 宽度、固定表头、`selectAllScope`、列宽拖拽、`allowEmptyValue`、新组件族、内建提示文案）本批只做升级、不做采纳；`cellTooltips` / 表头提示的悬停态未纳入静态基线；全量 E2E 未重跑（仅关键流 + admin 工作流），CI 为最终裁决。证据见本地 `artifacts/review-gate/2026-11-22-caomei-ui-1.4.0.md`（按仓库约定不入库）。

## 4. 目标与非目标

**目标**

1. 将 momei 全部 UI 组件从 PrimeVue 迁移到 caomei-ui，卸载 `primevue` / `@primevue/*` / `@primeuix/*` / `primeicons`，消除 PrimeUI 商业许可风险。
2. 图标体系从 `primeicons` 字符串类名迁移到 `@lucide/vue` 组件（品牌图标另定落点）。
3. 主题与样式从 `--p-*` token 体系迁移到 `--caomei-*` 语义 token，并以视觉基线证明观感等价。
4. 迁移完成后恢复组件库的许可证稳定与可审计性（源码可用、可本地打补丁）。

**非目标**

1. 不做与迁移无关的 UI 改版、交互重设计或设计语言调整。
2. 不引入 Tailwind 或新的 utility 框架。
3. 不迁移 `@primevue/forms`（零使用，直接移除）。
4. 评估阶段已结束，不再作为非目标；执行阶段按 §7 批次推进——第六十七阶段只做接入基座、视觉验证回归、全局 token 语义层与试点页，**不批量迁移页面**；全量视觉回归与包体对比属 B4 收尾。
5. 不处理其他下游仓库（caomei-auth / rss-impact-next 等）的迁移面，按 caomei-ui 既定顺序在 momei 闭环后评估。

## 5. 目标架构与接入方案

### 5.1 接入面

| 能力 | caomei-ui 落点 | momei 迁移动作 |
| :--- | :--- | :--- |
| 组件与 composables 自动导入 | `caomei-ui/nuxt` 模块（组件清单 **95** 项，0.7.0 口径 = 0.6.0 的 81 项 + 14 个新增组件名；2026-10-24 按 `dist/nuxt/components.js` 的导出数组复算） | 以模块替换 `@primevue/nuxt-module` |
| 自动导入 resolver | `caomei-ui/resolver` | 如需精细化控制时接入；其 `sideEffects` 注入基础层，与模块注入同源去重 |
| 样式注入 | **基础层 `caomei-ui/theme.css`**（0.2.0 起取代 `caomei-ui/styles.css`）+ 组件样式随模块自带（打包器 tree-shaking 按需） | 接入基础层与主题，承接原 PrimeVue preset / theme 的职责；移除 `primeicons/primeicons.css`（图标改组件，无字体 CSS）。**基础层注入点须唯一**（模块 `injectStyles` / resolver / 显式 import 三选一，重复注入会引发覆盖丢失，见 §5.7） |
| 主题预设 | `caomei` / `momei` 预设（含暗色与 `auto`）；`theme.css` 支持 `.dark` / `[data-theme=dark]` / `prefers-color-scheme` | 以 `momei` 预设承接现有 `MomeiPreset` 的语义；`.dark` 选择器契约保持 |
| i18n 注入 | `CaomeiConfigProvider` + `provideLocale` / `useLocale`（内建 zh-CN / en-US / zh-TW / ja-JP / ko-KR） | 以 Provider 替换 `plugins/primevue-i18n.ts` 与模块 locale 配置 |
| 消费冒烟 | 库侧 `pnpm test:nuxt-smoke` | momei 侧以既有构建与测试入口等价验证 |

### 5.2 主题与 token 迁移

- 采用**语义映射**而非色阶等比平移：PrimeVue 色阶（`--p-surface-*` / `--p-primary-*` / 状态色阶）在 momei 中承担的是语义角色（页面底 / 抬升底 / 边框 / 次级文本 / 主色 / 状态色），归入 `--caomei-color-*` 语义 token。
- 派生档位（浅底、深档、半透明）统一用 `color-mix(in srgb, var(--caomei-color-*) X%, transparent)` 派生，不在 momei 侧硬编码新色值。
- 组件内部 token（`--p-select-*` / `--p-tabs-*` / `--p-panel-*` 等）不迁移，随迁移删除；确需覆盖时走 caomei-ui 组件级 CSS 变量钩子。
- 无对应语义者（紫色、等宽字体、`info`）保留为 momei 局部自定义变量，在样式层集中声明。
- `--p-surface-400` ~ `--p-surface-600`、`--p-surface-700` ~ `--p-surface-950` 在明暗两套主题下角色不同，**必须按消费点逐点确认语义**，不得按映射表直译。
- 0.2.0 的 `theme.css` 即本方案所指的**基础层**（tokens + 暗色 + `.caomei-root` + `caomei` / `momei` 品牌预设）；组件样式随模块自带、不并入基础层，因此「语义层桥接」的载体仍是基础层，与组件样式按需化正交。
- 库侧尺寸档位选择器已归一为 `:where()`（特异性 0），momei 侧选择器覆盖较此前更易生效；但定制仍优先走 `--caomei-*` token（见 §5.7 约束 1）。
- 全量 114 项对照表见 caomei-ui 资产文档 §2（唯一事实源）。
- 迁移执行时同步更新 [UI 设计](../ui.md) 的组件库与主题章节。

**分层与排序约束（重要）**：token 迁移必须拆成三层处理，不得整体重命名：

| 层 | 载体 | 归属批次 | 约束 |
| :--- | :--- | :--- | :--- |
| **① 语义层** | `styles/_variables.scss`、`styles/main.scss`、`layouts/**`、`nuxt.config.ts` 的 `MomeiPreset` | 第六十七阶段（早做） | 以**并存桥接**方式引入 `--caomei-*` 语义 token 与 caomei `momei` 预设，同时保留 `--p-*` 供给未迁移的 PrimeVue 组件；不得直接重命名导致未迁移页面失去主题 |
| **② 组件 / 页面消费点** | 87 个 components、27 个 pages 内的 `.vue` 样式、`:deep()` / `:global()` 打穿、`p-*` class | 随 B2 / B3 / B4 各批逐页迁移 | 消费点 `--p-*` 与 `p-*` 只在其所属路由整页迁移时删除，不做跨批提前清理 |
| **③ PrimeVue 预设** | `@primeuix/themes` Aura 定制 | 保留至 B4 | B4 卸载 PrimeVue 时一并移除；并存期继续为未迁移组件提供样式 |

排序理由：`--p-*` 同时被 PrimeVue 组件内部与 momei 自研样式消费。若在组件迁移前整体改名，未迁移页面会同时失去 PrimeVue 主题与自研样式来源，属不可接受的观感回退。因此「全局 token 早做」的正确含义是**语义层与预设桥接早做**，而非**消费点提前清空**。

**第 ① 层已落地（2026-09-25，第六十七阶段第 3 项）**：桥接实现与逐项依据以 `styles/main.scss` 末尾的「caomei-ui 语义 token 并存桥接」段及其注释为准；下表为口径记录（取值方向 `--p-* → --caomei-*`，因此用户切换主题预设 / 主色 / 圆角时 caomei-ui 侧同步生效，momei 侧不硬编码新色值）。

| `--caomei-*` | 取值来源 | 说明 |
| :--- | :--- | :--- |
| `-color-primary` | `var(--p-primary-color)` | 主色基准 |
| `-color-primary-foreground` | `var(--p-primary-contrast-color)` | 配套前景色（随明暗切换） |
| `-color-primary-solid` | `var(--p-primary-700)` | 实底深档；恒配 `-on-solid`(#fff)，故须取深档 |
| `-color-danger` / `-color-success` / `-color-warning` | `var(--p-red-500)` / `var(--p-green-500)` / `var(--p-orange-500)` | 见下「幻影 token」注 |
| `-color-danger-solid` / `-color-success-solid` / `-color-warning-solid` | `var(--p-red-700)` / `var(--p-green-700)` / `var(--p-orange-700)` | 深档，与 caomei `momei` 预设取值一致 |
| `-color-bg` | `var(--p-surface-card)` | caomei `bg` 在组件中承载**内容面**（卡片 / 输入 / 表格 / 浮层 / 工具栏），非页面底 |
| `-color-bg-elevated` | `color-mix(in srgb, var(--p-surface-card) 96%, var(--p-text-color))` | 次级面（表头 / 斑马纹 / 悬停 / 骨架）；派生档位用 `color-mix()` |
| `-color-text` / `-color-text-muted` | `var(--p-text-color)` / `var(--p-text-muted-color)` | |
| `-color-border` | `var(--p-content-border-color)` | momei 既有 `--p-surface-border` 在 Aura 中不存在（见下注） |
| `-color-mask` | `var(--p-mask-background)` | 遮罩 |
| `-color-{primary,success,warning,danger}-text`（`1.0.0-rc.1` 新增） | `primary`：light `var(--p-primary-700)` / dark `var(--p-primary-400)`；`danger`：light `var(--p-red-700)` / dark `var(--p-red-400)`；`success` / `warning`：light `var(--p-{green,orange}-800)` / dark `-400` | 状态**文字 / 边框**角色（`tag` / `message` / `badge` / `stepper` 等消费）；按模式取值，暗色由 `html:root.dark` 后排块承载。`primary` 必须走运行时主色，不得写死 Aura 静态蓝 |
| `-color-neutral-text`（`1.0.0-rc.1` 新增） | `color-mix(in srgb, var(--p-text-color) 85%, var(--p-surface-card))` | 中性状态文字；**不得**复用 tone（`--p-text-muted-color`），否则 tone == text、8% 底仅约 4.26 |
| `-color-control-border`（`1.0.0-rc.1` 新增） | **不桥接**，采用上游默认（light `#8a8b8d` / dark `#67676a`） | 控件边界与装饰边框分离后的 3:1 可达性角色（Button secondary / outline、输入 / 选择器边框）；与 `-color-border` 有意不同值，属**已于 2026-11-01 随条目 1 登记**的有意偏差（[偏差处置表](./visual-parity-deviation-register.md)） |
| `-radius-md` | `var(--p-content-border-radius)` | `sm` / `lg` 用 `calc()` 按半 / 双派生 |
| `-font-sans` | `$font-sans`（`styles/_variables.scss`） | 沿用 momei 字体栈 |

落点与层叠约束（与 §5.7 一致）：

- 桥接段必须 **unlayered**：caomei-ui 基础层未分层（§5.7 事实）且在 `nuxt.options.css` 中排在 `@/styles/main.scss` **之后**，按层叠规则「未分层优先于任何具名层」，写在 `@layer momei-base` 内的桥接会被 caomei-ui 的 `:root` 覆盖并**静默失效**（像素与构建均不报错）。因此选择器取 `html:root`（特异性 `0,1,1`）高于库侧 `:root` / `:is(.dark, [data-theme="dark"])`（均 `0,1,0`），使桥接与加载顺序解耦；这是「不单方面改造库侧构建形态」（§5.7 依据 2）下的最小方案。
- **不启用** `data-preset="momei"`：其暗色选择器 `:is([data-preset="momei"].dark, …)` 特异性为 `0,2,0`，会压过桥接并把暗色 token 冻结为静态预设值，使运行时主题失效；桥接已覆盖 momei 主题驱动的全部**映射项**，故预设保持「可用但不启用」。**已知偏离（留待 B2 试点页按实际用法复核）**：① caomei `momei` 预设的暗色状态色微调（`danger` / `success` / `warning` 暗色为 `#f87171` / `#4ade80` / `#fb923c`）未被桥接采用——桥接状态色恒取模式无关、且被 `components/**` 直接消费的原始色板（`--p-red-500` 等），形态与 `$color-*`「模式无关单一声明」一致（注意 `$color-*` 引用的 `--p-{error,success,warning}-500` 为幻影 token，见下注）；② 主色 `-solid` 取 `--p-primary-700` 深档，与预设「实底跨主题同值」的约定不同（状态色 `-solid` 取固定 `-700`，两主题同值，与预设一致）。**偏离 ① 已于 `1.0.0-rc.1` 由上游修复**（2026-11-01 复核）：上游新增 `-color-*-text` 角色把「状态文字 / 边框」与「soft 底色 tone」解耦，8% soft 底在 6 预设 × 明暗下均 ≥ 4.5:1；本仓接线方式（`light -700` / `dark -400`）见 [caomei-ui 状态色 tone 对比度修正方案](archive/2026-10-24-caomei-status-tone-contrast.md)（状态已标注「被 rc.1 角色取代」），随第六十九阶段条目 1 落地并同步本节。
- 未映射项保留 caomei-ui 默认，不做逐点搬运：组件内部 token 与 `space` / `control-height` / `font-size` / `z-index` / `shadow` / `skeleton-highlight` / 等宽字体 / `info` / `neutral-solid`（后两类属 §5.2 第 4 条「无对应语义者」）。这些档位随各批「文件 → 改动点」清单按消费点确认后再处理。
- 级联契约由 `tests/visual/caomei-token-bridge.visual.test.ts` 守卫（在真实浏览器读取计算后的 `--caomei-*`，断言其等于对应 `--p-*` 且不等于 caomei-ui 基础层默认值）；`layouts/**` 与 `styles/_variables.scss` 的消费点不在本层改动范围内（前者无对应语义，后者属 §5.2 第 ② 层）。

**幻影 token 注（2026-09-25 实测）**：momei 侧既有 `--p-error-500` / `--p-success-500` / `--p-warning-500` / `--p-surface-border` / `--p-text-color-secondary` 等 token 在 Aura / MomeiPreset 的产物中**并不存在**——Aura 语义层只有 `primary|surface|highlight|mask|formField|text|content|overlay|list|navigation`，不含 `success|warning|error|info`；上述名字仅以 `var()` 被消费、从未被定义（即未迁移页面上这些声明本就按 `unset` 生效）。故桥接**不按幻影 token 直译**，状态色改引由库 `primitive-variables` 样式表真实产出的原始色板（`--p-red-500` / `--p-green-500` / `--p-orange-500` 等），边框改引真实语义 `--p-content-border-color`。该缺口是否顺带修正由各批「文件 → 改动点」清单决定，本层不做消费点清理。

**反向切换基座（第七十二阶段条目 1，2026-11-08）**：1,420 处 `--p-*` / 120 个唯一 token 的三分类、逐 token 映射目标、`--m-*` 项目调色板层的派生口径与守卫方式，统一见 [PrimeVue token 映射表](./2026-11-08-primevue-token-mapping.md)。本节的并存桥接（`--p-* → --caomei-*`）在条目 3 反向为 `--m-* → --caomei-*`；`--m-*` 色阶由 `composables/use-theme.ts` 写入的基色（`--m-primary` / `--m-surface` / `--m-text-color`）派生，业务文件只引用 `--caomei-*` 与 `--m-*`。

### 5.3 图标体系迁移

- `icon="pi pi-x"` 字符串 → `@lucide/vue` 组件，放入 `#icon` 插槽或直接作为组件使用。
- 唯一图标逐项落点、语义改名项与填充变体处理见 caomei-ui 资产文档 §3（库侧口径为 128 项；本仓库含 `pi pi-spin` 时为 129，差异原因见 §3.2）。
- **11 项品牌图标**（github / google / twitter / linkedin / facebook / instagram / youtube / discord / twitch / tiktok / paypal）lucide 无对应，**2026-11-06 已定稿保留 `@mdi/font`**（零新依赖；`nuxt.config` 已全局加载，`utils/shared/commercial.ts` 已有 `mdi mdi-*` 用法）；`@iconify/vue` + Simple Icons 与自建 SVG 不再采用。
- `pi-spin` 旋转修饰类不是图标；旋转动效改由加载指示组件（`ProgressSpinner` 或 Button / AutoComplete 加载态）承载。

### 5.4 i18n 迁移

- 删除 `plugins/primevue-i18n.ts` 与 `nuxt.config.ts` 的 `primevue.options.locale`。
- 以 `CaomeiConfigProvider` + `useLocale` 接入内建文案；组件文案语言需与 i18n 保持一致时显式传入 locale。
- 迁移后需复核组件内建文案（表格空态、分页、日期面板等）在 5 个语言下的覆盖，避免出现英文回退。
- 相关测试 `tests/plugins/primevue-i18n.test.ts` 需同步删除或改写为 caomei-ui locale 验证。

> **2026-11-02 进度注（第六十九阶段条目 3）**：caomei-ui 侧接线已完成——`plugins/caomei-locale.ts` 在模块顶层静态注册 `zh-TW` / `ja-JP` / `ko-KR`（`zh-CN` / `en-US` 为包根预注册），`app.vue` 用 `<CaomeiConfigProvider :locale>` 包住 toast / confirm，语言经 `composables/use-caomei-locale.ts` 归一化后映射。静态 import 实测 `coreEntryJs` +4.36KB（357.41KB / 360KB），因 provider 文案为 `computed`、`registerLocale` 非响应式，异步按需注册在切换路径存在「先回落、后不重算」竞态，故不采用（见[回归记录](../../reports/regression/archive/2026-11-02-to-2026-11-05-phase69-70-tail.md#2026-11-02-第六十九阶段条目-3-内建文案-locale-接线)）。5 语种 Paginator 内建文案已实测跟随语言。`plugins/primevue-i18n.ts` 仍保留，随第七十二阶段卸载 PrimeVue 时删除（**2026-11-06 轨迹调整**：B4 拆为 71 路由与图标 / 72 token 与卸载）。

### 5.5 双库并存隔离

- **隔离单位＝路由**：以路由前缀为最小切换单位，同一路由（含子路由）内组件来源必须唯一，禁止同路由内按组件混用。
- **白名单载体**：由 momei 侧维护（建议落在 `nuxt.config.ts` 运行时配置或独立迁移配置模块）；库侧不感知「并存期」状态、不提供运行时开关。
- **切换粒度**：某路由涉及的组件全部迁移完成并通过该批回归后，才从白名单移除；不做半路由切换。
- **阻断项**：任一路由同时出现两套组件，须在对应批次的「文件 → 改动点」清单中体现切换时点。

**批次在册范围与共享壳例外（2026-09-25 裁定，B2 试点落地）**：落地时确认「同一路由内组件来源必须唯一」无法按字面执行——`app.vue` 全局渲染 PrimeVue `Toast` / `ConfirmDialog`（任何路由都含），浮层类（Dialog / Drawer / Popover / DropdownMenu）显式延后到第六十九阶段，且 B2 候选页的 render tree 普遍引用跨路由共享组件（`ConfirmDeleteDialog`、`AdminContentLanguageSwitcher`、`AppAvatar` 等）。故「无混用」按**批次在册组件族**判定：

- **在册（B2）**：DataTable / Column（列插槽·选择·排序·lazy·分页）、Paginator、Tag、Button、InputText、Select（含其旧名 `Dropdown`，§6.1 C 组）、Badge、ToggleSwitch、IconField / InputIcon、Skeleton、Avatar。
- **显式豁免**：~~全局壳 `Toast` / `ConfirmDialog`；延后批次的浮层（含 `ConfirmDeleteDialog`）~~（2026-11-02 已迁完，见下条进度注）；~~`v-tooltip` 指令~~（2026-11-02 已由 `AppTooltip` 承接，见下条进度注）；**不在本批在册族的表单控件与展示容器**（`DatePicker` / `InputNumber` / `Checkbox` / `MultiSelect` / `ProgressSpinner` / `Card` / `Message` / `Image` 等，随 B3 表单 / B4 展示批次；2026-10-14 补入、2026-10-15 补 `MultiSelect` / `Card`——此前它们既不在册族也不在豁免枚举，导致「为何可在已迁移路由内保留 PrimeVue」缺单点出处。**2026-10-16 条目 3 首路由批次补注**：`Checkbox` / `Textarea` / `Tabs` 族 / `InputGroup` 四族在**该批次的两个 host 路由**上已由「路由级在册族增量」纳入（见下条），故对本批其余已收口路由仍是豁免族——豁免与增量的边界以 `lib/ui-library.ts` 的 `resolveInScopeComponents(scope)` 为可执行事实源）。
    
- **路由级在册族增量（2026-10-16 条目 3 首路由批次新增）**：批次基准在册族（`CAOMEI_UI_IN_SCOPE_PRIMEVUE_COMPONENTS`）之外，某条路由因「整路由迁移、不做半路由切换」需要额外纳入的组件族，登记在同一条路由范围条目里（`CAOMEI_UI_ROUTE_SCOPES[].inScopeComponents`），由 `resolveInScopeComponents(scope)` 合并为「基准 + 增量」。**为什么不直接全局纳入**：`Checkbox` / `Textarea` 等族在已收口批次的页面里合法存在（实测 `pages/admin/submissions/index.vue` 命中两族），全局纳入会让这些完成路由重新判红、被迫回改，违背「已收口批次不因后续批次被动回改」的口径。本批的增量族为 `Tabs` / `TabList` / `Tab` / `TabPanels` / `TabPanel` / `InputGroup` / `Checkbox` / `Textarea`——其中 `InputGroup` 与 `InputText` **结构耦合**（PrimeVue `InputGroup` 依赖子元素 `.p-inputtext` 做 flex 与圆角拼接，只迁输入框会静默破版），是必须成组迁移的主因。
- **子路由例外登记（2026-10-16 组件型目标第二批次新增）**：登记前缀是**前缀语义**，子路由会被连带解析为 caomei-ui。不在本批范围内的子路由（典型：与 B4 展示族同页、或与未迁移页面共享组件）必须在 `primeVueSubRoutes` 显式登记并给出理由；守卫据此放行其「在册族零残留」判定，但**仍强制**该页面不得引用组件内择库型过渡组件（`AppAvatarV2` / `AppUploaderV2`）或开启 `AdminPageHeader` 的 `show-language-switcher`——三者都会让子路由静默切到 caomei；同时，已登记前缀下**其他**未登记的非 `index.vue` 页面会触发守卫响亮失败。**2026-11-07 起已无例外**：`/admin/ai` → `pages/admin/ai/tasks/[id].vue`（2026-11-06）与 `/admin/posts` → `pages/admin/posts/[id].vue`（2026-11-07 编辑器子批）先后转为 `migratedSubRoutes`；`primeVueSubRoutes` 机制保留，供后续新增未迁移子路由时登记。
- **树根前缀登记（2026-11-07 仪表盘批次新增）**：`/admin` 自身是页面（仪表盘），登记后按前缀语义会把**整个管理端树**纳入 caomei-ui。此时子路由声明的含义从「例外」变为「归属清单」：`pages/admin/**` 下每个非 `index.vue` 页面都必须在同一条 `CAOMEI_UI_ROUTE_SCOPES` 条目里二选一登记（已迁移 / 未迁移例外），否则守卫响亮失败；新增管理端页面因此**必须**补登记，不存在「前缀命中但未表态」的静默漏扫。该批次把 22 个已随各自批次迁移的页面登记为 `migratedSubRoutes`，仅编辑器 `/admin/posts/[id]` 留作例外。**在册族增量的连带面也随之扩大**：给 `/admin` 加增量族等于要求整棵管理端树零残留该族，故展示族（`Card` / `ProgressSpinner` / `Message` / `Image`）仍按 §4 的收口策略留到全局并入，本批只登记 `Tabs` 族。
- **守卫扫描口径：脚本块剥离（2026-10-16 组件型目标第三批次新增）**：`findInScopePrimeVueResiduals` 原先整文件匹配 `<Name`，`.vue` **脚本块内的 TS 泛型实参**（实测 `$fetch<ApiResponse<PaginatedData<Tag>>>`）会被误判为「残留在册族组件」（`/admin/marketing` 表单用例首次命中）。改为 `stripNonTemplateBlocks`（剥离 `<script>` / `<style>` 块）后消除该类假阳性；采用**反向剥离**而非正向提取根 `<template>`——片段来源（内联模板）没有根模板包裹，正向提取会从嵌套 `<template #slot>` 起匹配、把外层标签排除在扫描面之外（实测把 `<DataTable>` 漏判为无残留）。已知边界：脚本内以**字符串形式**出现的旧标签名不再计入（本仓无此写法）。该口径被已迁移路由守卫与过渡组件守卫共用。
- **门禁层多对照面（2026-10-16 组件型目标第三批次泛化）**：`ParityRoute.activate` 声明「截图前需要激活的目标元素」（`role` + 可访问名）与就绪锚点 `expect`（激活后必须可见的选择器）。用途有两类：① 默认视图之外的分区（`/admin/ai` 的「任务记录」页签）；② 浮层内的在册族迁移面（`/admin/marketing` 点击「创建推送」打开弹窗截表单）。`expect` 把「点击未生效」（SSR 首屏可见但未水合时会静默失效）变成**响亮失败**。点击 + 断言走 `toPass` 有界重试，与 E2E 同口径。
- **路由自有实体文件的守卫扫描面（2026-10-16 条目 3 首路由批次新增）**：`CAOMEI_UI_ROUTE_SCOPES[].ownedFiles` 登记「随本路由迁移、但不在默认扫描面（页面文件）内」的文件，供守卫合并扫描。触发场景是本仓的**薄包装页**：`pages/admin/categories/index.vue` 只有一行 `<AdminTaxonomyPage :config="…" />`，实体在 `components/admin/admin-taxonomy-page.vue`；只扫页面文件时「在册族零残留」恒真、「至少使用一个 caomei-ui 组件」恒假，两条断言同时失效。
- **跨路由共享壳例外（2026-11-04 条目 3 补记）**：`components/language-switcher.vue`（`AppHeader` 与安装向导共用）仍为 PrimeVue `Button`，安装向导迁移后该路由内因此保留 1 个 `.p-button`。不随条目 3 改写的原因：改写会同时改变所有已迁移路由的头部观感与基线，属 B4 统一样式收口范围；偏差已在回归记录条目 3 窗口登记。
- **跨路由共享组件**：不直接改写（否则未迁移路由会立刻出现「共享壳 caomei + 页面 PrimeVue」混用），改为**过渡组件 + 路由选择**——新增 `components/admin/content-language-switcher-v2.vue`，由 `AdminPageHeader` 经 `lib/ui-library.ts` 的路由 → 组件来源单一事实源选择实现，待全站迁完后再回收统一。
- **守卫**：`tests/modules/ui-library-route-migration-guard.test.ts` 遍历已登记前缀，断言其页面文件不残留在册族 PrimeVue 组件、且至少使用一个 caomei-ui 组件；`CAOMEI_UI_ROUTE_PREFIXES` 由此获得首个消费者（此前为纯登记）。
    - **页面文件形态（2026-10-14 扩展）**：解析按 `pages/<prefix>/index.vue` → `pages/<prefix>.vue` 顺序回退（两种形态在本仓并存，如 `pages/admin/waitlist/index.vue` 与 `pages/admin/ad/campaigns.vue`）；两种都不存在时报错并列出已尝试路径，避免同名文件形态的守卫**静默失效**。
    - **排除口径（2026-10-14 加固）**：文本匹配前先扣除**显式值导入**的非 PrimeVue 标识符（lucide `Tag` 与在册族 PrimeVue `Tag` 同名会假阳性），但不排除 `primevue/*` 导入、也不把 `import type` / 内联 `type X` 计入（类型导入编译期擦除，计入会假阴性）。

**共享壳过渡组件替换清单（2026-09-25 扫描 B2 全部目标 + 共享组件依赖后产出）**：

| 类别 | 组件 | PrimeVue 依赖 | 消费者 | 处置 |
| :--- | :--- | :--- | :--- | :--- |
| 无需处理 | `AdminPageHeader` / `AdminListShell` / `AdminTableEmptyState` / `useDeleteDialogState` | 无 | 多路由 | 已是 PrimeVue-free（`AdminPageHeader` 已完成路由择库） |
| 已完成 | `AdminContentLanguageSwitcher` → `…-v2.vue` | `Select` | 共享头部 | M4 已落地——**消费处静态择库**（由 `AdminPageHeader` 按事实源选择实现，属下方机制表的第二类） |
| **已落地**（2026-10-15） | `AppAvatar` → `components/app-avatar-v2.vue` | `Avatar` | B2：users / subscribers；非 B2：`pages/posts/[id]`、`comment-item`、`settings-profile` | **组件内按路由择库**（`resolveUiLibraryForRoutePath`）+ 未迁移路由回退 V1，故可在任意路由安全采用（避免公开页头像被动改变）；档位映射见上游反馈 §2.1 |
| **已落地**（2026-10-15） | `AppUploader` → `components/app-uploader-v2.vue` | `InputGroup` / `InputText` / `Button` | B2：friend-links；非 B2：`friend-links`（公开页）、`general-settings`、`post-editor-media-settings`、`commercial-link-dialog` | 同上机制；字段行为（文件选择 / 拖放 / 上传回写）抽到 `composables/use-app-uploader-field.ts` 供两版共用，外壳样式抽到 `components/app-uploader.scss` |
| 显式豁免 | `ConfirmDeleteDialog` | `Dialog` / `Button` | 8 个 admin 列表页 | 浮层类，随第六十九阶段 |
| **显式豁免（B4 期，2026-11-06 登记）** | `AppVoiceInputTrigger`（`components/app-voice-input-trigger.vue`） | `Button` | `snippets`（index / capture / quick-capture / edit-dialog）、公开页表单等 | 组件内部按钮仍为 V1；其消费者已登记 caomei-ui，但按钮外观差异已按允许清单接受（视觉偏差登记表）。随展示 / 图标批迁移，不在 B4-A 首批扩写 |
| 显式豁免 | ~~页面内 `Dialog` / `Drawer` / `ConfirmDialog` / `Popover` / `useConfirm` / `v-tooltip`~~（2026-11-02 已迁完） | 多种 | 各页 | 浮层/指令类，随第六十九阶段 |

> **2026-11-02 进度注**：上表两条浮层豁免已落地——`ConfirmDeleteDialog`、页面内 Dialog / Drawer / ConfirmDialog / Popover、`useConfirm` / `useToast` 已迁到 caomei-ui，`CAOMEI_UI_IN_SCOPE_PRIMEVUE_COMPONENTS` 已纳入浮层族；`v-tooltip` 已由 `components/app-tooltip.vue` 承接（84 处 / 36 文件，桥接 `CaomeiTooltip` + `Trigger as-child` + `Content`，方位修饰符一并映射，指令计数归零）。条目 2 于 2026-11-02 收口：`test:visual` 18/18（协议 / 分类弹窗基线按 caomei Dialog 观感重采）、`test:visual:parity` 34/34（营销表单弹窗参考态按迁移后观感重采，避免为外壳差异登记覆盖整个弹窗的允许清单）、critical E2E 三浏览器通过，差异逐项归因见 [回归记录](../../reports/regression/archive/2026-11-02-to-2026-11-05-phase69-70-tail.md#2026-11-02-第六十九阶段条目-2-浮层族整迁服务层--浮层组件--v-tooltip)。已知偏差：`AppTooltip` 嵌在 `DropdownMenuTrigger` / `PopoverTrigger` 的 `as-child` 内时，内层 tooltip 的 `data-state` 会覆盖外层菜单状态（`aria-expanded` / `aria-haspopup` / 事件均正常，浏览器实测菜单可开可 Esc 关闭并回填焦点）；该 `data-state` 底色规则在迁移前也不作用于 PrimeVue `Button` 子节点，故无观感回退。
| 路由自有 | `components/admin/users/*`（filters / role-dialog / ban-dialog / sessions-drawer） | `Toolbar` / `IconField` / `InputText` / `Select` / `Dialog` / `Drawer` / `Badge` / `ProgressSpinner` / `Button` | 仅 `/admin/users` | 随该页整路由迁移（无需过渡）。同理 `components/admin/posts/post-media-preview-cell.vue` 仅被列表页消费，亦随该页直接迁移（**2026-10-16 已随 `/admin/posts` 迁移**：批次在册族的 `Button` → `CaomeiButton`；非在册族的 `Image`（展示容器，随 B4）维持 PrimeVue） |
| **已落地**（2026-10-15） | `components/admin/posts/{post-audit-badge-v2,post-audit-dialog-v2,publish-push-dialog-v2}.vue` | `Tag` / `Button`（浮层与表单控件保持 PrimeVue） | B2：posts 列表（**2026-10-16 已切换为消费 V2**）；非 B2：`/admin/posts/[id]`（继续用 V1） | **消费处静态择库**：本族为 admin 专属、消费者恰好两个（一迁移一未迁移）的有状态 / 多 prop 壳，组件内择库会让状态与 `open()` 语义出现第二份事实源；故由已迁移路由直接用 V2、编辑器路由继续用 V1。`publish-push-dialog` 的状态语义抽到 `composables/use-publish-push-dialog.ts` 供两版共用。**`/admin/posts` 迁移后本族仅剩 `/admin/posts/[id]` 一个 V1 消费者**；**2026-11-07 编辑器子批完成后 V1 三件套已无消费者，随该批删除**（`post-audit-badge` / `post-audit-dialog` / `publish-push-dialog` 及两份「两版等价」契约测试一并移除），本族收敛为单一实现 |
| 跨路由共享（**部分完成**） | `components/admin/settings/{agreements-settings,notification-delivery-log-list,setting-audit-log-list,admin-notification-settings}.vue`、`components/settings/{notification-history-list,settings-api-keys}.vue`、`setting-form-field`、`admin-floating-actions` | `DataTable` / `Tag` / `Button` 等 | host 路由 `/admin/settings`（B3） | **2026-11-03 第七十阶段条目 2a 已完成**：`/admin/settings` 的设置面板族（含 `setting-form-field` / `admin-floating-actions`）整体迁移并登记路由 scope；`notification-delivery-log-list`（随 `/admin/notifications`）留条目 2c，`components/settings/*` 留条目 4。`general-settings` 的上传壳改用 `AppUploaderV2`（路由择库，2a 路由渲染 caomei 版）。 |
| 组件型目标 | `admin-taxonomy-page.vue`（**2026-10-16 已随 `/admin/categories` + `/admin/tags` 迁移**：在册族 39 处 / 18 个组件名 + 路由级增量 4 族（Tabs 族 / `InputGroup` / `Checkbox` / `Textarea`）；弹窗本体仍为 PrimeVue `Dialog`（浮层豁免），弹窗内控件已迁移）、`ai/task-list.vue` + `ai/stats-overview.vue`（**2026-10-16 已随 `/admin/ai` 迁移**）、`marketing-campaign-list.vue` + `marketing-campaign-form.vue` + `pages/admin/marketing/index.vue`（**2026-10-16 已随 `/admin/marketing` 迁移**：在册族 20 处 / 6 名，**无路由级增量**；`Card` / `Dialog` / `RadioButton` / `MultiSelect` / `DatePicker` 维持 PrimeVue）——**条目 3 三目标全部完成** | `DataTable` / `Tabs` / `Dialog` 等 | host：`/admin/categories` + `/admin/tags`、`/admin/ai`、`/admin/marketing` | 随各自 host 路由整路由迁移 |

**过渡组件的两种择库机制与判定口径（2026-10-15 补记）**：

同一批过渡组件采用两种机制，判定依据是**消费者数量与组件状态量**，不是偏好：

| 机制 | 适用判定 | 已落地组件 | 收益 |
| :--- | :--- | :--- | :--- |
| **组件内按路由择库** | 跨边界展示型壳：消费者多（≥3）且横跨公开页与 admin，组件自身无业务状态 | `AppAvatarV2` / `AppUploaderV2` | 只有一个采用点，且可在任意路由安全采用（漏改 / 误用不会破坏未迁移路由）；V1 仅作为未迁移分支被引用 |
| **消费处静态择库** | 消费者为**单一择库点**（共享头 / 路由入口），或消费者恰好两个（一迁移一未迁移）且组件**持有状态、`open()` / `expose` 语义，或承载多 prop / 事件契约（`emit`）**（后者使组件内择库会复制契约而非状态，同样应避免） | posts 三件套（`…-v2.vue`）、`admin/content-language-switcher-v2.vue`（择库点 `AdminPageHeader`） | 不产生第二份状态与 `open()` 语义；未迁移消费者保持 V1 不动 |

两种机制都以 `lib/ui-library.ts` 为**路由 → 组件来源**的单一事实源：组件内择库直接调用 `resolveUiLibraryForRoutePath`；
消费处择库的静态选择与登记表保持一致（已迁移路由用 V2，未迁移路由用 V1）。

结构守卫：`tests/modules/ui-library-transition-component-guard.test.ts` 锁住「过渡组件的 caomei 分支不得残留在册族 PrimeVue 组件」与「机制声明与实现一致（组件内择库必须引用事实源；消费处择库不得引用）」。

> **2026-11-08 收口注**：上表两种机制的**存在理由已全部消失**——`/admin/posts/[id]`（2026-11-07 编辑器子批）与公开页 `/posts/[id]`、`/friend-links`、编辑器媒体设置（2026-11-08 公开路由批）先后消费 caomei 实现，V1 消费者清零。处置：`app-avatar` / `app-uploader` / `content-language-switcher` 三个共享壳删除路由择库分支，收敛为单一 caomei 实现；`app-avatar-v2` / `app-uploader-v2` / `content-language-switcher-v2` 与 posts 三件套的 `-v2` 后缀全部去除（文件、`import`、模板标签、测试模块 mock、`ownedFiles`）。守卫随之改写为**收口守卫**：`components/**`、`pages/**`、`layouts/**` 不得再出现带版本标记的 `.vue` 文件，且上述三个共享壳不得重新引入 `resolveUiLibraryForRoute*`。本节其余内容保留为迁移期的机制记录。

**上游缺口已闭合的差异（2026-10-13 补记，`caomei-ui@0.4.0+`）**：本清单产出时（基于 `0.2.0`）记录的 3 条「真实缺口」已由库侧 `0.4.0` 交付，B2 剩余页**不再需要**下列行内补丁：

| 原缺口 | 现状（库侧已交付） | B2 动作调整 |
| :--- | :--- | :--- |
| 无图标按钮形态（反馈 1.3） | Button 新增 `iconOnly` prop | **B2 剩余页新增用法**直接使用 `iconOnly`，不再复制「本地类 + `--caomei-button-padding-x: 0`」补丁写法 |
| 分页器对齐不可配置（反馈 1.4） | DataTable 新增 `--caomei-data-table-pagination-justify` token | 分页位置需要与 PrimeVue 对齐时用该 token 定制，不做选择器级覆盖（同样只应用于本批新增页面） |
| Select 缺触发器 `#value` 插槽（反馈 1.5） | Select 新增 `#value` 插槽 | 「图标 + 文案」触发器可直接等价迁移，不再受迁移限制 |

> 范围限定（2026-10-13 审计提示）：本表只指导 **B2 剩余页的新增迁移**，**不构成对已上线试点页 `/admin/comments` 的回改要求**——该页仍带 `--caomei-button-padding-x` 本地类补丁，且其 10 条视觉基线是在现行写法下采集的；若后续要把试点页改用 `iconOnly`，属**行为变更**，须按迁移方案 §8.2 重新采集该页基线并逐项归因，不能顺带改。

> **按钮可见文案陷阱（2026-10-14 补记，B2 第三路由批次发现）**：caomei `CaomeiButton` 的 `label` **只映射 `aria-label`**，可见文本只来自**默认插槽**；PrimeVue `Button` 的 `label` 直接渲染可见文本。因此「标签替换 + 属性改名」式机械迁移会得到**无文案按钮**（外形退化为图标按钮），不报错、不被类型检查或零残留守卫捕获，且可能被 parity 允许清单当作「按钮渲染差异」吸收。**B2 剩余页一律按「可见文本写默认插槽」迁移**；仅纯图标按钮保留 `:label` + `iconOnly`。已在 `/admin/external-links`（头部创建 + 弹窗页脚）与 `/admin/submissions`（审核弹窗页脚）修正历史用法。
> **`Tag` 可见文案陷阱（2026-10-16 补记，B2 第九路由批次发现）**：PrimeVue `Tag` 用 `value` **prop** 渲染可见文案，而 caomei `CaomeiTag` **没有 `value` prop**（契约只有 `tone` / `variant` / `size` / `rounded` / `closable` / `disabled` / `closeLabel` / `selectable`），可见文本只来自**默认插槽**。因此「标签替换 + 属性改名」式机械迁移会得到**空标签**（`:value` 作为无用 HTML 属性落到 `<span>` 上），不报错、不被类型检查捕获（`vue-tsc` 对透传属性不报错，与上面的 `Button label` 同型），且会被 parity 允许清单当作「组件替换差异」吸收。**注意与 `CaomeiBadge` 区分**：`Badge` **确有** `value` prop（`/admin/users` 的角色 / 状态徽章即用 `:value`，属正确用法）。已在 `/admin/friend-links`（6 处状态标签）修正；B2 剩余页与后续批次一律按「`Tag` 可见文本写默认插槽、`Badge` 用 `:value`」迁移。

> 依据指针：0.6.0 时期的 B2 各批「文件 → 改动点」清单按当时能力口径引用本节（历史口径，后续批次按当前版本重取）；逐条证据见 [回归记录归档分片](../../reports/regression/archive/2026-10-13-phase68-caomei-drift-060.md)与 [上游反馈清单](./2026-09-25-caomei-ui-upstream-feedback.md)。

> 结论：本清单为**工程事实记录**，作为后续批次（第六十八阶段：B2 剩余数据页 + B3）准入评估的输入；批次划分与原子条目在该阶段准入时按规划规范单独评估，本阶段不提前落盘。

### 5.6 消费路径与版本锁定

- **默认消费路径**：npm 常规依赖 `caomei-ui@^1.2.0`（2026-11-14 起；此前 `1.0.0` 精确锁定，更早轨迹见 §3.6 ~ §3.11），CI（`pnpm i --frozen-lockfile`）、Docker、Vercel 均可按标准依赖解析，不需要额外 checkout 兄弟仓库。
- **本地联调降级路径**：仅在需要验证库侧未发布改动时，临时改为 `file:../caomei-ui`；该形态**不得进入提交**（否则 CI / Docker / Vercel 会因解析不到 `../caomei-ui` 而失败）。
- **锁定策略**：迁移在飞期使用精确版本（`1.0.0`，不加 `^`）；迁移收尾后已按本段预留的路径恢复 `^1.2.0`（§3.12），不再逐版人工批准。
- **预发布通道约束（2026-11-01 新增）**：`1.0.0-rc.1` 发布于 `dist-tags.next`（发布时 `latest` 仍为 `0.7.0`）。预发布版本**只能精确锁定**——`^1.0.0-rc.1` / `>=1.0.0-rc.1` 会同时允许 `rc.2` 与 `1.0.0` GA，等于把「读 BREAKING CHANGES + 重跑该批回归」的入口再次放开。`1.0.0` GA 已于 2026-11-02 发布，按同一升级纪律另立批次：已上收为第七十阶段条目 1a（差异实测见 §3.11）。
- **升级纪律（0.2.0 / 0.3.0 / 0.6.0 / 0.7.0 / 1.0.0-rc.1 / 1.0.0 对照背书）**：库侧「版本与兼容策略」明示 0.x **不承诺**语义化兼容——`0.1.0 → 0.2.0` 的 `styles.css → theme.css` 破坏性形态变更即为例证；`0.3.0` 与 `0.4.0~0.6.0` 无 `BREAKING CHANGES`，`0.7.0` 唯一 BREAKING 为 locale 预注册 + 子路径化，`1.0.0-rc.1` 未声明 BREAKING **但含静态外观变更**（§3.10）——三者共同说明「无破坏性变更」不等于「无行为变化」，每次升级都须重跑该批次视觉回归与定向测试，并在提交信息与回归记录中留痕，不得静默升级。
- **0.7.0 起的 locale 子路径约束（2026-10-24）**：包根只预注册 `zh-CN` / `en-US`；一旦接入 `provideLocale` / `CaomeiConfigProvider`，`zh-TW` / `ja-JP` / `ko-KR` 必须显式 `import ... from 'caomei-ui/locale/<code>'` 并在 provider 之前 `registerLocale()`（provider 文案是 `computed`，注册晚于挂载不会重算，异步场景须先注册再挂载）。
- **精确锁定不足以拦截依赖机器人（2026-10-13 实证，已于 2026-11-14 退役）**：精确值只固定声明，不能阻止 Dependabot 在精确值上继续抬版——`0.3.0 → 0.5.0 → 0.6.0` 曾绕过升级纪律发生。当时以 `dependabot.yml` 的 `ignore` + `APPROVED_VERSIONS` 人工作为唯一入口；**迁移期结束后该通道已撤销**（§3.12），caomei-ui 与其余依赖同构，风险由 `test:visual` / `test:visual:parity` / 包体预算与全量单测承接。

### 5.7 样式层叠与 `@layer` 决策（第六十七阶段落地）

**事实（2026-09-22，按 0.2.0 复核）**：

- 基础层 `caomei-ui/theme.css`（落点 `dist/styles/index.css`）内**没有任何 `@layer`**（实测 `grep -c @layer` = 0），也不含 `html` / `body` / `button` / `*` 等全局元素规则；其规则全部落在 `:root` token、`[data-preset="…"]` 与 `.caomei-*` 组件类上。
- 0.2.0 起**组件样式不再并入单体文件**，改为逐模块产出（约 73 个组件 CSS）并由 `css.inject` 在 JS 产物中保留 import；组件样式同样未分层。
- PrimeVue 侧则继续由其 `cssLayer` 注入到具名层 `primevue`。

**决策**：**保留 `@layer primevue, momei-base, momei-overrides` 顺序不变，caomei-ui 样式（基础层与逐模块组件样式）以「未分层（unlayered）」形态加载。**

- 依据 1：CSS 层叠规则中未分层样式优先于任何具名层。因此 caomei-ui 规则在所有 `momei-*` 层之上。
- 依据 2：不采用「把 caomei-ui 塞进具名层」的写法。0.2.0 后组件样式经 JS import 注入，包进具名层需改造库侧构建形态，属库侧变更，本方案不单方面改造。
- 依据 3：类名空间不重叠（`.caomei-*` vs `.p-*` vs momei 自有类），未分层并不会造成实际互相覆盖。

**由此产生的约束（迁移期与收尾均适用）**：

1. momei 对 caomei-ui 组件的定制**走 `--caomei-*` token**（库的文档化定制路径），不通过 `momei-overrides` 层做选择器覆盖——后者对未分层样式无效。
2. 若确需选择器级覆盖，必须写在与 caomei-ui 样式**同级或更高特异性**、且加载顺序在后的位置，不得依赖 `@layer` 取胜。
3. **基础层注入点须唯一**：`caomei-ui/nuxt` 的 `injectStyles`、`caomei-ui/resolver` 的 `sideEffects`、手写 `import 'caomei-ui/theme.css'` 三者只能选一；重复注入会使基础层与 `theme` 覆盖的层叠顺序不确定。升级到 0.2.0 时须核对 `nuxt.options.css` 中 `theme.css` 仅出现一次。
4. B4 卸载 PrimeVue 后，若 caomei-ui 仍未分层，须重新评估是否需要在**库侧**引入分层（属库侧变更，走 caomei-ui 流程），本方案不单方面改造。

## 6. 组件映射方案

### 6.1 处置分组（59 个 PrimeVue 组件）

**A. 机械改写即可就绪（44 类）**——库侧已有对应组件，迁移动作以「标签替换 + 属性改名 + 图标插槽化」为主，属性级差异见 §6.2 与 caomei-ui 设计规范 §7：

InputText 178、Button 356、Column 153、Tag 127、Select 73、Message 51、ToggleSwitch 47、InputNumber 39、Divider 37、Card 33、Password 32、Textarea 31、Skeleton 26、Tab 23、TabPanel 23、DataTable 22、Checkbox 20、RadioButton 12、SelectButton 9、Toast 9、ProgressBar 8、MultiSelect 8、Tabs 6、TabList 6、AccordionPanel 6、InputGroup 6、DatePicker 6、Step 6、StepPanel 6、Badge 5、Slider 3、Paginator 3、Drawer 3、Avatar 3、Accordion 3、SplitButton 2、ColorPicker 2、AutoComplete 2、ButtonGroup 1、DataView 1、ToggleButton 1、Stepper 1、StepList 1、StepPanels 1。

其中以下为**已交付的库侧能力**（M3 / M4 / M6，以及 11 项新组件，可直接按现行 API 迁移）：

- DataTable 列插槽 `#cell-{key}` / `#header-{key}` + `rowsPerPageOptions` / `update:rows`（M3 / M4-8）。
- MultiSelect `#option` / `showClear`；Button `badge` / `badgeTone`；Checkbox 数组模型 + `CaomeiCheckboxGroup`；Switch `change`；ToggleButton `onLabel` / `offLabel`；Paginator `rowsPerPageOptions`。
- InputNumber `useGrouping` / 小数位；Message `variant`；Tag `variant` / `rounded`；Textarea `autoResize`；Password `feedback`；Select / MultiSelect 对象选项映射与数值 value。
- DataTable `frozen` / `selectionMode` / `lazy` / 排序；DatePicker `showTime` / `hourFormat` / `showSeconds` / `dateFormat` / `showIcon`；Drawer / DataView / SplitButton / ColorPicker / AutoComplete / Divider / Stepper / InputGroup。

**0.2.0 新增能力（库侧 Phase 11 M3，2026-09-22）**——以下项此前列为「库侧未实现」或需替代方案，现已有原生能力，迁移时应按现行 API 使用：

- `CaomeiSelectGroup` / `SelectOptionGroup`：Select 分组选项（momei 当前无分组选项用法，属可选项）。
- Tag `selectable` + `selected`（v-model）：可选中的标签（momei 当前无 Tag 点击 / 选中用法，属可选项）。
- Badge `offset`：浮标位置微调。
- DropdownMenu `model` 嵌套子菜单（≤3 层）+ 逐条目 class：**§6.1 D 组原「`Menu` 的 `items` 子菜单」缺口已闭合**。
- ButtonGroup / SplitButton `role="group"` + `groupLabel`：分组可访问名。
- AutoComplete `strict`：严格模式下自由文本不写入模型（对应 PrimeVue 的 `forceSelection` 语义），用于差异 #1 的 Select `filter` → AutoComplete 映射保持原行为（见 §6.3）。

**0.3.0 新增能力（库侧 DataTable 增强）**——以下项为库侧原生能力，但 momei **零用量**（全库检索零命中），不产生迁移收益、不构成阻塞：

- DataTable 可折叠分组 / 多列排序（含降序优先）/ 行展开 / 行分组：**0.3.0 已交付、momei 零用量**（`expandableRows` / `rowGroup` / `multiSort` / `collapsedRowGroups` 零命中），迁移仍按现行基础能力（列插槽 / 选择 / 排序 / lazy / 分页）执行。

**B. M5 浮层与展示类（B4 前置，8 类 / 10 项）——已于 2026-09-19 全部交付**：

| PrimeVue 组件 | 用量 / 文件 | 库侧 M5 交付能力（已交付） |
| :--- | :--- | :--- |
| Dialog | 37 / 32 | `showHeader`、`breakpoints`、`@hide`、`title` 可选化（M5-1 / M5-2） |
| ConfirmDialog | 6 / 6 | `useConfirm` 的 `icon`（M5-3） |
| Popover | 5 / 4 | 命令式入口收敛为声明式迁移写法 + `CaomeiPopoverTrigger` 的 `unstyled`（M5-4） |
| DropdownMenu（Menu） | 3 / 2 | `:model` 数据驱动项模型 + 声明式锚点（M5-5 / M5-6） |
| Toolbar | 1 / 1 | `#start` / `#center` / `#end` 分区插槽（M5-7） |
| Image | 11 / 10 | `preview` 点击放大与遮罩（M5-8） |
| ProgressSpinner | 14 / 13 | `strokeWidth` prop（M5-9） |
| FileUpload | 1 / 1 | `mode` / `maxFileSize` / `auto` / `chooseLabel` 与上传事件（M5-10） |

**C. 由其他组件承接 / 别名（7 类）**：

- Panel（3）→ `CaomeiCard` 的 `title` prop / `#title` / `#header` / `#extra` / `#footer`；可折叠场景改 `CaomeiAccordion`。
- IconField / InputIcon（10 / 10）→ `CaomeiInput` 的 `#prefix` / `#suffix` 插槽。
- TabPanels（6）→ 普通容器；AccordionHeader（6）/ AccordionContent（6）→ `CaomeiAccordionItem` 内建。
- Dropdown（5）→ `CaomeiSelect`（旧名）；DropdownMenu 的 `Menu` 落点见 B 组。

**D. 库侧未实现但 momei 零用量（无需处理）**：

`Drawer position="full"` 与生命周期事件、`DatePicker selection-mode`（范围选择）与手工键入、`DataView` 分页 / 排序、`SplitButton` 子菜单与 `url` / `target`、`MultiSelect #option` 的 `index` 等。原列的 `Menu` 的 `items` 子菜单已由 0.2.0 交付，移出本组；DataTable 行分组 / 行展开 / 多列排序 / 可折叠分组已由 0.3.0 交付、momei 零用量，移出本组（见 §6.1「0.3.0 新增能力」）。

**E. 库侧未实现且 momei 有少量用量（迁移时按迁移写法自行补足）**：

- Paginator `template` / `CurrentPageReport`（1 处）→ 在分页器旁按 `page` / `itemsPerPage` / `total` 自行渲染。

### 6.2 属性级映射规则

| 维度 | PrimeVue | caomei-ui | 说明 |
| :--- | :--- | :--- | :--- |
| 语义色 | `severity` | `tone` + `variant` | `primary→primary`、`success→success`、`warn→warning`、`error/danger→danger`、`secondary/contrast→neutral`、`info→primary`；`secondary` / `contrast` / `info` 为**有损近似** |
| 尺寸 | `small` / `large` | `sm` / `lg` | |
| 按钮形态 | `text` / `outlined` / `rounded` | `variant="ghost"` / `variant="secondary"`（Button）/ `variant="outline"`（Tag、Message）/ `rounded` | |
| 图标 | `icon="pi pi-x"` 字符串 | `#icon` 插槽 + `@lucide/vue` | 全量改写 |
| 受控字段 | `v-model:visible` / `v-model:value` / `v-model:first` | `v-model:open` / `v-model` / `v-model:page` | Paginator 由 0 基偏移切为 1 基页码 |
| 浮层标题 | `header` | `title`（当前必填；可选化由库侧 M5-1 承接） | |
| 校验态 | `class="p-invalid"` | `:invalid` | |
| 全宽 | `fluid` | 默认 `width: 100%` | **删除 `fluid`**；选择器家族另带 `20rem` 上限，需真正全宽时覆盖对应 `*-max-width` token |
| 可访问名 | `aria-label` / `input-id` | `label` / `id` | 本库 `label` 统一为不可见可访问名 |
| 确认弹窗 | `useConfirm().require({...})` 回调 | `confirm()` Promise | |
| 提示条 | `severity` / `summary` / `detail` / `life` | `tone` / `title` / `description` / `duration` | |

> 逐组件、逐 prop 的完整映射与已知行为差异，以 caomei-ui 设计规范 §7 为唯一事实源；本文档只保留迁移执行所需的总则。

> **执行提示（2026-10-16 补记，B2 第七 ~ 第十路由批次沉淀；2026-11-02 / 2026-11-03 / 2026-11-05 追加第 4、5、6 条）**：以下六条在两个以上场景重复出现，迁移新页面前先核对，避免重复踩坑：
>
> 1. **字段宽度钩子（上游 §1.1）**：**仅 `CaomeiSelect`** 的 `class` / `style` 落**触发器**，其余字段控件（`MultiSelect` / `AutoComplete` / `Input` / `Textarea`）经 `useAttrForwarding` 落根元素（其中 `MultiSelect` / `AutoComplete` 的根即限宽元素），`DatePicker` 落自身根。`Select` 的宽度 / `max-width` 钩子在**字段外层**（`.caomei-select__field` 默认 `--caomei-select-max-width: 20rem`，自定义属性不向上继承）；受限宽度须由**包装元素**承载（`width` + 必要时 `--caomei-select-max-width: 100%`，token 生效位置是**字段外层或其祖先**）；直接写在 `<CaomeiSelect>` 上的 `class` 控制宽度会静默无效。已在三个路由完成三处处置、落在两种位置（包装元素 ×1 / 字段容器 ×2）。2026-12-10 核实：上游倾向把 `Select` 改用 `useAttrForwarding`（默认宽度不动），尚未实施。
> 2. **列定义（上游 §2.2 / §2.7）**：PrimeVue `Column` 的 `style` / `class` **同时落 `th` 与 `td`**（实测 inline 逐字一致），caomei 侧须分别以 `headerStyle` / `bodyStyle`、`headerClass` / `bodyClass` 两侧镜像；`DataTableColumn.width` **只落 `th`**，且只有 `px` 宽度参与冻结列的 `tableMinWidth` 与偏移估算（列宽优先写 `px`）。**选择列宽度**在 `1.6.0` 无 prop（PrimeVue 52px vs caomei 34px，整表左移），但 `--caomei-data-table-selection-column-width` / `--caomei-data-table-selection-cell-padding-inline` 自 `1.2.0` 起可用，置 `52px` 即可重跑 parity；`selectionColumnWidth` prop（`2b5a30de`）待 `1.7.0`。
> 3. **可见文案（§5.5 两条陷阱补记）**：`CaomeiButton` 的 `label` 只映射 `aria-label`、`CaomeiTag` **无** `value` prop——可见文本一律写**默认插槽**；`CaomeiBadge` 确有 `value`（勿混淆）。

> 4. **浮层族与内建文案（2026-11-02 第六十九阶段条目 2 / 3 沉淀）**：`v-model:visible` → `:open` + `@update:open`；`dismissable-mask` → `:close-on-overlay`（默认 `true`，表单弹窗须显式 `false`）；`@show` 在父级打开时**不触发**，初聚焦改用 `watch(open)`。Toast 用 `show({ tone, title, description, duration })`、Confirm 用 `confirm()` 的 Promise；`confirm.open()` 会以 `false` 了结被后续请求取代的待决确认，破坏性副作用只能放在确认分支。命令式 Popover 用 `useAnchoredPopover`（库未导出 `PopoverAnchor`）。`v-tooltip` 无指令形态：桥接组件 `AppTooltip` 内置 `CaomeiTooltipProvider` + `Trigger as-child` + `Content`，方位来自 Vue AST 的 `directive.modifiers`（不是 `arg`）；包装组件若被外层 `as-child` 触发器当子节点，须 `inheritAttrs: false` + `$attrs` 绑到内层触发器，否则外层 aria / 事件被吞。`registerLocale` 写普通对象、provider 文案是 computed，异步注册晚于首帧会永久回落默认文案，故在模块顶层静态注册。

> 5. **可空字段的绑定（2026-11-03 第七十阶段条目 2a 沉淀）**：caomei 的字段组件（`Input` / `Password` / `Textarea`）`modelValue` 只接受 `string | undefined`，而设置项的通用类型 `SettingFormValue` 含 `null`（DB 未设置为 null）。B3 采用三个薄适配层（`components/admin/settings/setting-{input,password,textarea}.vue`）在边界做 `null → ''` 归一，避免在 200+ 处绑定上重复写回写；`Select` / `MultiSelect` 的 `options` 只接受对象数组（PrimeVue 接受 `string[]`），字符串选项须映射为 `{ label, value }`。新增适配层时注意 Nuxt 组件名为**目录前缀**（`AdminSettingsSettingInput`），文件内使用须显式 import 或写全名，否则标签会静默解析为未知元素、页面少渲染控件且不报错。

> 6. **B3 字段 / 卡片 / 表格 / 步骤契约（2026-11-05 第七十阶段 B3 沉淀）**：`InputNumber` 的步进按钮由 `controls` 控制且默认 `true`，PrimeVue `showButtons` 默认 `false`，原本无步进的字段须显式 `:controls="false"`。`Card` 传 `#header` 会整段替换默认头（含 `#title`），且外层是 flex 容器，自定义 header 需 `flex: 1; width: 100%`，否则标题被压成内容宽度并左对齐（实测 248px 位移）。`ColorPicker` 的 `modelValue` 必须带 `#` 的 CSS 颜色串（PrimeVue 旧契约是裸 hex，否则回退默认红色）。`DataTable` 的 `@page` 是 1 基页码，并建议绑定受控 `:page`；筛选重置只改请求参数时，分页器 UI 不会回落。`Stepper` 没有面板容器（无 StepPanels / StepPanel），步骤内容由页面按 1 基数字 `v-model` 渲染（PrimeVue 为字符串步号）；caomei `linear` 默认 `true`（PrimeVue 默认 `false`），开启时可回退到任意已访问步骤、前进仅 1 步，且 trigger / 焦点层同样受限，**不提供**「仅当前步可点」；要复刻须给 `StepperItem` 显式 `:disabled`。`Image` 不透传 `width` / `height` 到内层 `img`（`$attrs` 只落根元素）且根元素默认无高度，尺寸由包装层承载并显式给高度 / `height:auto`。Reka `Avatar` 根是 fragment，叠加 `useAvatar` 异步 URL 与 SSR/CSR 差异会在 hydration mismatch 后卸载时触发 `insertBefore` 崩溃；定向做法是 `ClientOnly` + 同尺寸占位，根因是会话数据未单一来源。`Select` 提供 `#value` 插槽后不再渲染内建 placeholder（未知值自兜底）；`Input` 的 `:value` 会被 `vModelText` 挂载时覆盖，只读回显用 `:model-value`。

> 7. **剩余表单 / 展示族的收口契约（2026-11-08 第七十二阶段条目 2 沉淀）**：`CaomeiMultiSelect` **无** PrimeVue 的 `filter` 搜索能力（选项列表短时可接受，长列表需改用 `CaomeiAutoComplete` 或上游补能力）；`CaomeiInputNumber` 的 `controls` 默认 `true`（PrimeVue `showButtons` 默认 `false`），原无步进字段须显式 `:controls="false"`；`CaomeiCard` 默认 `outlined`（描边、无阴影），对齐 PrimeVue Card 的阴影观感用 `variant="elevated"` + `--caomei-card-shadow: var(--m-shadow-card)`，内边距用 `padding="lg"` 对齐 1.5rem；`CaomeiCard` 根元素把字号固定为 14px，需要 16px 正文时在卡片类上显式 `font-size: 1rem`；`CaomeiRadioGroup` 包裹 `CaomeiRadioButton`（`name` 落组、`id` 落选项供外部 label）；`CaomeiProgressSpinner` 的 `strokeWidth` 是 CSS 长度（不随尺寸缩放），尺寸走 `--caomei-progress-spinner-size`；`CaomeiDatePicker` / `CaomeiMultiSelect` 无 `fluid`，全宽用 `--caomei-date-picker-max-width` / `--caomei-multi-select-max-width: 100%`（或 `none`）在组件根上解除 20rem 上限。
### 6.3 有意差异

迁移**接受** 16 条有意差异（影响面最大的三条：`Select filter → AutoComplete` 2 处、`Tag severity → tone` 125 处、`Dialog title` 必填）。逐条差异、momei 侧核对动作与判定口径见 caomei-ui 交接计划 §6，本方案不重复。

> 0.2.0 的 AutoComplete `strict` 使差异 #1 的替代写法可显式保持「自由文本不写入模型」的原语义（等价 PrimeVue `forceSelection`）；核对时按此口径判定，差异本身仍成立（组件已由 Select 改为 AutoComplete）。

### 6.4 组件替换实测陷阱（2026-11-09 第七十二阶段收口沉淀）

以下为迁移完成后复核出的「组件替换后样式静默失效 / 几何漂移」实测项，后续新增页面或再次替换组件时按此核对：

- **`CaomeiCard`**：根元素固定 `font-size: 14px`，`variant="elevated"` 的背景取 `--caomei-color-bg`（暗色为卡片面 surface-100）。对齐迁移前 PrimeVue Card（16px、暗色 surface-0）需在卡片类上显式 `font-size: 1rem` 与 `--caomei-card-bg: var(--m-surface-0)`；Aura xl 圆角用 `--caomei-card-radius: 12px`。
- **`CaomeiToolbar`**：默认 `inline-flex` 且自带边框 / 内边距；页面以 `.p-toolbar` 写的覆盖在卸载后会静默失效，必须改用 `.caomei-toolbar` 并补 `display: flex; width: 100%`。
- **图标几何**：lucide 图标按 `:size` 渲染固定方形盒（1rem 下 14px），PrimeIcons 的 1rem 字形 advance ≈12.45px、行盒 16px；批量替换会让行内文本出现 1–3px 位移，parity 须按区域实测登记，不能按「同类图标」整体放行。

## 7. 分批执行计划

批次划分、执行主体与出口条件以 caomei-ui 交接计划 §2 / §4 / §5 为唯一事实源；本文档只写 momei 侧的批次内容、产出物与依赖。

| 批次 | momei 侧内容 | momei 侧产出物 | 依赖 |
| :--- | :--- | :--- | :--- |
| **接入基座**（momei 侧新增） | 引入 `caomei-ui@0.2.0`（基础层 `theme.css`，0.2.0 起取代 `styles.css`）与 `caomei-ui/nuxt` 模块、模块自动导入的 `useLocale` / `provideLocale`（`CaomeiConfigProvider` 包裹与 `primevue-i18n` 插件替换延后到启用 caomei-ui 组件的批次）、CSS `@layer` 顺序、双库并存白名单载体、开工重新取数（§3.4）。**0.1.0 基座已落地，已于 2026-09-24 重锚到 0.2.0**（§3.6） | 双库可同时加载的最小可用基座 + 白名单单点配置 + `keyCss` 复测与配额回落 | npm `caomei-ui@0.2.0` 已发布 |
| **B0b 视觉验证回归基座** | 在迁移前采集基线，并升级为可自动比对的三层回归（单元 / E2E / 截图，见 §8.2）：列表页 / 表单（设置）页 / 浮层各 1 页，含关键元素计算样式快照与环境元数据（浏览器与版本、视口、主题与明暗、locale、`@layer`） | 基线采集脚本 / 命令、比对脚本、CI 接入、阈值策略、环境、两仓 commit、快照日期齐全的可复现记录 | 接入基座；**不依赖 M5** |
| **全局 token 语义层**（momei 侧新增） | 按 §5.2 第 ① 层，以并存桥接方式引入 `--caomei-*` 语义 token 与 caomei `momei` 预设，保留 `--p-*` 供给未迁移组件 | 语义层映射说明 + `@layer` 顺序记录 + 视觉回归无差异证据 | 接入基座 + B0b（需先有比对能力才可判定无回退） |
| **B2 数据类页面** | 先做**试点页 1-2 个**（端到端验证「接入 → token → 图标 → 组件 → 测试改写 → 回归」全链路），再推 20 个 `<Column>` 文件：`pages/admin/posts`、`users`、`friend-links`、`comments`、`submissions`、`subscribers`、`waitlist`、`external-links`、`ad/campaigns`、`ad/placements`、`migrations/link-governance`、`components/admin/admin-taxonomy-page.vue`、`components/admin/ai/task-list.vue`、`components/admin/marketing-campaign-list.vue`、`components/admin/settings/{admin-notification-settings,agreements-settings,notification-delivery-log-list,setting-audit-log-list}.vue`、`components/settings/{notification-history-list,settings-api-keys}.vue` | 试点结论（链路可行性 + 耗时画像）、逐页功能回归（排序 / 分页 / 选择 / 列插槽）+「文件 → 改动点」清单 | 接入基座 + B0b + 全局 token 语义层 |
| **前置：`1.0.0-rc.1` 升级与 token 角色接线**（第六十九阶段条目 1） | 精确锁定升级；补接 `-color-*-text` ×5 与 `-color-control-border`；`dependabot.yml` 增 `ignore`；重采 18 条 `test:visual` 用例（14 张截图 + 2 条桥接 + 2 条对比度契约）+ 重校准 34 条 parity 允许清单 + `keyCss` 复测；`DataTable` 两处上游修复的定向回归 | 升级记录 + 桥接契约断言 + 包体复测 + 偏差登记 | npm 发布（§3.10） |
| **B3 表单与设置页面**（第七十阶段；2026-11-04 进度：2a 设置主体 / 2b 主题工作台 / 2c 通知管理 / 条目 3 安装向导（87 处，`Stepper` + `Accordion` 族首次生产迁移）与条目 4 用户设置 / 认证 / 提交页（6 条路由 / 16 文件 / 119 处，`reader` 档首用）已完成，B3 路由迁移面清零） | `components/admin/settings/*`、`components/settings/*`、`components/installation/*` 与 auth / submit 等表单页，另含共享依赖 `components/admin/admin-floating-actions.vue` 与 `/admin/notifications` 整路由（2026-11-03 复算 **598 处 / 54 文件 / 38 个组件族**，占剩余面 54.7%；开工时以脚本家族分桶复核） | 表单交互回归（校验 / 提交 / 提示）+「文件 → 改动点」清单 | 第六十九阶段（浮层族与 locale 先行） |
| **B4 前段：剩余路由与图标**（第七十一阶段，2026-11-06 立项；条目 1 已完成：参考态 14 条 / 28 张、[B4 迁移清单](./2026-11-06-b4-migration-inventory.md) 落盘；条目 2 首批 `/admin/snippets` 迁移待复审） | 剩余全部路由整迁（管理端编辑器 / 仪表盘 / 日历 / 片段 / AI 任务详情 + 公开页与布局壳；已迁移的 `/admin/friend-links`、`/admin/migrations/link-governance`、`/admin/submissions` 与认证 4 页 / `/submit` 仅随图标与布局壳复核；2026-11-06 口径组件 482 处 / 82 文件）、图标全量替换（411 处 / 94 文件；22 处品牌图标走 `mdi mdi-*`，389 处走 `@lucide/vue`）、测试与 E2E 改写（mock 2 文件 / E2E 9 处）、`--p-*` 不在本段清理 | 全量测试与 E2E 通过 + 三层视觉回归 +「文件 → 改动点」清单 | B3；库侧 M5 能力**已于 2026-09-19 交付，不再阻塞** |
| **B4 收尾：token 切换与卸载**（第七十二阶段，2026-11-08 立项） | `--p-*` 1,420 处 / 136 文件语义层反向切换 + 幻影 token 清理（backlog #11 的 S1）+ `p-*` class / `.p-*` 选择器 / `:deep()` / `:global()` 清理 + `plugins/primevue-i18n.ts` 与 Aura 预设移除 + 卸载 `primevue` / `@primevue/*` / `@primeuix/*` / `primeicons` | 包体对比记录 + PrimeVue 相关产物归零 + `keyCss` 回落确认 | 第七十一阶段（已完成）；**token 清零与卸载必须同批**（卸载会使 `--p-*` 定义源消失） |

> **浮层族位置调整（2026-11-01）**：浮层（Dialog / Drawer / Popover / DropdownMenu / Menu / ConfirmDialog / `useConfirm` / `useToast` / `v-tooltip`）原并入 B4，现**前移到第六十九阶段**——settings 族组件自带 3 个弹窗，浮层不先行则 B3 无法做到「路由内组件来源唯一」；同时在册族的「浮层显式豁免」需要与 `rc.1` 基线重采同批收缩，避免两个变量叠加在同一批视觉归因上。

**开工顺序（2026-09-19 更新；2026-11-01 重切、2026-11-06 二次切分见下）**：库侧 B0a 资产（已交付）→ 库侧 B1 补齐（已交付，含 M5）→ **接入基座（momei 侧）** → **B0b 视觉验证回归基座** → **全局 token 语义层** → B2 试点页 → B2 全量 → B3 → B4。（2026-11-01 重切后：69 `1.0.0-rc.1` 升级 + 浮层族 + locale → 70 B3 → 71 原定「展示族 + 图标 + 测试 + 卸载」。**2026-11-06 二次切分**：71 = 剩余全部路由 + 图标 + 测试守卫；72 = token 切换 + 卸载。依据：剩余面 482 处组件 + 411 图标 + 1,420 token 合计约 2,500 处，是 70 的 4 倍；且 token 清零与卸载必须同批、属全局主题切换。）

> **momei 侧新增批次说明**：「接入基座」与「全局 token 语义层」两项在 caomei-ui 交接计划的既有批次表（B0b / B2 / B3 / B4）中没有编号，属本文档按开工实际依赖补充的 momei 侧执行面，不改变库侧既定批次编号。

**B2 试点页已落地（2026-09-25）**：试点页定为 `/admin/comments`（管理端评论列表），按路由整体切换并登记到 `CAOMEI_UI_ROUTE_PREFIXES`。链路结论、实际耗时画像、「文件 → 改动点」清单、视觉差异逐项归因与发现的阻塞/修正建议见 [回归记录 M4 节](../../reports/regression/archive/2026-09-20-to-2026-09-25-phase67-migration.md)；共享壳过渡策略与在册范围判定见 §5.5；已顺带闭合的原缺口：`@lucide/vue` 由传递依赖升为 momei 直接依赖（试点页在 momei 模板直接引用图标）。

**第六十八阶段已归档（2026-10-24）**：B2 侧完成 `pages/admin` 10 个数据列表路由与 3 个组件型目标（4 条 host 路由）的整路由迁移（共享壳过渡组件 5 件套统一消费 V2，`CAOMEI_UI_ROUTE_PREFIXES` 终态 15 项、parity 门禁 `PENDING_ROUTES` 清空），并落地 `ownedFiles`、路由级在册族增量与子路由例外三项守卫机制（§5.5）；`caomei-ui` 侧完成 `0.3.0` 升级与基线复测，并把版本口径按升级纪律对齐到 `0.6.0`（§3.7 / §3.8）。批次轨迹原为 67–70 四段，2026-11-01 把 **69 / 70 两段重切为 69–71 三段**（67 / 68 归档结论不变，批次总跨度 67–71）：**69 `1.0.0-rc.1` 升级 + 浮层族 + locale 接线 / 70 B3 表单与设置 / 71 展示族 + 图标全量 + 测试改写 + PrimeVue 卸载**（2026-11-06 再切分为 71 剩余路由与图标 / 72 token 切换与卸载，见 §7）。重切依据：2026-11-01 复算的剩余迁移面为 PrimeVue `1,161 处 / 146 文件`、`primeicons 556 处 / 142 文件`，按第六十八阶段吞吐无法在第七十阶段收口（§3.10）。逐批记录见 [待办归档](../../plan/todo-archive.md) 的第六十七 / 第六十八阶段归档块与各回归归档分片。

## 8. 验收与质量门

### 8.1 质量门

每批合并前必须满足仓库既有门禁，不因迁移降低标准：

- `pnpm lint` 零 error、`pnpm lint:css`、`pnpm lint:md` 通过。
- `pnpm typecheck` 零 error。
- 受影响范围的定向单元测试通过；批次收尾跑 `pnpm test`。
- **视觉验证回归三层通过**（单元 / E2E / 截图，见 §8.2）；截图层差异必须逐项归因，不得以放宽阈值替代归因。
- `pnpm build` 无报错；B4 收尾对生产产物做等价冒烟。
- 每批改动进入 A 阶段 Review Gate（`@code-auditor`）；涉及界面 / 样式时另经 `@ui-validator` 浏览器验证。

### 8.2 视觉验证回归（三层强制项）

迁移期间必须建立**可自动比对**的视觉验证回归，取代「只采集一次性基线截图」的做法。三层各司其职，缺一层即视为该批验收不完整：

| 层 | 载体 | 迁移前 | 迁移后 | 判定 |
| :--- | :--- | :--- | :--- | :--- |
| **① 单元层** | Vitest + Vue Test Utils 组件渲染断言 / 快照 | 采集受影响组件渲染结果与关键 DOM / 类名 / ARIA 断言 | 同型断言必须继续通过 | 结构性回归（插槽、可访问名、状态类） |
| **② E2E 功能层** | 既有 Playwright 17 个 spec（`pnpm test:e2e` / `test:e2e:critical`） | 迁移前全绿 | 每批迁移后同断言全绿 | 行为回归（排序 / 分页 / 校验 / 提交 / 浮层开关） |
| **③ 截图识别层** | 新增 Playwright `toHaveScreenshot` 视觉回归工程（**独立 project / config**） | 采集并提交基线快照 | 逐批比对，差异超阈值即失败 | 像素级观感回归 |

**截图识别层的落点与纪律**：

- **独立工程**：截图层落在独立 Playwright project / config 中，**不得并入既有 `test:e2e` default project 的 `testMatch`**；必须显式声明「不改变 `pnpm test:e2e` / `pnpm test:e2e:critical` / `pnpm test:e2e:review-gate`（`run-review-gate-ui-baseline.mjs`）的既有断言语义与证据产出」。
- 采集对象：列表页 1 个（优先管理端主路径）、表单 / 设置页 1 个、浮层 1 个；覆盖浅色 / 深色两套主题与目标 viewport。
- 环境必须**可复现**：固定浏览器渠道与版本、固定 viewport / deviceScaleFactor、固定 locale 与时区、关闭动画（`animations: 'disabled'`）、隐藏光标（`caret: 'hide'`）；基线快照随仓库提交。
- 阈值策略：以明确的 `maxDiffPixelRatio` / `maxDiffPixels` 阈值判定，阈值只能通过显式评审调整，禁止为「让测试变绿」而放宽。
- 动态区域（时间戳、随机封面、用户头像等）必须用 `mask` 显式遮蔽，不得依赖像素容差兜底。
- 跨环境差异（CI 与本地渲染差异）若无法消除，则**以 CI 生成为唯一基线来源**，不采用本地快照作为判定依据。
- **成本预算与基线存储（第六十七阶段 M2 落盘）**：
    - CI 增量耗时：本机实测约 1.4–2.4 分钟（6 用例，串行 1 worker，不含构建复用）。
    - 基线快照体积：6 张合计 663,994 字节（约 664KB），单张最大 193KB（设置页）。
    - 阈值口径：仅用绝对上限 `maxDiffPixels`（当前 200）+ 单像素容差 `threshold`（当前 0.2），不设比例兜底（`maxDiffPixelRatio` 与绝对上限取较小值时会被压制，故不配置）。
    - 保留策略：基线随仓库提交，由 `pnpm test:visual:update` 原地覆盖、不做历史副本堆积（历史即 git 记录）；失败产物 actual / diff 落 `test-results/visual/` 且不入库。
    - **不引入 Git LFS（2026-09-24 决策）**：当前体量与单文件尺寸远低于 LFS 适用区间（单张 <200KB、全量 <1MB），而 LFS 会引入硬前置——`git-lfs` 未安装时 checkout 得到指针文件、比对静默失真；CI 需 `lfs: true` 并消耗带宽配额；tarball / `git archive` 不含 LFS 对象，使「基线随仓库提交」在下载场景不可复现。仓库历史体积的实际驱动是 `pnpm-lock.yaml` churn（833 个 blob / 743MB 未压缩），非图片，故 LFS 亦无法改善仓库体积。**再评估触发线**（命中任一即重新评估 LFS，或改用「CI artifact / 专用分支」方案）：① 单张快照 > 1MiB；② `tests/visual/__screenshots__` 总量 > 25MiB；③ 截图相关 `.git` 增量 > 50MiB；④ 快照数量 > 150。

**判定口径**：以迁移前基线为准逐项归因；属于 16 条有意差异的按 §6.3 核对，**不属于差异清单的视觉变化不得静默出现**。视觉差异的批准必须留下记录（差异条目编号或显式接受说明）。

采集与判定方法的上游依据由 caomei-ui 交接计划 §7 定义；momei 侧在此之上补齐上述自动化与阈值纪律。

### 8.3 回归

- 承载者：momei 既有 [Weekly Regression](../../../.github/workflows/regression-weekly.yml)（`pnpm run regression:weekly` + typecheck + build + lint:css / lint:md + 包体预算 + 覆盖率）。
- 强度：不要求每批跑全量 E2E；**每批合并后至少经过一次每周回归且无新增失败**，新增失败逐条归因处理后才进入下一批。
- 跨仓自动化（「caomei-ui 变更即验证 momei」）不在本方案范围，需另行授权。

### 8.4 包体对比

- 对比点：B0b 基线（PrimeVue 在产物内）↔ B4 收尾（PrimeVue 卸载后）。
- 记录项：构建命令与两仓 commit；产物总量与 gzip / brotli 体积；按 chunk 体积；PrimeVue 与 primeicons 相关 chunk 是否归零；快照日期。
- 判定口径：记录含命令 + commit + 日期即视为可复现；PrimeVue 与 primeicons 相关 chunk 归零；总量与主 chunk 体积变化有数值。阈值由 momei 既有包体预算（`test:perf:budget` / `.github/perf/bundle-baseline.json`）承担；除 §8.4.1 记录的并存期配额（`keyCss` 临时 85KB，**已于 2026-09-24 在 0.2.0 重锚批次内回落至 70KB 并刷新基线**——口径已复测澄清，见 §8.4.1）外，本方案不预设其他新阈值。

#### 8.4.1 并存期配额与门禁度量口径修正（2026-09-20 用户决策；2026-09-22 按 0.2.0 重定）

**以下内容（至「2026-09-22 按 0.2.0 重定」之前）为 2026-09-20 在 `caomei-ui@0.1.0` 形态下的取证与决策快照。** 该快照的 `keyCss` 结论已被 0.2.0 推翻，保留作为历史依据；据此可判断回落可在 0.2.0 升级批次提前完成，无须顺延到 B4。

并存期两套组件库样式必须同时进产物，而 caomei-ui 的 `styles.css` 是**单一全量文件**（167,585 B 原始 / gzip 25.60 KB），无法按组件裁剪。M1 接入基座后实测：

| 指标（gzip） | 口径修正前 | 修正后实测 | 门禁配额 | 说明 |
| :--- | ---: | ---: | ---: | :--- |
| `keyCssGzipBytes` | 59,795 | **75,110**（+15.3KB，+25.6%） | 70KB → **85KB** | caomei-ui 全量样式注入导致的并存期增长 |
| `coreEntryJsGzipBytes` | 210（无意义代理） | **336,333**（88 个 JS） | 260KB → **360KB** | 度量对象修复后重新定标 |
| `maxAsyncChunkJsGzipBytes` | 126,807（含 admin chunk） | **49,055** | 130KB | 修正 manifest 路径后 admin chunk 正确排除 |

**2026-11-05 更新**：B3 后入口实测 369,212 B（360.56KB），原 360KB 配额越线 572 B；经用户确认按「优化评估 + 重新定标」上调至 365KB（373,760 B），依据见 [质量门阈值重定标](2026-11-05-quality-gate-recalibration.md)。

**同期修正的两个既有度量缺陷**（非本迁移引入，但会使上表数字失真，故一并修正）：

1. `coreEntryJsGzipBytes` 原先在入口识别失败时回退为「gzip 体积最小的 3 个 chunk」，实测只量到 3 个 70 字节的运行时垫片，使该检查恒真。现改为读取 **Nuxt 客户端 manifest** 的 `entrypoints` + `preload` JS（`scripts/perf/check-bundle-budget.mjs` 的 `collectEntryPayloadFilesFromManifest`），实测入口启动载荷为 **88 个 JS / 336,333 B**。因该预算从未真正生效、无有效基线可沿用，按实测值重新定标为 `360 * KB`（约 10% 余量）；若后续要收紧，应作为独立的性能目标而非迁移前置。
2. `maxAsyncChunkJsGzipBytes` 原先读取的 manifest 路径（`chunks/build/client.precomputed.mjs`）已被 Nitro 改为 `chunks/virtual/precomputed.mjs`，异常被 `catch` 吞掉，导致 admin 路由 chunk 长期未被排除而虚高（旧值 126,807 中含 admin chunk）。修正路径后 admin 侧共排除 24 个路由 chunk 与 47 个关联 chunk，实测降至 **49,055 B**。
3. `mode=error`（阶段收口 / 发版前检查使用的 `test:perf:budget:strict`）下，预算项「无法度量」（skipped）现计为失败，避免入口识别失效时被静默放过。

该增长即风险登记 #3「双库并存期包体膨胀」的预期代价。经用户决策采用**显式且可撤销**的并存期配额：

- `scripts/perf/check-bundle-budget.mjs` 的 `keyCssGzipBytes` 放开至 `85 * KB`，并在脚本内注明原因与回落要求。
- `.github/perf/bundle-baseline.json` 同步刷新为并存期基线（含 `note` 字段说明）。
- **B4 卸载 PrimeVue 后必须回落**：`keyCssGzipBytes` 恢复 `70 * KB` 并刷新基线；届时 PrimeVue 主题样式退出产物，预期 CSS 重新低于 70KB。未回落即视为 B4 未完成。

**2026-09-22 按 0.2.0 重定（重要）**：上表的并存期增长（`keyCssGzipBytes` **59,795 → 75,110**，+15.3KB gzip；门禁配额同步由 70KB 放开至 85KB）**其唯一驱动是 0.1.0 的单体 `styles.css`（167,585 B / gzip 25.60 KB）**。`caomei-ui@0.2.0` 已移除该单体文件，改为：

- 基础层 `caomei-ui/theme.css` 实测 **5,880 B / gzip ~1,089 B**（`injectStyles` 的注入物；gzip 值随压缩实现可有 ±1 B 差异）；
- 组件样式逐模块产出（约 73 个组件 CSS；`dist/` 下共 75 个 CSS，含基础层与图标样式），由打包器 tree-shaking 按需丢弃——momei 当前零 caomei-ui 组件消费，故**预期组件样式零进入产物（以 0.2.0 升级批次的 `keyCss` 复测为准）**。**复测已确认零进入产物**（产物仅含基础层 `.caomei-root` 与 `--caomei-*` token，`caomei-button` 出现 0 次，见 [回归记录](../../reports/regression/archive/2026-09-20-to-2026-09-25-phase67-migration.md) M1b 节）。注：该结论对应「尚未消费任何 caomei-ui 组件」的重锚时点；自 B2 开始消费组件后，按需组件样式会进入对应路由 chunk（首个实例见 [回归记录](../../reports/regression/archive/2026-09-20-to-2026-09-25-phase67-migration.md) M4 节「包体归因」）。

因此：

1. **升级到 0.2.0 后必须复测 `pnpm test:perf:budget` 的 `keyCss`**；预期其回落到 `70KB` 预算以内（相对 0.1.0 的 75,110 至少下降约 14KB gzip）。**已于 2026-09-24 复测：实测 60,684 字节，组件样式零进入产物，符合预期**（该口径已于 2026-09-26 在 0.3.0 批次复测澄清，见下）。
2. 复测确认后，**在 0.2.0 升级批次内即回落配额与基线**（`scripts/perf/check-bundle-budget.mjs` 的 `keyCssGzipBytes` 恢复 `70 * KB`；`.github/perf/bundle-baseline.json` 刷新），**不再顺延到 B4**；原「B4 必须回落」的约束随之改为「若 0.2.0 升级批次已回落，B4 只需确认未反弹」。**已于 2026-09-24 完成（第六十七阶段 M1b）。**
3. 后续 B2~B4 逐批迁移时，caomei-ui 组件样式随消费方 chunk 归属（路由页消费进路由 chunk，入口 / 全局壳消费进 `keyCss`）；每批收尾的 `keyCss` 变化应归因到基础层 / 入口 CSS 侧变更（含全局壳新消费组件的样式），不得出现无法解释的跃升。

**口径复测结论（2026-09-26，`caomei-ui@0.3.0` 升级批次，第六十八阶段条目 1）**：`.github/perf/bundle-baseline.json` 原「momei 当前零 caomei 组件消费故组件样式零进入产物」的前提仅成立于 0.2.0 重锚时点，与 B2 试点页已消费 5 个 caomei-ui 组件的冲突已按实测澄清——组件样式**随消费方 chunk 归属**：当前消费面（B2 试点 5 族）的组件样式落在路由 chunk（`comments.*.css` 含 `caomei-badge` 等），入口 `entry.*.css` 仅含基础层（`.caomei-root` 与 `--caomei-*` token；在册组件类零命中，`caomei-select` / `caomei-input` / `caomei-skeleton` 的命中均为 `--caomei-*` token 名）；若入口 / 全局壳消费组件，其样式将计入 `keyCss`。**归因更正**：`0.2.0` 与 `0.3.0` 的基础层字节级一致（`dist/styles/index.css` 同 sha256），**`0.3.0` 升级对包体三项指标贡献 0**；现行 `keyCss` 60,896 字节（59.47KB / 70KB 配额）为 0.2.0 期（M3 token 桥接后）既达值，较 M1b 期（2026-09-24）60,684 的 +212、`coreEntryJs` 337,008（+675）、`maxAsyncChunkJs` 49,147（+92）均为**相对 M1b 期基线的累计差**（入口 CSS 侧净增量，主因 M3 `html:root` 桥接块），非 0.3.0 单批增量。基线 JSON 指标与 `note` 已按该口径刷新，`docs/standards/performance.md` 同步闭环。

**复测结论（2026-10-13，`caomei-ui@0.6.0` 漂移收口）**：基础层因库侧 0.4.0 新增 `field-shell.css` 由 5,880 B / gzip 1,089 B 增至 **9,492 B / gzip 1,719 B**，`keyCss` 实测随之由 60,896 B 升至 **61,311 B**（59.87KB / 70KB 配额，**+415 B，未越线**）。同口径（gzip）对照：基础层 **+630 B** 对 `keyCss` **+415 B**，差 215 B 为与入口既有 CSS 合并压缩的收益。同期 `coreEntryJs` 343,968 B（+6,960，未越 360KB）与 `maxAsyncChunkJs` 50,346 B（+1,199，未越 130KB）**不落在 caomei-ui**（其 JS 产物未变），系 0.3.0 批次之后其他依赖变更（nuxt 4.5.2→4.6.1、`@sentry/nuxt` 10→11 等）的累计差，本批未做逐提交字节对照、不作归因结论。**基线状态显式记录**：`.github/perf/bundle-baseline.json` 保持 0.3.0 批次口径不变，其 `keyCssGzipBytes` 参考值 60,896 已**低于**当前实测 61,311（差 415 B）、`coreEntryJsGzipBytes` 参考值 337,008 亦低于当前 343,968（差 6,960），本批**不刷新基线**；是否重取交由 B2 各批或 B4 决定。

**预判（2026-11-01，`caomei-ui@1.0.0-rc.1` 升级立项时；实测前不入基线）**：基础层 `dist/styles/index.css` 由 9,492 B / gzip 1,683 B（`gzip -9` 复测口径；同节 0.6.0 批次的 1,719 B 为 `gzip` 默认级别（-6）口径，差值 36 B 不影响结论）增至 **20,595 B / gzip 2,824 B**（+11,103 B raw / **+1,141 B gzip**），增量来自 `forest` / `ink` / `sakura` 三套新设计预设与 6 个新 token 角色（§3.10）。按 0.6.0 批次的合并压缩收益比（基础层 gzip `+630 B` → `keyCss +415 B`，约 `0.66`）推算，`keyCss` 预期 **+750 B（按 0.66 合并压缩收益折算）~ +1,141 B（无合并收益上界，即基础层 gzip 增量）**，即 61,311 B → **62,061 ~ 62,452 B（60.6 ~ 61.0 KiB）**，仍在 70 KB 配额内（注意：`keyCss` 增量通常小于该上界，仅在无合并收益时才等于基础层 gzip 增量 1,141 B）。该值须由第六十九阶段条目 1 实测确认；若实测越线，优先把「三套未消费预设改为按需子路径」回灌上游，而不是放宽配额。基线 JSON 与 [性能规范](../../standards/performance.md) 的数值在实测通过后方可三处联动刷新。

**实测（2026-11-01，`caomei-ui@1.0.0-rc.1` 升级批次）**：基础层 raw 9,492 → **20,595 B**、gzip -9 1,683 → **2,824 B**；`keyCss` 实测 **62,382 B（60.92KiB）/ 70KB**：较 0.7.0 批次（61,276 B）**+1,106 B**、较 0.6.0 批次（61,311 B）+1,071 B，落在预判 `+750 ~ 1,141 B` 区间内（0.66 折算给出下限 753 B；按增量口径约在区间 91% 处）。基线 JSON **本批不刷新**（沿用 0.3.0 批次口径 60,896 B，实测已高于基线），是否重取仍交由 B4 决定；[性能规范](../../standards/performance.md) 的 70KB 配额不变。

> 说明：上表同时记录的两个既有度量缺陷修正（`coreEntryJsGzipBytes` 入口口径、`maxAsyncChunkJsGzipBytes` manifest 路径）与本迁移无关，继续有效，不随 0.2.0 回退。

#### 8.4.2 B4 卸载实测与配额回落（2026-11-09，第七十二阶段条目 4）

PrimeVue 及其生态依赖（`primevue` / `@primevue/{core,forms,icons,nuxt-module}` / `@primeuix/{styled,styles,themes,utils}` / `primeicons` / `primelocale`）已全部卸载，`plugins/primevue-i18n.ts`、Aura `MomeiPreset`、`cssLayer`、`dedupe` / `optimizeDeps` / Nitro inline 的 PrimeVue 项与 `primeicons.css` 同步移除；`p-*` class、`.p-*` 选择器与 PrimeVue 专用 `:deep()` 清零，路由择库机制（`lib/ui-library.ts`）删除，改由 `tests/modules/primevue-residual-guard.test.ts`（全量零残留）+ 保留的 `overlay-family-residual-guard.test.ts`（浮层族专用）双层兜底。

| 指标（gzip） | 卸载前（条目 3 收口） | 卸载后实测 | 配额（三处联动） | 说明 |
| :--- | ---: | ---: | ---: | :--- |
| `coreEntryJsGzipBytes` | 359,061 | **329,891**（322.16KB，-29,170） | 370KB → **335KB**（343,040） | PrimeVue / PrimeUIX 运行期代码退出入口 chunk |
| `keyCssGzipBytes` | 64,006 | **60,482**（59.06KB，-3,524） | 70KB → **62KB**（63,488） | `primeicons.css` 与 PrimeVue 组件 / 主题样式不再进入口 |
| `maxAsyncChunkJsGzipBytes` | 56,781 | 56,781 | 130KB（不变） | 无变化 |

**卸载同时必须补回的两条全局基线**（原先由 PrimeVue 主题运行期注入，源码从未声明）：

1. `* { box-sizing: border-box }`——缺失后 `main.layout-default__main` 由 1440 撑到 1504，整页居中右移 64px，一次造成 14 张视觉基线失败；
2. `:root` / `.dark` 的 `color-scheme`——缺失后暗色下原生表单控件（如 Markdown 编辑器的裸 `textarea`）回落 UA 白底，造成 1 张基线失败。

两条已写入 `styles/main.scss` 的 `@layer momei-base`；补齐后 `test:visual` 32/32、`parity` 83/83。验收口径与证据见 [回归记录](../../reports/regression/current.md) 的 2026-11-09 条目 4 窗口。

### 8.5 逐批清单

B2 / B3 / B4 各产出一份「文件 → 改动点 → 依据指针（差异编号 / 映射表条目 / 库侧能力项）」清单并留存；清单文件数须与该批统计口径一致，不保留无依据行。

## 9. 风险登记与缓解

| # | 风险 | 影响 | 缓解 |
| :-: | :--- | :--- | :--- |
| 1 | **样式 / 主题耦合是最大盲区**：1403 处 `--p-*` + `.p-*` 选择器 122 处（SCSS/CSS 6 文件 + `.vue` 26 文件）+ 119 处 `:deep()`，momei 已把 Aura 调成自己的设计语言 | 无法靠计数判断完成度，易出现观感回退 | token 对照表 + 计算样式 / 截图基线逐项闭环；按消费点核对多义色阶；B4 前保持"不属于差异清单的变化不得静默出现" |
| 2 | **B4 依赖库侧 M5** | ~~浮层 / 展示类 8 个组件无法按现行 API 迁移~~ **已解除（2026-09-19）** | M5 十项已交付、B1 出口条件达成、caomei-ui Phase 7 第二阶段已归档；0.2.0（库侧 Phase 11）进一步补齐 Select 分组 / Tag 可选态 / DropdownMenu 子菜单等能力，B2 / B3 / B4 均不再受库侧阻塞 |
| 2b | **截图回归的环境脆弱性**：跨 OS / 浏览器渲染差异、字体、动画、动态数据导致假阳性 | 视觉回归被误判为失败或被迫放宽阈值，失去守线意义 | 固定浏览器 / viewport / locale / 时区、关闭动画、mask 动态区域；以 CI 生成为唯一基线来源；阈值调整必须显式评审 |
| 2c | **npm 本地联调形态误提交**：临时改用 `file:../caomei-ui` 后忘记改回 | CI / Docker / Vercel 解析失败 | 提交前检查 `package.json` 与 `pnpm-lock.yaml` 中 `caomei-ui` 协议；把该检查写入批次清单 |
| 3 | **双库并存期**：两套 token 与组件样式同时进产物，组件同名不同源 | 主题互相覆盖、同路由混用风险（**包体膨胀风险已随 0.2.0 大幅缓解**） | 按路由白名单隔离（`lib/ui-library.ts` 单点事实源）、整路由迁移完成才切换；同名 composables 由 `modules/caomei-ui-coexistence.ts` 隔离；包体口径见 §8.4.1——单体 167KB 样式已被基础层（gzip ~1KB）+ 按需组件样式取代，`keyCss` 配额在 0.2.0 升级批次回落至 70KB |
| 4 | **命令式 API 与锚点定位**：7 处 `.toggle(event)`（生产 6 / 测试 1）依赖事件坐标定位 | 需结构改写，可能引发浮层定位回归 | 库侧 M5-4 / M5-6 已定案为声明式写法；逐处 UI 复核；改写点登记到 B4 清单 |
| 5 | **SSR / hydration 稳定性**：两侧组件均用 portal / teleport，momei 为 Nuxt 4 SSR | hydration 不匹配或样式闪烁 | 迁移后对受影响路由做 SSR + hydration 复核；E2E 覆盖关键路径 |
| 6 | **测试与 E2E 耦合**：19 个 vitest mock 文件（18 测试文件 + `tests/testSetup.ts`）+ 3 个 E2E 文件的 23 处 `p-*` 断言（2026-09-20 快照；现行 25 mock / 3 文件 11 处，见 §10） | 迁移期间测试大面积失败，掩盖真实回归 | 与迁移同批改写 mock 与断言；按批次定向跑，收尾全量 |
| 7 | **行为差异未预期**：`Switch change` 载荷由原生事件改为布尔值、`Password feedback` 默认关闭、`InputNumber useGrouping` 默认开启、`Select filter` 改组件等 | 用户可感知的行为变化 | 16 条差异逐条核对；变更点显式记录；必要处显式传参保持原行为 |
| 8 | **品牌图标无直接对应** | 11 项品牌图标需额外方案 | B4 择一并登记；候选见 §5.3 |
| 9 | **PrimeVue 4 期间的安全窗口**：迁移完成前仍依赖终点版本 | 迁移周期内无安全更新 | 缩短迁移周期；迁移未完成期关注 dependabot / audit 告警，必要时局部打补丁 |
| 10 | **0.2.0 基础层注入点重复**：`injectStyles` / resolver / 显式 import 三者任一重复 | 基础层与 `theme` 覆盖的层叠顺序不确定、主题覆盖丢失 | §5.7 约束 3；升级批次核对 `nuxt.options.css` 中 `theme.css` 仅出现一次，并加断言防回流 |
| 11 | **0.2.0 逐模块 CSS 的加载顺序**：组件样式经 JS import 注入且未分层，顺序由模块图决定 | 同路由内组件样式互相覆盖（低概率，类名空间不重叠） | §5.7 决策 3；B2 试点页在真实浏览器核对计算样式（§8.2 ①），并在批次清单中登记 |
| 12 | **裸 Node ESM 消费限制**：0.2.0 产物保留逐模块 CSS import，包根不能被裸 Node 直接 import | 若 momei 治理 / 构建脚本直接 import 包根会失败（`ERR_UNKNOWN_FILE_EXTENSION`） | 已核实 momei 无此类脚本；新增脚本不得直接 import `caomei-ui` 包根 |

## 10. 工作量画像与排期建议

- 迁移面：**1515 个组件开标签 / 148 个 `.vue`**（占应用页面 83%）；图标 629 处 / 145 文件；token 1403 处；命令式 API `useToast` 42 文件 / `useConfirm` 14 文件；测试耦合：迁移前人工基线为 19 个 mock 文件 + 3 个 E2E 文件，现行以 `pnpm governance:count:primevue-usage` 的 `testCoupling` 为准（25 个 vitest mock 文件 / 3 个 E2E 文件 / 11 处 `p-*` 断言）。
- **上游节奏（2026-09-22 更新）**：caomei-ui 已发布 0.2.0，含本方案依赖的样式按需化（**降低并存期包体风险**）与 M3 能力增强；库侧当前处于 Phase 12（发布就绪、文档对外与一致性收官），不产出本方案必需的新组件能力（0.3.0 交付的 DataTable 高级能力与 `TagsInput` 均为 momei 零用量，见 §3.7）。因此 momei 迁移**不再等待库侧**，唯一新增前置是接入基座重锚到 0.2.0（§3.6）。
- 批次容量建议：B2 以 20 个列表页为一批（可按管理端主路径再拆 2-3 个子批）；B3 以设置 / 安装 / auth 分组推进；B4 因涉及全量图标、浮层与卸载，体量最大，建议单独成阶段。
- **排期落地（2026-09-19 用户授权；2026-11-01 重切）**：采用**方案 A 轨迹**（原为第六十七 ~ 第七十阶段四段；2026-11-01 按剩余迁移面复算，把 69 / 70 两段重切为 69–71 三段，67 / 68 归档结论不变，总跨度 67–71），迁移从第六十七阶段起正式上收为阶段主线：
  1. **第六十七阶段**（已归档）：接入基座 + 视觉验证回归基座 + 全局 token 语义层 + B2 试点页（先验证全链路再全量）。
  2. **第六十八阶段**（已归档 2026-10-24）：`0.3.0` 升级与基线复测 + B2 剩余数据页全量 + 覆盖率第九批切片。
  3. **第六十九阶段**（已归档 2026-11-03）：`1.0.0-rc.1` 升级与 6 个新 token 角色接线（并闭合 #12）+ 浮层族整迁 + 内建文案 locale 接线 + 覆盖率第十批。
  4. **第七十阶段**：B3 表单与设置（`components/admin/settings/*` / `components/settings/*` / `components/installation/*` / 认证与提交页）。
  5. **第七十一阶段**（2026-11-06 立项）：B4 前段——剩余全部路由（管理端余面 + 公开页与布局壳）+ 图标全量替换（411 处）+ 品牌图标保留 `@mdi/font` + 测试 / E2E 改写与守卫收口 + 覆盖率第十二批与小治理。
  6. **第七十二阶段**（2026-11-08 立项）：B4 收尾——`--p-*` token 语义层反向切换（1,420 处，2026-11-08 复算）+ 幻影 token 清理（backlog #11 的 S1）+ 样式耦合清理 + PrimeVue 卸载 + 包体对比。
- 每个批次走完整 PDTFC+ 与 Review Gate；跨批次的阶段准入、容量与验收以 [roadmap.md](../../plan/roadmap.md) 与 [todo.md](../../plan/todo.md) 为准。

## 11. 前置条件与开工检查清单

**A. 阶段启动前置（第六十七阶段开工即需满足——§2「开工条件已满足」指本组）**

1. ~~caomei-ui B1 全量出口条件达成（M3 / M4 已交付；**M5 待交付**）~~ **已满足（2026-09-19）**：M3 ~ M5 全部交付，B1 出口条件（补齐项带单测与文档、DataTable 列插槽有中英迁移示例、库侧 `pnpm verify` 通过）达成。
2. B0a 两张映射表与并存隔离策略评审通过、可复现（已交付，开工前复核一致性）。
3. **消费路径确定**：npm `caomei-ui@0.2.0` 可用（已核实发布、导出面 `./theme.css` 与许可证）；本地联调 `file:` 形态不得进入提交。
4. momei 工作区干净、与远端同步。
5. 开工前按 §3.4 在目标 commit 上重新取数，更新本文档基线数字。
6. **接入基座重锚到 0.2.0（2026-09-22 新增）**：依赖升级、`injectStyles` 注入物确认为 `theme.css`、注入点唯一、`keyCss` 复测并按 §8.4.1 回落配额——须在 B0b 基线采集**之前**完成。**已完成（2026-09-24，第六十七阶段 M1b）。**

**B. 批次迁移前置（进入 B2 实际页面迁移前必须满足，属第六十七阶段内任务）**

7. **视觉验证回归基座建立**：三层（单元 / E2E / 截图）齐备、迁移前基线已采集且可复现（见 §8.2）。
8. 明确双库并存白名单的载体与初始范围，并登记阻断规则（同路由混用为阻断项）。
9. 全局 token 语义层桥接完成，且未迁移页面在三层回归下无差异。
10. 品牌图标落点方案、`useToast` / `useConfirm` 映射写法在 B3 / B4 开工前定稿。**品牌图标（2026-11-06 定稿）**：11 项保留 `@mdi/font`（零新依赖，`nuxt.config` 已全局加载，`utils/shared/commercial.ts` 已有 `mdi mdi-*` 用法）；`useToast` / `useConfirm` 映射已在第六十九阶段定稿并落地。

## 12. 未决问题

1. ~~**B2 是否可在 M5 交付前启动**~~ **已消解（2026-09-19）**：M5 已交付，B2 / B3 / B4 不再存在库侧前置争议。
2. ~~**品牌图标方案**~~ **已决策（2026-11-06）**：保留 `@mdi/font`——零新依赖、`nuxt.config` 已全局加载、`utils/shared/commercial.ts` 已有 `mdi mdi-*` 用法；11 项品牌图标逐一登记落点。`@iconify/vue` + Simple Icons 与自建 SVG 不再采用；`@mdi/font` 的体积收敛另立候选，不在 B4 批次扩写。
3. ~~**Popover / DropdownMenu 命令式入口**~~ **已消解（2026-09-19）**：库侧 M5-4 已收敛为声明式迁移写法（`CaomeiPopoverTrigger` 支持 `unstyled` 外观豁免、DropdownMenu 支持 `model` 项模型 + 声明式锚点），momei 侧按声明式改写。
4. ~~**排期窗口**~~ **已决策（2026-09-19）**：采用方案 A 三阶段轨迹，第六十七阶段起上收。
5. **PrimeVue 4 的最终安全窗口**：迁移完成前若出现 4.x 安全告警，需要局部打补丁还是加速迁移，待实际发生时的风险处置。
6. **截图回归的初值与阈值**：基线快照在哪一环境生成、`maxDiffPixelRatio` / `maxDiffPixels` 初值、是否纳入每批强制门禁，需在第六十七阶段确定并落盘（不预先在本文档写死）。
7. **B2 试点页选择**：以哪 1-2 个数据页作为试点（覆盖度 vs 风险），需在第六十七阶段开工时定稿。
8. ~~**0.2.0 升级批次的粒度（2026-09-22 新增）**~~ **已定稿（2026-09-24）**：接入基座重锚到 0.2.0 已作为独立原子条目（第六十七阶段 1b，依赖升级 + `theme.css` 注入核对 + `keyCss` 复测与配额回落）并在 B0b 之前完成，与「接入基座」条目（1a）同属第 1 项。

## 13. 相关文档

**momei 侧**

- [2026-08 PrimeVue 5 许可证变更专项评估](./2026-08-29-primevue-5-license-change-evaluation.md)（迁移动因与屏蔽策略）
- [backlog.md](../../plan/backlog.md) 长期主线第 10 条「UI 组件库许可证风险与迁移可行性治理」（跟踪载体）
- [UI 设计](../ui.md)（迁移收尾时同步组件库与主题章节）
- [项目规划规范](../../standards/planning.md)、[测试规范](../../standards/testing.md)、[文档规范](../../standards/documentation.md)
- [Weekly Regression](../../../.github/workflows/regression-weekly.yml)（回归承载者）

**caomei-ui 侧（唯一事实源）**

- [momei 迁移计划与验收标准（交接文档）](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/design/governance/2026-09-17-momei-migration-handover-plan.md)（批次划分、出口条件、16 条差异、基线 / 回归 / 包体判定口径）
- [momei 迁移可行性评估记录](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/design/governance/2026-09-17-momei-migration-feasibility.md)（能力覆盖、风险与反面验证）
- [momei 迁移 B0a 库侧资产](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/design/governance/2026-09-17-momei-migration-assets.md)（token 对照表、图标映射表、并存策略与包体口径）
- [momei 组件使用复核台账](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/design/governance/2026-09-14-momei-usage-audit.md)（逐组件判定与迁移映射规范）
- [caomei-ui 设计规范 §7 迁移映射](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/design/design-spec.md)（逐组件 prop 级现行映射）
- [caomei-ui 发布指南 §9 包形态与兼容性](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/guide/release.md)（0.2.0 破坏性变更、下游修复指引与消费前提）
- [caomei-ui 版本与兼容策略](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/docs/guide/version-policy.md)（0.x 兼容策略与下游 pin 建议）
- [caomei-ui CHANGELOG](https://github.com/CaoMeiYouRen/caomei-ui/blob/master/CHANGELOG.md)（0.2.0 变更清单与 `BREAKING CHANGES`）
