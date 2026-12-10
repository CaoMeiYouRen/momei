# 墨梅博客 长期规划与积压项 (Backlog)

本文档用于维护尚未进入正式阶段执行面的统一候选池，并按“长期主线任务”与“短期 / 一次性候选任务”双轨区分。当前阶段执行面请参阅 [项目计划](./roadmap.md)、[待办事项](./todo.md) 与 [待办归档](./todo-archive.md)；已上收 / 已闭合的候选见 [短期候选解决归档](./archive/backlog-resolved-candidates.md)。

> **维护规则**:
> 1. 新功能需求、非阻塞优化与长期治理事项优先写入本文件，而不是直接写入 `todo.md`。
> 2. backlog 必须区分“长期主线任务”“周期性回归验证层”和“短期 / 一次性候选任务”：长期主线可跨阶段保留，回归验证层有固定节奏不参与阶段排队，短期 / 一次性候选在正式上收后必须去重。
> 3. 长期主线被某阶段抽取后，不删除主线卡片，只补记最近一次上收阶段、当前状态与下一次可切片方向；主线**已关闭**时整条移除，不在本文件留痕。
> 4. 周期性回归验证层不是“一个任务”，而是所有长期主线的健康检查层。它按固定日历节奏执行（周级 / 发版前 / 阶段收口），不参与阶段切片容量竞争。
> 5. 当前仓库的 backlog 以中文为唯一事实源；翻译文档只保留摘要或跳转说明。
> 6. 已上收、已闭合或已完成的条目整条迁入 [短期候选解决归档](./archive/backlog-resolved-candidates.md)，本文件不保留“已上收”摘要。编号仅用于本文件内定位；历史文档中的长期主线 / 短期候选编号曾多次重排，跨文档引用请按条目名称检索。

## 长期主线任务（可跨阶段保留）

> 状态口径统一使用：进行中 / 观察中 / 暂停 / 已关闭；**已关闭的条目即整条移除，故本区不会出现「已关闭」状态**。
> 本区**只保留可跨阶段反复切片的主线**；已关闭的主线已整条移除，不保留任何摘要或历史叙述。

### 1. 测试覆盖率与有效性治理

- **目标**: 在全仓 coverage 越过 `80%+` 的基础上分批渐进推进至 `90%+`（每批 1-2 个百分点），覆盖率提升与测试有效性并行，避免单一数字冲刺；失败 / 边界断言优先，不做低价值铺量。
- **状态**: 进行中。
- **最近一次上收阶段**: 第九十五阶段（95.3 覆盖率有效性续推，2026-12-09 **已阻塞（目标未达：81.26% vs ≥81.4%；按用户 2026-12-10 指示延后）**：3 模块补测后 branches **81.04% → 81.26%**（22,903 / 28,184，+63）、statements 90.96%，709 文件 / 6,822 例 EXIT 0；目标 81.4% 需再 +39，剩余可测边界不足且含不可达防御分支，按用户 2026-12-10 指示延后，+39 与剩余业务分支退回本主线）；上一批为第九十四阶段（94.4 覆盖率有效性，2026-12-09 **已闭环**：按失败 / 边界优先补测 5 个模块，branches **80.81% → 81.03%**（22,816 / 28,154，+62 分支）、statements **90.83%**、lines **90.96%**，functions 88.36% 未采用；干净全量 707 文件 / 6,777 例（+1 跳过）EXIT 0；模块与断言计划见 [94.4 记录](../design/governance/2026-12-08-phase94-coverage-gap.md)）；上一批为第九十三阶段（93.4 测试有效性，2026-12-07 **已闭环**：6 模块补测后 functions **87.94% → 88.31%**（8,330 / 9,432）、statements 90.71%、branches 80.77%，干净全量 703 文件 / 6,706 例（+1 跳过）EXIT 0；模块与断言计划见 [93.4 记录](../design/governance/2026-12-07-phase93-coverage-baseline.md)）；上一批为第九十二阶段（92.3 分支覆盖 80.31% → **80.68%**，2026-12-05 **已闭环**：tts / 安全告警 / 用量告警 / canvas-nest / detail-metric / admin-list-shell / theme-color-field 补测，干净全量 700 文件 / 6,695 例（+1 跳过）EXIT 0；branches **22,622 / 28,036 = 80.68%**、functions 87.97%、statements 90.54%；functions 88.3% 未达但按二选一不阻塞）；上一批为第九十一阶段（91.3 测试有效性转向分支覆盖，2026-12-03 **已完成**：变更 8 个测试文件（5 新增 + 3 修改），定向套件 61 例，branches **79.96% → 80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%，干净全量 696 文件 / 6,648 例（+1 跳过）EXIT 0）；上一批为第九十阶段（90.3.1 覆盖率第二十九批 + 90.3.2 90% 里程碑登记，2026-12-02 **已上收**：目标同源 statements **≥ 90.3%**，已于 2026-12-03 **达成**：**90.33%（36,701 / 40,629，+322 条）**，干净全量 689 文件 / 6,601 例 EXIT 0；收口硬门槛 **≥ 90.0%**；候选 12 个模块与实测未覆盖条数见 [第九十阶段候选草案](./archive/phase-90-candidates.md)，`admin-taxonomy-page.vue`（108 条）需先拆分、不在本批硬做）；上一批为第八十九阶段（89.1.1 覆盖率第二十八批，2026-12-01 **已闭环**：9 个低覆盖模块补测并用失败 / 边界用例锁定，`gemini-provider` 61.6% → 99.0%、`admin/settings/index.put` 13.6% → 100%、`use-post-distribution-button.helpers` 26.7% → 98.3%、`creator-stats.get` 56.8% → 98.6%、`use-admin-ai-page` 67.0% → 93.4%、`live2d-widget` 43.6% → 90.6%、`use-post-translation-ai.helpers` 64.6% → 100%、`pv-cache` 81.5% → 91.7%、`agreements-settings` 69.4% → 89.8%；同源 statements **89.57%**（36,203 / 40,420），本批 +326 条 / +0.81pp（同分母复算），干净全量 680 测试文件 / 6,488 例（+1 跳过）EXIT 0；开工复算基线为 88.76%（35,877 / 40,420，分母较第八十八阶段收口的 40,132 增加 288 条，来自阶段间新增源码，非测试削减）；距 90% 尚需约 175 条，按 89.1.x 后续批次推进）；上一批为第八十八阶段（覆盖率第二十七批，2026-11-28 **已闭环**：三模块 100% / 100% / 93.62% + 回补切片（cwv-baseline 81.64% / dependency-risk 87.55% / run-e2e 86.2%），同源 statements **88.80%**（35,640 / 40,132），+334 条；下述为 88.1.2 中间态快照：`server/utils/storage/s3.ts` 55.0% → **100%**、`server/database/post-version-repair.ts` 58.1% → **100%**、`server/services/public-settings.ts` 34.0% → **93.62%**，三文件 17 例测试；全量 665 文件 / 6,291 例通过 EXIT 0；raw statements **88.24%**（35,388 / 40,100），分母 +247 主因第八十七阶段 `scripts/perf/cwv-baseline.mjs` 仅 17.23% 覆盖，同文件集口径约 **88.67%**——未达 88.8%，已转 88.1.3 回补）；上一批为第八十六阶段（覆盖率第二十六批，2026-11-27 **已完成**：三组 statements 100% / 98.98% / 97.38%，同源 **88.59%**，660 文件 / 6,262 tests EXIT 0；认证页结构复用按用户决定取消，duplicate 保持 0.30%）；上一批为第八十四阶段（第二十五批，2026-11-24 **已完成**：`use-tts-volcengine-direct.ts` 73.87% → **87.10%**、`wordpress-parser.ts` 50.86% → **93.10%**、`count-primevue-usage.mjs` 80.22% → **98.10%**；同源 statements **34,768 → 34,929 / 39,726 = 87.92%**（+0.34pp），干净全量 `coverage` EXIT 0（649 文件 / 6,177 tests），产物落 `artifacts/coverage/2026-11-24-phase84-item4/`）。上一批为第八十三阶段（第二十四批，2026-11-23 **已完成**：`check-duplicate-code` 71.20% → 96.74%、`audit-comment-drift` 76.89% → 88.00%、`audit-field-copy` 78.48% → 99.16%，同源 statements +121 条 = +0.305pp）。上一批为第八十二阶段（第二十三批，2026-11-22 **已完成**：三模块 99.28% / 98.18% / 98.05%，阶段收口同源 **87.27%**）。再上一批为第八十一阶段（第二十二批，2026-11-21 **已完成**：`find-unused-components.mjs` 60.7% → **94.78%**、`check-source-of-truth.mjs` 74.9% → **96.17%**；同源 statements 86.35% → **86.69%**（+0.34pp），全量 640 passed / 1 skipped）。上一批为第八十阶段（第二十一批，2026-11-19 **已完成**：`check-line-count.mjs` 10/56 → 55/56、`probe-build-geometry.mjs` 94/190 → 193/208（分母含依赖注入抽离）；同源 statements 85.97% → 86.35%）。上一批为第七十九阶段（第二十批，2026-11-18 **已完成**：`check-script-governance` 补输出面与 `main` 用例至 **244/255 = 95.69%**（+20.79pp）、branches 85.93%；`capture-visual-reference` 维持 statements 98.69% / branches 88.11%）。上一批为第七十八阶段（第十九批，2026-11-18 **已完成**：`packages/cli/src/import-command.ts` 8/145 → **139/145（95.86%）**，`packages/cli/src/parser.ts` 的 `parseHexoFiles` 补 2 例至 **124/136（91.18%）**）。
- **当前基线（2026-12-09 95.3 收口）**: functions **88.43%**（`8,369 / 9,463`）、statements **90.96%**（`37,232 / 40,929`）、branches **81.26%**（`22,903 / 28,184`）、lines **91.1%**（`35,867 / 39,370`）；干净全量 709 文件 / 6,822 例（+1 跳过）EXIT 0。目标 branches ≥81.4% 需 22,942（**差 39，退回本主线**；剩余 81 条中高价值业务分支约 40+，需按模块状态机补测；末 2 个失败结算用例未纳入该次全量，下批复算会略高）。94.4 目标 branches ≥81.0% 已达成（+62 分支）。93.4 基线为 functions 88.31%（`8,330 / 9,432`）、statements 90.71%（`37,080 / 40,874`）、branches 80.77%（`22,730 / 28,139`）、lines 90.84%（`35,726 / 39,326`），干净全量 703 文件 / 6,706 例（+1 跳过）。93.4 目标 functions **≥88.3%** 已达成；branches 81.0% 备选口径未采用。上一阶段收口同源 statements 为 **90.29%**（`36,617 / 40,553`），90.3.1 出口 **90.33%**；`90%+` 长期目标已达成，本阶段起转向 branches 有效性口径。干净全量跑口径为「清缓存 + `--fsModuleCache=false`」；本地 coverage 缓存被清后会出现既有 `virtual:intlify-i18n` 解析缺陷（25 个 0-test 套件），以 CI 为裁决。
- **下一次可切片方向**: 覆盖率同源复算挂接 `code-quality-auditor` review checklist（待补挂）；补测切片按「`waitForServer` 注入 sleep + 本地 http 服务（+19）→ `check-dependency-risk` 的 `loadAuditReport` / `readAllowlist` 错误分支（约 +25）→ 其余 `scripts/**` CLI 入口」推进；单批 `+0.3pp` 约需 **120 条**（阶段收口分母 40,553）。第二十七批已由第八十八阶段条目 1 承接、第二十八批由第八十九阶段 89.1.1 承接（9 模块已全部 ≥85%，不再计入候选），候选池为剩余脚本池与组件池，须保留「失败 / 边界优先」的断言标准；第二十九批已由第九十阶段 90.3 承接并于 2026-12-03 达成（90.33%，+322 条）；第九十一阶段 91.3 已把下一步转向 branches **≥80.3%** / functions **≥88.3%** 的有效性口径，不再按 statements 第三十批推进；若 91.3 未达标，剩余量按未覆盖分支复算退回本主线。`components/admin/admin-taxonomy-page.vue` 需先拆分组件。遗留治理项：`text.test.ts` 超 1000 行建议拆分、`tts.test.ts` beforeEach 对齐 `mockReset`；`use-asr-direct` 在 socket `CONNECTING` 阶段 `stop()` 会令 `connect()` Promise 悬挂（`composables/use-post-editor-voice.ts` 的 `await connect()` 可能卡住），需单独修复或加超时。95.3 已承接计划内剩余 3 模块；其后的候选为 `server/services/post-distribution.ts`（45 条分支）与 `.vue` 模板分支专项。

