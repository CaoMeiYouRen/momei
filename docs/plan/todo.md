# 墨梅博客 待办事项（Todo List）

本文档列出了当前阶段需要完成的具体任务。所有任务应围绕 [项目计划](./roadmap.md) 展开，并遵循 [项目规划规范](../standards/planning.md) 进行评估与执行。

**历史任务归档**: [待办事项归档](./todo-archive.md)

> **说明**: 长期规划与积压项已统一迁移至 [backlog.md](./backlog.md) 文档。
> 待办事项仅包含当前阶段的具体实施任务，新功能需求请直接在 [backlog.md](./backlog.md) 中添加。

## 状态说明

- [ ] 待办（Todo）
- [x] 已完成（Done）
- [-] 已取消（Cancelled）

> 进度表状态另按 [规划文档模型 v1](../standards/planning-docs.md) 的四值口径：`未开始` / `进行中` / `已闭环` / `已阻塞`。

---

## 当前进行中阶段

第九十五阶段于 2026-12-09 立项，主题为「规则债面外收口、治理索引断言化与覆盖率续推」；准入依据为用户在候选页选择「丙：A+B+C+D+E」，候选评估见 [第九十五阶段候选草案](./phase-95-candidates.md)。本阶段 5 大条目 / 11 小条目，按 95.1 → 95.2 → 95.3 → 95.4 → 95.5 顺序推进。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 95.1 规则债第十四批：断言面外面清零 | 2/2 | 已闭环 | `affa991b` | R3 Pass | 3-4 → 1 |
| 95.2 治理索引断言化与 5 份未登记文档清理 | 3/3 | 已闭环 | `fe587635` | R3 Pass | 3-4 → 1 |
| 95.3 覆盖率有效性续推：计划内剩余 3 模块 | 3/3 | 已阻塞 | `95852474` | 最终 Pass（目标未达） | 3-5 → 1 |
| 95.4 UI 非字阶字号收口（受控档 1.4） | 2/2 | 已闭环 | `b8c763ff` | 最终 Pass（CI 视觉门禁） | 4-5 → 1 |
| 95.5 国际化重复组第三轮 | 1/1 | 已闭环 | `256c9a60` | 最终 Pass | 2-3 → 1 |

- [x] **95.1 规则债第十四批：断言面外面清零（P1）**
    - [x] **95.1.1 `explicit-module-boundary-types` 面外 3 命中清零与断言扩面（P1）**
        - 目标: 清零 `i18n/config` 2 / `plugins` 1 命中，并把断言目标目录扩到覆盖这两处。
        - 验收: 单规则复算 0 命中 / 0 显式豁免；负向夹具 1 → EXIT 1、移除后 EXIT 0；`lint` / `typecheck` / 定向测试通过。
        - 进展（2026-12-09）: 开工复算确认 **3 命中**（`i18n/config/locale-runtime-loader.ts` 2、`plugins/auth-session.server.ts` 1 共 2 文件，与 94.3 登记一致）；补 `Promise<void>` 与 `: void` 后清零，断言目标目录扩到 **13** 目录并复跑 0 命中 / 0 豁免；单测目标清单同步更新，3 个定向测试文件 29 例通过。
        - 交付物: 类型修复、断言配置与单测、复算记录。
        - 依赖: 开工重跑单规则复算。
    - [x] **95.1.2 `no-unsafe-*` 面外余量处置与 #262 回写（P1）**
        - 目标: 复算 `no-unsafe-member-access`（4 / 2）与 `no-unsafe-assignment`（8 / 3，含 1 个测试文件），能安全清零的并入本批，其余登记未覆盖边界并写明理由。
        - 验收: 处置面内 0 命中；未清零项按目录登记；#262 回写；无 `any` / `ts-ignore` / `eslint-disable`。
        - 进展（2026-12-09）: 复算 `lib` + `types` 为 assignment 8 / member-access 4（含测试文件 3 处 assignment）；`lib/auth-client.ts` 的窗口运行时配置改为显式类型切片、`lib/auth.ts` 回调参数补显式形状并把 `as string` 换成 `?? ''`，合计清零 **6** 处（3 assignment / 3 member-access）；残留生产面 **3** 处（assignment 2 / member 1）；`lib` + `types` 合计 assignment 5 / member 1（其中测试 3 处不入口径）源于 better-auth `$store` atom 的 payload 泛型为 `any`，按「不对未文档化结构做断言」口径登记为未覆盖边界（见 [typed 规则清零进度](../design/governance/2026-12-01-typed-rule-zeroing.md)）。
        - 交付物: 修复或登记记录、#262 回写。
        - 依赖: 95.1.1。
