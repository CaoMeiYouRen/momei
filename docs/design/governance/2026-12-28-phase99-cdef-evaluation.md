# 第九十九阶段后续候选 C / D / E / F 评估（2026-12-28）

> 依据：用户裁定「继续 99.3–99.4 并评估 C / D / E / F」。本文件只做**评估与建议**，不自动立项、不纳入当前阶段执行面、不修改 `todo.md` 中未授权候选范围；候选定义与原始评分见 [第九十九阶段候选草案](./2026-12-16-phase99-candidates.md) §二。
> 评估口径：沿用 `(Value + Alignment) / (Difficulty + Risk)` 与受控档标记；事实基线为 2026-12-28 本地 `HEAD 2b27126d`（`caomei-ui 1.9.1`）及当日复跑的只读审计。

## 1. 评估总表

| 候选 | 可证伪验收成立前提 | 可行性 | 风险 | 成本（大/小/commits） | 安全 / 兼容影响 | 建议优先级 | 是否建议进入下一阶段 |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: | :--- |
| **C** UI 暗色 tint S2 + 9 档字号 | 需用户/设计先给出暗色 tint 目标值与 9 档字号取舍 | 高（token/声明级改动） | 中-高（全站 4 主题与视觉基线联动） | 1-2 / 3-4 / 4-6 | 低（纯 CSS token/样式） | P2（前置未满足） | **有条件候选**：设计确认后可进入；无目标值不实施 |
| **D** 性能基线与包体 / CWV 校准 | 需确认 CWV 重采口径、可接受预算收紧幅度与是否接受重采波动 kill-switch | 中（依赖稳定 runner / 3 次中位数） | 中（共享主机与外链干扰；shared 余量仅 ~2.2KB） | 1-2 / 2 / 3-4 | 低（仅预算/基线；不引入运行时依赖） | **P1** | **建议优先进入下一阶段**（先归因/复测，不无数据调阈值） |
| **E** 文档前门 P2 后续切片 | 触发条件「前门回归 ≥1 次或下一阶段有容量」未命中；需 owner 确认容量 | 中（脚本→目录迁移→翻译三分块） | 中（23+ 镜像/链接联动，易超单批） | 1-2 / 2-4 / 2-3（最小）～6-8（全量） | 低（仅文档，不改运行时） | P3 | **暂不进入**；保留短期候选 #5，容量允许时只取最小脚本切片 |
| **F** 脚本误报修正与注释漂移首批 | 无硬前置；`governance:check:scripts` 与 `comment-drift` 可即时复算 | 高 | 低 | 1 / 2 / 2-3 | 低（脚本/文档/注释） | P2 | **建议与 D 同批或紧随进入**（低成本清零 1 条 documented-missing + 首批注释漂移） |

> 评分复核：C 维持 **1.4**（受控档）；D 维持 **1.4**（受控档）；E 维持 **1.4**（受控/容量确认档）；F 维持 **1.67**。本轮无新证据上调/下调评分。

## 2. 候选 C：UI 暗色 tint S2 修复与 9 档字号人工审查（主线 #11，受控档）

- **当前事实（2026-12-28 复算）**：
  - 字体清单 `pnpm governance:inventory:font-sizes`：464 条声明，token 化 397（85.56%），off-scale 仍为 65（可等价替换 0）；98.2 已关闭的 17 取值 3 档 21 条中 20 条替换、1 条 feedback 视觉回退；仍待人工审查 9 档 25 条、5 档 17 条例外保持原值。
  - 暗色 tint：`styles/main.scss:321-322` 仍为 `--m-primary-50: color-mix(in srgb, var(--m-primary), white 95%)` / `--m-primary-100: ... white 90%)`，在 dark 下接近白色；98.2.1 探针确认 `setting-explanation-card` 等消费面存在近白底（`artifacts/review-gate/2026-12-15-phase98-98.2.1-tint-probe.json`）；精确 token 消费（复算命令） `grep -rnE 'var\(--m-primary-(50|100)\)' styles components pages layouts | wc -l` = 38 行（覆盖多组件与四套主题；若按全字面 `primary-50|primary-100` 统计为 66 行，含定义/注释）。
