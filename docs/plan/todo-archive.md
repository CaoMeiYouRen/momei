# 墨梅博客 待办事项归档 (Todo Archive)

本文件是**待办归档的唯一索引**：只保留阶段 → 归档分片的映射与归档规则，不保留任何阶段正文。完整验收标准、收口记录与 Review Gate 结论一律落在 `docs/plan/archive/todo-archive-phases-*.md`。

## 深度归档索引

> 索引表按阶段倒序；`归档日期` 取分片首次入库日期。新增分片必须匹配 `todo-archive-phases-<起>[-<止>].md`，并同步登记本表与 [archive/index.md](./archive/index.md)。行数与分片数自述见 [archive/index.md §2](./archive/index.md)，本文件不复述数字。

| 阶段 | 主题 | 归档文件 | 归档日期 |
| :--- | :--- | :--- | :--- |
| 100 | 性能基线刷新与治理收口：CWV 基线重采、脚本误报与注释漂移、首页链接文案 | [todo-archive-phases-100.md](./archive/todo-archive-phases-100.md) | 2026-12-30 |
| 99 | 质量与性能续航：caomei-ui 1.9.x 升级、覆盖率 ≥81.6%、`unbound-method` tests 切片与视觉参考态刷新 | [todo-archive-phases-99.md](./archive/todo-archive-phases-99.md) | 2026-12-29 |
| 98 | 治理续航：规则债第十五批、组件库消费对齐、UI 非字阶与文档门禁 | [todo-archive-phases-98.md](./archive/todo-archive-phases-98.md) | 2026-12-15 |
| 97 | 质量续航：覆盖率收口、ASR 直连悬挂修复与重复消息组收敛 | [todo-archive-phases-97.md](./archive/todo-archive-phases-97.md) | 2026-12-13 |
| 96 | 文档前门与分层：README / 首页 / quick-start 五语收敛、指南分层与项目门户 | [todo-archive-phases-96.md](./archive/todo-archive-phases-96.md) | 2026-12-13 |
| 81-95 | 质量滚动治理 IX–XIV：规则债、覆盖率有效性、UI 与 i18n 收口 | [todo-archive-phases-81-95.md](./archive/todo-archive-phases-81-95.md) | 2026-12-10 |
| 71-80 | PrimeVue 全量迁移收尾、门禁硬化与功能收口 | [todo-archive-phases-71-80.md](./archive/todo-archive-phases-71-80.md) | 2026-12-10 |
| 70 | PrimeVue → caomei-ui 迁移（四）与 GA 升级 | [todo-archive-phases-70.md](./archive/todo-archive-phases-70.md) | 2026-12-04 |
| 69 | PrimeVue → caomei-ui 迁移（三）与内建文案 locale 接线 | [todo-archive-phases-69.md](./archive/todo-archive-phases-69.md) | 2026-11-15 |
| 65-68 | 编辑器续航、覆盖率攻坚与 caomei-ui 迁移（一）（二） | [todo-archive-phases-65-68.md](./archive/todo-archive-phases-65-68.md) | 2026-11-14 |
| 64 | 设置 UI Phase 2 与治理续航 | [todo-archive-phases-64.md](./archive/todo-archive-phases-64.md) | 2026-11-05 |
| 61-63 | AI 编辑增强、迁移适配扩展与设置 UI 盘点 | [todo-archive-phases-61-63.md](./archive/todo-archive-phases-61-63.md) | 2026-09-25 |
| 58-60 | HTTP MCP、AI 编辑增强与代码质量治理 | [todo-archive-phases-58-60.md](./archive/todo-archive-phases-58-60.md) | 2026-08-13 |
| 52-57 | 缓存架构、CLI/MCP 复用与迁移体验 | [todo-archive-phases-52-57.md](./archive/todo-archive-phases-52-57.md) | 2026-07-24 |
| 50-51 | PWA 启用、边界收敛与治理增压 | [todo-archive-phases-50-51.md](./archive/todo-archive-phases-50-51.md) | 2026-07-24 |
| 46-49 | 隐私部署、接口契约与深度治理 | [todo-archive-phases-46-49.md](./archive/todo-archive-phases-46-49.md) | 2026-07-22 |
| 42-45 | AI 深化、友链生态、隐私闭环与文档治理 | [todo-archive-phases-42-45.md](./archive/todo-archive-phases-42-45.md) | 2026-07-07 |
| 32-41 | 内容资产化、性能、Postgres 与 TypeORM 前置治理 | [todo-archive-phases-32-41.md](./archive/todo-archive-phases-32-41.md) | 2026-06-14 |
| 25-31 | 部署体验、数据库流量、国际化与认证预研 | [todo-archive-phases-25-31.md](./archive/todo-archive-phases-25-31.md) | 2026-05-18 |
| 22-24 | 质量有效性、社交 / AI 优化与回归执行 | [todo-archive-phases-22-24.md](./archive/todo-archive-phases-22-24.md) | 2026-04-28 |
| 11-21 | 迁移治理、内容编排与质量门禁闭环 | [todo-archive-phases-11-21.md](./archive/todo-archive-phases-11-21.md) | 2026-04-28 |
| 01-10 | MVP 到生态深化与通知闭环 | [todo-archive-phases-01-10.md](./archive/todo-archive-phases-01-10.md) | 2026-04-28 |

## 归档规则

- 新增归档块按 [规划文档模型 v1](../standards/planning-docs.md) 的 6 项必填字段写入对应分片；**本文件不再收录归档块正文**，只登记分片。
- 分片按阶段区间组织；单个阶段收口时若无法并入既有分片，创建 `todo-archive-phases-<阶段号>.md` 并同步本表与 [深度归档治理](./archive/index.md)。
- 需要回看某阶段的执行正文时，先在本表定位分片，再在分片内按 `## 第…阶段` 标题检索；`roadmap.md` 的摘要表提供同一条目的阶段号与主题。
- 归档治理的阈值、分片策略与基线数字见 [archive/index.md](./archive/index.md)，本文件不重复。

## 相关文档

- [项目计划](./roadmap.md)
- [当前待办](./todo.md)
- [长期规划与积压项](./backlog.md)
- [深度归档治理](./archive/index.md)
- [项目规划规范](../standards/planning.md)