- [x] **95.2 治理索引断言化与 5 份未登记文档清理（P1）**
    - [x] **95.2.1 5 份未登记治理文档补录索引（P1）**
        - 目标: 为 `2026-12-01-bundle-budget-evaluation` / `2026-12-01-cwv-home-gate` / `2026-12-01-typed-rule-zeroing` / `2026-12-02-caomei-advanced-components-evaluation` / `2026-12-02-duplicate-code-evaluation` 补索引条目与一句话定位。
        - 验收: `governance:check:index` 未登记 0；`docs:check:links` / `markers` 通过。
        - 进展（2026-12-09）: 5 份文档（包体收紧、CWV 门禁、typed 规则清零、caomei-ui 高级组件、重复代码评估）分别补入「性能、缓存与流量」「质量与覆盖率治理」「系统治理与运行时边界」「组件库迁移与视觉一致性」四节；`governance:check:index` 复跑 100 文档 / 85 已索引 / 15 allowlist / **未登记 0**。
        - 交付物: 索引补录。
        - 依赖: 无。
    - [x] **95.2.2 strict 入口与 weekly / PR 面接入（P1）**
        - 目标: 新增 `governance:check:index:strict`（`--mode=error`），把 weekly 现有 warning 步骤提为必过步并接入 PR docs 面。
        - 验收: 门禁接入留痕；report 入口语义不变；`scripts/README.md` 与 `planning.md` 调度表同步。
        - 进展（2026-12-09）: 新增 `governance:check:index:strict`（`--mode=error`）；weekly 的索引步骤改为 strict 且 `required: true`（报告型入口 `governance:check:index` 保留只读，不再随 weekly 自动执行）；`.github/workflows/test.yml` docs job 增加严格步骤；`planning.md` §4.2 调度表与补充约束 5、`scripts/README.md` 层级说明同步。
        - 交付物: 脚本入口、workflow 与文档同步。
        - 依赖: 95.2.1。
    - [x] **95.2.3 负向验证与单测（P1）**
        - 目标: 补未登记夹具 → EXIT 1 → 移除 → 0 的负向验证与失败路径单测。
        - 验收: 负向验证留痕；单测通过；`lint` / `typecheck` 通过。
        - 进展（2026-12-09）: 端到端负向探针 `2026-12-09-negative-probe.md` → strict EXIT 1（日志 `artifacts/review-gate/2026-12-09-phase95-item2/index-strict-negative.log`），删除后 EXIT 0；`check-governance-index.test.ts` 的 `--mode=error` 判红用例与 `run-periodic-regression.test.ts` 的 required 面断言同步更新，定向 2 文件 / 26 例通过。
        - 交付物: 单测与验证日志。
        - 依赖: 95.2.2。
- [ ] **95.3 覆盖率有效性续推：计划内剩余 3 模块（P2）**
    - [x] **95.3.1 基线复算与 3 模块断言计划（P2）**
        - 目标: 干净全量 coverage 复算 branches 基线，按模块写失败 / 边界优先的断言计划。
        - 验收: 基线与计划落盘；无低价值铺量。
        - 进展（2026-12-09）: 干净全量复算 statements **90.85%** / branches **81.04%**（22,840 / 28,182）/ functions **88.41%**（708 文件 / 6,784 例 EXIT 0）；分母较 94.4 增大来自并行开发提交；目标 branches ≥81.4% 严格需 **+101** 分支（规划 +105），functions 口径不采用。计划见 `docs/design/governance/2026-12-09-phase95-coverage-gap.md`。
        - 交付物: 基线记录与计划文档。
        - 依赖: 95.1 / 95.2 收口。
    - [x] **95.3.2 TTS / ASR 直连两模块补测（P2）**
        - 目标: 补 `use-tts-volcengine-direct`（59 分支）与 `use-asr-direct`（45 分支）的鉴权失败、流式分片、超时中止、权限拒绝、空音频、回落服务端分支。
        - 验收: 两模块未覆盖分支显著下降；定向测试通过；不补恒真断言。
        - 进展（2026-12-09）: 新增 `use-tts-volcengine-direct.branches.test.ts`（14 例）+ `use-asr-direct.branches.test.ts`（21 例）；TTS 128/187 → **163/187**（+35）、ASR 150/195 → **175/195**（+25），覆盖用量解析、重复握手、不可解析帧、关闭竞态、并发重连、凭据回退与发送失败等失败/边界路径。
        - 交付物: 测试提交。
        - 依赖: 95.3.1。
    - [x] **95.3.3 `ai/tts` 补测与同源收口复算（P2）**
        - 目标: 补 `server/services/ai/tts.ts`（39 分支）状态机非法迁移、超时、provider 失败回滚、配额扣减失败、并发重复提交；收口跑干净全量。
        - 验收: branches ≥81.4%、statements ≥90.83%；EXIT 0；无新增 `.skip` / `c8 ignore`。
        - 进展（2026-12-09）: `ai/tts` 追加 5 例（非法检查点、补偿耗尽时间字段、非 Error 失败结算、post_process 计费）与 `tts.branches.test.ts` 15 例（成本/载荷边界，`ai/tts` 已测分支维持 207/246）；干净全量 **709 文件 / 6,822 例 EXIT 0**，statements **90.96%**、branches **81.26%**（22,903 / 28,184，+63；三模块 +62）、functions 88.43%。目标 81.4% 需 22,942（再 +39），本批计划内可测边界不足且含不可达防御分支，标记条目阻塞：目标 81.4% 差 39，剩余高价值业务分支约 40+ 条需下一批按模块状态机补测，现基线 81.26% 与剩余量退回 backlog #1（记录见 `docs/design/governance/2026-12-09-phase95-coverage-gap.md` §5）。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 95.3.2。
