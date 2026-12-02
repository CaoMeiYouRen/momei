# 当前回归窗口

本文档用于承载最近 1 - 2 个阶段的活动回归记录，是当前唯一允许继续追加近线回归正文的正式写入位置。

既有历史正文可通过 [旧活动日志迁移快照](./archive/legacy-plan-regression-log.md) 回看；新增回归治理和管理口径以 [回归记录管理与深度归档](./index.md) 为准。

## 说明

- 该文件应只保留近线证据与最近基线比较所需的记录。
- 超出当前窗口的历史记录应整体迁移到 [archive/index.md](./archive/index.md) 下的模块或日期分片。
- 「在册族开口标签」统计口径（迁移期，已随路由择库机制退役）：剥离注释后按守卫的标签边界规则（`<Name` 后必须是空白 / `/` / `>`）计数**开口标签处数**，括号内给出不同的**组件名个数**；PrimeVue 卸载后由 `tests/modules/primevue-residual-guard.test.ts` 以全仓零残留口径替代。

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

<!-- regression-window:start:workflow-precheck:test:2026-11-26 -->
## 2026-11-26 workflow pre-check（test，自动回填）

- 执行入口: `pnpm run ci:precheck -- --profile=test`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-26-ci-precheck-test.md` / `../../../artifacts/review-gate/2026-11-26-ci-precheck-test.json`
- 结果摘要: `Pass`；blocker=0，warning=0。
- 已执行验证: test critical files=PASS，test environment=PASS，security:validate-overrides=PASS，security:audit-deps=PASS，AI governance check=PASS
- Review Gate: `Pass` / `none`；主要问题=无。
- 未覆盖边界: 真实发布凭据链路仍以 GitHub Actions runtime 为准。

<!-- regression-window:end:workflow-precheck:test:2026-11-26 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-26 -->
## 2026-11-26 第八十五阶段收口（人工回填）

- 执行入口: 分项执行 `pnpm lint` / `typecheck` / `lint:css` / `lint-md` / `test:visual` / `test:visual:parity` / 移动视觉 `test:visual:mobile` / 移动 E2E（5 个 spec × chromium/firefox/webkit, workers=1）与 `docs:check:{planning-docs,line-count,links,i18n}`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-25-phase85-item{1..9}-*.md`、`../../../artifacts/review-gate/2026-11-25-phase85-shell-forms/touch-targets.json`
- 结果摘要: **Pass**。lint 0 error（10 root + 3 cli 既有 warning）/ typecheck EXIT 0 / lint:css 0 error / lint-md 通过；移动视觉 **26/26**（24 路由 + 2 空态基线）、桌面视觉 **32/32**、parity **82/83**（`user-settings-dark` 3,199px / 0.247% 既有头像数据态，CI 裁决）；移动 E2E **42 passed**（14 用例 × 3 浏览器，workers=1）；`css-viewport-units` 守卫 4 passed（7 处 `dvh` 均有 `vh` 回退）；分页以 12 篇临时文章验证出现 / 44×44 / 点击切页 / URL 变化
- 回归窗口: 7 个活动窗口 / 7 条记录（2026-11-18 ~ 2026-11-26），归档判定=窗口健康。
- Review Gate: `Pass`（85.1–85.2 逐条 Gate；85.3/85.4/85.5 分区并行，R1 Reject → R2/R3 Pass；骨架屏基线登记 backlog 候选 #6）。
- 未覆盖边界: 真机刘海 / 手势条、iOS 键盘遮挡与系统剪贴板未实测；骨架屏独立视觉基线转 backlog 候选 #6；本机 `user-settings-dark` parity 差异以 CI 为裁决。

<!-- regression-window:end:periodic-regression:phase-close:2026-11-26 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-25 -->
## 2026-11-25 第八十四阶段收口（人工回填）

