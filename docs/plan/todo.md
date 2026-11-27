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
| 87.1 包体预算重定标与 shared chunk 单列预算 | 2/2 | 已闭环 | `34dbdb68`、`942b10a6` | R2 Pass | 2 → 2 commits |
| 87.2 CWV 回归门禁与移动形态基线 | 2/2 | 已闭环 | `34dbdb68`、`942b10a6` | R2 Pass | 2 → 2 commits |
| 87.3 准入前置门禁挂接与幻影 token 清理 | 2/2 | 已闭环 | `692f28ce`、`65473d9e` | Pass | 2 → 2 commits |
| 87.4 i18n 镜像同步窗口评估 | 1/1 | 已闭环 | `0a669962` | Pass | 1 → 1 commit |

### 第八十七阶段：性能 CWV、包体与文档治理（进行中，2026-11-27 立项）

> 阶段规划、验收标准、kill-switch 与回滚边界见 [项目计划](./roadmap.md#第八十七阶段性能-cwv包体与文档治理进行中)。范围由用户 2026-11-27 人工决策指定（backlog 长期主线 #8 + #6），不夹带其它主线；小条目默认独立提交、独立审计。

- [x] **87.1 包体预算重定标与 shared chunk 单列预算（P1）**
    - [x] **87.1.1 三项包体配额按实测收紧（P1）**
        - 目标: 依据 86.4.2 与 87 阶段实测，把 `coreEntryJs` 335→310KB、`maxAsyncChunkJs` 130→100KB、`keyCss` 62→16KB 三处联动（脚本 `BUDGETS` / `.github/perf/bundle-baseline.json` / 性能规范 §4.1）。
        - 验收: `pnpm test:perf:budget:strict` 通过；三项均保留 ≥4% 余量；预算文件记录重定标依据与前后值；不放宽任何配额。
        - 交付物: 脚本预算与注释、baseline 更新、性能规范同步、前后对比数据。
        - 依赖: `.output` 生产构建产物。
    - [x] **87.1.2 shared chunk 单列预算与异步面归因（P1）**
        - 目标: 新增 `maxSharedChunkJsGzipBytes`（实测 183.80KiB → 192KB）与 `topAsyncChunks` 归因字段，产出 shared chunk 身份判定（markdown-it 栈、不在入口 payload、被 6 个 chunk 导入）。
        - 验收: 报告含两项新字段；`test:perf:budget:strict` 通过；治理报告落 `docs/design/governance/2026-11-27-bundle-budget-recalibration.md`。
        - 交付物: 脚本 / 单测改动、治理报告、前后对比。
        - 依赖: 87.1.1 的实测数值。
- [x] **87.2 CWV 回归门禁与移动形态基线（P1）**
    - [x] **87.2.1 CWV `--assert` 门禁与单测（P1）**
        - 目标: `cwv-baseline.mjs` 增加 `--assert` / `--baseline`，双闸判定：绝对上限 LCP≤6000ms / CLS≤0.30 / TBT≤800ms，相对基线 +25% 且超噪声下限；采集失败 / 指标缺失 / 空报告判失败。
        - 验收: 纯函数单测覆盖通过 / 绝对上限 / 回归 / 噪声下限 / 页面失败 / 指标缺失 / 空报告七种情形；`test:perf:cwv:gate` 可执行且 PASS。
        - 交付物: 脚本、单测、`package.json` 入口、性能规范 §3.3。
        - 依赖: 87.1 完成后的生产构建。
    - [x] **87.2.2 桌面与移动双形态基线复测（P2）**
        - 目标: 产出桌面 / 移动各 5 路由基线 JSON，登记移动形态为新增覆盖，并与 2026-11-26 桌面双跑对比。
        - 验收: 两份基线落盘且可被门禁引用；对比表含 LCP / CLS / TBT 与波动；移动形态无 before 时如实标注。
        - 交付物: `.github/perf/cwv-baseline.json`、`.github/perf/cwv-baseline.mobile.json`、回归记录条。
        - 依赖: 本机 Chrome / lhci。
- [x] **87.3 准入前置门禁挂接与幻影 token 清理（P2）**
    - [x] **87.3.1 准入前置复核挂到检查点（P2）**
        - 目标: 把 backlog #6 待跟踪的「准入前 `git fetch` + open PR / major 复核」写入 code-auditor 评审清单与产品经理准入清单，并回写 planning §4.5 Step 7 状态。
        - 验收: 两处清单出现可判定条目；planning 由「待挂接」改为「已挂接（落点）」；`docs:check:{links,markers}` 通过。
        - 交付物: 清单 / 规范改动、backlog 状态回写。
        - 依赖: 现有 docs 门禁。
    - [x] **87.3.2 `--surface-ground` 幻影 token 清理（P2）**
        - 目标: 清理 `pages/goto/[code].vue` 1 处与 `pages/admin/external-links/index.vue` 2 处恒为 `unset` 的 `--surface-ground` 死声明。
        - 验收: 全仓 0 命中；按「死声明删除声明」处置，无视觉变更；`typecheck` / `lint` / `lint:css` / `test:perf:budget:strict` 通过。
        - 交付物: 两文件 diff、backlog 状态回写。
        - 依赖: 现有视觉基线（本处置不触发重采）。
- [x] **87.4 i18n 镜像同步窗口评估（P2）**
    - [x] **87.4.1 同步窗口收紧可执行性评估（P2）**
        - 目标: 用最近 10 个阶段的 roadmap 源提交间隔与镜像 `last_sync` 分布，评估把 `must-sync 60 / summary-sync 120` 收紧到 `30 / 90` 的可行性。
        - 验收: 结论（收紧 / 维持）带量化依据；若收紧则脚本 tier 与治理文档同批更新并跑 `docs:check:source-of-truth`；若维持则记录依据与下一复核条件。
        - 交付物: `docs/design/governance/2026-11-27-i18n-sync-window-review.md`。
        - 依赖: git 历史。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