- **可行性**：tint 修复可在 `styles/main.scss` token 层集中调整（建议向 `--m-surface` 混合），但需给出明确混合比例/目标值与暗色对比度计算；字号需逐个档位人工判定并仅替换获批档位，二者均为高确定性可控改动，但缺少设计输入无法开工。
- **风险 / kill-switch**：暗色 token 影响 4 套主题与多处暗色基线；字号影响 `.section__title` 等首屏排版；若任一主题 / 改动页差异无法逐条归因或 off-scale 未下降，停止替换并回退该批。
- **安全 / 兼容**：仅 CSS token 与样式声明；无 API/鉴权/数据结构变更；但视觉基线需按预期差异归因，不得批量重采或用本机字体覆盖 CI 参考态。
- **建议**：保留受控档；**不进入下一阶段首批**，除非用户/设计先给出 tint 混合目标与 9 档字号取舍清单。若获得确认，可拆为 C1（tint token + 对比度探针）与 C2（获批字号替换）两批。
- **证据/追溯**：`styles/main.scss:321-322`、`artifacts/review-gate/2026-12-15-phase98-98.2.1-tint-probe.json`、[98.2 字号裁定](./2026-12-15-phase98-type-scale-adjudication.md)。

## 3. 候选 D：性能基线与包体校准（主线 #8，受控档）

- **当前事实（2026-12-28 复算）**：
  - 包体预算基线 `.github/perf/bundle-baseline.json` `timestamp = 2026-12-17`；`caomei-ui 1.9.1` 构建后 `test:perf:budget:strict` PASS：`coreEntryJs` 257.33/310KB（余约 17%）、`maxAsyncChunkJs` 94.43/100KB（余约 5.6%）、`maxSharedChunkJs` 189.83/192KB（**余约 2.17KB / 1.1%**）、`keyCss` 27.78/32KB（余约 13%）、`prIncrementJs` −37.09/20KB。
  - `keyCss` 2026-12-17 已由 24KB 重定标至 32KB（Nuxt 4.7 / Vite 8.4 / Rolldown 1.5 共享组件 CSS 合并进入口样式；见 [2026-12-17 重定标](./2026-12-17-bundle-budget-recalibration.md)）；`maxSharedChunkJs` 为 markdown-it 共享栈，余量极小但当前门禁通过。
  - CWV 基线 `.github/perf/cwv-baseline.json`（desktop）与 `.mobile.json` 仍为 `timestamp = 2026-11-27`，`environment.commit = null`，距当前 HEAD 已跨 31 天与多轮依赖/组件库升级；现有本地 UI 审计 Lighthouse 首页 CLS 0.119、Accessibility 96、Performance 类分数受本地 TEST_MODE/共享宿主影响（不可直接作为生产 CWV 基线）。
- **可行性**：包体归因可在本地/CI 用同一构建产物稳定复算；CWV 需 `test:perf:cwv:gate` / `test:perf:cwv:mobile` 在稳定环境（production build、3 次中位数）重采，受共享主机与外链超时影响，需预留失败/回退路径。当前 `maxSharedChunkJs` 余量仅 1.1%，不先复测就无法判断是否需收紧/拆分，因此 D 的实际信息价值高于表面评分。
- **风险 / kill-switch**：CWV 重采波动无法归因或重采后 CI 门禁持续失真 → 保留旧基线与预算，仅落归因文档并回写主线 #8；不得无复测数据调整阈值；任何阈值变更须性能规范三处联动（baseline / script / docs）。
- **安全 / 兼容**：只读测量与基线/文档调整，不改运行时行为、不引入依赖；需防止为通过门禁放宽预算。
- **建议**：**建议进入下一阶段首批**（优先级 P1）。切片建议：D1 复测当前 HEAD 包体并对 `keyCss` / `maxSharedChunkJs` 做归因（只评估、不先改阈值）；D2 在稳定环境重采桌面 / 移动 CWV 基线并跑双门禁（失败按 kill-switch 保留旧基线）；D3（需 owner 确认）再决定是否收紧/调整预算。
- **证据/追溯**：`artifacts/phase99-caomei-191/perf-budget.log`、`.github/perf/{bundle,cwv}-baseline*.json`、[2026-11-27 CWV 断言门禁](./2026-11-27-cwv-assert-gate-and-mobile-baseline.md)、[2026-12-17 重定标](./2026-12-17-bundle-budget-recalibration.md)。

## 4. 候选 E：文档前门 P2 后续切片（短期候选 #5，受控/容量确认档）

- **当前事实（2026-12-28 复算）**：
  - 触发条件「前门回归 ≥1 次或下一阶段有容量」未命中：issue #1178 已于 2026-12-14 关闭，短期候选 #5 维持“延后”；近期 docs 门禁与链接检查全绿，无前门回归记录。
  - `package.json` 无 `check:front-door` / `check:human-docs` 脚本，`scripts/docs/` 现有 8 个检查脚本；`server/routes/llms.txt.ts` / `llms-full.txt.ts` 已存在；`docs/` 下 Markdown 418 个（HEAD 2b27126d 原为 417，本次评估文档新增 1 个）、`docs/guide/` 14 个；设计口径见 [文档前门与分层设计](./2026-12-13-docs-front-door.md) §8。
  - 范围仍为三块：① 新检查脚本与测试接线；② guide 目录迁移与 stub/redirect；③ 翻译范围收敛（内部文档 `source-only`、`llms.txt`、ADR 模板）。
