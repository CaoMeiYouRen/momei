# 墨梅博客 长期规划与积压项 (Backlog)

本文件只保留**最终状态**：可上收的短期候选、周期性回归入口与跨主线待跟踪项。长期主线的目标、基线与下一次切片方向见 [长期主线](./backlog-long-term.md)；已上收 / 已闭合候选与历史跟踪项见 [短期候选解决归档](./archive/backlog-resolved-candidates.md)；主线的批次执行明细见 [长期主线执行流水](./archive/backlog-long-term-history.md)。

> **维护规则**
> 1. 新需求先登记本文件或 [长期主线](./backlog-long-term.md)，不直接写入 `todo.md` / `roadmap.md`。
> 2. 短期候选一旦上收，整条迁入 [短期候选解决归档](./archive/backlog-resolved-candidates.md)，本文件不留历史说明。
> 3. 长期主线只维护一行「当前基线」与「下一次切片方向」，不堆叠批次流水。
> 4. 同一事项只写一处：执行明细在阶段归档块，历史在流水文档，本文件只留结论与链接。

## 短期 / 一次性候选任务（上收后去重）

> 当前池内 8 条（3 条休眠保留池 + 5 条待上收候选），均未满足正式上收前置条件。排序口径见 [规划规范 §3.5](../standards/planning.md#35-backlog-双轴优先级候选池排序backlog-dual-axis-priority)；象限只决定推进顺序，不构成启动授权。

### 延后新增能力保留池（当前不建议优先上收）

| # | 条目 | 重要 | 紧急 | 建议 | 说明 | 状态 |
|:---|:---|:---:|:---:|:---|:---|:---|
| 1 | 桌面端应用 (Tauri) | 2 | 1 | 延后 | Web 端已有等价路径；无关联 issue/PR；触发条件：用户提出桌面端需求（2026-11-26 快照） | 休眠 |
| 2 | 极客技术增强 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：出现明确的可执行代码块内容需求（2026-11-26 快照） | 休眠 |
| 3 | 主题生态系统 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：主题投稿量或社区需求出现（2026-11-26 快照） | 休眠 |

### 待上收候选

| # | 条目 | 重要 | 紧急 | 建议 | 说明（可复算依据） |
|:---|:---|:---:|:---:|:---|:---|
| 1 | 会员 / 付费订阅体系 | 3 | 2 | 延后 | roadmap 无会员阶段（2026-11-26 快照）；无关联 issue/PR；触发条件：候补名单转化信号出现或用户指定方向 |
| 2 | 播客与多媒体扩展 | 3 | 2 | 延后 | 已有播客 Feed / 播放等价路径；无关联 issue/PR（2026-11-26 快照） |
| 3 | AI 视频生成与增强 | 2 | 1 | 延后 | 无关联 issue/PR；触发条件：用户提出文章转视频需求（2026-11-26 快照） |
| 4 | 国际化语种扩展留档 | 2 | 1 | 延后 | 现行五语覆盖（2026-11-26 快照）；无关联 issue/PR；触发条件：新增语种需求出现 |
| 5 | 文档前门 P2 后续切片 | 3 | 2 | 延后 | issue #1178（2026-12-14 已关闭）的 P2：`check:front-door` 脚本、guide 目录迁移、翻译范围收敛（2026-12-13 快照）；触发条件：前门回归 ≥1 次或下一阶段有容量；2026-12-21 已列入 [第九十九阶段候选 E](../design/governance/2026-12-16-phase99-candidates.md) 供选择（受控/容量确认档）；2026-12-26 用户选定组合甲（H+A+B+G）未纳入候选 E，继续保留为本候选；2026-12-28 复核触发条件未命中、暂不进入下一阶段首批，评估见 [CDEF 评估](../design/governance/2026-12-28-phase99-cdef-evaluation.md) §4 |

1. **会员 / 付费订阅体系**
    - **最小范围**: 会员等级（Free / Supporter / Premium）、文章级付费墙、Stripe 支付、会员后台与收入仪表盘。
    - **非目标**: 不做课程 / 数字商品商城、复杂定价与优惠券引擎。
    - **前置条件**: 候补名单转化信号；Stripe 区域可用性（预留支付宝 / 微信扩展点）；Better-Auth 角色模型是否支撑会员等级。
2. **播客与多媒体扩展 (Podcast & Multimedia)**
    - **范围**: 全站悬浮播放器，跨页面断点续播与内容同步。
3. **AI 视频生成与增强 (AI Video Generation & Enhancement)**
    - **范围**: 集成视频生成模型（如 Seedance 2.0），支持「文章转视频」工作流。
4. **国际化语种扩展留档（西语 / 葡语 / 法语 / 俄语 / 德语）**
    - **当前结论**: 短期不新增语种；若上收需先补齐 locale 注册、路由策略、SEO 元信息、翻译资源拆分与回归预算。
5. **文档前门 P2 后续切片**
    - **范围**: `check:front-door` / `check:human-docs` 脚本与测试、guide 目录迁移与 stub、翻译范围收敛；触发条件见上表。
    - **候选复核**: 2026-12-21 已复核并列入 [第九十九阶段候选草案](../design/governance/2026-12-16-phase99-candidates.md) 的候选 E（最小切片 / 全量两档）；2026-12-26 用户选定组合甲（H+A+B+G）未纳入本项，继续保留待后续容量确认；仅指针，不代表已立项。

## 周期性回归验证层

> 不是任务，而是长期主线的健康检查层；按固定节奏执行，不参与阶段切片容量竞争。命令组合以 [项目规划规范 §4.2](../standards/planning.md) 为单点。

| 节奏 | 入口 | 触发条件 |
|:---|:---|:---|
| 周级 | `pnpm regression:weekly` | 每周一次 |
| 发版前 | `pnpm regression:pre-release` | 每次发版前 |
| 阶段收口前 | `pnpm regression:phase-close` | 阶段归档前 |

**漂移路由**：coverage → 长期主线 #1；duplicate-code → #2；i18n → #5；文档事实源 → #6；性能预算 → #7 / #8；脚本入口 → #9；依赖 high+ 漏洞 → 当前阶段直接修复；界面质量 → #11。回归结果写入 [当前回归窗口](../reports/regression/current.md)，滚动归档规则见 [回归记录索引](../reports/regression/index.md)。

## 待跟踪与上游反馈登记（跨主线）

> 只记录**结论、重开条件与链接**；登记时的完整过程在对应治理文档或阶段归档中，不再复述。

### 门禁与回归

- **ASR 取消后的调用方回退**: `use-asr-direct` 在 `CONNECTING` 阶段被 `stop()` 取消后，`use-post-editor-voice` 的 catch 仍可能回落代理 WS（97.2 遗留 warning）。重开条件：语音相关条目开工，或出现卸载竞态下的代理连接残留。
- **`networkidle` 依赖外网可达性**: 结论为**保留**（CI 为最终裁决，本地走 `stable: 'lenient'` 等降级路径）。重开条件：CI 出现 `networkidle` 超时类失败连续 2 次，或 `lenient` 豁免面 > 3 条。详见 [处置结论](../design/governance/2026-11-18-test-flake-waiting-and-networkidle.md)。
- **vitest 转换缓存导致本地模块解析失败**: 干净全量跑前移走 `node_modules/.vitest-cache`；CI 未复现。重开条件：本地 `--no-cache` / 隔离缓存目录方案被证实可行，或 CI 出现同类失败。以 CI 为裁决。

### 依赖与 PR 处置

- **2027-01-01 Open PR 处置（2026-12-31 用户裁定）**: 全部 6 个 open PR 均来自 `app/dependabot`。合并 #1254 commitlint-config-cmyr 2.0.0、#1252 nodemailer 11.4.0、#1251 diff 10.0.1（同批以 `9f5a4f61` 修正 `diff` override 与锁文件）与 #1248 @vercel/blob 3.0.1；保留 #1237 dependfix/dependfix 2.1.0（候选 G repo-v1 切换前置，待 owner 授权与等价双跑）与 draft #1221 eslint-config-cmyr 3.0.0（子包 ESLint 10 迁移前置）；详见 [Open PR 处置记录](../design/governance/2027-01-01-open-pr-disposition.md)。候选 C/G/E/UI-W04/W06 未启动。

### 迁移收尾与视觉门禁

- **`admin-taxonomy-page.vue` 越过 `max-lines` warn 线**: 现 917 行，`pnpm lint` 仍通过但已消耗预算。处置方向：外置列定义（约 70 行）与多语言弹窗表单，须同步 `CAOMEI_UI_ROUTE_SCOPES` 的 `ownedFiles`。
- **分类 / 标签弹窗初始焦点形态**: 名称输入框焦点已修复；遗留「切换语言页签焦点留在触发器」属 Reka Tabs 标准行为，是否统一由上游焦点契约决定。
- **`CAOMEI_UI_ROUTE_PREFIXES` 前缀语义缺口**: 公开页前缀下非 `index.vue` 子路由与子树仍靠逐批清单发现。重开条件：出现漏检导致的择库残留。
- **守卫「在册族零残留」扫描口径**: 扫描剥离 `<script>` / `<style>`，脚本内字符串形式的旧标签名不计入；改动口径前须复核。

### 第三方运行时脚本

- **Live2D 看板娘 `hitTest` 空值异常**: `components/live2d-widget.vue` 从 unpkg 加载 `live2d-widgets@1.0.0`；包内 `dist/chunk/index.js` 的 `live2DMgr?.model.hitTest(...)` 与 `dist/chunk/index2.js` 的 `_models.at(0).hitTest(...)` 均未保护模型未加载/已释放的情况，点击挂件会抛出 `TypeError: Cannot read properties of null (reading 'hitTest')` 并被客户端 Sentry 采集（2026-12-06 至 12-13 已观测；本站客户端产物与依赖中均无该属性访问，1.0.1 仍保留同样写法）。处置方向：自托管补丁版（`model?.hitTest`、`_models.at(0)?.hitTest`，补丁落点为 `dist/chunk/` 产物）或向上游 [stevenjoezhang/live2d-widget](https://github.com/stevenjoezhang/live2d-widget) 提 issue。重开条件：该项显著占用 Sentry 事件预算、用户要求修复，或上游发布修复版本。当前仅登记，不修改。

### 上游组件库反馈（caomei-ui）

> 2026-12-12：已升级至 `caomei-ui@^1.7.0`，`Select` 的 `class` / `style` 落点（A 方案）与下列 adoption 项均已随 1.7.0 发布；升级与视觉归因见 [1.7.0 升级记录](../design/governance/2026-12-12-caomei-ui-1.7.0-upgrade.md)。

**已关闭**

- **`Select` 的 `class` / `style` 落触发器**: 1.7.0 随 A 方案（`bd9da8c`）改落字段外层，与其他字段家族一致；momei 源码注释与设计文档已同步，现有包装写法保留。重开条件：上游在 1.7.x 回退该落点，或字段家族出现新的 attrs 透传缺口。
- **1.7.0 消费对齐（Avatar / DataTable）**: 2026-12-15 第九十八阶段 98.3 完成消费——`Avatar` `xlarge` 与图片 attrs、`manualSorting`（含 `use-admin-list` 同步）、列 `minWidth`、`selectionColumnWidth="52px"`、表级 `#header` 回迁；完成记录见 [待办归档](./todo-archive.md)。重开条件：上游在 1.7.x 破坏上述契约。

## 相关文档

- [长期主线](./backlog-long-term.md)
- [长期主线执行流水](./archive/backlog-long-term-history.md)
- [短期候选解决归档](./archive/backlog-resolved-candidates.md)
- [项目计划](./roadmap.md)
- [待办事项](./todo.md)
- [项目规划规范](../standards/planning.md)
