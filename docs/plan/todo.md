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

**第九十八阶段：治理续航（规则债、组件库对齐与 UI / 文档收口）（进行中）**

- 立项：2026-12-15；组合己（候选 B + C + D + F）；候选评估与组合建议见 [第九十八阶段候选草案](../design/governance/2026-12-15-phase98-candidates.md) §二 / §三。
- 容量基线：4 大条目 / 8 小条目 / 计划 11-16 commits（条目提交，不含立项与归档；含立项与归档为 13-18）；执行顺序 98.3 → 98.1 → 98.4 → 98.2（受控档，先判定后替换）。
- 受控档纳入理由：用户在 2026-12-15 候选页选定组合己（先选丙 B + C，并备注 `BCDF` 追加 D / F），确认纳入 B（1.5 边界档）与 C（1.4 档，替换前仍需逐档设计确认）。
- 提交拆分（单 commit ≤10 文件 / ≤800 新增行）：C1 规划（候选草案状态 / todo / roadmap / backlog / backlog-long-term / archive-index / 4 语 roadmap 镜像）；C2-C4 98.3 消费对齐；C5-C8 98.1 规则债；C9-C11 98.4 文档压缩与门禁；C12-C16 98.2 判定与替换；C17 归档 + 4 语镜像。
- 不做范围：候选 A（覆盖率 81.6%，顺延长期主线 #1）、E（性能基线校准，受控档未确认）、G（文档前门 P2，短期候选 #5 保留）；千级 ESLint 规则；`.vue` / `packages/*` typed 断言面；设计令牌数值改动；博客运行时 / 部署配置 / 数据库改动。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 98.1 规则债第十五批 | 2/2 | 已闭环 | 待提交 | R1 Pass | 4 → 4 |
| 98.2 UI 非字阶 85 条判定与暗色 tint | 2/2 | 已闭环 | 待提交 | R1 Pass | 5 → 3 |
| 98.3 caomei-ui 1.7.0 消费对齐 | 2/2 | 已闭环 | 待提交 | R1 Pass | 3 → 5 |
| 98.4 文档规范压缩与 line-count candidate 并入 | 2/2 | 已闭环 | 待提交 | R1 Pass | 3 → 2 |

