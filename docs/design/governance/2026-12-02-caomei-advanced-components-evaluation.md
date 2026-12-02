# caomei-ui 高级组件接入评估（富文本 / 图表 / 二维码）

- 日期: 2026-12-02
- 目的: 评估把富文本、图表、二维码等组件替换为 caomei-ui 高级组件，简化接入方式；未使用到的组件不替换；替换前先建立视觉基线。
- 结论: 富文本**可替换**（进入 backlog 首期）；图表**不是等价替换**（仓库当前无图表库，属新增可视化能力，先 POC）；二维码**不做**（仓库未使用 QR 生成，且 caomei-ui 1.4.0 未提供 QR 组件）。

## 1. 现状清点

| 领域 | 现状 | 使用面 | 接入方式 |
| :--- | :--- | :--- | :--- |
| 富文本 | `mavon-editor@^3.0.2`（Markdown + 预览） | `components/admin/mavon-editor-client.client.vue` 统一封装；消费于 `pages/admin/posts/[id].vue`（文章编辑）与 `components/admin/marketing-campaign-form.vue`（营销推送弹窗） | 封装内动态引入、`patchMavonEditorComponent` 兼容补丁、自定义 toolbars / 预览渲染 / 代码复制增强（`utils/web/admin-markdown-editor.ts`） |
| 图表 | 无图表库 | `components/admin/ai/stats-overview.vue` 4 组统计为文本列表；`pages/admin/index.vue` 趋势为文本列表 | 无第三方依赖；也无 ECharts / Chart.js |
| 二维码 | 无 QR 生成库 | `utils/shared/commercial.ts` 的 `image` 字段只承载用户上传的图片（公众号二维码等） | 仅图片展示 |

## 2. caomei-ui 能力与代价（1.4.0）

| 组件 | 能力 | 新增 peer | 判定 |
| :--- | :--- | :--- | :--- |
| `CaomeiRichTextEditor` | Markdown `v-model`、预览、toolbars、uploader、只读/禁用/高度、主题与 locale 跟随宿主 | `md-editor-v3@^7.1.0` | **可替换**。输出仍是 Markdown，数据模型不变 |
| `CaomeiChart` | ECharts `option` 原样透传、`height` / `autoresize` / `loading`、联动 | `echarts@^6` + `vue-echarts@^8` | **非等价替换**。仓库当前没有图表实现，「替换」实为新增可视化；需先定图型与页面，再评估包体 |
| 二维码 | 无 | — | **不做** |

补充：`CaomeiDataView` / `CaomeiTimeline` / `CaomeiTransfer` / `CaomeiCascader` / `CaomeiRating` / `CaomeiTagsInput` 等高级组件当前要么已在册使用、要么仓库无对应 ad-hoc 实现，按「未使用不替换」原则本批不接入。

## 3. 富文本替换面与风险

替换面集中在 3 个文件：`mavon-editor-client.client.vue`、`utils/web/admin-markdown-editor.ts`、`marketing-campaign-form.vue`（文章编辑页只消费封装）。

高风险点：

1. **toolbar 契约**：当前按 `createAdminMarkdownToolbars({ enableImageUpload, enableSave })` 生成并按能力开关；md-editor-v3 的 `toolbars` 是字符串列表，需要重排映射，且「保存 / 图片上传」入口在两种编辑器的挂载方式不同。
2. **图片上传**：现有 `onImgAdd` 走项目直传 / 图床上传；`CaomeiRichTextEditor` 用 `uploader(files) => urls`，需要把上传结果回填为 Markdown 图片，失败提示沿用现有 toast。
3. **预览增强**：代码块复制按钮、外链跳转、KaTeX 均已由现有 wrapper + `initRenderedMarkdownCodeGroups` 承担；md-editor-v3 自带预览管线，需要确认复制按钮与暗色 code style 不丢。
4. **主题 token**：现有 3 个 `--momei-md-*` 背景变量需映射到 caomei 主题 / 暗色状态，避免替换后编辑器底色与页面不同步。
5. **SSR / ClientOnly**：编辑器仍须 `ClientOnly` + 异步加载，保持首屏包体不回归（`coreEntryJs` 310KB / `keyCss` 14KB 预算）。

## 4. 图表 POC 前置

- 现状无图表库，直接把文本统计改成图表会改变信息密度与可读性，属产品变更而非组件替换。
- POC 只做一个代表页：`/admin/ai` 的「使用统计」（状态 / 类别 / 计费 / 失败阶段四组）。以 `CaomeiChart` + 暗色主题出 2–3 个图型对照，确认可读性、空数据与加载态后再决定是否全量。
- 包体影响只在 admin 异步面；`maxAsyncChunkJs` 排除 admin 路由，但仍需 `test:perf:budget:strict` 复测并把新增依赖记入台账。

## 5. 视觉基线（替换前必须完成）

现有覆盖：

- parity 已覆盖 `/admin/ai`（统计页签）与 `/admin/marketing`（列表 + 创建推送弹窗，弹窗内含 mavon 编辑器），admin 23 条 + reader 18 条参考态。
- 基线层已覆盖 `admin-posts-list`、`admin-marketing`、`admin-theme-*` 等列表与弹窗，但**未覆盖文章编辑页 `/admin/posts/[id]`**（parity 明确排除：无稳定 id / 无 heading）。

替换前基线动作（按顺序）：

1. **先采参考态**（仍是 mavon 实现）：`pnpm test:visual:reference` 按需重采；新增文章编辑页定向 spec（TEST_MODE 种子文章 id，覆盖空编辑器 / 有内容 / 预览三态）与营销弹窗编辑器态。
2. **记录差异口径**：admin 档 parity 预算（`tests/visual/parity/budget.ts`）+ 定向 spec 的像素阈值；编辑器属于「迁移面」，布局变化必须登记偏差处置与归因，不得直接放宽预算。
3. **替换后对比**：`pnpm test:visual`、`pnpm test:visual:parity`，diff 在预算内才算通过；出现可接受视觉变化时按视觉偏差处置表登记。
4. **移动端**：编辑器仅管理端，移动基线不强制新增，但营销弹窗在窄屏下需补 1 条移动参考态。

## 6. 验收与回滚

- 富文本：文章编辑 / 营销推送两处内容可保存、图片上传、预览代码复制、暗色主题与四语 locale 正常；`pnpm lint` / `typecheck` / 定向测试 / 视觉与 parity 通过；`test:perf:budget:strict` 不回归。
- 回滚：保留 `AdminMavonEditorClient` 组件名与 props，内部切实现；回滚只需恢复 wrapper 与依赖，消费方零改动。
- 图表：POC 验收为「图型可读 + 空数据/加载态 + 包体预算通过」，未通过则不进入正式批次。

## 7. backlog 落项建议

- 新增长期主线 **#12 caomei-ui 高级组件接入**，期 1 富文本、期 2 图表 POC；二维码不排期。
- 遵循「未使用不替换」「无视觉基线不替换」「不放宽视觉 / 包体预算」三条红线。
