# 待办事项归档分片：第八十一至第九十五阶段

> 从 [主归档窗口](../todo-archive.md) 迁出的近线历史块，保留完整验收标准与收口记录；索引见 [主归档窗口](../todo-archive.md) 与 [深度归档治理](./index.md)。

---

## 第九十五阶段：规则债面外收口、治理索引断言化与覆盖率续推（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十五阶段 · 2026-12-09 ~ 2026-12-10
-   **大条目清单与状态**: 1. 规则债第十四批：断言面外面清零（2/2，[x]）；2. 治理索引断言化与 5 份未登记文档清理（3/3，[x]）；3. 覆盖率有效性续推：计划内剩余 3 模块（3/3，已阻塞·延后）；4. UI 非字阶字号收口（2/2，[x]）；5. 国际化重复组第三轮（1/1，[x]）
-   **提交清单**: `37e172b8`（立项）；`affa991b`（95.1）；`fe587635`（95.2）；`fa8a7431` / `95852474` / `7753d7fa` / `59da28ae`（95.3，含基线、补测与边界用例）；`9409a49d` / `b8c763ff`（95.4，判定记录与 CI 裁决后落地）；`256c9a60`（95.5）；`7fddaa11` / `2e5c7ed0` / `e44eff78` / `56051cc1` / `5c7dc49e` / `36bfc941` / `b9179e81` / `bb49ef1a`（回填、归档索引与延后/闭环记录）
-   **质量门结果**: `pnpm lint` 0 error（root 10 + cli 3 既有 warning）、`typecheck` 0、`lint:css` 0；定向测试 68 例（TTS 14 / ASR 21 / `ai/tts` 33）通过；干净全量 `test:coverage` **709 文件 / 6,822 例通过（+1 跳过）EXIT 0**，statements **90.96%**（37,232 / 40,929）、branches **81.26%**（22,903 / 28,184）、functions 88.43%、lines 91.1%；`governance:check:explicit-module-boundary-types` 13 目录 0 命中 / 0 显式豁免（负向 1 → EXIT 1 → 还原 0）；三条 `no-unsafe-*` 五目录 0 命中；`governance:check:index:strict` 未登记 0（负向 1 → EXIT 1）；`governance:inventory:font-sizes` token **376 / 463（81.21%）**、非字阶 85、可等价替换 0；`i18n:audit:duplicates:gate` 40 组、`i18n:audit:missing` 0、`i18n:check-sync` 五语一致；docs 七项机检全绿；CI Test run `48363190432`（`b9179e81`）与 `48365358108`（`b8c763ff`，重跑后）、`48374350500`（`bb49ef1a`）全绿，Visual Parity / Regression / Mobile 均 success
-   **Review Gate 结论与轮次**: 95.1 R1 Reject（SSR 崩溃 + todo 混提交）→ R2 Reject（提交切分）→ R3 Pass；95.2 R1 Reject（提交边界 / 规范历史锚点 / 编号残留）→ R2 Reject（提交边界）→ R3 Pass；95.3 R1 Reject（用例数与模块增量）→ R2 Reject（kill-switch 证据 / 测量树）→ 最终按「目标未达·延后」收口（最终复审通过阻塞口径）；95.4 R1 Reject（parity 未归因 / 证据缺失 / 计数）→ R2 Reject（跨文件数字）→ 抽样与 CI 裁决后重做，最终 Pass（CI 视觉门禁）；95.5 R1 Reject（跨模块 raw key / 缩进 / 台账）→ R2 Reject（todo 未同步）→ R3 Reject（映射回退改错）→ 最终 Pass
-   **未覆盖边界**: ① 95.3 branches 81.26% 未达 ≥81.4%（差 39），剩余 `ai/tts` 计费回滚 / podcast 检查点 / 超时与 TTS/ASR 错误帧等高价值分支约 40+，按用户 2026-12-10 指示延后；② 95.4 剩余 63 档非字阶字号与暗色 tint 需设计确认，留 backlog #11；③ `use-asr-direct` 在 `CONNECTING` 阶段 `stop()` 会令 `connect()` Promise 悬挂，已登记 backlog #1；④ 本地视觉基线与容器字体栅格化不一致，parity 以 CI 为裁决；⑤ `home` parity 演示数据播种竞态本轮重跑通过，仍建议单独治理；⑥ 95.4 的 5 处替换未单独做浏览器 `getComputedStyle` 取证，以 CI parity 为视觉裁决
-   **规划正文**: [roadmap 分片](./roadmap-phases-95.md)

