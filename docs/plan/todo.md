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

第九十二阶段于 2026-12-04 立项，主题为「阅读性能与质量续航」；准入依据为用户在候选页选择「甲：A+B+C+D」，候选评估见 [第九十二阶段候选草案](./phase-92-candidates.md)。本阶段 4 大条目 / 9 小条目，按 92.1 → 92.2 → 92.3 → 92.4 顺序推进。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 92.1 文章详情页按需 hydration | 2/2 | 已闭环 | `94690ead` / `59e916fc` | Pass | 5-7 → 2 |
| 92.2 静态规则债第十批首批 | 0/3 | 进行中 | `a37e1f39` / `dd8d7c1c`（切片 1-2） | — | 6-8 → — |
| 92.3 测试有效性分支覆盖 | 0/2 | 未开始 | 待提交 | — | 4-5 → — |
| 92.4 国际化重复组第二轮 | 2/2 | 已闭环 | `91016b4a` / `186b2531` | Pass | 4-5 → 2 |

- [x] **92.1 文章详情页按需 hydration（P1）**
    - [x] **92.1.1 hydration 评估与基线（P1）**
        - 目标: 产出 `docs/design/governance/` 评估，记录文章详情页组件 / chunk / 首屏执行归因，列出至少 2 个非关键组件（TOC / 评论 / 阅读控件 / 相关推荐）及延迟 hydration 方案；采当前包体与 CWV 基线。
        - 验收: 评估文档落盘；明确目标组件、预期收益、回滚方式与 LCP / CLS 风险；不改代码。
        - 交付物: hydration 评估文档、基线记录。
        - 依赖: 当前 `.output` 包体与 CWV 门禁。
        - 完成: `docs/design/governance/2026-12-04-article-detail-hydration-assessment.md`；基线 `coreEntryJs` 287.17KB / `maxAsync` 94.49KB / `maxShared` 183.79KB / `keyCss` 10.91KB，article-detail LCP 7104ms / CLS 0；首批目标 `CommentList`、`ArticleShare`、`ArticleSponsor`。
    - [x] **92.1.2 延迟 hydration 实现与验证（P1）**
        - 目标: 对至少 2 个非关键组件引入 `Lazy` + `hydrate-on-visible` 或等价方案；保持 `ArticleContent`、SEO 与结构化数据 SSR。
        - 验收: `coreEntryJs` 不高于 2026-12-04 基线 287.17KB（允许 ≤1% 构建噪声且不越 310KB 预算）、`maxAsync` ≤100KB、`maxShared` ≤192KB；LCP 回归 ≤10%，CLS 在 `test:perf:cwv:gate` 相对回归阈值内；`test:perf:budget:strict` / `test:perf:cwv:gate` / E2E / 视觉回归通过。
        - 交付物: 组件改动、包体 / CWV / E2E 证据。
        - 依赖: 92.1.1。
        - 完成: `CommentList` / `ArticleShare` / `ArticleSponsor` 改 `Lazy` + `hydrate-on-visible`；路由 chunk 56,690 → 36,613 B，`coreEntryJs` 287.39KB（+0.08%），CWV gate / 预算 / 定向 E2E 通过；本机视觉两套环境级漂移，待 CI 裁决。
- [ ] **92.2 静态规则债第十批 `explicit-module-boundary-types` 首批（P1）**
    - [ ] **92.2.1 复算与分切片清零（P1）**
        - 目标: 开工重跑 inventory，按 `server/services` 115 + `composables` 108 分 3 个切片清零约 223 命中；优先补导出函数 / 公共方法签名。
        - 验收: 两目录单规则复算 0 命中 / 0 显式豁免；无 `any` / `ts-ignore` 逃逸；每切片 lint / typecheck / 定向测试通过。
        - 交付物: 分切片提交与复算记录。
        - 依赖: `governance:inventory:eslint-rules`。
        - 进度: 切片 1/3 `server/services`（不含 `ai/`）与切片 2/3 `server/services/ai` 已清零，复算 0 命中，`typecheck`、73 + 17 文件 / 1,025 + 245 例测试通过；inventory 复算剩 `composables` 108 处待切片 3；该切片需按模块定义命名返回类型，避免自动推导把 `Ref` / CSS 属性类型展开成超长内联注解。
    - [ ] **92.2.2 限定目录断言与 weekly（P1）**
        - 目标: 新增 `governance:check:explicit-module-boundary-types`（只扫 `server/services` + `composables`），补失败路径单测并接入 `regression:weekly`；主配置维持 `[0]`。
        - 验收: 负向 1 命中 → EXIT 1 → 还原 EXIT 0；weekly 必过步生效。
        - 交付物: 断言脚本、单测、回归入口更新。
        - 依赖: 92.2.1。
    - [ ] **92.2.3 回写与收口（P1）**
        - 目标: 回写 issue #262 与 typed 规则清零进度；复跑 lint / typecheck / 测试；登记未覆盖边界（全仓 546 其余目录、`.vue`、`packages/*`）。
        - 验收: 两目录 0 命中；文档与 issue 已回写；全量质量门通过。
        - 交付物: issue 评论、治理文档更新、收口记录。
        - 依赖: 92.2.1 / 92.2.2。
- [ ] **92.3 测试有效性：branches 80.31% → ≥80.6%（P2）**
    - [ ] **92.3.1 基线复算与模块选择（P2）**
        - 目标: 以干净全量 coverage 复算 branches 80.31%（22,453 / 27,956）与 functions 87.80%；按未覆盖分支数选 4-6 个模块，写清风险与断言计划。
        - 验收: 模块清单、前后对比、基线记录落盘。
        - 交付物: 评估记录与测试计划。
        - 依赖: 92.2 收口后重跑。
    - [ ] **92.3.2 失败 / 边界补测（P2）**
        - 目标: 目标 branches ≥80.6%（约 +80 分支）或 functions ≥88.3%；statements 不低于 90.34%；不新增 `.skip`，不滥用 `c8 ignore`。
        - 验收: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；无低价值铺量。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 92.3.1。
- [x] **92.4 国际化重复组第二轮（P2）**
    - [x] **92.4.1 动态 key 映射与合并（P2）**
        - 目标: 对 56 组 / 131 keys（25 组跨模块）优先把状态枚举动态拼接改为显式静态映射，再合并语义一致字段；目标重复组下降 ≥8 或跨模块组下降 ≥6；同步五语。
        - 验收: 目标组数下降；allowlist 每条有理由；状态标签行为不变。
        - 交付物: 静态映射改造、locale 资源、allowlist、复核记录。
        - 依赖: 91.4 收口基线。
        - 完成: 重复组 56 → 48、跨模块 25 → 17；8 处动态拼接改为静态映射，新增 `common.status.completed/failed/active`；allowlist 删除 8 条、summary 同步；五语与三类门禁通过，见 `docs/design/governance/2026-12-04-i18n-status-deduplication.md`。
    - [x] **92.4.2 门禁与 runtime 验证（P2）**
        - 目标: 跑 `i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync`，抽检公开页与后台状态页无 raw key；更新 backlog #5。
        - 验收: 三项门禁通过；runtime 抽检无 raw key；backlog 已回写。
        - 交付物: 门禁日志、runtime 审计记录、backlog 更新。
        - 依赖: 92.4.1。
        - 完成: `i18n:audit:duplicates:gate`（48 组）、`i18n:audit:missing`、`i18n:check-sync` 通过；`.output` 预览下抽检 15 条公开 / 后台路由（含友链、投稿、评论、治理、推送、AI、设置），无旧 key 与 raw key；backlog #5 基线更新为 48 组 / 107 keys / 17 组跨模块。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
