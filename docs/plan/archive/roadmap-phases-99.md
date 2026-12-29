# 路线图分片：第九十九阶段

> 从 [路线图](../roadmap.md) 迁出的单阶段规划正文；完整验收与收口见 [待办归档分片](./todo-archive-phases-99.md)。

---

## 第九十九阶段：质量与性能续航（已审计归档）

-   **主题**: 质量与性能续航（组合甲 = 候选 H + A + B + G；2026-12-26 用户决策卡选定）。
-   **目标**: caomei-ui 1.9.0 前置升级（H）、覆盖率 branches ≥81.6%（A）、规则债第十六批 `unbound-method` `tests/**` 切片清零（B）、视觉参考态刷新与 8 条 parity allowlist 清零（G）。
-   **范围**: `caomei-ui` `^1.8.0` → `^1.9.0`（后续补丁 1.9.1）与 `link-governance.scss` 多选宽度绕过收敛；`post-distribution.ts` / `use-post-editor-voice.ts` 切片补测；`tests/**` 50 命中 / 16 文件清零与 `strict-rule-faces` `tests/**` 断言扩面；Refresh Visual Reference 参考态重采、`reference-manifest.json` 与 `perf/parity` 预算 allowlist、偏差处置表同步。
-   **结果**: 4/4 大条目 / 7 小条目闭环：99.1 caomei-ui 1.9.0 / 1.9.1 升级与可访问名称补齐（1.9.0 升级记录 + 1.9.1 补丁与供应链豁免评估）；99.2 覆盖率同源复算与补测 41 例，branches 81.41% → **81.69%**、statements 91.04% → **91.17%**；99.3 `tests/**` `unbound-method` 50 命中 / 16 文件 → 0，`governance:check:strict-rule-faces` 新增 `tests/**` 面断言，主线 #10 回写；99.4 经用户授权触发 Refresh Visual Reference run `52317719933`，82 PNG 中 60 张更新、manifest generatedAt `2026-12-28T14:47:25.806Z`，8 条 parity allowlist 清零，parity 82 passed / 1 failed（`user-settings-dark` 本机 Gravatar 既有环境缺口）。
-   **不做**: 候选 C（暗色 tint S2 + 9 档字号，需设计确认）/ D（性能基线与 CWV 重采）/ E（文档前门 P2，保留短期候选 #5）/ F（脚本误报 + 注释漂移首批）与观察项不纳入；3 条 Dependabot major draft PR 不纳入；千级 ESLint 规则、`.vue` / `packages/*` typed 断言面、设计令牌与性能预算调整、文档前门 P2、安全 allowlist / 告警处置 / AGENTS 均不改。
-   **归档**: [todo-archive-phases-99.md](./todo-archive-phases-99.md)
