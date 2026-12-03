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

第九十一阶段于 2026-12-03 立项，主题为「依赖清红与质量有效性」；准入依据为用户在候选页选择「甲：A+B+C+D」，候选评估见 [第九十一阶段候选草案](./phase-91-candidates.md)。本阶段 4 大条目 / 9 小条目，按 91.1 → 91.2 → 91.3 → 91.4 顺序推进。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 91.1 依赖窗口收口 | 2/2 | 已闭环 | 03507c3e、82b589d2 | Pass（R1） | 3-4 → 2 commits |
| 91.2 静态规则债第九批 | 3/3 | 已闭环 | f271af38、26ae7619、71890fbe | Pass（R2） | 7-9 → 3 commits |
| 91.3 测试有效性转向分支覆盖 | 2/2 | 已闭环 | 7ac43408 | Pass（R2） | 4-5 → 1 commit |
| 91.4 国际化重复组收敛 | 2/2 | 已闭环 | 03c6e436 | Pass（R2） | 4-5 → 1 commit |

- [x] **91.1 依赖窗口收口（90.2 结转，P1）**
    - [x] **91.1.1 #1136 glob 安全修复复核与收口（P1）**
        - 目标: 核对 master 仍有 `glob 14.0.4` 三条受影响链（`@intlify/eslint-plugin-vue-i18n` / `@lint-md/cli` / `zhlint`，`GHSA-qxr8-q827-836c` 影响 `>=13.0.5 <=14.0.5`）；重开 / 重做 #1136 分支，把 `pnpm-workspace.yaml` 的父级 overrides 由 `^14.0.2` 抬到 `^14.0.6`（或 `^14.0.7`），必要时补 `@lint-md/cli>glob`，重新生成锁文件；以 `pnpm why glob` 确认不再有 14.0.4，跑 `pnpm security:alerts` / `pnpm security:audit-deps` 确认告警消失后合并并关闭 PR。
        - 验收: `glob 14.0.4` 从锁文件消失；安全检查通过；#1136 合并 / 关闭且有证据；锁文件无重复映射键。
        - 交付物: PR 结论、检查日志、必要的 override 变更。
        - 依赖: master CI 全绿。
    - [x] **91.1.2 #1118 nuxt 4.7 处置与 backlog 回写（P1）**
        - 目标: 保持 `nuxt ^4.6.4` / `@nuxt/kit 4.6.1` lockstep；以 14.3GB 构建峰值 / 16GB 主机与 CI OOM 的证据关闭 PR #1118，在 PR 与 backlog #10 写明「上游修复构建内存回归或 CI 内存提升」的重开条件；不添加会屏蔽 4.7.x 修复的 Dependabot ignore。
        - 验收: #1118 关闭且证据完整；`pnpm why nuxt` 与 `@nuxt/kit` 版本无漂移；backlog 待跟踪已更新。
        - 交付物: PR 结论、backlog 回写。
        - 依赖: 91.1.1 不阻塞本条，可并行。
    - **执行结果（2026-12-03）**: `03507c3e` 将六条 glob 父级 overrides 抬到 `^14.0.6` 并补 `@lint-md/cli>glob`，`82b589d2` 扩展安全地板守卫至 `>=9.0.0 <=14.0.5` 并用 `rimraf@3>glob` 保持 7.2.3；`glob 14.0.4` 零残留，`security:alerts` / `security:audit-deps` Pass；#1136 / #1118 均已附证据关闭。
