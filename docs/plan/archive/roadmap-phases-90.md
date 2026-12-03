# 第九十阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第九十阶段：质量、依赖与编辑器三线推进（2026-12-02 ~ 2026-12-03）

> 立项日期 **2026-12-02**；准入依据：用户 2026-12-02 选择「全部纳入·三期推进」；候选评估与评分见 [第九十阶段候选草案](../phase-90-candidates.md)。本阶段 5 大条目 / 10 小条目，按三期独立收口与独立 Review Gate；期 1 完成后再重取后续基线。

**阶段目标**: 把「门禁可信度 / 依赖基线 / 质量数字」三条线推到可复算的稳定状态——期 1 清掉自动 issue 噪声与回归记录判据漂移，并把 nuxt 与 `@nuxt/kit` 拉回 lockstep；期 2 让同源覆盖率跨过 90% 并清零一条 308 命中的规则债；期 3 以基线先行方式完成富文本替换。

**不做范围**: 不做图表 POC 与二维码（#12 期 2 / 不排期）；不重启认证页骨架（用户已暂停）；不做入口 hydration 重构；不放宽视觉 / 包体 / lint 内存上限；不在断言稳定前把 `no-unnecessary-condition` 升 `error`；不碰其它长期主线。

**确认档与止损（规划规范 §3.3）**: 90.2（Score 1.17）与 90.4（Score 1.33）落在 `1.0 < Score <= 1.5` 档，经用户 2026-12-02 候选页确认受控纳入，理由是依赖红与规则债均已跨阶段累积；kill-switch 分别为「lockstep / build / E2E 任一无法收敛则回退 nuxt 与 kit 两行 + 锁文件」「单切片出现无法判定的误报或真实回归则停止该切片并保留 `[0]`」。90.5（Score 1.00）命中 `Score <= 1.0` 第三档，非安全 hotfix，按用户明确指示「决策性纳入」；kill-switch 为「parity 或包体预算超限、或两处消费方任一功能回归，则回滚 wrapper 并退回 backlog #12 期 1」。

**回滚边界**: 每条目独立可回滚；90.2 回退两行依赖与锁文件，90.4 回退对应切片且规则维持 `[0]`，90.5 切回 `mavon-editor` 实现（wrapper 与 props 不变）。

| 期次 | 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- | :--- |
| 期 1 | **90.1 门禁噪声与回归记录判据收敛** | TODO-to-Issue 误报归零并关闭 #1137；回归记录改日期结构判据（无日期标题不计入） | 2 小条目 / 3-4 commits |
| 期 1 | **90.2 依赖窗口：nuxt 4.7 与 open PR 收口** | nuxt 4.7.0 + `@nuxt/kit` lockstep；PR #1118 / #1136 有明确结论 | 2 小条目 / 4-5 commits |
| 期 2 | **90.3 覆盖率第二十九批跨 90%** | 同源 statements ≥ 90.3%（+297 条；收口硬门槛 90.0%） | 2 小条目 / 8-10 commits |
| 期 2 | **90.4 静态规则债第九批** | `no-unnecessary-condition` typed 生产面 308 → 0 并新增 weekly 断言 | 2 小条目 / 5-7 commits |
| 期 3 | **90.5 caomei-ui 富文本替换期 1** | 视觉基线 + 编辑器替换，wrapper 契约不变可回滚 | 2 小条目 / 6-8 commits |

### 90.1 门禁噪声与回归记录判据收敛（期 1）

- **90.1.1 TODO-to-Issue 误报治理**：`scripts/docs/check-archive-index.mjs` 的注释把英文 `todo` 与中文「分片数」相邻书写，触发 TODO-to-Issue 自动建出 issue #1137（标题「分片数。」）。改为「`todo.md` 分片数」等不易误命中的表述（`todo` 后接 `.`，不再满足 action 的「`todo` + 空白或冒号」匹配），并补一条守卫（扫描 `todo` 后接空白或冒号、且不属于 `todo.md` 的注释文本），关闭 #1137 并附依据。
    - 验收：复扫无同类触发词；守卫测试先红后绿；`docs:check:archive-index` 通过；#1137 已关闭并写明「自动生成误报」。
    - 不做：不放宽 TODO-to-Issue 的匹配面；不批量改写历史归档文档。
- **90.1.2 回归记录标题结构口径**：`scripts/regression/run-periodic-regression.mjs` 的 `NON_RECORD_HEADINGS` 用标题文本等值白名单过滤，白名单随标题措辞变化会漏判或误判；改用日期标题结构口径（复用 `scripts/shared/regression-window.mjs` 的 `FIRST_RECORD_HEADING_PATTERN`），固定说明节与任何未带日期的标题不计入。
    - 验收：新增「无日期标题不计入」失败用例（回退到全部`##`` 标题计数即变红）；`assessRegressionLogWindo`与 weekly 断言通过；``entryCount` 语义不变。
    - 不做：不改 `maxEntries`；不改变现有窗口记录格式。

### 90.2 依赖窗口：nuxt 4.7 与 open PR 收口（期 1）

