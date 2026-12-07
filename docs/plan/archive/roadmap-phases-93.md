# 第九十三阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

## 第九十三阶段：组件库维护、规则债与 UI 收口（2026-12-05 ~ 2026-12-07，已审计归档）

> 立项日期 **2026-12-05**；准入依据：用户 2026-12-05 在候选页选择「甲：A+C+B+D」；候选评估与评分见 [第九十三阶段候选草案](../phase-93-candidates.md)。A 为 backlog 短期候选 #5（`caomei-ui` 升级，用户指定下阶段首项、不设冷却期）；B / C / D 为长期主线切片（#10 / #11 / #1）。本阶段 4 大条目 / 10 小条目，按 93.1 → 93.3 → 93.2 → 93.4 顺序推进，每条目独立 Review Gate。

**阶段目标**: 先完成 `caomei-ui` `1.4.0 → ^1.6.0` 升级并处置 glob / #1139 依赖窗口；再把 `explicit-module-boundary-types` 在 `utils/shared` + `server/utils` + `server/services/ai` 三目录约 240 命中清零；收口 UI 审计 suggest（`transition: all` 22 处、字号字面量首批 ≥40 处、邮件预览底色判定）；最后把 functions **87.97% → ≥88.3%** 或 branches **80.68% → ≥81.0%**。

**容量基线**: 4 大条目 / 10 小条目 / 约 16-22 commits；单条目 2-8 commits，按「组件库 → UI → 规则债 → 覆盖率」顺序执行。

**不做范围**: 不接入 1.5 / 1.6 新组件（`VirtualList` / `Combobox` / `Carousel` 等）；不清零全仓 `explicit-module-boundary-types` 其余目录（92.2 后约 323 命中）；不做全站字号归一、暗色 tint 重构或 U1–U6 扩展；不做 i18n 第二轮、性能预算二次收紧、图表 POC、duplicate ≤0.28%；不放宽 lint / 类型 / 视觉 / 包体 / 覆盖率阈值；不启动会员 / 播客 / 视频 / 语种扩展。

**确认档与止损（规划规范 §3.3）**: A（1.75）、B（1.75）、C（2.33）、D（2.0）均 >1.5，按常规准入；A 为用户明确指定首项，不设观察冷却期。A kill-switch：若 `reka-ui` 2.12 或边框对比度导致 parity 系统性差异无法归因，回退 `caomei-ui` 到 `1.4.0` 并单列依赖窗口结论；glob 父链无法兼容时保留受控 allowlist 理由并把 PR 转 draft 跟踪。B kill-switch：单切片出现无法判定的签名误判或运行期回归即停止该切片。C kill-switch：`transition: all` 或字号 token 化导致视觉差异超预算即回退该批。D kill-switch：无法在不写低价值测试的前提下达标，保留现基线并把剩余量退回 backlog #1。

**回滚边界**: 93.1 恢复 `package.json` / 锁文件并重采受影响参考态，依赖窗口结论独立保留；93.2 回退对应切片，断言脚本可独立移除；93.3 回退对应样式批次；93.4 仅回退测试。

| 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- |
| **93.1 caomei-ui 1.6.0 升级与依赖窗口清理** | 组件库升级 + DatePicker/边框视觉归因 + glob / #1139 / terser / node-forge 处置 | 2 小条目 / 2-4 commits |
| **93.2 静态规则债第十一批 `explicit-module-boundary-types` 其余目录** | `utils/shared` + `server/utils` + `server/services/ai` 约 240 命中清零，断言扩面 | 3 小条目 / 6-8 commits |
| **93.3 UI 审计 suggest 收口（backlog #11）** | `transition: all` 22 → 0；字号字面量首批 -≥40；邮件预览底色判定 | 3 小条目 / 3-5 commits |
| **93.4 测试有效性：functions 87.97% → ≥88.3%** | 4-6 模块失败 / 边界补测；或 branches ≥81.0% | 2 小条目 / 4-5 commits |

### 93.1 caomei-ui 1.6.0 升级与依赖窗口清理

