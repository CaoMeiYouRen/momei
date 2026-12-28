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

**第九十九阶段：质量与性能续航（进行中）**

- 立项：2026-12-26；组合甲（候选 H + A + B + G）；候选评估与 2026-12-26 复核见 [第九十九阶段候选草案](../design/governance/2026-12-16-phase99-candidates.md) §六。
- 容量基线：4 大条目 / 7 小条目 / 计划 8-12 commits（条目提交，不含立项与归档）；执行顺序 99.1（H，前置）→ 99.2（A）→ 99.3（B）→ 99.4（G，最后）。
- 不纳入：候选 C / D / E / F 与观察项；3 条 Dependabot draft major PR（#1229 / #1221 / #1213）不纳入。
- 不做范围：千级 ESLint 规则全量；`.vue` / `packages/*` typed 断言面；设计令牌 / 暗色 tint 体系；性能 CWV 重采与预算调整；文档前门 P2；不改安全 allowlist / 告警处置 / AGENTS。
- 提交拆分（单 commit ≤10 文件 / ≤800 新增行）：C1a 规划立项（候选草案状态 / todo / roadmap / backlog / backlog-long-term / archive-index / 4 语 roadmap 镜像，共 10 文件）；C1b 治理索引（`docs/design/governance/index.md`，独立单文件提交）；C2-C3 99.1 H；C4-C6 99.2 A；C7-C8 99.3 B；C9-C10 99.4 G；C11 归档 + 4 语镜像。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 99.1 caomei-ui 1.9.0 前置升级 | 2/2 | 已闭环 | 本提交 | Pass | 2-3 → 1 |
| 99.2 覆盖率收口至 ≥81.6% | 2/2 | 已闭环 | 本提交 | Pass | 3-4 → 2 |
| 99.3 规则债第十六批 `unbound-method` tests 切片 | 2/2 | 已闭环 | 本提交 | Pass | 2-3 → 3 |
| 99.4 视觉参考态刷新与 allowlist 清零 | 1/1 | 已闭环 | 本提交 | Pass | 1-2 → 2 |

