# 文档前门与分层设计（momei 试点）

> **状态**: 第九十六阶段设计工件（2026-12-13 立项）。上游来源：[issue #1178](https://github.com/CaoMeiYouRen/momei/issues/1178) 与 [cmyr-skills-agents 提案](https://github.com/CaoMeiYouRen/cmyr-skills-agents/blob/a0a3ddc/docs/proposals/2026-12-13-momei-docs-front-door.md)。
> **事实源**: 前门页面合同、阈值与门禁接线以本文档 + `scripts/docs/check-line-count.mjs` 为单点；文档写作口径仍以[文档规范](../../standards/documentation.md)为准。

## 1. 问题与读数

文档总量足够，但同一套站点同时服务博主、自部署者、贡献者、维护者与 AI Agent，前门被内部文档稀释。2026-12-13 核验读数（与提案一致）：

| 指标 | 读数 |
| :--- | :--- |
| `docs` 总量 | 390 篇 / 57,710 行 |
| `docs/guide` | 10 篇 / 1,504 行 |
| `docs/design` | 177 篇 / 26,716 行 |
| `docs/plan` | 67 篇 / 10,907 行 |
| `docs/reports` | 51 篇 / 8,641 行 |
| `README.md` / `docs/index.md` / `quick-start.md` | 278 / 66 / 145 行 |
| 首页卡片 | 16 张，其中 10 张为内部文档 |
| 顶部导航 / 侧栏 | 6 项 / 8 组 |

## 2. 决策

1. **两个平面按信息架构分层，不做物理分离**：单一 VitePress 构建；人类前门（README、首页、使用/开发/参考）与项目治理（项目、规范、设计、报告）分区。内部文档继续公开，保留审计可追溯性；不迁移到私有目录。
2. **内部文档降级到「项目」**：首页移除内部卡片，侧栏把规划、规范、设计、报告收进折叠的「项目」组；新增 `docs/project/index.md` 作为项目入口。
3. **前门只服务三类读者**：评估者、部署者/博主、贡献者。前门页面不再承担路线图、规范、治理索引的导航职责。
4. **guide 只重分组，不移动文件**：本阶段保留现有路径，侧栏拆为「使用 / 开发 / 参考」；目录迁移（`docs/development/`）需要链接、镜像、rewrite 与 stub 联动，留作 P2 独立切片。
5. **新增任务型入口，不新增重复事实源**：写文章与发布、AI 翻译、从 Hexo 迁移、排障四个 how-to；配置入口放在 `variables.md` 顶部的「常用配置」段，完整映射表仍是单点。

## 3. 前门页面合同

> 行数口径统一取 `docs:check:line-count`（等于 `wc -l + 1`，含文件尾空行）；阈值以 `scripts/docs/check-line-count.mjs` 为单点。

| 页面 | 合同 |
| :--- | :--- |
| `README.md` + 4 语镜像 | warning ≤180 行，error >240；不保留「技术栈 / 项目结构 / AI 协同开发」一级章节；快速开始与部署命令在前 80 行内；技术栈只留一行指针 |
| `docs/index.md` + 4 语镜像 | warning ≤80 行，error >120；主按钮指向快速开始；包含「评估 / 部署 / 贡献」三条路径；不出现项目规划、待办、规范、设计、治理卡片 |
| `docs/guide/quick-start.md` + 4 语镜像 | warning ≤120 行，error >160；第一个代码块在前 25 行内；只看这一页能完成本地启动或一种部署 |
| `docs/project/index.md` | warning ≤90 行，error >130；只做内部文档索引，不承接规范或设计正文 |
| root 顶部导航 | 5 项 + GitHub：首页 / 快速开始 / 部署指南 / 功能特性 / 项目；翻译治理、API 设计不再是一级导航 |
| root 侧栏 | 4 组：使用 / 开发 / 参考 / 项目；治理文档、规划、规范、设计、报告只在「项目」组出现 |

## 4. 分层模型

| 组 | 内容 |
| :--- | :--- |
| 使用 | 快速开始、部署指南、功能特性、增强包、写文章与发布、AI 翻译、从 Hexo 迁移、排障 |
| 开发 | 开发指南、AI 协同开发、翻译治理与贡献流程 |
| 参考 | 环境与系统设置、方案对比、法律协议模板 |
| 项目（折叠，18 项） | 项目总览、路线图、待办、待办归档、回归记录、审计记录、开发规范、AI 协作规范、规划规范、API 规范、测试规范、安全规范、文档规范、UI 设计、API 设计、数据库设计、功能模块、专项设计与治理 |

## 5. 门禁接线

- `docs:check:line-count` 新增 `docs/index.md` / `docs/project/index.md`、4 语 `index.md` 与 4 语 `guide/quick-start.md` 目标，并收紧 README（180/240）与 quick-start（120/160）阈值；对应测试锁定四语镜像与 4 个 how-to 阈值。
- `docs:check:source-of-truth` 不放宽判定语义；仅为新增 4 个 how-to 在 4 语登记 `summary-sync`，使后续补镜像时无需再改 tier 表；改动源页面仍必须同批同步全部已有镜像的 `last_sync` 与对应段落。
- `check:front-door`（结构、首代码块、内部卡片、导航内部直链）列为 P2 候选，不在本阶段新增脚本；触发条件为前门回归 ≥1 次或下一阶段有容量。
- `docs:build` 继续串联 i18n / line-count / planning-docs / links / markers；不把 source-of-truth 塞进 `docs:dev`。

## 6. 验收

- 前门行数、首代码块、导航与侧栏结构按 §3 机检或人工核验；5 个 README 与 4 语首页 / quick-start 同批收敛。
- `docs/project/index.md` 就绪；首页不再出现内部卡片；`legal-templates` 进入参考组。
- 四个 how-to 覆盖部署、配置、写文章/发布、AI 翻译、从 Hexo 迁移五个 top task；排障至少覆盖部署失败、数据库、`AUTH_SECRET`。
- `pnpm docs:build`、`docs:check:source-of-truth`、`docs:check:line-count`、`docs:check:links`、`docs:check:markers`、`docs:check:planning-docs`、`docs:check:i18n`、`lint-md`、`governance:check:index:strict` 全绿；首页 / 导航 / quick-start 在 1440 与 375 视口完成浏览器核验。

## 7. 不做与回滚

- 不做：物理迁移内部文档；移动 guide 三页；新增 `check:front-door` 脚本；把 ja/ko/zh-TW 内部文档批量标 `source-only`；改博客运行时、部署配置、数据库或 i18n 键。

### 7.1 回滚

1. 源页面 + 对应镜像成对 revert：README 5 语、首页 5 语、quick-start 5 语、variables / features / roadmap / documentation 及其镜像。
2. `docs/.vitepress/config.ts` 恢复旧 nav（6 项 + 关于）与旧 sidebar（8 组）。
3. `scripts/docs/check-line-count.mjs` 与测试恢复旧阈值（README 300/400、quick-start 165/230），移除 `FRONT_DOOR_TARGETS` 与新增 guide 目标。
4. 删除未发布新页面：`docs/project/index.md`、4 个 how-to、文档前门设计工件；治理索引删除对应条目。
5. 复跑 `docs:build`、`docs:check:source-of-truth`、`docs:check:line-count`、`docs:check:archive-index` 与 `governance:check:index:strict`；确认无更严阈值残留、无 source-of-truth 红灯。

## 8. 后续切片（P2）

1. `check:front-door` / `check:human-docs` 的脚本、测试与接线。
2. guide 目录迁移与 stub / redirect 方案。
3. 翻译范围收敛：内部文档 `source-only` 标注、`llms.txt`、ADR 模板。