- **目标**: 把 `caomei-ui` 从 `1.4.0` 升到 `^1.6.0` 并完成升级纪律要求的视觉 / 包体 / 定向回归；同时把 glob 7.2.3 中危、#1139 巡检告警、terser / node-forge 告警处置清楚。
- **优先级**: P1。
- **范围**: `package.json` + 锁文件；读 1.5.0 / 1.6.0 发布说明；处理 `DatePicker` 默认宽度（`pages/admin/ad/campaigns.vue`、`components/admin/settings/notification-delivery-log-list.vue`）、边框对比度、`reka-ui 2.11 → 2.12`；复核 `styles/main.scss` 的 `.caomei-tooltip-text` 规则；同步 `docs/design/ui.md` 版本陈述。依赖窗口：复核 #1139 是否已由 `d8080342` 消除；评估 PR #1142（glob 15）与父链兼容性；登记 terser / node-forge 处置。
- **验收**: `typecheck` / `lint` / `build` / 全量测试通过；包体四项预算不越线；`test:visual` / `test:visual:parity` 通过或差异逐条归因并重采；两处 `DatePicker` 宽度变化有明暗截图；三条 Dependabot 告警有修复或 allowlist 理由；#1139 复核结论落盘。
- **不做**: 不接入新组件；不改为精确锁定；不与 UI suggest / 规则债混在同一提交；不为通过视觉门禁放宽预算。
- **依赖**: 当前 `1.4.0` 基线；CI 视觉重采用 `visual-reference-refresh.yml`；Dependabot / Code Scanning 可读。
- **交付物**: 依赖与锁文件、视觉 / 包体证据、依赖窗口结论、`docs/design/ui.md` 更新。
- **风险**: 首日版本、`reka-ui` 全局传递升级、parity 漂移；glob 父链（commitizen / rimraf）不兼容 glob 15。回滚边界见阶段头。
- **双轴**: 重要 4 / 紧急 4 / 首排（2026-12-05）。

### 93.2 静态规则债第十一批 `explicit-module-boundary-types` 其余目录

- **目标**: 在 92.2 已清零 `server/services` + `composables` 的基础上，继续清零 `utils/shared`（84）、`server/utils`（83）、`server/services/ai`（73）约 240 命中，并把限定目录断言扩到新增三目录。
- **优先级**: P1。
- **范围**: 分 3 个切片；优先补导出函数 / 公共方法的显式返回与参数类型；`governance:check:explicit-module-boundary-types` 目标目录扩面；规则在主配置维持 `[0]`；回写 #262。
- **验收**: 三目录单规则复算 0 命中 / 0 显式豁免；断言脚本负向 1 → exit 1、正向 0；`lint` / `typecheck` / 定向测试通过；无 `any` / `ts-ignore` 逃逸；全仓剩余命中登记为未覆盖边界。
- **不做**: 不清零全仓剩余 546；不把 `.vue` / `packages/*` 纳入断言面；不改全局 `strict`；不混入 `explicit-function-return-type` / `prefer-nullish-coalescing`。
- **依赖**: 开工重跑 `governance:inventory:eslint-rules` 复算；92.2 的断言脚本可复用。
- **交付物**: 分切片提交、断言脚本扩面与单测、#262 回写。
- **风险**: 类型注解面广、评审面积大；`server/services/ai` 返回类型可能展开为超长内联对象。回滚边界见阶段头。

### 93.3 UI 审计 suggest 收口（backlog #11）

- **目标**: 关闭 2026-12-04 UI 审计的 3 条 suggest，降低动效与字号治理债，不改变现有视觉观感。
- **优先级**: P2。
- **范围**: `transition: all` 22 处改逐属性声明；`font-size` 字面量首批 token 化，优先 `public/feed-style.css`、`error.vue` 与 `pages/*`，目标减少 ≥40 处；判定 `email-template-settings-panel.vue` 的 `#f8fafc` 预览底色。
- **验收**: `transition: all` 扫描 0 命中；首批字号字面量减少 ≥40 且 `governance:inventory:font-sizes` 基线同步；明暗与 390/768/1440 截图证据回填；`test:visual` / parity 通过；不新增低于 4.5:1 的正文文本。
- **不做**: 不做全站字号归一；不重做设计体系；不处理 U1–U6 扩展；不为降数字批量替换非等值字号。
- **依赖**: UI 审计报告（`artifacts/ui-audit/REPORT.md`，gitignore）；当前视觉基线。
- **交付物**: 样式 / 组件改动、三档截图、字号 inventory 前后对比、判定记录。
- **风险**: `transition: all` 改逐属性可能漏状态过渡；字号 token 化若按现值批量替换会破坏字阶。回滚边界见阶段头。

### 93.4 测试有效性：functions 87.97% → ≥88.3%

