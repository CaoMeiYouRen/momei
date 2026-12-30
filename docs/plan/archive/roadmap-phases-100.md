# 路线图分片：第一百阶段

> 从 [路线图](../roadmap.md) 迁出的单阶段规划正文；完整验收与收口见 [待办归档分片](./todo-archive-phases-100.md)。

---

## 第一百阶段：性能基线刷新与治理收口（已审计归档）

-   **主题**: 性能基线刷新与治理收口（组合甲 = 候选 D + F + 可选 I-W05；2026-12-30 用户选定）。
-   **目标**: 按当前 HEAD 真实重采 CWV 桌面 / 移动基线并记录 commit / 环境 / 证据；清零脚本路径误报并清理首批注释漂移；可选收口首页文章卡片 `Read More` 通用链接文案。
-   **范围**: `.github/perf/cwv-baseline*.json` 与治理 / 性能规范 / backlog #8 同步；`scripts/ai/check-global-skills.mjs` 提示文案与 5 份文档路径误报修正；1 条 TODO + 6 条复述清理与 5 个高复杂导出函数契约注释；`components/article-card.vue` 阅读更多链接隐藏标题上下文与 28 格真实浏览器 / Lighthouse 验证。
-   **结果**: 3/3 大条目闭环：D CWV 基线真实重采（桌面 / 移动各 5 路由 × 3 次，commit `de801d05`，桌面首页 Perf 85 / LCP 1.66s / CLS 0.014、移动 97 / 1.67s / 0.014，旧 2026-11-27 / commit null 已替换；包体预算 strict Pass）；F documented-missing 1（6 文件）→ 0、comment-drift 141/1/6/176 → 136/0/0/176；I-W05 链接文案修复并 28 格 UI 验证通过、Lighthouse `link-text` 1。
-   **不做**: 候选 C（暗色 tint S2 + 9 档字号，需设计输入）/ G（repo-v1 发布切换与旧台账退役，需授权、#1237 与迁移流程）/ H（Dependabot major 逐 PR 裁定）/ E（文档前门 P2，保留短期候选 #5）不纳入；UI-W04 / W06 不纳入；不改 CWV / 包体门禁阈值、依赖、workflow、AGENTS；D3 预算调整待 owner 确认；CWV 为本地生产构建 + `DEMO_MODE` 采集，非线上 CWV。
-   **归档**: [todo-archive-phases-100.md](./todo-archive-phases-100.md)