- [x] **99.1 caomei-ui 1.9.0 前置升级**
    - **目标**: 将 `caomei-ui` 从 `^1.8.0` 升至 `^1.9.0`，收敛 1.8.0 的多选宽度 token 绕过，并完成视觉回归与升级记录。
    - **优先级**: P1。
    - **范围**: `package.json` / `pnpm-lock.yaml` 升至 `1.9.0`；`pages/admin/migrations/link-governance.scss` 收敛 `--caomei-multi-select-max-width: 100%` 绕过；复核 1.9.0 的 `MultiSelect` 宽度根声明移除、Dialog 头部 DOM 包裹层、`registerLocale()` 运行期响应、Select/AutoComplete `required`（默认关闭不接线）、`--caomei-z-global` / DataTable `tableStyle` / Rating（未用不接入）；视觉回归与升级记录。
    - **验收标准**: `package.json` / lock 为 `1.9.0`；`lint` / `typecheck` / `test` / `build` 通过；`test:visual` / `test:visual:parity` / `test:visual:mobile` / `test:perf:budget:strict` 通过或差异逐张归因；link-governance MultiSelect 宽度保持满宽（浏览器/parity 证据）；升级记录落 `docs/design/governance/` 并登记治理索引。证据落点：质量门日志、视觉/parity/mobile 结果、升级记录。
    - **不做什么**: 不引入 Dialog `maximizable` / Select `required` 的新交互功能；不改主题 / token 设计；不放宽视觉预算与门禁；不升级其他无关依赖。
    - **依赖**: npm `caomei-ui@1.9.0` 已发布（无破坏性 API、无新增运行时依赖）；先于 99.4 执行。
    - **交付物**: 依赖与锁文件升级、link-governance 样式收敛、视觉验证结果与 1.9.0 升级记录。
    - **风险**: 低-中：Dialog 头部 DOM 包裹层 / 样式钩子可能影响相似选择器，视觉基线可能需按预期归因；无法归因回归则停在 1.8.0 并向 caomei-ui 反馈，不阻塞其余条目。**kill-switch**: 出现无法归因的视觉/行为回归或上游包问题 → 回退 1.8.0 并登记 blocker。
    - [x] 99.1.1 依赖升级与 1.8.0 绕过收敛（目标：`caomei-ui@^1.9.0` 安装、link-governance 多选宽度收敛、定向测试；验收：版本为 1.9.0、`lint`/`typecheck` 通过、MultiSelect 满宽探针通过；交付物：`package.json`/lock/SCSS；依赖：无）
    - [x] 99.1.2 视觉验证、基线归因与升级记录（目标：`build` + `test:visual` / `parity` / `mobile` / `test:perf:budget:strict` 通过或逐张归因；验收：视觉门禁结果与归因证据、升级记录登记索引；交付物：升级记录 + 证据；依赖：99.1.1）
    - **完成摘要（2026-12-26）**: `caomei-ui` 升至 `1.9.0`（lock 同 peer 组合）；删除 `link-governance.scss` 冗余 `--caomei-multi-select-max-width: 100%`（`marketing-campaign-form.vue` 的直接钩子因 MultiSelect 根不带 `.caomei-select__field` 而保留）；同步 `plugins/caomei-locale.ts` 的 1.9.0 `registerLocale` 运行期响应注释；升级记录 [2026-12-26-caomei-ui-1.9.0-upgrade.md](../design/governance/2026-12-26-caomei-ui-1.9.0-upgrade.md)。质量门：`frozen-lockfile` / `lint` / `typecheck` / `test`（716 文件、6,916 用例）/ `build` / `perf:budget:strict` Pass；视觉：`test:visual` 55 passed / 2 skipped、`alignment` 8/2、`mobile` 28 passed，未重采基线；parity 82 passed / 1 failed（`user-settings-dark`，既有本机 Gravatar 不可达环境原因）；Review Gate Pass（`artifacts/review-gate/2026-12-26-caomei-ui-1.9.0-upgrade-review.md`）。后续 patch 1.9.1 升级见 [2026-12-26-caomei-ui-1.9.1-upgrade.md](../design/governance/2026-12-26-caomei-ui-1.9.1-upgrade.md)（依赖 / lock / 质量门记录）。未 push / 未发布。
- [x] **99.2 覆盖率收口至 ≥81.6%**
    - **目标**: 在最新 HEAD 同源复算覆盖率分母与分桶后，通过补测将 branches 提升至 ≥81.6%，statements 不低于 91.0%。
    - **优先级**: P1。
    - **范围**: 开工重跑 `pnpm test:coverage` 复算（当前基线 2026-12-26 weekly：statements 91.04% / branches 81.41%（22,869 / 28,089）/ functions 88.78% / lines 91.18%）；优先 `post-distribution.ts`（45 分支）与 `use-post-editor-voice.ts`（64 分支），按复算缺口调整切片；替代项 `use-post-translation-ai.runtime.ts` / `server/database/index.ts`。
    - **验收标准**: 干净全量 `pnpm test:coverage` EXIT 0；同源复算 branches ≥81.6%、statements ≥91.0%；新增用例覆盖真实失败 / 边界路径，不补恒真断言、不新增 `.skip` / `c8 ignore`、不放宽阈值；证据落 `artifacts/review-gate/` 与回归记录。
    - **不做什么**: 不补 `.vue` 模板分支；不补 95.3 / 97.1 已登记结构性或迟到守卫分支；不扫 `scripts/**`；不为凑数铺量；不放宽覆盖率阈值。
    - **依赖**: 无（开工复算最新 HEAD）。
    - **交付物**: 同源覆盖率复算记录、补测用例与覆盖率结果。
    - **风险**: `use-post-editor-voice` 依赖媒体 / AudioContext mock，成本过高时改用替代切片。**kill-switch**: 切片需改动业务行为或测试基座无法稳定在预算内 → 记录并改换切片，目标不降。
    - [x] 99.2.1 覆盖率同源复算与切片锁定（目标：复算分母/分子/分桶并锁定 +50~60 分支目标；验收：复算记录落 `artifacts/review-gate/` 与治理记录，切片清单明确；交付物：复算记录 + 切片清单；依赖：无）
    - [x] 99.2.2 补测并达 ≥81.6%（目标：按锁定切片补失败/边界用例；验收：干净全量 coverage EXIT 0、branches ≥81.6%、statements ≥91.0%、无新豁免；交付物：测试用例 + 证据；依赖：99.2.1）
    - **完成摘要（2026-12-26）**: 复算与切片锁定见 [2026-12-26-phase99-coverage-gap.md](../design/governance/2026-12-26-phase99-coverage-gap.md)；补测 `server/services/post-distribution.failures.test.ts` / `composables/use-post-editor-voice.test.ts`（新增 41 例）；干净全量 `test:coverage` EXIT 0：716 文件（+1 跳过）/ 6,958 例（+1 跳过），branches **81.69%**（22,947 / 28,089）、statements **91.17%**、functions 88.83%、lines 91.31%；切片分支 `post-distribution.ts` 262 → 296/307、`use-post-editor-voice.ts` 131 → 175/195；Review Gate Pass（`artifacts/review-gate/2026-12-26-phase99-9922-review.md`）。未 push / 未发布。
