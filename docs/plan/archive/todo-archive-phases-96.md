# 待办事项归档分片：第九十六阶段

> 从 [主归档窗口](../todo-archive.md) 迁出的阶段归档块；索引见 [主归档窗口](../todo-archive.md) 与 [深度归档治理](./index.md)。

---

## 第九十六阶段：文档前门与分层（已审计归档）

> **归档块模型**: v1

-   **阶段名与时间**: 第九十六阶段 · 2026-12-13
-   **大条目清单与状态**: 1. 前门重构（3/3，[x]）；2. 指南分层与任务入口（3/3，[x]）；3. 治理、镜像与门禁同步（2/2，[x]）
-   **提交清单**: `00c8ae45`（立项/设计/规划）；`f150463f`（roadmap 四语镜像）；`231db8ff` / `837958e7`（README 五语）；`08b011d5`（首页/quick-start 五语）；`36fb774c`（侧栏/项目门户/四个 how-to/行数与时序门禁）；`f6940de1`（常用配置）；`c63f8869`（规范/features）；本提交（阶段归档）
-   **质量门结果**: `pnpm docs:build` exit 0；`docs:check:{line-count,planning-docs,archive-index,links,markers,i18n,source-of-truth}` 全绿；`governance:check:index:strict` 0 未登记；行数单测 + 时效单测 **49 例通过**；`eslint` / `typecheck` / `lint-md` 0 error；浏览器 1440 / 375 核验 nav 5 + GitHub、侧栏 4 组（项目折叠 18 项）、首页 6 用户卡片 / 内部卡片 0、`pageOverflow=0`。
-   **Review Gate 结论与轮次**: 内容/IA R1 Reject（AI 翻译/改写行为、Hexo `published` 语义）→ R2 Pass；门禁/规划/配置 R1 Reject（提交拆分、tier 标签、机检清单复述）→ R2 条件 Pass（提交后按 `git show --stat` 复核）→ R3 归档复审 Pass。
-   **未覆盖边界**: ① P2 后续切片（`check:front-door`、guide 目录迁移、翻译范围收敛）登记 backlog；② VitePress preview 对 `guide_quick-start.md.*.lean.js` 的一次 404 为非阻塞观察，页面正常渲染；③ 本阶段未推送、未触发 CI，以本地门禁与浏览器核验为证据；④ ja / ko / zh-TW 前门只做结构、链接与回退标注核对，未做母语者语义审校。
-   **规划正文**: [roadmap 分片](./roadmap-phases-96.md)
