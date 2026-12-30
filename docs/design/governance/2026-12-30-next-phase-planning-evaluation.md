# 下一阶段规划评估（2026-12-30）

> 依据：用户 2026-12-30 指示「momei 开始规划下一阶段内容」。本文件只做**评估与建议**，不创建阶段编号、不立项、不修改 `todo.md` / `roadmap.md` / `backlog.md` 的阶段与候选状态、不修改代码 / 依赖 / 配置 / `AGENTS.md`；不 push、不发布、不触发 workflow。
> 基线：`HEAD = origin/master = 361e4b05`，评估开始时工作区干净（不含本文件）；第九十九阶段已于 2026-12-29 审计归档，当前无进行中阶段。事实采集：2026-12-30 只读 GitHub API、本地构建与治理脚本；关联 [C/D/E/F 评估](./2026-12-28-phase99-cdef-evaluation.md)、[第九十九阶段候选草案](./2026-12-16-phase99-candidates.md)、[dependfix v0.2 迁移记录](./2026-12-30-dependfix-v02-repo-v1-migration.md) 与 [2026-12-26 周审计](../../reports/audit/2026-12-26-weekly.md)。

## 1. 前置盘点（2026-12-30 只读）

| 项 | 2026-12-30 事实 | 对下一阶段的影响 |
| :--- | :--- | :--- |
| 规划基座 | 无进行中阶段；`todo.md` / `roadmap.md` 仅保留第九十九阶段摘要与归档指针；`backlog.md` 8 条候选（3 休眠 + 5 待上收，短期候选 #5 文档前门待容量） | 仍停留在候选评估层；立项须由用户选定组合后按 [项目规划规范 §4.5](../../standards/planning.md#45-阶段归档与下一阶段规划标准流程-phase-archive-workflow) 另行落盘 |
| 安全告警 | Dependabot open **6**：domutils high #319/#320（受控豁免，reviewBy 2027-03-31）+ medium #315–#318；Code Scanning open **0**、dismissed 5；tar #324–#330 已于 2026-12-30T04:18:55Z–04:18:56Z 修复（高危 #324/#325 于 04:18:55Z 修复；`c7ed4e08` 将 tar override 抬至 `^8.2.3` 并移除未使用的 html-minifier）；minimatch #331 已修复（`370587e0`，lock 收敛 `11.0.31`） | 此前阻断 legacy 与 repo-v1 的 tar high 已消除；`pnpm security:alerts` **Pass**（high+ blocking 0），domutils 维持受控豁免，medium ×4 不占阶段容量 |
| dependfix v0.2 迁移 | `.github/dependfix-waivers.json`（3 条活跃 High）已落地（`25d48290`）；旧双台账仍为发布权威、release 未切换；2026-12-30T10:50Z 本地只读 gate / reconcile：repo-v1 **pass**（exit 0）、legacy **pass**（exit 0）、决策等价，effectiveUnfixed **0**，unused legacy 5 vs repo-v1 0 | 切换与旧台账退役技术上可进入候选，但需用户授权、dependfix action major #1237 与迁移 PR / 等价双跑 / 审计元数据 |
| open issue / PR | open issue **1**：`#1257` 为 2026-12-30T00:35Z 修复前巡检告警（tar high），下次清洁巡检将由工作流自动关闭；open PR **7** 均为 Dependabot：major #1252 nodemailer 11、#1251 diff 10、#1248 @vercel/blob 3、#1237 dependfix 2.1.0、#1254 commitlint-config-cmyr 2、draft #1221 eslint-config-cmyr 3；#1250 lru-cache 11.6.8 为 minor（Major Guard 通过） | major 均被 `Dependabot Major Guard` 阻断（预期设计），不自动合并；需逐 PR 裁定或另行专项评估，见候选 H |
| CI / 回归 | master HEAD 的 Test / Pages / Docker / CodeQL 成功；`Daily Dependency Risk Audit` 最后一次失败为 `b0eef73e`（修复前），待下一次定时或复跑复核；覆盖率基线维持 99.2 收口值：statements 91.17% / branches 81.69% / functions 88.83% / lines 91.31% | 无先修 CI 阻塞；下一阶段准入前按 §4.5 Step 7 重新 `git fetch` 并复核 open PR 与告警 |
| 性能 / 包体 | 当前 HEAD `361e4b05` 本地构建 + `test:perf:budget:strict` **Pass**：`coreEntryJs` 254.31/310KB、`maxAsync` 92.83/100KB、`maxShared` 183.49/192KB（余约 8.51KB，较 12-28 的 2.17KB 回升）、`keyCss` 27.78/32KB、`prIncrement` −40.11/20KB；CWV 桌面 / 移动基线仍为 2026-11-27、`environment.commit = null`，首页本地 LCP 约 13.9s、Perf 43（桌面）/ 39（移动） | 候选 D 仍为 P1：包体门禁通过但 CWV 基线已过期且本地数值失真，必须先按当前 HEAD 重采；不得无数据调阈值 |
| 候选 C 事实 | `governance:inventory:font-sizes`：464 条声明、token 397（85.56%）、off-scale 65、可等价替换 0；`styles/main.scss:321-322` 暗色 `--m-primary-50/100` 仍向 white 混合 95% / 90% | 候选 C 仍缺设计输入（tint 目标与 9 档字号取舍），维持受控待确认 |
| 候选 E 事实 | `package.json` 无 `check:front-door` / `check:human-docs`；`docs/` 下 Markdown 425 个（评估开始前，不含本文件）、`docs/guide/` 14 个 | 前门回归触发条件仍未命中，维持短期候选 #5 延后 |
| 候选 F 事实 | `governance:check:scripts`：88 脚本、documented-missing **1**（`check-global-skills` 路径误报，实际脚本为 `scripts/ai/check-global-skills.mjs`，当前命中 6 个文件）；`governance:audit:comment-drift`：缺注释 141、TODO 1、复述 6、漂移 176 | F 仍为低成本、可即时复算候选，建议与 D 同批或紧随 |
| UI 残余 | 2026-12-26 周审计 Pass（open blocker 0、parity allowlist 0）；UI-W04 首页 `.about-text p` 4.49:1（全局 muted token 决策）、UI-W05 通用 `Read More` 链接文案 ×2、UI-W06 首页 CLS 0.119 与 `llms.txt` 无链接 H1 均 `open (deferred)` | W04 与候选 C 的 token / 设计裁定绑定；W05 可独立小切片；W06 与候选 D 的 CWV 重采同源核实 |
| 其他残余 | 第九十九阶段归档未覆盖边界：1.9.0 / 1.9.1 升级记录消费面计数口径误差与版本快照待同步；Dependabot major 未纳入上一阶段 | 低优先级文档事实源收口，可并入 F 或后续治理批次；major 归入候选 H 与裁定项 |

