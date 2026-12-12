# 当前回归窗口

本文档用于承载最近 1 - 2 个阶段的活动回归记录，是当前唯一允许继续追加近线回归正文的正式写入位置。

既有历史正文可通过 [旧活动日志迁移快照](./archive/legacy-plan-regression-log.md) 回看；新增回归治理和管理口径以 [回归记录管理与深度归档](./index.md) 为准。

## 说明

- 该文件应只保留近线证据与最近基线比较所需的记录。
- 超出当前窗口的历史记录应整体迁移到 [archive/index.md](./archive/index.md) 下的模块或日期分片。
- 「在册族开口标签」统计口径（迁移期，已随路由择库机制退役）：剥离注释后按守卫的标签边界规则（`<Name` 后必须是空白 / `/` / `>`）计数**开口标签处数**，括号内给出不同的**组件名个数**；PrimeVue 卸载后由 `tests/modules/primevue-residual-guard.test.ts` 以全仓零残留口径替代。

<!-- regression-window:start:periodic-regression:weekly:2026-12-12 -->
## 2026-12-12 周级周期性回归（自动回填）

- 执行入口: `pnpm regression:weekly`
- 证据 artifact: `../../../artifacts/review-gate/2026-12-12-weekly-regression.md` / `../../../artifacts/review-gate/2026-12-12-weekly-regression.json`
- 结果摘要: `Pass`；blocker=0，warning=1。
- 已执行验证: test:coverage=PASS，security:audit-deps=PASS，docs:check:source-of-truth=PASS，docs:check:i18n=PASS，docs:check:line-count=PASS，docs:check:planning-docs=PASS，docs:check:archive-index=PASS，i18n:audit:missing=PASS，i18n:audit:field-copy=PASS，duplicate-code:check=PASS，governance:check:scripts=PASS，governance:check:index:strict=PASS，governance:audit:unused-components=PASS，governance:audit:eslint-debt=PASS，governance:audit:comment-drift=PASS，governance:audit:simple-duplicates=PASS，governance:check:unsafe-member-access=PASS，governance:check:unsafe-assignment=PASS，governance:check:unsafe-return=PASS，governance:check:unnecessary-condition=PASS，governance:check:explicit-module-boundary-types=PASS，governance:check:restrict-template-expressions=PASS，governance:check:token-map=PASS，probe:build-geometry=FAIL
- 回归窗口: 写入前 112 行 / 8 条；写入后 9 条，已把最旧 2026-12-02 发版前记录迁入 `archive/2026-12-02-pre-release.md`。
- Review Gate: `Pass` / `warning`；主要问题=probe:build-geometry failed。
- 未覆盖边界: 无新增未覆盖边界。

<!-- regression-window:end:periodic-regression:weekly:2026-12-12 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-10 -->
## 2026-12-10 第九十五阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error）/ `lint:css` / `typecheck` / 定向 `vitest`（TTS 14 + ASR 21 + `ai/tts` 33）/ 干净全量 `test:coverage` / `governance:check:{explicit-module-boundary-types,unsafe-return,unsafe-assignment,unsafe-member-access,index:strict}` / `governance:inventory:font-sizes` / `i18n:audit:{duplicates:gate,missing}` / `i18n:check-sync` / `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth,i18n}`
- 证据 artifact: `artifacts/review-gate/2026-12-09-phase95-item{1,2,4}/`、`artifacts/coverage-run-2026-12-09-phase95-item3d.log`、`docs/design/governance/2026-12-09-phase95-{coverage-gap,type-scale-adjudication}.md`；CI Test run `48363190432`（`b9179e81`）、`48365358108`（`b8c763ff`，重跑后）、`48374350500`（`bb49ef1a`）
- 结果摘要: **Pass（4 闭环 + 1 阻塞延后）**。`explicit-module-boundary-types` 面外 3 命中清零、断言面 11 → **13 目录**；`no-unsafe-*` 面外清零 6 处、残留 3 处登记；治理索引 strict 升为 weekly / PR 必过、5 份未登记文档清零；干净全量 **709 文件 / 6,822 例（+1 跳过）EXIT 0**，statements **90.96%**、branches **81.26%**（22,903 / 28,184，+63）、functions 88.43%；非字阶字号 **90 → 85**、token **376 / 463（81.21%）**；i18n 重复组 **48 → 40**（90 keys / 17 跨模块）；`lint` / `typecheck` / `lint:css` 全 0
- 性能/包体: 本阶段无包体 / CWV 改动；CI Visual Parity (1/2)(2/2)、Visual Regression、Visual Mobile 全 success（本地 parity 全红经抽样确认是容器字体栅格化漂移）
- 回归窗口: 本条写入前把最旧 2026-12-02 第八十九阶段窗口迁入 `archive/2026-12-02-phase89-close.md`，维持 8 条上限
- Review Gate: 95.1 R1 Reject → R2 Reject → R3 Pass；95.2 R1 Reject → R2 Reject → R3 Pass；95.3 R1 Reject → R2 Reject → 按「目标未达·延后」收口；95.4 R1 Reject → R2 Reject → 抽样与 CI 裁决后重做，最终 Pass（CI 视觉门禁）；95.5 R1 Reject → R2 Reject → R3 Reject → 最终 Pass
- 未覆盖边界: 95.3 branches 81.26% 未达 ≥81.4%（差 39，按用户 2026-12-10 指示延后，剩余高价值分支约 40+ 退回 backlog #1）；95.4 剩余 63 档非字阶与暗色 tint 需设计确认（backlog #11）；`use-asr-direct` 在 `CONNECTING` 阶段 `stop()` 令 `connect()` 悬挂（backlog #1）；本地视觉基线与容器字体栅格化不一致，parity 以 CI 为裁决；`home` parity 播种竞态仍偶发

