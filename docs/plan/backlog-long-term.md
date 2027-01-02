# 长期主线任务

本文件是 backlog 长期主线的**当前状态单点**：每条主线只保留目标、状态、最新基线、下一次可切片方向与追溯入口。历史批次的指标与提交明细见 [长期主线执行流水](./archive/backlog-long-term-history.md)，不再回写本文件；阶段内执行明细写入对应阶段的 [待办归档](./todo-archive.md) 分片。

> 维护规则：某主线被阶段抽取时，只更新本条目的「状态 / 当前基线 / 下一次可切片方向」各一行；新增批次不再堆叠历史链。主线关闭（治理循环正式结束）时整条移除，不在本文件留「归档摘要」。

## 1. 测试覆盖率与有效性治理

- **目标**: 覆盖率分批推进至 `90%+`（每批 1–2 个百分点），以失败 / 边界断言为主，不做低价值铺量。
- **状态**: 长期主线持续（第九十九阶段 99.2 已收口：branches 81.69%，达标 ≥81.6%）。
- **当前基线（2026-12-26 99.2.2 干净全量复算）**: statements **91.17%**（37,160 / 40,757）、branches **81.69%**（22,947 / 28,089）、functions **88.83%**（8,215 / 9,247）、lines **91.31%**（35,804 / 39,210）。
- **下一次可切片方向**: 99.2 切片余量 31 分支为结构性 / 防御分支（`post-distribution.ts` 11 + `use-post-editor-voice.ts` 20）；下一批可评估 `use-post-translation-ai.runtime.ts`（未覆盖 46 / 135）与 `server/database/index.ts`（未覆盖 45 / 86），`.vue` 模板分支与迟到守卫另立批次。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #1；候选与缺口明细见 [95.3 覆盖率缺口记录](../design/governance/2026-12-09-phase95-coverage-gap.md)。

## 2. 结构复用治理：重复代码与纯函数收敛

- **目标**: 以 `pnpm duplicate-code:check` 为事实源压缩跨文件重复实现，补齐共享 helper；跨包同形不同源不合并。
- **状态**: 进行中。
- **当前基线（2026-12-10 复跑）**: **0.30%**（37 clones / 531 行，1253 sources，review gate Pass）；配置基线仍为 0.5% / 48 clones。
- **下一次可切片方向**: 距 ≤0.28% 目标约需再削 70 行；认证页骨架（145 行 / 26.6%）按用户决定暂停，重启需独立批次并接受 parity 参考态更新。判定依据见 [评估](../design/governance/2026-12-02-duplicate-code-evaluation.md)。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #2。

## 3. 存量代码注释治理与注释漂移收敛

- **目标**: 为复杂逻辑、兼容性兜底、跨层契约与关键副作用补高价值注释，清理失效 / 误导 / 逐行复述注释；以 `pnpm governance:audit:comment-drift` 为事实源。
- **状态**: 观察中（2026-12-30 F 首批完成 1 TODO + 6 复述 + 5 契约注释；不铺量 141 条）。
- **当前基线（2026-12-30 F 收口）**: `comment-drift` 136 高复杂缺注释 / 0 TODO / 0 复述 / 176 漂移；脚本已进入 weekly warning 面。
- **下一次可切片方向**: 按 weekly 趋势分批治理高复杂导出函数缺注释；176 漂移候选多为历史兼容 / 迁移说明与启发式误报，逐条人工复核后再改；详见 [F 清理记录](../design/governance/2026-12-30-f-script-path-and-comment-cleanup.md)。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #3。

## 4. Postgres 查询、CPU 与连接生命周期平衡治理

- **目标**: 在公开页、鉴权与安装体验不回退的前提下平衡 PostgreSQL 查询体量、CPU 与连接生命周期。
- **状态**: 进行中。
- **当前基线**: 2026-06-23 跨 Vercel 函数日志与 Neon 操作日志确认根因是 `100% Cache MISS + 76% Bot 流量` 触发 SSR 冷启动；Tier 2（`routeRules` ISR/SWR + Upstash Redis）已上线。
- **下一次可切片方向**: Tier 3（Bot 分级缓存 + Vercel KV）需先做设计文档与成本 / 配额测算；SQL 瘦身候选为首页 posts public list 的 `DISTINCT + IN (...)`。**需用户决策基础设施口径**。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #4；[治理文档](../design/governance/vercel-cache-bot-governance.md)。