## 2. 候选清单

| 候选 | 优先级 | 可行性 / 风险 | 依赖 / 前置 | 粗估（大 / 小 / commits） | 建议 |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **C** UI 暗色 tint S2 + 9 档字号 | P2 | 高 / 中-高（4 主题与视觉基线联动） | owner / 设计给出 tint 目标与 9 档字号清单 | 1-2 / 3-4 / 4-6 | 有条件；无设计输入不实施 |
| **D** 性能基线与包体 / CWV 校准 | **P1** | 中 / 中（共享主机波动；当前包体余量已回升） | 稳定 runner；CWV 重采口径与预算调整授权 | 1-2 / 2 / 3-4 | 建议首批 |
| **E** 文档前门 P2 后续切片 | P3 | 中 / 中（23+ 镜像联动） | 短期候选 #5；触发条件或 owner 容量 | 最小 1 / 2 / 2-3；全量 2 / 4 / 6-8 | 暂缓；仅容量允许取最小脚本切片 |
| **F** 脚本误报与注释漂移首批 | **P2** | 高 / 低 | 无硬前置；即时复算 | 1 / 2 / 2-3 | 建议首批，可与 D 并行 |
| **G** 安全门禁 repo-v1 切换与旧台账退役 | P2 | 中 / 中-高（发布门禁权威切换） | owner 授权、#1237 dependfix 2.1.0、迁移 PR / 等价双跑 / 审计元数据 | 1-2 / 1-2 / 3-4 | 有条件；未授权不实施 |
| **H** Dependabot major 处置 | P2 | 中 / 中-高（含运行时依赖） | owner 逐 PR 裁定；major 迁移核验 | 1-2 / 2-4 / 4-8 | 不纳入默认组合；逐 PR 裁定 |
| **I** UI 观察项 W04–W06 | P2-P3 | 高（W04 除外） / 低-中 | W04 依赖设计 token 决策；W06 依赖 D2 测量 | W05 0 / 1 / 1；W06 0-1 / 1 / 1-2；W04 0-1 / 1-2 / 1-2 | W05 可选小切片；W06 并入 D2；W04 随 C |

