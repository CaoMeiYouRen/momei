# 第九十二阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第九十二阶段：阅读性能与质量续航（2026-12-04 ~ 2026-12-05，已审计归档）

> 立项日期 **2026-12-04**；准入依据：用户 2026-12-04 在候选页选择「甲：A+B+C+D」；候选评估与评分见 [第九十二阶段候选草案](../phase-92-candidates.md)。原四条为 backlog 长期主线切片（#8 / #10 / #1 / #5）；92.5 为用户指定的 B 类插队。本阶段 5 大条目 / 14 小条目，按 92.1 → 92.4 → 92.5（B 类插队）→ 92.2 → 92.3 顺序推进，每条目独立 Review Gate。

**阶段目标**: 以文章详情页按需 hydration 改善阅读性能；把 `explicit-module-boundary-types` 在 `server/services` + `composables` 两目录首批清零；branches **80.31% → ≥80.6%**；i18n 重复组 **56 → ≤48**，或跨模块 **25 → ≤19**（优先动态 key 映射重构）；并关闭 2026-12-04 UI 审计的 2 blocker + 8 warning。

**容量基线**: 5 大条目 / 14 小条目 / 约 27-35 commits；单条目 4-8 commits（92.5 插队 8-10 commits），按「阅读性能 → i18n → UI 审计修复 → 规则债 → 覆盖率」顺序执行。

**不做范围**: 不做编辑器能力补齐与图表 POC；不清零全仓 546 个 `explicit-module-boundary-types` 命中；不继续 duplicate ≤0.28%；不做字号归一与全站暗色 tint 重构（92.5 仅局部修复审计 blocker/warning）；不放宽包体 / 视觉 / 覆盖率 / lint 阈值；不启动会员 / 播客 / 视频 / 语种扩展。

**确认档与止损（规划规范 §3.3）**: 92.1 落在 `1.0 < Score <= 1.5` 受控纳入档（Score 1.14），经用户 2026-12-04 明确纳入并保留 kill-switch；理由是 A 为 backlog #8 已明确的下一切片，能带来真实阅读体验收益，且以设计先行 + kill-switch 控制风险。92.2（1.75）、92.3（2.33）、92.4（1.67）按常规准入。92.1 kill-switch：文章详情 LCP 相对基线回归 >10%、CLS 超出 `test:perf:cwv:gate` 相对回归阈值或包体越线任一出现，即回退延迟 hydration 并退回评估；92.2 kill-switch：单切片出现无法判定的签名误判或运行期回归即停止该切片；92.3 kill-switch：无法在不写低价值测试的前提下达标，保留 80.31% 并把剩余量退回 backlog #1；92.4 kill-switch：动态 key 改造导致状态标签行为回归，保留原映射并只补 allowlist 理由。92.5 为 B 类插队（用户 2026-12-04 指定 blocker/warning 必修），kill-switch：暗色 token 调整导致 parity 系统性差异且无法归因时，回退该批样式并保留审计项。

**回滚边界**: 92.1 按组件独立回退延迟 hydration；92.2 回退对应切片，断言脚本可独立移除；92.3 仅回退测试；92.4 回退 locale key / 静态映射与 allowlist 条目；92.5 回退该批样式并保留审计项。

| 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- |
| **92.1 文章详情页按需 hydration** | 设计评估 + 至少 2 个非关键组件延迟 hydration；包体 / LCP 不回归 | 2 小条目 / 5-7 commits |
| **92.2 静态规则债第十批 `explicit-module-boundary-types` 首批** | `server/services` + `composables` 约 223 命中清零，新增限定目录断言 | 3 小条目 / 6-8 commits |
| **92.3 测试有效性：branches 80.31% → ≥80.6%** | 4-6 个模块失败 / 边界补测，覆盖率门槛不回落 | 2 小条目 / 4-5 commits |
| **92.4 国际化重复组第二轮** | 56 组 / 131 keys / 25 组跨模块；动态 key 映射优先，目标 ≥8 组或 ≥6 组跨模块下降 | 2 小条目 / 4-5 commits |
| **92.5 UI 审计修复（B 类插队）** | 2 blocker + 8 warning 全部关闭；暗色 hero / 强调色对比度、阅读宽度、空态、焦点、键盘语义、hydration | 5 小条目 / 8-10 commits |

### 92.1 文章详情页按需 hydration

