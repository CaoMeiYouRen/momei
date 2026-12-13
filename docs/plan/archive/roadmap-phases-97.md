# 路线图分片：第九十七阶段

> 从 [路线图](../roadmap.md) 迁出的单阶段规划正文；完整验收与收口见 [待办归档分片](./todo-archive-phases-97.md)。

---

## 第九十七阶段：质量续航（覆盖率、语音直连修复与 i18n 收敛）（已审计归档）

-   **主题**: 质量续航（组合甲 = 候选 A + B + C）。
-   **目标**: branches 达到 ≥81.4% 的覆盖率收口；修复 `use-asr-direct` 在 `CONNECTING` 阶段 `stop()` 导致 `connect()` 悬挂；重复消息组 40 → ≥32。
-   **范围**: `server/services/ai/tts.ts` 业务分支与 TTS / ASR 守卫分支；`composables/use-asr-direct.ts` 的 `onclose` 早退 settle；admin-ad / admin-ai / admin-notifications / admin-posts / admin-settings / components 六个模块的 8 组重复文案合并与 allowlist 复核。
-   **结果**: 3/3 大条目闭环；branches 81.43%（22,969 / 28,208）、statements 91.00%；`ai/tts` 222 → 239 / 246、ASR 179 → 195 / 199；重复组 40 → 32（74 keys / 17 跨模块）；定向测试 59 例与 i18n 组件测试 46 例通过。
-   **不做**: 候选 D（切片需确认）、E（档位需设计确认）、F / G（不推荐或需用户决策）；千级 ESLint 规则；`.vue` 模板分支；`post-distribution.ts`；运行时回落与缓存策略。
-   **归档**: [todo-archive-phases-97.md](./todo-archive-phases-97.md)