### 2.1 候选 C：UI 暗色 tint S2 修复与 9 档字号人工审查（主线 #11，受控档）

- **目标 / 切片**：修复 `.dark` 下 `--m-primary-50/100` 近白底；只替换 owner / 设计批准的 9 档字号（25 条），不批量替换 5 档例外。
- **前置 / 风险**：需明确 tint 目标混合值或目标色、9 档字号取舍清单；改动影响 4 套主题与暗色视觉基线，字号影响首屏排版；差异无法归因或 off-scale 未下降即 kill-switch 回退该批。
- **验收标准**：暗色说明卡等面板不再近白，浅 / 深对比度达标（正文 ≥4.5:1、大字号 ≥3:1）；获批字号替换后 off-scale 计数下降；受影响页面 `test:visual` / parity 通过或差异逐条归因；`lint:css` 通过；文档同步。

### 2.2 候选 D：性能基线与包体 / CWV 校准（主线 #8，受控档）

- **目标 / 切片**：D1 按当前 HEAD 复算包体并归因 `keyCss` 与 `maxSharedChunkJs`（只评估、不先改阈值）；D2 在稳定环境重采桌面 / 移动 CWV 基线并跑双门禁（记录 commit、环境与 3 次中位数）；D3 经 owner 确认后再决定是否调整 / 收紧预算。
- **前置 / 风险**：D2 依赖稳定 runner 与外链可达性；`maxShared` 当前余约 8.51KB（约 4.4%），不能仅凭单次波动调阈值；CWV 失败或无法归因时保留旧基线，只落归因文档并回写主线 #8。
- **验收标准**：归因报告与复测证据落 `docs/design/governance/` 并登记索引；D2 重采后 `test:perf:cwv:gate` 与 `test:perf:cwv:mobile` 通过，或按 kill-switch 保留旧基线并记录原因；若调预算，`test:perf:budget:strict` 通过且 baseline / script / 性能规范三处联动。

### 2.3 候选 E：文档前门 P2 后续切片（短期候选 #5，受控 / 容量确认档）

- **目标 / 切片**：最小切片仅做 `check:front-door` / `check:human-docs` 脚本、测试与接线；全量再加 guide 目录迁移 / stub 与翻译范围收敛（内部文档 source-only、`llms.txt`、ADR 模板）。
- **前置 / 风险**：触发条件「前门回归 ≥1 次或下一阶段有容量」未命中；目录迁移牵动 23+ 镜像 / 链接，易超单批。
- **验收标准**：新脚本负向夹具返回非零、修复后 0；`docs:build` 与 docs 门禁全绿；链接、i18n 目录与镜像 freshness 无漂移；导航变化时 1440 / 375 浏览器核验通过；若无法在阶段内闭环，只收口脚本与测试，迁移退回短期候选 #5。

### 2.4 候选 F：脚本误报修正与注释漂移首批（主线 #9 / #3）

- **目标 / 切片**：F1 清零 `check-global-skills` 路径误报（当前 6 个命中文件改为实际脚本入口，目标 documented-missing 0）；F2 清理 6 条疑似复述 + 1 条 TODO，再选不超过 5 个高复杂导出文件补契约 / 兼容注释，不铺量 141 条。
- **前置 / 风险**：低；注释改动若 diff 噪声大或无法归因，只保留 F1。
- **验收标准**：`governance:check:scripts` documented-missing 0；所选文件 `lint` / `typecheck` / 定向测试通过；`governance:audit:comment-drift` 复算所选候选下降；docs 门禁通过（新写文档引用脚本时使用实际路径，避免新增 documented-missing）。