- **目标**: 在不影响正文 SSR、SEO 与首屏元信息的前提下，为文章详情页的非关键组件引入延迟 hydration，降低首屏执行成本。
- **优先级**: P1。
- **范围**: 先落 hydration / chunk 归因评估；再对 `TableOfContents` / `PostTocDrawer` / `CommentList` / `ReaderControls` / 相关推荐等至少 2 个非首屏组件使用 `Lazy` + `hydrate-on-visible` 或等价方案；保持 `ArticleContent` 与结构化数据 SSR。
- **验收**: 评估文档落盘；至少 2 个组件延迟 hydration；`coreEntryJs` 不高于 2026-12-04 基线 287.17KB（允许 ≤1% 构建噪声且不越 310KB 预算）、`maxAsync` ≤100KB、`maxShared` ≤192KB；文章详情 LCP 回归 ≤10%，CLS 在 `test:perf:cwv:gate` 相对回归阈值内；`test:perf:budget:strict` / `test:perf:cwv:gate` / E2E / 视觉回归通过。
- **不做**: 不延迟正文与首屏元信息；不改 SEO / 结构化数据；不为通过预算删功能或放宽阈值。
- **依赖**: 当前 `.output` 包体基线；CWV 门禁与视觉基线。
- **交付物**: hydration 评估文档、组件改动、包体 / CWV / E2E 证据。
- **风险**: 延迟 hydration 可能引入交互延迟、CLS 或水合不匹配；本机 CWV 受外链可达性影响，以 CI 为最终裁决。
- **执行结果（2026-12-04，`94690ead` / `59e916fc`）**: 评估文档 `docs/design/governance/2026-12-04-article-detail-hydration-assessment.md` 落盘，基线 `coreEntryJs` 287.17KB / `maxAsync` 94.49KB / `maxShared` 183.79KB / `keyCss` 10.91KB，article-detail LCP 7104ms / CLS 0；`CommentList` / `ArticleShare` / `ArticleSponsor` 改 `Lazy` + `hydrate-on-visible`，路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（+0.08%）；CWV gate / 包体预算 / 定向 E2E 通过，视觉回归以 CI 为最终裁决。

### 92.2 静态规则债第十批 `explicit-module-boundary-types` 首批

- **目标**: 在 `server/services` 与 `composables` 两目录把 `explicit-module-boundary-types` 的约 223 命中清零，并用限定目录断言锁住。
- **优先级**: P1。
- **范围**: 按 `server/services` 115、`composables` 108 分 3 个切片；优先补导出函数 / 公共方法的显式返回与参数类型；新增 `governance:check:explicit-module-boundary-types`（只扫两目录）并接入 weekly；回写 #262。
- **验收**: 两目录单规则复算 0 命中 / 0 显式豁免；断言脚本负向 1 → exit 1、正向 0；`lint` / `typecheck` / 全量测试通过；无 `any` / `ts-ignore` 逃逸。
- **不做**: 不清零全仓 546 命中；不把 `.vue` / `packages/*` 纳入断言面；不改全局 `strict`。
- **依赖**: 开工重跑 `governance:inventory:eslint-rules` 复算；规则在主配置维持 `[0]`。
- **交付物**: 分切片提交、断言脚本与单测、#262 回写。
- **风险**: 导出签名面大、评审面积广；纯类型注解为主，运行期风险低。
- **执行结果（2026-12-05，`28690e1a` / `45074798`）**: `server/services`（不含 `ai/`）与 `server/services/ai` 先行清零，`composables` 108 → 0（59 文件）；大型返回对象用模块级命名 `ReturnType` + 非导出工厂，泛型 composable 用显式泛型接口；两目录单规则复算 0 命中 / 0 显式豁免，`typecheck` / eslint 0 error 通过；新增 `scripts/governance/check-explicit-module-boundary-types.mjs`（只扫两目录，命中与显式 disable 均失败）、7 例单测并接入 `regression:weekly` 必过步；issue #262 已评论回写。

### 92.3 测试有效性：branches 80.31% → ≥80.6%