### 2. 结构复用治理：重复代码、零散类型与纯函数 / 工具函数收敛

- **目标**: 压缩高频重复实现，补齐共享 helper / 纯函数抽象，并把零散类型与轻量响应壳层纳入受控复用；优先治理跨文件重复率高、适合稳定上收的候选，而不是把所有局部实现强行抽象。默认以 `pnpm duplicate-code:check` 作为事实源。
- **状态**: 进行中。
- **最近一次上收阶段**: 第八十九阶段（89.4.x，2026-12-01 **已闭环**：89.4.1 由 **38 / 560 / 0.32%** 收敛到 **37 / 545 / 0.31%**，两处落地——AI 策略编辑器排版抽 SCSS mixin（15 行）、TTS `/audio/speech` 请求抽 `requestCompatibleTTSAudioStream`（21 行）；未达 ≤0.28% 的部分按验收条款逐条登记：认证页骨架 145 行用户已暂停（占全部重复行 26.6%，排除后为 0.23%）、跨包同形 55 行按规则不合并、其余候选见 [评估](../design/governance/2026-12-02-duplicate-code-evaluation.md)；89.4.2 关闭 RG-S01/S02/S03/S08/S09；上一批为第八十八阶段（2026-11-28 87.3.x 评估路径：36 clones / 531 行 / **0.30%** 维持不变，Top 10 候选逐条判定并登记下一批可合并项——`utils/ai/tts-openai.ts` ↔ `tts-siliconflow.ts`（21 行）、`ai-alert-thresholds-editor.vue` ↔ `ai-quota-policies-editor.vue`（15 行），落 `docs/design/governance/2026-11-28-duplicate-code-review.md`）；上一阶段为第八十六阶段（2026-11-27 **已收口**：认证页结构复用共享 shell 因桌面 parity 超预算按用户决定取消，duplicate 保持 0.30%）；上一批为第八十四阶段（条目 3：结构复用切片，2026-11-24 **已完成**：开工 0.34%（40 clones / 598 行）→ **0.31%**（37 / 545 行，实测 0.3128%）；两组同源重构——`server/services/ai/text.ts` 的续写 / 扩写 / 精简共用骨架（32 行）与 admin 页顶部说明块 mixin（21 行）；`duplicate-code:check:strict` Pass）。上一批为第八十二阶段（条目 4，2026-11-22 **已完成**：重复率 `0.38% → 0.32%`，44 → 38 clones、656 → 561 行；设置字段归一 / ActivityPub actor 上下文 / AI 文本端点工厂三组同源重构，`duplicate-code:check:strict` Pass）。上一阶段为第六十六阶段（theme 颜色 model 工厂 + 预设值取值抽取到 `composables/use-theme-color-models.ts`）。
- **当前基线**: `duplicate-code` 实测 **0.31%**（37 clones / 545 行，2026-12-02 复算；扫描分母 1252 sources），较本轮开工的 38 / 560 / 0.32% 收敛 1 clone / 15 行（另 21 行计入 TTS 抽取消减），仍未达 ≤0.28% 的结构性原因见 [评估](../design/governance/2026-12-02-duplicate-code-evaluation.md)；配置基线 `.github/review-gate/duplicate-code-baseline.json` 仍为 0.5% / 48 clones（允许 0.65% / 50），本批目标 ≤ 0.28% 只按阶段目标复核，未收紧配置（理由：距目标余量不足 0.01pp，后续认证页骨架切片会显著改变 clone 结构，过早收紧更易误红）。
- **下一次可切片方向**: 按 ≤ 0.28% 目标继续收敛（约需削 **70 行**，按 `560 / 0.32% ≈ 17.5 万` 扫描行估算）——`login.vue` ↔ `register.vue` 认证页骨架（140 行模板 + 17 行脚本）已于第八十六阶段尝试，因桌面 parity 超预算按用户决定取消，后续如重启需独立批次并接受 parity 参考态更新、`packages/cli` 内 hugo / jekyll / parser 的模板解析流程（需先统一 parser 契约）；`post-distribution-button.vue` 与 composable 的返回面属接口契约面，已判非同源，仅观察、不纳入合并候选；跨包 markdown fence 解析（`packages/cli` ↔ `server/services/post-export.ts`）与跨包 `slug.ts` 属同形不同源，**不合并**。

### 3. 存量代码注释治理与注释漂移收敛

- **目标**: 为存量代码补高价值注释（复杂逻辑、兼容性兜底、跨层契约、关键副作用、核心导出函数），同步清理失效 / 误导 / 逐行复述注释；以 `pnpm governance:audit:comment-drift` 为事实源，每轮保留受影响范围、注释类型、未覆盖边界与漂移检查结论。
- **状态**: 暂停（自第三十九阶段后未上收切片，注释盘点脚本仍未补齐）。
- **最近一次上收阶段**: 第三十九阶段（首轮：`server/services/ai/text.ts` 等）。
- **下一次可切片方向**: 首个切片前先补注释盘点脚本；候选组 A/B/C 方向不变，首轮最多选 1 组。

### 4. Postgres 查询、CPU 与连接生命周期平衡治理

- **目标**: 在公开页面、鉴权与安装体验不回退的前提下平衡 PostgreSQL 查询体量、CPU 与连接生命周期；闭环“哪些请求不该碰库 → 必须查库请求如何瘦身 → `pg_stat_statements` 或等价 live sample 复核”。
- **状态**: 进行中。
- **最近一次上收阶段**: 第五十三阶段（Vercel CDN 缓存 Tier 2 架构：`routeRules` ISR/SWR + Upstash Redis，从源头阻断 Bot → SSR → DB 连锁反应）。
- **当前基线**: 2026-06-23 跨 Vercel 函数日志 + Neon 操作日志联合分析确认——compute 频繁启停（约 40 次/天）根因不是 SQL，而是 `100% Cache MISS + 76% Bot 流量` 持续触发 SSR 冷启动；治理文档 [Vercel 缓存穿透与 Bot 流量治理](../design/governance/vercel-cache-bot-governance.md)。
- **下一次可切片方向**: 优先 Tier 3（Bot 分级缓存 + Vercel KV，评估中）；缓存层部署后重新评估网络传输配额消耗速度；SQL 瘦身候选（首页 posts public list 的 `DISTINCT + IN (...)` 查询对）。

### 5. 国际化运行时加载与文案复用治理