- [x] **99.3 规则债第十六批 `unbound-method` tests 切片**
    - **目标**: 清零 `tests/**` 面 `@typescript-eslint/unbound-method` 50 命中 / 16 文件，评估断言面扩面并回写主线 #10。
    - **优先级**: P1。
    - **范围**: `tests/**` 50 命中 / 16 文件（含 `tests/client/components/post-toc-drawer.test.ts` 3 处）；复算 `tests/` 与同位 `.test.ts` 分开计数；评估 `governance:check:strict-rule-faces` 扩到 `tests/` 仅当 0 命中 / 0 豁免；同位 `.test.ts` 320 命中 / 59 继续登记。
    - **验收标准**: `tests/**` 面 0 命中 / 0 新豁免；定向单测通过；`pnpm lint` / `pnpm typecheck` 通过；断言脚本负向夹具 1 → EXIT 1、还原 0；主线 #10 计数口径同步。证据落点：`artifacts/review-gate/`、断言脚本输出与主线 #10。
    - **不做什么**: 不碰千级项（`explicit-function-return-type` / `prefer-nullish-coalescing` / `no-explicit-any` 全量）；不清同位 `.test.ts` 320 命中；不把 `.vue` / `packages/*` 纳入 typed 断言面；不为清零放宽断言或删除用例。
    - **依赖**: 开工复算 2026-12-21 基线（370 / 75，`tests/` 50 / 16）；`issue #262` 已关闭，以主线 #10 为准。
    - **交付物**: `tests/**` 处理改动、断言脚本/测试与主线 #10 回写。
    - **风险**: 50 命中低于 kill-switch 60（余量 10）；`expect(obj.method)` 改写需保留调用断言等价性。**kill-switch**: 命中增长 >60 或需改业务语义 → 退回主线 #10 重选切片。
    - [x] 99.3.1 `tests/**` 50 命中 / 16 文件清零（目标：清零 `tests/**` 面；验收：0 命中 / 0 新豁免、定向测试与 lint/typecheck 通过；交付物：测试文件改动；依赖：无）
    - [x] 99.3.2 `strict-rule-faces` 扩面评估与主线 #10 回写（目标：0 命中成立时评估断言扩面并同步基线；验收：断言脚本负向夹具 1 → EXIT 1、还原 0、主线 #10 已回写；交付物：脚本/测试 + 文档；依赖：99.3.1）
    - **完成摘要（2026-12-26）**: `tests/**` `unbound-method` 50 命中 / 16 文件清零至 0 命中 / 0 豁免（35 处基线 `vi.mocked` 改写 + 1 处邻接同类改写、15 处断言改 `mock.calls` / spy 变量；同位 `.test.ts` 320 / 59 维持登记）；`governance:check:strict-rule-faces` 新增 `tests/**` 面 `unbound-method` 断言（`TEST_RULE_IDS`），负向夹具 1 → EXIT 1、还原 0；主线 #10 已回写；Review Gate Pass（`artifacts/review-gate/2026-12-26-phase99-9931-review.md` / `...-9932-review.md`）。未 push / 未发布。