- **可行性**：最小切片（只做 `check:front-door` / `check:human-docs` 脚本 + 测试 + 接线）技术可行、风险低；目录迁移涉及 23+ 镜像 / 重写 / 链接，需独立批次与完整回归。
- **风险 / kill-switch**：全量跨三块，链接/镜像联动可能超单批；若无法在本阶段内闭环，只收口脚本与测试，迁移退回短期候选 #5。
- **安全 / 兼容**：仅文档/脚本，不改博客运行时、部署配置、数据库或 i18n 业务键；无安全影响。
- **建议**：**暂不进入下一阶段首批**（优先级 P3，触发条件未满足且当前容量建议留给 D/F）。如后续出现前门回归或下一阶段有余量，只先取最小脚本切片（1 大 / 2 小 / 2-3 commits），全量 P2 单列并需 owner 确认容量。
- **证据/追溯**：[backlog 短期候选 #5](../../plan/backlog.md)、[文档前门与分层设计](./2026-12-13-docs-front-door.md)。

## 5. 候选 F：脚本误报修正与注释漂移首批（主线 #9 / #3）

- **当前事实（2026-12-28 复算）**：
  - `pnpm governance:check:scripts`：88 脚本，documented-missing **1**：`scripts/check-global-skills.mjs` 被声明但不存在（实际脚本为 `scripts/ai/check-global-skills.mjs`）。**当前复算命中 6 个文件**（按文件计；原始引用 8 行）：既有 4 个文件为 `docs/design/governance/2026-12-15-phase98-candidates.md`、`docs/design/governance/2026-12-16-phase99-candidates.md`、`docs/reports/audit/2026-12-12-weekly.md`、`scripts/ai/check-global-skills.mjs`；本次评估与 `docs/plan/backlog-long-term.md` 登记新增 2 个文件。其余指标：长期脚本 88、稳定入口 88、缺失稳定入口 0、仅文档引用 6、临时残留 0。
  - `pnpm governance:audit:comment-drift`：高复杂导出函数缺注释候选 **141**、TODO/临时口吻 **1**、疑似逐行复述 **6**、疑似漂移 **176**（与 12-26 周回归一致，未反弹/未下降）。
  - 12-26 周回归/审计已复跑并通过；无安全告警新增。
- **可行性**：路径误报修正涉及当前 6 个命中文件（既有 4 个 + 本次评估/backlog 登记新增 2 个；最小改动）；注释漂移首批可按既有排序规则选 6 条疑似复述 + 1 条 TODO + ≤5 个高复杂缺注释文件；均可本地 lint/typecheck/定向测试验证。
- **风险 / kill-switch**：改动低风险；若注释改动产生 diff 噪声或无法归因，只保留脚本误报修正，注释批次回退并回写主线。
- **安全 / 兼容**：仅文档路径与注释文本，不改业务逻辑、不触碰 allowlist/门槛；无安全/兼容影响。
- **建议**：**建议进入下一阶段首批（可与 D 并行）**，优先级 P2。切片建议：F1 清零 `scripts/check-global-skills.mjs` 全部命中引用（当前 6 个文件，目标 `governance:check:scripts` documented-missing 0）；F2 清理 6 条复述 + 1 条 TODO + 选定 ≤5 文件契约/兼容注释，跑 `comment-drift` 对比；不铺量 141 条。
- **证据/追溯**：`artifacts/governance/script-governance-latest.json`、`artifacts/governance/comment-drift-latest.json`、`scripts/ai/check-global-skills.mjs`、[长期主线 #9 与 #3](../../plan/backlog-long-term.md)。

## 6. 结论与建议排序

1. **下一阶段首批建议：D + F**（均无需设计决策，D 解除 CWV 基线过期与 shared 余量风险，F 清理低风险脚本误报/注释漂移）。
2. **条件候选：C**（受控档；需 owner / 设计先确认暗色 tint 目标值与 9 档字号取舍，确认后再排期）。
3. **暂缓：E**（触发条件未命中，保留短期候选 #5；容量允许时仅取最小脚本切片）。
4. 上述候选均未立项、未修改当前阶段 `todo` 范围；执行前需用户明确选择与容量确认。