- **目标**: 建立“翻译字段定义 → locale 模块注册 → 路由动态加载 → 运行时命中 → 回退 / raw key 暴露 → 重复键审计”的周期性闭环；`pnpm i18n:audit:duplicates` 与 `i18n:audit:missing`、`i18n:verify:runtime` 同步定期执行并保留证据。跨页面相同组件文案的复用只在职责、语义与模块归属都稳定一致时上收。
- **状态**: 进行中。
- **最近一次上收阶段**: 第九十五阶段（95.5 国际化重复组第三轮，2026-12-09 **已闭环**：48 组 → **40 组**，8 组合并为同一 key 并删除重复译文，allowlist 同步移除 8 条）；上一批为第九十二阶段（92.4 国际化重复组第二轮，2026-12-04 **已完成**：56 组 / 131 keys / 25 组跨模块 → **48 组 / 107 keys / 17 组跨模块**，8 组状态文案收敛到 `common.status.*` / `common.success`，8 处动态拼接改为静态映射，allowlist 移除 8 条）；上一批为第九十一阶段（91.4 国际化重复组收敛，2026-12-03 **已完成**：64 组 / 149 keys / 33 组跨模块 → **56 组 / 131 keys / 25 组跨模块**，8 组跨模块同义文案收敛到 `common.*` / `legal.*`，allowlist 同步移除 8 条并更新复核日期）；上一批为第七十五阶段（条目 4：64 组 allowlist 三类复核 + 公开页 runtime 审计，2026-11-13 **已完成**）。
- **当前基线**: `i18n:audit:missing = 0`、`i18n:audit:duplicates` **40 组 / 90 keys / 17 组跨模块**（2026-12-09 第九十五阶段 95.5 收敛后复算；剩余组登记 `scripts/i18n/duplicate-group-allowlist.json` 并由 `i18n:audit:duplicates:gate` 阻断未登记新增 / 失效条目）、原文级重复键 0、`i18n:check-sync` 五语一致；`common.email` 保留账号 / 列名语义，`common.email_address` 专用于表单标签，二者不要互相替代；缺失字段优先修复、重复键及时清理、`unused` 默认观察。原文级重复键扫描（`pnpm i18n:audit:raw-duplicates`，默认 warning、`--mode=error` 可阻断）与 PR 侧 `i18n:audit:missing` 阻断已随第七十三阶段条目 3 落地。
- **下一次可切片方向**: 剩余 40 组 allowlist；优先处理「模块内对象语义不同」中可安全上收的字段，其余跨模块对象语义保留并补理由；跨模块 key 合并须先确认目标路由会加载该模块（95.5 的 `role_user` 已因此保留）。之后仍未纳入 runtime 回归的公开页装配链路（档案 / 分类 / 标签列表页 i18n 完整性审计）。
- **待跟踪（2026-11-25 新增，责任人：依赖与静态规则债治理）**: `@sentry/nuxt` 11.16 起默认开启构建期 orchestrion 注入，会在打包后的 `pg` / `pg-pool` 中插入 `orchestrionModuleInjected("pg-pool", …)`，与 CJS 命名空间互操作形成 TDZ，导致服务端启动即抛 `ReferenceError: Cannot access 'pg' before initialization`（CI Test / Lighthouse / E2E 全红）。已用 `sentry.buildTimeInstrumentation: false` 关闭该注入恢复绿色；后续若上游修复 width interop 或提供按模块排除项，再评估只对 `pg` / `pg-pool` 关闭而保留其他模块埋点。**恢复条件**：Sentry 发布说明确认修复 pg-pool 注入顺序，或 `@sentry/server-utils` 提供 exclude 名单。
- **待跟踪（2026-11-24 更新，责任人：国际化运行时治理）**: `server/middleware/i18n.ts` 的 `i18nStorage.run(appLocale, () => {})` 在 `run()` 返回即销毁上下文，`getLocale()` 在生产请求中恒走 `AUTH_DEFAULT_LOCALE` 回退。第八十四阶段条目 6 已完成三案比较并**按 kill-switch 采用「保持运行时行为 + 修正事实陈述」**：移除无效 ALS 注入与误导注释，请求级 locale 以 `event.context.locale` 为事实源，决策与后续方案见 [请求级 i18n 上下文缺陷评估](../design/governance/2026-11-24-i18n-als-locale-resolution.md)。**实施前置**：① 跨运行时（Node / Vercel）验证 `nitro.experimental.asyncContext` + `useEvent()` 可用性；② 为 API 响应 / 邮件 / Feed 各补至少一条请求语言断言；③ 评估每请求 unctx 包裹开销。触发条件：需要服务端响应按请求语言本地化，或升级 Nitro 评估该开关时。

### 6. 文档事实源、翻译与分层归档治理

- **目标**: 统一维护全文档体系的分层边界、膨胀阈值与 freshness——`docs/design/` 的模块 vs 专项分层、`docs/plan/` 的行数阈值触发归档、`docs/i18n/*/` 的翻译 tier 与同步；清理无效 / 过时 / 漂移文档；保持 `docs:check:source-of-truth` 与 `docs:check:line-count` 可通过，不靠临时补 `last_sync` 应付检查。阈值被证明过宽时先回写脚本，再更新规范与阶段结论。
- **状态**: 观察中。
- **最近一次上收阶段**: 第九十五阶段（95.2 治理索引断言化，2026-12-10 **已闭环**：5 份未登记文档补录 + `governance:check:index:strict` 接入 weekly 必过与 PR docs 面，负向探针 1 → EXIT 1 → 0）；上一批为第八十九阶段（89.2.x 门禁复发通道收口，2026-12-01 **已闭环**：`docs:check:source-of-truth` 连同 `planning-docs` / `line-count` 接入 `test.yml` PR 面与 `release:check` required，`test` 与 `release.yml` 的 regression job 均打开 `fetch-depth: 0`；负向验证留痕（回退镜像 `last_sync` → EXIT 1 → 还原 → EXIT 0）；新增 `docs:check:archive-index` 机检 §2 行数 / `entryCount` / 块数 / 分片数并拦截 §6 陈旧复述，接入 PR / release / weekly；`documentation.md §6.3` 与 `planning.md` 固定调度表登记「PR 面 / 周级 / 发版」分工与 en-US 镜像；立项时补齐的 9 条镜像与「entryCount = 9」过期陈述已在本阶段处置）；上一批为第八十七阶段（2026-11-27 进行中：准入前置复核挂接到 code-auditor 评审清单 §1.5 与产品经理准入复核、3 处 `--surface-ground` 幻影 token 清零、i18n 同步窗口评估结论为维持 60/120）；上一批为第八十四阶段（条目 2：`docs/guide/deploy.md` 压缩，2026-11-24 **已完成**：脚本口径 274 → **243** 行，候选 profile 0 error / 0 warn；en-US / zh-TW 同步压缩，四镜像 `last_sync: 2026-11-24`）。上一批为第八十三阶段（2026-11-23 **已完成**：`documentation.md` 362 → 284、`planning.md` 395 → 363、`translation-governance.md` 216 → 210）。上一阶段为第八十一阶段（条目 5：规划文档 v1 首轮实战与回归窗口插入修复，2026-11-21 **已完成**：5 行 6 列进度表与 17 小条目回填、`docs:check:planning-docs` 覆盖首个 v1 归档块、`regression-window.mjs` 插入锚点修复 + 56 例测试、`current.md` marker 规整）。上一批为第七十八阶段（条目 2：治理索引补全与索引检查，2026-11-18 **已完成**：69 份治理文档分类处置——25 份在役补索引、15 份一次性进 allowlist，未登记归零；新增 `governance:check:index` 报告型入口 + 9 例单测）。
- **当前基线**: `docs:check:line-count` 覆盖 README、plan 主文档与 `docs/reports/regression/current.md`；`docs:check:source-of-truth` 以 git 提交判定 hard blocker，tier 软上限 `must-sync 60 天 / summary-sync 120 天`（`candidate` profile 保留 21/30 天基线，仅作收敛评估）。
- **已挂接（2026-11-27，第八十七阶段 87.3.1）**: `planning.md` §4.5 Step 7 的「准入前置须提交前重新 `git fetch` + 复核 open PR 与依赖 major 版本升级 / 自动合并状态」已落到 [Review Gate 审查清单 §1.5](../../.github/skills/code-quality-auditor/references/review-checklist.md) 与 [产品经理准入复核](../../.github/agents/product-manager.agent.md)，§4.5 Step 7 已写入落点指针。
- **结果记录（2026-11-23，第八十三阶段条目 2 收口）**: `docs/standards/documentation.md` 362 → **284** 行（候选 warn 285 / error 320）、`docs/standards/planning.md` 395 → **363** 行（候选 warn 365）、`docs/guide/translation-governance.md` 216 → **210** 行；§5.4 陷阱表迁入 [文档维护陷阱清单](../design/governance/documentation-maintenance-traps.md)，压缩理由见 [文档规范压缩说明](../design/governance/2026-11-23-docs-standards-compression.md)。**剩余（已随第八十四阶段条目 2 清零）**：`docs/guide/deploy.md` 274 → **243** 行，候选 profile 已无告警。
- **下一次可切片方向**: 文档规范压缩已由第八十三阶段条目 2 承接（`documentation.md` / `planning.md`），收口后回到下列方向——design 域审计 `docs/design/governance/` 中已过期评估 / 报告的归档状态；plan 域按阈值滚动归档（跟进 `roadmap.md` / `todo-archive.md` 与本文件行数）；评估 `backlog.md` 长期主线与短期候选的必填字段集与存量迁移口径（issue #1071 的候选字段规范化项延后至此）；翻译域评估进一步收紧 `must-sync` / `summary-sync` 的可执行性。
- **待跟踪**: ① **已清零（2026-11-27，第八十七阶段 87.3.2）**：迁移页跨批遗留的 `--surface-ground` 幻影 token 3 处（`pages/goto/[code].vue` 1 处、`pages/admin/external-links/index.vue` 2 处；全仓未定义、恒为 `unset`）已按「死声明删除声明」处置并保持渲染结果不变；`p-fluid` 早前已清零。② 视觉一致性门禁的跨环境基线——参考态刷新与预算调整固定走 `visual-reference-refresh.yml` 的 CI 重采，任何 `reader` 档路由上线前 parity 未归因差异须为 0；`capture-visual-reference.mjs` 在「无待采目标」时以 `--pass-with-no-tests` 视为成功，由 `tests/scripts/capture-visual-reference.test.ts` 静态守卫锁定，改动采集口径须同步复核该行为。③ **镜像 tier 缺口（2026-12-01 登记）**：`docs/i18n/zh-TW/standards/security.md` 与 `docs/i18n/ko-KR/standards/security.md` 仍停在 2026-03-10 / 2026-07-27，未含中文源 2026-11-30 新增的 §1.1 实现约束；两者当前 tier 为 `source-only`（不阻断 `source-of-truth`），是否升级为 `summary-sync`：89.2 门禁收口后评估结论为**维持 `source-only`**（现有 `summary-sync` 页面已覆盖主要入口，升级会新增 4 倍翻译维护面，收益不匹配）。

### 7. Windows 本地 Dev / Build 性能治理

- **目标**: 为 Windows 本地 `nuxt dev` / `nuxt build` 建立统一量化口径，优先收敛首请求阻塞与构建尾耗时，不扩写为全平台构建重构。
- **状态**: 暂停（第四十三阶段确认平台级瓶颈：Linux CI 106s vs Windows >1800s，>17x 差距，非项目层面短期可收敛）。
- **最近一次上收阶段**: 第四十三阶段（Vite warmup + `resolve.extensions` 收窄 + Nitro inline 瘦身 + sourceMap 关闭 + `build:done` 跳过，确认平台级瓶颈后上收关闭）。
- **下一次可切片方向**: 暂停。仅在 Nuxt / Nitro 发布针对 Windows 的重大性能改进，或项目迁移到 WSL2 / Linux 开发环境时重新评估；历史数据见 [windows-dev-build-performance-governance.md](../design/governance/windows-dev-build-performance-governance.md)。