<!-- regression-window:end:periodic-regression:phase-close:2026-12-10 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-09 -->
## 2026-12-09 第九十四阶段收口（人工回填）

- 执行入口: `pnpm test:coverage`（干净全量） / `pnpm lint` / `pnpm typecheck` / `pnpm build` / `test:perf:budget:strict` / `test:perf:cwv:gate` / `governance:check:{unsafe-return,unsafe-assignment,unsafe-member-access,explicit-module-boundary-types}` / `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}`；CI `Test` run `48085981736`（`8b246e95`）
- 证据 artifact: `artifacts/coverage-run-4.log`、`coverage/coverage-final.json`、`artifacts/review-gate/2026-12-08-phase94-*.md`、`docs/design/governance/2026-12-07-phase94-first-screen-performance.md`、`.../2026-12-08-phase94-coverage-gap.md`
- 结果摘要: **Pass**。干净全量 `test:coverage` **707 文件 / 6,777 例通过（+1 跳过）EXIT 0**；branches **81.03%**（22,816 / 28,154）、statements **90.83%**（37,139 / 40,885）、functions **88.36%**、lines **90.96%**；`pnpm lint` 0 error（既有 warning 不变）、`typecheck` / `build` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.95 / 14KB）；`test:perf:cwv:gate` Pass（桌面首页 Perf 81 / LCP 1.67s / CLS 0.014）；三条 typed 断言 0 命中（负向 1 → EXIT 1 → 还原 0）、`explicit-module-boundary-types` 11 目录 0 命中；docs 六项全绿
- 性能: 首页 CLS **0.204 → 0.014**、桌面 Perf **61 → 81** / LCP **2.41s → 1.67s**、移动 LCP **2.41s → 1.68s**；`nitro.compressPublicAssets` 预压缩 524 个 `.br` / `.gz`，`entry.css` 60,850 → 9,538 字节
- 回归窗口: 本条写入前把最旧 2026-11-29 第八十八阶段窗口迁入 `archive/2026-11-29-phase88-close.md`，维持 8 条上限
- Review Gate: 94.1.3 R1 Pass；94.2 A R1+R2 Pass / B R1 Reject → R2 Pass；94.3.1 R1 Pass / 94.3.2 R1 Reject → R2 Pass；94.4.1 R1 Pass → R2 Reject → R3 Pass；94.4.2 R1 Pass
- 未覆盖边界: `explicit-module-boundary-types` 面外 3 命中（`i18n/config` 2、`plugins` 1）；覆盖率计划内 3 个模块未补测；移动 TBT 本机抖动，以 CI 为裁决；`governance:check:index` report 模式与 5 份历史未登记文档待清理

<!-- regression-window:end:periodic-regression:phase-close:2026-12-09 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-07 -->
## 2026-12-07 第九十三阶段收口（人工回填）