- **目标**: 在 91.3 的 80.31% 基础上再推进一档分支覆盖，保持失败 / 边界优先的测试有效性口径。
- **优先级**: P2。
- **范围**: 以干净全量 coverage 复算 80.31%（22,453 / 27,956）；按未覆盖分支数选 4-6 个模块补测；目标 branches ≥80.6%（约 +80 分支）或 functions ≥88.3%（二选一，开工时按实测确认）；statements 不低于 90.34%。
- **验收**: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；新增测试文件与前后对比落盘；无 `.skip` / `c8 ignore` 滥用。
- **不做**: 不为凑数覆盖纯视觉噪声；不补恒真断言；不放宽覆盖率阈值。
- **依赖**: 92.2 收口后重跑 coverage，避免规则改动影响基线。
- **交付物**: 模块清单、测试提交、coverage 产物。
- **风险**: 分支覆盖边际成本上升；需以失败 / 边界用例为主。
- **执行结果（2026-12-05，`f0f6e4c6` / `a75d35dd` / `7fcb58d3`）**: 基线复算 5,503 未覆盖分支并选 6 个模块；首批 tts-metadata 54 → 25、security policy 47 → 42、usage-alerts 42 → 39（+37 / +80）；追加 canvas-nest（37/37）、detail-metric（5/5）、admin-list-shell（4/4）、theme-color-field（6/6）；干净全量 **700 文件 / 6,695 例（+1 跳过）EXIT 0**，branches **80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%、lines 90.68%；branches 目标达成，functions 未达 88.3% 但按二选一不阻塞。

### 92.4 国际化重复组第二轮