### 2.5 候选 G：安全门禁 repo-v1 切换与旧双台账退役（主线 #10 / dependfix v0.2 后续，受控授权档）

- **目标 / 切片**：在 owner 明确授权后，将发布安全门禁从旧双台账切到 `.github/dependfix-waivers.json`（repo-v1），保留旧台账至少一个发布周期或按维护者明确确认退役；清理旧台账 5 条 stale High 与 deepmerge low；同步 `docs/standards/security.md` 与 review 检查点矩阵；处理 dependfix action major #1237。
- **前置 / 风险**：需 owner 授权、#1237 合并 / 版本决策、迁移 PR、等价双跑与审批 / 审计记录；发布门禁属于高风险面，任何非等价、误放行或更宽松结果即维持旧门禁；不得绕过 major guard 或审批。
- **验收标准**：`gate-reconcile` 决策等价且双方 pass / exit 0；release path 显式启用 repo-v1 且带审批元数据；有效豁免均命中且无 expired / reviewDue / unused；旧台账退役后旧门禁脚本 / 文档 / 回归一致；无未登记的 high / critical 风险。

### 2.6 候选 H：Dependabot major 处置（主线 #10）

- **当前待处置清单**：#1252 nodemailer 10.6.8→11.4.0（runtime，邮件）、#1251 diff 9→10（runtime）、#1248 @vercel/blob 2.9→3.0.1（runtime，存储）、#1237 dependfix/dependfix 1.3.1→2.1.0（工作流工具，G 的前置）、#1254 commitlint-config-cmyr 1→2（dev）、draft #1221 eslint-config-cmyr 3.0（dev）；#1250 lru-cache 11.6.8 为 minor（非候选，按既有流程处理）。
- **风险 / 依赖**：运行时 major 需逐个核对 breaking changes、测试 / 构建 / 容量与回滚边界；#1237 的 Major Guard 失败属预期门禁，需 owner 明确批准；不批量合并、不跳过门禁。
- **验收标准**：每个 PR 给出明确处置结论（迁移核验后合并 / 保持 open 待评估 / 转 draft / 暂缓）并留痕；合并项须通过对应质量门与 Review Gate；不改变自动合并与 major 门禁策略。

### 2.7 候选 I：UI 观察项 W04–W06 收口（主线 #11）

- **切片**：I1 W05 通用 `Read More` 链接文案（i18n 与卡片语义，涉及五语）；I2 W06 首页 CLS 0.119 归因与 `llms.txt` 无链接 H1（与 D2 的 CWV 重采同源区分 TEST_MODE / 演示数据与真实问题）；I3 W04 首页 `.about-text p` 4.49:1（源自全局 `--caomei-color-text-muted` / `--m-text-muted-color`，需 owner / 设计决定是否调全局 token 并承担视觉基线影响）。
- **前置 / 风险**：W04 依赖设计 token 决策；W06 依赖 D2 的稳定测量；W05 需同步 i18n 翻译与卡片可访问名称，避免破坏 SEO / 卡片语义。
- **验收标准**：W05 Lighthouse SEO `link-text` 通过且五语文案同步；W06 CLS ≤0.1 或给出环境 / 数据归因，`llms.txt` 具备可发现 H1 链接；W04 对比度 ≥4.5:1 且全局 muted 文本 / 视觉基线差异逐条归因；相关单测 / 视觉验证通过。

## 3. 推荐组合与备选方案

| 组合 | 内容 | 容量（大 / 小 / commits） | 适用条件与结论 |
| :--- | :--- | :---: | :--- |
| **甲（推荐首选）** | **D + F**（可选 I-W05 小切片） | 2-3 / 4-5 / 5-7 | 无需设计输入，先解 CWV 基线过期与包体归因，再清脚本误报 / 注释漂移；与 [12-28 评估](./2026-12-28-phase99-cdef-evaluation.md) 建议一致，风险最低 |
| **乙（治理强化）** | **D + F + G** | 3-4 / 5-6 / 8-10 | 仅在 owner 授权 repo-v1 切换、确认 #1237 与迁移 PR 等价 / 审计流程时选择；可本阶段收口依赖治理 |
| **丙（设计确认后 UI 优先）** | **C + D + F**（可带 I-W04 / W05） | 3-4 / 6-8 / 8-12 | 仅在 owner / 设计先给出 tint 目标、9 档字号清单与 muted token 裁定时选择；受控档，需视觉基线回收 |
| **丁（依赖 / 安全优先）** | **G + H + D** | 3-5 / 6-8 / 10-14 | 需逐 PR 裁定 major，运行时依赖与发布门禁风险最高；不建议作为首批，仅在 owner 明确优先依赖现代化时选择 |