- 执行入口: PR #1145 / #1146 / #1147 的 CI；本地 `pnpm lint` / `lint:css` / `typecheck` / `build` / 干净全量 `test:coverage` / `governance:inventory:font-sizes` / `governance:check:explicit-module-boundary-types` / `docs:check:{planning-docs,archive-index,links,markers,source-of-truth}` / `security:alerts` / `security:audit-deps` / `test:perf:budget:strict`
- 证据 artifact: `artifacts/review-gate/2026-12-06-phase93-*`、`artifacts/review-gate/2026-12-07-phase93-font-sizes-*`、`coverage/coverage-final.json`
- 结果摘要: **Pass**。干净全量 `test:coverage` **703 文件 / 6,706 例（+1 跳过）EXIT 0**；functions **88.31%**（8,330 / 9,432）、statements **90.71%**、branches **80.77%**、lines **90.84%**；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `typecheck` / `build` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.94 / 14KB）；字号 token 370 / 462（80.09%），`explicit-module-boundary-types` 四目录 0 命中 / 0 显式豁免（负向 1 → EXIT 1 → 还原 0）；`security:alerts` / `security:audit-deps` Pass；PR #1145 / #1146 / #1147 与 master CI run `47728407122` 全绿
- 回归窗口: 本条写入前把最旧 2026-11-27 第八十七阶段窗口迁入 `archive/2026-11-27-phase87-close.md`，维持 8 条上限
- Review Gate: 93.1 / 93.2 / 93.3 / 93.4 各自 Pass；归档文档 R1 Pass
- 未覆盖边界: `explicit-module-boundary-types` 全仓剩余约 353 命中（`.vue` / `packages/*` 未纳入）；`glob 7.2.3` medium 仅 devDependencies 受控接受；PR #1142 draft；字号剩余 90 处 off-scale；branches 80.77% 未达 81.0%；本机视觉基线字体漂移以 CI 为准；nuxt 4.7 构建内存回归未解决

<!-- regression-window:end:periodic-regression:phase-close:2026-12-07 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-05 -->
## 2026-12-05 第九十二阶段收口（人工回填）

- 执行入口: 干净全量 `pnpm test:coverage` / `pnpm lint` / `pnpm typecheck` / `pnpm build` / `test:perf:budget:strict` / `i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync`；CI `Test` run `47482954275`（Visual Regression / parity / E2E ×4 全绿）
- 证据 artifact: CI run `47482954275`；`artifacts/review-gate/2026-12-04-phase92-item1-assessment.md`、`...-item2-hydration.md`、`...-item2-slice1.md`、`...-item4-i18n.md`、`...-item4-runtime.md`；`artifacts/ui-audit/REPORT.md`
- 结果摘要: **Pass**。全量 **700 文件 / 6,695 例（+1 跳过）EXIT 0**；branches **80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%、lines 90.68%；lint 0 error、typecheck 0、build EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.39 / 310KB、`maxAsync` ≤100KB、`maxShared` ≤192KB、`keyCss` 10.91 / 14KB）；i18n gate / missing / sync 通过（重复组 48 / 跨模块 17）；92.5 的 2 blocker + 8 warning 全部关闭
- 回归窗口: 本条写入前把最旧 2026-11-27 第八十六阶段窗口迁入 `archive/2026-11-27-phase86-close.md`，维持 8 条上限
- Review Gate: 92.1 R1 Pass；92.2 各切片 Pass；92.3 测试-only 未单独门禁；92.4 R1 Pass；92.5 修复点 Pass、阶段文档 R1 Reject → R2 Pass；归档文档 R1 Reject → R2 Pass
- 未覆盖边界: `explicit-module-boundary-types` 断言面仍仅 `server/services` + `composables`（全仓 546 / 208 文件）；functions 88.3% 未达（87.97%）；i18n 仍有 48 组 allowlist（17 组跨模块）；`test:visual:parity` 本机未复跑，以 CI 为准；nuxt 4.7 构建内存回归未解决

<!-- regression-window:end:periodic-regression:phase-close:2026-12-05 -->

<!-- regression-window:start:item-close:ui-audit:2026-12-05 -->
## 2026-12-05 92.5 UI 审计修复（人工回填）

- 执行入口: `pnpm lint` / `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` / 定向 `npx vitest run`（article-card、article-content、admin index/posts、article-sponsor、post-history、pages/index）；Playwright 探针（hydration 矩阵、暗色 hero、阅读宽度、空态、表格标题）
- 证据 artifact: `artifacts/ui-audit/REPORT.md`、`fix1-*` / `fix2-*` 截图、`check-hydration-matrix.mjs` 输出
- 结果摘要: **Pass（代码与功能验证）**。2 blocker + 8 warning 全部修复：暗色 hero headline 18.41:1 / eyebrow 8.91:1、浅色强调色文本约 6.17:1、正文 636px（约 72 西文 / 36 中文字符）、热门标签 / 分类空态显示「暂无数据」、390 标题省略、折叠 / 版本选择改 button、编辑器 `100dvh`；首页 light/dark × 390/768/1440 无 hydration mismatch；`pnpm typecheck` 0；`pnpm lint` 0 error（既有 warning 不变）；`pnpm build` EXIT 0；全量 696 文件 / 6,653 例通过（+1 跳过）
- 视觉回归: 本机 `test:visual` 在未改动页面（agreements / comments / external-links / marketing 等）同样全量失败，判定为环境级字体 / 浏览器基线漂移；按项目口径以 CI 为最终裁决，未重采基线
- Review Gate: 92.5.1–92.5.4 逐条修复；阶段文档 R1 Reject → R2 Pass
- 未覆盖边界: `test:visual:parity` 未在本机复跑（同上环境漂移）；CI run `47482954275` 的 Visual Regression 已确认暗色 hero / 阅读宽度变更后的视觉基线与 parity allowlist 全绿

