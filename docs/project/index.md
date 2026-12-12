# 项目总览 (Project Portal)

这里是墨梅的内部文档入口：规划、规范、设计、回归与审计记录都在此分区。面向博主与自部署者的使用文档见[快速开始](../guide/quick-start.md)；本区内容主要服务贡献者、维护者与 AI Agent。

> 内部文档继续公开，用于保留审计可追溯性；文档首页与顶部导航只保留用户入口。新增内部文档时，请同时更新对应索引。

## 规划

- [项目路线图](../plan/roadmap.md)：阶段摘要与索引。
- [待办事项](../plan/todo.md)：当前阶段的执行面。
- [长期规划与积压](../plan/backlog.md)：短期候选、周期回归入口与待跟踪项。
- [待办归档](../plan/todo-archive.md)：历史阶段索引。
- [归档治理](../plan/archive/index.md)：文档职责、阈值与分片策略。
- [项目规划规范](../standards/planning.md)、[规划文档模型 v1](../standards/planning-docs.md)：阶段准入、容量与归档口径。

## 规范

- [开发规范](../standards/development.md)：技术栈、代码生成准则、构建与依赖陷阱。
- [AI 协作规范](../standards/ai-collaboration.md)：PDTFC+ 流程、角色交接与 Review Gate。
- [AI 资产治理规范](../standards/ai-governance.md)：skills / agents 的生命周期与镜像规则。
- [API 规范](../standards/api.md)：响应格式、状态码与校验。
- [测试规范](../standards/testing.md)：Vitest、E2E、视觉回归与覆盖率。
- [安全规范](../standards/security.md)：鉴权、权限、告警门禁与终端安全。
- [文档规范](../standards/documentation.md)：目录、写作、翻译与事实源。
- [性能规范](../standards/performance.md)：包体预算、CWV 与性能采样。
- [Git 工作流规范](../standards/git.md)：分支、提交、推送授权与协作边界。
- [审计执行规范](../standards/audit.md)：审计节奏、证据与发版门禁。

## 设计

- [UI 设计](../design/ui.md)、[界面自检清单](../design/ui-review-checklist.md)
- [API 设计](../design/api.md)、[数据库设计](../design/database.md)
- [模块总设计索引](../design/modules/index.md)
- [专项设计与治理索引](../design/governance/index.md)

## 回归与审计

- [回归记录管理与当前窗口](../reports/regression/index.md)
- [审计记录索引](../reports/audit/index.md)、[审计状态](../reports/audit/audit-status.json)
- [最近一次 UI 基线](../reports/audit/2026-12-04-ui-baseline.md)

## 参与贡献

- [贡献指南](https://github.com/CaoMeiYouRen/momei/blob/master/CONTRIBUTING.md)
- [安全政策](https://github.com/CaoMeiYouRen/momei/blob/master/SECURITY.md)
- [行为准则](https://github.com/CaoMeiYouRen/momei/blob/master/CODE_OF_CONDUCT.md)
- [更新日志](https://github.com/CaoMeiYouRen/momei/blob/master/CHANGELOG.md)
- [AGENTS.md](https://github.com/CaoMeiYouRen/momei/blob/master/AGENTS.md)：项目级 AI 行为准则与角色矩阵。
- [AI 协同开发](../guide/ai-development.md)：人类开发者如何指挥 AI 代理。
- [开发指南](../guide/development.md)：本地环境、常用命令与规范摘要。
- [翻译治理与贡献流程](../guide/translation-governance.md)：locale 就绪度、freshness 与文案边界。
- [外部 Skills 准入清单](../standards/external-skills-intake.md)

## 维护约定

文档归属、规划摘要、翻译同步与前门卡片规则以[文档规范](../standards/documentation.md)与[文档前门与分层设计](../design/governance/2026-12-13-docs-front-door.md)为单点；本页只负责内部文档索引，不复述具体条款。