- **E 不纳入任何推荐组合默认项**；仅在甲 / 丙仍有容量且 owner 确认时取最小脚本切片，否则维持短期候选 #5。
- **H 的运行时 major（#1252 / #1251 / #1248）与 dev major（#1254 / #1221）不默认进入阶段组合**；若选择乙 / 丁，必须逐 PR 裁定并补迁移核验。
- **I-W04 与 W06 不单列组合项**：W04 随 C 的设计 token 决策处理，W06 并入 D2 的 CWV 测量结论；W05 可作为 I 型小切片附加入甲。

## 4. 拟纳入与排除项

- **推荐纳入（组合甲）**：D1 当前 HEAD 包体复算与归因、D2 桌面 / 移动 CWV 重采与双门禁、F1 路径误报清零、F2 注释漂移首批；可选 I-W05；D3 仅在 owner 批准后追加。
- **暂不纳入 / 排除**：C（缺设计输入）、E（触发未命中，保留短期候选 #5）、G（缺授权与 #1237 / 迁移流程）、H（逐 PR 待裁定；#1237 仅在选 G 时成为前置）、I-W04（随 C）、I-W06（先由 D2 测量）、长期观察项（Live2D `hitTest`、Postgres Tier 3、caomei-ui 图表 POC、重复代码 ≤0.28%、i18n 重复组继续压缩、domutils medium ×4、旧台账 stale 清理归 G）。
- 以上仅为建议；本文件不创建阶段编号、不改变 `todo.md` 当前阶段、`backlog.md` 候选状态或 `roadmap.md` 阶段正文。

## 5. 需要用户裁定的决策点

1. **组合选择**：在甲（推荐，D+F）/ 乙（D+F+G）/ 丙（C+D+F）/ 丁（G+H+D）中选定组合与容量；是否附加 I-W05。
2. **候选 C 设计输入**：暗色 `--m-primary-50/100` 的目标混合方向 / 比例或目标色；9 档字号（25 条）批准 / 拒绝清单；UI-W04 是否将全局 muted 文本对比度调至 ≥4.5:1（会波及所有 muted 文本与视觉基线）。
3. **候选 D 口径**：是否批准 CWV 重采范围（桌面 + 移动、3 次中位数、记录 commit / 环境）与失败 kill-switch；是否允许 D3 依据复测数据调整预算（需三处联动）；重采所需稳定 runner 安排。
4. **候选 F 范围**：只做 F1 路径误报清零，还是 F1 + F2（1 条 TODO + 6 条复述 + 不超过 5 个高复杂导出文件）；是否顺带修正 99.1 升级记录中的计数 / 版本快照事实误差。
5. **候选 G 授权（若选）**：是否授权 dependfix repo-v1 接管发布门禁、旧双台账退役（保留一个发布周期或明确确认立即退役）及 #1237 dependfix 2.1.0 的 major 批准；需提供 / 确认审批与审计元数据。
6. **候选 H 逐 PR 裁定**：#1252 nodemailer 11、#1251 diff 10、#1248 @vercel/blob 3、#1237 dependfix 2.1.0、#1254 commitlint-config-cmyr 2、#1221 eslint-config-cmyr 3 分别选择「迁移核验后合并 / 保持 open 待评估 / 转 draft / 暂缓」；#1250 lru-cache minor 是否按自动合并流程处理。
7. **候选 E 容量**：本阶段是否给文档前门最小脚本切片容量；否则维持短期候选 #5。
8. **UI 观察项**：W05 链接文案的五语范围与文案口径；W06 是否以生产 CWV 基线复测结果再决定改动；W04 并入候选 C 还是仅登记观察。

## 6. 前置阻塞与未决风险