- **90.2.1 nuxt 4.7.0 与 `@nuxt/kit` lockstep**：`pnpm-workspace.yaml` 注释与 `tests/modules/nuxt-kit-version-lockstep.test.ts` 均要求 nuxt 与 `@nuxt/kit` 精确版本同一次原子变更；PR #1118 单独抬 nuxt 导致 `nuxt prepare` 报 `@nuxt/kit/internal` 缺 `VUE_PACKAGE_NAMES`。本条目把 `nuxt` 由 `^4.6.4` 升到 `^4.7.0`（解析 4.7.0）、`@nuxt/kit` override 由精确 `4.6.1` 同步为精确 `4.7.0`，并以该提交替代 #1118。
    - 验收：lockstep 测试通过；`pnpm build` Exit 0；`test:perf:budget:strict` Pass；E2E 关键路径通过；CI Test 全绿。
    - 不做：不拆成两次抬升；不改 lockstep 测试放宽约束。
- **90.2.2 open PR 收口**：#1136（glob `GHSA-qxr8-q827-836c`，medium）当前与 master 冲突且 Test 红，重跑 dependfix 或重开分支后重验合并；#1118 由 90.2.1 替代后关闭。
- **执行结果（2026-12-03）**：`nuxt` 4.7.1 与 `@nuxt/kit` 4.7.1 安装成功、lockstep 测试通过，但 `pnpm build` 在本机共享 16GB 主机上连续 4 次被全局 OOM kill（进程峰值 anon-rss 9.4–**14.3GB**，同期其它项目占用 4–7GB；4.7.1 在 14GB 空闲时仍被 OOM，确认存在严重构建内存回归，16GB 主机与同规格 CI 均不可行，需先解决上游回归或改用更大内存环境），无法完成本地构建与 E2E 验证；按本条 kill-switch 回退到 `nuxt ^4.6.4` / `@nuxt/kit 4.6.1`，PR #1118 保持打开，待空闲窗口或 CI 复核后重开。
    - 验收：两 PR 均有合并 / 关闭结论与依据；`security:audit-deps:daily` 无新增 high+；锁文件无重复映射键。
    - 不做：不合并不可信来源 PR；不为过红放宽 lint 内存上限（OOM 为既有环境问题，以 CI 为裁决）。

### 90.3 覆盖率第二十九批跨 90%（期 2）

- **90.3.1 候选复算与模块补测**：同源 statements 由 **89.57%**（36,203 / 40,420）提升到 **≥ 90.3%**（需 36,500 条，**+297 条**）；从候选池选 **8-12 个模块**（实测未覆盖前列：`pages/admin/posts/index.vue` 58、`snippet-aggregate-dialog.vue` 52、`post-editor-header.vue` 51、`server/database/index.ts` 41、`marketing-campaign-form.vue` 40、`mcp-server/src/tools/posts.ts` 36、`run-daily-dependency-audit.mjs` 35、`post-editor-settings.vue` 32、`taxonomy-post-page.vue` 31、`packages/cli/src/hugo-parser.ts` 30、`pages/admin/submissions/index.vue` 30、`post-toc-drawer.vue` 27；12 个合计 463 条，需覆盖其中约 64%）；失败 / 边界断言优先。
    - 验收：同源 **≥ 90.3%**（按 coverage pct 两位小数判定，即 ≥ 36,500 条）且全量 `pnpm test:coverage` EXIT 0；无恒真断言、无新增 `.skip`。
    - 不做：不补纯视觉噪声（`canvas-nest-effect.vue`）；`admin-taxonomy-page.vue`（未覆盖 108 条）需先拆分，不在本批硬做。
- **90.3.2 90% 里程碑登记**：90.3.1 出口按当期同源复算登记 **≥ 90.3%** 并回写 backlog #1；阶段收口的 **≥ 90.0%** 硬门槛写入收口清单（`pnpm regression:phase-close` 输出与 `planning.md §4.5` 阶段归档最小清单），由收口 Review Gate 复核；若 90.5 新增源码导致回落，按同源复算追加补测（预算 ≤ +120 条）。
- **执行结果（2026-12-03）**：干净全量 `test:coverage`（`--maxWorkers=2`）**EXIT 0**，同源 statements 由 **89.53%（36,379 / 40,629）** 提升到 **90.33%（36,701 / 40,629）**，**+322 条**；689 文件 / 6,601 例通过（+1 跳过）。补测 11 个模块（`run-periodic-regression` 90.47%、`mcp tools/posts` 100%、`hugo-parser` 97.97%、`rate-limiter` 88.57%、`import-image-migration` 90.05%、`snippet-quick-capture` 94.44%、`post-toc-drawer` 92.5%、`theme-gallery-dialog` 95.38%、`theme-config-section` 89.88%、`localized-setting-editor` 96.82%、`snippet-aggregate-dialog` 80%），Review Gate R1 Pass（warning 已按「删守卫必红」补强）。backlog #1 基线已回写。
    - 验收：90.3.1 出口复算表 ≥ 90.3%；backlog #1 基线回写；收口清单已登记 90.0% 硬门槛与追加补测规则。
    - 不做：不为达标放宽阈值或删除既有测试。

