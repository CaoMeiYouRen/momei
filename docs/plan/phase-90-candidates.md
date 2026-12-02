# 第九十阶段候选草案（已采纳，保留为决策记录）

> **状态**: 2026-12-02 用户准入「全部纳入·三期推进」，正式规划已落盘到 [项目计划](./roadmap.md) 与 [待办事项](./todo.md)；本文保留候选评估、评分与风险作为决策记录，不再作为未立项草案维护。

- 起草日期: 2026-12-02
- 前置事实（起草当日快照，覆盖率沿用 89.1.1 终值）: 同源 statements **89.57%**（36,203 / 40,420）；`no-unnecessary-condition` **308 命中**（2026-11-21 inventory 口径，开工须复算）；duplicate **37 clones / 545 行 / 0.31%**；`coreEntryJs` 294.52 / 310KB、`maxAsync` 93.18 / 100KB、`maxShared` 183.80 / 192KB、`keyCss` 10.91 / 14KB；回归窗口 **8 条 / 113 行（已达 `maxEntries = 8`）**；open PR 为 #1118（nuxt 4.7.0，`Build (deps)` 红）与 #1136（glob 安全修复，冲突）；issue #1137（TODO-to-Issue 误报）与 #262（规则债跟踪）均开。

## 候选 A：覆盖率第二十九批跨 90%（质量线）

- **范围**: 从候选池选 **8-12 个低覆盖模块**补齐，同源 statements 由 **89.57%** 提升到 **≥ 90.3%**（36,500 条，**+297 条**，按 40,420 分母）；优先失败 / 边界断言，不做铺量。
- **候选池（2026-12-01 coverage-final 实测未覆盖条数）**: `pages/admin/posts/index.vue` 58、`components/admin/snippets/snippet-aggregate-dialog.vue` 52、`components/admin/posts/post-editor-header.vue` 51、`server/database/index.ts` 41、`components/admin/marketing-campaign-form.vue` 40、`packages/mcp-server/src/tools/posts.ts` 36、`scripts/security/run-daily-dependency-audit.mjs` 35、`components/admin/posts/post-editor-settings.vue` 32、`components/taxonomy-post-page.vue` 31、`packages/cli/src/hugo-parser.ts` 30、`pages/admin/submissions/index.vue` 30、`components/post-toc-drawer.vue` 27；12 个合计 **463 条**，达到 +297 需覆盖其中约 **64%**。
- **验收**: 同源 statements ≥ 90.3%（按 coverage pct 两位小数判定）且全量 `pnpm test:coverage` EXIT 0；阶段收口硬门槛为 ≥ 90.0%。
- **不做**: 不补恒真断言；不补 `canvas-nest-effect.vue` 这类纯视觉噪声；`components/admin/admin-taxonomy-page.vue`（未覆盖 108 条）需先拆分组件，不在本批硬做。
- **容量**: 1 大条目 / 2 小条目 / 约 6-8 commits。
- **风险**: 覆盖率每 0.1pp 约需 40 条，边际成本上升；90.5 会新增源码，目标 90.3% 预留约 0.3pp 缓冲。
- **评分**: Value 5 / Alignment 5 / Difficulty 3 / Risk 2 → **Score 2.00**；双轴 5 / 3 → 首排。

## 候选 B：静态规则债第九批 `no-unnecessary-condition`（规则线）

- **范围**: typed 生产面按目录分 3-4 切片清零（2026-11-21 口径 308 命中）；新增 `governance:check:unnecessary-condition` 断言脚本并接入 weekly 必过步；issue #262 回写。
- **验收**: 单规则复算 0 命中 / 0 豁免；断言脚本命中即 exit 1 且有失败路径单测；规则在主配置维持 `[0]` 直到断言稳定。
- **不做**: 不批量删条件；不用 `ts-ignore` / `any` 逃逸；不改全局 `strict` 配置；不把 `.vue` 与 `packages/*` 纳入 typed 断言面。
- **容量**: 1 大条目 / 2 小条目 / 约 5-7 commits。
- **风险**: 该规则会暴露真实的条件冗余与可空性误判，逐条判定成本高于 `no-unsafe-*` 批次；切片间需独立审查。
- **评分**: Value 4 / Alignment 4 / Difficulty 3 / Risk 3 → **Score 1.33**；双轴 4 / 3 → 首排。

## 候选 C：门禁噪声与回归记录假阴性收敛（治理线）

- **范围**: ① `scripts/docs/check-archive-index.mjs` 注释中的英文 `todo` 触发词改为不易误命中的表述并加守卫，关闭 issue #1137；② `run-periodic-regression.mjs` 的 `NON_RECORD_HEADINGS` 文本白名单改为日期前缀 / 结构口径，消除真实「说明」标题被静默丢弃的假阴性。
- **验收**: 两项均有「先红后绿」单测；`docs:check:archive-index` 与 weekly 回归断言通过。
- **不做**: 不为噪声放宽 TODO-to-Issue 的匹配面；不改 `maxEntries`。
- **容量**: 1 大条目 / 2 小条目 / 约 3-4 commits。
- **风险**: 低；主要风险是守卫写得过宽导致正常注释被误拦。
- **评分**: Value 3 / Alignment 4 / Difficulty 1 / Risk 1 → **Score 3.50**；双轴 3 / 4 → 首排（低成本）。

