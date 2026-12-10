# 93.3.2 字号字面量 token 化评估

> 评估日期：2026-12-07。关联：第九十三阶段 93.3.2（P2）、[前置缺口记录](archive/2026-12-06-phase93-type-scale-gap.md)。

## 结论（建议方案 B）

在**不改变任何字号现值**的前提下，93.3.2 可完成 **45 处**首批替换：

1. **32 处 SCSS 变量 → 现有 token**：`$font-size-*` 与 `--m-font-size-*` 逐档等值（xs / sm / base→md / lg / xl / 2xl / 3xl / 4xl），属此前 inventory 归为 `scss-variable`、未计入「可等价替换」的遗漏项。
2. **13 处 `0.8125rem` → 新增 1 个等值 token**：`--m-font-size-xs-wide: 0.8125rem`（13px，用于次级说明文字），字阶由 11 档扩到 12 档。

合计 45 处 ≥ 验收要求的 40 处，且所有替换均为精确等值，不产生视觉变化。

## 现状复算

`pnpm governance:inventory:font-sizes`（2026-12-07）：

- `font-size` 声明 462 处；token 325（70.35%）、off-scale 103、scss-variable 34。
- 「字阶口径内可等价替换 0」只比较字面量与现有 token，**未覆盖 SCSS 变量**，因此前次结论过于保守。

## 替换清单

### A. SCSS 变量 → token（32 处 / 8 文件）

| 文件 | 处数 | 变量 |
| :--- | ---: | :--- |
| `pages/benefits.vue` | 20 | `4xl` ×1、`3xl` ×1、`xl` ×2、`lg` ×3、`sm` ×8、`xs` ×2、`base` ×3 |
| `components/commercial-link-section.vue` | 3 | `lg`、`sm`、`xs` |
| `components/settings/settings-commercial.vue` | 2 | `2xl`、`sm` |
| `components/admin/settings/commercial-settings.vue` | 2 | `lg`、`sm` |
| `components/app-empty-state.vue` | 2 | `base`、`sm` |
| `components/admin/settings/setting-audit-log-list.vue` | 1 | `lg` |
| `components/admin/posts/post-social-dialog.vue` | 1 | `sm` |
| `components/commercial-link-dialog.vue` | 1 | `sm` |

映射：`xs→--m-font-size-xs`、`sm→sm`、`base→md`、`lg→lg`、`xl→xl`、`2xl→2xl`、`3xl→3xl`、`4xl→4xl`。

### B. `0.8125rem` → `--m-font-size-xs-wide`（13 处 / 8 文件）

| 文件 | 处数 |
| :--- | ---: |
| `pages/posts/post-detail.scss` | 3 |
| `components/admin/posts/post-tts-dialog.vue` | 3 |
| `pages/installation.vue` | 2 |
| `components/travellings-link.vue` | 1 |
| `components/admin/posts/post-editor-rewrite-compare.vue` | 1 |
| `components/admin/posts/post-editor-consolidated-review-panel.vue` | 1 |
| `components/admin/posts/_editor-panel-shared.scss` | 1 |
| `components/admin/settings/theme-config-section.vue` | 1 |

命名沿用现有 `sm-tight` / `sm-relaxed` / `md-wide` 的「基础档 + 方向」口径：`xs-wide` 表示比 `xs`（12px）略宽的 13px 档。

## 明确保留（不计入本轮）

| 位置 | 原因 |
| :--- | :--- |
| `components/comment-form.vue` / `components/subscriber-form.vue` / `styles/main.scss` 的 `16px` | 公开表单 input 的 iOS 聚焦缩放保护，必须保持物理 16px，不能被根字号缩放 |
| `styles/iconfont/iconfont.css` 的 `16px` | 图标字体尺寸，不是文本字号 |
| `public/feed-style.css` 的 `16px` | 独立 feed 样式，不依赖应用 `:root` token |
| `0.8rem` / `0.9rem` / `0.7rem` / `2rem` / `2.5rem` 等 | 一次性或组件特有档位；扩展这些会显著增加字阶债务，本轮不做 |

## 预期 inventory 结果

| 指标 | 当前 | 方案 B 后 |
| :--- | ---: | ---: |
| token | 325（70.35%） | **370（80.09%）** |
| off-scale | 103 | **90** |
| scss-variable | 34 | **2**（仅 `_admin-form.scss` 的局部 `$size`） |
| 字面量总数 | 136 | **91** |

## 风险与验证

- 风险：SCSS 变量替换为 CSS 变量后，若某处位于 `@media` 查询或 `calc()` 的静态求值位置会失效；已确认 32 处全部是 `font-size:` 声明，均可用 CSS 变量。
- 风险：CSS 变量只在 `:root` 定义；组件 scoped 样式可正常继承，无层级/作用域阻断。
- 风险：新增 `xs-wide` 属字阶扩展，需要设计口径确认；取值与 13px 现值完全一致。
- 验证矩阵：
  - `pnpm governance:inventory:font-sizes` 前后对比（token / off-scale / scss-variable）；
  - `pnpm lint:css` / `pnpm typecheck`；
  - 受影响公开页（benefits / post-detail / installation / travellings / commercial）与后台编辑器面板 390 / 768 / 1440 明暗截图；
  - `test:visual` 定向（受影响页面）确认零像素差异。

## 方案对比

| 方案 | 内容 | 替换数 | 字阶变化 | 结论 |
| :--- | :--- | ---: | :--- | :--- |
| A | 仅 32 处 SCSS 变量→token | 32 | 不变 | 未达 ≥40，需改验收 |
| **B（推荐）** | A + 新增 `xs-wide` 并替换 13 处 | **45** | 11→12 档 | 达验收且零视觉变化 |
| C | 再扩 `0.8` / `0.9` / `0.7` 等 | 70+ | 11→15+ 档 | 字阶债务过大，不建议 |
| D | 推迟到字号归一专项 | 0 | 不变 | 阻塞本阶段 93.3 |

## 实施结果（2026-12-07）

- 已按方案 B 完成 **45 处**替换：32 处 `$font-size-*` → 现有 token，13 处 `0.8125rem` → 新增 `--m-font-size-xs-wide`。
- `pnpm governance:inventory:font-sizes`：token **370 / 462（80.09%）**、off-scale **90**、scss-variable **2**，与评估预期一致。
- 未改动任何字号现值；16px 输入防缩放、图标字体与独立 feed 样式按计划保留。
- 验证：`pnpm lint:css` / `pnpm typecheck` / `pnpm build` 通过；受影响页 390/768/1440 明暗共 18 张截图见 `artifacts/review-gate/2026-12-07-phase93-font-sizes-*`，计算样式抽查字号未变；CI Visual Regression 作为最终视觉回执。