- [x] **98.1 规则债第十五批（规则升档与面外余量收口）**
    - **目标**: `no-unsafe-call` 复算处置，已开规则面外余量收口与升档，`no-unnecessary-condition` 配置层固化评估；主配置不一次性全仓阻断。
    - **优先级**: P1。
    - **范围**: `@typescript-eslint/no-unsafe-call`（2026-12-04 inventory 0 命中 / configured `[0]`）；`unbound-method` / `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 的测试 / 脚本 / `.vue` 面余量；`no-unnecessary-condition` 脚本提级固化评估；issue #262 回写。
    - **验收标准**: 所选规则在处置面 0 命中 / 0 新增显式豁免；`governance:inventory:eslint-rules` 与 `governance:check:*` 复算；负向夹具 1 → EXIT 1、移除后 EXIT 0；`pnpm lint` / `pnpm typecheck` / 定向测试通过；回写 issue #262。证据落点：inventory artifact + 负向验证日志 + 提交记录。
    - **不做什么**: 不碰千级项（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零使用 `any` / `ts-ignore` / `eslint-disable` 逃逸。
    - **依赖**: 无。
    - **交付物**: 规则复算记录、目标切片修复与断言脚本 / 配置联动、issue #262 回写。
    - **风险**: 切片选择依赖复算，边界不清时易误删业务上真可能为 null 的分支；受控档（Score 1.5 边界，经用户 2026-12-15 确认纳入）。**kill-switch**: 所选切片 warning > 60 或需改动业务判定语义 → 退回 backlog，改换更小切片。
    - [x] 98.1.1 `no-unsafe-call` 复算与处置（目标：复算命中并按文件分片清零，仍为 0 则补断言 / 升档评估；验收：规则在处置面 0 命中 / 0 豁免、负向夹具 1 → EXIT 1；交付物：复算记录 + 必要修复 + 测试；依赖：无）
    - [x] 98.1.2 已开四条规则面外余量与 `no-unnecessary-condition` 配置层固化评估（目标：测试 / 脚本 / `.vue` 余量收口、达标升 `[2]` 并接入 weekly 断言、评估配置层固化；验收：复算 0 命中、断言与负向验证通过、口径写入治理记录；交付物：脚本 / 配置 / 测试；依赖：98.1.1）
- [x] **98.2 UI 非字阶 85 条判定与暗色 tint（受控档）**
    - **目标**: 63 档待设计确认非字阶逐档给出「归入既有字阶 / 登记例外」结论并经用户确认；按确认清单收敛 off-scale；核验暗色 tint（`primary-50/100`、`surface-0`）。
    - **优先级**: P1。
    - **范围**: `docs/design/governance/` 判定文档（63 档逐档）；用户确认后的 `font-size` token 替换；暗色 tint UI 自检 S2 专项；off-scale 85 条（2026-12-15 复算）随批准清单下降。
    - **验收标准**: 63 档逐档结论落治理文档并经用户确认；仅替换已确认档位；改动页 `test:visual` 定向与 parity 通过或差异逐条归因；浏览器证据写 `artifacts/review-gate/`；`pnpm lint:css` 通过；off-scale 计数按批准清单复算下降。证据落点：判定文档 + 视觉 / parity 日志 + 计数复算。
    - **不做什么**: 不按现值批量替换；不改设计令牌数值；不为过视觉门禁放宽预算；未确认前不进入替换。
    - **依赖**: 用户 / 设计确认档位取舍（98.2.1 完成后）。
    - **交付物**: 63 档逐档判定文档、确认清单、按批准的替换改动与视觉验证记录、暗色 tint 核验结论。
    - **风险**: 档位涉及设计判断，`.section__title` 改动会改变首屏版式；本机字体栅格化漂移，parity 以 CI 为裁决；受控档（Score 1.4，经用户 2026-12-15 确认纳入）。**kill-switch**: 任一改动页 parity 差异无法逐条归因，或非字阶数量未下降 → 停止替换并回退该批。
    - [x] 98.2.1 63 档非字阶逐档判定与暗色 tint 核验（目标：产出逐档结论与暗色 tint 核验结果并取得用户确认；验收：63 档无遗漏、确认范围落盘、S2 结论有证据；交付物：治理文档 + 确认清单；依赖：无）
    - [x] 98.2.2 按确认清单实施替换与视觉验证（目标：仅替换已确认档位并收敛 off-scale；验收：改动页视觉 / parity 通过或逐条归因、`lint:css` 通过、off-scale 复算下降；交付物：样式改动 + 视觉证据；依赖：98.2.1 用户确认）
- [x] **98.3 caomei-ui 1.7.0 消费对齐（四项）**
    - **目标**: 消费 1.7.0 已发布的 Avatar / DataTable 能力四项，清空 backlog 待跟踪项。
    - **优先级**: P1。
    - **范围**: `AppAvatar` `xlarge` 档位与图片 attrs（`loading` / `decoding` / `crossorigin` / `referrerpolicy`）；`/admin/users` 等传 `manualSorting` 并同步 `use-admin-list.ts`；DataTable 列 `minWidth` 与 `selectionColumnWidth="52px"`；表级 `#header` / `#footer` 评估与采用（保留工具条外层全宽包装）。
    - **验收标准**: 定向组件 / composable 测试；受影响管理页 `test:visual` 或浏览器探针通过；`pnpm lint` / `pnpm typecheck` 通过；backlog「1.7.0 消费对齐」区块按实际结果清空或保留边界说明。证据落点：定向测试日志、视觉探针、backlog 更新。
    - **不做什么**: 不升级或切换组件库版本；不改无关页面表格与头像；不为使用新 API 重构现有组件结构。
    - **依赖**: 无（`caomei-ui@^1.7.0` 已在依赖）。
    - **交付物**: `AppAvatar` / `DataTable` / `use-admin-list` / 消费页改动与测试。
    - **风险**: 低；主要是表格列宽 / 表级插槽视觉回归与 `use-admin-list` 行为回归，用现有视觉门禁与定向用例兜底。回滚边界：单批异常可 revert 对应提交，不改依赖版本。
    - [x] 98.3.1 `AppAvatar` `xlarge` 与图片 attrs 透传（目标：`xlarge` 走 1.7.0 原生档位、图片 attrs 落到内部 `<img>`；验收：组件测试断言尺寸与 attrs、`pnpm lint` / `typecheck` 通过；交付物：`components/app-avatar.vue` + 测试；依赖：无）
    - [x] 98.3.2 DataTable 1.7.0 props / 表级插槽消费（目标：`manualSorting` / `minWidth` / `selectionColumnWidth` / `#header` / `#footer` 按需采用并同步 `use-admin-list`；验收：`/admin/users` 等服务端排序行为正确、`/admin/posts` 选择列对齐、受影响页视觉探针通过；交付物：表格消费页 + composable + 测试；依赖：无）
- [x] **98.4 文档规范体量压缩与 line-count candidate 并入门禁**
    - **目标**: 压缩 `testing.md` / `development.md` 至 candidate 阈值内，并将 candidate 阈值并入默认 `docs:check:line-count` 门禁。
    - **优先级**: P2。
    - **范围**: `docs/standards/testing.md`（413 → ≤380）、`docs/standards/development.md`（615 → ≤580）；与 review-checklist 对表逐节映射；`scripts/docs/check-line-count.mjs` 基线及 `docs:build` / 发版前 / weekly 联动。
    - **验收标准**: `docs:check:line-count:candidate` 0 warning；合并后 `docs:check:line-count` 与 `docs:build` 全绿；`lint-md` / `docs:check:links` / `markers` / `source-of-truth` 通过；压缩前后条款映射写入治理记录。证据落点：压缩映射记录 + 机检日志。
    - **不做什么**: 不通过删条款或放宽阈值达标；不改其他规范文件；不触碰 `docs/plan/` 阶段归档。
    - **依赖**: 无。
    - **交付物**: 两份规范压缩改动、条款映射记录、line-count 脚本 / 门禁联动。
    - **风险**: 压缩易静默减量，须先与 review-checklist 对表并逐节映射；`docs:build` 扫描面变化需确认仅两处 warning 后并入。回滚边界：门禁联动异常时回退默认 profile 并保留 candidate profile 观察。
    - [x] 98.4.1 压缩 `testing.md` 与 `development.md`（目标：分别 ≤380 / ≤580 行；验收：candidate 0 warning、条款映射完整、docs 机检通过；交付物：规范改动 + 映射记录；依赖：无）
    - [x] 98.4.2 line-count candidate 阈值并入门禁（目标：candidate 阈值进入默认 profile 并随 `docs:build` / 发版前 / weekly 执行；验收：默认 `docs:check:line-count` 0 warning、`docs:build` 全绿、联动单测通过；交付物：脚本 / 测试 / 文档同步；依赖：98.4.1）

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