### 8. 站点性能与 Core Web Vitals 持续优化

- **目标**: 持续追踪核心页面 Core Web Vitals，建立跨版本性能回归基线；优先级：公开首页 > 文章详情页 > 分类 / 标签列表 > 后台管理页。与 #7 的区别：本条聚焦生产环境用户体验性能。
- **状态**: 进行中（已有 Lighthouse CI + bundle budget 体系，尚未形成持续优化节奏）。
- **最近一次上收阶段**: 第九十四阶段（94.1 首屏性能与 Lighthouse 指标优化，2026-12-09 **已闭环**：先修正 CWV 采集口径（缺 `MOMEI_ALLOW_DEMO_IN_PRODUCTION` 落在错误页），再以 latest SSR + 封面 preload + 稳定占位 + `nitro.compressPublicAssets` 收口，首页 CLS **0.204 → 0.014**、桌面 Perf **61 → 81** / LCP **2.41s → 1.67s**、移动 LCP **2.41s → 1.68s**；CI `Build & Lighthouse` 7 URL 全绿；归因与回滚见 [94.1 记录](../design/governance/2026-12-07-phase94-first-screen-performance.md)）；上一批为第九十二阶段（92.1 文章详情页按需 hydration，2026-12-05 **已闭环**：先落 hydration / chunk 归因评估，再按 `Lazy` + `hydrate-on-visible` 延迟 `CommentList` / `ArticleShare` / `ArticleSponsor`，路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（对 287.17KB 基线 +0.08%，未越 310KB 预算），`maxAsync` ≤100KB / `maxShared` ≤192KB，CWV gate / 包体预算 / 定向 E2E 通过，CI Visual Regression 全绿）；上一批为第八十九阶段（89.3.x 性能线，2026-12-01 **已闭环**：① 首页登记环境豁免（外链不可达时 LCP 13.9s 量级）并把 Lighthouse `performance` 分数纳入门禁——全局下限 40 / 首页 35，叠加 25% + 8 分相对回归，本地 `test:perf:cwv:gate` PASS（首页 Perf=59 / LCP 2.43s）；② 包体二次收紧按实测评估：`keyCss` 16 → **14KB**（实测 11,170 B，余 22%），`coreEntryJs` **维持 310KB**（余 15,854 B / 5.0%，处于 4–7% 目标区间；收紧到 300KB 则余量仅 1.83%），依据见 [CWV 首页门禁](../design/governance/2026-12-01-cwv-home-gate.md) 与 [包体二次收紧评估](../design/governance/2026-12-01-bundle-budget-evaluation.md)）；上一批为第八十七阶段（2026-11-27 进行中：三项包体配额按实测收紧至 `coreEntryJs` 310KB / `maxAsync` 100KB / `keyCss` 16KB 并新增 shared chunk 192KB 单列预算与异步面 Top 归因；CWV 采集升级为 `--assert` 门禁并补移动形态基线）；上一批为第八十六阶段（2026-11-27 **已完成**：CWV 5 路由双跑基线 + weekly warning；MDI CSS 子集化 keyCss 60.49 → 10.92KiB，预算未放宽）；上一批为第七十四阶段（条目 2b：入口包体护栏，2026-11-12 **已完成**）。上一阶段为第五十二阶段（移动端 CWV 基线采集与评估：首页 / 文章详情 / 分类标签列表页 LCP / CLS / INP 基线落盘）。
- **当前基线（2026-12-09 94.1 收口）**: `coreEntryJs` **299.38KB / 310KB**、`maxAsyncChunkJs` **94.49KB / 100KB**、最大 shared chunk **183.79KB / 192KB**、`keyCss` **10.95KB / 14KB**；CWV 门禁见 [CWV 断言门禁与移动基线](../design/governance/2026-11-27-cwv-assert-gate-and-mobile-baseline.md)。
- **下一次可切片方向**: 92.1 已完成文章详情页按需 hydration（路由 chunk 56,690 → 36,613 B）；后续再评估收紧 `maxAsyncChunkJs`、shared chunk 第二档预算与移动端 LCP 超 3s 专项治理。

### 9. 脚本资产、量化口径与回归入口治理

- **目标**: 把脚本作为长期治理主线的事实源，为 ESLint / 类型债、结构复用、注释治理、文档治理等建立可重复执行的计数、分桶与 delta 输出；治理 `scripts/**` 的长期入口、孤儿脚本、临时脚本残留与输出漂移；稳定后并入固定回归入口。
- **专项设计事实源**: [script-governance.md](../design/governance/script-governance.md)。
- **状态**: 进行中。
- **最近一次上收阶段**: 第九十五阶段（95.2 治理目录索引从 report 升为断言，2026-12-10 **已闭环**：`--mode=error` strict 入口、负向验证与 `scripts/README.md` / `planning.md` 同步）；上一批为第九十阶段（90.1.1 TODO-to-Issue 误报治理 + 90.1.2 回归记录标题结构口径，2026-12-02 **已上收**：改写 `check-archive-index.mjs` 注释触发词并关闭 issue #1137；把 `run-periodic-regression.mjs` 的 `NON_RECORD_HEADINGS` 文本白名单改为日期标题结构口径，固定说明节与无日期标题不再计入）；上一批为第八十八阶段（条目 88.4.1，2026-11-28 **已完成**：最旧回归窗口 2026-11-22 caomei-ui 维护批次迁入 `docs/reports/regression/archive/2026-11-22-caomei-ui-1-4-0.md` 并登记 4 列索引，活动窗口 8 → **7 条**；把 `tests/scripts/regression-window.test.ts` 的硬编码最旧日期断言改为「最新窗口在列 + start 标记日期不递增」，使滚动归档与门禁可共存）；上一批为第八十四阶段（条目 1：修 `inventory-font-sizes.mjs` 的 `stripComments` 盲区，2026-11-24 **已完成**：改为逐字符扫描 + 字符串状态跟踪，token 253 → 257 / scale 16 → 17 先对账）。上一批为第八十阶段（条目 6：用 `prune:parity-allowlist` 在 CI 重采后清零参考态允许清单，2026-11-19 **已完成**：CI run 44521494648 重采 82 张参考态，`user-settings` 明暗各 2 条清零）。上一阶段为第七十九阶段（条目 2：`probe:build-geometry` 常驻并接入 weekly `required: false`；条目 4：`prune:parity-allowlist` 清零脚本与流程，2026-11-18 **已完成**）。上一阶段为第七十八阶段（条目 6：`governance:audit:unused-components` 与 `governance:check:index` 接入 `regression:weekly` warning 面，2026-11-18 **已完成**：governance 面 5 → 7 步、均 `required: false`，并补断言锁住 warning 面）。
- **当前基线**: `governance:check:scripts` 与 `audit:simple-duplicates`、`audit:eslint-debt`、`audit:comment-drift` 均已进入 `regression:weekly` warning 面；`docs:check:line-count:candidate` 与 `docs:check:source-of-truth:candidate` 仍为独立 baseline。
- **已解决（2026-11-24，第八十四阶段条目 1）**: `inventory-font-sizes.mjs` 的 `stripComments` 改为逐字符扫描并跟踪字符串字面量，Vue 属性 `accept="image/*"` / `accept="*/*"` 的 MIME 取值不再被当作块注释起点；未闭合注释起始符按普通文本处理、引号状态在换行处复位。修复后基线由 452 / token 253 / scale 16 变为 **457 / token 257（56.24%）/ scale 17**，与预期 token +4 / scale +1 一致；盲区 3 文件（`snippet-edit-dialog.vue` +2、`snippet-quick-capture.vue` +2、`pages/admin/snippets/capture.vue` +1）已重新计入。新增 5 条边界单测锁定该缺陷。
- **下一次可切片方向**: 按周级回归趋势跟踪 comment-drift 的 TODO / 复述 / 漂移候选数，仅在数值异常反弹时治理；评估 docs candidate 入口是否进入更高频回归；零引用组件扫描在报告模式稳定运行 2 个阶段后，再评估是否并入 `regression:weekly` warning 面。`NON_RECORD_HEADINGS` 标题文本白名单已由第九十阶段 90.1.2 改为日期结构口径（无日期标题不计入）。

### 10. 依赖与静态规则债治理

