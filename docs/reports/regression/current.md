# 当前回归窗口

本文档用于承载最近 1 - 2 个阶段的活动回归记录，是当前唯一允许继续追加近线回归正文的正式写入位置。

既有历史正文可通过 [旧活动日志迁移快照](./archive/legacy-plan-regression-log.md) 回看；新增回归治理和管理口径以 [回归记录管理与深度归档](./index.md) 为准。

## 说明

- 该文件应只保留近线证据与最近基线比较所需的记录。
- 超出当前窗口的历史记录应整体迁移到 [archive/index.md](./archive/index.md) 下的模块或日期分片。
- 「在册族开口标签」统计口径（迁移期，已随路由择库机制退役）：剥离注释后按守卫的标签边界规则（`<Name` 后必须是空白 / `/` / `>`）计数**开口标签处数**，括号内给出不同的**组件名个数**；PrimeVue 卸载后由 `tests/modules/primevue-residual-guard.test.ts` 以全仓零残留口径替代。

<!-- regression-window:start:periodic-regression:phase-close:2026-12-30 -->
## 2026-12-30 第一百阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error，既有 warning 不变）/ `pnpm lint:css` / `pnpm typecheck` / 干净全量 `pnpm test`（716 文件 +1 跳过 / 6,960 例 +1 跳过）/ `pnpm build`（Nitro 86.95 MB）/ `test:perf:budget:strict` / `governance:check:{scripts,index:strict}` / `governance:audit:comment-drift` / `governance:inventory:font-sizes` / `docs:check:{line-count,planning-docs,archive-index,links,markers,source-of-truth,i18n}` / `lint-md` / UI 28 格真实浏览器 + Lighthouse `link-text` / CWV 基线重采（桌面 / 移动各 5 路由 × 3 次，commit `de801d05`）
- 证据 artifact: `artifacts/review-gate/2026-12-30-{f1-script-path,f2a-comment-cleanup,f2b-docs-comment-sync,i-w05-read-more,d-cwv-refresh}-review.md`、`artifacts/review-gate/2026-12-30-cwv-refresh/`、`artifacts/ui-audit/2026-12-30-i-w05/`、`docs/design/governance/2026-12-30-{f-script-path-and-comment-cleanup,i-w05-home-read-more-link-text,cwv-baseline-refresh,next-phase-planning-evaluation}.md`
- 结果摘要: **Pass**（3/3 大条目闭环：100.1 D + 100.2 F + 100.3 I-W05）。CWV 桌面 / 移动基线真实重采（commit `de801d05`、Node v26.15.0、`DEMO_MODE=true`/`TEST_MODE=false`；桌面首页 Perf 85 / LCP 1.66s / CLS 0.014，移动 97 / 1.67s / 0.014）；F documented-missing 1（6 文件）→ 0、comment-drift 141/1/6/176 → 136/0/0/176；I-W05 28 格 UI 验证通过、Lighthouse `link-text` 1；bundle 预算 strict Pass（`coreEntryJs` 254.31 / 310KB、`maxAsync` 92.83 / 100KB、`maxShared` 183.49 / 192KB、`keyCss` 27.78 / 32KB、`prIncrement` −40.12 / 20KB）；Review Gate 与质量门全通过
- 回归窗口: 写入前 8 条，迁出最旧 2026-12-09 第九十四阶段窗口至 `archive/2026-12-09-phase94-close.md` 后 7 条，写入后 8 条（≤8 上限）
- Review Gate: F1 R1 Pass；F2a R1 Pass；F2b R1 Pass；I-W05 R1 Pass；D R1 Reject → R2 Pass；归档文档 R1 Pass
- 未覆盖边界: 候选 C（暗色 tint / 9 档字号）、G（repo-v1 发布切换）、H（Dependabot major）、E（文档前门 P2）未启动；UI-W04（全局 muted 对比度 4.49:1）与 UI-W06（首页 CLS / `llms.txt`）未启动；F 残余 136 高复杂缺注释 / 176 漂移；移动 `article-detail` TBT 424ms 与 320 既有 12px 横向溢出为观察项；CWV 为本地生产构建 + `DEMO_MODE` 采集，非线上 CWV