- [x] **95.4 UI 非字阶字号收口（受控档 1.4，P2）**
    - [x] **95.4.1 90 条非字阶字号逐档判定（P2）**
        - 目标: 按评估口径逐档判定，可归入字阶的精确替换，例外（16px 防缩放、邮件画布）补注释保留。
        - 验收: 非字阶数量下降且等值待替换保持 0；`lint:css` 通过；改动页 parity 通过或差异归因。
        - 进展（2026-12-09）: 90 条逐档判定，16px / clamp / em / 运行时变量共 22 条例外登记（3 处 16px 已补注释）；判定 5 处 ≤0.4px 可替换（0.9375rem×2 / 0.935rem×2 / 0.825rem），但 parity 82/82 失败、差异 0.293%–2.09% 无法逐区归因，首轮因本地 parity 全红临时回退；CI run `48363190432` 的 Visual Parity / Visual Regression / Mobile 全绿后按裁决重新落地 5 处替换（非字阶 **90 → 85**，token 376/463=81.21%），最终 CI run `48365358108`（重跑后）Visual Parity / Visual Regression / Mobile 全绿。记录见 `docs/design/governance/2026-12-09-phase95-type-scale-adjudication.md`。
        - 交付物: 判定记录与例外注释（无实质替换落地）。
        - 依赖: `artifacts/governance/font-sizes-inventory-latest.json`。
    - [x] **95.4.2 暗色 tint 与 `.section__title` 复核（P2）**
        - 目标: 复核暗色 tint 与 `styles/main.scss` 的 `.section__title` `1.75rem` 是否纳入字阶。
        - 验收: 判定结论落盘；需要浏览器取证的页交 `ui-validator`，截图与 `getComputedStyle` 取值写入 `artifacts/review-gate/`。
        - 进展（2026-12-09）: `.section__title` 1.75rem 判定为展示档、待设计确认；暗色 tint 属 S2 专项，保留 backlog #11；本机 parity 82 路由全失败、无通过项，无法逐区归因，95.4 整条按 kill-switch 标记阻塞，待参考态重采与设计确认后再开批。
        - 交付物: 判定记录与证据。
        - 依赖: 95.4.1。
- [x] **95.5 国际化重复组第三轮（P3）**
    - [x] **95.5.1 收敛 ≥8 组并同步 allowlist（P3）**
        - 目标: 从 48 组中挑选可安全上收的字段，收敛 ≥8 组并删除对应 allowlist 条目。
        - 验收: `i18n:audit:duplicates:gate` / `i18n:check-sync` / `i18n:audit:missing` 通过；无失效 allowlist。
        - 进展（2026-12-09）: 48 组 → **40 组 / 90 keys / 17 组跨模块**（8 组合并为同一 key：users 状态/角色 4、dashboard 标题、link-governance 重定向列、AI 评审「原文」1、分类/标签「同步多语言」1），allowlist 移除 8 条；`role_user` 因 `/admin/settings` 不加载 admin-users 模块保留并登记理由。
        - 复验记录: `i18n:audit:duplicates:gate` 通过（40 组 / allowlist coverage complete）、`i18n:audit:missing` none、`i18n:check-sync` 五语一致；定向 9 套件 89 例通过；`lint:css` 0。
        - 交付物: 文案与 allowlist 改动、复验记录。
        - 依赖: 92.4 / 91.4 收敛口径。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