- **目标**: 把 Dependabot / Code Scanning 告警与 ESLint 未覆盖规则（issue #262）当作同一条可量化债务线：告警按严重级与可修性分流、无补丁项进受控台账；ESLint 规则按 `governance:inventory:eslint-rules` 的「命中数 × 目录」分桶逐批升档清零，不为变绿放宽门禁。
- **状态**: 进行中。
- **最近一次上收阶段**: 第九十五阶段（95.1 规则债第十四批，2026-12-10 **已闭环**：`explicit-module-boundary-types` 面外 3 清零、断言面 11 → 13 目录；`no-unsafe-*` 余量清零 6 处、残留 3 处登记；#262 回写）；上一批为第九十四阶段（94.2 `no-unsafe-return` + 未覆盖余量、94.3 `explicit-module-boundary-types` 剩余目录，2026-12-09 **已闭环**：94.2 把 typed 五目录 **6** 命中清零（inventory 2026-12-03 快照记 4，含快照后新增 2）并新增 `governance:check:unsafe-return` 接入 weekly，复算 `no-unsafe-member-access`（面外 4 / 2）与 `no-unsafe-assignment`（面外 8 / 3，含 1 个测试文件）余量，并修复断言面内新增的 **19 → 0** 回归；94.3 清零服务端五目录 **20 → 0**（`server/api` 3 / `database` 7 / `middleware` 8 / `decorators` 2 / `plugins` 0）与 `utils/web` 21 + `lib` 5，断言面由 4 目录扩到 **11** 目录，面外余量 3 / 2（`i18n/config` 2、`plugins` 1）登记为未覆盖边界；规划计划中的 47 清单已全部清零（`utils/web` 21 / `server/middleware` 8 / `server/database` 7 / `lib` 5 / `server/api` 3 / `server/decorators` 2 / `plugins` 1）并扩面断言）；上一批为第九十三阶段（93.2 `explicit-module-boundary-types` 第十一批，2026-12-07 **已闭环**：`utils/shared` 84 → 0、`server/utils` 109 → 0、`server/services/ai` 复算 0；断言脚本扩到四目录并补负向验证（1 → EXIT 1 → 还原 0），#262 已回写，全仓剩余约 353 命中登记为未覆盖边界）；上一批为第九十二阶段（92.2 静态规则债第十批 `explicit-module-boundary-types` 首批，2026-12-05 **已闭环**：`server/services` 115 + `composables` 108 约 223 命中全部清零（本批 composables 108 → 0，`28690e1a`）；新增限定目录 `governance:check:explicit-module-boundary-types` 接入 weekly 必过步（`45074798`）；issue #262 已评论；不清零全仓 546）；上一批为第九十一阶段（91.1 依赖窗口收口 + 91.2 静态规则债第九批，2026-12-03 **已闭环**：91.1 `03507c3e` / `82b589d2` 把 glob overrides 抬到 `^14.0.6`、补 `@lint-md/cli>glob`、安全地板守卫扩展到 `>=9.0.0 <=14.0.5`，#1136 / #1118 已关闭；91.2 `f271af38` / `26ae7619` / `71890fbe` 显式关闭 `allowAny` / `allowNullish` / `allowNever`，修复 63 处 nullish / any 插值并将断言目标扩展到 `lib/` / `types/`，typed 生产 TS 面清零并新增 weekly 断言）；上一批为第九十阶段（90.4.1 分切片清零 + 90.4.2 断言脚本，2026-12-03 **已闭环**：`no-unnecessary-condition` typed 生产面 **328 → 0**（19 批），新增 `governance:check:unnecessary-condition`（含 unused-disable 检查）接入 weekly 必过步，issue #262 已回写；规则维持 `[0]` 直到断言稳定；同阶段 90.2 依赖窗口因 nuxt 4.7 构建内存回归按 kill-switch 回退，未合入）；上一批为第八十九阶段（89.1.2 `no-unsafe-assignment` 首批，2026-12-01 **已闭环**：typed 生产面 **74 命中 → 0**（`server/utils` 39 / `server/api` 23 / `server/services` 5 / `server/database` 4 / `composables` 2 / `utils/shared` 1），口径为「先收窄为 `unknown` 再消费」，未使用 `ts-ignore` / `any` 逃逸；新增 `scripts/governance/check-unsafe-assignment.mjs`（ESLint API 临时提级、只扫 typed 五目录、命中即 exit 1）与失败路径单测，接入 `regression:weekly` 必过步，负向验证留痕 `artifacts/review-gate/2026-12-01-phase89-item2/unsafe-assignment-negative.log`（1 命中 → EXIT 1）→ 还原后 EXIT 0；规则在主配置维持 `[0]`，issue #262 已回写；typed 面清零进度与口径见 [typed 生产面规则清零进度](../design/governance/2026-12-01-typed-rule-zeroing.md)）；上一批为第八十六阶段（2026-11-27 **已完成**：静态规则债第七批 `no-unnecessary-type-conversion` 42 处 / 27 文件清零并升 error；major 合并门禁落地；86.2.2 merge queue 转 Dependabot 观察；此前记录：`no-unnecessary-type-conversion` 42 处 / 27 文件清零并在生产 TS 升 `error`，inventory 0 命中 / 0 显式豁免 / `effectiveSeverity 2`，issue #262 已回写；major 合并门禁同阶段落地）；上一批为第八十四阶段（条目 5：静态规则债第六批，2026-11-24 **已完成**：`no-unsafe-argument` 50 处 / 21 文件清零并在生产 TS 升 `error`；`PRODUCTION_TS_IGNORES` 移除 `**/migration-*.ts`（仓内无 TS 迁移文件，却排除了 4 个生产模块），收窄后共享该常量的其余规则 0 新增 error，未触发 kill-switch）。上一批为第八十三阶段（2026-11-23 **已完成**：`.vue` 内 `no-non-null-assertion` 10 处 / 3 文件清零并把规则面纳入 `.vue`）。上一阶段为第八十二阶段（条目 3：静态规则债第五批 `no-non-null-assertion` 24 处 / 14 文件清零并升 `error`，2026-11-22 **已完成**：生产 TS 全量扫描 26 处 / 15 文件归零，inventory 0 命中 / 0 warning / 0 豁免 / `effectiveSeverity 2`；`.vue` 余 10 处 / 3 文件另立批次）。上一阶段为第八十一阶段（条目 3：静态规则债第四批 `no-confusing-void-expression` 80 处 / 29 文件清零并升 `error`，2026-11-21 **已完成**：inventory 0 命中 / 0 warning / 0 豁免，issue #262 已回写；条目 1：Weekly 安全告警门禁 403 与 fallback 测试隔离，2026-11-21 **已完成**：`dependabot source: ok (github-api)`，run 44847021795）。上一阶段为第八十阶段（条目 5：`@vite-pwa/nuxt` 升 `^2.0.2` 并把 `workbox` 选项迁移到 `generateSW`，2026-11-19 **已完成**：产物除 build id 外逐字节一致、无 deprecated 警告）。上一阶段为第七十八阶段（条目 1：静态规则债第三批 `no-inferrable-types` / `use-unknown-in-catch-callback-variable` + `dependency-risk-allowlist` 复核日期与到期提醒，2026-11-18 **已完成**：两规则 77 处清零后直接升 `error`，inventory / debt 双产物 0 命中 / 0 豁免；台账 5 条 `reviewBy` 2027-05-14，过期或未登记在 `--mode=error` 判红；issue #262 已回写）。
- **当前基线（2026-11-18 复算）**: `pnpm audit`（release 门禁）6 条豁免全部登记 `dependency-risk-allowlist.json` 且均带 `reviewBy: 2027-05-14`：extract-zip ×2（high，无补丁）、braces（high，无补丁）、zod 3（high，LHCI 锁定链）、deepmerge（low，仅追踪）、**picomatch（high，GHSA-fc5q-39xc-vjpf，2026-11-17 新披露，`first_patched_version` 为空、npm 最新即 4.0.7，165 条构建期链）**；Dependabot open 仅 deepmerge #275 low（无补丁，仅追踪、不改门禁 severity）；minimatch #286 / glob #284 已按父级 scoped override 定向抬版、quill #22 随依赖移除，三者于推送 `b649181e` 后由 Dependabot 重扫关闭；`@hono/node-server` 两条 medium 已随 2.1.8 关闭；`caomei-ui` 已于 2026-11-14 回到常规依赖通道并撤销 `ignore` / 人工批准守卫（迁移方案 §3.12），当前 `package.json` 为 `^1.4.0`（2026-12-02 复核）。ESLint 候选规则（`governance:inventory:eslint-rules` 2026-11-21 复算，warning 0 / 显式豁免 0）按命中数排序：`explicit-function-return-type` 1421 / `prefer-nullish-coalescing` 1380 / `no-unnecessary-condition` 328 → **0**（90.4 清零，含断言）/ `no-unsafe-member-access` 288 / `restrict-template-expressions` 250 / `no-unsafe-assignment`（已于第八十九阶段 89.1.2 清零：typed 五目录 74 → **0** 并有断言脚本；inventory 全生产面仍有 `.vue` / `lib/` / `types/` 等未纳入面的余量） / `no-unsafe-argument` 50（`no-confusing-void-expression` 已于第八十一阶段条目 3 清零并升 `error`；`no-inferrable-types` 与 `use-unknown-in-catch-callback-variable` 已于第七十八阶段条目 1 清零并升 `error`，均不再计入候选）；`no-non-null-assertion` 已于第八十二阶段条目 3 清零并升 `error`。Code Scanning open 已归零（2026-11-15 浮层守卫 4 条 fixed）。
- **当前基线（2026-12-03 inventory 复算）**: `explicit-function-return-type` **1465 / 278 文件**、`prefer-nullish-coalescing` **1419 / 257 文件**、`explicit-module-boundary-types` **约 353 命中 / 未覆盖目录**（`server/services` + `composables` 已于 92.2 清零；`utils/shared`、`server/utils`、`server/services/ai` 已于 93.2 清零并纳入四目录断言，其余目录未覆盖）、`restrict-template-expressions` **收敛前全量 246 / 80 文件**；显式关闭 `allowAny` / `allowNullish` / `allowNever` 并修复 63 处后，typed 生产 TS 面（含 `lib/` / `types/`）为 **0 命中**。`no-unsafe-assignment` **5 / 2 文件**、`no-unsafe-member-access` **4 / 2 文件**、`no-unsafe-return` **4 / 4 文件**；`no-unnecessary-condition` 在 typed 断言面为 0，inventory 全生产面余 **6 / 3 文件**（未纳入断言面的目录）。上述计数为 inventory 快照，后续批次开工时须重跑复算。
- **待跟踪（2026-12-03 新增，责任人：依赖与静态规则债治理）**: nuxt 4.7 构建内存回归（峰值 14.3GB，16GB 主机/同规格 CI OOM），90.2 已按 kill-switch 回退；跟踪上游修复或更大内存环境。PR #1118 / #1136 已由第九十一阶段 91.1 处置：#1136 由 master `03507c3e` 的 glob overrides 抬版替代关闭；#1118 以 OOM 证据关闭并登记「上游修复构建内存回归或 CI 内存提升」的重开条件。
- **PR 清理（2026-12-09，用户指令）**: 关闭 7 个 Dependabot PR——#1148（nuxt 4.7.1：构建内存回归 + `@nuxt/kit` 组合导致 postinstall 失败）、#1142（glob 15：commitizen / rimraf 父链不兼容）、#1150（eslint-stack：升版后 `import/order` 规则定义缺失）、#1174 / #1167 / #1166 / #1162（better-sqlite3 / music-metadata / commitizen / changesets-changelog-github 的 major 升级，按规则需独立评估）；#1176（vue-tsc 3.4.0）在 rebase 后仍报新类型错误（`theme-preview-section.vue` TS2322），需先调整类型，已一并关闭。
- **待跟踪（2026-11-18 新增，责任人：依赖与静态规则债治理）**: 依赖 PR 的 rebase 自动合并会在连续合并时产生坏锁文件（`ae73996f` 实证：`@lucide/vue@1.73.0` 重复映射键使 master 的 Test / Pages / Docker / Daily 全红），并会让 major 升级绕过评估静默落地（`@vite-pwa/nuxt` 2.0.1）。系统性解法候选：① 把 major 升级排除出自动合并（draft 或人工合并）；② 引入 merge queue + `conflict_resolvers`（见短期候选「Mergify 合并策略与 merge queue 采用」的详细方案 §4，需先闭环 §7 的 6 项验证）。两项均须用户确认后另立条目。**追溯评估已落地（2026-11-18，第七十九阶段条目 6）**：`@vite-pwa/nuxt` 2.0.1 结论为**保留**（构建产物 / client plugin 注册链 / Workbox 8 均按预期生效，无行为回退）；上游 v2.0.2 已修复 SW 与 manifest route rules 的重建问题，下次依赖窗口抬到 `^2.0.2`，`workbox` → `generateSW` 迁移单独立项。详见 [追溯评估](../design/governance/2026-11-18-vite-pwa-nuxt-2-retrospective.md)。另：若未来重新引入 quill 富文本编辑器，须先确认上游已修复 HTML 导出的 XSS（原依赖已移除，见 [短期候选解决归档](./archive/backlog-resolved-candidates.md)）。
- **已解决（2026-11-24，第八十四阶段条目 5）**: `PRODUCTION_TS_IGNORES` 的 `**/migration-*.ts` 会按文件名前缀命中 4 个生产模块（`server/services/migration-link-governance.ts`、其 `helpers`、`utils/schemas/migration-link-governance.ts`、`types/migration-link-governance.ts`）。本批确认仓内无 TypeScript 迁移文件（迁移面只有 SQL 与 `server/api/admin/migrations/**`），已移除该 glob；4 个模块进入 typed 规则面后未产生新增 error，故保留收窄。
- **merge queue 观察（2026-11-27，用户指令）**: 不再手动验证 merge queue；等待后续 Dependabot 触发时观察，若出现合并异常或锁文件冲突再评估。
- **下一次可切片方向**: `explicit-module-boundary-types`（546 / 208）的首批 `server/services` + `composables`（约 223）已由 92.2 于 2026-12-05 清零（`28690e1a` / `45074798`，两目录 0 命中 / 0 显式豁免，断言接入 weekly）；其余目录与 `prefer-nullish-coalescing`（1419 / 257）留待后续批次，后者须先评估运行期语义风险。现有：`no-unsafe-argument` 与 `no-unnecessary-type-conversion` 已分别随第八十四 / 第八十六阶段清零并升 `error`；`no-unsafe-member-access`（288）已由第八十八阶段 88.2.1 推进五批、累计 **234 命中清零**（根项目 typed 生产 TS 面 `server/` + `composables/` + `utils/` + `middleware/` + `plugins/` 单规则复算 0 命中；`.vue` 不适用 typed 规则；`packages/*` 子包为非 type-aware 配置，本规则在子包内**不生效**，`lib/` 与 `types/` 不在断言目标目录内（仍有个位数命中），均属未覆盖面而非已覆盖）：切片 1 `server/utils/ai` gemini / anthropic 51 → 0；切片 2 同目录其余 36 → 0；切片 3 `server/api/admin/ai/stats.get.ts` 30 + `server/utils/email/templates-fallback.ts` 29 → 0；切片 4 `server/api/ai/asr/stream.ws.ts` 15 + `server/services/ai/tts.ts` 9 + 6 个 AI 端点 12 → 0（新增共享 `toErrorLike`）；规则仍保持 `[0]`，已新增机检断言 `pnpm governance:check:unsafe-member-access`（`scripts/governance/check-unsafe-member-access.mjs`，接入 `regression:weekly` 必过步），「0 命中」不再只靠文档口述；是否升 `warning`/`error` 需先明确「`.vue` 豁免 + `packages/*` 子项目接入 `projectService` 的代价」，并回写 issue #262；`no-unsafe-assignment` 已由第八十九阶段 89.1.2 把 typed 五目录清零（74 → 0）并接入 `governance:check:unsafe-assignment` 断言；`no-unnecessary-condition` 已由第九十阶段 90.4 将 typed 生产面 **328 → 0**（19 批），并新增 `governance:check:unnecessary-condition`（含 unused-disable 检查）接入 weekly；inventory 全生产面仍含 `.vue` / `lib/` / `types/` / `pages/` / `components/` 等未纳入 typed 断言面的目录，本规则余量按未覆盖面单独评估，不承诺全仓 0；`explicit-function-return-type` / `prefer-nullish-coalescing` 等千级命中项保持 `[0]` 直到有专项批次。