- **目标**: 把剩余 56 组 / 131 keys（25 组跨模块）再收敛一批，优先处理动态 key 拼接。
- **优先级**: P2。
- **范围**: 优先把 `statuses.${status}` / `status_${status}` 等有限状态枚举改为显式静态映射，再合并语义完全一致字段；语义不同但保留的补 allowlist 理由；同步五语。
- **验收**: 重复组数下降 ≥8 或跨模块组下降 ≥6；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过；抽检公开页与后台状态页无 raw key。
- **不做**: 不为降数字强行合并语义不同字段；不扩 allowlist 掩盖新增重复；不改 locale 注册与路由策略。
- **依赖**: 91.4 收口后的 56 组基线；`duplicate-group-allowlist.json`。
- **交付物**: 静态映射改造、locale 资源、allowlist、runtime 审计记录。
- **风险**: 动态 key 改造会触及状态枚举与组件渲染；需保留现有状态标签行为。
- **执行结果（2026-12-04，`91016b4a` / `186b2531`）**: 重复组 56 → **48**、跨模块 25 → **17**；8 处动态拼接改为静态映射，新增 `common.status.completed` / `failed` / `active`；allowlist 删除 8 条并同步 summary；五语与 `i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过，`.output` 预览下抽检 15 条公开 / 后台路由无旧 key 与 raw key。

### 92.5 UI 审计修复（B 类插队）

- **目标**: 关闭 2026-12-04 全站 UI 审计的 2 个 blocker 与 8 个 warning，恢复暗色可读性与 WCAG 对比度达标。
- **优先级**: P1（B 类插队，优先于 92.2 切片 3 与 92.3）。
- **范围**: 管理端暗色 hero / 范围卡、强调色文本、正文行宽与 `text-wrap`、热门标签 / 分类空态、管理端表格标题截断、capture 焦点环、`div @click` 键盘语义、编辑器 `100dvh`、首页 hydration mismatch。
- **验收**: 2 blocker + 8 warning 全部关闭；明暗双态与 390/768/1440 证据回填；`test:visual` / `test:visual:parity` / 定向 E2E 通过；不新增硬编码浅色渐变与低于 4.5:1 的正文文本；回归摘要写入 `docs/reports/regression/current.md`。
- **不做**: 不重做设计体系、不扩展 U1–U6、不做字号归一与全站暗色 tint 重构、不处理 suggest 项。
- **依赖**: 2026-12-04 UI 审计报告；现有视觉基线。
- **交付物**: 修复提交、回归记录、审计报告回填。
- **风险**: 暗色 token 调整可能改变 parity 参考态；按 allowlist 归因，必要时以 CI 重采基线；若系统性问题无法归因则回退该批样式并保留审计项。
- **执行结果（2026-12-05，`4d4988f5` / `7387725d` / `a8b86828` / `026be6b3` / `8b55e95b`）**: 暗色 hero / 范围卡改主题派生渐变，eyebrow 改 `--caomei-color-warning-text`，新增 `--m-accent-text` 使文字型强调色 3.67:1 → 6.17:1；正文 / 摘要 65ch（实测 636px）、标题 / 正文 `text-wrap`、热门标签 / 分类空态复用 `AppEmptyState`、390 标题省略；capture / quick-capture 恢复 `:focus-visible`，article-sponsor / post-history 改 `<button>` 并补 aria，编辑器补 `100dvh`；`isHydrated` 首帧对齐 SSR，首页 light/dark × 390/768/1440 无 hydration mismatch；回归摘要写入 `docs/reports/regression/current.md`，CI `Test` run `47482954275` 的 Visual Regression / parity / E2E 全绿。

> **阶段风险与观察项**: ① 回归窗口已达 8/8 上限，阶段收口写入新记录前必须先把最旧 2026-11-27 第八十六阶段窗口迁入 `docs/reports/regression/archive/`；② 92.1 必须先落 hydration 评估文档，未评估前不得直接改文章页；③ 92.2 只承诺两目录首批，不承诺全仓 546 命中；④ 92.3 的 80.6% 目标按开工实测复算，未达按 kill-switch 保留 80.31%；⑤ 92.4 的动态 key 改造需先证明状态集合有限，避免把运行时查找改成更大的静态表；⑥ 92.5 为 2026-12-04 UI 审计的 B 类插队（用户明确要求 blocker/warning 必修），暗色 token 调整会触及 parity 参考态，差异按 allowlist 归因并以 CI 裁决。

### 第九十二阶段归档结论

**审计结论**: 5 大条目 / 14 小条目全部闭环（2026-12-04 立项，2026-12-05 归档）。92.1 `94690ead` / `59e916fc` 先落 hydration 评估并按 `Lazy` + `hydrate-on-visible` 延迟 `CommentList` / `ArticleShare` / `ArticleSponsor`，路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（+0.08%），CWV gate / 包体预算 / 定向 E2E 通过。92.2 `28690e1a` / `45074798` 把 `server/services` + `composables` 约 223 命中清零（composables 108 → 0，59 文件），新增限定目录 weekly 断言与 7 例单测并回写 #262。92.3 `f0f6e4c6` / `a75d35dd` / `7fcb58d3` 补测 7 个模块，branches **80.31% → 80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%，干净全量 700 文件 / 6,695 例（+1 跳过）EXIT 0。92.4 `91016b4a` / `186b2531` 收敛 8 组状态文案与 8 处动态拼接，重复组 56 → **48**、跨模块 25 → **17**。92.5 `4d4988f5` / `7387725d` / `a8b86828` / `026be6b3` / `8b55e95b` 关闭 2 blocker + 8 warning，暗色 hero 18.41:1 / eyebrow 8.91:1、强调色文本 6.17:1、正文 636px，首页无 hydration mismatch。

**收口验证**: CI `Test` run `47482954275` 全绿（Build deps / Unit / Coverage / Test / API Client / Build Nuxt / CLI / MCP / Build & Lighthouse / E2E ×4 / Visual Regression / E2E Report 全部 success）；最新提交 `d8080342` 另有 Run TODO to Issue / Deploy VitePress / Publish Docker Image 与 CodeQL success。本地干净全量 **700 文件 / 6,695 例（+1 跳过）EXIT 0**；`pnpm lint` 0 error（既有 warning 不变）、`pnpm typecheck` 0、`pnpm build` EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.39 / 310KB、`maxAsync` ≤100KB、`maxShared` ≤192KB、`keyCss` 10.91 / 14KB）；`i18n:audit:duplicates:gate`（48 组）/ `i18n:audit:missing` / `i18n:check-sync` 通过；`test:visual` / `test:visual:parity` 本机为环境级字体 / 浏览器漂移，以 CI 视觉回归为最终裁决并已全绿。

**Review Gate**: 92.1 R1 Pass；92.4 R1 Pass；92.5 各修复点 Pass、阶段文档 R1 Reject → R2 Pass；92.2 R1 Pass；92.3 R1 Pass；归档文档 R1 Reject → R2 Pass。

**未覆盖边界**: ① 92.2 断言面仍仅 `server/services` + `composables`，全仓 `explicit-module-boundary-types` 仍有 546 / 208 文件，`.vue` 与 `packages/*` 未纳入；② 92.3 functions **88.3%** 未达（87.97%），按「二选一」不阻塞，后续分支 / 函数覆盖继续回 backlog #1；③ i18n 仍有 48 组 allowlist（17 组跨模块）；④ `test:visual:parity` 本机未复跑，以 CI 为准；⑤ 92.5 的 3 条 suggest（`transition: all`、111 处未 token 化字号、邮件预览底色）留 backlog #11；⑥ nuxt 4.7 构建内存回归（峰值 14.3GB）仍未解决，按重开条件跟踪。