## 5. 国际化运行时加载与文案复用治理

- **目标**: 建立「字段定义 → locale 注册 → 路由动态加载 → 运行时命中 → 回退 → 重复键审计」闭环；复用只在职责、语义与模块归属稳定一致时上收。
- **状态**: 长期主线持续（本批 97.3 已收口，重复组 40 → 32）。
- **当前基线（2026-12-13 97.3 收口）**: `i18n:audit:duplicates` **32 组 / 74 keys / 17 组跨模块**；`missing` 0；`check-sync` 五语一致；原文级重复键 0。
- **下一次可切片方向**: 剩余多为动态 key 拼接（`fields.${field}` / `keys.${field}`）与跨模块对象语义，合并前须先改运行时映射或确认目标路由加载该模块，边际收益递减。待跟踪：`@sentry/nuxt` orchestrion 注入与 `server/middleware/i18n.ts` 的 ALS 上下文缺陷（均已按 kill-switch 处置，重开条件见流水）。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #5。

## 6. 文档事实源、翻译与分层归档治理

- **目标**: 统一文档分层边界、膨胀阈值与 freshness；`docs:check:source-of-truth` / `line-count` / `archive-index` 可通过，不靠临时补 `last_sync`。
- **状态**: 观察中（第九十八阶段 98.4 已收口：规范压缩与 line-count candidate 阈值并入默认门禁）。
- **当前基线（2026-12-15 复跑）**: 治理索引 strict 未登记 0（78 文档 / 76 索引 / 2 allowlist）；`source-of-truth` 0 条 warning；规划文档维持「摘要 + 索引」模型；默认 `docs:check:line-count` 0 warning / 0 error（`testing.md` 374、`development.md` 528，原 candidate 阈值已并入）。
- **下一次可切片方向**: 评估其余规范文档继续压缩；保持默认门禁 0 warning。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #6；[归档治理](./archive/index.md)。

## 7. Windows 本地 Dev / Build 性能治理

- **目标**: 为 Windows 本地 `nuxt dev` / `nuxt build` 建立量化口径并收敛首请求阻塞与构建尾耗时。
- **状态**: 暂停（第四十三阶段确认平台级瓶颈：Linux CI 106s vs Windows >1800s）。
- **当前基线**: 见专项文档。
- **下一次可切片方向**: 仅在上游针对 Windows 有重大改进或项目迁移 WSL2 / Linux 时重评。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #7；[专项文档](../design/governance/windows-dev-build-performance-governance.md)。

## 8. 站点性能与 Core Web Vitals 持续优化

- **目标**: 持续追踪核心页面 CWV（首页 > 文章详情 > 列表页 > 后台），建立跨版本回归基线。
- **状态**: 进行中。
- **当前基线（2026-12-30 候选 D 收口）**: 当前 HEAD `de801d05` 重建后 `test:perf:budget:strict` Pass：`coreEntryJs` 254.31 / 310KB、`maxAsync` 92.83 / 100KB、`maxShared` 183.49 / 192KB（余约 8.51KB）、`keyCss` 27.78 / 32KB、`prIncrementJs` −40.12 / 20KB。CWV 基线已真实重采（桌面 / 移动各 5 路由 × 3 次，`environment.commit = de801d05`）：桌面 Perf 73–87、首页 LCP 1.66s / Perf 85；移动 Perf 86–99、首页 LCP 1.67s / Perf 97；`environment` 与前后对比见 [CWV 基线重采记录](../design/governance/2026-12-30-cwv-baseline-refresh.md)。
- **2026-12-12 keyCss 重定标**: 14KB → 24KB（实测 20,500B，余约 20%），解除 Release 的 `test:perf:budget:strict` 阻断；入口 CSS 增长来源仍按 [重定标记录](../design/governance/2026-12-12-bundle-budget-recalibration.md) 跟踪，后续收紧须重新评估。
- **2026-12-17 keyCss 重定标**: 24KB → 32KB（实测 27,973B，余约 17.1%），Nuxt 4.7 / Vite 8.4 / Rolldown 1.5 升级后组件 CSS 合并进入口样式；总 CSS gzip 133,287→127,011B、首屏 JS 308,618→262,135B，属产物归属变化而非样式增长，详见 [重定标记录](../design/governance/2026-12-17-bundle-budget-recalibration.md)。
- **下一次可切片方向**: 按新 CWV 基线持续追踪回归；关注移动 `article-detail` TBT 424ms（环境水位，非本批阻断）；评估收紧 `maxAsyncChunkJs` 与 shared 第二档预算（当前 `maxShared` 余约 8.51KB）；`keyCss` 先定位入口增长来源（caomei-ui 基础层 / 全局 token 桥接 / MDI 子集），再评估收紧；见 [CWV 基线重采记录](../design/governance/2026-12-30-cwv-baseline-refresh.md)。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #8；[CWV 门禁](../design/governance/2026-11-27-cwv-assert-gate-and-mobile-baseline.md)。

