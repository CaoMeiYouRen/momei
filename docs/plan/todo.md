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

**第九十六阶段：文档前门与分层（进行中）**

- 立项：2026-12-13；组合戊（候选 H）；上游 [issue #1178](https://github.com/CaoMeiYouRen/momei/issues/1178)；设计工件见 [文档前门与分层设计](../design/governance/2026-12-13-docs-front-door.md)。
- 容量基线：3 大条目 / 8 小条目 / 计划 9 commits；执行顺序 96.1 → 96.2 → 96.3。本阶段按前门 / 分层 / 门禁三段切片，故 3 项大条目。
- 提交拆分（满足单 commit ≤10 文件 / ≤800 新增行）：C1 规划/设计 7 文件；C2 roadmap 4 语镜像 4；C3a README 3；C3b README 2；C4 首页 + quick-start 10；C5 侧栏/项目门户/4 how-to + 行数/时效门禁 10；C6 variables + 4 语镜像 5；C7 features/documentation + 7 语镜像 9；C8 阶段归档 + roadmap 4 语镜像 10。源页面与其镜像同批，避免 freshness 红灯。
- 不做范围：物理迁移内部文档；移动 guide 三页；新增 `check:front-door` 脚本；批量标 `source-only`；改博客运行时、部署配置、数据库或 i18n 键。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 96.1 前门重构 | 0/3 | 进行中 | 待提交 | — | 3 → — |
| 96.2 指南分层与任务入口 | 0/3 | 进行中 | 待提交 | — | 2 → — |
| 96.3 治理、镜像与门禁同步 | 0/2 | 进行中 | 待提交 | — | 4 → — |

- [ ] **96.1 前门重构**
    - **目标**: README、文档首页、quick-start 与 root 导航只服务评估者 / 部署者 / 贡献者，内部入口退出前门。
    - **优先级**: P0。
    - **范围**: `README.md` 与 4 语镜像；`docs/index.md` 与 4 语镜像；`docs/guide/quick-start.md` 与 4 语镜像；root 导航 5 项 + GitHub。
    - **验收标准**: README ≤180 行且快速开始 / 部署命令在前 80 行；首页 ≤80 行、主按钮指向快速开始、三条路径、内部卡片 0；quick-start ≤120 行且首代码块 ≤25；root 导航无翻译治理 / API 设计一级入口。证据落点：`docs:check:line-count`、`docs:build`、浏览器截图。
    - **不做什么**: 不改 guide 其余页面正文；不移动文件；不改其他 locale 导航。
    - **依赖**: 无。
    - **交付物**: 前门 5 个 README、5 语首页、5 语 quick-start、root nav 配置。
    - **风险**: 修剪后信息不足；保留一行技术栈指针、文档站入口与在线 Demo，细节回链 `docs/`。
    - [ ] 96.1.1 README 5 语收敛到门户摘要（目标：门户摘要；验收：≤180 行、快速开始 / 部署前 80 行；交付物：5 个 README；依赖：无）
    - [ ] 96.1.2 文档首页 5 语改为三条路径（目标：用户前门；验收：≤80 行、内部卡片 0；交付物：5 语首页；依赖：96.1.1 的门户口径）
    - [ ] 96.1.3 quick-start 5 语压缩并调整 root 导航（目标：最小可运行路径；验收：≤120 行、首代码块 ≤25、nav 5 项 + GitHub；交付物：5 语 quick-start + config nav；依赖：无）
- [ ] **96.2 指南分层与任务入口**
    - **目标**: guide 侧栏拆为使用 / 开发 / 参考，内部文档收进折叠「项目」；补五个 top task 入口。
    - **优先级**: P1。
    - **范围**: root 侧栏；`docs/project/index.md`；新增 `authoring` / `ai-translation` / `hexo-migration` / `troubleshooting`；`variables.md` 常用配置段；`legal-templates` 入参考组；修正 `features.md` 的 PrimeVue 陈述。
    - **验收标准**: 侧栏 4 组且治理文档不在使用 / 开发组；项目门户可达规划 / 规范 / 设计 / 报告；四个 how-to 覆盖部署、配置、写文章/发布、AI 翻译、Hexo 迁移；排障覆盖部署失败、数据库、`AUTH_SECRET`。证据落点：`docs:check:links`、浏览器核验。
    - **不做什么**: 不移动 guide 文件；不重写 177 篇设计文档；不新增独立配置页。
    - **依赖**: 96.1 的导航骨架。
    - **交付物**: 侧栏配置、项目门户、4 个 how-to、`variables` 常用配置段。
    - **风险**: 新页面写成宣传稿或重复事实源；每页只保留任务步骤 + 回链，完整映射 / 设计仍在原单点。
    - [ ] 96.2.1 root 侧栏重分组并新增项目入口（目标：使用 / 开发 / 参考 / 项目；验收：4 组、项目折叠、18 项；交付物：config sidebar + 项目门户；依赖：96.1.3 的 nav 骨架）
    - [ ] 96.2.2 新增 4 个任务型 how-to（目标：top task 入口；验收：部署 / 配置 / 写文章 / AI 翻译 / Hexo 迁移 / 排障可达、事实与代码一致；交付物：4 个 guide 页；依赖：96.2.1 的侧栏）
    - [ ] 96.2.3 补配置入口、法律模板导航与 PrimeVue 陈述修正（目标：参考组完整；验收：variables 常用配置、legal-templates 入参考、features 无 PrimeVue；交付物：variables / features / config；依赖：无）
- [ ] **96.3 治理、镜像与门禁同步**
    - **目标**: 前门口径可机检、受影响的翻译镜像同批同步，规划文档与治理索引可追溯。
    - **优先级**: P1。
    - **范围**: `documentation.md` 前门口径；`check-line-count` 阈值与 `docs/index.md` / `docs/project/index.md` 目标；4 语首页 / quick-start / variables / features / roadmap 镜像；3 语 `documentation.md` 镜像；`roadmap` / `todo` / `archive/index.md` / `backlog` 指针。
    - **验收标准**: `docs:build`、`source-of-truth`、`line-count`、`links`、`markers`、`planning-docs`、`i18n`、`lint-md`、`governance:check:index:strict` 全绿；镜像 `last_sync` 与源提交日一致；`archive-index` 行数自述与实际一致。
    - **不做什么**: 不放宽 `source-of-truth`；不新增 front-door 脚本；不批量标 `source-only`。
    - **依赖**: 96.1 / 96.2 的最终行数与新增文件。
    - **交付物**: 规范口径、阈值、镜像、规划文档与治理索引同步。
    - **风险**: 镜像 freshness 联动面大；按「源页面 → 镜像 → 门禁」顺序逐项跑，避免中间态判红。
    - [ ] 96.3.1 文档规范与行数门禁同步（目标：前门口径可机检；验收：tier 标签与脚本一致、检测面单点、阈值含四语镜像与 how-to；交付物：documentation.md + check-line-count + tests；依赖：96.1 / 96.2 的最终文件）
    - [ ] 96.3.2 翻译镜像、规划文档与治理索引同步（目标：freshness 与规划可追溯；验收：23 个镜像 last_sync、archive-index 自述一致、治理索引 0 未登记；交付物：镜像 + roadmap/todo/backlog/archive + 治理文档；依赖：96.3.1 的口径）

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