<!-- regression-window:end:periodic-regression:phase-close:2026-12-30 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-29 -->
## 2026-12-29 第九十九阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error）/ `pnpm typecheck` / `pnpm lint:css` / 干净全量 `pnpm test:coverage` / `pnpm build` / `test:perf:budget:strict` / 定向 `vitest`（99.2 覆盖率切片 94 例、99.3 16 文件 94 例、WebKit E2E 1 passed）/ `test:visual`（55 passed / 2 skipped）/ `test:visual:alignment`（8/2）/ `test:visual:mobile`（28 passed）/ `test:visual:parity`（82 passed / 1 failed，唯一 `user-settings-dark` 本机 Gravatar 环境缺口）/ `governance:check:{strict-rule-faces,index:strict}` / `docs:check:{line-count,planning-docs,archive-index,links,markers,source-of-truth,i18n}` / `lint-md`；CI HEAD `01d68266`：Test `52419920310`、CodeQL `52419919706`、Deploy VitePress Pages `52419920392`、Publish Docker Image `52419920455` 全 success
- 证据 artifact: `artifacts/review-gate/2026-12-2{6,8}-phase99-*`、`artifacts/review-gate/2026-12-29-node-forge-160-security-review.md`、`artifacts/coverage-run-2026-12-26-phase99-9922.log`、`docs/design/governance/2026-12-26-phase99-coverage-gap.md`、`docs/design/governance/2026-12-26-caomei-ui-1.9.{0,1}-upgrade.md`、`docs/design/governance/2026-12-28-phase99-cdef-evaluation.md`、`tests/visual/parity/reference-manifest.json`
- 结果摘要: **Pass**（4/4 大条目 / 7 小条目闭环）。99.1 caomei-ui 1.9.0 → 1.9.1 升级、多选宽度绕过收敛与可访问名称补齐；99.2 同源复算 + 补测 41 例，branches 81.41% → **81.69%**（22,947 / 28,089，目标 ≥81.6%）、statements 91.04% → **91.17%**、functions 88.83%、lines 91.31%，干净全量 716 文件（+1 跳过）/ 6,958 例（+1 跳过）EXIT 0；99.3 `tests/**` `unbound-method` 50 命中 / 16 文件 → 0 并扩 `strict-rule-faces` 断言面（负向 1 → EXIT 1、还原 0）；99.4 经用户授权触发 Refresh Visual Reference run `52317719933`（head `2b27126d`，82 PNG 中 60 张更新、manifest `2026-12-28T14:47:25.806Z`），8 条 parity allowlist 清零
- 回归窗口: 写入前 8 条，迁出最旧 2026-12-07 第九十三阶段窗口至 `archive/2026-12-07-phase93-close.md` 后 7 条，写入后 8 条（≤8 上限）
- Review Gate: 99.1.1 R1 Pass；1.9.1 补丁 R1 Pass + 供应链安全专项 Pass；99.2.1 / 99.2.2 R1 Pass；99.3.1 deep R1 Pass；99.3.2 R1 Reject → R2 Pass；99.4 快照 / 文档 R1 Pass；C/D/E/F 评估 R1 Reject → R2 Pass；WebKit E2E 修复与 node-forge 1.6.0 R1 Pass；归档文档 R1 Pass
- 未覆盖边界: parity 唯一失败 `user-settings-dark` 为本机 Gravatar 不可达环境缺口（以 CI 为裁决）；覆盖率切片余量 31 分支为结构性 / 防御分支，`.vue` 模板分支未纳入；`unbound-method` 同位 `.test.ts` 320 命中 / 59 文件继续登记，千级项维持 `[0]`；候选 C 需设计确认、D / F 建议下一阶段优先、E 保留短期候选 #5；1.9.x 升级记录计数口径与快照基线偏差留待后续治理批次；3 条 Dependabot major draft PR 待专项评估

<!-- regression-window:end:periodic-regression:phase-close:2026-12-29 -->

<!-- regression-window:start:item-close:phase99-coverage:2026-12-26 -->
## 2026-12-26 99.2 覆盖率收口（人工回填）

- 执行入口: 同源 `pnpm test:coverage`（99.2.1 基线 / 99.2.2 干净全量）/ `pnpm lint` / `pnpm typecheck` / 定向 `vitest`（`server/services/post-distribution.failures.test.ts` + `server/services/post-distribution.test.ts` 57 例；`composables/use-post-editor-voice.test.ts` 37 例）
- 证据 artifact: `artifacts/coverage-run-2026-12-26-phase99.log`、`artifacts/coverage-run-2026-12-26-phase99-9922.log`、`artifacts/review-gate/2026-12-26-phase99-coverage-gap.{md,json}`、`artifacts/review-gate/2026-12-26-phase99-9922-coverage.md`、`artifacts/review-gate/2026-12-26-phase99-9921-review.md`、`artifacts/review-gate/2026-12-26-phase99-9922-review.md`
- 结果摘要: **Pass**。99.2.1 同源复算 + 切片锁定；99.2.2 补测 41 例；干净全量 **716 文件（+1 跳过）/ 6,958 例（+1 跳过）EXIT 0**；branches **81.41% → 81.69%**（22,869 → 22,947 / 28,089，目标 ≥81.6%）、statements **91.04% → 91.17%**（37,109 → 37,160）、functions 88.83%、lines 91.31%；切片 `server/services/post-distribution.ts` 262 → **296 / 307**（+34）、`composables/use-post-editor-voice.ts` 131 → **175 / 195**（+44）
- 回归窗口: 本条写入前把最旧 2026-12-05 第九十二阶段窗口迁入 `archive/2026-12-05-phase92-close.md`，维持 8 条上限
- Review Gate: 99.2.1 R1 Pass；99.2.2 R1 Pass
- 未覆盖边界: 切片余量 31（`post-distribution.ts` 11 / `use-post-editor-voice.ts` 20）为结构性/防御分支；本项仅测试与文档改动，未改业务行为、未重跑 UI / 构建；阶段未收口

