# 墨梅博客 - 项目计划

本文档是项目路线图的**摘要与索引**：每个阶段只保留一行主题与结果摘要，完整规划、验收标准与收口记录一律在 [待办归档](./todo-archive.md) 指向的分片文档中。写作与机检口径见 [规划文档模型 v1](../standards/planning-docs.md)，流程见 [项目规划规范](../standards/planning.md)。

## 当前状态

- **无进行中阶段**：第一百阶段「性能基线刷新与治理收口」已于 2026-12-30 审计归档（3 条大条目闭环；不创建下一阶段编号）。
- **上一阶段**：第一百阶段完成组合甲 D + F + 可选 I-W05——按 `de801d05` 真实重采 CWV 桌面 / 移动基线、F 脚本路径误报清零与首批注释漂移清理、首页文章卡片「阅读更多」链接文案与 28 格 UI 验证；记录见 [第一百阶段归档分片](./archive/todo-archive-phases-100.md)、[下一阶段规划评估](../design/governance/2026-12-30-next-phase-planning-evaluation.md)、[CWV 重采记录](../design/governance/2026-12-30-cwv-baseline-refresh.md) 与 [F 清理记录](../design/governance/2026-12-30-f-script-path-and-comment-cleanup.md)。
- **下一阶段**：待用户按 [项目规划规范 §4.5](../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 下一阶段闸门另行评估与授权（候选 C / G / H / E 与 UI-W04 / W06 未启动），不自动立项。
- **候选与积压**：短期候选与长期主线见 [长期规划与积压项](./backlog.md) 与 [长期主线](./backlog-long-term.md)。

## 项目概况

墨梅（Momei）是 AI 驱动、原生国际化的开发者博客平台，目标是在同一套技术栈内支撑内容创作、分发与多语言运营：

- **创作**：Markdown 编辑器、AI 续写 / 翻译 / 配音、播客与音频转写。
- **分发**：RSS / Atom / JSON Feed、ActivityPub、微信公众号与多平台同步、订阅邮件。
- **运营**：管理端内容、评论、订阅者、AI 用量与设置体系；演示模式与安装向导。
- **质量基座**：Nuxt 4 SSR、Vitest + Playwright、视觉 parity / 视觉回归、覆盖率与静态规则债门禁。

技术栈与开发约定见 [开发规范](../standards/development.md)；模块设计见 [模块设计索引](../design/modules/index.md)。

## 阶段摘要与索引

> 阶段号与主题来自各阶段归档块；「结果」只写结论口径（条目闭环数 / 关键指标），完整内容见「归档」列。

| 阶段 | 主题 | 结果摘要 | 归档 |
| :--- | :--- | :--- | :--- |
| 100 | 性能基线刷新与治理收口：CWV 基线重采、脚本误报与注释漂移、首页链接文案 | 3/3 闭环：CWV 桌面 / 移动基线按 `de801d05` 重采并记录 commit / 环境；documented-missing 1→0；comment-drift 141/1/6/176 → 136/0/0/176；I-W05 链接文案 + Lighthouse `link-text` 1 与 28 格 UI 验证 | [100](./archive/todo-archive-phases-100.md) |
| 99 | 质量与性能续航：caomei-ui 1.9.x、覆盖率 ≥81.6%、`unbound-method` tests 切片与视觉参考态刷新 | 4/4 闭环：caomei-ui 1.9.0 / 1.9.1 升级；branches 81.41% → 81.69%、statements 91.17%；`unbound-method` `tests/**` 50 命中清零 + `strict-rule-faces` 扩面；参考态重采并清零 8 条 parity allowlist | [99](./archive/todo-archive-phases-99.md) |
| 98 | 治理续航：规则债、组件库对齐与 UI / 文档收口 | 4/4 闭环：规则债第十五批（`no-unsafe-call` / 三条规则升 error + weekly 断言）；UI 非字阶 85 → 64（token 85.78%）；caomei-ui 1.7.0 消费对齐；文档规范压缩与 line-count 门禁 | [98](./archive/todo-archive-phases-98.md) |
| 97 | 质量续航：覆盖率、语音直连修复与 i18n 收敛 | 3/3 闭环：branches 81.43%、ASR `CONNECTING` 悬挂修复、重复组 40 → 32 | [97](./archive/todo-archive-phases-97.md) |
| 96 | 文档前门与分层（momei 试点） | 3/3 闭环：README / 首页 / quick-start 五语收敛、侧栏 4 组、项目门户与 4 个 how-to；docs 门禁 + 1440/375 核验 | [96](./archive/todo-archive-phases-96.md) |
| 95 | 规则债面外收口、治理索引断言化与覆盖率续推 | 4/5 闭环：`explicit-module-boundary-types` 断言面 13 目录、治理索引 strict 必过；branches 81.26%（目标 ≥81.4% 延后）；字号非字阶 90 → 85；i18n 重复组 48 → 40 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 94 | 首屏性能、规则债续航与覆盖率有效性 | 4/4 闭环：CLS 0.204 → 0.014、桌面 Perf 61 → 81；`no-unsafe-return` 与 `explicit-module-boundary-types` 服务端面清零；branches 81.03% | [81-95](./archive/todo-archive-phases-81-95.md) |
| 93 | 组件库维护、规则债与 UI 收口 | 4/4 闭环：`caomei-ui` ^1.6.0；`transition: all` 22 → 0；字号 token 80.09%；functions 88.31% | [81-95](./archive/todo-archive-phases-81-95.md) |
| 92 | 阅读性能与质量续航 | 5/5 闭环：详情页按需 hydration（路由 chunk −35%）；断言面首批；branches 80.68%；i18n 56 → 48 组；UI 审计 2 blocker + 8 warning 关闭 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 91 | 依赖清红与质量有效性 | 4/4 闭环：glob 14.0.4 清零；`restrict-template-expressions` typed 面 0 命中；branches 80.31%；i18n 64 → 56 组 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 90 | 质量、依赖与编辑器三线推进 | 4/5 闭环：statements 90.33%；`no-unnecessary-condition` 328 → 0；富文本切 `CaomeiRichTextEditor`；nuxt 4.7 内存回归按 kill-switch 回退 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 89 | 质量、门禁与性能三线推进 | 4/4 闭环：statements 89.57%；`docs:check:source-of-truth` 接入 PR / release；`keyCss` 收紧至 14KB；duplicate 0.31% 评估路径 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 88 | 质量滚动治理 VIII | 4/4 闭环：覆盖率第二十七批；规则债第八批 234 命中清零 + weekly 断言；回归窗口不变量测试 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 87 | 性能 CWV、包体与文档治理 | 4/4 闭环：三项包体配额收紧与 shared 预算；CWV 双形态 `--assert`；准入前置挂接评审清单 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 86 | 质量、依赖、移动与性能四线收口 | 10/12 完成：major 依赖门禁；非字阶字号 70.43%；MDI CSS 子集化 `keyCss` → 10.92KiB；认证页共享骨架按用户决定取消 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 85 | 移动端访问体验优化（公开页） | 5/5 闭环：移动视觉门禁 26/26、阅读页 / 壳层触控 / 16px 表单 / 列表密度 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 84 | 治理收尾与规则面 / 运行时缺陷收敛 | 6/6 闭环：`deploy.md` 压缩至 243 行；duplicate 0.31%；i18n ALS 缺陷按 kill-switch 处置 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 83 | 规则面收口与文档 / 覆盖率滚动治理 | 4/4 闭环：`.vue` 非空断言清零；文档规范压缩；覆盖率第二十四批 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 82 | 质量滚动治理与债务收敛 | 4/4 闭环：覆盖率第二十三批；字号第五批；规则债第五批；结构复用切片 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 81 | 质量底线与债务收口 | 5/5 闭环：weekly 安全告警门禁；覆盖率第二十二批；规则债第四批；规划文档 v1 落地 | [81-95](./archive/todo-archive-phases-81-95.md) |
| 80 | 功能与体验收口 | 6/6 闭环：CLI 断点续传、首页缓存与语言检测解耦、字号第三批、覆盖率第二十一批、PWA 迁移 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 79 | 质量稳定性与门禁可信度 | 6/6 闭环：`networkidle` 口径明确保留、门禁降噪与覆盖率第二十批 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 78 | 质量门禁与债务收口 | 6/6 闭环：脚本治理、治理索引、周回归接线、规则债第三批 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 77 | 体验与债务收口 | 6/6 闭环：认证页、归档链接治理、覆盖率第十九批、字号第二批 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 76 | 内容与编辑体验收口、首页缓存决策与质量基线 | 6/6 闭环：编辑体验、首页缓存决策、覆盖率第十八批 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 75 | 依赖与静态规则收口、运行时基线升级与治理口径统一 | 6/6 闭环：依赖安全、规则债、i18n 复核、覆盖率、Node 运行时升级 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 74 | 工具链现代化、门禁转阻断与存量缺陷收口 | 6/6 闭环：工具链现代化、门禁硬化、字阶试点、覆盖率 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 73 | 迁移后质量收尾与门禁硬化 | 6/6 闭环：UI 收尾、安全门禁、i18n 门禁、依赖迁移、nuxt 安全升级 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 72 | PrimeVue → caomei-ui 迁移（六）：token 反向切换与 PrimeVue 卸载 | 5/5 闭环：`--p-*` token 1,420 → 0，PrimeVue 全量卸载，`coreEntryJs` −29KB | [71-80](./archive/todo-archive-phases-71-80.md) |
| 71 | PrimeVue → caomei-ui 迁移（五）：B4 剩余路由、图标全量 | 6/6 闭环：公开页整迁、图标全量替换、门禁收口；发布 v1.30.0 | [71-80](./archive/todo-archive-phases-71-80.md) |
| 65-70 | caomei-ui 迁移（一）至（四）、编辑器与覆盖率攻坚 | 逐阶段闭环：组件族迁移、浮层族、locale 接线、GA 升级 | [69](./archive/todo-archive-phases-69.md)、[70](./archive/todo-archive-phases-70.md)、[65-68](./archive/todo-archive-phases-65-68.md) |
| 54-64 | 设置 UI、AI 编辑增强、HTTP MCP 与迁移适配 | 逐阶段闭环：见分片 | [61-63](./archive/todo-archive-phases-61-63.md)、[64](./archive/todo-archive-phases-64.md)、[58-60](./archive/todo-archive-phases-58-60.md) |
| 22-53 | 内容资产化、性能、Postgres、部署体验与国际化 | 逐阶段闭环：见分片 | [22-24](./archive/todo-archive-phases-22-24.md)、[25-31](./archive/todo-archive-phases-25-31.md)、[32-41](./archive/todo-archive-phases-32-41.md)、[42-45](./archive/todo-archive-phases-42-45.md)、[46-49](./archive/todo-archive-phases-46-49.md)、[50-51](./archive/todo-archive-phases-50-51.md)、[52-57](./archive/todo-archive-phases-52-57.md) |
| 01-21 | MVP、生态深化、通知闭环与迁移治理 | 逐阶段闭环：见分片 | [01-10](./archive/todo-archive-phases-01-10.md)、[11-21](./archive/todo-archive-phases-11-21.md) |

## 长期方向

- **质量基线**：覆盖率、静态规则债、结构复用、i18n 与 UI 视觉门禁按阶段切片持续收口，主线见 [长期主线](./backlog-long-term.md)。
- **能力扩展**：会员 / 付费订阅、播客多媒体、AI 视频、语种扩展等保留在 [短期候选](./backlog.md)，未获授权前不排期。
- **性能**：首屏 CWV 与包体预算以 CI Lighthouse 与 `test:perf:budget:strict` 为裁决，数值阈值以 [性能规范](../standards/performance.md) 为单点。

## 规划规则

- 阶段准入、容量、归档流程：见 [项目规划规范](../standards/planning.md) §2–§4。
- 文档模型与机检口径（进度表 / 归档索引 / v1 归档块）：见 [规划文档模型 v1](../standards/planning-docs.md)。
- 归档阈值、分片策略与当前基线：见 [深度归档治理](./archive/index.md)。
- 待办与归档：见 [当前待办](./todo.md) 与 [待办归档索引](./todo-archive.md)。
