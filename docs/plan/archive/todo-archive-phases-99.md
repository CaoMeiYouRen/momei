# 待办事项归档分片：第九十九阶段

> 从 [主归档窗口](../todo-archive.md) 迁出的阶段归档块；索引见 [主归档窗口](../todo-archive.md) 与 [深度归档治理](./index.md)。

---

## 第九十九阶段：质量与性能续航（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十九阶段 · 2026-12-26 ~ 2026-12-29（2026-12-26 立项，99.4 于 2026-12-28 收口，2026-12-29 审计归档）
-   **大条目清单与状态**: 1. caomei-ui 1.9.0 前置升级（2/2，[x]）；2. 覆盖率收口至 ≥81.6%（2/2，[x]）；3. 规则债第十六批 `unbound-method` tests 切片（2/2，[x]）；4. 视觉参考态刷新与 allowlist 清零（1/1，[x]）——共 4 大条目 / 7 小条目闭环
-   **提交清单**: 立项 `a9661246`（候选复核）/ `3acd7d0a`（立项）/ `e3ab100d`（治理索引）；99.1 `609c4a22`（1.9.0 升级与多选宽度收敛）/ `cc2b355a`（反馈入口与主题预设可访问名称）/ `2b27126d`（1.9.1 补丁升级）；99.2 `a116f10b`（基线复算与切片锁定）/ `fda16f37`（补测收口）；99.3 `9b91b093` + `cb0b72a1`（`tests/**` 清零）/ `4e1cb00e`（`strict-rule-faces` 扩面与主线 #10 回写）；99.4 `af1369ba`（阻塞登记与候选 C/D/E/F 评估）/ `ea28548d`（参考态重采）/ `2007ffee`（allowlist 清零与收口）；期间 `2e36a584`（周回归与安全 UI 审计记录）/ `506d6f43`（WebKit E2E 瞬态重试）/ `01d68266`（node-forge 1.6.0 安全升级）；归档提交三批（规划分片 / 回归窗口 / 摘要镜像）
-   **质量门结果**: `pnpm lint` 0 error（既有 10 warning）；`pnpm typecheck` exit 0；`pnpm lint:css` / `lint-md` 通过；干净全量 `pnpm test:coverage` EXIT 0（716 文件 +1 跳过 / 6,958 例 +1 跳过）——branches **81.69%**（22,947 / 28,089，目标 ≥81.6%）、statements **91.17%**（37,160 / 40,757）、functions 88.83%、lines 91.31%；`pnpm build` 与 `test:perf:budget:strict` 通过；视觉门禁 `test:visual` 55 passed / 2 skipped、attention alignment 8/2、`test:visual:mobile` 28 passed，parity 82 passed / 1 failed（仅 `user-settings-dark` 本机 Gravatar 不可达环境缺口，以 CI 为裁决）；Refresh Visual Reference workflow_dispatch run `52317719933` success（head `2b27126d`），`tests/visual/parity/reference/` 82 PNG 中 60 张更新、`reference-manifest.json` generatedAt `2026-12-28T14:47:25.806Z`（Chromium 161.0.8219.4 / Playwright 1.66.1）、`parity-budget.json` allowlist 8 → 0；`governance:check:strict-rule-faces` 新增 `tests/**` 断言（负向夹具 1 → EXIT 1、还原 0）；docs 机检（`line-count` / `planning-docs` / `archive-index` / `links` / `markers` / `source-of-truth` / `i18n`）与 `governance:check:index:strict`（未登记 0）全绿；CI HEAD `01d68266`：Test `52419920310` / CodeQL `52419919706` / Deploy VitePress Pages `52419920392` / Publish Docker Image `52419920455` 全 success（此前 `2007ffee` 的定时 Daily Dependency Risk Audit 失败已由 `01d68266` 修复）
-   **Review Gate 结论与轮次**: 99.1.1（caomei-ui 1.9.0 升级）R1 Pass；99.1.1 补丁 1.9.1 R1 Pass + 供应链安全专项 Pass；99.2.1 R1 Pass；99.2.2 R1 Pass；99.3.1 deep 分区审计 R1 Pass；99.3.2 R1 Reject → R2 Pass；99.4 快照 R1 Pass / 文档 R1 Pass；C/D/E/F 评估 R1 Reject → R2 Pass；WebKit E2E 瞬态修复 R1 Pass；node-forge 1.6.0 安全升级 R1 Pass。证据见 `artifacts/review-gate/2026-12-2{6,8}-phase99-*` 与 `2026-12-29-node-forge-160-security-review.md`
-   **未覆盖边界**: ① 视觉 parity 82/83，`user-settings-dark` 为本机 Gravatar 不可达的既有环境缺口；② 覆盖率切片余量 31 分支（`post-distribution.ts` 11 / `use-post-editor-voice.ts` 20）为结构性 / 防御分支，`.vue` 模板分支未纳入；③ `unbound-method` 同位 `.test.ts` 320 命中 / 59 文件继续登记，千级项 `explicit-function-return-type` 1465 / `prefer-nullish-coalescing` 1419 维持 `[0]`；④ 候选 C（暗色 tint S2 + 9 档字号）需设计确认、D（性能基线与 CWV 重采）与 F（脚本误报 + 注释漂移首批）建议下一阶段优先、E（文档前门 P2）保留短期候选 #5；⑤ 1.9.0 / 1.9.1 升级记录的 `CaomeiDialog` / `CaomeiDataTable` 消费面计数口径存在事实误差（审计 warning 建议改以开标签计数复核），且「当前版本 / 当前锁定」快照基线未随升版同步，留待后续治理批次；⑥ 3 条 Dependabot major draft PR（#1229 / #1221 / #1213）未纳入本阶段，待专项评估
-   **规划正文**: [roadmap 分片](./roadmap-phases-99.md)