<!-- regression-window:end:item-close:phase99-coverage:2026-12-26 -->

<!-- regression-window:start:periodic-regression:weekly:2026-12-26 -->
## 2026-12-26 周级周期性回归（自动回填）

- 执行入口: `pnpm regression:weekly`
- 证据 artifact: `../../../artifacts/review-gate/2026-12-26-weekly-regression.md` / `../../../artifacts/review-gate/2026-12-26-weekly-regression.json`
- 结果摘要: `Pass`；blocker=0，warning=1。
- 已执行验证: test:coverage=PASS，security:audit-deps=PASS，docs:check:source-of-truth=PASS，docs:check:i18n=PASS，docs:check:line-count=PASS，docs:check:planning-docs=PASS，docs:check:archive-index=PASS，i18n:audit:missing=PASS，i18n:audit:field-copy=PASS，duplicate-code:check=PASS，governance:check:scripts=PASS，governance:check:index:strict=PASS，governance:audit:unused-components=PASS，governance:audit:eslint-debt=PASS，governance:audit:comment-drift=PASS，governance:audit:simple-duplicates=PASS，governance:check:unsafe-member-access=PASS，governance:check:unsafe-assignment=PASS，governance:check:unsafe-return=PASS，governance:check:unsafe-call=PASS，governance:check:unnecessary-condition=PASS，governance:check:explicit-module-boundary-types=PASS，governance:check:restrict-template-expressions=PASS，governance:check:strict-rule-faces=PASS，governance:check:token-map=PASS，probe:build-geometry=FAIL
- 回归窗口: 112 行 / 8 条，归档判定=窗口健康。
- Review Gate: `Pass` / `warning`；主要问题=probe:build-geometry failed。
- 未覆盖边界: `probe:build-geometry` 因本机测试管理员登录 HTTP 429 未验证登录态构建几何（非必过步）。

<!-- regression-window:end:periodic-regression:weekly:2026-12-26 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-15 -->
## 2026-12-15 第九十八阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error）/ `lint:css` / `typecheck` / 定向 `vitest`（19 + 24 + 142 + 24 + 46 例）/ `pnpm build` / `pnpm docs:build` / `governance:inventory:font-sizes` / `governance:check:{unsafe-call,unnecessary-condition,strict-rule-faces,index:strict,scripts}` / `docs:check:{line-count,planning-docs,archive-index,links,markers,source-of-truth,i18n}` / `i18n:check-sync`；CI Test run `49561803586`（`f867a8c4`）
- 证据 artifact: `artifacts/review-gate/2026-12-15-phase98-*`、`artifacts/review-gate/2026-12-15-phase98-98.{2.1-tint-probe,2.2-font-probe}.json`、`artifacts/governance/font-sizes-inventory-latest.md`、`docs/design/governance/2026-12-15-phase98-{candidates,type-scale-adjudication}.md`
- 结果摘要: **Pass**（4/4 大条目 / 8 小条目闭环）。98.3 caomei-ui 1.7.0 消费对齐（Avatar xlarge+attrs、manualSorting、列 minWidth、selectionColumnWidth=52px、表级 #header 回迁，视觉基线/allowlist 同步）；98.1 规则债第十五批（`no-unsafe-call` 0 命中升 error + 断言；`no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 适用面 0 命中升 error + strict-rule-faces 断言；`unbound-method` 365/72 登记 boundary；`no-unnecessary-condition` 维持脚本+五目录断言）；98.2 UI 非字阶（63 条逐档判定；计划替换 21 条、实替换 20 条（`feedback.vue:143` parity 超预算回退）后 off-scale 85 → 65、token 397 / 85.56%；S2 暗色 tint 探针发现 `primary-50/100` 暗色近白登记人工审查）；98.4 文档压缩（testing 413→374 / development 615→528）与 line-count candidate 并入默认门禁
- 回归窗口: 写入前 7 条（99 行），写入后 8 条（≤8 上限），未触发归档
- Review Gate: 98.3.1 / 98.3.2 / 98.1.1 / 98.1.2 / 98.4.1 / 98.4.2 / 98.2.1 / 98.2.2 / CI 修复均 R1 Pass；归档文档 R1 Pass
- 未覆盖边界: `unbound-method` 测试面 365 命中 / 72 文件（kill-switch 保留生产 `[1]`）；`no-unnecessary-condition` 面外 6 命中与 `.vue` / `packages/*`；字号 9 档 25 条待人工审查 + 5 档 17 条例外；S2 暗色 tint（`--m-primary-50/100` dark 近白，说明卡渐变）待人工审查；本机 visual/parity 环境字体漂移以 CI 为裁决；Dependabot Updates run `49557994321` failure 非本批代码