## 候选 D：依赖窗口 nuxt 4.7 与 open PR 收口（依赖线）

- **范围**: ① `nuxt` 4.6.4 → 4.7.0，同批把 `pnpm-workspace.yaml` 的 `@nuxt/kit` 精确 override 由 4.6.1 抬到 4.7.x（注释与 `tests/modules/nuxt-kit-version-lockstep.test.ts` 均要求原子变更）；② PR 1136（glob `GHSA-qxr8-q827-836c`，medium）重跑 dependfix 或重开分支后合并，PR 1118 由 90.2.1 的提交替代后关闭。
- **验收**: lockstep 测试、`pnpm build`、E2E、`test:perf:budget:strict` 通过；CI Test 全绿；两个 PR 均有合并 / 关闭结论。
- **不做**: 不拆开 nuxt 与 kit 的抬升；不为过红放宽 lint 内存上限；不合并不可信来源 PR。
- **容量**: 1 大条目 / 2 小条目 / 约 4-5 commits。
- **风险**: minor 升级可能改变 SSR / 构建行为；PR 1136 的 lint OOM 属既有环境问题，以 CI 为裁决。
- **评分**: Value 3 / Alignment 4 / Difficulty 3 / Risk 3 → **Score 1.17**；双轴 3 / 4 → 首排（清红）。

## 候选 E：caomei-ui 富文本替换期 1（体验线）

- **范围**: 按 [高级组件接入评估](../design/governance/2026-12-02-caomei-advanced-components-evaluation.md) §5 先补视觉基线（文章编辑页空 / 有内容 / 预览三态、营销弹窗编辑器态、窄屏 1 条），再以 `CaomeiRichTextEditor` 替换 `mavon-editor`，保留 `AdminMavonEditorClient` 组件名与 props 作为回滚面。
- **验收**: 文章编辑 / 营销推送保存、图片上传、预览代码复制、暗色主题、四语 locale 正常；`test:visual` / `parity` 在预算内；`test:perf:budget:strict` 不回归；移除 `mavon-editor` 后 build 通过。
- **不做**: 不做图表 POC（backlog #12 期 2）；不放宽视觉 / 包体预算；不换组件名与消费方契约。
- **容量**: 1 大条目 / 2 小条目 / 约 6-8 commits。
- **风险**: 管理端高风险面，toolbar 契约、上传回填、预览增强与暗色 token 均可能回归；必须先有基线再替换。
- **评分**: Value 4 / Alignment 4 / Difficulty 4 / Risk 4 → **Score 1.00**，命中规划规范 §3.3 **第三档（Score <= 1.0）**，按用户明确指示「决策性纳入」（非安全 hotfix），保留 kill-switch。

## 组合建议（供审批）

| 组合 | 内容 | 说明 |
| :--- | :--- | :--- |
| 甲 | A + B | 质量双线：覆盖率跨 90% + 规则债清零，收益确定、边界清晰 |
| 乙 | C + D | 治理 + 依赖：先清门禁噪声与依赖红，再谈质量批次 |
| 丙 | A + B + C | 质量与门禁一次收口，依赖与编辑器顺延 |
| 丁（已选） | A + B + C + D + E | 全部纳入，按「期 1 基线稳定（C + D）→ 期 2 质量（A + B）→ 期 3 体验（E）」推进 |

> 审批提示：候选 D 的 nuxt 升级会让所有基线在期 1 后重取，故排在最前；候选 A 的目标 90.3% 为 90.5 新增源码预留缓冲，收口硬门槛仍是 90.0%；阶段收口前回归窗口为 8/8 上限，写入收口记录前须滚动归档最旧窗口。

## 立项复算（2026-12-02）

用户选择「全部纳入·三期推进」，五组候选全部纳入并按期次拆为 5 大条目 / 10 小条目，正文见 [项目计划](./roadmap.md) 的第九十阶段章节。

| 项 | 起草值（2026-12-02） | 立项复算（2026-12-02） | 说明 |
|:---|:---|:---|:---|
| 同源 statements | 89.57% | 89.57%（沿用 89.1.1 终值，未重跑全量 coverage） | 90.3.1 开工时按当期全量 coverage 重新取数 |
| 覆盖率目标 | ≥ 90.4%（+336） | **≥ 90.3%（+297，36,500）** | 12 个候选合计未覆盖 463 条，90.4% 需 8 模块接近满覆盖，按可达性下调并保留 0.3pp 缓冲 |
| `no-unnecessary-condition` | 308 | 308（2026-11-21 口径） | 90.4.1 开工时重跑 `governance:inventory:eslint-rules` 复算 |
| duplicate | 0.31% | 0.31%（37 / 545） | 本阶段不设收敛目标，仅观察 |
| open PR | #1118 / #1136 | 同 | 90.2 处置，准入前须重新 `git fetch` 复核 |
| 回归窗口 | 8 条 / 113 行 | 同 | 收口记录写入前滚动归档最旧窗口 |
