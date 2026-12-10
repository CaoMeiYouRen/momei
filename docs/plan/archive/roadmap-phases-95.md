# 第九十五阶段正文（已审计归档）

> 返回：[项目计划](../roadmap.md) · [待办事项归档](../todo-archive.md)

> 本文件由 `docs/plan/roadmap.md` 的阶段正文迁入，保留立项时的完整规划、验收与风险，避免主窗口继续增长。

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