### 90.4 静态规则债第九批 `no-unnecessary-condition`（期 2）

- **90.4.1 分切片清零**：typed 生产面按目录分 3-4 切片清零（2026-11-21 口径 308 命中，开工复算）；逐条判定冗余条件与可空性误判，优先暴露真实缺陷；规则在主配置维持 `[0]`。
    - 验收：单规则复算 0 命中；每切片 lint / typecheck 通过并独立审查。
    - 不做：不批量删条件；不用 `ts-ignore` / `any` 逃逸；不改全局 `strict` 配置；不把 `.vue` 与 `packages/*` 纳入 typed 断言面。
- **90.4.2 断言脚本与回写**：新增 `governance:check:unnecessary-condition`（沿用 ESLint API 临时提级），接入 `regression:weekly` 必过步；失败路径单测；issue #262 回写。
- **执行结果（2026-12-03）**：typed 生产面 `no-unnecessary-condition` **328 → 0**（19 批）。实体可空类型按数据库 nullable 校正（`marketingCampaign.targetCriteria`、`post.category`、`postVersion` 快照/作者、`friendLink.status`、`apiKey.user`）；对类型乐观但运行期可缺省的防御链（H3 context、浏览器能力、历史数据、测试桩）保留并逐条注明原因。新增 `governance:check:unnecessary-condition`（含 unused-disable 检查）并接入 weekly 必过步；`use-theme` 非法 preset 增加 `default` 回退与回归测试。Review Gate R1 Reject（theme preset 崩溃 / 空白噪声 / tts null / 可空列兜底）→ 修复 → **R2 Pass**。`pnpm lint` / `typecheck` 0 error，全量 691 文件 / 6,608 例通过（+1 跳过），断言脚本负向验证 1 命中 → EXIT 1、还原后 0。
    - 验收：负向验证（1 命中 → EXIT 1 → 还原 EXIT 0）；weekly 必过步生效；inventory 0 命中 / 0 豁免。
    - 不做：不在断言未稳定前把规则升 `error`。

### 90.5 caomei-ui 富文本替换期 1（期 3）

- **90.5.1 视觉基线补齐**：按 [高级组件接入评估](../../design/governance/2026-12-02-caomei-advanced-components-evaluation.md) §5 先采参考态（仍是 mavon 实现）：文章编辑页定向 spec 三态（空 / 有内容 / 预览，TEST_MODE 种子文章）、营销弹窗编辑器态、窄屏 1 条；沿用 admin parity 预算。
    - 验收：参考态落盘且 CI Visual 通过；偏差处置表登记口径；不放宽预算。
    - 不做：不为编辑器新开独立预算；不跳过基线直接替换。
- **90.5.2 替换实现与回归**：以 `CaomeiRichTextEditor` 替换 `mavon-editor`，保留 `AdminMavonEditorClient` 组件名与 props 作为回滚面；覆盖 toolbar 映射、图片上传 `uploader` 回填、预览代码复制、暗色 token、四语 locale、`ClientOnly` 异步加载。
    - 验收：文章编辑 / 营销推送保存、上传、预览、暗色、四语正常；`test:visual` / `parity` 在预算内；`test:perf:budget:strict` 不回归；移除 `mavon-editor` 后 build 通过。
    - 不做：不做图表 POC（backlog #12 期 2）；不放宽视觉 / 包体预算；不换组件名与消费方契约。

- **执行进展（2026-12-03）**：90.5.2 主体已落地——`mavon-editor` 与 `utils/web/admin-markdown-editor.ts` 已移除，wrapper 切换为 `CaomeiRichTextEditor`（`md-editor-v3@7`），文章页 `height="100%"` 铺满、协议/营销弹窗保持 500px，移动 E2E 与协议视觉基线通过，`pnpm build` EXIT 0。90.5.1 已按 CI 渲染补齐文章编辑页空态 / 内容态 / 预览态（明暗）与窄屏、营销弹窗编辑器基线；toolbar 映射与文章上传前缀（`posts/{id}/image/`）已接线；`test:perf:budget:strict` Pass、parity 参考态已按 CI 刷新。90.5.2 依赖切换与适配层完成，CI Test 全绿（head `19eac0b6`）。90.5 闭环。

> **阶段风险与观察项**：① 覆盖率每 0.1pp 约需 40 条，90.3.1 的目标 90.3% 为 90.5 新增源码预留约 0.3pp 缓冲，收口硬门槛仍是 90.0%；② `no-unnecessary-condition` 的 308 为 2026-11-21 口径，开工须重跑 inventory，且逐条判定可暴露真实条件缺陷，不得批量删条件；③ nuxt 4.7 为 minor 升级，kit override 必须同批抬升，否则 root postinstall 直接失败（PR #1118 已实证）；④ 富文本替换是管理端高风险面，必须先采基线再换实现，保留 wrapper 与 props 以便回滚；⑤ PR #1136 的 lint OOM 属既有环境问题，以 CI 为裁决，不放宽 lint 内存上限；⑥ 回归窗口为 8/8 上限，阶段收口记录写入前须滚动归档最旧窗口。
