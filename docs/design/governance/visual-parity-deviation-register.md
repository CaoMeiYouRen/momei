# 视觉一致性偏差处置表（Visual Parity Deviation Register）

> 用途：登记「组件迁移后与 PrimeVue 原貌不一致」的每一处**已接受偏差**，确保偏差不静默增长。
> 配套：`tests/visual/parity-budget.json`（预算与允许清单）、`tests/visual/parity/reference-manifest.json`（参考态元数据）。
> 口径与流程：[视觉一致性门禁](./2026-10-13-visual-parity-gate.md) 与 [测试规范 §7.2](../../standards/testing.md#72-视觉一致性门禁-visual-parity-gate)。

## 字段口径

| 列 | 含义 |
|:---|:---|
| 区域 | 偏差在页面上的位置（选择器或坐标区域），须与允许清单 `region` 对应 |
| 迁移前 | PrimeVue 原貌（颜色 / 尺寸 / 对齐等可核对值） |
| 迁移后 | caomei-ui 现状（可核对值） |
| 差异像素 | 参考态实测差异像素（**登记时**实测；现行允许清单以 `tests/visual/parity-budget.json` 为准，2026-11-01 已全量重校准） |
| 通道① | `--caomei-*` token 覆盖（`styles/main.scss` 桥接） |
| 通道② | caomei 具名预设（`theme` 选项） |
| 通道③ | 外层包装 + 选择器级覆盖（须留理由） |
| 通道④ | 上游反馈（issue 草稿） |
| 责任人 | 处置与复核责任角色 |
| 状态 | 已覆盖 / 已接受（进允许清单）/ 待上游 / 已修复 / 已闭环 / 预算内吸收（未归因，用于依赖驱动的漂移：差异落在档位预算内且未登记允许清单） |

## 处置表

> 2026-12-28 全量参考态刷新：`Refresh Visual Reference` run 52317719933（head `2b27126d`，workflow_dispatch，用户已授权）重采 `tests/visual/parity/reference/` 与 `reference-manifest.json`（generatedAt 2026-12-28T14:47:25.806Z；Chromium 161.0.8219.4 / Playwright 1.66.1 / ubuntu-latest runner（manifest 记录 linux 7.0.0-1024-azure））；`pnpm prune:parity-allowlist` 清零 8 条 allowlist（admin-posts-list / admin-ai-tasks-list / admin-settings-theme / admin-snippets-capture 浅深各 1 条），下列历史行保留作追溯，原「已接受（进允许清单）」条目改由同源参考态吸收。本机 CI 等价字体环境复跑 `pnpm test:visual:parity`：82 passed / 1 failed（仅 `user-settings-dark` 3199px 头像区 80x120，本机无法访问 gravatar.com 的既有环境缺口，未改参考态）。

| 区域 | 迁移前（PrimeVue） | 迁移后（caomei-ui） | 差异像素（最新一次校准实测） | 通道① | 通道② | 通道③ | 通道④ | 责任人 | 状态 |
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| DataTable 分页器对齐（列表页底部） | 居中 | 右对齐（`justify-content: flex-end`） | submissions L1018 / D1022；comments L1177；waitlist L1168 | `--caomei-data-table-pagination-justify`（0.4.0 已交付） | 不适用 | 不需要（token 已够） | 已在 2026-09-25 反馈并交付 | `@full-stack-master` | 对齐已覆盖（token）；分页按钮自身渲染差异仍接受（同区域 comments L1177 / submissions L1018 / D1022 / waitlist L1168 进允许清单） |
| DataTable 表头底色 | `--p-surface-*` 系列底色 | caomei 表头底色 token 推导值 | comments L9122 / D13052；submissions L7326 / D9937；external L6469 / D9034；waitlist L7008 / D10696；campaigns L5735 / D5845；placements L4564 / D4676 | `--caomei-color-*` 桥接后复核 | 不适用 | 不需要 | — | `@frontend-developer` | 已接受（进允许清单） |
| 字段外壳（输入 / 选择 / 按钮）宽度与内边距 | PrimeVue 字段盒模型 | caomei `field-shell` 包裹模型 | external L599+863 / D617+878（2026-10-14 可见文案修复后；修复前为 L1660+863 / D1685+878）；waitlist L494（页头 secondary 按钮）+ L863（头部语言切换）/ D4028+878；campaigns L599（页头 primary 按钮）+ L863（头部语言切换）/ D617+878；placements L599+863 / D617+878 | `--caomei-*` 字段类 token | 不适用 | 仅 `Select` 需要外层包装 / 字段 token（其余控件落自身根，`MultiSelect` / `AutoComplete` 的根即限宽元素） | 结构性问题（2026-12-10 复核：仅 `Select` 未走 `useAttrForwarding`；上游 A 方案待实施） | `@frontend-developer` | 已接受（进允许清单） |
| 空态对齐 | PrimeVue `EmptyMessage` 居中 | caomei 空态居中参数 | submissions L1018 / D1022；comments L1177；waitlist L1168；campaigns L2146 / D4656（与分页器垂直下移合并为一个区域）；placements L1965 / D4472 | 不适用 | 不适用 | 不需要 | — | `@frontend-developer` | 已接受（进允许清单） |
| `p-datatable-sm` 行高 | 紧凑行高（sm 尺寸） | caomei 表格行高 token 推导值 | 含于「表头底色」所在的「页面主体」区域 | `--caomei-*` 行高 token 或 `size` 属性 | 不适用 | 不需要 | — | `@frontend-developer` | 已接受（进允许清单） |
| Tag tone 映射（severity → tone） | `severity` 语义色 | `tone` 语义色（**文字 / 边框自 rc.1 起移交 `--caomei-color-*-text`；tone 仅承载 soft 底色**） | 含于「表头底色」所在的「页面主体」区域 | `--caomei-color-*` / `--caomei-color-*-text` | 预设色板 | 不需要 | 已声明为有意差异（迁移方案 §6.3） | `@full-stack-master` | 有意差异（映射核对）；文字角色部分已由 rc.1 对齐上游（见下方「状态文字角色」行） |
| **字段行盒高度**（`Input` / `Select` 行；`MultiSelect` 未迁移不参与） | `36.39px`（font 16px / line-height 18.4px） | `36px`（固定高度 token `--caomei-control-height-md: 36px`；font 14px） | 单字段页几乎不可见；多字段长页面（link-governance）经 **2 行**迁移字段累计（≈0.78px）+ 卡片内边距取整后产生下游 **1px 文本位移**（浅 C 带 2229 / E 带 2574） | 需覆写 caomei 字段的 padding / line-height / font-size token（会改变库侧设计意图，本批不做） | 不适用 | 不适用 | 已登记上游反馈清单 §2.5（字段行盒口径，**待上游落档**） | `@full-stack-master` | 已接受（登记为口径项 + 1px 位移进允许清单） |
| **DataTable 表头行高** | PrimeVue `43px` | caomei `33px` | link-governance 表头带浅 5799 / 深 5993（表头 −10px 被 caomei 空态行高 +7px 部分抵消，**表格总高仅 −3px**；**不存在「表体与分页器整体上移 10px」**） | `--caomei-*` 表头/行高 token 或 `size` 属性 | 不适用 | 不需要 | — | `@frontend-developer` | 已接受（进允许清单；与既有「表头底色 / 行高」同类） |
| `CaomeiButton` 可见文案丢失 | PrimeVue `Button` 的 `label` 渲染可见文本 | `CaomeiButton` 的 `label` 仅映射 `aria-label`；可见文本须落默认插槽 | 修复前 external 头部创建按钮区域 L1660 / D1685；修复后降至 L599 / D617（仅剩按钮渲染差异） | 不适用（非样式问题） | 不适用 | 不适用 | 已在上游反馈清单 §2.4 登记，**待上游落档**（尚未取得上游 commit / PR 锚点） | `@full-stack-master` | **已修复**（2026-10-14 独立 fix 提交：外链页头部 + 弹窗页脚、投稿审核弹窗页脚改为默认插槽渲染；外链页允许清单与基线层快照已重新校准，投稿页差异总量不变——其弹窗不在截图内）。连带修复同页同批发现的 `openReview` 内 `useI18n()` 抛错（审核弹窗打不开） |
| **DataTable 选择列宽度**（唯一含行多选的已迁移路由 `/admin/posts`） | PrimeVue 实测 **52px**（20px 复选框 + 单元格 `12px/16px` 内边距；`<Column selection-mode="multiple" header-style="width: 3rem" />`） | caomei 内建选择列实测 **34px**（`width: 1%` + `--caomei-space-2` 内边距 + 18px 复选框）；`1.6.0` 无 prop，但选择列 token 自 `1.2.0` 起可用 | posts 表格带内整列位移（表宽 1674px → 1656px，其余列整体左移 18px；含于表格带 17569px / 19488px） | `--caomei-data-table-selection-column-width` / `--caomei-data-table-selection-cell-padding-inline`（1.2.0 起） | 不适用 | 当前可置 `52px` 重跑；`1.7.0` 起另有 `selectionColumnWidth` prop | prop 已随 `1.7.0` 交付（`2b5a30de`），token 已于 `1.2.0` 交付 | `@full-stack-master` | **已对齐**（2026-12-15 98.3.2：`selectionColumnWidth="52px"` + 同变量 `min-width` 下限，浏览器探针实测 th/td 52px、表宽 1674px）；参考态刷新前按 CI run 49557952199 登记允许清单（posts light 11,289 / dark 11,241） |
| **行内 icon-only 按钮尺寸** | PrimeVue `p-button-icon-only` **40×40px** | caomei `CaomeiButton iconOnly` **36×36px**（`--caomei-control-height-md`） | posts 数据行高 **145px → 125px**（动作列 3 行按钮主导行高：120px → 108px），表格总高 263.78px → 204px，分页器连带上移 | `--caomei-button-height`（会偏离库侧控件高度档位，本批不做） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单；含于表格带 / 分页带） |
| **DataTable 表头行高（含换行形态）** | PrimeVue `/admin/posts` 实测 **61.78px**（表头文本在 `th` 内**换行**为两行：padding 12px×2 + 2 × 18.4px） | caomei 实测 **34.5px**（`th` 为 `white-space: nowrap`，单行） | posts 表格带内（与表格总高收缩合并计入 17569px / 19488px） | `--caomei-*` 表头 / 行高 token 或 `size` 属性（不改变 `nowrap` 行为） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单；与既有「DataTable 表头行高」同类） |
| **`CaomeiButton` 尺寸档（页头动作按钮）** | PrimeVue `Button`：font **16px** / 圆角 **6px** / 实测 **114×36.39px** | caomei `CaomeiButton`：font **14px** / 圆角 **8px** / 实测 **102×36px**（`--caomei-control-height-md`） | categories L985 / D1017；tags L989 / D1019（头部创建按钮带） | `--caomei-button-font-size`（会偏离库侧控件档位，本批不做，与既有 `/admin/posts` 同口径） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单） |
| **`CaomeiSwitch` 高度** | PrimeVue `ToggleSwitch` **40×24px** | caomei `CaomeiSwitch` **40×22px** | 含于 categories / tags 筛选行带（L1455 / D1521；tags L1436 / D1525） | `--caomei-switch-height`（本批不做） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单） |
| **DataTable 表头 / 空态 / 分页器行高（`/admin/categories` + `/admin/tags`）** | 表头 **31.39px**（font 16px / padding 8px）、空态 **95.39px**、分页器 **56px** | 表头 **32.59px**（font 14px / padding 12px / 表头带底色）、空态 **128.59px**、分页器 **44px** | 表格带 categories L5682 / D8104；tags L5075 / D7503 | `--caomei-*` 表头 / 行高 token 或 `size` 属性 | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单；与既有「DataTable 表头底色 / 行高」同类） |
| **头部语言切换器（V2 触发）** | PrimeVue `Select` 版 `.content-language-switcher` 高 **30.09px** | caomei 版高 **28px** | categories L863 / D878；tags L863 / D878（头部切换器带） | 不适用 | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单；属路由登记后按迁移方案 §5.5「消费处静态择库」切换的既有过渡组件差异） |
| **翻译徽标几何（`/admin/categories` + `/admin/tags`，数据行态）** | PrimeVue `Badge` 三处叠加口径：高 **24px** / 最小宽 **32px** / padding **2px 4px** / font **11.2px** | caomei `CaomeiBadge` 默认高 **20px** / font **12px**；元素类由 `p-badge` 变 `caomei-badge` 后全局 `.translation-badge.p-badge` 规则静默失效 | 本路由参考态为空表（**数据行不入画**）→ 门禁层无像素对照 | 不适用 | 不适用 | **已修复**：按 `/admin/posts` 同口径补 `--caomei-badge-height` / `--caomei-badge-min-width` / `--caomei-badge-padding-x` / `--caomei-badge-font-size` 还原块（token 通道） | — | `@full-stack-master` | **已修复**（2026-10-16 审计 W2：补 token 还原块；数据行态截图覆盖缺口登记为未覆盖边界） |
| **灵感收纳箱卡片 / 快捷采集区**（`/admin/snippets`） | PrimeVue `Card` + `Textarea` 外壳内边距 / 圆角 | caomei `Card` + `Textarea` 外壳（含内层 control） | list-light 17,628px（6 区域）；list-dark 18,318px（4 个 allowlist 区域 / 5 个连通域；样式修复后） | `--caomei-color-*` / 字段 token（本批不做） | 不适用 | 外层包装由组件类承载 | — | `@full-stack-master` | 已接受（进允许清单；含卡片位移与暗色底色差） |
| **`CaomeiPaginator` 尺寸与页码报告**（`/admin/snippets` 底部分页） | PrimeVue Paginator **56px** + `CurrentPageReport` 模板 | caomei Paginator **44px** + 自渲染 `page / pages` | list-light **1,942px**（分页带）；list-dark **149px**（空态大区域内的独立连通区域，已并入该区域 count） | `--caomei-*` 分页 token（本批不做） | 不适用 | 不需要 | 上游无 `CurrentPageReport` 插槽（迁移方案 §6.1 E 组） | `@full-stack-master` | 已接受（进允许清单） |
| **极简采集页头部 / 文本域 / 底部按钮**（`/admin/snippets/capture`） | PrimeVue 图标按钮 **40×40** + Textarea **20px** | caomei 按钮 **36×36** + Textarea control **20px** | capture-light 9,087px（2 区域）；capture-dark 9,410px（2 区域，样式修复后） | `--caomei-button-*` / 字段 token（本批不做） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单） |
| **`app-voice-input-trigger` 内部按钮仍为 PrimeVue** | PrimeVue `Button`（共享壳） | 共享壳未迁移；消费路由已登记 caomei，组件内按钮仍走 V1 | 含于 capture / quick-capture 的按钮区域差异 | 不适用 | 不适用 | 不适用 | 登记为共享壳例外，随展示 / 图标批迁移（迁移方案 §5.5） | `@full-stack-master` | 已接受（已知例外，非本批范围） |
| **taxonomy 弹窗宽度（内容驱动）** | PrimeVue 由内容驱动、实测 **444px**（`p-fluid` 字段撑满弹窗） | caomei 字段宽度只由容器决定 → 弹窗收窄到 **372px**（弹窗内控件同步收窄：输入框 328→271、复选 20→18、页脚按钮 82→74） | 弹窗不在门禁层截图内（parity 参考态无数据行 → 弹窗不打开），由基线层用例 `admin-taxonomy-dialog` 覆盖 | 不适用 | 不适用 | **已修复**：显式 `:style="{ width: 'min(90vw, 444px)' }"` 回到迁移前实测宽度（用属性而非 scoped 类：该浮层由 PrimeVue 组件渲染，类选择器与 scoped 作用域属性的落点依赖库内部结构） | — | `@full-stack-master` | **已修复**（弹窗宽度回到 444px；弹窗内控件自身差异按基线层快照接受——页签 51.39→37.59px 等） |
| **`Tabs` 族替换（`/admin/ai` 页签）** | PrimeVue `Tabs` / `Tab`：页签高与内边距按 Aura 档位，激活态下边框指示 | caomei `CaomeiTabs` / `CaomeiTabTrigger`：页签高 37.59px（同 taxonomy 弹窗实测档位）、内边距与指示条渲染差异 | `admin-ai-stats` L2072 / D2127（页签行带）；页签高度变化触发的整体纵向位移计入内容带 | `--caomei-tabs-*` token（本批不做，与弹窗内 Tabs 同口径） | 不适用 | 不需要 | — | `@full-stack-master` | 已接受（进允许清单） |
| **`Tag` → `CaomeiTag`（`/admin/ai` 统计卡片 7 处 + 任务列表状态标签）** | PrimeVue `Tag`：`severity` 语义色 + 尺寸档 | caomei `CaomeiTag`：`tone` 语义色（`secondary` / `contrast` → `neutral` 为有损近似）、尺寸档差异；文字色自 rc.1 起走 `-text` 角色（已桥接） | `admin-ai-stats` L24879 / D25661（内容带，与页签位移合并计）；`admin-ai-tasks-list` L20419 / D24039（单带） | `--caomei-tag-*` token（本批不做） | 不适用 | 不需要 | 不适用（属迁移方案 §6.3 有意差异 #2 的映射核对） | `@full-stack-master` | 已接受（进允许清单） |
| **任务列表刷新按钮位置（caomei `DataTable` 无 `#header` 插槽）** | 按钮位于 PrimeVue `DataTable` 的 `#header` 插槽内（表格容器内右上角一行） | caomei 侧同一 `.table-header` 结构改置于**表格之上**（保持右对齐单个图标按钮意图） | `admin-ai-tasks-list` 单带内（L20419 / D24039 含该行位移） | 不适用 | 不适用 | 不需要（无插槽可对齐） | `1.7.0` 已补 `#header` / `#footer`（`800613f8`）；现有外层包装仍可继续 | `@full-stack-master` | **已回迁**（2026-12-15 98.3.2：1.7.0 表级 `#header` 承载，外层全宽包装保留）；参考态刷新前按 CI run 49557952199 登记允许清单（ai-tasks light 10,976 / dark 11,211） |
| **推送历史列表区（`/admin/marketing`）** | PrimeVue `DataTable` + 4 `Column`（`#header` 插槽内标题 + 刷新按钮）+ `Tag` 语义色 | caomei `CaomeiDataTable` + `columns`（`cell-*` 插槽）+ `CaomeiTag tone`（`secondary → neutral` 有损近似）；刷新按钮移出插槽到表格之上 | `admin-marketing-overview` L8384 / D8674（列表带）+ 分页器带 L1167 / D3800 | `--caomei-*` 表格 token（本批不做） | 不适用 | 不需要 | §2.8（同 `/admin/ai`，第 2 个使用者）；`1.7.0` 已补槽位（`800613f8`） | `@full-stack-master` | 已接受（进允许清单） |
| **页头创建按钮（`/admin/marketing`）** | `Button icon="pi pi-plus"`（primeicons 字体图标） | `CaomeiButton` + `#icon` 内 lucide `Plus` | `admin-marketing-overview` L934 / D976 | 不适用 | 不适用 | 不需要 | 不适用（§6.2 图标行映射核对） | `@full-stack-master` | 已接受（进允许清单） |
| **弹窗宽度（`/admin/marketing` 创建推送）** | 内容驱动、实测 **679px**（`p-fluid` 字段撑满弹窗） | caomei 字段更窄 → 弹窗收窄到 **542px**，整窗错位 8.81%（`admin-marketing-form-dialog-light`，2026-10-24 起 CI 红） | 归位前 L128174（9.890%）/ D26214；归位后并入下方「弹窗表单字段」四带 | 不适用 | 不适用 | **已修复**：`:style="dialogStyle"` 显式 `min(90vw, 680px)`（页面 scoped 的 `&__dialog` 对 teleport 浮层长期失效，属规则落点缺陷，非样式设计） | — | `@full-stack-master` | **已修复**（2026-10-28：宽度归位后实测面板 380~1059，参考态 381~1059；门禁 34/34 回绿） |
| **弹窗表单字段（`/admin/marketing`）** | PrimeVue `Select` / `InputText`（`fluid`）+ `outlined` + `severity` 按钮 | caomei `CaomeiSelect` / `CaomeiInput`（默认 100% 宽；选择器上限在字段外层解除）+ `variant="secondary"` + `tone` | `admin-marketing-form-dialog` L 四带 7734/7110/1273/2846（合计 18963），D 四带 7140/8158/2215/2820（合计 20333）——2026-11-01 全量重校准（含字段高度变化引起的弹窗内纵向位移） | `--caomei-field-*`（本批不做） | 不适用 | 不需要 | 不适用（§6.2 全宽 / 按钮形态行映射核对） | `@full-stack-master` | 已接受（进允许清单） |
| **控件边界色（`--caomei-color-control-border`，`1.0.0-rc.1` 起）** | PrimeVue 输入 / 按钮边框取 `--p-content-border-color`（浅色 `#e2e8f0` 量级） | caomei 上游默认 `#8a8b8d`（浅）/ `#67676a`（深），满足 WCAG 1.4.11 的 3:1 控件边界要求 | link-governance 字段行带 L14,573 / D16,685、筛选行 L7,955 / D8,104、头部按钮带 L536 / D426；ai-tasks 单带 L23,542 / D26,961（与下一行同带，**不拆分**） | **有意不桥接**（采用上游默认；改回 `--p-content-border-color` 会退回低对比） | 不适用 | 不需要 | 不适用（预设体积负担见独立候选，尚未登记上游） | `@full-stack-master` | 已接受（进允许清单；2026-11-01 复测，归因探针实测控件边界贡献 8187 / 8190px（link-governance）与 3416px（ai-tasks）） |
| **状态文字角色（`--caomei-color-*-text`，`1.0.0-rc.1` 起）** | PrimeVue `Tag` / `Message` 的语义色**直接作为文字色**（等同 caomei 旧 tone 口径，浅色即 500 档） | caomei 浅色取深档（`success` / `warning` 直接取 `-800` 档 `#166534` / `#9a3412`，`neutral` 与 tone 分离）、暗色取 `-400`；tone 仅用于 soft 底色 | ai-tasks 单带内状态标签（探针实测 251 / 259px，与上一行同带、**不拆分**）；link-governance 0（该页无标签入画） | `-text` 桥接：light `-800`（success / warning）/ `-700`（primary / danger）、dark `-400`；`primary` 走运行时 `--p-primary-700` / `-400` | 不适用 | 不需要 | 上游已用 `-text` 角色修复（tag 注释口径：8% soft 底在 6 预设 × 明暗下 ≥ 4.5:1） | `@full-stack-master` | 已接受（进允许清单；momei 侧实测 soft 8% 底，内容面 / 次级面：浅 primary 8.72 / 8.08、success 6.66 / 6.17、warning 6.74 / 6.24、danger 5.83 / 5.40、neutral 10.36 / 9.60；深 8.21 / 7.44、9.75 / 8.85、7.68 / 6.99、6.43 / 5.88、11.38 / 10.34，闭合 backlog 短期候选 #12） |

**允许清单的灵敏度是单侧的**：判定为 `allowed = min(带内差异, 声明值)`、`剩余 = 全图差异 − Σ allowed`（`tests/visual/parity/helpers.ts`）——
故「带内差异**增长**」会被检出（剩余超阈值即红），而「带内差异**减少**」（如某处被回退成更接近 PrimeVue）不会报警。声明值一律取实测值（无余量）以保证增长方向灵敏；
如需「少则报」的对称口径，须在门禁层另设下限断言（当前未做，已登记为已知口径）。

**icon-only 刷新按钮约定**：`variant="ghost"` + `rounded` + `:label` 可访问名是迁移后的统一形态（`/admin/ai` 与 `/admin/marketing` 两处）；迁移前 PrimeVue `variant="text"` 无 `rounded`，该形态差异计入对应路由的允许清单，**不作为漂移回退**。

> 说明：表中「有意差异」条目不进允许清单（属迁移方案 §6.3 已声明项，按映射核对），其余「已接受」条目必须同时登记到 `tests/visual/parity-budget.json` 的 `allowlist`。

## 校准记录

> 校准命令：`pnpm test:visual:parity`

- 全量参考态刷新（2026-12-28，`Refresh Visual Reference` run `52317719933`，head `2b27126d`，workflow_dispatch 用户授权）：CI 重采 82 张 reference PNG 与 `reference-manifest.json`（60 张 PNG 随 Chromium 161/Playwright 1.66.1 与 1.7–1.9 后 UI 变化更新；22 张字节不变）；`pnpm prune:parity-allowlist -- --date=2026-12-28` 清零 8 条 allowlist（`admin-posts-list` / `admin-ai-tasks-list` / `admin-settings-theme` / `admin-snippets-capture` 浅深各 1 条，note 保留历史并追加清零记录）；`tests/scripts/parity-budget.test.ts` 9 passed；本机 CI 等价字体环境复跑 `test:visual:parity` 82 passed / 1 failed（`user-settings-dark` 3199px 头像区 80x120，本机 Gravatar 不可达既有环境缺口，未改参考态/预算/allowlist）。本地 HEAD `af1369ba` 相对 `2b27126d` 仅 docs/plan 与治理评估文档增量，UI 代码同源。
- 全量门禁复跑（2026-10-28，`/admin/marketing` 弹窗宽度归位）：**34/34 通过**，未归因差异 L225px / D187px；弹窗表单四带按归位后实测重新登记（L 6432/7110/1273/2846 = 17886，D 5854/8158/2215/2820 = 19234）。根因：`pages/admin/marketing/index.vue` 的 `&__dialog` 写在 scoped 块内，而 `Dialog` 由 PrimeVue 渲染到 body，选择器带不上作用域属性 → 规则长期失效，弹窗宽度随内容固有宽度漂移（caomei 字段更窄 → 542px，参考态 679px）。改为 `:style="{ width: 'min(90vw, 680px)' }"`（与 taxonomy 弹窗同一条处置通道）后宽度归位；余下差异仍为在册族字段外壳 / 按钮与字段高度引起的弹窗内纵向位移，属已归因范围。
- 全量门禁复跑（2026-10-16，组件型目标第三批次：`/admin/marketing`）：**34/34 通过**，未归因差异 **0px**；新增 4 条按 2 个对照面校准（默认视图 3 带 / 弹窗表单 4 带，声明值 = 各带实测值，求和 = 全图实测值：默认视图浅 10485 / 深 13450；弹窗表单浅 14000 / 深 14370——后者是首个**弹窗内**迁移面的逐像素对照）。
- 全量门禁复跑（2026-10-16，组件型目标第二批次：`/admin/ai`）：**30/30 通过**，未归因差异 **0px**；新增 4 条按 2 个对照面校准（stats 2 带 / tasks 1 带，声明值 = 各带实测值，求和 = 全图实测值：stats 浅 26951 / 深 27788；tasks 浅 20419 / 深 24039）。
- 全量门禁复跑（2026-10-16，组件型目标首路由批次：`/admin/categories` + `/admin/tags`）：**26/26 通过**，未归因差异 **0px**；新增 4 条按 4 个非重叠功能带校准（声明值 = 各带实测值，四带求和 = 全图实测值：浅 8985 / 深 11520、浅 8363 / 深 10925）。
- 局部门禁复跑（2026-11-06，`/admin/snippets` 整路由，**样式修复后**）：**4/4 通过**，未归因差异 **0px**；list-light 17,628px（6 区域）、list-dark 18,318px（4 个 allowlist 区域 / 5 个连通域：9,554 + 3,812 + 3,928 + 1,024）、capture-light 9,087px（2 区域）、capture-dark 9,410px（2 区域），声明值 = 各区域实测。修复前 list-dark 为 73,535px（卡片高度塌缩）。
> 参考态采集：`pnpm test:visual:reference`（待迁移路由，HEAD）与
> `pnpm test:visual:reference -- --revert=<迁移提交> --only=<route>`（已迁移路由）。
> 实测差异按 testName 落盘 `test-results/visual-parity/report/<name>.json`。
> 环境：chromium / 本机 Linux / 1440×900 / DSF1 / zh-CN / Asia/Shanghai / 浅色默认，pixel threshold 0.2。

**2026-10-14 首次实测（已迁移 3 路由，6 个 testName）**

> 预算列（16000 / 1.200%）为该次实测时的口径快照；admin 档随后于 2026-10-14 收紧为 3000px / 0.35%，现行值以 `tests/visual/parity-budget.json` 为准（下表与第 2 张表分属收紧前后两个快照，不做直接比较）。

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-comments-list-light | admin | 16000 / 1.200% | 10299 / 0.795% | 2/2 条，10299px | 0px / 0.000% | PASS |
| admin-comments-list-dark | admin | 16000 / 1.200% | 13052 / 1.007% | 1/1 条，13052px | 0px / 0.000% | PASS |
| admin-submissions-list-light | admin | 16000 / 1.200% | 8344 / 0.644% | 2/2 条，8344px | 0px / 0.000% | PASS |
| admin-submissions-list-dark | admin | 16000 / 1.200% | 10959 / 0.846% | 2/2 条，10959px | 0px / 0.000% | PASS |
| admin-external-links-list-light | admin | 16000 / 1.200% | 8992 / 0.694% | 3/3 条，8992px | 0px / 0.000% | PASS |
| admin-external-links-list-dark | admin | 16000 / 1.200% | 11597 / 0.895% | 3/3 条，11597px | 0px / 0.000% | PASS |

观察：深色主题差异普遍高于浅色（+0.1~0.3 个百分点）；已迁移 3 路由的实测差异全部落在 `admin` 默认预算内，且可被登记的区域完整覆盖。待迁移 8 路由的参考态即当前 PrimeVue 渲染（HEAD 采集），迁移落地后其用例将开始反映漂移。

**2026-10-14 第三路由实测（`/admin/waitlist`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-waitlist-list-light | admin | 3000 / 0.350% | 9533 / 0.736% | 4/4 条，9533px | 0px / 0.000% | PASS |
| admin-waitlist-list-dark | admin | 3000 / 0.350% | 15602 / 1.204% | 3/3 条，15602px | 0px / 0.000% | PASS |

几何核验（先于归因）：筛选输入两态边界均为 `x[56,316]` / `x[332,592]`（260px，±1px）；页头导出按钮两态均右对齐、高 36px。故上表差异全部为**组件替换**（字段外壳盒模型 / 表头底色 / 行高 / 按钮排版），无几何漂移。

> 全量门禁复跑（2026-10-14 第三路由批次）：`pnpm test:visual:parity` **22/22 通过**，当时已迁移 4 路由（8 testName）未归因差异均为 0；待迁移 7 路由（14 testName）实测 0px。

**2026-10-14 可见文案修复后外链页重校准（2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-external-links-list-light | admin | 3000 / 0.350% | 8992 → **7931** / 0.612% | 3/3 条，7931px | 0px / 0.000% | PASS |
| admin-external-links-list-dark | admin | 3000 / 0.350% | 11597 → **10529** / 0.812% | 3/3 条，10529px | 0px / 0.000% | PASS |

> 重校准原因：`CaomeiButton` 可见文案修复后页头按钮区域差异由 L1660 / D1685 降至 L599 / D617（文案像素恢复），允许清单同步下调到实测值本身。投稿页两条**未变**（浅 8344 / 深 10959）——其弹窗不在截图范围内。基线层仅外链页 2 张快照刷新。

**2026-10-14 第四路由实测（`/admin/ad/campaigns`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-ad-campaigns-list-light | admin | 3000 / 0.350% | 9343 / 0.721% | 4/4 条，9343px | 0px / 0.000% | PASS |
| admin-ad-campaigns-list-dark | admin | 3000 / 0.350% | 11996 / 0.926% | 4/4 条，11996px | 0px / 0.000% | PASS |

几何核验（先于归因）：表格左 / 上边界两态一致（`x=88`、`y≈235`）；页头创建按钮两态右边缘均 `x=1375`、高 36px；分页器两态**均居中**（参考内容 `x[646,793]` vs 当前 `x[668,771]`，中心均落在页面中线 `x=720`），差异为**空态行高**导致的垂直下移（参考 `y≈390` vs 当前 `y≈410`）。故上表差异全部为**组件替换**，无几何漂移；本路由门禁基线为空态，未渲染数据行，故 reason 不含 Tag tone 类归因。

> 全量门禁复跑（2026-10-14）：`pnpm test:visual:parity` **22/22 通过**，已迁移 5 路由（10 testName）未归因差异均为 0；待迁移 6 路由（12 testName）实测 0px。

**2026-10-14 第五路由实测（`/admin/ad/placements`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-ad-placements-list-light | admin | 3000 / 0.350% | 7991 / 0.617% | 4/4 条，7991px | 0px / 0.000% | PASS |
| admin-ad-placements-list-dark | admin | 3000 / 0.350% | 10643 / 0.821% | 4/4 条，10643px | 0px / 0.000% | PASS |

几何核验（先于归因）：表格左 / 上边界两态一致（`x=88`、下边框 `y≈235`）；页头创建按钮两态右边缘均 `x=1375`、高 36px；分页器两态**均居中**（参考内容 `x[646,793]` vs 当前 `x[668,771]`，中心均 `x=720`），差异为**空态行高**导致的垂直下移（参考 `y≈390` vs 当前 `y≈410`）。故上表差异全部为**组件替换**，无几何漂移；本路由门禁基线为空态，未渲染数据行，reason 不含 Tag tone 类归因。

> 全量门禁复跑（2026-10-14，第五路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 6 路由（12 testName）未归因差异均为 0；待迁移 5 路由（10 testName）实测 0px。

**2026-10-15 第六路由实测（`/admin/migrations/link-governance`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-link-governance-light | admin | 3000 / 0.350% | 32070 / 2.475% | 9/9 条，32070px | 0px / 0.000% | PASS |
| admin-link-governance-dark | admin | 3000 / 0.350% | 34819 / 2.687% | 9/9 条，34819px | 0px / 0.000% | PASS |

**本路由是当前差异最大者（约为既有 6 条路由的 2.2–4.0 倍）**，归因分三部分：① 约 20 个在册族组件替换（9 `Button` / 7 `Tag` / 4 `Select` / 2 `InputText` / 表格 7 列 + 分页器）；② 表头行高 −10px（43 → 33，被 caomei 空态行高部分抵消后表格总高仅 −3px）；③ 字段行盒 36px vs 36.39px 的 **0.39px × 2 行累计（≈0.78px）+ 取整 → 1px 文本位移**（本表第 2 行）。另注：本路由约 27% 页面高度（含分页器）在 900px 视口截图外，不在门禁比对范围。

几何核验（**本路由额外把迁移前源码临时恢复到 HEAD 就地构建一次**，取得两态同口径 `getBoundingClientRect`）：执行区网格 `y`/高 336/201 两态一致；第 2 行字段 429 → 428（−1）、筛选行 732 → 731、复选框行 562 → 561、执行动作行 606 → 605；表格 793 → 791；文档高 1247 → 1242。另修复一处本批引入的几何回归：caomei `Select` 的 `20rem` 上限（= 320px）把下拉截到 319px 内容宽（迁移前 421px），已用 `--caomei-select-max-width: 100%`（设在字段外层祖先）还原。

> 全量门禁复跑（2026-10-15，第六路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 7 路由（14 testName）未归因差异均为 0；待迁移 4 路由（8 testName）实测 0px。

**2026-10-15 第七路由实测（`/admin/subscribers`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-subscribers-list-light | admin | 3000 / 0.350% | 8635 / 0.666% | 4/4 条，8635px | 0px / 0.000% | PASS |
| admin-subscribers-list-dark | admin | 3000 / 0.350% | 14839 / 1.145% | 3/3 条，14839px | 0px / 0.000% | PASS |

**本路由是首个采用共享壳过渡组件（`AppAvatarV2`）的路由**，其差异结构与既有 `/admin/waitlist` **同型**：门禁报出的分页器区（1168px）、语言切换区（863 / 878px）、导出按钮区（494px）三处像素与 waitlist **完全一致**，差异仅在第一区（列数与内容不同：6110 vs 7008 / 9933 vs 10696）。该一致性是本路由归因可信度的主要证据。

几何核验：筛选输入参考态实测边框盒 `x56..316 / y172..210`（261×38），迁移后 `x56 / y172 / 260×36` —— 位置与宽度**精确对齐**（高度差 2px 为字段行盒 36 vs 36.39 的取整差）；表格表头底边 `y263` → `y264`（1px）。

未覆盖边界：parity 参考态为**空表**（测试环境无订阅数据），故 `AppAvatarV2` 的 caomei 分支在本路由**无截图覆盖**，仅由单测与消费处契约覆盖——首轮审计正是由此漏出「`small` 档位使头像 32px → 24px」的几何回归；该映射已改为几何保真（`large` / `xlarge` 以 `--caomei-avatar-size` 覆盖回 48 / 64px），但**覆盖的像素级验证仍缺**（静态依据 + 单测断言，待 `users` / `settings-profile` 迁移批次补实测）。

> 全量门禁复跑（2026-10-15，第七路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 8 路由（16 testName）未归因差异均为 0；待迁移 3 路由（6 testName）实测 0px。

**2026-10-15 第八路由实测（`/admin/users`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-users-list-light | admin | 3000 / 0.350% | 14019 / 1.082% | 3/3 条，14019px | 0px / 0.000% | PASS |
| admin-users-list-dark | admin | 3000 / 0.350% | 18831 / 1.453% | 2/2 条，18831px | 0px / 0.000% | PASS |

**本路由是首个参考态含数据行的已迁移列表路由**（其余为空表），差异主体为单元格渲染（`CaomeiBadge` / `AppAvatarV2` / 动作按钮组）× 行数，故允许清单显著大于空表路由。

**本批修复的两处口径问题（均在门禁内被量化）**：① `Select` 的 `class` 只落触发器、宽度钩子在字段外层（上游 §1.1）——初次实现使筛选工具条由 36px 涨到 124px、表格下移 57px（浅色实测一度 32324px / 2.494%），改包装元素约束后回到 ±2px；② 就绪口径——已迁移测试此前不消费条目上的 `stable` / `ready*`（只有 pending 测试消费），使本路由迁入后立即走严格 `networkidle`，而页面存在两条长期 pending 连接（`/api/notifications/stream` 与外部 gravatar 头像），修复为「已迁移测试与 pending 测试共用就绪口径」。

**未覆盖边界**：允许清单按当前种子数据（1 行）校准，数据量变化会改变区域像素；门禁与 E2E 的 `networkidle` 依赖外网可达性（CI 有外网、本地无外网），跨环境不可复现，已登记为后续「阻断非本地请求」收敛项。

> 全量门禁复跑（2026-10-15，第八路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 9 路由（18 testName）未归因差异均为 0；待迁移 2 路由（4 testName）实测 0px。

**2026-10-16 第九路由实测（`/admin/friend-links`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-friend-links-list-light | admin | 3000 / 0.350% | 21637 / 1.670% | 4/4 条，21637px | 0px / 0.000% | PASS |
| admin-friend-links-list-dark | admin | 3000 / 0.350% | 27190 / 2.098% | 4/4 条，27190px | 0px / 0.000% | PASS |

本页为**单文件大页面**（565 行 / 3 个表格 / 21 列），差异主体为表格渲染 × 三表叠加。

几何核验（探针实测）：区块 `x32 y168 1376x215`、split `x32 y403 1376x199`、三表 `49,237 1342x129` / `49,456 644x129` / `747,456 644x129`——**区块位置与参考态一致**；差异为 caomei 表格的**空态行更高**（caomei 空态行 97px vs PrimeVue 约 76px）——**本路由 parity 环境无种子数据**（`server/utils/seed-test.ts` 只播种 settings + posts），三表均渲染 `#empty` 空态，故差异主体是空态行 + 表头 chrome，而非数据行或标签；该高度差使 split 区顶边 `y373 → y403`（+30px），已被允许清单区域 2 覆盖。**本门禁不覆盖数据行 / `Tag` 渲染**（标签不入画）——首轮审计发现的「`CaomeiTag` 无 `value` prop 导致空标签」即由此漏出，已修复并在迁移方案 §6.2 补记该陷阱。

本批另处置上游 §1.1 的**第三次出现**（`Select` 的 `class` 只落触发器、宽度钩子在字段外层）：在**字段容器**上放开 `--caomei-select-max-width`；该口径已随第十路由批次写入迁移方案 §6.2 的**执行提示**（见下）。

**2026-10-16 第十路由实测（`/admin/posts`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-posts-list-light | admin | 3000 / 0.350% | 23277 / 1.796% | 5/5 条，23277px | 0px / 0.000% | PASS |
| admin-posts-list-dark | admin | 3000 / 0.350% | 27886 / 2.152% | 5/5 条，27886px | 0px / 0.000% | PASS |

本页是**含数据行的列表页**（parity 环境种子 1 篇文章），也是**唯一含行多选**的已迁移路由；差异主体为表格 chrome（表头 / 行底色 / 边框 / 字号）+ 选择列宽度差导致的**整表左移 18px** + 行高收缩导致的**纵向收缩**（表格总高 263.78px → 204px）。

几何核验（探针实测，迁移前 → 迁移后）：

| 元素 | 迁移前（PrimeVue） | 迁移后（caomei） | 判定 |
|:---|:---|:---|:---|
| 搜索字段 | `x88 y204.39 261×36.39` | `x88 y204 261×36` | 宽度**逐值一致**（按参考态实测约束 261px）；高差 0.39px 属字段行盒口径 |
| 聚合开关 | 40×24（`y210.58`） | 40×22（`y211`） | 高度差 2px（`--caomei-switch-height: 22px`）；标签 `x1092 84×16.09` **两态一致** |
| 状态选择器 | `x1192 160×36.39` | `x1192 160×36` | 宽度由包装元素承载（`10rem`）后**逐值一致** |
| 表格宽 | 1674px（13 列） | 1656px（13 列） | **仅选择列 52 → 34px**；其余 12 列宽**逐值一致**（240/128/112/96/112/224/128/128/70/144/112/128） |
| 表头行高 | 61.78px | 34.5px | PrimeVue 表头文本换行（2 行）vs caomei `nowrap`（1 行） |
| 数据行高 | 145px | 125px | 动作列 icon-only 按钮 40px → 36px（3 行按钮 120 → 108px） |
| 分页器中心 | `x≈720`（内容 `x568.09 w303.8`） | `x≈720`（`nav x618 w204`） | **水平居中两态一致**（token 生效）；垂直随表格总高上移 47.5px |
| 翻译徽标 | 42.81 / 44.05 × 24（`min-width` 32px / `padding 2px 4px` / `font 11.2px`） | 44.81 / 46.05 × 24（同口径 token 覆盖） | 高度 / 最小宽 / 内边距 / 字号按 `.translation-badge.p-badge` 原口径以 `--caomei-badge-*` token 还原 |
| 头部创建按钮 | `x1262 114×36.39` | `x1274 102×36` | 右边缘（x=1376）与高度对齐；宽度差属按钮排版差异 |

允许清单按 **3 个非重叠功能带**（筛选行 / 表格区 / 分页器与卡片下缘）+ 2 个头部区域登记，各带声明值 = 该带实测差异像素本身（浅 2143 + 17569 + 1747 + 955 + 863 = 23277px；深 2221 + 19488 + 4313 + 986 + 878 = 27886px，均无带外像素、无余量）。

> 全量门禁复跑（2026-10-16，第十路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 **11 路由（22 testName）** 未归因差异均为 0；当时 `PENDING_ROUTES` 为空（10 条 admin 数据列表路由全部迁移完成）。

> 迁移期参考态留存口径（**已定位，保留方式待决策**）：迁移期 PrimeVue 原貌参考态（`/admin/marketing` 批次时点 34 张，迁移收口时点共 82 张）位于提交 `43d0b43d` 的 `tests/visual/parity/reference/`（迁移收口前最后一个包含原貌的提交），可随时从 git 历史恢复；`2026-11-12` 起 HEAD 参考态已切换为 CI 复采的当前态基线，门禁转为漂移检测。原貌是否另存为 release 资产或设计文档证据目录仍待用户决策，不得从 git 历史删除该提交。

> 预算基线切换（2026-11-12）：参考态由 ubuntu runner 的 `Refresh Visual Reference` 工作流（run `43251811066`）按当前 HEAD 全量复采，`parity-budget.json` 的 82 条 allowlist 归零；本表历史「已接受（进允许清单）」行转为历史校准记录，现行判定以 `parity-budget.json` 与 CI 结果为准。

> 全量门禁复跑（2026-10-16，第九路由批次）：`pnpm test:visual:parity` **22/22 通过**，已迁移 10 路由（20 testName）未归因差异均为 0；待迁移 1 路由（2 testName）实测 0px。

> 预算与允许清单的权威值以 `tests/visual/parity-budget.json` 为准；本表为校准快照，重跑后若数值变化须同步更新。

**2026-11-18 `caomei-ui` 1.3.0 分页器漂移（`admin-posts-list`，未归因·预算内吸收）**

| testName | tier | 预算（px / 比例） | `test:visual` 实测 | 允许清单 | parity 层结论 | 责任人 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-posts-list-light | admin | 3000 / 0.350% | 1115px（约 0.09% 视口） | 空 | 未重采，预算内通过（未归因） | @full-stack-master |
| admin-posts-list-dark | admin | 3000 / 0.350% | 1115px（约 0.09% 视口） | 空 | 未重采，预算内通过（未归因） | @full-stack-master |

`caomei-ui` 1.2.0 → 1.3.0 改了 Paginator（每页条数选择器 6rem → 5rem、新增 `__report`、字段高度钉 32px），`admin-posts-list` 明暗两态的分页器区域在 `test:visual` 层产生 1115px 差异（约占 1440×900 视口 0.09%），已按上游变更归因并重采两条基线（`4a6efc75`）。**parity 层未同步重采**：`tests/visual/parity/reference/admin-posts-list-{light,dark}.reference.png` 仍为 `ccd69454`（2026-11-13 CI 复采），该两条 `allowlist` 为空、`maxDiffPixels: 3000`，故只能断言「未归因差异在 admin 预算内通过」，不能断言具体像素值——属「预算内吸收」而非「已归因」，不计入允许清单。**重采与归因**随第七十九阶段条目 4 的 CI `visual-reference-refresh.yml` 流程一并处理；在此之前，parity 的 `admin-posts-list` 绿不代表已归因。证据指针：`4a6efc75` 提交说明与 `tests/visual/__screenshots__/admin-posts-list.visual.test.ts/` 下的两条重采基线。


**2026-11-22 `caomei-ui` 1.4.0 按钮单行截断契约（`admin-theme-gallery-dialog`，已归因·重采基线）**

| testName | tier | 预算（px / 比例） | `test:visual` 实测（元素截图） | 允许清单 | 处置 |
|:---|:---|:---|:---|:---|:---|
| admin-theme-gallery-dialog-light | admin | 0 逐像素（基线层） | 4906px（0.02% / 1000×384） | 不适用 | 已归因并重采基线 |
| admin-theme-gallery-dialog-dark | admin | 0 逐像素（基线层） | 4903px（0.02% / 1000×384） | 不适用 | 已归因并重采基线 |

`caomei-ui` 1.3.0 → 1.4.0 把 `CaomeiButton__content` 改为单行截断契约（`display: block` + `min-width: 0` + `max-width: 100%` + `white-space: nowrap` + `overflow: hidden`），按钮文本不再随 flex 收缩换行。主题画廊卡片页脚按钮的自然宽度成为网格列的最小内容宽，首张卡片 **188 → 200px**、按钮宽度 4px 递增，弹窗明暗两态的元素截图产生约 4.9k 像素差异。该变化属上游为「按钮文本截断 + 溢出提示」建立的有意契约，不做反向补偿；两条基线按实测重采，parity 路由不含主题画廊，不影响允许清单。同批 `CaomeiTooltipText` 基线对齐导致的表头 +3px 已由 `styles/main.scss` 的未分层 `vertical-align: top` 抵消，`admin-comments-list` 未重采。

**2026-11-17 `AppAvatar` 生产构建尺寸缺陷修复（`user-settings`，2 个 testName）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| user-settings-light | reader | 2000 / 0.300% | 22933 / 1.770% | 2/2 条，22933px | 0px / 0.000% | PASS |
| user-settings-dark | reader | 2000 / 0.300% | 23788 / 1.835% | 2/2 条，23788px | 0px / 0.000% | PASS |

归因：`AppAvatar` 的 `xlarge` 因 `CaomeiAvatar` 的 Fragment 根丢弃 attrs，生产构建实测 40px（应为 64px）；修复后头像恢复 64px，`/settings` 卡片增高 24px，表单区与页脚区整体下移。参考态固化了该缺陷，故按两个非重叠功能带（表单区 / 页脚区）登记已归因差异，声明值 = 实测本身。下次 CI 全量重采参考态（`visual-reference-refresh.yml`）后本带可清零。依据见 `artifacts/review-gate/2026-11-17-phase78-item5.md`。

**2026-11-19 CI 全量重采与允许清单清零（`admin-posts-list` 与 `user-settings` 两处关闭）**

| testName | tier | 预算（px / 比例） | 实测（px / 比例） | 允许清单扣减 | 未归因 | 结果 |
|:---|:---|:---|:---|:---|:---|:---|
| admin-posts-list-light | admin | 3000 / 0.350% | 0 / 0.000% | 空 | 0px / 0.000% | PASS（重采后同源） |
| admin-posts-list-dark | admin | 3000 / 0.350% | 0 / 0.000% | 空 | 0px / 0.000% | PASS（重采后同源） |
| user-settings-light | reader | 2000 / 0.300% | 0 / 0.000% | 空 | 0px / 0.000% | PASS（重采后同源） |
| user-settings-dark | reader | 2000 / 0.300% | 3199 / 0.247% | 空 | 3199px（本机数据态差异，见下） | 本机 FAIL / CI 裁决 |

参考态与 `reference-manifest.json` 由 CI `visual-reference-refresh.yml`（run [44521494648](https://github.com/CaoMeiYouRen/momei/actions/runs/44521494648)，2026-11-19，HEAD `bc93c165`）同一次运行产出，82 张参考态中 45 张有字节变化，其余同内容；覆盖后 `pnpm prune:parity-allowlist` 将 `user-settings-light` / `user-settings-dark` 各 2 条允许清单清零（`parity-budget.json` 现无非空 allowlist），`admin-posts-list` 的「未归因·预算内吸收」行随之关闭。

本机复跑 `pnpm test:visual:parity` 得 82 passed / 1 failed：`user-settings-dark` 在 `440,280 80x120`（`/settings` 头像区）差 3199px。逐像素定位为**头像兜底渲染差异**——CI 参考态与 CI 实际态均渲染 `CaomeiAvatar` 默认人形兜底，本机 `TEST_MODE` 服务渲染出首字母兜底（`aria-label="Test Admin"`），属本机测试数据 / 会话态差异而非代码差异；同一次本机运行的 `user-settings-light` 为 0 差异。按 [测试规范 §7](../../standards/testing.md)「本地 flake 与渲染态差异以 CI 为裁决」，该条目结论以 CI `Test` 工作流的 Visual Regression 作业为准；若 CI 同点失败则回退本条参考态并重开允许清单。

## 2026-12-12 `caomei-ui` 1.7.0 升级（同环境对照，已归因）

-   **交付面**：`caomei-ui@1.7.0` 已发布并升级；`Select` 的 `class` / `style` 改落字段外层（A 方案，`bd9da8c`），`manualSorting` / 表级 `#header`·`#footer` / `selectionColumnWidth` / 列 `minWidth` / Avatar `xlarge`·图片 attrs 同时可用。默认浮层层级与 1.6.0 一致（`overlay 1000` / `modal 1001` / `dropdown 1050` / `tooltip 1060` / `toast 1100`）。
-   **对照方法**：同容器分别构建 1.6.0 / 1.7.0，全量采集 29 张截图后逐像素比较；本机 1.6.0 对照跑即 25 项失败 / 27 项通过 / 2 项跳过（共 54 项，容器字体栅格化漂移），故不以本机截图覆盖仓库基线，CI 仍为最终裁决。
-   **结果**：23 / 29 张逐像素一致；3 个场景差异如下：

| 场景 | 差异像素 | 归因 | 处置 |
|:---|:---|:---|:---|
| `admin-theme-settings` light / dark | 21073 / 21016px | `Select` 的 `class` 落点变更使 `mt-2` 生效，面板下移 8px（上游 A 方案预期修复） | 接受，待 CI 基线刷新 |
| `admin-posts-list` light / dark | 3082 / 3022px | `Paginator` 新增「x 到 y 共 n 条」区间文案（上游 1.7.0 新功能） | 接受，待 CI 基线刷新 |
| `admin-theme-gallery-dialog` light / dark | 5 / 4px | 关闭按钮图标抗锯齿边缘 | 接受，随下一次基线刷新覆盖 |

-   **基线刷新**：上述 6 张基线须以 CI `Visual Screenshots` 失败产物的 `-actual.png` 为准刷新（沿用 `19eac0b6` 先例），不得使用本地容器截图；其中 gallery 的 4–5px 在 `maxDiffPixels: 200` 预算内，可随批刷新，必刷为 theme-settings 与 posts-list 各 2 张。2026-12-12 已按 CI run `48956555739` 的 4 张 actual 重采。
-   **parity 允许清单**：`admin-settings-theme-light` **17,410px / 1.343%**、`admin-settings-theme-dark` **17,360px / 1.340%**（区域 `1040,200 360×520`）在 `tests/visual/parity-budget.json` 登记为通道④（上游 A 方案交付）允许清单，待下一次 `Refresh Visual Reference` 重采后清零；旧参考态不含 8px 位移，重采后同源归零。
-   **Visual Mobile 播种竞态**：`mobile-home-{light,dark}` 2026-12-12 CI 失败为 TEST_MODE 首屏未拿到 `.article-card`（实际图为空列表），非 1.7.0 渲染差异；已给移动路由补 `requireSelector: '.article-card'` 有界刷新重试（最多 20s，与桌面 parity 同口径）+ 最后 5s 可见性硬失败，移动基线不重采。
-   **四类交互探针**：Dialog / Drawer / Confirm 层级、图片预览工具条与缩放旋转、Input 焦点环与 label 关联、Button 键盘焦点 / 禁用态均通过；证据见 [1.7.0 升级记录](./2026-12-12-caomei-ui-1.7.0-upgrade.md) 与 `artifacts/review-gate/2026-12-12-caomei-1.7.0/`。

## 待上游反馈（通道④）

当前无「①~③ 均不可解」的未决项：分页对齐、行内图标按钮、`Select` 的 `class` / `style` 落点（1.7.0 A 方案）均已交付；DataTable 选择列 / `#header`·`#footer` / Avatar `xlarge`·图片 attrs / `manualSorting` 已随 `1.7.0` 发布，momei 侧按需采用（见 [2026-09-25 上游反馈清单](./2026-09-25-caomei-ui-upstream-feedback.md) 与 [backlog](../../plan/backlog.md)）。

后续若出现新缺口，按下方模板产出 issue 草稿，并在本表新增行（通道④列填写 issue 链接）。

## 2026-11-22 依赖升级批次的视觉归因方法（第八十二阶段）

-   **先对照构建再归因**：依赖升级（如 `caomei-ui@1.4.0`）出现视觉差异时，先用上一版本做对照构建，排除既有漂移，再用 DOM 计算样式 / 几何探针定位，最后才决定是否重采基线；禁止直接改参考态「变绿」。
-   **fragment 根导致 attrs 丢失**：`CaomeiButton` 自 1.4.0 起根节点为 `CaomeiPassthrough` fragment，父组件 scoped 属性不再落到单个元素；需要承载尺寸 / class 时用自有包装元素（`AppAvatar` 同类处置）。
-   **`CaomeiTooltipText` 的基线对齐**：其默认 `inline-block` 基线对齐会把表头行盒抬高约 3px；已由 `styles/main.scss` 的未分层 `vertical-align: top` 抵消（实测行高 32.59 → 35.69px 后恢复），`admin-comments-list` 无需重采；上游若修正行盒需复核该补偿。
-   **单行截断契约**：按钮在 flex 场景下的单行截断由上游 `white-space` / `overflow` 决定，包装层不要重复声明，否则与升级后的默认行为叠加产生位移。

> 依据：`artifacts/review-gate/2026-11-22-caomei-ui-1.4.0.md`。

## 上游反馈模板（通道④）

无法用通道 ①②③ 解决时，产出 issue 草稿，至少包含：

1. **现象**：页面 / 组件、区域、差异表现（截图与坐标）；
2. **最小复现**：最小 props / 插槽组合 + 期望 vs 实测（含像素量 / 色值）；
3. **期望 token**：期望上游提供的 `--caomei-*` token（名称与语义）或 prop / 插槽；
4. **影响面**：本仓库命中的路由 / 组件数量 + 当前临时写法（包装层 / 选择器覆盖）。

已提交的上游反馈与落点记录见 [2026-09-25 上游反馈清单](./2026-09-25-caomei-ui-upstream-feedback.md)。
