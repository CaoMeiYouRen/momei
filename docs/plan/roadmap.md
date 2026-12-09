# 墨梅博客 - 项目计划

本文档展示了项目的发展蓝图。具体的任务执行状态请参阅 [待办事项](./todo.md) 及 [待办归档](./todo-archive.md)，长期规划与积压项请参阅 [backlog.md](./backlog.md)。


## 深度归档索引

- 第一至第十阶段： [archive/roadmap-phases-01-10.md](./archive/roadmap-phases-01-10.md)
- 第十一至第二十一阶段： [archive/roadmap-phases-11-21.md](./archive/roadmap-phases-11-21.md)
- 第二十二至第四十一阶段： [archive/roadmap-phases-22-24.md](./archive/roadmap-phases-22-24.md)、[archive/roadmap-phases-25-31.md](./archive/roadmap-phases-25-31.md)、[archive/roadmap-phases-32-41.md](./archive/roadmap-phases-32-41.md)
- 第四十二至第五十三阶段： [archive/roadmap-phases-42-53.md](./archive/roadmap-phases-42-53.md)
- 第五十四至第六十七阶段： [archive/roadmap-phases-54-67.md](./archive/roadmap-phases-54-67.md)
- 第六十八阶段： [archive/roadmap-phases-68.md](./archive/roadmap-phases-68.md)
- 第六十九阶段： [archive/roadmap-phases-69.md](./archive/roadmap-phases-69.md)
- 第七十阶段： [archive/roadmap-phases-70.md](./archive/roadmap-phases-70.md)
- 第七十一阶段： [archive/roadmap-phases-71.md](./archive/roadmap-phases-71.md)
- 第七十二阶段： [archive/roadmap-phases-72.md](./archive/roadmap-phases-72.md)
- 第七十三阶段： [archive/roadmap-phases-73.md](./archive/roadmap-phases-73.md)
- 第七十四阶段： [archive/roadmap-phases-74.md](./archive/roadmap-phases-74.md)
- 第七十五阶段： [archive/roadmap-phases-75.md](./archive/roadmap-phases-75.md)
- 第七十六阶段： [archive/roadmap-phases-76.md](./archive/roadmap-phases-76.md)
- 第七十七阶段： [archive/roadmap-phases-77.md](./archive/roadmap-phases-77.md)
- 第七十八阶段： [archive/roadmap-phases-78.md](./archive/roadmap-phases-78.md)
- 第七十九阶段： [archive/roadmap-phases-79.md](./archive/roadmap-phases-79.md)
- 第八十阶段： [archive/roadmap-phases-80.md](./archive/roadmap-phases-80.md)
- 第八十一阶段： [archive/roadmap-phases-81.md](./archive/roadmap-phases-81.md)
- 第八十二阶段： [archive/roadmap-phases-82.md](./archive/roadmap-phases-82.md)
- 第八十三阶段： [archive/roadmap-phases-83.md](./archive/roadmap-phases-83.md)
- 第八十五阶段： [archive/roadmap-phases-85.md](./archive/roadmap-phases-85.md)
- 第八十四阶段： [archive/roadmap-phases-84.md](./archive/roadmap-phases-84.md)
- 第八十六阶段： [archive/roadmap-phases-86.md](./archive/roadmap-phases-86.md)
- 第八十七阶段： [archive/roadmap-phases-87.md](./archive/roadmap-phases-87.md)
- 第八十八阶段： [archive/roadmap-phases-88.md](./archive/roadmap-phases-88.md)
- 第八十九阶段： [archive/roadmap-phases-89.md](./archive/roadmap-phases-89.md)
- 第九十阶段： [archive/roadmap-phases-90.md](./archive/roadmap-phases-90.md)
- 第九十一阶段： [archive/roadmap-phases-91.md](./archive/roadmap-phases-91.md)
- 第九十二阶段： [archive/roadmap-phases-92.md](./archive/roadmap-phases-92.md)
- 第九十三阶段： [archive/roadmap-phases-93.md](./archive/roadmap-phases-93.md)
- 第九十四阶段： [archive/roadmap-phases-94.md](./archive/roadmap-phases-94.md)
- 阶段候选草案（已归档）： [archive/phase-89-candidates.md](./archive/phase-89-candidates.md) ~ [archive/phase-94-candidates.md](./archive/phase-94-candidates.md)
- 深度归档治理索引： [archive/index.md](./archive/index.md)

## 主窗口保留范围

- 主文档现在只保留项目概况、近线阶段窗口、当前规划与归档索引。
- 第一至第五十三阶段的完整正文已迁入区间归档分片，第五十四至第九十四阶段的完整正文已迁入阶段区间分片（主窗口仅保留摘要表与归档结论），避免旧阶段长期挤占当前阅读面。
- 后续若近线窗口再次膨胀，继续按 [archive/index.md](./archive/index.md) 的区间分片规则向深度归档推进。

## 第九十五阶段：规则债面外收口、治理索引断言化与覆盖率续推（进行中）

> 立项日期 **2026-12-09**；准入依据：用户 2026-12-09 在 [第九十五阶段候选草案](./phase-95-candidates.md) 选择「丙：A+B+C+D+E」。A 为 backlog 长期主线 #10 切片，B 为 #6 + #9 交叉切片，C 为 #1，D 为 #11，E 为 #5。本阶段 5 大条目 / 11 小条目，按 95.1 → 95.2 → 95.3 → 95.4 → 95.5 顺序推进，每条目独立 Review Gate。

**阶段目标**: 把 typed 规则断言面外的最后 3 命中清零，并对两条 `no-unsafe-*` 余量处置并登记；把治理目录索引从 report 模式升为断言并把 5 份未登记文档清零；按 94.4.1 已排定的 3 个模块把 branches **81.03% → ≥81.4%**；对剩余 90 条非字阶字号做逐档判定；把 i18n 重复组再收敛 ≥8 组。

**容量基线**: 5 大条目 / 11 小条目 / 约 15-21 commits（分项 3-4 / 3-4 / 3-5 / 4-5 / 2-3）；单条目 2-5 commits，按「规则债 → 治理索引 → 覆盖率 → UI 字号 → i18n」顺序执行。95.4 按受控档控批次，上限取 5。

**不做范围**: 不做候选 F（翻译 freshness 16 份）、G（图表 POC）、H（nuxt 4.7 依赖窗口）；不做 duplicate ≤0.28%、`server/services/post-distribution.ts` 45 条分支、`.vue` / `packages/*` typed 断言面、认证页骨架复用、全站字号归一；不处理千级 `explicit-function-return-type` / `prefer-nullish-coalescing`；不放宽覆盖率 / 包体 / Lighthouse / parity 阈值；不修改依赖 major 通道；不发版。

**确认档与止损（规划规范 §3.3）**: A（2.33）、B（2.0）、C（1.75）、E（1.67）均 >1.5，按常规准入；D（1.4）属受控档，**用户已于 2026-12-09 在候选页选定组合时明确纳入**，纳入理由为「等值替换线已收口，非字阶存量是字号归一主线的直接延续」，其 kill-switch 为「任一批次非字阶数量未下降或 parity 差异无法逐条归因 → 停止替换并回退该批，改走评估路径登记」。A kill-switch：出现无法判定的签名误判或运行期回归即停止该切片；B kill-switch：strict 入口接入后 weekly / PR 面出现无法归因的重复红，回退到 report 模式并登记；C kill-switch：无法在不写低价值测试的前提下达标，保留现基线并把剩余量退回 backlog #1；E kill-switch：合并后破坏既有 key 语义或五语不同步即回退该组。

**回滚边界**: 95.1 仅回退类型与断言切片，规则主配置保持 `[0]`；95.2 回退索引补录与 strict 入口，weekly 恢复 warning 基线；95.3 仅回退测试；95.4 回退对应替换批次并重采 parity 参考态；95.5 回退文案与 allowlist 条目。所有条目均不改动已归档阶段文档。

| 大条目 | 核心交付 | 计划容量 |
| :--- | :--- | :--- |
| **95.1 规则债第十四批：断言面外面清零** | boundary-types 面外 3 → 0 并扩面断言，`no-unsafe-*` 余量处置与 #262 回写 | 2 小条目 / 3-4 commits |
| **95.2 治理索引断言化与 5 份未登记文档清理** | 索引补录、`--mode=error` strict 入口、weekly / PR 面接入、负向验证 | 3 小条目 / 3-4 commits |
| **95.3 覆盖率有效性续推：计划内剩余 3 模块** | 基线复算与断言计划、TTS / ASR 直连补测、`ai/tts` 补测与收口复算 | 3 小条目 / 3-5 commits |
| **95.4 UI 非字阶字号收口（受控档 1.4）** | 90 条逐档判定与替换 / 登记、暗色 tint 与 `.section__title` 复核、浏览器取证 | 2 小条目 / 4-5 commits |
| **95.5 国际化重复组第三轮** | 收敛 ≥8 组并同步 allowlist 与五语校验 | 1 小条目 / 2-3 commits |

### 95.1 规则债第十四批：断言面外面清零

- **目标**: 把 `explicit-module-boundary-types` 断言面外最后 **3 命中**（`i18n/config` 2 / `plugins` 1）清零并纳入断言面；对 `no-unsafe-member-access`（4 / 2 文件）与 `no-unsafe-assignment`（8 / 3 文件，含 1 个测试文件）逐项处置，能安全清零的并入本批，其余登记为未覆盖边界。
- **优先级**: P1。
- **范围**: 95.1.1 清零 boundary-types 面外 3 命中并把 `governance:check:explicit-module-boundary-types` 目标目录扩到覆盖 `i18n/config` 与 `plugins`（含负向夹具复验）；95.1.2 复算并处置两条 `no-unsafe-*` 余量，测试文件命中按「测试面是否纳入」单独判定，回写 issue #262。
- **验收标准**: 三规则在处置面内单规则 0 命中 / 0 显式豁免；断言脚本负向夹具 1 → EXIT 1、移除后 EXIT 0；`pnpm lint` / `pnpm typecheck` / 定向测试通过；无 `any` / `ts-ignore` / `eslint-disable` 逃逸；规则主配置维持 `[0]`；证据落 `artifacts/review-gate/`。
- **不做**: 不处理千级 `explicit-function-return-type`（1465）与 `prefer-nullish-coalescing`（1419）；不把 `.vue` / `packages/*` 纳入 typed 断言面；不与功能修复混在同一提交。
- **依赖**: 开工重跑单规则复算（含 2026-12-08 后新增代码）；复用 `scripts/shared/typed-rule-assertion.mjs` 工厂。
- **交付物**: 类型修复、断言面扩展与单测、复算记录、#262 回写。
- **风险**: 为清零把 `unknown` 强断言成具体类型会掩盖真实形状；坚持「先收窄再消费」并以负向用例约束。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（治理节奏，2026-12-09）。

### 95.2 治理索引断言化与 5 份未登记文档清理

- **目标**: 把 `docs/design/governance/index.md` 的 5 份未登记文档补录，并让 `governance:check:index` 从 report 模式升级为可阻断断言，关闭 2026-12-09 收口登记的复发通道。
- **优先级**: P1。
- **范围**: 95.2.1 补录 `2026-12-01-bundle-budget-evaluation` / `2026-12-01-cwv-home-gate` / `2026-12-01-typed-rule-zeroing` / `2026-12-02-caomei-advanced-components-evaluation` / `2026-12-02-duplicate-code-evaluation` 五条索引（含一句话定位）；95.2.2 新增 `governance:check:index:strict`（`--mode=error`）入口，把 `regression:weekly` 现有 warning 基线步骤提为必过步并接入 PR docs 面；95.2.3 负向验证（未登记夹具 → EXIT 1 → 移除 → 0）、失败路径单测与 `scripts/README.md` / `planning.md` 调度表同步。
- **验收标准**: `governance:check:index` 的 `unregisteredCount = 0`；负向夹具 EXIT 1、移除后 0；weekly / PR 面接入留痕写入 `docs/reports/regression/current.md` 与 `artifacts/review-gate/`；`docs:check:links` / `docs:check:markers` / `docs:check:source-of-truth` 通过；`pnpm lint` / `typecheck` / 定向测试通过。
- **不做**: 不批量删除历史治理文档；不为通过门禁放宽 allowlist 理由要求；不改写 report 入口语义（另加 strict 入口）；不动 `archive/**`。
- **依赖**: 现有 `check-governance-index.mjs` 的 `--mode=error` 已实现，无需新脚本核心逻辑。
- **交付物**: 索引补录、strict 入口、workflow 接入、负向验证与单测、文档同步。
- **风险**: 低；主要风险是 strict 接入后历史文档临时未登记导致红，需先完成补录再切门禁。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 3 / 延后（2026-12-09，收口边界登记）。

### 95.3 覆盖率有效性续推：计划内剩余 3 模块

- **目标**: 把 94.4.1 已排定但未执行的 3 个模块补测到位，使 branches **81.03% → ≥81.4%**（以 95.3.1 复算分母 28,182 计，严格需 **+101** 分支，规划 +105；收口时按当次 clean run 分母重算）。
- **优先级**: P2。
- **范围**: 95.3.1 干净全量 coverage 复算基线并按模块写断言计划（`composables/use-tts-volcengine-direct.ts` 59 未覆盖分支 / `composables/use-asr-direct.ts` 45 / `server/services/ai/tts.ts` 39）；95.3.2 补测 TTS / ASR 直连两模块（鉴权失败、流式分片、超时与中止、权限拒绝、空音频、回落服务端）；95.3.3 补测 `ai/tts` 任务状态机（非法迁移、超时、provider 失败回滚、配额扣减失败、并发重复提交）并做同源收口复算。
- **验收标准**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches ≥81.4% 且 statements 不低于 90.83%（证据落 `artifacts/coverage/` 与 `artifacts/review-gate/`）；新增用例覆盖真实失败 / 边界路径，不补恒真断言；无新增 `.skip` / `c8 ignore`；阈值不放宽；前后对比落盘。
- **不做**: 不补 `.vue` 模板条件分支；不为数字铺量 `scripts/**`；`server/services/post-distribution.ts`（45 条）留待独立批次；functions 口径不纳入本条目验收（3 模块未覆盖函数合计 **7**，不足 +23）。
- **依赖**: 95.1 / 95.2 收口后重跑，避免改动影响分母；本地 coverage 以「清缓存 + `--fsModuleCache=false`」干净全量跑。
- **交付物**: 基线记录、测试提交、coverage 产物、收口说明。
- **风险**: TTS / ASR 直连涉及计时器与流，需 fake timers 与 `AbortController` 模拟；本地 `virtual:intlify-i18n` 解析缺陷以 CI 为裁决。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（质量线，2026-12-09）。

### 95.4 UI 非字阶字号收口（受控档 1.4）

- **目标**: 对剩余 **90 条非字阶 `font-size`** 逐档判定：能归入既有字阶的精确替换，确属例外（16px 防缩放、邮件画布）补注释保留；同步复核暗色 tint 与 `styles/main.scss` 的 `.section__title` 存量。
- **优先级**: P2（受控档，用户 2026-12-09 明确纳入）。
- **范围**: 95.4.1 按评估报告逐档判定并分批替换 / 登记，保持「口径内等值待替换 0」；95.4.2 复核暗色 tint 与 `.section__title` 的 `1.75rem`，需要浏览器取证的改动页交 `ui-validator` 留档。
- **验收标准**: `governance:inventory:font-sizes` 非字阶数量下降且等值待替换保持 0；`pnpm lint:css` 通过；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；浏览器截图与 `getComputedStyle` 取值写入 `artifacts/review-gate/`。
- **不做**: 不按现值批量替换；不改设计令牌数值；不为通过视觉门禁放宽预算；不把字段文案同义检查写入 `AGENTS.md`；不做全站字号归一。
- **依赖**: `artifacts/governance/font-sizes-inventory-latest.json`（2026-12-09 复跑）；只能一次改一个档位并即时复核。
- **交付物**: 分档替换提交、例外注释、视觉与 browser 证据。
- **风险**: 字号档位涉及设计判断，容易把「看起来差一点」误当等值；本机视觉基线与 CI 存在字体渲染漂移。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（2026-12-09，受控纳入）。