## 第九十四阶段：首屏性能、规则债续航与覆盖率有效性（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十四阶段 · 2026-12-07 ~ 2026-12-09
-   **大条目清单与状态**: 1. 首屏性能与 Lighthouse 指标优化（3/3，[x]）；2. 静态规则债第十二批 `no-unsafe-return` 与未覆盖余量（2/2，[x]）；3. 静态规则债第十三批 `explicit-module-boundary-types` 剩余目录（2/2，[x]）；4. 覆盖率有效性 branches ≥81.0% 或 functions ≥88.6%（2/2，[x]）
-   **提交清单**: `37b6f673`（立项）；`c9a566de` / `f7a7805d` / `f15a0846` / `e618e30d`（94.1）；`3cca2ad2` / `039693c8` / `b86a2892` / `0752ffae` / `6ff901ec`（94.2）；`d5fa89f1` / `deb3a8bc` / `8b246e95`（94.3，含 `a0c99571` 归档索引行数修复）；`cfa1b1d1` / `e67f9372` / `71c8cfeb` / `7c73a9b1` / `a5d006d7`（94.4）
-   **质量门结果**: 干净全量 `test:coverage` **707 文件 / 6,777 例通过（+1 跳过）EXIT 0**；branches **81.03%**（22,816 / 28,154）、statements **90.83%**（37,139 / 40,885）、functions **88.36%**（8,337 / 9,435）、lines **90.96%**（35,781 / 39,333）；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`typecheck` / `build` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.95 / 14KB）；`test:perf:cwv:gate` Pass（桌面首页 Perf 81 / LCP 1.67s / CLS 0.014）；`governance:check:{unsafe-return,unsafe-assignment,unsafe-member-access}` 均 0 命中（负向 1 → EXIT 1 → 还原 0）；`governance:check:explicit-module-boundary-types` 11 目录 0 命中 / 0 显式豁免；docs 六项机检全绿；CI `Test` `48085981736`（`8b246e95`）已完成 job 全部 success（含 Build & Lighthouse 的 7 URL），E2E 2/4–4/4 三个分片因并发取消、无失败；`7c73a9b1` 仅 E2E 3/4 被取消；`a5d006d7` 为阶段最终补测提交，推送后以新一轮 CI 为准
-   **Review Gate 结论与轮次**: 94.1.1 R1 Pass、94.1.2 R1 Pass、94.1.3 R1 Pass（文档数值漂移修后）；94.2 并发 A/B 分区，A R1 Pass + R2 Pass、B R1 Reject → R2 Pass；94.3.1 R1 Pass、94.3.2 R1 Reject → R2 Pass；94.4.1 R1 Pass → R2 Reject（基线数值）→ R3 Pass；94.4.2 R1 Pass（弱断言与文档口径按审计建议修正）
-   **未覆盖边界**: ① `explicit-module-boundary-types` 断言面外 3 命中（`i18n/config/locale-runtime-loader.ts` 2、`plugins/auth-session.server.ts` 1），`.vue` / `packages/*` / `types/` 未纳入；② 覆盖率计划内 `use-tts-volcengine-direct` 59 / `use-asr-direct` 45 / `ai/tts` 39 未补测，`post-distribution` 45 条未覆盖；③ 移动 TBT 本机抖动，指标以 CI 为裁决；④ `governance:check:index` 为 report 模式，5 份历史未登记文档待清理；⑤ PR #1142（glob 15）保持 draft
-   **规划正文**: [roadmap 分片](./roadmap-phases-94.md)

## 第九十三阶段：组件库维护、规则债与 UI 收口（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十三阶段 · 2026-12-05 ~ 2026-12-07
-   **大条目清单与状态**: 1. `caomei-ui` 1.6.0 升级与依赖窗口清理（2/2，[x]）；2. 静态规则债第十一批 `explicit-module-boundary-types` 其余目录（3/3，[x]）；3. UI 审计 suggest 收口（3/3，[x]）；4. 测试有效性 functions 87.97% → ≥88.3%（2/2，[x]）
-   **提交清单**: `95bb1b49`（立项）；`b1e9f900`（#1145，93.1 + 93.3.1 / 93.3.3）；`4e3919af`（#1146，93.2 + 93.4）；`e8961027`（#1147，93.3.2）；归档提交待回填
-   **质量门结果**: 干净全量 `test:coverage` **703 文件 / 6,706 例（+1 跳过）EXIT 0**；functions **88.31%**（8,330 / 9,432）、statements **90.71%**（37,080 / 40,874）、branches **80.77%**（22,730 / 28,139）、lines **90.84%**；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `typecheck` / `build` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.94 / 14KB）；`governance:inventory:font-sizes` token **370 / 462（80.09%）**、off-scale 90、scss-variable 2；`governance:check:explicit-module-boundary-types` 四目录 0 命中 / 0 显式豁免（负向 1 → EXIT 1 → 还原 0）；`docs:check:{planning-docs,archive-index,links,markers,source-of-truth}` 全绿；`security:alerts` / `security:audit-deps` Pass；PR #1145 / #1146 / #1147 全部 CI 通过，master CI run `47728407122` / `47728407217` 全绿
-   **Review Gate 结论与轮次**: 93.1 各修复点 Pass（视觉以 CI 裁决，本机基线漂移经同环境 HEAD 对照归因）；93.2 三切片 Pass（类型注解 only，负向断言留痕）；93.3 三切片 Pass（22 处动效、45 处等值字号、邮件画布判定）；93.4 测试-only Pass（同源覆盖率复算）；归档文档 R1 Pass
-   **未覆盖边界**: ① `explicit-module-boundary-types` 全仓剩余约 353 命中，`.vue` / `packages/*` 未纳入断言面；② `glob 7.2.3`（GHSA-c6wh-w8c3-cv3g，medium）仅 devDependencies、7.x 无补丁，按受控接受跟踪；③ PR #1142（glob 15）保留 draft，待大版本审批；④ 字号仍有 90 处 off-scale 与 16px 防缩放例外，未做全站归一；⑤ branches 80.77% 未达 81.0% 备选口径；⑥ 本机视觉基线字体渲染漂移，以 CI 为最终裁决；⑦ nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪
-   **规划正文**: [roadmap 分片](./roadmap-phases-93.md)