- [x] **91.2 静态规则债第九批 `restrict-template-expressions`（P1）**
    - [x] **91.2.1 复算与分切片清零（P1）**
        - 目标: 开工重跑 inventory 复算 `restrict-template-expressions`（收敛前全量 246 / 80）；显式关闭 `allowAny` / `allowNullish` / `allowNever`，暴露并逐条修复 63 处 nullish / any 插值，优先显式序列化，不用规则默认值掩盖。
        - 验收: typed 生产 TS 面（含 `lib/` / `types/`）复算 0 命中 / 0 显式豁免；无 `any` / `ts-ignore` 逃逸。
        - 交付物: 分切片提交与复算记录。
        - 依赖: 无。
    - [x] **91.2.2 断言脚本与 weekly 接入（P1）**
        - 目标: 新增 `governance:check:restrict-template-expressions`（沿用 ESLint API 临时提级、扫 typed 生产 TS 面含 `lib/` / `types/`、命中即 exit 1），补失败路径单测并接入 `regression:weekly` 必过步；主配置维持 `[0]` 直到断言稳定。
        - 验收: 负向 1 命中 → EXIT 1 → 还原 EXIT 0；weekly 必过步生效。
        - 交付物: 断言脚本、单测、workflow / 回归入口更新。
        - 依赖: 91.2.1。
    - [x] **91.2.3 回写与收口（P1）**
        - 目标: 回写 issue #262 与 typed 规则清零进度文档；复跑全量 `lint` / `typecheck` / 测试；登记未覆盖边界（`.vue` / `packages/*`）。
        - 验收: typed 生产 TS 面 0 命中；文档与 issue 已回写；全量质量门通过。
        - 交付物: issue 评论、治理文档更新、收口记录。
        - 依赖: 91.2.1 / 91.2.2。
    - **执行结果（2026-12-03）**: `f271af38` / `26ae7619` / `71890fbe` 显式关闭 `allowAny` / `allowNullish` / `allowNever`，修复 63 处 nullish / any 插值并扩展断言目标到 `lib/` / `types/`；断言脚本补 fatal 检查与 7 例单测，负向验证 1 → EXIT 1 → 还原 0；typed 生产 TS 面 0 命中，issue #262 已回写。
- [x] **91.3 测试有效性转向分支覆盖 80%（P2）**
    - [x] **91.3.1 基线复算与模块选择（P2）**
        - 目标: 以干净全量 `pnpm test:coverage` 复算 branches（91.2 收口后 79.96%，22,353 / 27,952）与 functions（87.75%，8,192 / 9,335）；按未覆盖分支数选 7 个模块，写清每个模块要覆盖的失败 / 边界风险，禁止纯视觉噪声与恒真断言。
        - 验收: 模块清单、分支前后对比、基线复算记录落盘。
        - 交付物: 评估记录与测试计划。
        - 依赖: 91.2 收口后重跑，避免规则改动影响基线。
    - [x] **91.3.2 失败 / 边界补测（P2）**
        - 目标: 按 91.3.1 清单补测，目标 branches ≥80.3%（约 +90 分支）或 functions ≥88.3%（二选一，开工时按实测确认）；statements 不得低于 90.29%；不新增 `.skip`，不滥用 `c8 ignore`。
        - 验收: 目标覆盖率达成；干净全量 `pnpm test:coverage` EXIT 0；无低价值铺量。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 91.3.1。
    - **执行结果（2026-12-03）**: 变更 8 个测试文件（5 新增 + 3 修改），定向套件 61 例（task-detail、task-detail-get、tts-post-metadata、anthropic-provider、fed mapper、agreements put、rate-limit-config、install-security），branches **79.96% → 80.31%**（22,453 / 27,956）、functions 87.80%、statements 90.34%；干净全量 696 文件 / 6,648 例（+1 跳过）EXIT 0。
- [x] **91.4 国际化重复组收敛（P2）**
    - [x] **91.4.1 三类复核与合并（P2）**
        - 目标: 对 64 组 / 149 keys（2026-12-03 复算，33 组跨模块）做三类复核；优先 33 组跨模块，把语义完全一致的字段合并到 `common.*` / `legal.*`，语义不同但保留的写入 `duplicate-group-allowlist.json` 并补理由；同步五语。
        - 验收: 重复组数下降 ≥10 或跨模块组下降 ≥8；allowlist 每条有保留理由。
        - 交付物: locale 资源变更、allowlist 更新、复核记录。
        - 依赖: 无（提交顺序排在 91.3 后）。
    - [x] **91.4.2 门禁与 runtime 验证（P2）**
        - 目标: 跑 `i18n:audit:duplicates:gate` / `i18n:audit:missing` / `docs:check:i18n`，并对至少 2 个公开页执行 runtime 审计，确认无 raw key；更新 backlog #5 与相关翻译说明。
        - 验收: 三项门禁通过；公开页 runtime 无 raw key；backlog 已回写。
        - 交付物: 门禁日志、runtime 审计记录、backlog 更新。
        - 依赖: 91.4.1。
    - **执行结果（2026-12-03，`03c6e436`）**: 8 组跨模块同义文案收敛（podcast / email / pinned / github / user agreement / clicks / hexo repository sync / browser notifications），64 → **56 组**、33 → **25 组跨模块**；allowlist 移除 8 条；`i18n:audit:duplicates:gate` / `i18n:audit:missing` / `i18n:check-sync` 通过，8 个受影响测试文件 77 例通过。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