## 9. 脚本资产、量化口径与回归入口治理

- **目标**: 让脚本成为治理事实源（计数 / 分桶 / delta / 输出落点），治理孤儿脚本与入口漂移，稳定后并入固定回归。
- **状态**: 进行中。
- **当前基线（2026-12-30 F 收口）**: `governance:check:scripts` 88 脚本 / 稳定入口 88 / documented-missing 0 / 临时残留 0；check-global-skills 上游安装提示路径误报已澄清；`comment-drift` 136/0/0/176（缺注释 / TODO / 复述 / 漂移）；`governance:check:scripts`、`audit:simple-duplicates`、`audit:eslint-debt`、`audit:comment-drift`、`governance:check:index` 已进入 weekly warning / 必过面。
- **下一次可切片方向**: 按 weekly 趋势治理 comment-drift 反弹；评估 docs candidate 入口更高频化；零引用组件扫描稳定后并入 weekly；2026-12-30 F 已清零 documented-missing 与 TODO / 复述，残余 136 缺注释 / 176 漂移见 [F 清理记录](../design/governance/2026-12-30-f-script-path-and-comment-cleanup.md)。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #9；[脚本治理设计](../design/governance/script-governance.md)。

## 10. 依赖与静态规则债治理

- **目标**: Dependabot / Code Scanning 告警与 ESLint 未覆盖规则按「命中数 × 目录」分批清零，不为变绿放宽门禁；无补丁项进受控台账。
- **状态**: 进行中（长期主线；第九十九阶段 99.3 已完成 `tests/` 切片与断言扩面）。
- **当前基线（2026-12-26 复算）**: 12 个已清零规则切片 warning 0 / 显式豁免 0；`explicit-module-boundary-types` 断言面 13 目录 0 命中；`no-unsafe-*` 面外残留 3 处已登记；`no-unsafe-call` 复算 0 命中并升 `error` + `governance:check:unsafe-call`；`no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` TS（`.vue` 仅前者）适用面升 `error` + `governance:check:strict-rule-faces`；`unbound-method` 生产 TS `[1]`；`tests/**` 于 2026-12-26 复算 **0 命中 / 0 豁免**（50 命中 / 16 文件清零，纳入 `governance:check:strict-rule-faces` 的 `tests/**` 断言），同位 `.test.ts` 320 命中 / 59 文件登记为未覆盖边界（98.1 收口历史值 365 / 72）；依赖告警：`css-what` 3 条 medium 已通过 8.1.0 override 关闭（Dependabot Updates 恢复），`glob` 7 链 1 条 medium 登记受控 ignore（待上游移除 glob 7 依赖后复核）；千级项 `explicit-function-return-type` 1465 / `prefer-nullish-coalescing` 1419 维持 `[0]`；2027-01-01 Open PR 处置（[记录](../design/governance/2027-01-01-open-pr-disposition.md)）：合并 #1254 commitlint-config-cmyr 2.0.0、#1252 nodemailer 11.4.0、#1251 diff 10.0.1（`9f5a4f61` 同步 override 与锁文件）、#1248 @vercel/blob 3.0.1；保留 #1237 dependfix 2.1.0（候选 G 前置，待 owner 授权与双跑）与 draft #1221 eslint-config-cmyr 3.0.0（子包 ESLint 10 迁移前置）；High 告警仍为 domutils #319/#320（mitigated 豁免，2027-03-31 复审）。2027-01-02 推进（[记录](../design/governance/2027-01-02-pr-1237-1221-disposition.md)）：#1237 经 action 输入/权限/Node 兼容核对与 legacy/repo-v1 等价双跑后合并（`a4c9c40c`）；#1221 由 master 子包 ESLint 10 + `eslint-config-cmyr` 3.0.0 迁移覆盖（锁文件移除 ESLint 9，全仓统一 `eslint@10.17.0`）并关闭；repo-v1 发布门禁切换与旧台账退役仍待 owner 另行授权。 2026-12-29：`node-forge` override 升至 `^1.6.0`（修复 GHSA-9qhm-wq3j-j774 / GHSA-q5xr-2c22-5qfr 等，见 [升级记录](../design/governance/2026-12-29-node-forge-160-security-upgrade.md)）。
- **下一次可切片方向**: 千级项维持 `[0]`；同位 `.test.ts` 320 命中 / 59 文件为后续可选切片（需评估 kill-switch 与收益）；`issue #262` 已关闭，跟踪以本文件与项目规划文档为准。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #10；[typed 规则清零进度](../design/governance/2026-12-01-typed-rule-zeroing.md)。

