# 墨梅博客 长期规划与积压项 (Backlog)

本文件只保留**最终状态**：可上收的短期候选、周期性回归入口与跨主线待跟踪项。长期主线的目标、基线与下一次切片方向见 [长期主线](./backlog-long-term.md)；已上收 / 已闭合候选与历史跟踪项见 [短期候选解决归档](./archive/backlog-resolved-candidates.md)；主线的批次执行明细见 [长期主线执行流水](./archive/backlog-long-term-history.md)。

> **维护规则**
> 1. 新需求先登记本文件或 [长期主线](./backlog-long-term.md)，不直接写入 `todo.md` / `roadmap.md`。
> 2. 短期候选一旦上收，整条迁入 [短期候选解决归档](./archive/backlog-resolved-candidates.md)，本文件不留历史说明。
> 3. 长期主线只维护一行「当前基线」与「下一次切片方向」，不堆叠批次流水。
> 4. 同一事项只写一处：执行明细在阶段归档块，历史在流水文档，本文件只留结论与链接。

## 短期 / 一次性候选任务（上收后去重）

> 当前池内 7 条，均为「候选评估中」，未满足正式上收前置条件。排序口径见 [规划规范 §3.5](../standards/planning.md#35-backlog-双轴优先级候选池排序backlog-dual-axis-priority)；象限只决定推进顺序，不构成启动授权。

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

- **`networkidle` 依赖外网可达性**: 结论为**保留**（CI 为最终裁决，本地走 `stable: 'lenient'` 等降级路径）。重开条件：CI 出现 `networkidle` 超时类失败连续 2 次，或 `lenient` 豁免面 > 3 条。详见 [处置结论](../design/governance/2026-11-18-test-flake-waiting-and-networkidle.md)。
- **vitest 转换缓存导致本地模块解析失败**: 干净全量跑前移走 `node_modules/.vitest-cache`；CI 未复现。重开条件：本地 `--no-cache` / 隔离缓存目录方案被证实可行，或 CI 出现同类失败。以 CI 为裁决。

### 迁移收尾与视觉门禁

- **`admin-taxonomy-page.vue` 越过 `max-lines` warn 线**: 现 917 行，`pnpm lint` 仍通过但已消耗预算。处置方向：外置列定义（约 70 行）与多语言弹窗表单，须同步 `CAOMEI_UI_ROUTE_SCOPES` 的 `ownedFiles`。
- **分类 / 标签弹窗初始焦点形态**: 名称输入框焦点已修复；遗留「切换语言页签焦点留在触发器」属 Reka Tabs 标准行为，是否统一由上游焦点契约决定。
- **`CAOMEI_UI_ROUTE_PREFIXES` 前缀语义缺口**: 公开页前缀下非 `index.vue` 子路由与子树仍靠逐批清单发现。重开条件：出现漏检导致的择库残留。
- **守卫「在册族零残留」扫描口径**: 扫描剥离 `<script>` / `<style>`，脚本内字符串形式的旧标签名不计入；改动口径前须复核。

### 上游组件库反馈（caomei-ui）

- **`Avatar` 档位与透传残差**: `xlarge` 首字母字号仍取 `lg` 的 16px；`comment-item` 的 `loading` / `decoding` 落在包装 `span` 上，原生懒加载未生效。需上游透传 attrs 到内部 `<img>`。
- **`lazy` 只关分页、不关排序**: 无 `manualSorting`，`/admin/users` 继续按「不绑定受控排序 prop」保持。上游提供后同步 `use-admin-list.ts`。
- **`DataTable` 无列最小宽、选择列宽度不可配置**: `/admin/posts` 整表左移 18px。待上游提供钩子后重跑 parity。
- **`DataTable` 缺 `#header` / `#footer` 插槽**: 工具条与汇总行无落点，任务列表刷新按钮改表格之上；后续页面走包装元素。

## 相关文档

- [长期主线](./backlog-long-term.md)
- [长期主线执行流水](./archive/backlog-long-term-history.md)
- [短期候选解决归档](./archive/backlog-resolved-candidates.md)
- [项目计划](./roadmap.md)
- [待办事项](./todo.md)
- [项目规划规范](../standards/planning.md)
