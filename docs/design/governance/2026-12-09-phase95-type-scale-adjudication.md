# 95.4 非字阶字号逐档判定记录（2026-12-09）

> 对应 95.4.1 / 95.4.2：对 inventory 报出的 90 条非字阶 `font-size` 逐档判定。事实源为 `pnpm governance:inventory:font-sizes`（回退后复跑：声明 463 / token **371（80.13%）** / 非字阶 90 / scss 变量 2）。正式目标见 [项目计划](../../plan/roadmap.md) 95.4 与 [待办](../../plan/todo.md)。

## 1. 判定口径

- 只做「等值或亚像素级等值」（`font-size` 计算值差值 ≤0.4px）的替换，不做按现值批量归一。
- 例外必须写明技术理由（移动端防缩放、相对单位、运行时变量、流体排版）。
- 需要设计判断的档位（0.65 / 0.7 / 0.8 / 0.9rem、1.2 / 1.35 / 1.75 / 2 / 2.5 / 3rem 等）保持原值，登记为待设计确认。
- 「≤0.4px」仅指 `font-size` 计算值，不代表渲染零差异（行高、截断、滚动条可能连带变化）。

## 2. 本批判定与回退（kill-switch 触发）

- 曾判定可替换的 5 处：`0.9375rem`×2（snippet-bookmarklet / snippet-aggregate-dialog）、`0.935rem`×2（post-tts-dialog）、`0.825rem`（post-history-panel），差值分别 +0.2 / +0.24 / -0.2px。
- **按阶段 kill-switch 全部回退**（工作区已恢复原值）：`pnpm test:visual:parity` 本机 **82 条视觉比对全部失败、0 条通过**（唯一 `✓` 是 installation 路由登记断言），差异幅度 **0.293%–2.09%（中位 0.601%）**，覆盖未改动的公开页（about / feedback / friend-links / user-agreement 等）与后台列表页，且含多处页内大块（feedback 160,80 1040x440 22,933px 等）。参考态最近更新 `c363878d`（2026-12-09 15:15），但 master 在 15:57–20:35 的 6 个提交只能解释全局头带，无法解释上述页内大块；在无法逐区归因的前提下，按登记口径触发 kill-switch，不得继续落地替换。
- 结论：非字阶保持 **90 条**，token 化 **371 / 463（80.13%）**；本批不产生渲染变化。

## 3. 例外登记（保留原值；3 处 16px 已补注释）

| 取值 | 数量 | 理由 |
| :--- | ---: | :--- |
| `16px` | 3 | 移动端输入控件防 iOS 聚焦自动缩放：`styles/main.scss`、`comment-form.vue`、`subscriber-form.vue`（已补注释） |
| `16px`（图标字体） | 1 | `styles/iconfont/iconfont.css` 为图标字体基字号（生成文件），不参与字阶，单独登记 |
| `clamp(...)` | 3 | 流体排版（hero / 阅读页标题），随视口变化，不映射固定字阶 |
| `var(--reader-font-size) !important` | 1 | 阅读器用户可调字号，运行时变量 |
| `inherit` | 2 | 继承父级语义（表格 / 表单内联提示） |
| `em` 系列（0.9em×4 / 0.85em / 1.1em / 1.25em / 1.5em / 1.75em / 2.25em / 2.5em） | 11 | 相对父级字号，随宿主组件缩放 |
| `10px !important` | 1 | 徽标角标等极小装饰文本，低于 xs（12px） |

## 4. 待设计确认（下一批候选）

- 0.65rem（`calendar-view.vue`）、0.7rem（10）、0.8rem（11）、0.9rem（9）、0.92 / 1.05 / 1.15 / 1.2 / 1.35 / 1.4 / 1.8 / 2 / 2.5 / 3 / 3.5 / 3.75rem 与 `.section__title` 的 1.75rem。
- `.section__title`（`styles/main.scss` 的 md 以下）位于 2xl 与 3xl 之间，属展示型标题档位，改动会改变首屏版式，需设计与视觉基线确认。
- 对账：§3（22）+ §4（63）+ §2 暂缓 5 处 = **90**。
- 暗色 tint（`primary-50/100` 与 `surface-0`）属 UI 自检 S2 专项，与字号解耦，保留在 backlog #11。

## 5. 参考态漂移抽样核实（2026-12-10）

按用户要求「先看几个例子，核实问题与原因后再决定是否全部重采」，抽样 `about-light` / `feedback-light` / `admin-comments-list-light`：

| 项 | 实测 | 说明 |
| :--- | :--- | :--- |
| 页面布局 | 元素横向范围一致（如 about 顶部 35–1394），无位移 / 重排 | 字号、行高、宽度未变 |
| 差异分布 | 仅落在文本行（about 5 个文本带：23–38 / 413–469 / 503–525 / 582–590 / 845–874）；行/列位移 ±2px 不能让差异下降 | 非整体平移或重排 |
| 字形墨量 | 参考 19,986 深色像素 vs 当前 21,183（+6%）；文本列剖面相关性 0.98、IoU 0.84 | 字位一致、笔画略粗 |
| 确定性 | 同环境连续两次采集**逐像素一致**；Chromium 151 与 159 两个本机版本输出也逐像素一致 | 非随机抖动、非浏览器版本差异 |
| 代码面 | `c363878d..HEAD` 无 font-family / font-weight / line-height / letter-spacing 全局改动；`public.json` 文案与 demo seed 未变 | 非本阶段改动、非内容变更 |

- 结论：参考态与当前环境的**字体栅格化（fontconfig / FreeType / 字体文件）**不一致，布局与内容相同；本地 parity 不能据此判红 95.4，也不应把本机渲染重采进仓库。
- 建议路径：先在 CI 运行 parity（CI 为项目定义的最终裁决）；若 CI 同样整批失败，再在 CI 环境重采参考态并单独提交，而不是本地重采。

## 6. 验证与未覆盖边界

- `pnpm governance:inventory:font-sizes`：声明 463 / token 376（81.21%）/ 可等价替换 0 / 非字阶 85（回退前口径；回退后为 90）。
- `pnpm lint:css` → 0 error；`pnpm exec eslint`（相关组件）→ 0。
- `pnpm test:visual:parity` → 82/82 失败，原因未逐区归因（本批按 kill-switch 回退，未落地任何替换）。
- 未做真实浏览器 `getComputedStyle` 取证：本批无渲染变化，不需要为该 5 行提供复验；下一批设计确认后再按 `ui-validator` 取证。
- 声明的 `非字阶 90 → 85` 不再成立（替换已回退）；待设计确认后另批处理。