### 11. UI 视觉质量与界面自检治理

- **目标**: 把「界面是否合格」从审美讨论收敛为可判定检查项与可回归证据。维护一份只收真实命中、影响使用的界面自检清单（U1–U6），用它驱动视觉债清偿与视觉门禁扩容；不追求一次重做设计体系。
- **专项设计事实源**: [界面自检清单与视觉债治理计划](../design/governance/2026-10-26-ui-review-checklist-plan.md)；可执行判据见 [界面自检清单](../design/ui-review-checklist.md)。
- **状态**: 进行中（S1 已随第七十三阶段条目 1 收口；S2 字阶首批已上收第七十四阶段条目 5；字号归一第一 / 第二批已随第七十七 / 第七十八阶段完成，剩余 admin 路由面与暗色 tint 仍待切片）。
- **最近一次上收阶段**: 第九十五阶段（95.4 UI 非字阶字号收口，2026-12-09 **已闭环**：90 条逐档判定与 22 条例外登记完成；抽样确认本地 parity 全红为字体栅格化漂移，重新落地 5 处 ≤0.4px 替换（非字阶 90 → 85、token 376/463=81.21%），CI run `48365358108`（重跑后）Visual Parity / Regression / Mobile 全绿；剩余 63 档设计确认仍在 backlog，受控档 Score 1.4）；上一批为第九十三阶段（93.3 UI 审计 suggest 收口，2026-12-07 **已闭环**：`transition: all` 22 → 0；字号 token 325 → **370 / 462（80.09%）**，45 处精确替换并新增 `--m-font-size-xs-wide`；邮件模板预览 `#f8fafc` 判定为「邮件客户端画布」并注释保留）；再上一批为第八十六阶段（2026-11-27 **已完成**：86.1.4 非字阶字号 token 化 +50 条至 **70.43%**；86.3.2 评论框/公开表单 16px + 属性；86.3.3 7 路由触控审计与 2 条 hover-only 兜底）；再上一批为第八十五阶段（移动端公开页体验切片，2026-11-25 立项并完成）；再上一批为第八十四阶段（条目 1：字号归一第六批 B + inventory 盲区修复，2026-11-24 **已完成**：16 文件 17 处等值替换，口径内待替换 16 → **0**、token 253 → **274（59.96%）**；`test:visual` 32/32、parity 本机 82/83（`user-settings-dark` 既有头像数据态差异）；`stripComments` 盲区修复使基线一次性上跳 token +4 / scale +1，已先对账再替换）。
- **当前基线**: 463 条 `font-size:`（2026-12-10 95.4 收口复算）/ token 化 **376 条（81.21%）** / **口径内等值待替换 0 条** / 非字阶 85 条（其中 63 档待设计确认） / scss 变量 2 条；状态色幻影 token（34 处）与迁移遗留 `--p-surface-border`（93 处）/ `--p-text-color-secondary`（15 处）已随第七十二阶段清零；「暂无文章」空态误用、空表分页与三处层序失效已随第七十三阶段条目 1 修复；扫描面 194 处 `border:`；视觉门禁 admin 23 条 + reader 18 条（41 路由 / 82 张参考态 + 1 条登记守卫，共 83 项比对）已全部迁移并校准，`PENDING_ROUTES` 为空；以 `tests/visual/parity/routes.ts` 为单点事实源；soft 8% 对比度实测 2.12 / 2.59 / 3.39。
- **首页 parity 稳定性（2026-12-09 已修）**: 演示数据播种竞态会让首次导航拿到空 latest，`home-light/dark` 出现整段差异（23,837 / 24,810px）。`tests/visual/parity/routes.ts` 为 home 增加 `requireSelector: '.article-card'`，参考态采集与门禁在锚点缺失时 30s 内有界刷新重试；重采后 CI 连续通过。
- **管理端表单对齐巡检（2026-12-09 首轮已收口）**: 全局规则落地 `styles/main.scss`——`.setting-form-field__control` / `.form-group` / `.field` 内的 `caomei-select__field` / `multi-select` / `auto-complete` / `date-picker` / `input` 统一 `width:100%; max-width:none`（用 `[class]` 把特异性抬到 0,3,0，压过上游 `[data-v-*]` 的 0,2,0）。运行时复测：**13 个设置页签 + 15 条 admin/个人设置路由 0 处未铺满**（此前常规 / AI 服务 / 邮件服务 / 文件存储四个页签的 6 个下拉为 320px in 966px 字段）。新增回归门禁 `tests/visual/admin-form-alignment.visual.test.ts`（10 条断言：9 条路由 + 设置页全页签）。静态扫描 `pnpm governance:audit:admin-form-alignment` 已识别全局容器，候选由 **25 → 12**，第二轮把 `.translation-workflow__field` / `.publish-dialog__field` / `.api-keys-form__field` / `.settings-form__field` / `.social-post-dialog__platform` 一并纳入全局规则，并对「运行时已验证铺满 / 设计上紧凑」的 12 个文件在扫描脚本中登记 allowlist（每条附复核依据）。协议编辑弹窗经真实弹窗复核确认 1 处错位（下拉 320px in 432px），已把 `.agreements-settings__field` 纳入全局规则并实测 432/432 对齐；静态候选 **25 → 0**，`pnpm governance:audit:admin-form-alignment` 现为零告警，页面与弹窗由 `admin-form-alignment.visual.test.ts` / `ui-alignment.visual.test.ts` 持续守护。
- **下一次可切片方向**: 第六批 B 已随第八十四阶段条目 1 完成，**口径内等值待替换已清零**，等值替换线收口。移动端公开页体验（移动视觉门禁 / 阅读页 / 壳层触控 / 表单 / 列表密度）已作为第八十五阶段上收（2026-11-25 主题指令）；等值替换线下一步转向剩余非字阶 85 条（95.4 已处理 5 处，63 档待设计确认）（须按评估报告逐档判定，不得按现值批量替换；93.3.2 已按等值方案处理 45 处）、暗色 tint 与 U1–U6 扩展评估；`styles/main.scss` 的 `.section__title` md 以下 `1.75rem` 属非字阶存量；剩余非字阶字号与该项均已由 95.4 承接（2026-12-09），余 85 条、63 档待设计确认。
- **待跟踪（2026-11-01 新增，责任人：UI 视觉质量治理）**: 字段文案同义检查已以 warning 面落地——`pnpm i18n:audit:field-copy` 已进入 `regression:weekly` 的 `required: false` 步骤，仅 `--fail-on-findings` 时非零退出。2026-11-18 复算：181 个 Vue 文件，R1 标签与占位符同义 11 处、R2 占位符承载规则信息 10 处，合计 **21 处**（原登记 183 文件 / 18 + 11 = 29 处）。两周观察期已满，待按「命中率 / 误报率 / 修复成本」决定是否收窄为 UI 自检 U7；在此之前**不改** `docs/design/ui-review-checklist.md` 的 U1–U6 边界，也不把该原则写入 `AGENTS.md` / `development.md`。已知漏报（不视为缺陷）：术语不一致型（如「推送标题」vs「请输入邮件标题」）与 `SettingFormField` 这类由父级 `field-key` 提供标签的形态。
- **已解决（2026-12-07，第九十三阶段 93.3）**: 2026-12-04 UI 审计 3 条 suggest 已全部关闭：① `transition: all` 22 → 0；② `font-size` 字面量首批按精确等值替换 45 处（32 处 SCSS 变量 + 13 处 `0.8125rem`，新增 `xs-wide`），inventory token 325 → 370（80.09%），剩余 90 处 off-scale 与 16px 防缩放例外继续按字号归一专项跟踪；③ `email-template-settings-panel.vue` 的 `#f8fafc` 判定为「邮件客户端画布」并注释保留。来源与证据见 [93.3.2 评估](../design/governance/2026-12-07-phase93-type-scale-evaluation.md)。