<!-- regression-window:end:item-close:ui-audit:2026-12-05 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-04 -->
## 2026-12-04 第九十一阶段收口（人工回填）

- 执行入口: `pnpm test:coverage`（干净全量 final6）/ `pnpm typecheck` / `test:perf:budget:strict` / `duplicate-code:check:strict` / `i18n:audit:missing` / `i18n:audit:duplicates:gate` / `i18n:check-sync` / `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}`；CI `Test` run `47144786258`
- 证据 artifact: CI runs `47144786258` / `47144779715` / `47144786293` / `47144786302`；`artifacts/review-gate/2026-12-03-phase91-coverage-final6.log`、`...-security-alerts.json`
- 结果摘要: **Pass**。全量 696 文件 / 6,648 例通过（+1 跳过）EXIT 0；branches **80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%、lines 90.48%；`pnpm typecheck` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.91 / 14KB）；`duplicate-code:check:strict` 0.31%（37 clones / 537 行）Pass；i18n gate / missing / sync 通过；docs 六项全绿；CI Test / CodeQL / Pages / Docker / TODO 全 success
- 回归窗口: 本条写入前把最旧 2026-11-26 workflow pre-check 迁入 `archive/2026-11-26-workflow-precheck.md`，维持 8 条上限
- Review Gate: 91.1 R1 Pass；91.2 R1 Reject → R2 Pass；91.3 R1 Reject → R2 Pass；91.4 R1 Reject → R2 Pass；归档文档 R1 Reject（断链 / 索引矛盾 / EOF）→ R2 Pass
- 未覆盖边界: `.vue` / `packages/*` 不在 typed 断言面；nuxt 4.7 构建内存回归按重开条件跟踪；i18n 仍有 56 组 allowlist（25 组跨模块）；`install-security` 的 `?token=`、`fed mapper` 的 `buildOutboxCollection`、agreements PUT 的少数字段回退分支未覆盖

<!-- regression-window:end:periodic-regression:phase-close:2026-12-04 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-03 -->
## 2026-12-03 第九十阶段收口（人工回填）

- 执行入口: `pnpm lint` / `pnpm typecheck` / 干净全量 `pnpm exec vitest run --coverage --maxWorkers=2` / `pnpm build` / `test:perf:budget:strict` / `governance:check:unnecessary-condition` / `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}`；CI `Test` run `47053013019`
- 证据 artifact: CI run `47053013019`（Visual Regression / parity / E2E / Coverage 全绿）、本地 lint/typecheck/coverage/build/perf 日志与会话内 Review Gate 轮次
- 结果摘要: **Pass**。lint / typecheck 0 error；全量 690 文件 / 6,605 例通过（+1 跳过）；收口同源 statements **90.29%**（36,617 / 40,553，90.3.1 出口为 90.33% / +322，期末因移除 mavon 覆盖行回落 0.04pp，仍高于 90.0 硬门槛）；`pnpm build` EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`keyCss` 10.91 / 14KB）；`governance:check:unnecessary-condition` 0 命中；新增编辑器视觉基线 11 项与 parity 参考态按 CI 刷新
- 回归窗口: 本条写入前已把最旧 2026-11-25 第八十四阶段窗口迁入 `archive/2026-11-25-phase84-close.md`，维持 8 条上限
- Review Gate: 90.1 R3 Pass / 90.3 R1 Pass / 90.4 R2 Pass / 90.5 R3 Pass；归档文档 R1 Reject → R2 Pass；阶段收口以 CI 全绿与本地门禁为裁决
- 未覆盖边界: `no-unnecessary-condition` 仅 typed 五目录；nuxt 4.7 构建内存回归未解决（90.2 阻塞）；编辑器原生 HTML / KaTeX CDN 能力偏差；图表 POC 未启动

<!-- regression-window:end:periodic-regression:phase-close:2026-12-03 -->