- 执行入口: 分项执行 `pnpm lint` / `typecheck` / `lint:css` / `lint-md` / `test:visual` / `test:visual:parity` / 干净全量 `vitest run --coverage`（清缓存 + `--fsModuleCache=false`）与全部 `docs:check:*`
- 证据 artifact: `../../../artifacts/review-gate/2026-11-24-phase84-item{1,2,3,4,5,6}-*.md`、`../../../artifacts/coverage/2026-11-24-phase84-item4/`、`../../../artifacts/governance/eslint-rules-inventory-84-final.json`
- 结果摘要: **Pass**。lint 0 error / typecheck EXIT 0 / lint:css 0 error / lint-md 通过；干净全量 coverage EXIT 0（649 文件 / 6,177 tests / 1 skipped），statements **87.92%**（34,929 / 39,726，较 87.58% +0.34pp）；`test:visual` 32/32、parity 本机 82/83（`user-settings-dark` 3,199px / 0.247% 既有头像数据态，CI 裁决）；duplicate-code 0.31% strict Pass；inventory `no-unsafe-argument` 0 命中 / 0 warning / 0 豁免 / effectiveSeverity 2；字号 inventory `scale 0` / token 274（59.96%）；docs 门禁 line-count / planning-docs / links / i18n / markers / source-of-truth 全部通过
- 回归窗口: 7 个活动窗口 / 8 条记录（2026-11-18 ~ 2026-11-25），归档判定=窗口健康。
- Review Gate: `Pass`（84.1 / 84.2 / 84.3 / 84.4 / 84.5 / 84.6 各自 Gate 见 todo-archive；归档文档本轮 Gate Pass）。
- 未覆盖边界: i18n ALS 真正修复转 backlog #5；`login`/`register` 认证页骨架、CLI parser 契约统一待下一批；本机 vitest `virtual:intlify-i18n` 缓存污染需清缓存或依赖 CI；typed `no-unsafe-argument` 不覆盖 `.vue`。

<!-- regression-window:end:periodic-regression:phase-close:2026-11-25 -->

<!-- regression-window:start:periodic-regression:phase-close:2026-11-24 -->
## 2026-11-24 第八十三阶段收口补跑与归因（人工回填）

- 执行入口: `E2E_PORT=3015 pnpm regression:phase-close`（首跑发生于 2026-11-24 00:12 +08:00，脚本按 UTC 记为 2026-11-23，窗口按本地日期归入本键）→ 失败项定位后定向复验
- 证据 artifact: `../../../artifacts/review-gate/2026-11-23-phase83-close.md`、`../../../artifacts/review-gate/2026-11-23-phase83-close-regression.log`
- 结果摘要: 首跑 `Reject`（11/13，`test:coverage` PASS / `release:check:full` FAIL）；两项失败均已归因并复验——① `docs:check:source-of-truth` 因 `docs/guide/translation-governance.md` 已在第八十三阶段条目 2 压缩、四语镜像未同步，补 `last_sync: 2026-11-24` 与同步说明后复跑 **PASS**；② `test:e2e` 在本机 load average 33（同机另有 `/work` Nuxt 构建与多个 headless Chrome）下大面积超时，负载回落后定向复验：`theme-switcher` + `submit` 9/9 通过、`seo-regression` 7/7 通过、`user-workflow` 16 通过 + 1 flaky（重试通过）+ 3 skipped。
- 已执行验证: test:coverage=PASS（836.5s，statements 87.58%）；release:check:full=11/13（lint 580.8s / lint:i18n / i18n:audit:missing / lint:css / lint:md / test 490.2s / typecheck / line-count / planning-docs / security:audit-deps / security:alerts 全 PASS；source-of-truth 与 test:e2e 见上）；docs:check:source-of-truth 复跑 PASS
- 回归窗口: 6 个活动窗口 / 7 条记录（`entryCount` 口径含说明节，2026-11-18 ~ 2026-11-24），归档判定=窗口健康。
- Review Gate: `Pass`（唯一 blocker 为环境性 E2E 与镜像同步，均已复验；CI 为最终裁决）。
- 未覆盖边界: 本机 `user-settings-dark` parity 头像数据态差异 3,199px / 0.247% 沿用既有处置；`user-workflow` 的 `commercial link thumbnails` 用例在负载下 flaky（重试通过），登记待 CI 观察。

<!-- regression-window:end:periodic-regression:phase-close:2026-11-24 -->