- [x] **99.4 视觉参考态刷新与 allowlist 清零**
    - **目标**: 在 99.1 完成后刷新 CI 视觉参考态与 `reference-manifest.json`，清零 8 条 parity allowlist。
    - **优先级**: P1。
    - **范围**: `Refresh Visual Reference` 参考态刷新（99.1 完成后）；`pnpm prune:parity-allowlist -- --dry-run` 核对后清零 `admin-posts-list` / `admin-ai-tasks-list` / `admin-settings-theme` / `admin-snippets-capture` 浅深共 8 条 allowlist；复跑 `test:visual:parity` 并同步 `visual-parity-deviation-register.md`。
    - **验收标准**: 参考态与当前 HEAD 同源、`reference-manifest.json` 更新；目标 allowlist 清零；`test:visual:parity` 通过；偏差处置表与 `parity-budget.json` note 同步；不手改 note 历史语义。证据落点：`artifacts/review-gate/`、`tests/visual/parity/reference-manifest.json` 与偏差处置表。
    - **不做什么**: 不放宽预算；不用本机字体渲染覆盖 CI 参考态；不顺手改业务 UI；规划/当前轮不触发 `workflow_dispatch`，进入 99.4 时需用户 / 项目所有者明确确认后仅触发 `Refresh Visual Reference` 非发布工作流，不触发发布动作。
    - **依赖**: 99.1（caomei-ui 1.9.0）完成后再刷新；视觉刷新工作流需在 ubuntu runner 执行且进入 99.4 时取得用户确认后触发；当前轮不触发，若产物不可得按 kill-switch 保留原参考态并登记。
    - **交付物**: `reference-manifest.json` / 参考态更新、allowlist 清零与偏差表同步。
    - **风险**: 低；新参考态若引入其它路由差异，按流程归因或保留 allowlist。**kill-switch**: 工作流产物与 HEAD 不一致或下载失败 → 保留原参考态与 allowlist，登记等待下次刷新。
    - **完成摘要（2026-12-28）**: 用户授权后触发 `Refresh Visual Reference` workflow_dispatch（run `52317719933`，head `2b27126d`，success），下载 `visual-reference-states` artifact 更新 `tests/visual/parity/reference/`（82 PNG，60 张更新）与 `reference-manifest.json`（generatedAt `2026-12-28T14:47:25.806Z`；Chromium 161.0.8219.4 / Playwright 1.66.1）；`pnpm prune:parity-allowlist -- --date=2026-12-28` 清零 8 条 allowlist（posts/ai-tasks/settings-theme/snippets-capture 浅深各 1 条，note 保留历史）；`tests/scripts/parity-budget.test.ts` 9 passed；本机 CI 等价字体环境复跑 parity 82 passed / 1 failed（仅 `user-settings-dark` 3199px，本机 Gravatar 不可达既有环境缺口，未改参考态/预算）；偏差处置表与 `parity-budget.json` note 同步；C/D/E/F 评估见 [2026-12-28-phase99-cdef-evaluation.md](../design/governance/2026-12-28-phase99-cdef-evaluation.md)。
    - [x] 99.4.1 参考态刷新与 8 条 allowlist 清零（目标：参考态同源、allowlist 清零并复跑 parity；验收：manifest 更新、8 条清零、parity 通过、偏差表同步；交付物：参考态/预算/偏差表改动；依赖：99.1.2）

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