<!-- regression-window:end:periodic-regression:phase-close:2026-12-15 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-13 -->
## 2026-12-13 第九十七阶段收口（人工回填）

- 执行入口: `pnpm lint` / `pnpm typecheck` / 定向 `vitest`（TTS / ASR 守卫 59 例 + i18n 组件 46 例）/ 干净全量 `pnpm test:coverage` / `i18n:audit:{duplicates:gate,missing}` / `i18n:check-sync` / `docs:check:{line-count,planning-docs,archive-index,links,markers,i18n,source-of-truth}` / `governance:check:index:strict`
- 证据 artifact: `artifacts/coverage-run-2026-12-13-phase97.log`、`coverage/coverage-final.json`、`artifacts/review-gate/2026-12-13-phase97-item{1,2,3}-*.md`、[95.3 缺口记录](../../design/governance/2026-12-09-phase95-coverage-gap.md) §6
- 结果摘要: **Pass**（3/3 大条目闭环）。干净全量 **713 文件 / 6,874 例（+1 跳过）EXIT 0**；branches **81.43%**（22,969 / 28,208，目标 ≥81.4% 达成）、statements **91.00%**（37,290 / 40,980）、functions 88.43%；`ai/tts` 222 → 239/246、ASR 179 → 195/199；`use-asr-direct` `CONNECTING` 阶段 `stop()` 悬挂修复；i18n 重复组 **40 → 32**（74 keys / 17 跨模块）；`lint` 0 error / `typecheck` 0；docs 机检与治理索引全绿
- 回归窗口: 本条写入前把最旧 2026-12-03 第九十阶段与 2026-12-04 第九十一阶段窗口迁入 `archive/2026-12-03-phase90-close.md` / `archive/2026-12-04-phase91-close.md`，活动窗口维持 7 条（≤8 上限）
- Review Gate: 97.1 R1 Reject → R2 Pass；97.2 R1 Pass；97.3 R1 Reject → R2 Pass；归档文档 R1 Pass
- 未覆盖边界: `use-post-editor-voice` 卸载竞态仍可能回退代理 WS；`.vue` 模板分支与 `post-distribution.ts` 未纳入；`/admin/notifications` 未做浏览器级核验；TTS 直连余 24 条结构性 / 迟到守卫分支

<!-- regression-window:end:periodic-regression:phase-close:2026-12-13 -->

<!-- regression-window:start:periodic-regression:weekly:2026-12-12 -->
## 2026-12-12 周级周期性回归（自动回填）

- 执行入口: `pnpm regression:weekly`
- 证据 artifact: `../../../artifacts/review-gate/2026-12-12-weekly-regression.md` / `../../../artifacts/review-gate/2026-12-12-weekly-regression.json`
- 结果摘要: `Pass`；blocker=0，warning=1。
- 已执行验证: test:coverage=PASS，security:audit-deps=PASS，docs:check:source-of-truth=PASS，docs:check:i18n=PASS，docs:check:line-count=PASS，docs:check:planning-docs=PASS，docs:check:archive-index=PASS，i18n:audit:missing=PASS，i18n:audit:field-copy=PASS，duplicate-code:check=PASS，governance:check:scripts=PASS，governance:check:index:strict=PASS，governance:audit:unused-components=PASS，governance:audit:eslint-debt=PASS，governance:audit:comment-drift=PASS，governance:audit:simple-duplicates=PASS，governance:check:unsafe-member-access=PASS，governance:check:unsafe-assignment=PASS，governance:check:unsafe-return=PASS，governance:check:unnecessary-condition=PASS，governance:check:explicit-module-boundary-types=PASS，governance:check:restrict-template-expressions=PASS，governance:check:token-map=PASS，probe:build-geometry=FAIL
- 回归窗口: 写入前 112 行 / 8 条；写入后 9 条，已把最旧 2026-12-02 发版前记录迁入 `archive/2026-12-02-pre-release.md`。
- Review Gate: `Pass` / `warning`；主要问题=probe:build-geometry failed。
- 未覆盖边界: `probe:build-geometry` 因本机测试管理员登录 HTTP 429 未验证登录态构建几何（非必过步）。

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