### 12. caomei-ui 高级组件接入（富文本 / 图表 / 二维码）

- **目标**: 把富文本、图表、二维码等能力收敛到 caomei-ui 高级组件，简化接入方式；未使用到的组件不替换；每次替换前先建立视觉基线，差异超出预算即停止。
- **专项设计事实源**: [caomei-ui 高级组件接入评估（2026-12-02）](../design/governance/2026-12-02-caomei-advanced-components-evaluation.md)。
- **状态**: 进行中（期 1 富文本替换已闭环；期 2 图表 POC 待评估）。
- **最近一次上收阶段**: 第九十阶段（90.5.1 视觉基线 + 90.5.2 替换实现，2026-12-03 **已闭环**：移除 `mavon-editor` 与 `utils/web/admin-markdown-editor.ts`，wrapper 切换为 `CaomeiRichTextEditor`（`md-editor-v3@7`）；文章页 `height="100%"` 铺满、弹窗保持 500px；toolbar 映射与 `postId` 上传前缀接线；文章编辑页空态 / 内容态 / 预览态（明暗）、窄屏与营销弹窗基线按 CI 渲染落盘；`test:perf:budget:strict` Pass、parity 参考态已刷新，CI Test 全绿）。
- **当前基线**: 富文本经 `components/admin/mavon-editor-client.client.vue` 封装为 `CaomeiRichTextEditor`（peer `md-editor-v3@^7.1`），消费于文章编辑、营销推送与协议编辑三处；`mavon-editor` 依赖与旧 util 已移除；仓库**无图表库**（AI 统计与仪表盘趋势均为文本列表）；**无二维码生成**（仅展示上传图片）；`caomei-ui@1.4.0` 提供 `CaomeiRichTextEditor`（peer `md-editor-v3@^7.1`）与 `CaomeiChart`（peer `echarts@^6` + `vue-echarts@^8`），**不提供 QR 组件**。
- **下一次可切片方向**: 期 2 图表 POC（只做 `/admin/ai` 使用统计一个代表页，确认图型可读与包体预算后再决定全量）待下一阶段评估；二维码不排期（未使用且无组件）。
- **红线**: 未使用组件不替换；无视觉基线不替换；不为替换放宽 parity / 包体预算；不把图表 POC 与富文本替换放进同一提交。

## 周期性回归验证层

> **定位**：本层不是“一个任务”，而是所有长期主线的健康检查层。它不产生直接改进，只验证“没有回退”。按固定日历节奏执行，不参与阶段切片容量竞争。

### 固定执行入口

三条入口及其命令组合在 [项目规划规范 §4.2 固定调度入口](../standards/planning.md) 中完整定义，此处仅列出摘要：

| 节奏 | 入口 | 最小固定组合 | 触发条件 |
|:---|:---|:---|:---|
| 周级 | `pnpm regression:weekly` | coverage + deps audit + source-of-truth + i18n + duplicate-code + script-governance | 每周一次 |
| 发版前 | `pnpm regression:pre-release` | release:check:full + i18n + perf:budget:strict + duplicate-code | 每次发版前 |
| 阶段收口前 | `pnpm regression:phase-close` | coverage + release:check:full + i18n + perf:budget:strict + duplicate-code:strict + review-gate | 阶段归档前 |

### 覆盖矩阵（每条长期主线的回归覆盖状态）

| 长期主线 | 周级覆盖 | 发版前覆盖 | 阶段收口覆盖 |
|:---|:---|:---|:---|
| #1 测试覆盖率治理 | ✅ `test:coverage` | — | ✅ `test:coverage` |
| #2 结构复用治理 | ✅ `duplicate-code:check` | ✅ `duplicate-code:check` | ✅ `duplicate-code:check:strict` |
| #3 注释治理 | — | — | —（暂无自动检查，待补盘点脚本） |
| #4 Postgres 治理 | — | — | —（依赖 live sample，非自动） |
| #5 国际化治理 | ✅ `i18n:audit:missing` + `i18n:audit:duplicates` + `docs:check:i18n` | ✅ `docs:check:i18n` | ✅ `docs:check:i18n` |
| #6 文档治理 | ✅ `docs:check:source-of-truth` + `docs:check:line-count` | ✅ `docs:check:source-of-truth` | ✅ `docs:check:source-of-truth` |
| #7 Windows 性能治理 | — | ✅ `test:perf:budget:strict` | ✅ `test:perf:budget:strict` |
| #8 站点性能治理 | — | ✅ `test:perf:budget:strict` | ✅ `test:perf:budget:strict` |
| #9 脚本治理 | ✅ `governance:check:scripts` + `audit:simple-duplicates` + `audit:eslint-debt` + `audit:comment-drift` | — | —（docs candidate 暂保持独立 baseline） |
| #10 依赖与静态规则债治理 | ✅ deps audit + `security:alerts` | ✅ `release:check:full` | ✅ `release:check:full` |
| #11 UI 视觉质量治理 | — | — | ✅ `test:visual`（admin 23 + reader 18 = 41 路由 / 83 比对） |

> 标注 `—` 的条目表示当前缺少自动化回归覆盖，是后续回归层扩面的候选方向。

### 漂移路由规则

回归验证发现的问题不自行修复，而是按以下规则路由到对应长期主线的下一次切片候选：

| 回归发现问题 | 路由目标 |
|:---|:---|
| coverage 下降或测试有效性退化 | → 长期主线 #1（测试覆盖率治理） |
| duplicate-code 基线反弹 | → 长期主线 #2（结构复用治理） |
| i18n missing / duplicate keys / raw key 暴露 | → 长期主线 #5（国际化治理） |
| 文档事实源 stale 或行数超阈值 | → 长期主线 #6（文档治理） |
| 性能预算超标（bundle / Lighthouse） | → 长期主线 #8（站点性能治理） |
| Windows Dev / Build 性能退化 | → 长期主线 #7（Windows 性能治理） |
| 孤儿脚本、临时脚本残留、脚本入口漂移或治理脚本缺失 | → 长期主线 #9（脚本治理） |
| 空态 / 控件主次 / 对比度 / 可读性等界面质量问题 | → 长期主线 #11（UI 视觉质量治理） |
| 依赖安全 high+ 漏洞 | → 直接 blocker，在当前阶段修复 |
| 跨多条主线的问题 | → 取最匹配的一条路由，其他在路由备注中引用 |

### 回归记录管理

- 每次回归执行后，结果写入 `docs/reports/regression/current.md`。
- 当 `current.md` 超过 500-700 行 warning、700+ 行 blocker 时，触发滚动归档：将旧记录整体迁移到 `docs/reports/regression/archive/`，主窗口仅保留近线记录。
- 滚动归档的执行由回归层在阶段收口时统一触发，不另设独立的长期主线。

## 短期 / 一次性候选任务（上收后去重）

