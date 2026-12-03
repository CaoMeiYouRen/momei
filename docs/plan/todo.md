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

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 90.1 门禁噪声与回归记录判据收敛 | 2/2 | 已闭环 | 待回填 | Pass | 2 小条目 / 3-4 commits |
| 90.2 依赖窗口：nuxt 4.7 与 open PR 收口 | 0/2 | 已阻塞 | — | — | 2 小条目 / 4-5 commits |
| 90.3 覆盖率第二十九批跨 90% | 2/2 | 已闭环 | 7929b7fc / 5c84e43c | Pass | 2 小条目 / 8-10 commits |
| 90.4 静态规则债第九批：`no-unnecessary-condition` | 2/2 | 已闭环 | 5966be43……ee1f7150（19 批） | Pass | 2 小条目 / 5-7 commits |
| 90.5 caomei-ui 富文本替换期 1 | 2/2 | 已闭环 | 590e6ac9……19eac0b6 | Pass | 2 小条目 / 6-8 commits |

### 第九十阶段：质量、依赖与编辑器三线推进（进行中，2026-12-02 立项）

> 阶段规划、验收标准与风险见 [项目计划](./roadmap.md#第九十阶段质量依赖与编辑器三线推进进行中)。范围由用户 2026-12-02 准入「全部纳入·三期推进」，候选评分与立项复算见 [候选草案](./phase-90-candidates.md)。期次顺序：期 1（90.1 + 90.2）→ 期 2（90.3 + 90.4）→ 期 3（90.5），每期独立收口与独立 Review Gate。90.2 于 2026-12-03 因共享主机内存不足、`pnpm build` 连续 OOM，按 kill-switch 回退并置为已阻塞（详见 roadmap 90.2 执行结果）；90.5 已闭环：空态 / 内容态 / 预览态 / 窄屏与营销弹窗基线全部按 CI 渲染落盘，编辑器替换与 parity 刷新均通过 CI。

- [x] **90.1 门禁噪声与回归记录判据收敛（P1）**
    - [x] **90.1.1 TODO-to-Issue 误报治理（P1）**
        - 目标: 把 `scripts/docs/check-archive-index.mjs` 注释中的英文 `todo` 触发词改为不易误命中的表述，补一条守卫（扫描 `todo` 后接空白或冒号、且不属于 `todo.md` 的注释文本），并关闭 issue #1137（自动生成误报）。
        - 验收: 复扫无同类触发词；守卫测试先红后绿；`docs:check:archive-index` 通过；#1137 附依据关闭。
        - 交付物: 注释改写、守卫测试、issue 处置记录。
        - 依赖: TODO-to-Issue 现有匹配口径；不扩宽匹配面。
    - [x] **90.1.2 回归记录标题结构口径（P1）**
        - 目标: `run-periodic-regression.mjs` 的 `NON_RECORD_HEADINGS` 由标题文本等值白名单改为日期标题结构口径（复用 `FIRST_RECORD_HEADING_PATTERN`），固定说明节与未带日期的标题不再计入。
        - 验收: 新增「无日期标题不计入」失败用例（回退到全部 `##` 标题计数即变红）；`assessRegressionLogWindow` 与 weekly 断言通过；`entryCount` 语义不变。
        - 交付物: 脚本改动、单测。
        - 依赖: `scripts/shared/regression-window.mjs` 的 `FIRST_RECORD_HEADING_PATTERN`。
- [ ] **90.2 依赖窗口：nuxt 4.7 与 open PR 收口（P1）**
    - [ ] **90.2.1 nuxt 4.7.0 与 `@nuxt/kit` lockstep（P1）**
        - 目标: `nuxt` 由 `^4.6.4` 升到 `^4.7.0`（解析 4.7.0），`pnpm-workspace.yaml` 的 `@nuxt/kit` override 由精确 `4.6.1` 同步为精确 `4.7.0`，二者同一次原子变更；以该提交替代 PR #1118。
        - 验收: lockstep 测试通过；`pnpm build` Exit 0；`test:perf:budget:strict` Pass；E2E 关键路径通过；CI Test 全绿。
        - 交付物: 依赖与锁文件改动、回归证据。
        - 依赖: `tests/modules/nuxt-kit-version-lockstep.test.ts` 与 `pnpm-workspace.yaml` 注释约束。
    - [ ] **90.2.2 open PR 收口（P1）**
        - 目标: PR #1136（glob `GHSA-qxr8-q827-836c`，medium）重跑 dependfix 或重开分支后重验合并；PR #1118 由 90.2.1 替代后关闭。
        - 验收: 两 PR 均有合并 / 关闭结论与依据；`security:audit-deps:daily` 无新增 high+；锁文件无重复映射键。
        - 交付物: PR 处置记录、合并提交或关闭说明。
        - 依赖: 可信作者判定（`git.md §6.1`）；CI 为最终裁决。
- [x] **90.3 覆盖率第二十九批跨 90%（P1）**
    - [x] **90.3.1 候选复算与模块补测（P1）**
        - 目标: 同源 statements 由 **89.57%**（36,203 / 40,420）提升到 **≥ 90.3%**（36,500 条，**+297 条**）；从候选池选 **8-12 个模块**（前列未覆盖：`pages/admin/posts/index.vue` 58、`snippet-aggregate-dialog.vue` 52、`post-editor-header.vue` 51、`server/database/index.ts` 41、`marketing-campaign-form.vue` 40、`mcp-server/src/tools/posts.ts` 36、`run-daily-dependency-audit.mjs` 35、`post-editor-settings.vue` 32、`taxonomy-post-page.vue` 31、`packages/cli/src/hugo-parser.ts` 30、`pages/admin/submissions/index.vue` 30、`post-toc-drawer.vue` 27；12 个合计 463 条），失败 / 边界断言优先。
        - 验收: 同源 **≥ 90.3%**（按 coverage pct 两位小数判定，即 ≥ 36,500 条）且全量 `pnpm test:coverage` EXIT 0；无恒真断言、无新增 `.skip`。
        - 交付物: 测试文件、coverage 记录与同源复算说明。
        - 依赖: 90.2 完成后的稳定依赖基线；干净全量跑口径（清缓存）。
    - [x] **90.3.2 90% 里程碑登记（P1）**
        - 目标: 90.3.1 出口按当期同源复算登记 **≥ 90.3%** 并回写 backlog #1；阶段收口 **≥ 90.0%** 硬门槛写入收口清单，由收口 Review Gate 复核；若 90.5 新增源码导致回落，按同源复算追加补测（预算 ≤ +120 条）。
        - 验收: 90.3.1 出口复算表 ≥ 90.3%；backlog #1 基线回写；收口清单已登记 90.0% 硬门槛与追加补测规则。
        - 交付物: 复算表、backlog 回填、收口清单条目。
        - 依赖: 90.3.1 出口数据。
- [x] **90.4 静态规则债第九批：`no-unnecessary-condition`（P2）**
    - [x] **90.4.1 分切片清零（P2）**
        - 目标: typed 生产面按目录分 3-4 切片清零（2026-11-21 口径 308 命中，开工复算）；逐条判定冗余条件与可空性误判，优先暴露真实缺陷；规则维持 `[0]`。
        - 验收: 单规则复算 0 命中；每切片 lint / typecheck 通过并独立审查。
        - 交付物: 代码修正、切片清单、inventory 证据。
        - 依赖: `governance:inventory:eslint-rules` 与 typed 五目录口径。
    - [x] **90.4.2 断言脚本与回写（P2）**
        - 目标: 新增 `governance:check:unnecessary-condition`（ESLint API 临时提级）并接入 `regression:weekly` 必过步；失败路径单测；issue #262 回写。
        - 验收: 负向验证（1 命中 → EXIT 1 → 还原 EXIT 0）；weekly 必过步生效；inventory 0 命中 / 0 豁免。
        - 交付物: 断言脚本、单测、issue 回写。
        - 依赖: `check-unsafe-assignment.mjs` 的既有实现模式。
- [x] **90.5 caomei-ui 富文本替换期 1（P2）**
    - [x] **90.5.1 视觉基线补齐（P2）**
        - 目标: 按 [高级组件接入评估](../design/governance/2026-12-02-caomei-advanced-components-evaluation.md) §5 先采参考态（仍是 mavon 实现）：文章编辑页三态（空 / 有内容 / 预览，TEST_MODE 种子文章）、营销弹窗编辑器态、窄屏 1 条。
        - 验收: 参考态落盘且 CI Visual 通过；偏差处置表登记口径；不放宽预算。
        - 交付物: 视觉参考态、定向 spec、偏差处置记录。
        - 依赖: 现有 admin parity 预算与 TEST_MODE 种子数据。
    - [x] **90.5.2 替换实现与回归（P2）**
        - 目标: 以 `CaomeiRichTextEditor` 替换 `mavon-editor`，保留 `AdminMavonEditorClient` 组件名与 props 作为回滚面；覆盖 toolbar 映射、图片上传 `uploader` 回填、预览代码复制、暗色 token、四语 locale、`ClientOnly` 异步加载。
        - 验收: 文章编辑 / 营销推送保存、上传、预览、暗色、四语正常；`test:visual` / `parity` 在预算内；`test:perf:budget:strict` 不回归；移除 `mavon-editor` 后 build 通过。
        - 交付物: wrapper 实现、消费方适配、视觉 / 包体 / 构建证据。
        - 依赖: 90.5.1 基线；`md-editor-v3@^7.1.0` peer 依赖。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