- **目标**: 在 92.3 的 branches 80.68% / functions 87.97% 基础上补一档函数或分支覆盖，保持失败 / 边界优先。
- **优先级**: P2。
- **范围**: 干净全量 coverage 复算；选 4-6 个未覆盖函数 / 分支集中的模块补测；目标 functions ≥88.3%（约 +30 函数）或 branches ≥81.0%（二选一，开工按实测确认）；statements 不低于 90.54%。
- **验收**: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；新增测试文件与前后对比落盘；无 `.skip` / `c8 ignore` 滥用。
- **不做**: 不为凑数覆盖纯视觉噪声；不补恒真断言；不放宽覆盖率阈值；不做全量铺量。
- **依赖**: 93.2 收口后重跑 coverage，避免规则改动影响基线。
- **交付物**: 模块清单、测试提交、coverage 产物、收口说明。
- **风险**: 分支覆盖边际成本上升；functions 分母受新增源码影响，需同源复算。回滚边界见阶段头。

> **阶段风险与观察项**: ① 回归窗口已达 8/8 上限，阶段收口写入新记录前必须先把最旧 2026-11-27 第八十七阶段窗口迁入 `docs/reports/regression/archive/`；② 93.1 为整个阶段最大不确定项，视觉差异必须先归因再重采，不得以放宽阈值代替；③ 93.2 只承诺新增三目录，不承诺全仓剩余 546；④ 93.3 的字号 token 化只做首批，不承诺 111 处全清；⑤ 93.4 的覆盖率以同源复算为准，未达按 kill-switch 保留现基线；⑥ 本地 `3104ee7b` / `434579d6` 两个规划提交在立项提交前尚未推送，需与立项提交一并确认推送策略。

### 第九十三阶段归档结论

**审计结论**: 4 大条目 / 10 小条目全部闭环（2026-12-05 立项，2026-12-07 归档）。93.1 `b1e9f900` 把 `caomei-ui` 升至 `^1.6.0`（`reka-ui 2.12`），显式注入编辑器内核、恢复 DatePicker 全宽并移除 tooltip 顶对齐 workaround，terser 5.51.4 / node-forge 1.4.4 修复、glob 7 中危登记为 dev-only 受控接受，#1139 关闭、PR #1142 保留 draft（业务 CI 全绿，仅大版本守卫按预期失败）。93.2 `4e3919af` 把 `utils/shared` 84、`server/utils` 109 清零，`server/services/ai` 复算 0；断言脚本扩到四目录并补负向验证（1 → EXIT 1 → 还原 0），#262 已回写，全仓剩余约 353 命中登记为未覆盖边界。93.3 把 `transition: all` 22 → 0（`b1e9f900`），`font-size` token 325 → **370 / 462（80.09%）**（45 处精确替换，新增 `--m-font-size-xs-wide`，`e8961027`），邮件模板预览底色判定为「邮件客户端画布」并保留浅色注释（`b1e9f900`）。93.4 补测 6 个模块，functions **87.94% → 88.31%**（8,330 / 9,432）、statements **90.71%**、branches 80.77%，干净全量 703 文件 / 6,706 例（+1 跳过）EXIT 0。

**收口验证**: PR #1145 / #1146 / #1147 全部 CI 检查通过并 squash 合并；master CI run `47728407122` / `47728407217` 全绿（Unit / Coverage / Test / Build / CLI / MCP / Lighthouse / E2E ×4 / Visual Regression 全 success）。本地 `pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`pnpm lint:css` / `pnpm typecheck` / `pnpm build` 通过；`governance:inventory:font-sizes` 与 `governance:check:explicit-module-boundary-types` 结果与目标一致；`docs:check:{planning-docs,archive-index,links,markers,source-of-truth}` 全绿；`security:alerts` / `security:audit-deps` Pass（high+ blocking 0）。

**Review Gate**: 93.1 各修复点 Pass（视觉以 CI 裁决，基线差异经 HEAD 同环境对照归因）；93.2 三切片 Pass（类型仅注解、负向断言留痕）；93.3 三切片 Pass（45 处等值替换、0 处残留）；93.4 测试-only Pass（覆盖率为同源复算）；归档文档 R1 Pass。

**未覆盖边界**: ① `explicit-module-boundary-types` 全仓剩余约 353 命中 / `.vue` / `packages/*` 仍未纳入断言面；② `glob 7.2.3`（GHSA-c6wh-w8c3-cv3g，medium）仅存 devDependencies，7.x 无补丁，按受控接受跟踪；③ PR #1142（glob 15）保留 draft，大版本迁移待审批；④ 字号仍有 90 处 off-scale／16px 防缩放例外，未做全站归一；⑤ branches 80.77% 未达 81.0% 备选口径；⑥ 本机视觉基线与 CI 环境存在字体渲染漂移，最终以 CI 为准；⑦ nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪。