### 95.5 国际化重复组第三轮

- **目标**: 从剩余 48 组中挑选可安全上收的字段，收敛 **≥8 组** 并保持五语一致。
- **优先级**: P3。
- **范围**: 95.5.1 逐组判定「模块内对象语义不同但语义一致」的候选，收敛到 `common.*` / 模块级共享键，删除对应 allowlist 条目并更新复核日期；`i18n:audit:duplicates:gate` / `i18n:check-sync` / `i18n:audit:missing` 复验。
- **验收标准**: `i18n:audit:duplicates:gate` 通过且无失效 allowlist；`i18n:check-sync` 五语一致；`i18n:audit:missing` 保持 0；`pnpm lint` / 定向测试通过；复验记录落 `artifacts/review-gate/`。
- **不做**: 不强行合并跨模块对象语义；不为降组数破坏既有 key 语义；不改翻译 tier 阈值。
- **依赖**: 92.4 / 91.4 的收敛口径与 allowlist 结构。
- **交付物**: 文案与 allowlist 改动、复验记录。
- **风险**: 语义判断失误会造成文案歧义；五语同步成本。回滚边界见阶段头。
- **双轴**: 重要 3 / 紧急 2 / 延后（2026-12-09）。

> **阶段风险与观察项**: ① 回归窗口已达 8/8，收口写新记录前须先把最旧窗口迁入 `docs/reports/regression/archive/`；② 95.1 的余量处置允许「登记为未覆盖边界」而非强清零，登记必须写明理由与目录；③ 95.2 切换 strict 前必须先完成索引补录，避免临时红；④ 95.3 以同源复算与 CI 为裁决；⑤ 95.4 受控档须逐步验证，不允许一次性批量替换；⑥ 候选 F / G / H 未纳入，登记在候选草案作为下一阶段输入。

## 第九十四阶段：首屏性能、规则债续航与覆盖率有效性（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-94.md](./archive/roadmap-phases-94.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第九十四阶段归档块。

### 第九十四阶段归档结论（最近归档阶段）

**审计结论**: 第九十四阶段 4 大条目 / 9 小条目全部闭环（2026-12-07 立项，2026-12-09 归档）。94.1 修正 CWV 采集口径（缺 `MOMEI_ALLOW_DEMO_IN_PRODUCTION` 落在错误页）并用「订阅占位对齐 + latest SSR + 首图 preload」把 CLS **0.204 → 0.014**、桌面 Perf **61 → 81**、LCP **2.41s → 1.67s**、移动 LCP **2.41s → 1.68s**（`e618e30d` 以 `nitro.compressPublicAssets` 预压缩收口），CI `Build & Lighthouse` 7 URL 全绿。94.2 把 `no-unsafe-return` typed 五目录 **6 → 0**、新增 `governance:check:unsafe-return` 接入 weekly，并复算发现修复 `no-unsafe-assignment` 面内回归 **19 → 0**（`3cca2ad2` / `039693c8` / `b86a2892`），#262 回写。94.3 清零 `explicit-module-boundary-types` 服务端五目录 **20 → 0** 与 `utils/web` 21 + `lib` 5，断言面由 4 目录扩到 11 目录（`d5fa89f1` / `deb3a8bc`）。94.4 干净全量复算 branches **80.81% → 81.03%**（22,816 / 28,154，+62 分支）、statements **90.83%**、lines **90.96%**（`cfa1b1d1` / `a5d006d7`）。

> 未覆盖边界与后续观察项：① `explicit-module-boundary-types` 断言面外仍有 3 命中（`i18n/config` 2、`plugins` 1），`.vue` / `packages/*` / `types/` 未纳入；② 覆盖率计划内 3 个模块（`use-tts-volcengine-direct` / `use-asr-direct` / `ai/tts`）未补测，`post-distribution` 仍 45 条未覆盖；③ 移动 TBT 本机抖动，指标以 CI 为裁决；④ PR #1142（glob 15）保持 draft；⑤ `governance:check:index` 为 report 模式，5 份历史未登记文档待清理。

## 第九十三阶段：组件库维护、规则债与 UI 收口（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-93.md](./archive/roadmap-phases-93.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第九十三阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
| :--- | :--- | :--- | :--- |
| **93** | 2026-12-05 ~ 2026-12-07 | 4 大条目 / 10 小条目 | `caomei-ui` 1.4.0 → **^1.6.0**（reka-ui 2.12、编辑器内核注入、DatePicker 全宽、依赖告警 converge）；`explicit-module-boundary-types` `utils/shared` 84 + `server/utils` 109 → 0，断言扩到四目录；`transition: all` 22 → 0，字号 token 325 → **370（80.09%）**（45 处精确替换 + `xs-wide`），邮件预览画布判定；functions **87.94% → 88.31%**、statements 90.71% |

### 第九十三阶段归档结论（最近归档阶段）

**审计结论**: 第九十三阶段 4 大条目 / 10 小条目全部闭环（2026-12-05 立项，2026-12-07 归档）。93.1 `b1e9f900` 完成 `caomei-ui ^1.6.0` 升级（`reka-ui 2.12`、编辑器内核显式注入、DatePicker 全宽、tooltip workaround 移除），terser 5.51.4 / node-forge 1.4.4 修复，glob 7 中危 dev-only 受控接受，#1139 关闭、PR #1142 保留 draft。93.2 `4e3919af` 把 `utils/shared` 84 + `server/utils` 109 清零、`server/services/ai` 复算 0，断言脚本扩到四目录并补负向验证，#262 回写，全仓剩余约 353 命中登记为未覆盖边界。93.3 把 `transition: all` 22 → 0（`b1e9f900`），字号 token 325 → **370 / 462（80.09%）**（45 处精确替换 + 新增 `xs-wide`，`e8961027`），邮件预览 `#f8fafc` 判定为「邮件客户端画布」（`b1e9f900`）。93.4 补测 6 个模块，functions **87.94% → 88.31%**（8,330 / 9,432）、statements **90.71%**、branches 80.77%。

**收口验证**: PR #1145 / #1146 / #1147 全部 CI 通过并合并；master CI run `47728407122` / `47728407217` 全绿（Unit / Coverage / Test / Build / CLI / MCP / Lighthouse / E2E ×4 / Visual Regression 全 success）。本地 `pnpm lint` 0 error、`lint:css` / `typecheck` / `build` 通过；`governance:inventory:font-sizes` 与 `governance:check:explicit-module-boundary-types` 与目标一致；`docs:check:{planning-docs,archive-index,links,markers,source-of-truth}` 全绿；`security:alerts` / `security:audit-deps` Pass。

> 未覆盖边界与后续观察项：① `explicit-module-boundary-types` 全仓剩余约 353 命中，`.vue` / `packages/*` 未纳入断言面；② `glob 7.2.3`（GHSA-c6wh-w8c3-cv3g，medium）仅 devDependencies、7.x 无补丁，按受控接受跟踪；③ PR #1142（glob 15）保留 draft，待大版本审批；④ 字号仍有 90 处 off-scale 与 16px 防缩放例外，未做全站归一；⑤ branches 80.77% 未达 81.0% 备选口径；⑥ 本机视觉基线存在字体渲染漂移，以 CI 为最终裁决；⑦ nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪。

## 第九十二阶段：阅读性能与质量续航（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-92.md](./archive/roadmap-phases-92.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第九十二阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
| :--- | :--- | :--- | :--- |
| **92** | 2026-12-04 ~ 2026-12-05 | 5 大条目 / 14 小条目 | 文章详情页非关键组件延迟 hydration（路由 chunk 56,690 → 36,613 B）；`explicit-module-boundary-types` 两目录约 223 命中 → 0 并接入 weekly 断言；branches 80.31% → **80.68%**；i18n 重复组 56 → **48**（跨模块 25 → 17）；UI 审计 2 blocker + 8 warning 全部关闭 |

### 第九十二阶段归档结论

**审计结论**: 第九十二阶段 5 大条目 / 14 小条目全部闭环（2026-12-04 立项，2026-12-05 归档）。92.1 先落 hydration 评估并按 `Lazy` + `hydrate-on-visible` 延迟 `CommentList` / `ArticleShare` / `ArticleSponsor`，路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（+0.08%）。92.2 把 `server/services` + `composables` 约 223 命中清零（composables 108 → 0），新增限定目录 weekly 断言与 7 例单测并回写 #262。92.3 补测 7 个模块，branches **80.31% → 80.68%**（22,622 / 28,036）、functions 87.97%、statements 90.54%。92.4 收敛 8 组状态文案与 8 处动态拼接，重复组 56 → **48**、跨模块 25 → **17**。92.5 关闭 2 blocker + 8 warning，暗色 hero 18.41:1 / eyebrow 8.91:1、强调色文本 6.17:1、正文 636px，首页无 hydration mismatch。

**收口验证**: CI `Test` run `47482954275` 全绿（Unit / Coverage / Test / Build / CLI / MCP / Lighthouse / E2E ×4 / Visual Regression 全部 success）；最新提交 `d8080342` 另有 Deploy VitePress / Publish Docker Image / CodeQL / TODO to Issue success。本地干净全量 **700 文件 / 6,695 例（+1 跳过）EXIT 0**；`pnpm lint` 0 error、`pnpm typecheck` 0、`pnpm build` EXIT 0；`test:perf:budget:strict` Pass；`i18n:audit:duplicates:gate`（48 组）/ `i18n:audit:missing` / `i18n:check-sync` 通过；视觉 / parity 以 CI 为最终裁决并已全绿。

> 未覆盖边界与后续观察项：① `explicit-module-boundary-types` 断言面仍仅 `server/services` + `composables`，全仓仍有 546 / 208 文件，`.vue` 与 `packages/*` 未纳入；② 92.3 functions 88.3% 未达（87.97%），按「二选一」不阻塞，后续回 backlog #1；③ i18n 仍有 48 组 allowlist（17 组跨模块）；④ `test:visual:parity` 本机未复跑，以 CI 为准；⑤ 92.5 的 3 条 suggest（`transition: all`、111 处未 token 化字号、邮件预览底色）留 backlog #11；⑥ nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按重开条件跟踪。

## 第九十一阶段：依赖清红与质量有效性（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-91.md](./archive/roadmap-phases-91.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第九十一阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
| :--- | :--- | :--- | :--- |
| **91** | 2026-12-03 ~ 2026-12-04 | 4 大条目 / 9 小条目 | 依赖清红（glob 14.0.4 清零、#1136 / #1118 关闭）；`restrict-template-expressions` typed 生产 TS 面 0 命中（63 处修复 + weekly 断言）；branches 79.96% → **80.31%**（22,453 / 27,956）；i18n 重复组 64 → **56**（跨模块 33 → 25） |

### 第九十一阶段归档结论（最近归档阶段）

**审计结论**: 第九十一阶段 4 大条目 / 9 小条目全部闭环（2026-12-03 立项，2026-12-04 归档）。91.1 把 glob overrides 抬到 `^14.0.6`、补 `@lint-md/cli>glob`，`glob 14.0.4` 零残留，#1136 由 master 提交替代关闭，#1118 以 14.3GB OOM 证据关闭并登记重开条件；91.2 显式关闭 `allowAny` / `allowNullish` / `allowNever`，修复 63 处 nullish / any 插值，typed 生产 TS 面（含 `lib/` / `types/`）0 命中并接入 weekly 断言；91.3 补强 8 个测试文件 / 61 例，branches **79.96% → 80.31%**、functions 87.80%、statements 90.34%；91.4 收敛 8 组跨模块同义文案，重复组 64 → **56**、跨模块 33 → **25**。

收口验证：干净全量 `test:coverage` **696 文件 / 6,648 例通过（+1 跳过）EXIT 0**；`pnpm typecheck` 通过；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.91 / 14KB）；`duplicate-code:check:strict` 0.31% Pass；`i18n:audit:missing` / `i18n:audit:duplicates:gate` / `i18n:check-sync` 通过；docs 六项机检全绿；CI `Test` run `47144786258` 全绿，CodeQL / Pages / Docker / TODO-to-Issue 同步 success。

> 未覆盖边界与后续观察项：① `restrict-template-expressions` 断言面不含 `.vue` 与 `packages/*`；② nuxt 4.7 构建内存回归（峰值 14.3GB）未解决，按 reopen 条件跟踪；③ i18n 仍有 56 组 allowlist（25 组跨模块）；④ `install-security` 的 `?token=`、`fed mapper` 的 `buildOutboxCollection`、agreements PUT 的少数字段回退分支未覆盖。

## 第九十阶段：质量、依赖与编辑器三线推进（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-90.md](./archive/roadmap-phases-90.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第九十阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
| :--- | :--- | :--- | :--- |
| **90** | 2026-12-02 ~ 2026-12-03 | 5 大条目 / 10 小条目（4 完成 + 1 阻塞） | TODO-to-Issue 误报治理与回归记录判据（#1137 关闭）；nuxt 4.7 依赖窗口因构建内存回归（峰值 14.3GB）按 kill-switch 回退；覆盖率第二十九批 **90.33%**（36,701 / 40,629，+322）；`no-unnecessary-condition` typed 生产面 **328 → 0** 并新增 weekly 断言；`mavon-editor` → `CaomeiRichTextEditor`（`md-editor-v3@7`）并补齐编辑器 11 项 CI 视觉基线 |

### 第九十阶段归档结论（最近归档阶段）

**审计结论**: 第九十阶段 5 大条目 / 10 小条目中 **4 大条目 / 8 小条目闭环，90.2 依赖窗口阻塞**（2026-12-02 立项，2026-12-03 收口）。90.1 关闭 issue #1137 并新增注释触发词守卫；90.3 补测 11 个模块，同源 statements **89.53% → 90.33%**（+322 条），干净全量 689 文件 / 6,601 例 EXIT 0；90.4 将 `no-unnecessary-condition` typed 生产面 **328 → 0**（19 批），新增 `governance:check:unnecessary-condition`（含 unused-disable 检查）并接入 weekly，issue #262 已回写；90.5 移除 `mavon-editor` 与旧 util，wrapper 切换 `CaomeiRichTextEditor`，文章页铺满、弹窗保持 500px，新增 11 项 CI 视觉基线并刷新 parity 参考态。90.2 的 nuxt 4.7.1 安装与 lockstep 通过，但构建峰值 14.3GB 在 16GB 主机/同规格 CI 均 OOM，按 kill-switch 回退，PR #1118 / #1136 保持打开。

收口验证：`pnpm lint` / `pnpm typecheck` 0 error；全量 690 文件 / 6,605 例通过（+1 跳过）；收口同源 statements **90.29%**（36,617 / 40,553，因移除 mavon 覆盖行较 90.3.1 出口回落 0.04pp，仍高于 90.0 硬门槛）；`pnpm build` EXIT 0；`test:perf:budget:strict` Pass（`coreEntryJs` 287.17 / 310KB、`keyCss` 10.91 / 14KB）；`governance:check:unnecessary-condition` 0 命中（负向验证 1 → EXIT 1）；CI `Test` run `47053013019` 全绿（Visual Regression / parity / E2E / Coverage）；docs 六项机检全绿。