## 11. UI 视觉质量与界面自检治理

- **目标**: 把界面质量收敛为可判定检查项（U1–U6）与可回归证据，驱动视觉债清偿与门禁扩容。
- **状态**: 长期主线持续（第九十九阶段 99.4 已收口：参考态刷新与 parity allowlist 清零）。
- **当前基线（2026-12-30 I-W05 收口）**: parity allowlist **8 → 0**、`reference-manifest.json` generatedAt `2026-12-28T14:47:25.806Z`（Refresh Visual Reference run `52317719933`，82 PNG 中 60 张更新）；464 条 `font-size:` / token 化 **397（85.56%）** / off-scale 65（3 档计划 21 条、实替换 20 条 + 1 条 feedback 视觉回退；9 档 25 条待人工审查、5 档 17 条例外保持原值）；视觉门禁 41 路由 / 83 项比对，`PENDING_ROUTES` 空；UI-W05 首页文章卡片 `Read More` 链接补文章标题上下文并完成 28 格 UI 验证与 Lighthouse `link-text` 1（见 [I-W05 记录](../design/governance/2026-12-30-i-w05-home-read-more-link-text.md)）；S2 暗色 tint（`--m-primary-50/100` dark 近白）与 UI-W04（全局 muted 对比度 4.49:1）、UI-W06（首页 CLS / `llms.txt`）仍开放观察。
- **下一次可切片方向**: 99.4 已于 2026-12-28 经用户授权触发 Refresh Visual Reference run 52317719933 重采参考态并清零 8 条 parity allowlist（`parity-budget.json` allowlist 0、manifest generatedAt 2026-12-28T14:47:25.806Z；本机 parity 82 passed / 1 failed 仅 `user-settings-dark` Gravatar 既有环境缺口）；9 个待人工审查字号档位与 S2 暗色 tint token 修复需设计确认（候选 C 评估见 [CDEF 评估](../design/governance/2026-12-28-phase99-cdef-evaluation.md) §2）；U1–U6 扩展评估保留。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #11；[自检清单](../design/ui-review-checklist.md)。

## 12. caomei-ui 高级组件接入（富文本 / 图表 / 二维码）

- **目标**: 把富文本、图表、二维码收敛到 caomei-ui 高级组件；未使用不替换，替换前先建视觉基线。
- **状态**: 进行中（期 1 富文本已闭环；期 2 图表 POC 待评估）；`caomei-ui` 升级（1.8.0 → 1.9.0）已按 2026-12-26 用户决策上收为第九十九阶段 99.1 并收口（含 1.9.1 补丁；升级记录见 `docs/design/governance/2026-12-26-caomei-ui-1.9.{0,1}-upgrade.md`；2027-01-02 按用户指示升至 1.9.2，见 [1.9.2 升级记录](../design/governance/2027-01-02-caomei-ui-1.9.2-upgrade.md)）。
- **当前基线**: 富文本经 `CaomeiRichTextEditor`（peer `md-editor-v3@^7.1`）用于文章编辑 / 营销推送 / 协议编辑；仓库无图表库、无二维码生成；`caomei-ui` 提供 `CaomeiChart`（peer `echarts@^6`）。
- **下一次可切片方向**: `/admin/ai` 单页图表 POC（异步面余量 5.51KB，需先评估包体）。
- **追溯**: [执行流水](./archive/backlog-long-term-history.md) #12；[接入评估](../design/governance/2026-12-02-caomei-advanced-components-evaluation.md)。

## 相关文档

- [长期规划与积压项（短期候选 / 待跟踪）](./backlog.md)
- [长期主线执行流水](./archive/backlog-long-term-history.md)
- [项目计划](./roadmap.md)
- [项目规划规范](../standards/planning.md)
