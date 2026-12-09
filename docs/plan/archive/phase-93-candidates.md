# 第九十三阶段候选草案

> **状态**: 2026-12-05 用户选择「甲：A+C+B+D」并立项；本文保留候选评估、评分与组合决策记录，正式规划见 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)。立项提交前已按 [项目规划规范 §4.5 Step 7](../../standards/planning.md#step-7-下一阶段规划闸门) 完成 open PR、依赖与 CI 盘点。

- 起草日期: 2026-12-05
- 上一阶段: 第九十二阶段已于 2026-12-05 审计归档（5 大条目 / 14 小条目全部闭环）
- 立项时执行面: `todo.md` 无进行中阶段；立项后为第九十三阶段进行中
- 阶段主题建议: 组件库维护、规则债与 UI 收口

## 一、前置盘点（2026-12-05）

| 项 | 当前事实 | 对下一阶段的影响 |
|:---|:---|:---|
| 远端 CI | master `da82f184` 的 Test / CodeQL / Pages / Docker / TODO 全部 success（Test run `47508762042`） | 基线干净；本地 `3104ee7b`（backlog 登记）尚未推送，立项提交前需确认推送 |
| open PR / issue | PR #1142（glob 7.2.3 → 15.0.0，major，Major Guard / Test / Visual 失败）；issue #1139（依赖巡检，4 条 high 指向已由 `d8080342` 修复的 vue-i18n 链，待复算）、#262（ESLint 规则债） | glob 为 dev 链中危告警；#1139 很可能是过期告警，须复核后处置 |
| Dependabot | open 3 条：glob（medium，7.2.3 链）、terser（medium，dev）、node-forge（low） | 无 high/critical；Code Scanning 0 条 |
| 覆盖率 | branches **80.68%**（22,622 / 28,036）、functions **87.97%**、statements 90.54%、lines 90.68%（92.3 收口） | branches 已达阶段目标；functions 距 88.3% 约 0.33pp，可作下一批有效性目标 |
| duplicate | **0.31%**（37 clones / 537 行） | ≤0.28% 仍受认证页骨架暂停约束，不建议本阶段硬做 |
| i18n | **48 组 / 107 keys / 17 组跨模块**（92.4 收口） | 剩余多为模块内语义差异，边际收益下降 |
| ESLint 候选 | `explicit-function-return-type` **1465 / 278**；`prefer-nullish-coalescing` **1419 / 257**；`explicit-module-boundary-types` 全仓 **546 / 208**（92.2 已清零两目录，剩余约 323） | 边界最清晰的是继续 `explicit-module-boundary-types` 其余目录；另两项规模大且语义风险更高 |
| 包体 | `coreEntryJs` 287.39 / 310KB；`maxAsync` 94.49 / 100KB；`maxShared` 183.79 / 192KB；`keyCss` 10.91 / 14KB | 异步面仅余 5.51KB，图表 POC 仍不适合；组件升级需复测三项预算 |
| UI 审计残留 | `transition: all` **22 处 / 21 文件**；应用面 `font-size` 字面量 **95 处**（审计口径 111 处含 `public/feed-style.css` 等）；邮件模板 `#f8fafc` 预览底色待判定 | 均为 suggest 项，适合收成独立 UI 收口批次 |
| caomei-ui | 当前 `1.4.0`；`1.6.0` 于 2026-12-05 发布，无 BREAKING；已登记 backlog 短期候选 #5，用户指定下阶段首项、不设冷却期 | 本阶段必做首项；预计触发部分 parity 参考态重采 |
| 回归窗口 | 8 条 / 已达 `maxEntries = 8` 上限（87–92 + 发版前 + 92.5） | 阶段收口写入新记录前须先把最旧第八十七阶段窗口迁入归档 |

> 说明: 覆盖率为 92.3 收口口径；ESLint 为 2026-12-04 inventory 快照，92.2 清零后的分桶须开工重跑 `governance:inventory:eslint-rules`；UI 残留为 2026-12-05 复算，审计报告原始口径见 `artifacts/ui-audit/REPORT.md`（gitignore）。

## 二、候选评估

### 候选 A：caomei-ui 1.6.0 升级与依赖窗口清理（用户指定首项）

- **范围**: ① `caomei-ui` `1.4.0 → ^1.6.0`，按升级纪律读 1.5.0 / 1.6.0 发布说明，处理 `DatePicker` 默认宽度（`pages/admin/ad/campaigns.vue`、`components/admin/settings/notification-delivery-log-list.vue`）、边框对比度与 `reka-ui 2.11 → 2.12` 传递升级；复核 `styles/main.scss` 的 `.caomei-tooltip-text` 规则；更新 `docs/design/ui.md` 版本陈述。② 依赖窗口：复核 #1139 是否已由 `d8080342` 消除；处置 glob 7.2.3 medium（PR #1142 不兼容 parent 链，优先评估父链升级或受控 allowlist）；登记 terser / node-forge 的处置结论。
- **验收**: `typecheck` / `lint` / `build` / 全量测试通过；包体四项预算不越线；`test:visual` / `test:visual:parity` 通过或差异逐条归因并重采；两处 `DatePicker` 宽度变化有明暗截图证据；glob / terser / node-forge 三条 Dependabot 告警有明确处置（修复或 allowlist 理由）；#1139 复核结论落盘。
- **不做**: 不接入 1.5 / 1.6 新组件（`VirtualList` / `Combobox` / `Carousel` 等）；不改为精确锁定；不与功能条目混在同一提交；不为通过视觉门禁放宽预算。
- **风险**: 首日版本、`reka-ui` 全局传递升级、边框对比度导致 parity 漂移；glob 父链（commitizen / rimraf）不兼容 glob 15，可能需要保留受控豁免。
- **容量**: 1 大条目 / 2 小条目 / 约 2-4 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 2 → **Score 1.75**；双轴 重要 4 / 紧急 4 / 首排（用户 2026-12-05 指定、不设冷却期）。

### 候选 B：静态规则债第十一批 `explicit-module-boundary-types` 其余目录

- **范围**: 在 92.2 已清零 `server/services` + `composables` 的基础上，继续清零 `utils/shared`（84）、`server/utils`（83）、`server/services/ai`（73）约 240 命中，分 3 个切片；把 `governance:check:explicit-module-boundary-types` 的目标目录扩到新增三目录；规则在主配置维持 `[0]`；回写 #262。
- **验收**: 三目录单规则复算 0 命中 / 0 显式豁免；断言脚本负向 1 → exit 1、正向 0；`lint` / `typecheck` / 定向测试通过；无 `any` / `ts-ignore` 逃逸；全仓剩余命中登记为未覆盖边界。
- **不做**: 不清零全仓剩余 546；不把 `.vue` / `packages/*` 纳入断言面；不改全局 `strict`；不混入 `explicit-function-return-type` / `prefer-nullish-coalescing`。
- **风险**: 类型注解面广、评审面积大；纯类型改动运行期风险低，但 `server/services/ai` 返回类型可能展开为超长内联对象。
- **容量**: 1 大条目 / 3 小条目 / 约 6-8 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 1 → **Score 1.75**；双轴 重要 3 / 紧急 2 / 延后（按治理节奏推进）。

### 候选 C：UI 审计 suggest 收口（backlog #11）

- **范围**: ① `transition: all` 22 处改为逐属性声明（保持时长 / 缓动不变）；② `font-size` 字面量首批 token 化，优先 `public/feed-style.css`、`error.vue` 与 `pages/*`，目标减少 ≥40 处，仅新增 / 改动文件强制 `--m-font-size-*`；③ 判定 `email-template-settings-panel.vue` 的 `#f8fafc` 预览底色：若用于模拟邮件客户端则保留并补注释，否则改语义 token。
- **验收**: `transition: all` 扫描 0 命中；首批字号字面量减少 ≥40 且 `governance:inventory:font-sizes` 基线同步；明暗与 390/768/1440 截图证据回填；`test:visual` / parity 通过；不新增低于 4.5:1 的正文文本。
- **不做**: 不做全站字号归一；不重做设计体系；不处理 U1–U6 扩展；不为降数字批量替换非等值字号。
- **风险**: `transition: all` 改逐属性可能漏掉状态过渡；字号 token 化若按现值批量替换会破坏字阶。
- **容量**: 1 大条目 / 3 小条目 / 约 3-5 commits。
- **评分**: Value 3 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.33**；双轴 重要 3 / 紧急 2 / 延后（低风险 UI 卫生）。

### 候选 D：测试有效性：functions 87.97% → ≥88.3%

- **范围**: 以干净全量 coverage 复算 branches 80.68% / functions 87.97%；选 4-6 个未覆盖函数 / 分支集中的模块补失败与边界断言；目标 functions ≥88.3%（约 +30 函数）或 branches ≥81.0%（二选一，开工按实测确认）；statements 不低于 90.54%。
- **验收**: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；新增测试文件与前后对比落盘；无 `.skip` / `c8 ignore` 滥用。
- **不做**: 不为凑数覆盖纯视觉噪声；不补恒真断言；不放宽覆盖率阈值；不做全量铺量。
- **风险**: 分支覆盖边际成本上升；functions 统计受新增源码影响，需同源复算。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **评分**: Value 2 / Alignment 4 / Difficulty 2 / Risk 1 → **Score 2.0**；双轴 重要 3 / 紧急 2 / 延后（质量线备选）。

### 候选 E：国际化重复组第二轮收尾

- **范围**: 对剩余 **48 组 / 107 keys / 17 组跨模块** 再做一轮分类复核，只收敛模块内语义完全一致或可安全上收的字段；语义不同的保留并补 allowlist 理由；同步五语。
- **验收**: 重复组数下降 ≥8 或跨模块组下降 ≥3；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过；抽检公开页与后台状态页无 raw key；allowlist 每条有理由。
- **不做**: 不为降数字强行合并语义不同字段；不扩 allowlist 掩盖新增重复；不改 locale 注册与路由策略。
- **风险**: 动态 key 改造会触及状态枚举与组件渲染；需保留现有状态标签行为。
- **容量**: 1 大条目 / 2 小条目 / 约 3-5 commits。
- **评分**: Value 2 / Alignment 3 / Difficulty 2 / Risk 1 → **Score 1.67**；双轴 重要 3 / 紧急 2 / 延后（低风险治理，边际收益低于 A–D）。

> 未列入候选（保留在 backlog 或后续阶段）：性能预算二次收紧 / 移动 LCP（Score 1.40，低于准入线）；图表 POC（`maxAsync` 仅余 5.51KB，Score 1.40）；duplicate ≤0.28%（受认证页骨架暂停约束，Score 1.0）；文档治理与 Postgres Tier 3 暂不排期。

## 三、组合建议（供审批）

| 组合 | 内容 | 说明 |
|:---|:---|:---|
| 甲（已选） | A + C + B + D | 组件库升级 + UI suggest 收口 + 规则债 + 覆盖率；4 大条目 / 10 小条目，先视觉批次（A→C）再类型 / 覆盖率（B→D） |
| 乙 | A + C + D | 去掉规则债，3 大条目 / 7 小条目；容量更轻，规则债留待后续 |
| 丙 | A + B + C | 去掉覆盖率，3 大条目 / 8 小条目；偏组件库、UI 与规则面 |
| 丁 | A + B + C + D + E | 全部纳入并加 i18n 第二轮；5 大条目 / 12 小条目，容量偏满 |
| 戊 | A | 只做用户指定首项；1 大条目 / 2 小条目，最快收口 |

> 推荐甲：A 为用户指定首项且不设冷却期；C 与 A 同属视觉批次，可共用一次参考态复核；B 是 92.2 已跑通的同型治理，边界清晰；D 保持覆盖率有效性节奏。E（i18n）边际收益最低，留给后续阶段。
>
> **立项结果（2026-12-05）**: 用户选择「甲：A+C+B+D」；4 大条目 / 10 小条目已写入 [项目计划](../roadmap.md) 与 [待办事项](../todo.md)，E 留待后续阶段。

## 四、立项落盘清单（用户选定组合后执行）

1. `docs/plan/roadmap.md`: 写入第九十三阶段标题、组合、容量基线、执行顺序、「不做范围」、kill-switch 与回滚边界。
2. `docs/plan/todo.md`: 写入 6 列进度表与大 / 小条目验收摘要；大条目 8 要素齐全。
3. `docs/plan/backlog.md`: A 从短期候选 #5 迁入 [短期候选解决归档](./backlog-resolved-candidates.md)；B / C / D 补记「最近一次上收阶段」，长期主线卡片保留。
4. `docs/i18n/*/plan/roadmap.md`: 同步阶段状态与摘要，抬 `last_sync`。
5. 准入提交前重新 `git fetch`，复核 open PR #1142 与 Dependabot 自动合并状态；确认本地 `3104ee7b` 的推送状态。

## 五、风险与未覆盖

- 组件升级为本阶段最大不确定项：若 `reka-ui` 2.12 或边框对比度导致 parity 系统性差异无法归因，按 kill-switch 回退 `1.4.0` 并保留依赖窗口子条目。
- 回归窗口已达 8/8 上限；第九十三阶段收口写入新记录前必须先把最旧第八十七阶段窗口迁入 `docs/reports/regression/archive/`。
- 规则债只承诺新增三目录，不承诺全仓剩余 546 清零；`.vue` 与 `packages/*` 仍未覆盖。
- 覆盖率以同源复算为准，新增源码会使分母变化；未达按 kill-switch 保留现基线并把剩余量退回 backlog #1。
- UI suggest 的字号 token 化只做首批，不承诺 111 处全清；审计报告为 gitignore 产物，数字以复算为准。

## 六、相关文档

- [项目计划](../roadmap.md)
- [待办事项](../todo.md)
- [长期规划与积压项](../backlog.md)
- [项目规划规范](../../standards/planning.md)
- [第九十二阶段候选草案](./phase-92-candidates.md)