## 第九十二阶段：阅读性能与质量续航（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十二阶段 · 2026-12-04 ~ 2026-12-05
-   **大条目清单与状态**: 1. 文章详情页按需 hydration（2/2，[x]）；2. 静态规则债第十批 `explicit-module-boundary-types` 首批（3/3，[x]）；3. 测试有效性 branches 80.31% → 80.68%（2/2，[x]）；4. 国际化重复组第二轮（2/2，[x]）；5. UI 审计修复（B 类插队）（5/5，[x]）
-   **提交清单**: `94690ead` / `59e916fc`（92.1）；`28690e1a` / `45074798`（92.2）；`f0f6e4c6` / `a75d35dd` / `7fcb58d3`（92.3）；`91016b4a` / `186b2531`（92.4）；`4d4988f5` / `7387725d` / `a8b86828` / `026be6b3` / `8b55e95b`（92.5）
-   **质量门结果**: 干净全量 `test:coverage` **700 文件 / 6,695 例通过（+1 跳过）EXIT 0**；branches **80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%、lines 90.68%；`pnpm lint` 0 error、`pnpm typecheck` 通过、`pnpm build` EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.39 / 310KB、`maxAsync` ≤100KB、`maxShared` ≤192KB、`keyCss` 10.91 / 14KB）；`i18n:audit:duplicates:gate`（48 组）/ `i18n:audit:missing` / `i18n:check-sync` 通过；CI `Test` `47482954275` 全绿（Visual Regression / E2E / parity 全 success）
-   **Review Gate 结论与轮次**: 92.1 R1 Pass；92.2 各切片 Pass；92.3 测试-only 未单独门禁；92.4 R1 Pass；92.5 修复点 Pass、阶段文档 R1 Reject → R2 Pass；归档文档 R1 Reject → R2 Pass
-   **未覆盖边界**: ① 断言面仍仅 `server/services` + `composables`，全仓 546 / 208 文件；② functions 88.3% 未达（87.97%）；③ i18n 48 组 allowlist（17 组跨模块）；④ `test:visual:parity` 本机未复跑，以 CI 为准；⑤ 92.5 suggest 3 条留 backlog #11；⑥ nuxt 4.7 构建内存回归未解决
-   **规划正文**: [roadmap 分片](./roadmap-phases-92.md)

## 第九十一阶段：依赖清红与质量有效性（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十一阶段 · 2026-12-03 ~ 2026-12-04
-   **大条目清单与状态**: 1. 依赖窗口收口（2/2，[x]）；2. 静态规则债第九批 `restrict-template-expressions`（3/3，[x]）；3. 测试有效性转向分支覆盖（2/2，[x]）；4. 国际化重复组收敛（2/2，[x]）
-   **提交清单**: `16b6f59f`（立项）；`03507c3e` / `82b589d2`（91.1）；`f271af38` / `26ae7619` / `71890fbe`（91.2）；`03c6e436`（91.4）；`7ac43408`（91.3）；`eeecff69`（文档回填）
-   **质量门结果**: 干净全量 `test:coverage` **696 文件 / 6,648 例通过（+1 跳过）EXIT 0**；branches **80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%；`pnpm typecheck` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.91 / 14KB）；`duplicate-code:check:strict` 0.31% Pass；`i18n:audit:missing` / `i18n:audit:duplicates:gate` / `i18n:check-sync` 通过；docs 六项机检全绿；CI `Test` `47144786258` 全绿
-   **Review Gate 结论与轮次**: 91.1 R1 Pass；91.2 R1 Reject → R2 Pass；91.3 R1 Reject → R2 Pass；91.4 R1 Reject → R2 Pass；归档文档 R1 Reject（断链 / 索引矛盾 / EOF）→ R2 Pass
-   **未覆盖边界**: ① `restrict-template-expressions` 断言面不含 `.vue` 与 `packages/*`；② nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪；③ i18n 仍有 56 组 allowlist（25 组跨模块）；④ `install-security` 的 `?token=`、`fed mapper` 的 `buildOutboxCollection`、agreements PUT 的少数字段回退分支未覆盖
-   **规划正文**: [roadmap 分片](./roadmap-phases-91.md)

## 第九十阶段：质量、依赖与编辑器三线推进（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十阶段 · 2026-12-02 ~ 2026-12-03
-   **大条目清单与状态**: 1. 门禁噪声与回归记录判据收敛（2/2，[x]）；2. 依赖窗口：nuxt 4.7 与 open PR 收口（0/2，[已阻塞]，构建内存回归按 kill-switch 回退，不阻塞本阶段归档，后续跟踪见 backlog #10）；3. 覆盖率第二十九批跨 90%（2/2，[x]）；4. 静态规则债第九批 `no-unnecessary-condition`（2/2，[x]）；5. caomei-ui 富文本替换期 1（2/2，[x]）
-   **提交清单**: `c6a51761`（立项）；`3ef0ac4f` / `093cbdfd`（90.1）；`b4dec390` / `bb63ba62` / `0e8aabbc`（90.2 阻塞回退）；`5c84e43c` / `7929b7fc` / `5e95e52b` / `ae75d540`（90.3）；`5966be43`……`ee1f7150`（90.4，19 批）；`590e6ac9`……`592fd8d5`（90.5，含 11 项 CI 视觉基线与 parity 刷新）
-   **质量门结果**: `pnpm lint` / `typecheck` 0 error；90.3.1 出口同源 **90.33%**（36,701 / 40,629，+322，689 文件 / 6,601 例）；阶段收口同源 **90.29%**（36,617 / 40,553，690 文件 / 6,605 例，因移除 mavon 覆盖行回落 0.04pp）；`pnpm build` EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`keyCss` 10.91 / 14KB）；`governance:check:unnecessary-condition` 0 命中（负向 1 → EXIT 1）；CI `Test` `47053013019` 全绿（Visual / parity / E2E / Coverage）；docs 六项机检全绿
-   **Review Gate 结论与轮次**: 90.1 R1 Reject → R2 Reject → R3 Pass；90.3 R1 Pass；90.4 R1 Reject → R2 Pass；90.5 R1 Reject → R2 Reject → R3 Pass（以「进行中」提交后补齐基线）；归档文档 R1 Reject → R2 Pass；阶段收口由 CI 全绿与本地门禁覆盖
-   **未覆盖边界**: ① `no-unnecessary-condition` 仅覆盖 typed 五目录；② nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，PR #1118 / #1136 未处置；③ 编辑器原生 HTML 预览关闭、KaTeX/Mermaid 走 CDN；④ 图表 POC（backlog #12 期 2）未启动
-   **规划正文**: [roadmap 分片](./roadmap-phases-90.md)

