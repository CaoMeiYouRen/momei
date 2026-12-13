# 墨梅博客 待办事项（Todo List）

本文档列出了当前阶段需要完成的具体任务。所有任务应围绕 [项目计划](./roadmap.md) 展开，并遵循 [项目规划规范](../standards/planning.md) 进行评估与执行。

**历史任务归档**: [待办事项归档](./todo-archive.md)

> **说明**: 长期规划与积压项已统一迁移至 [backlog.md](./backlog.md) 文档。
> 待办事项仅包含当前阶段的具体实施任务，新功能需求请直接在 [backlog.md](./backlog.md) 中添加。

## 状态说明

- [ ] 待办（Todo）
- [x] 已完成（Done）
- [-] 已取消（Cancelled）

> 进度表状态另按 [规划文档模型 v1](../standards/planning-docs.md) 的四值口径：`未开始` / `进行中` / `已闭环` / `已阻塞`。

---

## 当前进行中阶段

**第九十七阶段：质量续航（覆盖率、语音直连修复与 i18n 收敛）（进行中）**

- 立项：2026-12-13；组合甲（候选 A + B + C）；候选评估与组合建议见 [第九十六阶段候选草案](../design/governance/2026-12-10-phase96-candidates.md) §二 / §三。
- 容量基线：3 大条目 / 4 小条目 / 计划 7-9 commits；执行顺序 97.2 → 97.1 → 97.3。
- 提交拆分（单 commit ≤10 文件 / ≤800 新增行）：C1 规划（todo / roadmap / backlog-long-term / 4 语 roadmap 镜像）；C2 ASR 悬挂修复 + 用例；C3 守卫分支补测；C4-C5 `ai/tts` 业务分支补测与覆盖率收口记录；C6-C7 i18n 收敛；C8 阶段归档 + 4 语镜像。
- 不做范围：候选 D（切片需用户确认）、E（档位需设计确认）、F / G（不推荐 / 需用户决策）；千级 ESLint 规则；`.vue` 模板分支；`server/services/post-distribution.ts`；不改运行时回落与缓存策略。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 97.1 覆盖率有效性收口 | 2/2 | 已闭环 | 待提交 | R1 Reject → R2 Pass | 3 → 2 |
| 97.2 ASR 直连 CONNECTING 悬挂修复 | 1/1 | 已闭环 | 待提交 | R1 Pass | 1 → 1 |
| 97.3 国际化重复组第四轮 | 1/1 | 已闭环 | 待提交 | R1 Reject → R2 Pass | 2 → 7 |

- [x] **97.1 覆盖率有效性收口**
    - **目标**: branches 达到 ≥81.4%（按当次分母重算），statements 不低于 90.96%，新增用例覆盖真实失败 / 边界路径。
    - **优先级**: P0。
    - **范围**: `server/services/ai/tts.ts` 未覆盖业务分支 37 条（计费回滚 / podcast 检查点 / 成本估算兜底）；`use-tts-volcengine-direct` / `use-asr-direct` 守卫型未覆盖分支（97.2 修复后重算实测）。
    - **验收标准**: 干净全量 `pnpm test:coverage` EXIT 0；branches ≥81.4%、statements ≥90.96%；不新增 `.skip` / `c8 ignore`，不放宽阈值，不补恒真断言；未覆盖余量写回 [95.3 缺口记录](../design/governance/2026-12-09-phase95-coverage-gap.md)。证据落点：`coverage/coverage-final.json` 复算脚本 + 全量日志。
    - **不做什么**: 不补 `.vue` 模板分支；不为数字铺量 `scripts/**`；不纳入 `post-distribution.ts`。
    - **依赖**: 97.2 的 ASR 早退语义（同一文件，先修复后补测）。
    - **交付物**: `server/services/ai/tts.test.ts` 扩充；TTS / ASR 守卫分支用例；覆盖率复算记录。
    - **风险**: 为凑分支写「能跑到但无断言价值」的用例；坚持失败 / 边界优先，未达目标按 kill-switch 保留基线并回写 backlog。
    - [x] 97.1.1 `ai/tts` 业务分支补测（目标：37 条业务分支；验收：计费回滚 / 检查点 / 成本兜底有断言、定向测试通过；交付物：`tts.test.ts` 用例；依赖：无）
    - [x] 97.1.2 TTS / ASR 守卫分支补测与全量复算（目标：守卫型分支 + 全量 ≥81.4%；验收：迟到事件 / 关闭竞态有断言、干净全量 EXIT 0；交付物：定向用例 + 复算记录；依赖：97.2 修复）
- [x] **97.2 ASR 直连 CONNECTING 悬挂修复**
    - **目标**: `stop()` 在 socket `CONNECTING` 阶段令 `connect()` 立即 reject，迟到事件不触发重连，`use-post-editor-voice` 的 `await connect()` 不再悬挂。
    - **优先级**: P0。
    - **范围**: `composables/use-asr-direct.ts` 的 `onopen` / `onerror` / `onclose` 早退分支与 settle 守卫；`use-asr-direct.branches.test.ts` 的已知边界用例。
    - **验收标准**: 新增用例覆盖「CONNECTING 中 stop → connect 立即 reject 且不重连」「OPEN 后 stop → 仍按 800ms 延迟关闭」；`pnpm exec vitest run composables/use-asr-direct*` 通过；`pnpm typecheck` / `pnpm lint` 0 error；不引入 `any` / `ts-ignore`。证据落点：定向测试日志 + 测试断言行。
    - **不做什么**: 不重构直连状态机；不改服务端回落策略；不与覆盖率补测混在同一提交。
    - **依赖**: 无。
    - **交付物**: composable 早退分支修复 + 2 个定向用例。
    - **风险**: 早退 reject 可能吞掉真实连接错误的归因；只在 `!settled` 时 reject，`ws === socket` 的正常路径语义不变。
    - [x] 97.2.1 CONNECTING stop 悬挂修复与用例（目标：connect 立即 reject；验收：上述两条语义 + 定向测试通过；交付物：`use-asr-direct.ts` + 测试；依赖：无）
- [x] **97.3 国际化重复组第四轮**
    - **目标**: `i18n:audit:duplicates` 重复组 40 → ≥32（收敛 ≥8 组），同步五语与 allowlist。
    - **优先级**: P1。
    - **范围**: 模块内对象语义一致的字段（如 `admin-settings` 的 `listmonk_access_token` / `memos_access_token`）；`scripts/i18n/duplicate-group-allowlist.json` 复核。
    - **验收标准**: `i18n:audit:duplicates:gate` 通过且无失效 allowlist；`i18n:check-sync` 五语一致；`i18n:audit:missing` 保持 0；跨模块 key 合并前确认目标路由加载该模块。证据落点：审计脚本输出 + 复核日期。
    - **不做什么**: 不强行合并跨模块对象语义；不为降组数破坏既有 key 语义。
    - **依赖**: 无。
    - **交付物**: 五语 locale 调整、allowlist 复核、重复组记录。
    - **风险**: 语义判断与五语同步成本；逐组核对模块归属与路由加载面。
    - [x] 97.3.1 收敛 ≥8 组并同步五语与 allowlist（目标：≤32 组；验收：gate / sync / missing 三项通过；交付物：locale + allowlist；依赖：无）

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