> 未覆盖边界与后续观察项：① `no-unnecessary-condition` 仍仅覆盖 typed 五目录，`.vue` / `packages/*` / `lib/` / `types/` 未纳入；② nuxt 4.7 构建内存回归需上游修复或更大内存环境，PR #1118 / #1136 未处置；③ 编辑器原生 HTML 预览关闭、KaTeX/Mermaid 走 CDN，与旧 wrapper 存在能力偏差；④ 图表 POC（backlog #12 期 2）未启动。

## 第八十九阶段：质量、门禁与性能三线推进（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-89.md](./archive/roadmap-phases-89.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十九阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
| :--- | :--- | :--- | :--- |
| **89** | 2026-12-01 ~ 2026-12-02 | 4 大条目 / 8 小条目 | 覆盖率第二十八批（9 模块，同源 statements **88.76% → 89.57%**，+326 条）；`no-unsafe-assignment` typed 五目录 **74 → 0** 并新增 `governance:check:unsafe-assignment` 断言接入 weekly；`docs:check:source-of-truth` 连同 `planning-docs` / `archive-index` / `line-count` 接入 PR 面与 release required（`fetch-depth: 0` + 负向验证）；新增 `docs:check:archive-index` 机检归档索引自述数字；首页 CWV 登记环境豁免并把 Lighthouse `performance` 分数纳入门禁，weekly 改带 `--assert` 双形态断言；`keyCss` 16 → **14KB**（`coreEntryJs` 维持 310KB）；duplicate 0.32% → **0.31%**（评估路径）；关闭复审遗留 RG-S01/S02/S03/S08/S09 |

### 第八十九阶段归档结论（最近归档阶段）

**审计结论**: 第八十九阶段 4 大条目 / 8 小条目全部闭环（2026-12-01 立项，2026-12-02 收口）。89.1 覆盖率第二十八批补测 9 个低覆盖模块（`index.put` 13.6% → 100%、`translation-ai.helpers` 64.6% → 100%、`gemini-provider` 61.6% → 99.0%、`distribution.helpers` 26.7% → 98.3%、`creator-stats` 56.8% → 98.6%、`use-admin-ai-page` 67.0% → 93.4%、`pv-cache` 81.5% → 91.7%、`live2d-widget` 43.6% → 90.6%、`agreements-settings` 69.4% → 89.8%），同源 statements **89.57%**（36,203 / 40,420，+326 条 / +0.81pp），干净全量 680 测试文件 / 6,488 例 EXIT 0；同类把 `no-unsafe-assignment` typed 五目录 74 命中清零（先收窄 `unknown` 再消费，未用 `ts-ignore`/`any`），新增 `check-unsafe-assignment.mjs` 与失败路径单测并接入 weekly。89.2 把 `docs:check:source-of-truth` / `planning-docs` / `line-count` 接入 `test.yml` PR 面与 `release:check` required，`test` / `release` job 均打开 `fetch-depth: 0`，并以「回退镜像 `last_sync` → 红 → 还原 → 绿」留痕；新增 `check-archive-index.mjs` 机检 §2 行数 / `entryCount` / 块数 / 分片数并拦截 §6 陈旧复述。89.3 首页登记 `lcp/cls/tbt` 环境豁免（外链不可达水位），改用 `performance` 分数（全局 40 / 首页 35 + 25% 且 8 分相对回归）承接真实约束，weekly CWV 步由 warning 采集改为 `--assert` 桌面 + 移动双形态；包体按实测把 `keyCss` 收紧到 14KB，`coreEntryJs` 维持 310KB（300KB 余量仅 1.83%）。89.4 以评估路径收敛 duplicate 到 0.31%（两处抽取 + 未合并项逐条登记），并关闭 RG-S01/S02/S03/S08/S09。