## 第八十九阶段：质量、门禁与性能三线推进（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十九阶段 · 2026-12-01 ~ 2026-12-02
-   **大条目清单与状态**: 1. 覆盖率冲刺与 `no-unsafe-assignment` 首批（2/2，[x]）；2. 门禁复发通道收口（2/2，[x]）；3. CWV 首页门禁与包体二次收紧（2/2，[x]）；4. 结构复用收敛与脚本治理（2/2，[x]）
-   **提交清单**: `49e1cef5`（立项）；`218b39d8` / `e4536110` / `6ccb04ab` / `6b2cec46` / `6829a879` / `fd3c2c79`（89.1.1 六批）；`110052b7` / `79f11cfe` / `3530bba9` / `17ba72a8` / `598c0690` / `b35e4e3a` / `59ef3fd8` / `b25d6d53` / `293d6071` / `129d4451`（89.1.2）；`234c688f` / `082ec9e0` / `2bc50406` / `cc9c4689`（89.2.1）；`3910c43e` / `adb287a9` / `ebe90c53`（89.2.2）；`99771fbc` / `eabf5bbb` / `21851345`（89.3）；`5fae400a`（89.4.2）；`5f1a7627`（89.4.1）；`e47cc9f3` / `5890dc1e`（CI 修复与依赖安全）
-   **质量门结果**: `pnpm lint` 0 error（10 root + 3 cli 既有 warning）；`lint:css` / `lint:md` / `typecheck` 通过；干净全量 `test:coverage` EXIT 0（680 测试文件 / 6,488 例，同源 statements **89.57%**，+326 条）；定向测试（CWV 门禁 42 例、预算 / 归档索引 / weekly / TTS 101 例）通过；`test:perf:budget:strict` Pass（`keyCss` 10.91 / 14KB、`coreEntryJs` 294.52 / 310KB）；`test:perf:cwv:gate` PASS；`governance:check:unsafe-assignment` 0 命中；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿；`security:audit-deps:daily` Pass；CI `Test` run `46785931782` 全绿
-   **Review Gate 结论与轮次**: 89.1.1 分区 A R1 Reject → R2 Pass、分区 B R1 Reject → R2 Pass / R3 Pass；89.1.2 分区 A/B R1 Reject → R2 Pass；89.2.1 R1 Reject → R2 Reject → R3 Pass；89.2.2 R1 Pass → R2 Pass；89.3 R1 Reject → R2 Reject → 修复后由阶段收口审查覆盖（weekly CI `--assert` 桌面 / 移动均 Pass）；89.4.1 由阶段收口审查覆盖；89.4.2 Pass；阶段收口审查 R1 Reject（B1–B5）→ R2 Reject（2 处文档矛盾）→ 修复 → R3 Pass（证据 `artifacts/review-gate/2026-12-02-phase89-close.md`）
-   **未覆盖边界**: ① `no-unsafe-assignment` 只承诺 typed 五目录，`.vue` / `packages/*` / `lib/` / `types/` 仍未覆盖；② 移动 CWV 门禁已改为 weekly `--assert`，但本机共享主机 TBT 波动大（302–1,955ms），基线仍为 2026-11-27 外链不可达水位，相对回归对小基数指标不生效、仅绝对上限兜底；③ duplicate ≤0.28% 依赖认证页骨架（用户已暂停）或跨包契约统一，本批按评估路径收口；④ `link-governance` handler 去重因触发 `listmonk` TS2589 深推导被回退；⑤ `index.put` 的 `event.method || 'PUT'` handler 分支无法在 vitest 内强制，作为残余风险登记
-   **规划正文**: [roadmap 分片](./roadmap-phases-89.md)

