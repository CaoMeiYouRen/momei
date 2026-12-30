# 待办事项归档分片：第一百阶段

> 从 [主归档窗口](../todo-archive.md) 迁出的阶段归档块；索引见 [主归档窗口](../todo-archive.md) 与 [深度归档治理](./index.md)。

---

## 第一百阶段：性能基线刷新与治理收口（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第一百阶段 · 2026-12-30 ~ 2026-12-30（2026-12-30 用户选定组合甲 D + F（可选 I-W05）后执行；同日审计归档）
-   **大条目清单与状态**: 1. D 性能基线与 CWV 重采（D1/D2，[x]）；2. F 脚本路径误报与注释漂移首批（F1/F2，[x]）；3. I-W05 首页文章卡片「阅读更多」链接文案（可选，[x]）——共 3 大条目闭环
-   **提交清单**: 规划评估 `4d17d654`；F1 `9f0ff853`（脚本路径误报 / 文档）；F2a `5d3dc886`（1 TODO + 6 复述 + 3 契约注释）；F2b `92abac21`（2 契约注释 + F 记录 / backlog 基线 / 索引）；I-W05 `de801d05`（article-card 隐藏标题上下文 + UI 记录）；D `ebada3af`（CWV 桌面 / 移动基线重采 + 记录 / performance.md / backlog #8）；归档提交见同级收口批次
-   **质量门结果**: `pnpm lint` 0 error（既有 warning 不变）；`pnpm lint:css` / `pnpm typecheck` / `pnpm test`（716 文件通过 + 1 跳过 / 6,960 例通过 + 1 跳过）EXIT 0；`pnpm build` EXIT 0（Nitro 86.95 MB）；`test:perf:budget:strict` Pass（`coreEntryJs` 254.31 / 310KB、`maxAsync` 92.83 / 100KB、`maxShared` 183.49 / 192KB、`keyCss` 27.78 / 32KB、`prIncrement` −40.12 / 20KB）；CWV 基线重采（桌面 / 移动 5 路由 × 3 次，commit `de801d05`、Node v26.15.0、`DEMO_MODE=true` / `TEST_MODE=false`；桌面首页 Perf 85 / LCP 1.66s / CLS 0.014，移动 97 / 1.67s / 0.014；`evaluateCwvGate` 新基线通过）；F `governance:check:scripts` documented-missing 1（6 文件）→ 0、`comment-drift` 141/1/6/176 → 136/0/0/176；I-W05 28 格真实浏览器（zh-CN / en-US × light / dark × 320/375/390/768/1024/1440/1920）通过、Lighthouse `link-text` 1；`governance:check:index:strict`（95 文档 / 93 已索引 / 未登记 0）与 docs 门禁（links / line-count / markers / planning-docs / source-of-truth / i18n）全绿；`lint-md` 通过
-   **Review Gate 结论与轮次**: F1 R1 Pass；F2a R1 Pass；F2b R1 Pass；I-W05 R1 Pass；D R1 Reject → R2 Pass；归档文档 R1 Pass；证据见 `artifacts/review-gate/2026-12-30-{f1-script-path,f2a-comment-cleanup,f2b-docs-comment-sync,i-w05-read-more,d-cwv-refresh}-review.md`、`artifacts/review-gate/2026-12-30-cwv-refresh/` 与 `artifacts/ui-audit/2026-12-30-i-w05/`
-   **未覆盖边界**: ① 候选 C（暗色 tint S2 + 9 档字号）需用户 / 设计输入，未启动；② 候选 G（dependfix repo-v1 发布切换与旧台账退役）需用户授权、PR #1237 与迁移 PR / 等价双跑 / 审计元数据，未启动（旧双台账仍为发布权威）；③ 候选 H（6 个 Dependabot major PR）待逐 PR 裁定，未启动；④ 候选 E（文档前门 P2）维持短期候选 #5，未启动；⑤ UI-W04（全局 muted 对比度 4.49:1）与 UI-W06（首页 CLS / `llms.txt`）未启动；⑥ F 残余 136 高复杂缺注释 / 176 漂移；⑦ 移动 `article-detail` TBT 424ms 为环境水位、320 既有 12px 横向溢出为观察项；CWV 为本地生产构建 + `DEMO_MODE` 采集，非线上 CWV；⑧ 本轮未改门禁阈值 / 依赖 / workflow / AGENTS
-   **规划正文**: [roadmap 分片](./roadmap-phases-100.md)
