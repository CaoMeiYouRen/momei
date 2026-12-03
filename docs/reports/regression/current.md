# 当前回归窗口

本文档用于承载最近 1 - 2 个阶段的活动回归记录，是当前唯一允许继续追加近线回归正文的正式写入位置。

既有历史正文可通过 [旧活动日志迁移快照](./archive/legacy-plan-regression-log.md) 回看；新增回归治理和管理口径以 [回归记录管理与深度归档](./index.md) 为准。

## 说明

- 该文件应只保留近线证据与最近基线比较所需的记录。
- 超出当前窗口的历史记录应整体迁移到 [archive/index.md](./archive/index.md) 下的模块或日期分片。
- 「在册族开口标签」统计口径（迁移期，已随路由择库机制退役）：剥离注释后按守卫的标签边界规则（`<Name` 后必须是空白 / `/` / `>`）计数**开口标签处数**，括号内给出不同的**组件名个数**；PrimeVue 卸载后由 `tests/modules/primevue-residual-guard.test.ts` 以全仓零残留口径替代。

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

<!-- regression-window:start:periodic-regression:pre-release:2026-12-02 -->
## 2026-12-02 发版前周期性回归（人工回填，修正自动回填）

- 执行入口: `pnpm regression:pre-release`（首跑 E2E 因本机 3001 端口占用失败）→ `E2E_PORT=3101 E2E_INSTALLATION_PORT=3102` 复跑
- 证据 artifact: `../../../artifacts/review-gate/2026-12-02-pre-release-regression.md` / `.json`、`2026-12-02-prerelease.log`
- 结果摘要: **Pass**。`release:check:full` 13/14 项通过（lint / lint:i18n / lint:css / lint:md / i18n:audit:missing / typecheck / docs×4 / security×2 / test）；E2E 首跑因 `EADDRINUSE 3001` 整体失败，改用 3101/3102 后 `playwright test --retries=2` **exit 0**（302 passed / 1 flaky / 58 skipped，flaky 为商用缩略图可见性时序，隔离复跑通过）
- 已执行验证: test=353.7s；typecheck=61.1s；`test:perf:budget:strict` Pass（coreEntryJs 294.52/310KB、keyCss 10.91/14KB）；`duplicate-code:check` 0.31%（37/545）Pass
- 回归窗口: 按本条记录前窗口 8 条计，最旧 2026-11-24 窗口已迁入 `archive/2026-11-24-phase83-close.md`
- Review Gate: `Pass`（残留仅本机端口占用与 E2E 时序 flake，CI 为最终裁决）
- 未覆盖边界: 移动 CWV 以 weekly CI 裁决；图表 / 富文本组件替换评估转 backlog #12

<!-- regression-window:end:periodic-regression:pre-release:2026-12-02 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-12-02 -->
## 2026-12-02 第八十九阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error）/ `lint:css` / `lint:md` / `typecheck` / 全量 `test:coverage` / `pnpm build` / `test:perf:budget:strict` / `test:perf:cwv:gate` / `governance:check:{unsafe-member-access,unsafe-assignment}` / `docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` / `governance:check:{index,scripts}` / `security:audit-deps:daily` / `duplicate-code:check:strict`
- 证据 artifact: `../../../artifacts/review-gate/2026-12-01-phase89-item1.md`、`2026-12-01-phase89-item{2,3,4,5}/`、`2026-12-02-phase89-close-cwv.log`、`2026-12-02-phase89-close.md`
- 结果摘要: **Pass**（weekly CI run `46808821755` 全绿，含 CWV 桌面 / 移动 `--assert`）。干净全量 coverage **680 文件 / 6,488 例通过（+1 跳过）**，同源 statements **89.57%**（36,203 / 40,420，+326 条）；`no-unsafe-assignment` typed 五目录 **74 → 0** 并接入 weekly；`docs:check:source-of-truth` 接入 PR / release required（`fetch-depth: 0` + 负向验证）；新增 `docs:check:archive-index`；duplicate **0.31%**（37 / 545）strict Pass；`test:perf:budget:strict` Pass（`keyCss` 10.91 / 14KB、`coreEntryJs` 294.52 / 310KB）；`test:perf:cwv:gate` PASS；`security:audit-deps:daily` Pass
- 性能/包体: `keyCss` 配额 16 → **14KB**；`coreEntryJs` 维持 310KB（300KB 余量仅 1.83%）；首页 CWV 登记 `lcp/cls/tbt` 环境豁免，改由 Lighthouse `performance` 分数（全局 40 / 首页 35）约束；weekly CWV 步改为 `--assert` 桌面 + 移动
- 回归窗口: **8 条记录 / 113 行**（`说明` 节不计入，`entryCount = 8`，已达 `maxEntries = 8` 上限）；下一阶段收口前须滚动归档最旧记录
- Review Gate: 89.1.1 分区 A/B 均 R1 Reject → R2 Pass（B 区 R3 Pass）；89.1.2 双分区 R1 Reject → R2 Pass；89.2.1 R1 Reject → R2 Reject → R3 Pass；89.2.2 R1 Pass → R2 Pass；89.3 R1 Reject → R2 Reject → 修复后由阶段收口审查覆盖；89.4.1 由阶段收口审查覆盖；89.4.2 Pass；阶段收口审查 R1 Reject → R2 Reject → R3 Pass（`artifacts/review-gate/2026-12-02-phase89-close.md`）
- 未覆盖边界: `.vue` / `packages/*` / `lib/` / `types/` 不在 typed 断言面；移动 CWV 已由 weekly run `46808821755` 首次 `--assert` 验证通过（移动首页 Perf=77 / TBT 84ms），本机 TBT 波动只作趋势参考；duplicate ≤0.28% 依赖认证页骨架（用户暂停）或跨包契约统一；`index.put` 的 handler `|| 'PUT'` 回退分支无法在 vitest 内强制