收口验证：`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `lint:md` / `typecheck` 通过；定向测试 42 例（CWV 门禁）与 101 例（预算 / 归档索引 / weekly / TTS）通过；`test:perf:budget:strict` Pass（`keyCss` 10.91 / 14KB、`coreEntryJs` 294.52 / 310KB、maxAsync 93.18 / 100KB、maxShared 183.80 / 192KB）；`test:perf:cwv:gate` PASS（首页 Perf=59）；`duplicate-code:check` 0.31%（37 clones / 545 行，strict Pass）；`docs:check:{planning-docs,archive-index,line-count,links,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿；`security:audit-deps:daily` Pass（`cross-spawn` / `tar` override）；CI `Test` run `46785931782` 全绿；weekly `regression-weekly` run `46808821755` 全绿（CWV 桌面 / 移动 `--assert` 均 PASS，移动首页 Perf=77 / TBT 84ms）。

> 未覆盖边界与后续观察项：① `no-unsafe-assignment` 仅承诺 typed 五目录，`.vue` / `packages/*` / `lib/` / `types/` 未覆盖；② 移动 CWV 门禁已接入 weekly `--assert` 并首次验证通过（run `46808821755`，移动首页 Perf=77 / TBT 84ms）；本机共享主机 TBT 波动大（302–1,955ms），本机结果只作趋势参考；基线仍为 2026-11-27 外链不可达水位，相对回归对小基数指标不生效，仅绝对上限兜底；③ duplicate ≤0.28% 依赖认证页骨架（用户已暂停）或跨包契约统一，本批按评估路径收口；④ `link-governance` handler 去重因触发 `listmonk` TS2589 深推导被回退。

## 第八十八阶段：质量滚动治理 VIII（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-88.md](./archive/roadmap-phases-88.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十八阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **88** | 2026-11-28 ~ 2026-11-29 | 4 大条目 / 8 小条目 | 覆盖率第二十七批（三模块 100% / 100% / 93.62%，同源 statements **88.80%**，35,640 / 40,132，+334 条）；静态规则债第八批（`no-unsafe-member-access` 五切片 **234 命中清零**，新增 `governance:check:unsafe-member-access` 机检断言并接入 weekly 必过步）；结构复用第五批（走评估路径：duplicate **37 clones / 545 行 / 0.31%**，Top 10 逐条判定 + 下一批候选）；回归窗口滚动归档（8 → 7 条阶段记录，窗口顺序不变量测试） |

### 第八十八阶段归档结论（最近归档阶段）

**审计结论**: 第八十八阶段 4 大条目 / 8 小条目全部闭环（2026-11-28 立项，2026-11-29 收口）。88.1 覆盖率第二十七批补测 `server/utils/storage/s3.ts`（55.0% → **100%**）、`server/database/post-version-repair.ts`（58.1% → **100%**）、`server/services/public-settings.ts`（34.0% → **93.62%**），并在 88.1.3 回补切片中补测 `cwv-baseline`（**81.64%**）、`check-dependency-risk`（87.55%）、`bundle-budget` fixture、`audit-simple-duplicates`、`run-e2e`（86.2%），同源 statements 由 **88.59% → 88.80%**（35,640 / 40,132，+334 条），全量 669 文件 / 6,341 例通过。88.2 静态规则债第八批对 `no-unsafe-member-access` 分五切片清零 **234 命中**（`server/utils/ai` 87 / AI 统计与邮件模板 59 / AI 端点与 TTS 负载 36 / `server` 其余 52），并新增 `scripts/governance/check-unsafe-member-access.mjs`：规则在主配置维持 `[0]`，该脚本用 ESLint API 临时提级、只扫生产 TS 面、命中即 exit 1，接入 `regression:weekly` 必过步，使「0 命中」成为断言。88.3 结构复用按评估路径交付（duplicate 实测 37 / 545 / 0.31%，较立项 36/531/0.30% 新增 1 clone / 14 行，Top 10 逐条判定与下一批候选落 `docs/design/governance/2026-11-28-duplicate-code-review.md`）。88.4 回归窗口滚动归档最旧窗口并把顺序断言改为不变量。

收口验证：`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`lint:css` / `lint:md` / `typecheck` 通过；全量 `pnpm test` **669 文件通过 + 1 跳过 / 6,341 例通过 + 1 跳过**；`pnpm build` Exit 0；`test:perf:budget:strict` Pass；`governance:check:unsafe-member-access` 0 命中；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿。独立审查经三轮（Reject → Reject → **Pass**），证据见 `artifacts/review-gate/2026-11-29-phase88-independent-review{,-round2,-round3}.md` 与 `2026-11-29-phase88-fix-round1.md`。

> 未覆盖边界与后续观察项：① `no-unsafe-member-access` 的缺口本身：`.vue` 不适用 typed 规则、`packages/*` 子包非 type-aware、`lib/` 与 `types/` 仍有 4 处命中，规则仍 `[0]`；② `docs:check:source-of-truth` 尚未接入 PR CI 与 release required（同类失效已发生 2 次），复发通道仍开；③ `docs/plan/archive/index.md` 的自述数字仍靠人工维护，`planning-docs` 不校验；④ CWV 首页基线为外链不可达环境水位（LCP 13,931ms），门禁对该路由近乎失效，需 CI 重采或显式豁免；⑤ 复审遗留 suggest（RG-S01/S02/S03/S08/S09）与「performance 分数入门禁」未处理；⑥ `TTSTaskPayload` 用索引签名兼容历史负载，未引入 Zod 严格校验。

## 第八十七阶段：性能 CWV、包体与文档治理（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-87.md](./archive/roadmap-phases-87.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十七阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **87** | 2026-11-27 ~ 2026-11-28 | 4 大条目 / 7 小条目 | 包体三项配额按实测收紧（335→**310KB**、130→**100KB**、62→**16KB**）并新增 shared chunk **192KB** 单列预算与异步面 Top 归因；CWV 采集升级为 `--assert` 双闸（绝对上限 `max(固定, 基线×1.5)` + 相对 25% 回归 + fail-closed）并补移动形态基线；准入前置复核挂接评审清单 §1.5 与产品经理准入复核；3 处 `--surface-ground` 幻影 token 清零；i18n 同步窗口评估结论维持 60/120 |

### 第八十七阶段归档结论（最近归档阶段）

**审计结论**: 第八十七阶段 4 个大条目 / 7 个小条目全部闭环（2026-11-27 立项，2026-11-28 收口），范围严格限定 backlog 长期主线 #8（性能与 CWV）与 #6（文档事实源治理）。87.1 把 `coreEntryJs` / `maxAsyncChunkJs` / `keyCss` 三处联动收紧到 **310KB / 100KB / 16KB**，新增 `maxSharedChunkJs` **192KB** 单列预算与 `topAsyncChunks` 归因（最大共享包 188,207 B，markdown-it 渲染栈，被 6 个 chunk 导入且不在首页请求轨迹），`test:perf:budget:strict` Pass；87.2 新增 `--assert` 双闸门禁与 9 例纯函数单测，桌面 `test:perf:cwv:gate` **PASS**，桌面与移动各 5 路由基线首次同时落盘（移动 TBT 299–407ms 证明 `cpuSlowdownMultiplier=4` 生效）；87.3 把准入前置复核落到 Review Gate 清单 §1.5、产品经理准入复核与 `planning.md §4.5 Step 7` 落点，并清零 3 处恒为 `unset` 的 `--surface-ground` 死声明（按「死声明删除声明」处置，保持渲染不变）；87.4 用 31 个提交间隔样本评估同步窗口，结论维持 `must-sync 60 / summary-sync 120` 并登记重开条件。

收口验证：`pnpm lint` 0 error（root 10 + cli 3 既有 warning）、`lint:css` / `lint:md` / `typecheck` 通过；全量 `pnpm test` **661 文件 / 6,274 例通过（+1 跳过）**；`pnpm build` Exit 0；`test:perf:budget:strict` Pass（294.43/310、93.18/100、183.80/192、10.91/16、0.00/20 KiB）；`test:perf:cwv:gate` PASS；`docs:check:{planning-docs,line-count,links,i18n,markers,source-of-truth}` 与 `governance:check:{index,scripts}` 全绿。证据见 `artifacts/review-gate/2026-11-27-phase87-*`，回归记录见 `docs/reports/regression/current.md` 的 2026-11-27 窗口。

> 未覆盖边界与后续观察项：① 本机 CWV 绝对值受外链可达性（`hm.baidu.com` 不可达）与共享主机负载主导，门禁只承诺相对回归拦截，CI weekly 为最终裁决；② 移动形态为 Lighthouse 4G 模拟，非真机，INP 未采集；③ shared chunk 只约束最大一个，第二大的共享包无独立上限；④ 入口 127 条 `modulepreload` 的按需 hydration / 拆包预研仍在 backlog #8；⑤ 回归窗口已达 8/8 条上限，下一阶段收口前须滚动归档最旧记录；⑥ 死声明删除后若确需该底色，须以视觉变更批次重新引入并重采 parity。

## 第八十六阶段：质量、依赖、移动与性能四线收口（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-86.md](./archive/roadmap-phases-86.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十六阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **86** | 2026-11-26 ~ 2026-11-27 | 10 完成 + 2 用户取消 | 覆盖率第二十六批（三组 ≥97%，同源 **88.59%**）；静态规则债第七批（42 处 / 27 文件清零，`no-unnecessary-type-conversion` 升 `error`）；字号 token 化（+50 条，覆盖率 **70.43%**）；major 合并门禁（`Dependabot Major Guard` + 分组排除 major）；依赖台账 6 条豁免复核；移动骨架屏基线（28 用例）；评论框/公开表单 16px + 属性 + 44px；触控审计（7 路由 ≥20 目标）；CWV 基线（5 路由双跑波动 ≤0.14%）+ weekly warning；MDI CSS 子集化（keyCss **60.49 → 10.92KiB**） |

### 第八十六阶段归档结论（最近归档阶段）

**审计结论**: 第八十六阶段 12 个小条目中 10 条完成、2 条按用户 2026-11-27 决定取消（86.1.3 认证页共享骨架因桌面 parity 超预算回退，复用率保持 0.30%；86.2.2 merge queue 转 Dependabot 触发观察，不手动验证）。条目 86.1.1 补测 mcp tools / analytics / admin 设置组件，三组 statements 100% / 98.98% / 97.38%，同源 statements **88.59%**（35,306 / 39,853，+0.67pp），干净全量 6,262 tests + 660 文件 EXIT 0；86.1.2 清零 `no-unnecessary-type-conversion` 42 处 / 27 文件并升 `error`，inventory 0 命中 / 0 豁免 / effectiveSeverity 2，issue #262 已回写；86.1.4 新增 3 个等值 token、替换 50 处，token 覆盖率 59.57% → **70.43%**，其余 102 条按分组保留；86.2.1 以检测脚本 + `Dependabot Major Guard` 检查 + 分组 `update-types` 落实 major 门禁，12 例单测通过；86.2.3 复核 6 条豁免均在期内、两门禁 Pass；86.3.1 以 TEST_MODE 专用挂载页新增 2 条骨架屏基线（26 → 28）；86.3.2 评论框 / friend-links / 订阅 / benefits 输入 16px、补齐 autocomplete/enterkeyhint、提交 44px，E2E 三浏览器 15/15；86.3.3 新增 7 路由触控审计与 2 条 hover-only 兜底，E2E 6/6；86.4.1 产出 5 路由 LCP/CLS/TBT 双跑基线与 weekly warning 接入，LCP 波动 ≤0.14%；86.4.2 以 MDI 10 图标子集替代 418KB 全量 CSS，keyCss 60.49 → **10.92KiB** gzip，预算未放宽。

收口验证：`pnpm lint` 0 error（root 10 + cli 3 既有 warning）、`lint:css` / `typecheck` / `lint-md` 通过；`test:perf:budget:strict` Pass（keyCss 10.92 / 62、coreEntryJs 294.43 / 335、maxAsync 93.18 / 130、prIncrement 13.80 / 20）；PR #1112 / #1113 的 Test、Unit、Coverage、E2E、Visual Regression（桌面基线 + parity + 移动）全绿；master CI run `45886329307` 成功。证据见 `artifacts/review-gate/2026-11-26-phase86-*` 与 `artifacts/coverage/2026-11-26-phase86-item1/`。

> 未覆盖边界与后续观察项：① 86.1.3 认证页共享骨架未合入，duplicate 保持 0.30%，后续如继续治理需独立复用批次并接受桌面 parity 参考态更新；② 86.2.2 merge queue 未验证，等待 Dependabot 触发观察；③ CWV 为本机 TEST_MODE + Chromium 基线，CI weekly 首次运行后回填趋势；④ MDI 子集不覆盖文章正文 / 后台配置注入的任意 `mdi-*`；⑤ `user-settings-dark` parity 本机既有头像数据态差异以 CI 为裁决。

## 第八十五阶段：移动端访问体验优化（公开页，已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-85.md](./archive/roadmap-phases-85.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十五阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **85** | 2026-11-25 ~ 2026-11-26 | 3 视觉门禁 + 3 阅读页 + 3 壳层 + 3 表单 + 2 列表 | 移动视觉基线 24 张并接入 CI；阅读页表格滚动 / 复制常显 / 目录抽屉；抽屉 aria / 焦点 / 滚动锁与 safe-area / dvh；公开表单 16px / 属性 / 提交可达 / 错误聚焦；列表 360px 与分页 44px（12 篇临时数据验证点击） |

## 第八十四阶段：治理收尾与规则面/运行时缺陷收敛（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-84.md](./archive/roadmap-phases-84.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十四阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **84** | 2026-11-24 ~ 2026-11-25 | 6 治理 + 运行时缺陷 | 字号归一第六批 B（口径内等值 16 → 0，token 253 → **274 / 59.96%**，inventory 注释盲区修复后 token +4 / scale +1 先对账）；文档 deploy 压缩（脚本口径 274 → **243** 行，候选 profile 0 warn，四镜像同步）；结构复用（`text.ts` 写作骨架 + admin 页说明块 mixin，0.34% → **0.31%**）；覆盖率第二十五批（三模块 87.10% / 93.10% / 98.10%，同源 **87.92%**，+0.34pp）；静态规则债第六批（`no-unsafe-argument` 50 → 0 并升 `error`，`PRODUCTION_TS_IGNORES` 去除误导性 `**/migration-*.ts`）；i18n ALS 缺陷（三案比较后按 kill-switch 采用「保持现状 + 修正事实陈述」，方案 A/B 转 backlog #5） |

### 第八十四阶段归档结论（最近归档阶段）

**审计结论**: 第八十四阶段 6 条条目全部完成并归档（2026-11-24 立项，2026-11-25 收口）。条目 1 完成 16 文件 17 处字号等值替换，口径内待替换 16 → **0**、token 253 → **274（59.96%）**，并把 `stripComments` 从正则改为逐字符扫描 + 字符串状态跟踪，修掉 `accept="image/*"` 吞块盲区，修复后增量 token +4 / scale +1 与预期一致；条目 2 把 `docs/guide/deploy.md` 压到脚本口径 **243** 行（候选 warn 255 内），en-US / zh-TW 同步压缩、四镜像 `last_sync` 提升；条目 3 以两组同源重构把 duplicate-code 从 **0.34%（40 / 598）收敛到 0.31%（37 / 545）**，跨包同形与接口契约面候选明确判为不合并；条目 4 补测 `wordpress-parser`（50.86% → **93.10%**）、`use-tts-volcengine-direct`（73.87% → **87.10%**）、`count-primevue-usage`（80.22% → **98.10%**），同源 statements **87.58% → 87.92%**（+0.34pp），干净全量 6,177 tests EXIT 0；条目 5 四批清零 `no-unsafe-argument` 50 处并在生产 TS 升 `error`，同步收窄迁移豁免且无新增 error，issue #262 已回写；条目 6 完成 ALS 三案比较，按 kill-switch 采用「保持现状 + 修正事实陈述」，移除无效注入并新增中间件契约单测，方案 A/B 实施前置登记 backlog #5。

收口验证：`pnpm lint` 0 error、`pnpm typecheck` EXIT 0、`pnpm lint:css` 0 error、`lint-md` / `docs:check:{line-count,planning-docs,links,i18n,markers,source-of-truth}` 通过；`test:visual` 32/32、parity 本机 82/83（`user-settings-dark` 既有头像数据态 3,199px / 0.247%，CI 裁决）；干净全量 `coverage` EXIT 0（649 文件 / 6,177 tests，statements **87.92%**）。证据见 `artifacts/review-gate/2026-11-24-phase84-item{1,2,3,4,5,6}-*.md` 与 `artifacts/coverage/2026-11-24-phase84-item4/`。

> 未覆盖边界与后续观察项：① i18n ALS 的真正修复（方案 A 的 Nuxt `experimental.asyncContext` 或方案 B 的显式传参）转入 backlog #5，须先做跨运行时验证与 API / 邮件 / Feed 语言断言；② `login.vue` ↔ `register.vue` 认证页骨架（140 行）是结构复用下一个可达标候选，需独立设计与登录 / 注册 E2E；③ `packages/cli` 内 hugo / jekyll / parser 模板流程需先统一 parser 契约；④ `no-unsafe-argument` typed 规则不覆盖 `.vue`，若未来 `.vue` 出现 unsafe 参数不会被拦截；⑤ 本机 parity `user-settings-dark` 差异与本地 vitest `virtual:intlify-i18n` 缓存污染仍以 CI / 清缓存为处置。

### 第八十三阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-83.md](./archive/roadmap-phases-83.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十三阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **83** | 2026-11-23 ~ 2026-11-24 | 4 治理 | 规则面收口（`.vue` 非空断言 10 处 / 3 文件清零并把规则面纳入 `.vue`）；文档压缩（`documentation.md` 362 → 284、`planning.md` 395 → 363，§5.4 陷阱表下沉 governance 单点）；覆盖率第二十四批（三模块 99.16% / 88.00% / 96.74%，同源 **87.58%**，较基线 +0.305pp）；字号归一第六批 A（8 文件 14 处，28 → 16，逐元素 3,338 元素 0 差异） |

### 第八十三阶段归档结论（已审计归档）

**审计结论**: 第八十三阶段 4 条条目全部完成并归档（2026-11-23 立项，2026-11-24 收口）。条目 1 把 `.vue` 内 10 处 `no-non-null-assertion`（`app-captcha` 5 / `admin-taxonomy-page` 4 / `post-editor-media-settings` 1）清零，新增 `NO_NON_NULL_ASSERTION_FILES` 常量使 `eslint.config.js` 与 inventory 计数面同源并把规则面纳入 `.vue`，单切片复算 0 命中 / 0 warning / 0 豁免，issue #262 已回写；条目 2 把 `documentation.md` 362 → **284** 行、`planning.md` 395 → **363** 行、`translation-governance.md` 216 → **210** 行，§5.4 的 25 条维护陷阱迁入 [文档维护陷阱清单](../design/governance/documentation-maintenance-traps.md) 并以 [压缩说明](../design/governance/2026-11-23-docs-standards-compression.md) 单点收纳历史，规则 15 项禁用语与阈值单点均未减量；条目 3 补测 `check-duplicate-code`（71.20% → **96.74%**）、`audit-comment-drift`（76.89% → **88.00%**）、`audit-field-copy`（78.48% → **99.16%**），同源 statements 34,647 → **34,768 / 39,697 = 87.58%**（+0.305pp）；条目 4 完成 8 文件 14 处等值字号替换，口径内待替换 28 → **16**、token 241 → **253（55.97%）**。

阶段收口 `pnpm regression:phase-close`：`test:coverage` PASS（836.5s，statements **87.58%**）；`release:check:full` **11/13** —— `lint` / `lint:i18n` / `i18n:audit:missing` / `lint:css` / `lint:md` / `test` / `typecheck` / `docs:check:line-count` / `docs:check:planning-docs` / `security:audit-deps` / `security:alerts` 全绿，两项失败均已归因并复验：① `docs:check:source-of-truth` 为条目 2 压缩 `docs/guide/translation-governance.md` 后四语镜像未同步，补 `last_sync` 与同步说明后复跑 PASS；② `test:e2e` 在本机 load average 33（同机另有 Nuxt 构建与多个 headless Chrome）下大面积超时，负载回落后定向复验 `theme-switcher` + `submit` 9/9、`seo-regression` 7/7、`user-workflow` 16 通过 + 1 flaky（重试通过）+ 3 skipped。本机 `user-settings-dark` parity 头像差异 3,199px / 0.247% 沿用既有处置，CI 为最终裁决；证据见 `artifacts/review-gate/2026-11-23-phase83-close.md` 与回归窗口 2026-11-24 补跑记录。

> 未覆盖边界与后续观察项：① `audit-comment-drift` / `check-duplicate-code` / `audit-field-copy` 仍余 27 / 6 / 2 条 statements 未覆盖（`main()` 直执行守卫与外部命令错误分支不可达）；② inventory 的 `stripComments` 对 Vue 属性 `accept="image/*"` 存在盲区（3 文件、修好后预期 token +4 / scale +1），已登记 backlog #9；③ `snippet-edit-dialog.vue` 弹窗无自动化视觉证据，`external-feed-panel` 依赖数据态渲染，均登记为边界；④ 本机 `user-settings-dark` parity 头像数据态差异 3,199px / 0.247% 以 CI 为裁决；⑤ `docs/guide/deploy.md` 274 行仍在候选 warn 线（255），留待下一轮文档批次。

### 第八十二阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-82.md](./archive/roadmap-phases-82.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十二阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **82** | 2026-11-22 ~ 2026-11-23 | 4 治理 | 覆盖率第二十三批（三模块 99.28% / 98.18% / 98.05%，阶段收口同源 **87.27%**，较基线 +0.54pp）；字号归一第五批（24 文件 37 处，65 → 28，逐元素 2,984 元素 0 差异）；静态规则债第五批（生产 TS `no-non-null-assertion` 26/15 清零升 `error`，inventory 0/0/0）；结构复用切片（重复率 0.38% → **0.32%**，三组同源重构） |

### 第八十二阶段归档结论（已归档）

**审计结论**: 第八十二阶段 4 条条目全部完成并归档（2026-11-22 立项，2026-11-23 收口）。条目 1 覆盖率第二十三批补测三模块：`inventory-font-sizes` 53 → 1 未覆盖（99.28%）、CLI `api-client` 62 → 2（98.18%）、`use-post-editor-page.helpers` 69 → 2（98.05%）；干净全量 **645 文件 / 6,125 例通过 + 1 跳过**，同源 statements 86.74%（34,368 / 39,624）→ 条目 1 出口 **87.28%**（34,585 / 39,624，+217 条 / +0.55pp）→ 阶段收口 **87.27%**（34,642 / 39,694，较基线 +274 条 / +0.54pp，分母 +70 来自新增 3 个源码文件）。条目 2 字号归一第五批完成 24 文件 37 处等值替换（3 批提交），口径内等值待替换 **65 → 28**、token 化 204 → **241（53.32%）**；14 组（7 路由 × 明暗）逐元素 `getComputedStyle` 对账 **2,984 元素 font-size / line-height 0 差异**，`test:visual` 32/32、parity 本机 82/83（唯一失败为本机 `TEST_MODE` 头像数据态，CI 裁决）。条目 3 生产 TS `no-non-null-assertion` **26 处 / 15 文件清零并升 `error`**（inventory 计数面 24/14，现 0 命中 / 0 warning / 0 豁免 / `effectiveSeverity 2`）；Review Gate R1 拦截属性装饰器分派回归（会丢 320 处实体列元数据），修复后补三分支单测，定向 18 文件 158 例通过，issue #262 已回写。条目 4 三组同源重构（设置字段归一 / ActivityPub actor 上下文 / AI 文本端点工厂），重复率 **0.38% → 0.32%**（44 → 38 clones、656 → 561 行），`duplicate-code:check:strict` Pass。各条 Review Gate 均 Pass（82.1 R1 Reject → R2 Pass；82.3 分区 A R1 Reject → R2 Pass、分区 B 条件闭环；82.2 / 82.4 分区 A/B R1 Pass）。

阶段收口 `pnpm regression:phase-close`：本机首跑在 `test:coverage` 被既有并发 flake `pages/submit.test.ts` 阻断（孤立复跑 6/6 通过），按 required 命令逐项映射并以干净全量跑复验——`test:coverage` EXIT 0（645 文件 / 6,125 例，statements **87.27%**）；`release:check:full` **12/13**（唯一失败 `docs:check:source-of-truth` 为四语 roadmap 镜像待本归档提交同步，归档提交后修复；lint / lint:i18n / lint:css / lint:md / test / typecheck / security / build / E2E 全绿）；`docs:check:i18n` / `line-count` / `planning-docs`、`test:perf:budget:strict`（`coreEntryJs` 291.64KB / 335KB、`keyCss` 60.21KB / 62KB）、`duplicate-code:check:strict`（0.32%）、`review-gate:generate:check` 均通过；证据见 `artifacts/review-gate/2026-11-23-phase82-close.md`。阶段内另以 B 类插队修复 `eslint.config.js` 误扫 `.session/current-task.yaml` 导致 `lint:i18n` 阻断（`80032677`）。

> 未覆盖边界与后续观察项：① `.vue` 内 10 处非空断言（`admin-taxonomy-page` 4 / `post-editor-media-settings` 1 / `app-captcha` 5）未纳入规则面，下一批处理；② `**/migration-*.ts` 命中的 4 个生产模块维持 `[0]`，已登记 backlog #10 待跟踪；③ `login.vue` ↔ `register.vue` 的 140 行模板与 CLI / `post-export` 的 fence 解析重复受包边界限制，留待下一轮；④ 本机 3001 端口被外部占用，视觉 / E2E 以 `E2E_PORT=3015` 运行，CI 保持默认；⑤ 本机 `user-settings-dark` parity 头像数据态差异以 CI 为裁决。

> 第八十至第八十四阶段已审计归档，见本文对应归档结论。再下一阶段候选来源见 [backlog](./backlog.md)，按 [项目规划规范 §4.5 Step 7](../standards/planning.md) 在准入时重新评估，未落盘前不写入本文。

### 第八十一阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-81.md](./archive/roadmap-phases-81.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十一阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **81** | 2026-11-21 | 1 修复 + 4 治理 | Weekly 安全门禁恢复（`dependabot source: ok`）；覆盖率第二十二批（86.35% → 86.69%，+0.34pp）；`no-confusing-void-expression` 80 处 / 29 文件清零并升 error；字号归一第四批 30 条（98 → 68）；规划文档模型 v1 首轮（5 行进度表 / 17 小条目 / 回归窗口插入修复） |

### 第八十一阶段归档结论（已归档）

**审计结论**: 第八十一阶段 5 条条目全部完成并归档（2026-11-21 立项并收口）。条目 1 隔离 fallback 测试的三类 token 环境并为 Weekly/Release 注入 `SECURITY_ALERTS_TOKEN`，Weekly run `44847021795` 恢复 `dependabot source: ok (github-api)`；条目 2 补测零引用组件与事实源检查脚本，同源 statements 86.35% → **86.69%**（+0.34pp），模块 60.7% → 94.78% / 74.9% → 96.17%；条目 3 清零 `no-confusing-void-expression` 80 处 / 29 文件并升 `error`，`fail()` / `localizedFail()` 补 `never` 返回类型，issue #262 已回写；条目 4 完成 30 条等值字号替换，口径内待替换 98 → 68、token 176 → 206，CI Visual 32/32 + parity 83/83；条目 5 完成规划文档模型 v1 首轮（5 行进度表 / 17 小条目回填 / 回归窗口插入修复 56 例 + marker 315 文件）。各条 Review Gate 均 Pass。

阶段收口证据：CI Test run `44867691632`（`689469f1`）与 `44869703295`（`b78c2092`）全绿（Unit / Coverage / Visual 32 + parity 83 / E2E / Build & Lighthouse）；Weekly Regression `44847021795` success；`pnpm lint` 0 error（10 root + 3 cli 既有 warning）、`pnpm typecheck` / `pnpm lint:css` / `lint-md` 通过；同源 statements **33,917 / 39,278 = 86.35% → 34,068 / 39,299 = 86.69%**；docs links 366 文件 / markers 315 文件 / planning-docs / line-count / source-of-truth 通过。阶段收口 `regression:phase-close` 本机首跑在 `test:coverage` 被 2 个既有并发 flake 阻断（`app-header` drawer 点击、`admin/comments` 筛选后 fetch 次数），两文件孤立复跑 24/24 通过；`release:check` 11/11、`test:perf:budget:strict`、`duplicate-code:check:strict`、`review-gate:generate:check` 均通过，`test:coverage` 以 CI Coverage job 为最终裁决，逐项映射见 `artifacts/review-gate/2026-11-21-phase81-close.md`。

> 未覆盖边界与后续观察项：① `server/middleware/i18n.ts` 的 ALS 注入失效为既有缺陷，已登记 [backlog](./backlog.md) 国际化主线；② `no-confusing-void-expression` 为 typed 规则，`.vue`、scripts、tests、migrations 维持既有豁免；③ 本机 `user-settings-dark` parity 头像差异为本机 TEST_MODE 数据态，CI 已 83/83，不登记 allowlist；④ `GH_TOKEN` secret 权限由 CI 运行证明，失效时门禁按 fail-closed 判 Reject；⑤ 下一阶段尚未立项，候选按 [项目规划规范 §4.5 Step 7](../standards/planning.md) 在准入时重新评估。

> 第八十一阶段已审计归档。下一阶段候选来源见 [backlog](./backlog.md)；未落盘前不写入 `todo.md` 或本文（后续第八十二 / 第八十三阶段已分别立项）。

### 第二十二至第二十四阶段深度归档

第二十二至第二十四阶段的完整正文已迁入区间归档分片：
- 第二十二阶段：质量有效性与创作编排治理深化（已归档）
- 第二十三阶段：全球触达扩展与运行时稳态治理（已归档）
- 第二十四阶段：质量守线与回归执行深化（已归档）

详见 [roadmap-phases-22-24.md](./archive/roadmap-phases-22-24.md)。

### 第二十五至第三十一阶段深度归档

第二十五至第三十一阶段已按路线图分片归档到专用文件，主窗口仅保留索引与近线阶段。

- 第二十五阶段：部署体验与可持续演进收敛（Archived）
- 第二十六阶段：质量治理与数据库流量收敛（Archived）
- 第二十七阶段：渠道稳定性与体验性能推进（Archived）
- 第二十八阶段：内容运营洞察与运行时治理推进（Archived）
- 第二十九阶段：评论翻译与治理事实源收敛推进（Archived）
- 第三十阶段：远程仓库同步与治理基线细化推进（Hexo 风格导出）（Archived）
- 第三十一阶段：认证预研与治理执行面正式上收（Archived）

详见 [roadmap-phases-25-31.md](./archive/roadmap-phases-25-31.md)。
### 第三十二至第四十一阶段深度归档

第三十二至第四十一阶段的完整正文已迁入区间归档分片，主窗口仅保留阶段摘要表。

详见 [roadmap-phases-32-41.md](./archive/roadmap-phases-32-41.md)。

### 第三十二至第四十一阶段概览（已审计归档）

> 以下十阶段的完整正文已迁入 [roadmap-phases-32-41.md](./archive/roadmap-phases-32-41.md)。各阶段详细条目与验收结论另见 [待办事项归档](./todo-archive.md)。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **32** | 2026-05-01~02 | 1 新 + 4 优化 | 多语言资产化增强包承接入口（Benefits 页）；coverage 76%+；duplicate-code 32/697；ESLint no-explicit-any 窄切片；Postgres /api/search 匿名缓存 |
| **33** | 2026-05-03 | 1 新 + 4 优化 | 创作者统计 API；coverage 80%+ 冲刺（新增 38 tests）；ESLint composables 子桶收敛 7 文件；重复代码消除 2 clones；注释治理 upload.ts + post-access.ts |
| **34** | 2026-05-04 | 1 新 + 4 优化 | TTS 前端直连回填；coverage 80%+ 达成（Lines 80.03）；ESLint post-access.ts 收敛；isRecord/isPlainRecord 类型收敛；文档门禁候选入口 |
| **35** | 2026-05-17 | 1 新 + 4 优化 | AI task 计量口径校准（estimated/actual 独立聚合）；Postgres 首页热点读（移除前置 settings 查询）；ESLint 第三组窄切片；MaybeReactive 类型收敛；注释治理 locale.ts + 1-auth.ts |
| **36** | 2026-05-17 | 0 新 + 2 优化 | 运行时稳态修补（修复 public settings 503 影响范围）；Postgres 公开列表查询字段裁剪 |
| **37** | 2026-05-20~25 | 1 新 + 4 优化 | Windows 本地性能治理（Nitro 收窄/PWA 关闭/量化基线）；Postgres 长窗口复核（连接阻塞已消失）；ESLint/结构复用继续 |
| **38** | 2026-05-27~28 | 1 新 + 2 优化 | 分发一致性修补（B/Memos 标签标准化+尾注拼装）；ESLint text.ts 收敛；结构复用 admin 列表页 |
| **39** | 2026-05-29~30 | 1 新 + 1 优化 | 微信排版预览（Markdown→WeChat 实时预览）；治理脚本基线化（5 组 governance 脚本） |
| **40** | 2026-05-30~06-01 | 0 新 + 6 优化 | 发布前 pre-check 统一化；TypeORM 升级评估 No-Go 结论；守护策略分级；文档证据自动回填 |
| **41** | 2026-06-01~03 | 0 新 + 5 优化 | TypeORM 前置清障（select: string[]→对象语法）；Postgres archive 字段裁剪；文档门禁 warning 压缩；结构复用 2 组热点；ESLint 四组窄切片（26 文件 warning=0） |

### 第四十二至第五十三阶段深度归档

第四十二至第五十三阶段的完整正文已迁入区间归档分片，主窗口仅保留阶段摘要表。

详见 [roadmap-phases-42-53.md](./archive/roadmap-phases-42-53.md)。

### 第四十二至第五十三阶段概览（已审计归档）

> 以下十二阶段的完整正文已归档至 [archive/roadmap-phases-42-53.md](./archive/roadmap-phases-42-53.md)，详细验收结论另见 [待办事项归档](./todo-archive.md)。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **42** | 2026-06-03~约 2 周 | 1 新 + 4 优化 | AI 内容审计（评分徽章+审计报告 24h 缓存+行级权限）；内容日历（月/周日历+看板拖拽+PATCH 管线）；CWV 基线脚本+图片懒加载；ESLint 三组窄切片；结构复用三组热点 |
| **43** | 2026-06-05~约 2 周 | 1 新 + 4 优化 | AI 多格式复用（Twitter Thread+LinkedIn）；ESLint 三组窄切片；结构复用 commercial-link-manager 自重复提取；Windows 性能确认平台级瓶颈上收关闭；i18n 四组链路纳入 runtime 回归 |
| **44** | 2026-06-06~07 | 1 新 + 1 评估 + 3 优化 | 友链 RSS 聚合（抓取+缓存+降级）；隐私分析评估（Umami → Go）；ESLint 三组+结构复用两组+CWV 首轮优化 |
| **45** | 2026-06-07~约 2 周 | 1 新 + 1 评估 + 3 优化 | Umami Phase 1 核心集成（SettingKey+插件+设置页+5 i18n）；Digital Garden 评估（No-Go）；文档治理收口（19 份归档）；ESLint require-await+any；结构复用 categories/tags 模板统一 |
| **46** | 2026-06-08~约 2 周 | 1 新 + 5 优化 | Umami Phase 2 部署化（Docker Compose+脚本+文档）；ESLint 4 组（app.vue+settings defineModel 收敛）；结构复用 3 组；覆盖率 82%+；回归调研；脚本文档同步 |
| **47** | 2026-06-10~约 2 周 | 0 新 + 6 优化 | ESLint 6 处 as any 收敛；结构复用 2 组（FeedItem+TitleSuggestionOverlayRef）；页面/API 路径规范冻结；admin 路由风格首批迁移；未使用 API 清单；Schema 覆盖率分层 |
| **48** | 2026-06-11~13 | 0 新 + 5 优化 | ESLint 9 处 as any 清零；结构复用 5 组（4 类型统一+formatDate）；Schema 8 端点 full+测试；7 端点安全删除；第二轮调研 |
| **49** | 2026-06-13 | 0 新 + 5 优化 | Postgres 流量治理（减列+缓存+移除 author.email）；formatDate 8→4；测试回填+清理+type 收敛 12→11 |
| **50** | 2026-06-13~14 | 1 新 + 4 优化 | PWA 启用（SW+Manifest+离线）；API 测试分层固化+4 样板迁移；i18n 首屏修复 3 raw key；backlog 深度压缩；博客环评估（Go） |
| **51** | 2026-06-16~约 2 周 | 0 新 + 5 优化 | types/utils 边界收敛 3 样本迁移；跨包复用评估文档（Go）；ESLint 5 组（11 as any 收敛）；结构复用 5 组；backlog 10 条主线状态同步 |
| **52** | 2026-06-23~28 | 0 新 + 4 优化 + 1 评估 | 脚本 warning 清理+eslint-debt 升格 weekly；文档归档审计+阈值收紧评估（Go）；移动端 CWV 基线采集；i18n runtime 扩面；测试有效性 5 失败断言 |
| **53** | 2026-06-29~07-04 | 0 新 + 4 优化 + 1 评估 | Vercel CDN Tier 2（ISR/SWR+Upstash Redis）；文档阈值收紧（must-sync 21 天）；ESLint 3 as any 清零；结构复用 5 组（基线 0.39%→0.24%）；AI 编辑评估（条件性 Go） |

### 第五十四至第六十七阶段深度归档

第五十四至第六十七阶段的完整正文已迁入区间归档分片，主窗口仅保留阶段摘要表与最近阶段归档结论。

详见 [roadmap-phases-54-67.md](./archive/roadmap-phases-54-67.md)。

### 第五十四至第六十七阶段概览（已审计归档）

> 以下十四阶段的完整正文已归档至 [archive/roadmap-phases-54-67.md](./archive/roadmap-phases-54-67.md)；各阶段详细条目与验收结论见 [待办事项归档](./todo-archive.md) 及各区间分片。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **54** | 2026-07-06 ~ 约 1-2 周 | 1 新 + 4 优化 | CLI/MCP 环节一（CLI +3 / MCP +4）；结构复用深水区（单函数整合 + 逻辑重复检测脚本）；ESLint/类型债规则债 inventory 脚本 + 3 组窄切片；测试有效性第二轮 6 断言；脚本治理 eslint-debt 升格 |
| **55** | 2026-07-07 ~ 约 1-2 周 | 2 新 + 3 优化 | CLI/MCP 阶段二（4 组 REST + 灵感转文章 + 版本接口，CLI +15 / MCP +16）；AI 降级 fallback 链；结构复用逻辑重复 2 组收敛；ESLint/类型债 3 组窄切片（消除 22 处）；测试有效性第三轮 7 断言 |
| **56** | 2026-07-13 ~ 约 1 天（实际交付周期） | 1 重构 + 1 新 + 3 优化 | 共享 API 客户端库（`packages/api-client` + 29 测试，CLI/MCP 移除 axios）；CLI 导出命令（`momei export`）；ESLint/类型债 3 组窄切片；结构复用 2 组热点；测试有效性第四轮 6 断言 |
| **57** | — | 2 新 + 3 优化 | 迁移体验增强（本地图片自动上传 + `updatedAt` 元数据扩展）；测试有效性第五轮（4 模块补测）；ESLint/类型债 3 组窄切片；结构复用主线延期至第五十八阶段 |
| **58** | 2026-07-20 ~ 2026-07-22（3 天，密集交付） | 2 新 + 3 治理 | MCP HTTP 传输；RSS 订阅链接美化；api-client 类型收敛 2 组；ESLint/类型债治理循环关闭（NO_EXPLICIT_ANY 全清零 + 全量基线报告）；测试有效性第六轮 12 断言 |
| **59** | 2026-07-22 ~ 2026-07-23（2 天，密集交付） | 2 新 + 1 修复 + 2 优化 | AI 编辑增强改写 + 审查（6 风格 + 缓存）；近期热门文章列表；Demo Banner 暗色修复；E2E CI 限流修复 + 共享构建架构；覆盖率 90%+ 首批（8 文件 ≈+1.09%） |
| **60** | 2026-07-23 ~ 约 3-4 天 | 1 编辑增强 + 1 新 + 3 治理 | AI 续写；Hugo 格式支持（`ContentParser` + `HugoParser` + `--format hugo`）；reactive→ref Step 1（5 文件）；Zod Schema 复用首批；覆盖率 90%+ 第二批（69 测试 / 3 AI Provider） |
| **61** | 2026-07-24（密集交付） | 1 新 + 4 优化 | AI 扩写 + 缩写（端点 + 工具栏 + 计费）；CLI 包类型收敛 + 共享函数抽取；reactive→ref Step 2（9 处）；覆盖率 90%+ 第三批（4 模块）；Zod Schema 复用第二批 |
| **62** | 2026-07-24 ~ 约 3-4 天 | 1 新 + 4 优化 | WordPressParser（WXR）；覆盖率 90%+ 第四批（4 纯函数至 100%）；AI 编辑视角 / 读者视角检查；reactive→ref Step 3（6 处深层）；脚本治理 warning 清理 |
| **63** | 2026-07-26 ~ 约 3-5 天 | 5 优化 | 设置表单 UI Phase 1（缺口清单 + 5 映射）；reactive→ref Step 4（5 处）；结构复用 2 组（`getErrorDetail` + 编辑器面板 SCSS）；覆盖率 90%+ 第五批（22 测试）；翻译质量审计（10 项修复） |
| **64** | — | 5 优化 | 设置表单 UI Phase 2（5 字段 + 五语种）；reactive→ref Step 5（收尾）；结构复用 2 组（`safeDeleteCategory` + `handleExternalLinkError`）；覆盖率第六批（privacy 边缘 case）；ko-KR/ja-JP 文档治理 |
| **65** | 2026-07-27 ~ 2026-07-28 | 4/5 交付 | 编辑器工具栏收敛 Phase A（5 入口分组）；设置表单 UI Phase 3（5 控件 + `ExternalFeedSourcesEditor`）；结构复用 1 组；simple-duplicates 升格评估（Go）；覆盖率第七批未达 ≥1% 目标转长期治理；修复 vitest threads 竞态 + 新增 `regression-weekly.yml` |
| **66** | 2026-08-07 ~ 约 3-5 天 | 5 优化 | 编辑器工具栏 Phase B（风格扩展）；设置表单 UI Phase 4（AI Fallback 3 项）；覆盖率 90%+ 第八批（58 用例，Statements 80.63% 达标）；结构复用 theme 颜色 model 抽取；comment-drift 升格复核（Go） |
| **67** | 2026-09-19 ~ 待定（按里程碑滚动，不预设结束日） | 1 迁移 + 3 使能 | caomei-ui 接入基座（重锚 0.2.0 + `keyCss` 配额回落）；三层视觉验证回归基座（独立截图工程 + 6 张基线 + CI job）；全局 token 语义层桥接（unlayered `html:root` + 级联契约守卫）；B2 试点页 `/admin/comments` 整路由迁移（在册族零残留守卫 + 差异逐项归因） |

### 第六十七阶段归档结论（已归档）

**审计结论**: 第六十七阶段四条主线已在实现代码、测试、脚本与规划文档中完成闭环。接入基座已完成 `caomei-ui@0.2.0` 重锚（`theme.css` 注入点唯一、`keyCss` 配额回落 70KB 并刷新基线）；三层视觉验证回归基座已落地为独立截图工程（6 张基线 + 假阳性/假阴性双向验证 + CI `visual` job，初期 `continue-on-error`）；全局 token 语义层桥接以 **unlayered `html:root`** 落地并配级联契约守卫；B2 试点页 `/admin/comments` 完成整路由切换（在册组件族零残留守卫、三层回归、视觉差异逐项归因）。阶段内一并产出「共享壳过渡组件替换清单」与「上游 caomei-ui 反馈问题清单」。`pnpm lint` / `typecheck` / `test` / `test:visual` / `test:perf:budget` 与定向 E2E 均通过；E2E `auth-session-governance` 的 firefox 导航超时已用 HEAD 构建对照复现，判定为既有 flaky 而非本阶段回归。`todo.md` 已清理，`todo-archive.md` 已收录本阶段归档块。

> 后续阶段轨迹（方案 A，已授权方向，未展开规划）见 [迁移方案 §7](../design/governance/2026-09-18-primevue-to-caomei-ui-migration-plan.md) 与 backlog 长期主线「UI 组件库许可证风险与迁移可行性治理」；各阶段范围须在其准入时按规划规范单独评估，本阶段不提前落盘其原子条目。`caomei-ui@0.3.0` 已于 2026-09-24 发布且无破坏性变更，为目标基线；升级与基线复测登记为该主线的待执行条目。


### 第六十八阶段概览（已审计归档）

> 本阶段完整规划正文（含 2026-10-13 版本口径校正段）已迁入 [archive/roadmap-phases-68.md](./archive/roadmap-phases-68.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第六十八阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **68** | 2026-09-26 ~ 2026-10-22 | 3 迁移 + 1 治理 | caomei-ui 基线与版本口径收口（`0.3.0` 升级与基线复测完成，随后 `0.6.0` 漂移按升级纪律补做）；B2 剩余数据页全量（10 个数据列表路由 + 3 个组件型目标共 4 条 host 路由 + 5 个共享壳过渡组件，`CAOMEI_UI_ROUTE_PREFIXES` 终态 15 项）；覆盖率第九批（4 个 `server/services/` 模块，全仓 Statements 80.45%→81.04%） |

### 第六十八阶段归档结论（已归档）

**审计结论**: 第六十八阶段四条主线已完成并归档，并闭合第六十七阶段归档结论中登记的 `caomei-ui@0.3.0` 升级待执行条目。`caomei-ui` 侧完成 `0.3.0` 升级与基线复测（`keyCss` 口径澄清），并在依赖经 Dependabot 单包路径抬版到 `0.5.0` / `0.6.0` 后按升级纪律补做 `0.4.0~0.6.0` 的 `BREAKING CHANGES` 阅读、组件清单重数（81 项）、三层视觉回归（10/10，零像素差异）与包体复测（`keyCss` 61,311 B / 70KB，未越线）；B2 侧完成 10 个 `pages/admin` 数据列表路由与 3 个组件型目标的 4 条 host 路由整路由迁移（`CAOMEI_UI_ROUTE_PREFIXES` 终态 15 项），落地 `ownedFiles`、路由级在册族增量与子路由例外三项守卫机制，5 个过渡组件均已就位并统一消费 V2（`/admin/posts/[id]` 为唯一剩余 V1 消费者）；覆盖率第九批 4 个模块全部达成「+15pp 或 ≥85%」（`friend-link` 99.26% / `notification` 98.45% / `post-distribution` 91.91% / `upload` 98.80%），全仓 Statements 80.45% → 81.04%、Branches → 70.83%、Lines → 81.15%，全仓 `+1pp` 结构上不可达——候选池 866 条语句占全仓 2.48%，但其**基线未覆盖语句仅约 233 条**（约占全仓 0.67pp），全数闭合仍不足 1pp；原因已按验收条款记录并转长期主线 #1。阶段内另以 B 类插队完成「文档标记完整性门禁」派生修复（`docs:check:markers` 接入 `docs:build` / `docs:dev`）。验证以 2026-10-22 全量为准：`pnpm test` **5012 passed / 1 skipped（566 文件）**、`test:coverage` EXIT 0、`typecheck` / `lint` / `lint:css` 通过，文档四项检查通过；其后提交为依赖升级、安全修复（`95c95fed`，server 侧 Brotli 响应过滤；10 个文件 = 5 测试 + 5 实现）、测试工具链与文档修补，各自独立验证并以 CI 结论为准；业务代码的全量回归基线仍取 2026-10-22 记录。各批 Review Gate 均 Pass（Round 1 / Round 2 的 blocker 已逐项闭环）。`todo.md` 已清理，`todo-archive.md` 已收录本阶段归档块，`docs/reports/regression/current.md` 的第六十八阶段活动窗口已整体迁入 [归档分片](../reports/regression/archive/2026-10-16-to-2026-10-22-phase68-close.md)。

> 未覆盖边界与后续观察项：① `friend-link` 的 name/url 归一化被 `assignDefined` 覆盖（既有缺陷，已登记 backlog 待跟踪）；② 迁移页的幻影 token、页面注释中的阶段号与浮层 focus 行为随 B3 / B4 收尾统一清理；③ `keyCss` 基线仍沿用 `0.3.0` 批次口径（实测 61,311 B），待 B4 重取（**2026-11-01 更新**：rc.1 升级批次已复测 `keyCss` = 62,382 B（60.92KiB），仍决定**不刷新基线**，交 B4 统一重取（**2026-11-06 轨迹调整**：B4 已切为第七十一阶段路由与图标 / 第七十二阶段 token 切换与卸载，`keyCss` 重取落在第七十二阶段））；④ `caomei-ui` 的 Dependabot `ignore` 须在第七十阶段前配置，阻断静默抬版路径（**2026-11-01 更新**：已上收为第六十九阶段条目 1 的执行范围）。

### 第六十九阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-69.md](./archive/roadmap-phases-69.md)；各条目的执行明细与验收结论见 [待办事项归档分片](./archive/todo-archive-phases-69.md)。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **69** | 2026-11-01 ~ 2026-11-03 | 2 迁移 + 1 接线 + 1 治理 | `caomei-ui@1.0.0-rc.1` 精确锁定与 6 个 token 角色桥接（视觉 18/18、parity 34/34、`keyCss` 62,382 B / 70KB）；浮层族整族迁移（Dialog/Drawer/Popover/Menu/ConfirmDialog + 服务层 + `v-tooltip` 84 处 → `AppTooltip`，全仓零残留守卫）；内建文案 locale 接线（5 语种 Paginator 实测、`coreEntryJs` 357.41KB / 360KB）；覆盖率第十批（三模块 statements 90.31% / 95.27% / 93.18%，全仓 80.98% → 81.17%，本批 +0.19pp） |

### 第六十九阶段归档结论（已归档）

**审计结论**: 第六十九阶段四条主线已完成并归档。`caomei-ui` 侧完成 `1.0.0-rc.1` 精确锁定、6 个新 token 角色桥接与 `dependabot.yml` 全量 `ignore`，`control-border` 按上游默认登记为有意偏差，soft 8% 状态文字两态 ≥4.5；浮层族整族迁到 caomei-ui（Dialog 39 / Drawer 3 / Popover 5 / Menu 3 / ConfirmDialog 6 + 185 处 `toast.add` / 18 处 `confirm.require` + 84 处 `v-tooltip`），新增 `AppTooltip` 桥接、`useAnchoredPopover` 与全仓浮层族零残留守卫，视觉 18/18、parity 34/34、critical E2E 三浏览器通过；内建文案接入 `registerLocale` + `CaomeiConfigProvider`，5 语种分页文案跟随语言且无 hydration mismatch；覆盖率第十批闭合 68 条未覆盖语句，全仓 Statements 80.98% → 81.17%（本批 +0.19pp），`+0.3pp` 未达的结构性原因已登记。各批 Review Gate 均 Pass（Round 1–4 的 blocker 已逐项闭环）。`todo.md` 已清理，`todo-archive.md` 已收录本阶段归档块，回归证据保留在 `docs/reports/regression/current.md`（条目 2 / 3 窗口）与 [回归归档索引](../reports/regression/archive/index.md) 登记的第六十九阶段分片（条目 1 / 4 及 2026-11-02 修复 / 尾段窗口）。

> 未覆盖边界与后续观察项：① `AppTooltip` 嵌在 `DropdownMenuTrigger` / `PopoverTrigger` 的 `as-child` 内时，内层 tooltip 的 `data-state` 会覆盖外层菜单状态（`aria-expanded` / 事件正常，迁移前该底色规则也不作用于 PrimeVue `Button`，已登记为已知偏差）；② `CaomeiDatePicker` 尚无生产使用，日期面板文案只做键级验证，随第七十阶段 B3 实测；③ 入口包体余量仅 2,652 B（365,988 B / 368,640 B），第七十 / 七十一阶段任何入口增长须先评估优化或重新定标，已登记 backlog；④ `plugins/primevue-i18n.ts` 保留至第七十二阶段随 PrimeVue 卸载删除（**2026-11-06 轨迹调整**：原第七十一阶段拆为两段，卸载落在第七十二阶段）。

---

### 第七十阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-70.md](./archive/roadmap-phases-70.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **70** | 2026-11-03 ~ 2026-11-05 | 1 基座 + 3 迁移 + 1 治理 | `caomei-ui@1.0.0` GA 精确升级与门禁扩面（运行时产物与 rc.1 逐字节一致、视觉 18/18、parity 34/34、`keyCss` 61.79KB / 70KB）；B3 表单与设置整批迁移（立项口径 54 文件 / 598 处；条目级实测 589 处）——管理端设置与通知、安装向导、用户设置 / 认证 / 提交；`Stepper` / `Accordion` / `ColorPicker` / `DatePicker` / `FileUpload` 首次生产迁移；parity 第二 webServer（未安装态）与 `reader` 档首次启用（12 条预算按实测校准）；覆盖率第十一批（三模块 100% / 98.87% / 100%，全仓 80.40% → 80.66%，本批 +0.26pp） |

### 第七十阶段归档结论（已审计归档）

**审计结论**: 第七十阶段五条条目已完成并归档。基座完成 `1.0.0-rc.1 → 1.0.0` 精确升级（GA 与 rc.1 运行时产物逐字节一致、锁文件 5 处（+5/−5）、视觉 18/18、parity 34/34、`keyCss` 61.79KB / 70KB），并落地 parity 第二 webServer（`MOMEI_INSTALLED=false` + `TEST_MODE=false` + 内存库 + `DATABASE_SYNCHRONIZE=true`）与 `reader` 档预算校准能力（10 条待迁移路由登记、参考态 34 → 54）；B3 迁移按 2a / 2b / 2c / 3 / 4 分批完成管理端设置与通知（341 + 42 处）、安装向导（87 处）与用户设置 / 认证 / 提交（16 文件 / 119 处），并首次生产使用 `Stepper` / `Accordion` / `ColorPicker` / `DatePicker` / `FileUpload`；覆盖率第十一批闭合 95 条（89 直接 + 6 间接），三模块 statements 100% / 98.87% / 100%，全仓 80.40% → 80.66%（本批 +0.26pp），`+0.3pp` 因 3 模块池上限 +0.25pp 结构性不可达并已量化登记。剩余迁移面复算（2026-11-05 `governance:count:primevue-usage`）：组件 1,094 → **482 处 / 40 类**、`primeicons` 540 → **411 处**、token 1,445 → **1,442 处**。验证：条目 5 全量 `test:coverage` **EXIT 0（586 文件 / 5,202 例）**、`typecheck` 0、`lint` 0、视觉 24/24、parity 55/55、chromium E2E 24 passed / 4 skipped（auth 5/1 + submit 2/2 + user-workflow 17/3）；阶段收口结论 **Pass**：最终 `regression:phase-close` **EXIT 0**（全量 E2E 228 passed / 34.1m，`security:alerts` 随修复推送后关闭 #45，CI `Test` run `42016033169` 亦全绿）；首屏包体与重复代码基线按 2026-11-05 实测重定标（365KB、0.5% / 48 clones）并通过 strict 门禁。明细见本阶段回归分片。各批 Review Gate 均 Pass（Round 1–4 的 blocker 已逐项闭环）。`todo.md` 已清理，`todo-archive.md` 已收录本阶段归档块，回归窗口整体迁入 [归档分片](../reports/regression/archive/2026-11-05-phase70-close.md)。

> 未覆盖边界与后续观察项：① B3 后剩余组件 **482 处 / 40 类**、图标 **411 处**、token **1,442 处**，随 B4 收尾（2026-11-06 轨迹调整：第七十一阶段 = 路由与图标，第七十二阶段 = token 切换 + 卸载）并卸载 PrimeVue；② `plugins/primevue-i18n.ts` 保留至第七十二阶段删除；③ 入口包体 369,212 B / 373,760 B（余量 4,548 B，2026-11-05 重定标）与 `keyCss` 61.85KB / 70KB，B4 前任何入口增长先评估拆包、再决定是否重定标；④ `--p-*` 幻影 token 与独立 `<i class="pi">` 清理留待第七十二阶段（token 切换与卸载同批）；⑤ E2E 4 worker 并行冷启动的 `networkidle` 抖动为既有问题（CI 单 worker 正常），不视为迁移回归。

---

### 第七十一阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-71.md](./archive/roadmap-phases-71.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十一阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **71** | 2026-11-06 ~ 2026-11-08 | 1 基座 + 2 迁移 + 1 图标 + 1 门禁 + 1 治理 | B4 剩余路由整迁（管理端 6 路由 + 公开页 9 文件）与布局壳；`pi pi-*` **136 处清零**（品牌 11 类落 `@mdi/font`，tiktok / discord / paypal 内联）；过渡组件收口（V1 清零、6 组去 `-v2`）；E2E `p-*` 断言清零与守卫扩到 35 条路由；覆盖率第十二批 +154 条 / **+0.42pp**；i18n 键层与 `friend-link` 归一化修复；发布 **v1.30.0** |

### 第七十一阶段归档结论（已审计归档）

**审计结论**: 第七十一阶段六条条目全部完成并归档，阶段内 16 个业务 / 测试 / 文档提交（另有 1 个 CI 修复提交与语义化发布提交）。条目 1 落盘 B4 迁移清单（19 个未迁移页面 / 90 处）并采集 14 条参考态（28 张）；条目 2 完成管理端剩余路由（snippets / AI 任务详情 / 日历 / 仪表盘 / 编辑器子批）；条目 3 完成公开页与布局壳（全局壳 5 文件 25 处、内容组件 6 文件 31 处、外围组件 4 文件 24 处、公开路由 9 文件 61 处 + 7 条 scope），并把过渡组件收敛为单一实现；条目 4 把 `pi pi-*` 从 136 处清零（非品牌 → `@lucide/vue`、8 类品牌 → `mdi mdi-*`、3 类字体未收录 → 内联 Simple Icons），5 个数据驱动配置改为组件；条目 5 清零 E2E `p-*` 断言、守卫支持动态参数页与根前缀（`CAOMEI_UI_ROUTE_PREFIXES` 35 条）、`keyCss` 63,337 B / 70KB、入口 `coreEntryJs` 375,368 B（配额按归因 365 → 370KB）；条目 6 补测 4 模块（+154 条 / +0.42pp）、收敛 i18n 重复键 / 双源同键 / 死键 / 硬编码、新增 `useI18n` 位置守卫并修复 `friend-link` 归一化被覆盖。阶段收口复算：组件 **188 → 46 处 / 26 → 14 类**、图标 **235 → 0**、token 1,420（留第七十二阶段）；parity **83/83**（41 条已迁移、0 待迁移）、`test:visual` 24/24、CI `Test` 15 job 全绿、本地 `release:check` 10/10；**v1.30.0 经手动触发的 Release workflow 发布成功**（含子包与多架构镜像）。各批 Review Gate 均 Pass。`todo.md` 已清理，`todo-archive.md` 已收录本阶段归档块，回归窗口整体迁入 [归档分片](../reports/regression/archive/2026-11-08-phase71-close.md)。

> 未覆盖边界与后续观察项：① `--p-*` token 1,420 处与 PrimeVue 组件 46 处（Checkbox / Card / DatePicker / MultiSelect / InputNumber / Textarea 等）留第七十二阶段「token 切换 + 卸载」同批处理；② `app-uploader.scss` 与若干页面仍引用 `--p-primary-*`，随预设卸载改名；③ `plugins/primevue-i18n.ts` 与其单测保留至第七十二阶段删除（故「vitest PrimeVue mock 文件数」为 1）；④ 本地全量 Vitest 仍受 `node_modules/.vitest-cache` 的 `virtual:intlify-i18n` 解析问题影响（清缓存后通过、CI 未复现），已登记 backlog；⑤ `typeorm-adapter.transformOutput` 的 `_id` 被字段回写覆盖（低影响）与 99 组跨模块同文案键留在 backlog；⑥ `security:alerts` 有 2 条已过期豁免（`mjml` / `quill`）待复核。

### 第七十二阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-72.md](./archive/roadmap-phases-72.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十二阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **72** | 2026-11-08 ~ 2026-11-09 | 1 基座 + 1 迁移 + 1 token + 1 卸载 + 1 治理 | `--p-*` token **1,420 处清零**（120 唯一，语义角色 → `--caomei-*`、调色板 → `--m-*`，幻影 token 分两类处置）；剩余 PrimeVue 组件 **46 → 0**；PrimeVue 全家桶卸载（依赖 / Aura 预设 / `primevue-i18n` / 路由择库机制 / `p-*` class / `.p-*` 选择器全部清零），新增全量零残留守卫；补回 `box-sizing` / `color-scheme` 两条运行期全局基线；包体 `coreEntryJs` 375,543 → **329,891 B**、`keyCss` 64,103 → **60,482 B**，配额收紧至 335KB / 62KB；覆盖率第十三批 **+140 条 / +0.38pp** |

### 第七十二阶段归档结论（已审计归档）

**审计结论**: 第七十二阶段五条条目全部完成并归档（2026-11-08 立项，2026-11-09 收口）。条目 1 落盘 120 个唯一 `--p-*` 的三分类映射表与 `--m-*` 派生层，并建立禁新增守卫；条目 2 完成剩余 46 处 / 14 类 PrimeVue 组件替换（组件口径 46 → 0）；条目 3 按样式基座 / 公开页与共享组件 / 管理端三批把 token 从 1,420 清零，桥接方向反转为 `--m-* → --caomei-*`；条目 4 卸载 `primevue` / `@primevue/*` / `@primeuix/*` / `primeicons` / `primelocale` 与 Aura 预设、`plugins/primevue-i18n.ts`、路由择库机制，`p-*` class 151 → 0、`.p-*` 选择器 83 → 0，并以 `tests/modules/primevue-residual-guard.test.ts`（组件 / 图标 / token / class / 选择器 / 依赖 / 包引用 / `@layer` / `usePrimeVue` / `*-v2.vue`）建立全量零残留守卫；卸载同时补回 PrimeVue 主题运行期注入的 `* { box-sizing: border-box }` 与 `color-scheme` 两条全局基线（缺失导致 15 张视觉基线失败）。条目 5 补测 4 个主模块 + 6 个小模块，全仓 statements **29,995 → 30,135 / 36,828（+140 条 / +0.3801pp）**，并清理 4 处「Mock PrimeVue」残留注释。验证：全量 `pnpm test:coverage` 600 passed / 1 skipped（601 文件）/ 5,265 passed；`test:visual` 32/32、`parity` 83/83、E2E critical 17 passed / 1 skipped + mobile 2 + 安装向导 2；`typecheck` / `lint` / `stylelint` / `docs:check:*` 全通过；`test:perf:budget` 通过（`coreEntryJs` 322.16KB / 335KB、`keyCss` 59.06KB / 62KB）。阶段收口 `regression:phase-close` 结论 **Pass**（12 步中 11 步通过；补齐 Playwright 浏览器后 E2E 复跑 227 passed / 1 flaky / 58 skipped；证据见 `artifacts/review-gate/2026-11-09-phase-close-regression.md`）。各批 Review Gate 均 Pass（条目 4 Round 1 Reject → Round 2 Pass；条目 5 Round 1–2 Reject → Round 3 Pass）。

> 未覆盖边界与后续观察项：① 三处**层序导致的既有样式失效**（社交登录按钮品牌色 / `admin-form-dialog` 宽度 / `.translation-badge` 尺寸）已登记 backlog #11，需浏览器人工验收后修复；② `@mdi/font` 保留（11 类品牌图标 / 22 处），体积收敛另立候选；③ `--m-radius-md` / `--m-radius-sm` 冻结 6px / 4px，管理端圆角不再随主题变化（与 PrimeVue 原行为一致）；④ `docs/design/ui.md` 的组件库对照表仍为迁移期描述，需后续改写；⑤ 本地全量覆盖率存在 `virtual:intlify-i18n` 并发 0-test 抖动，统一以「清 `.vitest-cache` + `--maxWorkers=4`」的干净跑为准，CI 为最终裁决。

---

### 第七十三阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-73.md](./archive/roadmap-phases-73.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十三阶段归档块；回归窗口见 [archive/2026-11-10-to-2026-11-11-phase73.md](../reports/regression/archive/2026-11-10-to-2026-11-11-phase73.md)。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **73** | 2026-11-10 ~ 2026-11-11 | 1 UI 收尾 + 2 门禁硬化 + 1 覆盖率 + 1 依赖迁移 + 1 安全升级 | 共享 `AppEmptyState`（图标 / 说明 / 主操作）替换 7 文件空态、空表按 `total > 0` 判定、三处层序修复；Code Scanning #43 按 false-positive 重分类并移除 `--transition-mode`（门禁恢复完整阻断）；i18n 原文级重复键扫描 + PR 侧 missing 阻断；覆盖率第十四批 4 模块 **171/74/59/22 → 6/3/6/1**，statements 81.79% → 82.63%（+311 条 / +0.84pp）；markdown-it **15.0.3** + anchor 10.1.0 迁移并恢复 linkify 语义（5 处渲染器统一）；nuxt **4.6.4** 安全抬版与 14 张视觉基线归因（PR #1004 解阻）、markdown-it 组 PR #745 关闭 |

### 第七十三阶段归档结论（已审计归档）

**审计结论**: 第七十三阶段六条条目全部完成并归档（2026-11-10 立项，2026-11-11 收口）。条目 1 新增共享 `AppEmptyState` 并替换 7 个文件对 `pages.posts.empty` 的复用、空表分页改为按 `total > 0` 渲染（5 处绑定）、`.social-btn` 与 `.admin-form-dialog` 宽度钩子移出 `@layer momei-base`；条目 2 修复 Code Scanning #43 正则（`--!?>`）并重分类为 false positive、清理过期豁免台账、移除 `--transition-mode`；条目 3 新增 `scripts/i18n/audit-raw-duplicate-keys.mjs`（11 例单测）并把 `i18n:audit:missing` 加入 PR 侧 `test` job；条目 4 补测 4 模块（171→6 / 74→3 / 59→6 / 22→1），statements 81.79% → 82.63%（+311 条 / +0.84pp），全量 604→606 文件；条目 5 升级 markdown-it 15、移除 `@types/markdown-it`、新增 linkify 兼容层并在 5 处渲染器统一调用、9 例接线守卫；条目 6 完成 nuxt 4.6.4 抬版与 14 张视觉基线逐处归因（`PR #1004` 解阻）。阶段收口 `regression:phase-close` 结论 **Pass**（`pnpm regression:phase-close` 全步 PASS：`test:coverage` 607 文件 / 5,383 例、Statements 82.63%，`release:check:full` 12 步含 E2E 228 passed / 58 skipped，`docs:check:*`、`test:perf:budget:strict`、`duplicate-code:check:strict`、`review-gate:generate:check` 均通过；证据见 `artifacts/review-gate/2026-11-11-phase-close-regression.md`）。各条 Review Gate 均 Pass（条目 4 Reject→Pass；条目 5 四轮 Reject→Pass）。

> 未覆盖边界与后续观察项：① 首页 SWR 因 i18n 响应 `Set-Cookie` 不再缓存（nuxt 4.6.4 规则），已登记 backlog；② markdown-it 15 的上游行为变更中「裸域名+端口」「认证段邮箱」「实体 / HTML block / 链接目标边界」按接受项登记，未做输出等价恢复；③ 覆盖率剩余 16 条为防御 / 兜底分支（见证据文件）；④ quill 已降为 low 且无补丁，保留 backlog；⑤ 本地全量 Vitest 仍受 `node_modules/.vitest-cache` 的 `virtual:intlify-i18n` 解析问题影响（移走缓存后通过，CI 未复现）。


### 第七十四阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-74.md](./archive/roadmap-phases-74.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十四阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **74** | 2026-11-12 ~ 2026-11-13 | 1 工具链现代化 + 2 门禁硬化 + 1 存量缺陷批 + 1 i18n + 1 字阶 + 1 覆盖率 | js-yaml 5 与 stylelint 18 + `stylelint-config-cmyr` 配对升级、ESLint `ban-ts-comment` 首批升档清零；视觉 parity 以 CI 复采参考态并移除 `continue-on-error`、入口包体护栏收敛（Sentry 移出首屏预载）；SQLite 统计分组 / 仪表盘断点 / 适配器 id 回填三处缺陷修复；i18n 重复文案收敛至 `common` / `legal` 并加 allowlist 门禁；`--m-font-size-*` 字阶与 47 处试点等价替换（`getComputedStyle` 零差异）；覆盖率第十五批 **+247 条 / +0.67pp**（同源文件口径） |

### 第七十四阶段归档结论（已审计归档）

**审计结论**: 第七十四阶段六条条目全部完成并归档（2026-11-12 立项，2026-11-13 收口）。条目 1 完成 js-yaml 5 override 与 8 处 `{ load, dump }` 导入、ESLint `ban-ts-comment` 升档清零、stylelint 18.0.0 + `stylelint-config-cmyr` 1.1.0 配对升级（PR #1008 收口）；条目 2 以 CI 复采参考态刷新 parity 预算并把两层视觉门禁转为阻断，入口包体把 Sentry 客户端移出预载；条目 3 修复 `creator-stats` SQLite 分组、`_admin-dashboard` 断点方向与 `typeorm-adapter` 的 `_id` 回填；条目 4 收敛跨模块重复文案并落 allowlist 门禁；条目 5 定义 `--m-font-size-{xs..4xl}` 字阶、产出分桶清单脚本与 8 文件 47 处等价替换（8 路由 × 明暗双主题 `font-size` / `line-height` 零差异，parity 83/83、基线层 32/32）；条目 6 补齐四模块覆盖率（同源口径 +0.67pp / +247 条）。各条 Review Gate 均 Pass（条目 6 为 standard 档）。

> 未覆盖边界与后续观察项：① 字阶剩余 225 处口径内字面量与 149 处非字阶取值待分批归一，需先评估版式影响；② `use-asr-direct` 未达模块级 85%（82.4%），剩余为重连时序与凭据降级分支；③ 本地 parity 在 `post-detail` 头像区域存在 32px / 851px 残差（CI 参考态与本地环境差异，均在预算内）；④ 首页 SWR 缓存方案仍待决策（backlog）。

### 第七十五阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-75.md](./archive/roadmap-phases-75.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十五阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **75** | 2026-11-13 ~ 2026-11-14 | 1 依赖安全 + 1 静态规则 + 1 i18n 复核 + 1 覆盖率 + 1 文档口径 + 1 Node 运行时 | minimatch / glob 以父级 scoped override 收口，quill 移除、deepmerge 登记台账；ESLint 4 规则升档清零（22 命中 / 17 文件）；i18n 64 组 allowlist 复核 + 5 例守卫；覆盖率第十六批 **+386 条 / +1.02pp**（83.28%）；回归窗口阈值单点、`todo-archive` 拆至 292 行、governance 巡检归档 2 份；Node 26.13.1 单点（`.nvmrc` / `engines` / 22 处 CI / Docker） |

### 第七十五阶段归档结论（已审计归档）

**审计结论**: 第七十五阶段六条条目全部完成并归档（2026-11-13 立项，2026-11-14 收口）。条目 1 用父级 scoped override 收口 minimatch / glob 两条 medium 告警（受影响区间清零）、移除全仓零引用的 quill、把无补丁的 deepmerge 4.3.1 登记 low 台账，并新增锁文件版本地板守卫；条目 2 把 4 条静态规则升 error 并清零 22 命中 / 17 文件，inventory 与 `eslint-debt-targets.mjs` 同步、issue #262 回写；条目 4 复核 64 组 / 149 keys，恢复 3 组动态查表理由、修正 3 组 `users.*` 静态理由、补齐跨模块语义，新增 5 例 allowlist 守卫（字段 / id 哈希 / 日期窗 / 三类互斥分类 / runtime 列表页）；条目 5 补测 4 模块（governance 108/341、budget 227/258、image 141/161、asr 282/329），同源 statements 31,441 / 37,755 = **83.28%**（+386 条 / +1.02pp，774 源文件）；条目 6 把回归窗口行数 / 条数阈值分别收敛到 `docs:check:line-count` 与 `LOG_WINDOW_LIMITS` 两个单点、`todo-archive.md` 554 → **292 行**（65-68 迁入分片）、完成 governance >180 天巡检（20 份，归档 2 份）并把阶段收口分母写进测试规范；条目 7 以 `.nvmrc` 26.13.1 单点同步 `engines` / 22 处 CI / Docker，原生模块重建与本地 / 容器探针均通过。验证：阶段收口 `regression:phase-close` **Pass**（All files coverage 83.2%，615 文件 / 5,523 例通过、1 跳过；`release:check:full` 12/12，E2E 226 passed / 2 flaky / 58 skipped；docs / budget 280.87KB / 335KB、59.41KB / 62KB / duplicate 0.39% / review-gate 全 PASS）。各条 Review Gate 均 Pass（条目 4、6 均为 Round 1 Reject → Round 2 Pass；收口补漏另修回归窗口第三处行数口径与 E2E 端口覆盖）。

> 未覆盖边界与后续观察项：① 本机全量 coverage 偶发 2 次管理端列表点击失败（posts / users 各 1 次，孤立 100% 通过，已登记 flake 表，CI 为最终裁决）；② 本机 3001 被 Windows 常驻应用占用，阶段收口 E2E 以 `E2E_PORT=3011` 跑通，CI 仍用默认端口；③ deepmerge 4.3.1 无补丁，保留 low 台账至上游修复；④ i18n 组数未下降，以「100% 理由 + 复核日期 + 分类纠正」满足验收；⑤ 字号归一仍在 backlog #11。

---

### 第七十六阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-76.md](./archive/roadmap-phases-76.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十六阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **76** | 2026-11-15 | 1 设置补全 + 1 CLI 适配器 + 1 编辑器合并 + 1 缓存决策 + 1 覆盖率 + 1 安全守卫 | AI Image Fallback 4 项（env + 表单 + 五语）；JekyllParser（`--format=jekyll`，CLI 140 例）；AI 审校合并（单入口并行 + 双 Tab，V3 6/6）；首页 SWR 决策选 ①（②/③ 转 backlog「首页缓存与语言检测解耦」）；覆盖率第十七批 **+887 条 / +2.27pp → 85.25%**；浮层守卫改手写扫描，CodeQL 4 条告警 fixed（open=0） |

### 第七十六阶段归档结论（已审计归档）

**审计结论**: 六条条目全部完成并归档（2026-11-15 立项与收口），各条 Review Gate 均 Pass。阶段收口 `regression:phase-close` **Pass**：coverage **85.34%**（32,568 / 38,163，778 文件）、`release:check:full` 12/12（E2E 286 例中 227 passed / 1 flaky retry 通过 / 58 skipped）、docs / perf / duplicate（0.47%）/ Review Gate 全 PASS。完整结论与未覆盖边界见 [archive/roadmap-phases-76.md](./archive/roadmap-phases-76.md)。
---

### 第七十七阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-77.md](./archive/roadmap-phases-77.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十七阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **77** | 2026-11-15 ~ 2026-11-16 | 1 字阶归一 + 1 会话单一来源 + 1 死代码清理 + 1 归档链接治理 + 1 覆盖率 + 1 devcontainer 对齐 | 字号字阶归一（posts + settings，41 处等值 + visual 32/32 / parity 83/83，150 条评估报告）；认证会话 SSR/CSR 单一来源（移除 `ClientOnly` 并发起守卫）；零引用面板清理（469 行）+ 零引用组件扫描入口；归档链接治理（45 分片 / 739 处修复，`archive` 纳入门禁，扫描面 260 → 354 md）；覆盖率第十八批 **+420 条 / +0.37pp → 85.62%**；devcontainer 对齐 Node 26 + `corepack` 退出 |

### 第七十七阶段归档结论（已归档）

**审计结论**: 第七十七阶段六条条目全部完成并归档（2026-11-15 立项，2026-11-16 收口）。条目 1 把 `components/admin/posts` 与 `components/admin/settings` 的口径内字号字面量归一到字阶 token（41 处字面量与 token 逐字节等值），`test:visual` 32/32、parity 83/83 未归因差异 0，并产出 150 条非字阶取值评估报告；条目 2 把认证会话扩展为「带会话 cookie 的页面 GET」SSR 单点，移除 `settings-profile` 的 `ClientOnly` 兜底并新增会话驱动型 `ClientOnly` 守卫；条目 3 删除两个零引用 AI 审校面板（469 行）并新增 `governance:audit:unused-components` 报告型扫描与假阳性单测；条目 4 把 `archive` 纳入 `docs:check:links`（扫描面 260 → 354 个 md），修复 45 个归档分片中的 739 处失效链接并新增 `docs:scan:archive-links` 快照复现脚本（立项提交 `c877bf38`：链接 740 / 门禁可见 734 + 仅扫描口径可见 6 + 正文机器路径 6），门禁覆盖后 0 失效；条目 5 覆盖率第十八批补测 `packages/mcp-server/src/lib/api.ts`（0% → 100%）与 `security-alert-gate-shared.mjs`（62.7% → 94.67%），同源 statements 32,484 / 38,103 → 32,904 / 38,432 = **+420 条 / +0.37pp（85.62%）**；条目 6 把 devcontainer 基础镜像对齐 Node 26 并把 `corepack` 引导换成 pnpm 直装，运行时基线守卫钉住镜像主版本与 `corepack` 不回流。各条 Review Gate 均 Pass（条目 4 经分区审计 Round 1–4 收敛）。

阶段收口 `regression:phase-close` **Pass**：coverage **85.6%**（33,045 / 38,601，630 文件 / 5,866 例通过 + 1 跳过）、`release:check:full` 12/12（E2E 286 例中 224 passed / 4 flaky retry 通过 / 58 skipped）、docs 五项、perf budget strict（`coreEntryJs` 281.04KB / 335KB、`keyCss` 59.41KB / 62KB）、duplicate 0.38%（43 clones / 665 行，低于 0.5% 基线）、Review Gate 生成检查全 PASS。

> 未覆盖边界与后续观察项：① 归档中 8 处失效锚点改为指向归档索引页，深链精度下降；② 归档中 6 处 fenced / 行内代码示例链接按扫描口径保留；③ 立项申报的 791 处基数来自未入库的工作区快照，脚本以 `--ref` 可复现快照为单点，差量按目录 / 分类与逐条清单输出；④ URL 编码 `%5Bid%5D` 形式的归档链接保持原样；⑤ 本机 3001 / 3002 端口被外部进程占用时，阶段收口 E2E 以 `E2E_PORT=3011` / `E2E_INSTALLATION_PORT=3012` 跑通，CI 仍用默认端口。

---

### 第七十八阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-78.md](./archive/roadmap-phases-78.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十八阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **78** | 2026-11-16 ~ 2026-11-18 | 2 修复 + 4 治理 | 静态规则债第三批（2 规则升 `error`，77 处清零）+ 依赖台账 `reviewBy` 与到期判红；治理索引补全（69 份分类，未登记 0）+ `governance:check:index`；字号归一第二批（9 文件 51 处等值 token）；覆盖率第十九批（`import-command.ts` 5.5% → **95.86%**，全仓 **85.99%**）；`AppAvatar` 生产构建尺寸缺陷修复（64 / 48 / 32px 实测）；治理入口接入 `regression:weekly` |

### 第七十八阶段归档结论（已归档）

**审计结论**: 第七十八阶段六条条目全部完成并归档（2026-11-16 立项，2026-11-18 收口）。条目 5 定位到 `caomei-ui` 的 `CaomeiAvatar` 以 Fragment 为根导致 attrs 在生产构建被丢弃，改由自有包装元素承载 `$attrs` 与 `--app-avatar-box`，构建产物实测 `xlarge` 64px / 评论区 48px / `normal` 32px，`test:visual` 32/32、parity 83/83（`user-settings` 明暗按实测登记已归因带）；条目 1 把 `no-inferrable-types`（45 处，含 1 处 `.vue`）与 `use-unknown-in-catch-callback-variable`（32 处）清零后直接升 `error`，inventory 与 debt 双产物 0 命中 / 0 豁免，`dependency-risk-allowlist.json` 5 条补 `reviewBy` 并在过期或未登记时判红，issue #262 已回写；条目 2 对 `docs/design/governance` 69 份文档分类（25 在役补索引 / 15 一次性进 allowlist），未登记归零并新增 `governance:check:index`（报告模式 + 9 例单测）；条目 6 把 `governance:check:index` 与 `governance:audit:unused-components` 以 `required: false` 接入 `regression:weekly`；条目 3 在非 admin 路由面 9 文件替换 51 处等值字面量为字阶 token（token 化 88 → 139、可替换 186 → 135，零视觉差异）；条目 4 补 `import-command.ts`（8/145 → 139/145）与 `parser.ts`（124/136）用例，同源 statements **33,378 / 38,812 = 85.99%**（阶段基线 85.6%；本批纯贡献 +138 条 / +0.36pp = import-command.ts +131 与 parser.ts +7）。各条 Review Gate 均 Pass。

阶段收口 `pnpm regression:phase-close`：本地连跑 5 次，覆盖与单测在干净全量跑中一次通过（631 文件 / 5,893 例，statements **85.99%**），但每次的阻断点不同且均为管理端「点击后立即断言回调」的时序 flake（逐例孤立复跑通过），另有一次为新披露的 picomatch high 依赖告警（无补丁，已登记台账）。按测试规范「本地 flake 以孤立复跑与 CI 为裁决」，阶段收口以 CI 为最终结论——推送 `70a6f3a5` 后 Test / Pages / Docker / TODO 四工作流全部 success，回归门禁按 CI 记为 **Pass**；逐次记录见 `docs/reports/regression/current.md` 的 2026-11-17 窗口。

> 未覆盖边界与后续观察项：① `user-settings` parity 两条允许清单需在下一轮 CI `visual-reference-refresh.yml` 全量重采后清零；② 周级全量 `--mode=warn` 未在本阶段实测，由下个治理窗口承担；③ `AppAvatar` 的 `xlarge` 首字母字号与 `comment-item` 的 `loading`/`decoding` 原生懒加载属上游缺口；④ `admin-taxonomy-page.vue` 覆盖率未提升（需先拆分组件）；⑤ `styles/_onboarding.scss` 字号与其余 admin 路由面留在后续滚动批次。

---

### 第七十九阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-79.md](./archive/roadmap-phases-79.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第七十九阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **79** | 2026-11-18 | 1 修复 + 5 治理 | 管理端交互等待口径统一（`settleUi` / `clickWhenReady` / `expectEventually`，6 用例 20 次 0 失败）+ coverage 3 次全绿；构建产物几何探针常驻（64 / 48 / 32px，weekly `required: false`）；`reviewBy` 接入 daily / alerts 输出；覆盖率第二十批（`check-script-governance` 74.90% → 95.69%）；`@vite-pwa/nuxt` 2.0.1 追溯评估（保留）与 #1068 锁文件校验；parity 允许清单清零脚本 |

### 第七十九阶段归档结论（已归档）

**审计结论**: 第七十九阶段 6 条条目全部完成并归档（2026-11-18 立项并收口）。条目 1 收敛三类确定性缺陷并新增共享等待辅助，6 个已知用例所在文件连跑 20 次 0 失败、coverage 3 次全绿、phase-close 本机一次 Pass；条目 2 新增构建产物几何探针并接入 weekly，真实产物 64 / 48 / 32px 3/3 通过；条目 3 把 `reviewBy` 复核日期接入 daily JSON / Markdown 与 alerts 输出行，四类分桶且退出码不变；条目 5 补 `check-script-governance` 输出面与 `main` 用例（模块 statements 74.90% → 95.69%、branches 85.93%）；条目 6 确认 #1068 已合并且 `pnpm i --frozen-lockfile` 通过，`@vite-pwa/nuxt` 2.0.1 追溯评估结论为保留并给出回滚步骤；条目 4 新增 parity 允许清单清零脚本与「重采 → prune → 复跑」流程。各条 Review Gate 均 Pass。

阶段收口 `pnpm regression:phase-close` 一次 **Pass**（blocker=0 / warning=0，7/7 步骤），同源 statements **33,622 / 39,105 = 85.97%**（阶段基线 85.99%；覆盖语句 +244、分母 +293，差异来自新增脚本源码面）；逐次记录见 `docs/reports/regression/current.md` 的 2026-11-18 窗口。

> 未覆盖边界与后续观察项：① `user-settings` parity 两条允许清单仍需下一轮 CI `visual-reference-refresh.yml` 重采后执行 `pnpm prune:parity-allowlist` 清零；② `@vite-pwa/nuxt` 下次依赖窗口升 `^2.0.2`（上游 #241），`workbox` → `generateSW` 单独立项；③ 原始 flake 的全量并发触发条件未在文件级复现，后续按「目标存在性 → await 链 → 渲染 flush」三段排查；④ Windows 本地 E2E / 视觉层由 CI 覆盖。

### 第八十阶段概览（已审计归档）

> 本阶段完整规划正文已迁入 [archive/roadmap-phases-80.md](./archive/roadmap-phases-80.md)；各条目的执行明细与验收结论见 [待办事项归档](./todo-archive.md) 的第八十阶段归档块。

| 阶段 | 时间 | 组合 | 核心交付 |
|:---|:---|:---|:---|
| **80** | 2026-11-19 | 1 功能 + 5 体验 / 债务 | CLI 断点续传（状态文件 + `--resume` / `--state-file` / `--clean-state`，24 例新单测）；首页缓存与语言检测解耦（`/` 去 `Set-Cookie` 并返回 `s-maxage`，五语重定向 + 显式偏好 E2E 7 例 + `probe:i18n-cache`）；字号归一第三批（15 文件 37 处，待替换 135 → 98，逐元素 0 差异）；覆盖率第二十一批（`check-line-count` 55/56、`probe-build-geometry` 193/208，全仓 **86.35%**，+0.38pp）；`@vite-pwa/nuxt` 2.0.2 + `generateSW` 迁移（产物逐字节一致）；parity 参考态 CI 重采与允许清单清零 |

### 第八十阶段归档结论（已归档）

**审计结论**: 第八十阶段 6 条条目全部完成并归档（2026-11-19 立项并收口）。条目 1 为 `momei import` 增加迁移状态文件与 `--resume` / `--state-file` / `--clean-state`，损坏状态降级、写盘失败不阻断、`--dry-run` 不写状态，新增 24 例单测（`packages/cli` 176 例全绿）；条目 2 关闭 `detectBrowserLanguage.useCookie`，`/` 去 `Set-Cookie` 并进入 `swr 3600`，偏好改由显式切换写入 + 客户端根路径应用，新增 7 例 E2E 与 `probe:i18n-cache`，并定位「插件 setup 期调用 `useI18n()` 导致错误页」的根因；条目 3 完成 15 文件 37 处等值字号替换（settings 全部 20 处 + onboarding 5 处 + 两个 admin 相邻文件 12 处），口径内待替换 135 → 98、token 化 139 → 176，逐元素 `getComputedStyle` 对账 2,278 元素 0 差异并以 tour 截图取证；条目 4 把两个脚本模块从 17.9% / 49.5% 提升到 98.2% / 92.8%，同源 statements 85.97% → **86.35%**（+0.38pp）；条目 5 升 `@vite-pwa/nuxt` 2.0.2 并迁移 `workbox` → `generateSW`，`sw.js` / workbox 运行时 / manifest 除 build id 外逐字节一致，无 deprecated 警告；条目 6 以 CI 同一次运行重采 82 张参考态并清零 `user-settings` 4 条允许清单，关闭 `admin-posts-list` 的预算内吸收行。各条 Review Gate 均 Pass。

阶段收口 `pnpm regression:phase-close`（本机 `E2E_PORT=3011` / `E2E_INSTALLATION_PORT=3012`）：**Pass**（blocker=0 / warning=0，7/7 步）。同源 statements **33,935 / 39,306 = 86.33%**（阶段基线 85.97%），branches 76.36%、functions 83.75%、lines 86.48%；单测 **636 文件 / 5,978 例通过 + 1 跳过**，E2E 247 passed / 2 flaky（均在 CI 与孤立复跑通过），`release:check:full` 11 项通过（`coreEntryJs` 287.20KB / 335KB、`keyCss` 60.01KB / 62KB），docs 五项与 `duplicate-code:check:strict` 通过。本机前两次运行分别被 webkit 导航层 flake 与 `pages/admin/posts` 的「点击后立即断言」flake 阻断，后者已按第七十九阶段口径补 `settleUi` 并连跑 3 次通过；逐次记录见 `docs/reports/regression/current.md` 的 2026-11-19 窗口。

> 未覆盖边界与后续观察项：① 首页边缘 `cf-cache-status` 仍需运维侧核对，仓库只保证响应头可缓存；② 偏好应用为客户端跳转，首帧存在极短默认语言闪烁，若要首帧即命中需边缘 Cache Key 配合；③ `snippet-aggregate-dialog` 聚合弹窗状态无独立 parity 参考态；④ demo 模式首页存在 1 条 hydration mismatch 提示（改动前基线即存在）；⑤ 本机 `user-settings-dark` parity 有 1 条头像兜底数据态差异，CI 已通过并已在偏差处置表登记。

---

## 3. 相关文档

-   [AI 代理配置](../../AGENTS.md)
-   [长期规划与积压项](./backlog.md)
-   [待办事项](./todo.md)
-   [开发规范](../standards/development.md)
-   [UI 设计](../design/ui.md)
-   [API 设计](../design/api.md)
-   [测试规范](../standards/testing.md)