- **C**：缺 owner / 设计输入，属硬前置；无输入不得开工。
- **D**：无硬阻塞；CWV 重采受共享主机 / 外链波动影响，D3 预算调整需 owner 批准；当前包体门禁已通过，但不能据此放松监控。
- **G**：需 owner 授权、dependfix action major #1237、迁移 PR、等价双跑与审批 / 审计记录；旧台账 5 条 stale High 与 deepmerge low 仍在，退役前需明确清理口径。
- **H**：#1252 / #1251 / #1248 为运行时 major，需迁移核验；#1237 同时是 G 的前置；major guard 失败属门禁设计，不得绕过。
- **E**：缺触发条件与容量，不是代码阻塞。
- **安全残余**：domutils #319/#320 受控豁免 reviewBy 2027-03-31，medium ×4 观察；Code Scanning #43 false-positive 有效至 2027-05-15，#39–#42 为 test-only observe；issue #1257 待下次清洁巡检自动关闭；旧双台账在 G 完成前仍是发布权威。
- **流程**：本文件仅本地提交，未 push、未发布；下一阶段正式立项、执行与推送均需另行授权。

## 7. 证据（可复算）

- 仓库状态：`git log -1` = `361e4b05`；`git status` 干净；`git rev-list --left-right --count origin/master...HEAD` = `0 0`。
- 安全告警：`gh api repos/CaoMeiYouRen/momei/dependabot/alerts?state=open` 返回 6 条 domutils；tar #324–#330 `fixed_at=2026-12-30T04:18:55Z`；Code Scanning open 0 / dismissed 5；`pnpm security:alerts` Pass（high+ blocking 0，high+ allowlisted 2，excepted 1）。
- dependfix 只读复核（2026-12-30T10:50Z，CLI 2.1.0）：repo-v1 gate pass / exit 0；reconcile legacy pass、repo-v1 pass、等价；openAlertsRaw 6、dismissedAlertsRaw 5、inScopeAlerts 3、alertsWaived 3、effectiveUnfixed 0、observedAlerts 4、unused 5 vs 0、metadataDiffs 3。仓库内 `artifacts/dependfix-v02-pilot/2026-12-30/` 既有 `momei-repo-v1-gate.json` / `momei-reconcile-after.json` 为迁移时点（tar 修复前）产物（block / effectiveUnfixed=2 / openAlertsRaw=13）；10:50Z 的 pass / 等价复核为 tar / minimatch 修复后的只读复跑，不在该旧产物内。
- 性能：`pnpm build`（HEAD `361e4b05`）EXIT 0；`pnpm test:perf:budget:strict` Pass（`coreEntryJs` 254.31/310KB、`maxAsync` 92.83/100KB、`maxShared` 183.49/192KB、`keyCss` 27.78/32KB、`prIncrement` −40.11/20KB）；CWV 基线文件见 `.github/perf/cwv-baseline.json` 与 `.github/perf/cwv-baseline.mobile.json`。
- 治理脚本：`governance:check:scripts`（88 脚本 / documented-missing 1 / 6 文件）、`governance:audit:comment-drift`（141 / 1 / 6 / 176）、`governance:inventory:font-sizes`（464 / 397 / 85.56% / off-scale 65）。
- 审计与 UI：`docs/reports/audit/2026-12-26-weekly.md`、`docs/reports/audit/audit-status.json`（lastSecurityAudit / lastUiAudit 2026-12-26，uiOpenBlockers 0，uiFindingsPendingReverify 0）。

## 相关文档

- [第九十九阶段后续候选 C / D / E / F 评估](./2026-12-28-phase99-cdef-evaluation.md)
- [第九十九阶段候选草案](./2026-12-16-phase99-candidates.md)
- [dependfix v0.2 repo-v1 迁移落地记录](./2026-12-30-dependfix-v02-repo-v1-migration.md)
- [长期规划与积压项](../../plan/backlog.md) / [长期主线](../../plan/backlog-long-term.md)
- [项目计划](../../plan/roadmap.md) / [待办事项](../../plan/todo.md)
- [2026-12-26 周审计](../../reports/audit/2026-12-26-weekly.md)
- [项目规划规范](../../standards/planning.md)
