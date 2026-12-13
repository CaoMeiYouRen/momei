# 待办事项归档分片：第九十七阶段

> 从 [主归档窗口](../todo-archive.md) 迁出的阶段归档块；索引见 [主归档窗口](../todo-archive.md) 与 [深度归档治理](./index.md)。

---

## 第九十七阶段：质量续航（覆盖率、语音直连修复与 i18n 收敛）（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十七阶段 · 2026-12-13
-   **大条目清单与状态**: 1. 覆盖率有效性收口（2/2，[x]）；2. ASR 直连 CONNECTING 悬挂修复（1/1，[x]）；3. 国际化重复组第四轮（1/1，[x]）
-   **提交清单**: `5c1b06ba`（立项）；`3010a0ac`（97.2）；`13919a3d`（97.1）；`a4a9da58` / `7dc40c93` / `84a5861f` / `c07d124f` / `ad82063e` / `5d33e637`（97.3 六个模块）；`cb832c89`（allowlist 复核）；`b80b167b` / `b3124346`（归档两批）；`311d0b6c`（跟踪登记）
-   **质量门结果**: `pnpm lint` 0 error（9 条既有 warning 不变）；`pnpm typecheck` exit 0；干净全量 `pnpm test:coverage` **713 文件 / 6,874 例（+1 跳过）EXIT 0**，branches **81.43%**（22,969 / 28,208，目标 ≥81.4% 达成；显示四舍五入，vitest 文本按截断为 81.42%）、statements **91.00%**（37,290 / 40,980）、functions 88.43%；`i18n:audit:duplicates:gate` **32 组 / 74 keys**、`i18n:check-sync` 五语一致、`i18n:audit:missing` 0；`docs:check:{line-count,planning-docs,archive-index,links,markers,i18n,source-of-truth}` 全绿；`governance:check:index:strict` 0 未登记。
-   **Review Gate 结论与轮次**: 97.1 R1 Reject（回落标识与定时器守卫断言恒真）→ R2 Pass；97.2 R1 Pass（调用方取消回落登记 warning）；97.3 R1 Reject（`columns.type` 被误删导致原始 key）→ R2 Pass；归档块 R1 审核通过。证据见 `artifacts/review-gate/2026-12-13-phase97-item{1,2,3}-*.md`。
-   **未覆盖边界**: ① `use-asr-direct` 取消后调用方 `use-post-editor-voice` 在卸载竞态下仍可能回退代理 WS（R1 warning，已登记 backlog 待跟踪）；② `.vue` 模板分支与 `server/services/post-distribution.ts` 未纳入本阶段；③ `ai/tts` 余 7 / TTS 直连 24 / ASR 4 为结构性或迟到守卫分支；④ `/admin/notifications` 未做浏览器级渲染核验（组件测试已断言 key 解析）。完整覆盖率复算见 [95.3 缺口记录](../../design/governance/2026-12-09-phase95-coverage-gap.md) §6。
-   **规划正文**: [roadmap 分片](./roadmap-phases-97.md)