<!-- regression-window:end:periodic-regression:phase-close:2026-12-02 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-29 -->
## 2026-11-29 第八十八阶段收口（人工回填）

- 执行入口: `pnpm lint`（0 error）/ `lint:css` / `lint:md` / `typecheck` / 全量 `pnpm test` / `pnpm build` / `test:perf:budget:strict` / `governance:check:unsafe-member-access`（新增）/ `docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` / `governance:check:{index,scripts}`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-29-phase88-independent-review{,-round2,-round3}.md`、`../../../artifacts/review-gate/2026-11-29-phase88-fix-round1.md`、`../../../artifacts/review-gate/2026-11-28-phase88-item1.3-close.md`
- 结果摘要: **Pass**。全量测试 **669 文件通过 + 1 跳过 / 6,341 例通过 + 1 跳过**；同源 statements **88.80%**（35,640 / 40,132，较八十六阶段 +334 条）；`no-unsafe-member-access` 累计 **234 命中清零**，`governance:check:unsafe-member-access` 断言 0 命中；`test:perf:budget:strict` Pass；`pnpm build` Exit 0；docs 六项与 governance 两项全绿
- 性能/包体: `coreEntryJs` 294.43 / 310KB、`maxAsync` 93.18 / 100KB、`maxShared` 183.80 / 192KB、`keyCss` 10.91 / 16KB（沿用八十七阶段重定标，本阶段无新增预算变更）；duplicate 实测 37 clones / 545 行 / 0.31%
- 回归窗口: **8 条记录 / 100 行**（`assessRegressionLogWindow` 计入说明节 `entryCount=8`，已达 `maxEntries=8` 上限）；下一阶段收口前须先归档最旧记录（2026-12-01 口径修复后说明节不再计入，本条按新口径复算为 `entryCount=7`）
- Review Gate: 独立审查三轮——R1 Reject（RG-B01 + W01~W10 + S01~S09）→ R2 Reject（RG-B02 四语镜像）→ **R3 Pass**（blocker 0）
- 未覆盖边界: `.vue` / `packages/*` / `lib/` / `types/` 不在 typed 规则断言面；`docs:check:source-of-truth` 未接 PR CI；CWV 首页基线为外链不可达水位（门禁对该路由近乎失效，需 CI 重采）；复审 suggest 与 performance 分数入门禁未处理

<!-- regression-window:end:periodic-regression:phase-close:2026-11-29 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-27 -->
## 2026-11-27 第八十七阶段收口（人工回填）

- 执行入口: `pnpm lint` / `lint:css` / `lint:md` / `typecheck` / `pnpm test`（全量单测）/ `test:perf:budget:strict`（构建后）/ `test:perf:cwv:gate`（桌面）/ `test:perf:cwv:mobile`（移动）/ `docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` / `governance:check:{index,scripts}` / `pnpm build`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-27-phase87-item{1,2,3,4}-*.md`、`../../../artifacts/review-gate/2026-11-27-phase87-item1/bundle-budget-report.json`、`../../../artifacts/review-gate/2026-11-27-phase87-item2/cwv-gate.log`
- 结果摘要: **Pass**。lint 0 error（10 root + 3 cli 既有 warning）/ lint:css 0 error / lint-md 通过 / typecheck EXIT 0；全量 `pnpm test` **661 文件通过 + 1 跳过，6,274 例通过 + 1 跳过**；`test:perf:budget:strict` Pass（coreEntryJs **294.43 / 310KB**、maxAsync **93.18 / 100KB**、maxShared **183.80 / 192KB**、keyCss **10.91 / 16KB**、prIncrement 0.00 / 20KB）；`test:perf:cwv:gate` **PASS**（5 路由，绝对上限随基线 ×1.5 放大 + 相对 25% 回归）；移动形态基线首次落盘（TBT 299–407ms 证明节流生效）；`pnpm build` Exit 0
- 性能前后对比: 包体三项配额 335→**310KB**、130→**100KB**、62→**16KB**，新增 shared chunk **192KB**；实测 coreEntryJs 301,492 B、maxAsync 95,415 B、maxShared 188,207 B、keyCss 11,170 B（均为 gzip，构建产物重建后复测）。CWV 桌面 2026-11-26（LCP 3.93–4.53s / 首页 CLS 0.142）→ 2026-11-27 本机（LCP 5.03–13.93s / 首页 CLS 0.241），差异根因为 `hm.baidu.com` 在本机不可达导致首页外链请求挂起（`curl -m 5` → 000），SSR TTFB 6–7ms 与包体指标均未变化
- 回归窗口: 8 个活动窗口 / 8 条记录（2026-11-22 ~ 2026-11-27），已达 `LOG_WINDOW_LIMITS.maxEntries` 上限，**下一阶段收口前须滚动归档最旧记录**
- Review Gate: `Pass`（87.1 R1 W1–W3 修复 → R2 Pass；87.2 R1 W1–W4 修复 → R2 Pass；87.3 Pass；87.4 Pass）
- 未覆盖边界: CWV 绝对值受本机外链可达性与共享主机负载主导，门禁只承诺相对回归拦截，CI weekly 为最终裁决；移动形态为 4G 模拟；INP 未采集；shared chunk 只约束最大一个；3 处死声明删除后若确需底色须另起视觉变更批次

<!-- regression-window:end:periodic-regression:phase-close:2026-11-27 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-27 -->
## 2026-11-27 第八十六阶段收口（人工回填）

- 执行入口: 分项执行 `pnpm lint` / `lint:css` / `typecheck` / `lint-md` / `test:perf:budget:strict` / 干净全量 `test:coverage`，以及 PR #1112 / #1113 的 Test、Unit、Coverage、E2E、Visual Regression（桌面基线 + parity + 移动）
- 证据 artifact: `../../../artifacts/review-gate/2026-11-2{6,7}-phase86-*`、`../../../artifacts/coverage/2026-11-26-phase86-item1/`
- 结果摘要: **Pass**。lint 0 error（10 root + 3 cli 既有 warning）/ typecheck EXIT 0 / lint:css 0 error / lint-md 通过；干净全量 coverage EXIT 0（660 文件 / 6,262 tests + 1 skipped，同源 statements **88.59%**）；`test:perf:budget:strict` Pass（keyCss **10.92 / 62KiB**、coreEntryJs 294.43 / 335、maxAsync 93.18 / 130、prIncrement 13.80 / 20）；移动视觉 28/28、桌面视觉 32/32、parity 绿；E2E 三浏览器通过
- 回归窗口: 活动窗口按 `regression-window` 统计，2026-11-27 收口记录已写入
- Review Gate: `Pass`（86.1.1 R1→R2；86.1.2 三分区；86.1.4 R1→R2；86.2.1 R1→R2→R3；86.2.3；86.3.2 R1→R2→R3；86.3.3 R1→R2；86.4.1；86.4.2 R1→R2）
- 未覆盖边界: 86.1.3 认证页共享骨架按用户决定取消（duplicate 0.30%）；86.2.2 merge queue 转 Dependabot 触发观察；CWV 为 TEST_MODE + Chromium 本机基线；MDI 子集不覆盖文章正文 / 后台注入的任意 `mdi-*`

<!-- regression-window:end:periodic-regression:phase-close:2026-11-27 -->


<!-- regression-window:start:periodic-regression:phase-close:2026-11-26 -->
## 2026-11-26 第八十五阶段收口（人工回填）

- 执行入口: 分项执行 `pnpm lint` / `typecheck` / `lint:css` / `lint-md` / `test:visual` / `test:visual:parity` / 移动视觉 `test:visual:mobile` / 移动 E2E（5 个 spec × chromium/firefox/webkit, workers=1）与 `docs:check:{planning-docs,line-count,links,i18n}`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-25-phase85-item{1..9}-*.md`、`../../../artifacts/review-gate/2026-11-25-phase85-shell-forms/touch-targets.json`
- 结果摘要: **Pass**。lint 0 error（10 root + 3 cli 既有 warning）/ typecheck EXIT 0 / lint:css 0 error / lint-md 通过；移动视觉 **26/26**（24 路由 + 2 空态基线）、桌面视觉 **32/32**、parity **82/83**（`user-settings-dark` 3,199px / 0.247% 既有头像数据态，CI 裁决）；移动 E2E **42 passed**（14 用例 × 3 浏览器，workers=1）；`css-viewport-units` 守卫 4 passed（7 处 `dvh` 均有 `vh` 回退）；分页以 12 篇临时文章验证出现 / 44×44 / 点击切页 / URL 变化
- 回归窗口: 7 个活动窗口 / 7 条记录（2026-11-18 ~ 2026-11-26），归档判定=窗口健康。
- Review Gate: `Pass`（85.1–85.2 逐条 Gate；85.3/85.4/85.5 分区并行，R1 Reject → R2/R3 Pass；骨架屏基线登记 backlog 候选 #6）。
- 未覆盖边界: 真机刘海 / 手势条、iOS 键盘遮挡与系统剪贴板未实测；骨架屏独立视觉基线转 backlog 候选 #6；本机 `user-settings-dark` parity 差异以 CI 为裁决。

<!-- regression-window:end:periodic-regression:phase-close:2026-11-26 -->