## 第八十八阶段：质量滚动治理 VIII（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十八阶段 · 2026-11-28 ~ 2026-11-29
-   **大条目清单与状态**: 1. 覆盖率第二十七批（3/3，[x]）；2. 静态规则债第八批（1/1，[x]，五切片 234 命中清零 + 机检断言）；3. 结构复用第五批（1/1，[x]，评估路径）；4. 回归入口与窗口治理（1/1，[x]）
-   **提交清单**: `6aa0d690`（立项）；`15ba5089`（88.1.1）；`511acc20`（88.4.1）；`a73898c5` / `f738b528` / `f12e4840`（88.1.3 回补）；`c96665fe`（88.3.1 评估）；`ed949b63` / `09f56e8d` / `991e34eb` / `56f55825` / `8ae75fad` / `627a2220` / `6a008802` / `ceca8e0f`（88.2.1 五切片）；`9ecfe80f` / `75f44705`（复审返工与镜像同步）；`待提交`（归档提交）
-   **质量门结果**: `pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `lint:md` / `typecheck` 通过；全量 `pnpm test` **669 文件通过 + 1 跳过 / 6,341 例通过 + 1 跳过**；`pnpm build` Exit 0；`test:perf:budget:strict` Pass；`governance:check:unsafe-member-access` **0 命中**（新增，weekly 必过步）；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿
-   **Review Gate 结论与轮次**: 独立审查三轮——R1 Reject（RG-B01 + W01~W10 + S01~S09）→ R2 Reject（RG-B02 四语镜像 + W01/W06/W07）→ **R3 Pass**；证据 `artifacts/review-gate/2026-11-29-phase88-independent-review{,-round2,-round3}.md` 与 `2026-11-29-phase88-fix-round1.md`
-   **未覆盖边界**: ① `.vue` 不适用 typed 规则、`packages/*` 非 type-aware、`lib/`+`types/` 仍 4 处命中，规则仍 `[0]`；② `docs:check:source-of-truth` 未接入 PR CI / release required，复发通道仍开；③ `archive/index.md` 自述数字无门禁校验；④ CWV 首页基线为外链不可达水位，门禁对该路由近乎失效；⑤ 复审 suggest（RG-S01/S02/S03/S08/S09）与 performance 分数入门禁未处理；⑥ `TTSTaskPayload` 索引签名为历史负载折衷，未引入 Zod 校验
-   **规划正文**: [roadmap 分片](./roadmap-phases-88.md)

## 第八十七阶段：性能 CWV、包体与文档治理（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十七阶段 · 2026-11-27 ~ 2026-11-28
-   **大条目清单与状态**: 1. 包体预算重定标与 shared chunk 单列预算（2/2，[x]）；2. CWV 回归门禁与移动形态基线（2/2，[x]）；3. 准入前置门禁挂接与幻影 token 清理（2/2，[x]）；4. i18n 镜像同步窗口评估（1/1，[x]，结论维持 60/120）
-   **提交清单**: `6e24b71d`（立项）；`34dbdb68`（87.1 + 87.2 门禁口径，强耦合合并）；`942b10a6`（CWV 桌面 / 移动基线）；`692f28ce`（87.3.1 准入挂接）；`65473d9e`（87.3.2 死声明清理）；`0a669962`（收口 + backlog 回写 + 87.4 报告）；`a03b1754` / `4c4cadb8`（i18n 镜像同步与链接修正）；`602d2ae4`（提交回填）
-   **质量门结果**: `pnpm lint` 0 error（root 10 + cli 3 既有 warning）、`lint:css` / `lint:md` / `typecheck` 通过；全量 `pnpm test` **661 文件 / 6,274 例通过（+1 跳过）**；`pnpm build` Exit 0（2m03s）；`test:perf:budget:strict` Pass（coreEntryJs 294.43/310KB、maxAsync 93.18/100KB、maxShared 183.80/192KB、keyCss 10.91/16KB、prIncrement 0.00/20KB）；`test:perf:cwv:gate` **PASS**（5 路由；绝对上限 `max(固定, 基线×1.5)` + 相对 25% 回归）；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿；目标测试 26 例（budget 17 + CWV gate 9）通过
-   **Review Gate 结论与轮次**: 87.1 R1 W1–W3 修复 → R2 Pass；87.2 R1 W1–W4 修复 → R2 Pass；87.3 Pass；87.4 Pass；证据见 `artifacts/review-gate/2026-11-27-phase87-item{1,2,3,4}-*.md` 与 `...-close.md`
-   **未覆盖边界**: ① 本机 CWV 绝对值受 `hm.baidu.com` 不可达与共享主机负载主导（LCP 3.9s → 5.0–13.9s），门禁只承诺相对回归拦截，CI weekly 为最终裁决；② 移动形态为 Lighthouse 4G 模拟，非真机，INP 未采集；③ shared chunk 只约束最大一个；④ 入口 127 条 `modulepreload` 的按需 hydration 重构仍在 backlog #8；⑤ 回归窗口已达 8/8 条上限，下一阶段收口前须滚动归档最旧记录；⑥ 死声明删除后若确需该底色，须以视觉变更批次重新引入并重采 parity
-   **规划正文**: [roadmap 分片](./roadmap-phases-87.md)

## 第八十六阶段：质量、依赖、移动与性能四线收口（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十六阶段 · 2026-11-26 ~ 2026-11-27
-   **大条目清单与状态**: 1. 质量滚动治理（3 完成 + 1 取消：[x] 覆盖率第二十六批 / [x] 静态规则债第七批 / [x] 非字阶字号 token 化 / [-] 认证页结构复用，用户决定暂停）；2. 依赖与合并治理（2 完成 + 1 取消：[x] major 合并门禁 / [x] 依赖台账复核 / [-] merge queue 验证转 Dependabot 观察）；3. 移动端收尾（3/3，[x]）；4. 性能与包体（2/2，[x]）
-   **提交清单**: `f89ec106`（立项）；`b55c31be`（86.1.1）；`fde8a167`（86.1.2）；`ba6c712e` / `a32dbc67` / `7bbab4d3` / `97198023` / `9fcba326`（86.1.4 五批）、`b4ed2cd5` / `03f7806f`（口径修正）；`70658724`（86.2.1）；`4ad478db`（86.2.3）；`d103f10e` / `ddc6e33f` / `d17f4ed7`（86.3.1）；`e07990c6` / `a54c8541` 与 PR #1112（86.3.2）；`0685cf3f` / `ab02573c` / `7c00a5cb`（86.3.3）；`abd882cb`（86.4.1）；`e2aa8b19`（lhci 路径修复）；`76d08b7c` / `2cbc0f43`（86.4.2）；`00853bfe`（大条目勾选）；PR #1113（86.1.4 / 86.3.3 / 86.4.2）
-   **质量门结果**: `pnpm lint` 0 error（root 10 + cli 3 既有 warning）、`lint:css` / `typecheck` / `lint-md` 通过；干净全量 `test:coverage` EXIT 0（660 文件 / 6,262 tests + 1 skipped，同源 statements **88.59%**）；`test:perf:budget:strict` Pass（keyCss **10.92 / 62KiB**、coreEntryJs 294.43 / 335、maxAsync 93.18 / 130、prIncrement 13.80 / 20，预算未放宽）；`governance:inventory:eslint-rules` 对 `no-unnecessary-type-conversion` 0 命中 / 0 豁免 / effectiveSeverity 2；字号 inventory token **324/460 = 70.43%**（86.4.2 后 461 条复算 70.28%）；duplicate-code **0.29% → 保持 0.30%**（认证页重构回退）；PR #1112 / #1113 的 Test、Unit、Coverage、E2E、Visual Regression（桌面 + parity + 移动）全绿；master CI run `45886329307` 成功
-   **Review Gate 结论与轮次**: 86.1.1 R1 Reject → R2 Pass；86.1.2 三分区 Pass + 主审 Pass（W-1 修复）；86.1.4 components Pass、pages/styles R1 Reject → R2 Pass；86.2.1 R1 Reject → R2 Reject → R3 Pass；86.2.3 Pass；86.3.2 R1 Reject → R2 Reject → R3 Pass；86.3.3 R1 Reject → R2 Pass；86.4.1 Pass；86.4.2 R1 Reject → R2 Pass；归档文档见本块
-   **未覆盖边界**: ① 86.1.3 认证页共享骨架未合入，duplicate 保持 0.30%，后续需独立复用批次并接受桌面 parity 参考态更新；② 86.2.2 merge queue 未验证，等待 Dependabot 触发观察；③ CWV 为本机 TEST_MODE + Chromium 基线，CI weekly 首次运行后回填趋势；④ MDI 子集不覆盖文章正文 / 后台配置注入的任意 `mdi-*`；⑤ `user-settings-dark` parity 本机既有头像数据态差异以 CI 为裁决
-   **规划正文**: [roadmap 分片](./roadmap-phases-86.md)

## 第八十五阶段：移动端访问体验优化（公开页，已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十五阶段 · 2026-11-25 ~ 2026-11-26
-   **大条目清单与状态**: 1. 移动端视觉与回归门禁（3/3，[x]）；2. 阅读页移动体验（3/3，[x]）；3. 全局壳层与触控目标（3/3，[x]）；4. 表单与输入体验（3/3，[x]）；5. 列表与信息密度（2/2，[x]，骨架屏基线转 backlog 待上收候选 #6）
-   **提交清单**: `09a084ad`（立项）；`0332b5c4`（85.1.1）；`8314acb5`（85.1.2）；`8b747dd1`（85.1.3）；`09e4f6c6`（85.2.1）；`ec6d2842`（85.2.2）；`36151d38`（85.2.3）；`f306ebc6`（85.3 / 85.4 / 85.5 收口）；修复 `6c7cadf5` / `635d9bcd`（typecheck）、`7b560794`（环境敏感基线移除）、`4c7811bd` / `4a33e8dc`（E2E 与规划修正）
-   **质量门结果**: `pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `typecheck` / `lint-md` / `i18n:audit` 通过；移动视觉 **26/26**（24 路由 + 2 空态基线）、桌面视觉 **32/32**、parity **82/83**（仅 `user-settings-dark` 3,199px / 0.247% 既有头像数据态，CI 裁决）；移动 E2E 42 passed（14 用例 × chromium / firefox / webkit，workers=1）；`css-viewport-units` 守卫 4 passed（7 处 dvh 均有 vh 回退）；分页以 12 篇临时文章验证出现 / 44×44 / 点击切页 / URL 变化；`docs:check:{planning-docs,line-count,links,i18n}` 通过
-   **Review Gate 结论与轮次**: 85.1.1 standard Pass（W1–W6 修复）；85.1.2 R1 Reject → R2 Pass；85.1.3 + 85.2.3 R1 Reject → R2 Reject → R3 Pass；85.2.1 Pass（W1–W3 修复）；85.2.2 Pass（W1–W7 修复）；85.3 / 85.4 / 85.5 分区并行：分区 A R1 Reject → R2 Reject → R3 Pass、分区 B R1 Reject → R2 Pass（骨架屏降级为 warning 并登记 backlog）
-   **未覆盖边界**: ① 骨架屏独立视觉基线（TEST_MODE 无法稳定复现 pending 态）转 backlog 待上收候选 #6；② 真机刘海 / 手势条、iOS 键盘遮挡与系统剪贴板未实测，E2E 以视口收缩与 mock 剪贴板近似；③ 卡片「阅读更多」为 16px 高，因与标题 / 封面链接同目标而登记不放大；④ 本机 parity `user-settings-dark` 头像数据态差异以 CI 为裁决；⑤ 分页 E2E 会临时写入 12 篇文章，本地并行运行需 `--workers=1`
-   **规划正文**: [roadmap 分片](./roadmap-phases-85.md)

## 第八十四阶段：治理收尾与规则面/运行时缺陷收敛（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十四阶段 · 2026-11-24 ~ 2026-11-25
-   **大条目清单与状态**: 1. 字号归一第六批 B 与 inventory 盲区修复（[x]）；2. 文档 deploy 压缩（[x]）；3. 结构复用切片（[x]）；4. 覆盖率第二十五批（[x]）；5. 静态规则债第六批（[x]）；6. i18n ALS 缺陷修复（[x]，设计先行走 kill-switch 保持现状案）
-   **提交清单**: `89d436f4`（立项）；`0aba192e`（84.1.1 盲区修复）；`eae612fd` / `a67557ff`（84.1.2 两段式替换）；`bf4bcdf3`（84.1.3 收口）；`55788c64`（84.2）；`2ac918f7`（84.3）；`06847127`（84.6）；`25c9803c` / `5fb22ce2` / `8e9f29c0` / `8c73ef65`（84.5 四批）；`50a763f8`（84.4）；`b0cd3025`（84.4 / 84.5 复审修正与规划回填，按复审修补计入）；归档提交见本阶段收口记录
-   **质量门结果**: 干净全量 `coverage` EXIT 0（649 文件 / 6,177 tests / 1 skipped），statements **87.92%**（34,929 / 39,726，较第八十三阶段收口 87.58% **+0.34pp**）；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`typecheck` 0 error、`lint:css` 0 error、`lint-md` 通过；`test:visual` 32/32、parity 本机 82/83（`user-settings-dark` 3,199px / 0.247% 既有头像数据态，CI 裁决）；`docs:check:{line-count,planning-docs,links,i18n,markers,source-of-truth}` 通过；`governance:inventory:eslint-rules` 对 `no-unsafe-argument` 0 命中 / 0 warning / 0 豁免 / effectiveSeverity 2；duplicate-code `0.31%`（strict Pass）；字号 inventory `scale 0 / token 274（59.96%）`
-   **Review Gate 结论与轮次**: 84.1.1 R1 Pass → R2 Reject → R3 Pass；84.1.2 components 分区 R1 Reject → R2 Pass、pages/styles 分区 R1 Pass，主审合并 Pass；84.2 R1 Reject → R2 Pass；84.3 R1 Reject → R2 Reject → R3 Pass；84.4 R1 Pass；84.5 R1 Pass（W1–W2 修复、S3–S4 回填）；84.6 R1 Reject → R2 Pass；归档文档 R1 Reject → R2 Pass（四语摘要、分片链接、主窗口状态已修复）
-   **未覆盖边界**: ① i18n ALS 真正修复（Nuxt `experimental.asyncContext` 或显式传参）转 backlog #5，前置为跨运行时验证与 API / 邮件 / Feed 语言断言；② `login.vue` ↔ `register.vue` 认证页骨架（140 行）为结构复用下一候选，需独立设计与 E2E；③ `packages/cli` 内 hugo / jekyll / parser 模板流程需先统一 parser 契约；④ typed `no-unsafe-argument` 不覆盖 `.vue`；⑤ 本地 vitest `virtual:intlify-i18n` 缓存污染以清缓存 / CI 处置；⑥ 方案 C 保留 `getLocale()` 默认语言回退的既有偏差
-   **规划正文**: [roadmap 分片](./roadmap-phases-84.md)

## 第八十三阶段：规则面收口与文档/覆盖率滚动治理（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十三阶段 · 2026-11-23 ~ 2026-11-24
-   **大条目清单与状态**: 1. `.vue` 非空断言清零与规则面收口（[x]）；2. 文档规范压缩切片（[x]）；3. 覆盖率第二十四批（[x]）；4. 字号归一第六批 A（[x]）
-   **提交清单**: `3f7d0c20`（立项）；`dde8afb4`（83.1）；`81ae829d`（83.2）；`2235c0b8`（83.3.1 基线回填）；`8e87eae8`（83.3）；`0d28324c`（83.4）
-   **质量门结果**: 干净全量 `test:coverage` EXIT 0，statements **87.58%**（34,768 / 39,697，较本批 83.3.1 复算基线 34,647 / 39,697 **+0.305pp**；该基线与第八十二阶段收口的 34,642 / 39,694 分母 +3，不可直接相减）；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`typecheck` 0 error、`lint:css` 0 error、`lint-md` 通过；`test:visual` 32/32、parity 本机 82/83（`user-settings-dark` 3,199px / 0.247% 既有 TEST_MODE 头像数据态，CI 裁决）；`docs:check:planning-docs` / `links`（372 md、321 md markers）/ `i18n` / `source-of-truth` / `governance:check:index` 通过；阶段收口 `regression:phase-close` 结论见 `artifacts/review-gate/2026-11-23-phase83-close.md`
-   **Review Gate 结论与轮次**: 立项 R1 Reject → R2 Pass；83.1 R1 Pass → W1 修复 → R2 Pass；83.2 R1 Reject → R2 Reject → R3 Pass；83.3 R1 Reject → R2 Reject → R3 Pass；83.4 R1 Pass（W1–W3 文档事实项已修）；归档文档本轮 Gate
-   **未覆盖边界**: ① `audit-comment-drift` / `check-duplicate-code` / `audit-field-copy` 余 27 / 6 / 2 条 statements（`main()` 直执行守卫与外部命令错误分支不可达）；② inventory `stripComments` 对 `accept="image/*"` 盲区（3 文件，修好后预期 token +4 / scale +1，backlog #9 待跟踪）；③ `snippet-edit-dialog.vue` 弹窗与 `external-feed-panel` 无直接逐元素视觉证据；④ 本机 `user-settings-dark` parity 差异以 CI 为裁决；⑤ `docs/guide/deploy.md` 274 行仍在候选 warn 线
-   **规划正文**: [roadmap 分片](./roadmap-phases-83.md)

## 第八十二阶段：质量滚动治理与债务收敛（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十二阶段 · 2026-11-22 ~ 2026-11-23
-   **大条目清单与状态**: 1. 覆盖率第二十三批（[x]）；2. 字号归一第五批（[x]）；3. 静态规则债第五批（[x]）；4. 结构复用切片（[x]）
-   **提交清单**: `f8a2f385`（立项）；`ac4cb00f`（82.1）；`d66239ad`、`fdd1933c`、`386c1f9f`（82.2）；`e625a1e9`、`bef0f871`、`18cd75b8`（82.3）；`6ceb2767`、`6d173e74`、`cfa05aae`（82.4）；`255b2602`、`e9e4a76d`、`6f2f5a02`（进度回填）；`80032677`（eslint 忽略 `.session`）
-   **质量门结果**: 干净全量 `test:coverage` EXIT 0（645 文件 / 6,125 例通过 + 1 跳过，statements **87.27%**，34,642 / 39,694）；`release:check:full` 12/13（唯一失败 `docs:check:source-of-truth` 为四语 roadmap 镜像待本归档提交同步，归档提交后修复；其余 lint / lint:i18n / lint:css / lint:md / test / typecheck / security / build / E2E 全绿）；`test:perf:budget:strict`（`coreEntryJs` 291.64KB / 335KB、`keyCss` 60.21KB / 62KB）；`duplicate-code:check:strict` 0.32%；`docs:check:i18n` / `line-count` / `planning-docs` 与 `review-gate:generate:check` 通过；`test:visual` 32/32、parity 82/83（本机头像数据态，CI 裁决）
-   **Review Gate 结论与轮次**: 82.1 R1 Reject → R2 Pass；82.2 分区 A/B R1 Pass；82.3 分区 A R1 Reject → R2 Pass、分区 B R1 Pass（条件已闭环）；82.4 分区 A/B R1 Pass；归档文档本轮 Gate
-   **未覆盖边界**: ① `.vue` 内 10 处非空断言（3 文件）未纳入规则面；② `**/migration-*.ts` 命中的 4 个生产模块维持 `[0]`（backlog #10 待跟踪）；③ `login.vue` ↔ `register.vue` 140 行模板与 CLI / `post-export` 的 fence 解析重复；④ 本机 3001 端口被占用，视觉 / E2E 以 `E2E_PORT=3015` 运行；⑤ 本机 `user-settings-dark` parity 头像数据态差异以 CI 为裁决
-   **规划正文**: [roadmap 分片](./roadmap-phases-82.md)

## 第八十一阶段：质量底线与债务收口（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第八十一阶段 · 2026-11-21 ~ 2026-11-21
-   **大条目清单与状态**: 1. Weekly 安全告警门禁 403 与 fallback 测试隔离（[x]）；2. 覆盖率第二十二批（[x]）；3. 静态规则债第四批（[x]）；4. 字号归一第四批（[x]）；5. 规划文档 v1 首轮实战与回归窗口插入修复（[x]）
-   **提交清单**: `b5eed8f8`、`d398ea18`（81.1，81.1.3 为复跑验证不单独提交）；`1b517ae0`（81.2）；`8f560060`、`0762e86b`、`10639741`、`096bd653`（81.3）；`689469f1`（81.4）；`1e117400`、`b78c2092` 与本归档提交（81.5）
-   **质量门结果**: CI Test `44867691632` / `44869703295` 全绿（Unit / Coverage / Visual 32 + parity 83 / E2E / Build & Lighthouse）；Weekly Regression `44847021795` success；同源 statements 86.35% → 86.69%（+0.34pp）；`pnpm lint` 0 error、`typecheck` / `lint:css` / `lint-md` 通过；docs links 366 文件、markers 315 文件、planning-docs / line-count / source-of-truth 通过。阶段收口 `regression:phase-close` 本机首跑被 2 个既有 coverage 并发 flake 阻断，孤立复跑 24/24 通过；required 命令逐项映射见 `artifacts/review-gate/2026-11-21-phase81-close.md`（test:coverage 以 CI Coverage job 为最终裁决）
-   **Review Gate 结论与轮次**: 81.1 R1 Reject → R2 Pass；81.2 R1 Pass（W1 修复）→ R2 Pass；81.3 并行双分区 R1 Pass + R2 Pass；81.4 R1 Reject → R2 Pass；81.5 归档 R1 Reject → R2 Pass
-   **未覆盖边界**: ① `server/middleware/i18n.ts` 的 ALS 注入失效为既有缺陷，登记 backlog 国际化主线；② `no-confusing-void-expression` 为 typed 规则，`.vue`、scripts、tests、migrations 维持既有豁免；③ 本机 `user-settings-dark` parity 头像差异为本机 TEST_MODE 数据态，CI 已 83/83，不登记 allowlist；④ `GH_TOKEN` secret 权限由 CI 运行证明，失效时门禁按 fail-closed 判 Reject
-   **规划正文**: [roadmap 分片](./roadmap-phases-81.md)