> 共享说明：除非单项另有说明，本区块条目当前均处于“候选评估中”，默认尚未满足正式上收前置条件；只有当条目内约束、门槛或预研结论闭环后，才允许写入 roadmap / todo。
> 管理规则：一旦被正式上收到 roadmap / todo，整条迁入 [短期候选解决归档](./archive/backlog-resolved-candidates.md)，本区块不保留历史说明。
> 排序口径：新登记候选必填「重要 / 紧急 / 建议」三项（1–5 整数 + 四象限建议）；存量在触碰时补齐（2026-11-26 本批次前快照：9 条已补齐；其中 2 条已上收第八十六阶段，当前池内 7 条）。口径见 [规划规范 §3.5](../standards/planning.md#35-backlog-双轴优先级候选池排序backlog-dual-axis-priority)；长期主线与「待跟踪与上游反馈登记」属管理 / 观察项，不参与双轴排序。象限只决定推进顺序，不构成启动授权。

### 延后新增能力保留池（当前不建议优先上收）

| # | 条目 | 重要 | 紧急 | 建议 | 说明 | 状态 |
|:---|:---|:---:|:---:|:---|:---|:---|
| 1 | 桌面端应用 (Tauri) | 2 | 1 | 延后 | Web 端已有等价路径；无关联 issue/PR；触发条件：用户提出桌面端需求（2026-11-26 快照） | 休眠 |
| 2 | 极客技术增强 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：出现明确的可执行代码块内容需求（2026-11-26 快照） | 休眠 |
| 3 | 主题生态系统 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：主题投稿量或社区需求出现（2026-11-26 快照） | 休眠 |

### 待上收候选

| # | 条目 | 重要 | 紧急 | 建议 | 说明（可复算依据） |
|:---|:---|:---:|:---:|:---|:---|
| 1 | 会员 / 付费订阅体系 | 3 | 2 | 延后 | roadmap 无会员阶段（2026-11-26 快照）；无关联 issue/PR；触发条件：候补名单转化信号出现或用户指定方向 |
| 2 | 播客与多媒体扩展 | 3 | 2 | 延后 | 已有播客 Feed / 播放等价路径；无关联 issue/PR（2026-11-26 快照） |
| 3 | AI 视频生成与增强 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：用户提出文章转视频需求（2026-11-26 快照） |
| 4 | 国际化语种扩展留档 | 2 | 1 | 延后 | 现行五语覆盖（2026-11-26 快照）；无关联 issue/PR；触发条件：新增语种需求出现 |

1. **会员 / 付费订阅体系**
    - **背景**: Ghost 的核心差异化在会员付费闭环；墨梅已有订阅者管理、邮件推送与 Better-Auth 用户体系，差距在支付集成与内容付费墙。
    - **最小范围**: 会员等级（Free / Supporter / Premium）、文章级付费墙（公开 / 订阅者可见 / 付费可见）、Stripe 支付集成、会员管理后台、收入仪表盘。
    - **非目标**: 不建课程 / 数字产品商城、不做复杂定价 / 折扣 / 优惠券引擎、不与 Patreon 模式竞争。
    - **前置条件**: 先确认候补名单的转化信号是否支持继续投入；评估 Stripe 在目标区域（含中国大陆）的可用性并预留支付宝 / 微信支付扩展点；确认 Better-Auth 角色扩展模型足以支撑会员等级。
2. **播客与多媒体扩展 (Podcast & Multimedia)**
    - **全站沉浸式播放**: 全站悬浮播放器，支持跨页面断点续播与内容同步。
3. **AI 视频生成与增强 (AI Video Generation & Enhancement)**
    - **多模态内容产出**: 探索集成视频生成模型（如 Seedance 2.0 等），支持基于文章内容或脚本生成动态视频素材，并实现“文章转视频”工作流。
4. **国际化语种扩展留档（西语 / 葡语 / 法语 / 俄语 / 德语）**
    - **留档范围**: 记录未来可扩展语种候选（es / pt / fr / ru / de），仅用于前置评估，不代表承诺上线。
    - **当前结论**: 短期内不规划新增语种，继续优先保障现有语言链路稳定性、翻译质量与性能基线；若后续上收，需先补齐 locale 注册、路由策略、SEO 元信息、翻译资源拆分与回归预算评估。
## 待跟踪与上游反馈登记（跨主线）

> 本区收录不属于任何单一阶段、也无法直接上收的事项：上游组件库缺口、门禁口径边界与既有缺陷的长期观察。已消解或已过期的跟踪项迁入 [短期候选解决归档](./archive/backlog-resolved-candidates.md)。

### 门禁与回归

- **`networkidle` 依赖外网可达性（2026-10-15 登记，责任人：门禁 / E2E 收敛）**: 视觉一致性门禁与 E2E 均以 `waitForLoadState('networkidle')` 判定就绪，而页面存在长期 pending 连接（`/api/notifications/stream` SSE、外部 gravatar 头像），无外网环境下永不空闲（本地实测：公开页 E2E 10 处失败、`/admin/users` 门禁需改用 `stable: lenient` 才可运行）；CI（有外网）与本地（无外网）像素 / 就绪结果不可复现，与迁移方案 §8.2「跨环境差异」条款冲突。**处置结论（2026-11-18，第七十九阶段条目 1）：明确保留**——`networkidle` 只影响 E2E / 视觉层的就绪判定，CI（有外网 + 单 worker）为最终裁决；本地无外网已有 `stable: 'lenient'`、水合后交互、业务锚点等降级路径，收窄为「阻断非本地请求」需改动全部基线就绪语义且收益不足。重新评估条件：CI 出现 `networkidle` 超时类失败连续 2 次，或 `lenient` 豁免面超过 3 条。详见 [等待口径与处置结论](../design/governance/2026-11-18-test-flake-waiting-and-networkidle.md)。
- **vitest 转换缓存导致本地模块解析失败（2026-10-22 登记，责任人：测试工程；2026-11-28 复现新形态）**: 本地 Nuxt 测试环境存在 `node_modules/.vitest-cache` 热命中后 `utils/shared/post-copyright.ts` 等文件报 `Cannot find module '/@id/virtual:intlify-i18n-N'` 的问题（冷缓存可正常加载，CI 未复现），`tests/server/notification*.test.ts` 与 `post-distribution*.test.ts` 受影响。当前口径：干净全量跑前移走 `.vitest-cache`；`test:coverage` 是否需要显式 `--no-cache` 或隔离缓存目录仍待评估。**2026-11-28 新形态**：删除 `node_modules/.vitest-cache*` 后，coverage 与非 coverage 全量跑均出现 25 个套件 0-test（`Cannot find module '/@id/virtual:intlify-i18n-N'`，imported from `utils/shared/post-copyright.ts`）；`nuxt prepare`、清理 `node_modules/.vite` 与 `node_modules/.cache/vite` 均未恢复，需评估 `--no-cache` / 固定缓存目录或直接以 CI 裁决。

### 迁移收尾与视觉门禁

- **`components/admin/admin-taxonomy-page.vue` 越过 `max-lines` warn 线（2026-10-16 登记，责任人：迁移收尾 / 结构复用）**: 现为 **917 行**（迁移前 732 行，2026-11-18 复核），`pnpm lint` 实测 8/10 warning，仍通过但已消耗预算。增量来源：lucide 图标用法 12 处（其中 `#icon` 插槽 10 处）、弹窗焦点交接机制与迁移依据注释。**处置方向**：把「多语言列定义」（`columns` computed，约 70 行）与「多语言弹窗表单」抽为路由自有 composable / 子组件（本仓暂无「列定义外置」先例，须先在结构复用主线上评估口径）；抽取后须同步 `CAOMEI_UI_ROUTE_SCOPES` 的 `ownedFiles`，避免守卫扫描面漏掉新文件。
- **分类 / 标签弹窗初始焦点形态（2026-10-16 登记，责任人：迁移收尾）**: 迁移后浮层焦点曾由名称输入框变为关闭按钮，本批以「事件交接」修复（`@show` 置位 + 捕获第一次 `focusin` 后把焦点交回名称字段，实测 `document.activeElement === input#name_zh-CN`）。**遗留**：切换语言页签时焦点留在触发器上（Reka Tabs 标准行为），与迁移前「逐页签重挂载触发原生 autofocus」不同；`CaomeiInput` 仍无 `autofocus` 契约，后续是否统一由上游焦点契约决定。
- **`CAOMEI_UI_ROUTE_PREFIXES` 前缀语义的剩余缺口（2026-10-16 登记，责任人：迁移收尾）**: 管理端已以 `/admin` 树根前缀全量纳入扫描面，`primeVueSubRoutes` 例外清零；**公开页仍适用**——已登记前缀下非 `index.vue` 的子路由页面及其 `components/<prefix>/**` 子树是否渲染组件内择库型过渡组件，仍只能靠逐批清单发现，尚无响亮失败。
- **守卫「在册族零残留」扫描口径收窄（2026-10-16 登记，责任人：迁移收尾）**: 自第三批次起扫描剥离 `<script>` / `<style>` 块（`stripNonTemplateBlocks`，修复 TS 泛型实参假阳性），且该收窄**不作用于**子路由例外页面的「路由择库标记」扫描。已知边界：脚本内以字符串形式出现的旧标签名不再计入；若后续出现「把组件名写进脚本字符串」的写法，须先复核该口径再判定是否残留。

### 上游组件库反馈（caomei-ui）

- **§2.1 `Avatar` 档位与透传残差**: `xlarge` 的首字母字号仍取 caomei `lg` 的 16px（几何已由 `AppAvatar` 包装元素修正到 64px）；`comment-item` 的 `loading` / `decoding` 现落在包装 `<span>` 上，对 `span` 无原生语义，评论头像的**原生懒加载仍未生效**。需上游把 attrs 透传到内部 `<img>` 或把根改为单元素。
- **§2.6 `lazy` 只关分页、不关排序**: caomei-ui `1.4.0` 产物仍无 `manualSorting`（2026-11-22 复核），`/admin/users` 继续按「不绑定受控排序 prop」保持与迁移前一致的形态；若上游提供 `manualSorting` 或确认现状，须同步 `use-admin-list.ts` 的 `onSort` 口径与回归记录。
- **§2.7 `DataTable` 无「列最小宽」契约，且选择列宽度不可配置**: `DataTableColumn.width` 只落 `th` 且只有 `px` 宽度参与冻结偏移；PrimeVue 选择列 52px vs caomei 34px，使 `/admin/posts` 整表左移 18px。待上游提供选择列宽度钩子或列 `minWidth` 后重跑 parity 并重校准允许清单。
- **§2.8 `DataTable` 缺 `#header` / `#footer` 插槽**: caomei 插槽面为 `cell-{key}` / `header-{key}` / `empty` / `groupheader` / `expansion`，表格容器内的工具条与汇总行无落点；任务列表的刷新按钮因此移到表格之上（已登记偏差处置表）。若上游不补，后续页面须走包装元素。

## 相关文档

- [项目计划](./roadmap.md)
- [待办事项](./todo.md)
- [待办归档](./todo-archive.md)
- [短期候选解决归档](./archive/backlog-resolved-candidates.md)
- [项目规划规范](../standards/planning.md)
