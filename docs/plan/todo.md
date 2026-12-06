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

第九十三阶段于 2026-12-05 立项，主题为「组件库维护、规则债与 UI 收口」；准入依据为用户在候选页选择「甲：A+C+B+D」，候选评估见 [第九十三阶段候选草案](./phase-93-candidates.md)。本阶段 4 大条目 / 10 小条目，按 93.1 → 93.3 → 93.2 → 93.4 顺序推进，93.1 为用户指定首项（不设冷却期）。

| 大条目 | 小条目 | 状态 | 提交 | 审计 | 容量（计划→实际） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 93.1 caomei-ui 1.6.0 升级与依赖窗口清理 | 2/2 | 已闭环 | 635beeba + 本批 | Pass（视觉待 CI） | 2-4 → 2 |
| 93.2 静态规则债第十一批 `explicit-module-boundary-types` 其余目录 | 3/3 | 已闭环 | 本批提交 | 已审计 | 6-8 → 3 |
| 93.3 UI 审计 suggest 收口（backlog #11） | 2/3 | 已阻塞 | 本批提交 | 待审计 | 3-5 → — |
| 93.4 测试有效性：functions 87.97% → ≥88.3% | 1/2 | 进行中 | 本批提交 | 待审计 | 4-5 → — |

- [x] **93.1 caomei-ui 1.6.0 升级与依赖窗口清理（P1）**
    - [x] **93.1.1 caomei-ui `1.4.0 → ^1.6.0` 升级与视觉复核（P1）**
        - 目标: 按升级纪律读 `1.5.0` / `1.6.0` 发布说明；升级 `package.json` 与锁文件；处理 `DatePicker` 默认宽度（`pages/admin/ad/campaigns.vue`、`components/admin/settings/notification-delivery-log-list.vue`）、边框对比度与 `reka-ui 2.11 → 2.12`；复核 `styles/main.scss` 的 `.caomei-tooltip-text` 规则；同步 `docs/design/ui.md` 版本陈述。
        - 验收: `typecheck` / `lint` / `build` / 全量测试通过；`coreEntryJs` / `maxAsync` / `maxShared` / `keyCss` 不越线；`test:visual` / `test:visual:parity` 通过或差异逐条归因并在必要时经 CI 重采；两处 `DatePicker` 宽度变化有明暗截图；文档版本陈述同步。
        - 交付物: 依赖与锁文件、视觉 / 包体证据、`docs/design/ui.md` 更新。
        - 依赖: 当前 `1.4.0` 基线；`visual-reference-refresh.yml`。
    - [x] **93.1.2 依赖窗口与安全告警处置（P1）**
        - 目标: 复核 issue #1139 是否已由 `d8080342` 的 vue-i18n 修复消除；评估 PR #1142（glob 15）与父链（commitizen / rimraf）兼容性并给出处置；登记 terser（medium）/ node-forge（low）结论。
        - 验收: 每条 Dependabot / Code Scanning 告警有修复、allowlist 理由或关闭结论；`pnpm security:alerts` / `security:audit-deps` 重跑并留痕；PR #1142 状态与结论明确。
        - 交付物: 依赖窗口结论、PR 状态、安全检查日志。
        - 依赖: 93.1.1（同批依赖面）。
- [x] **93.2 静态规则债第十一批 `explicit-module-boundary-types` 其余目录（P1）**
    - [x] **93.2.1 `utils/shared` 切片清零（P1）**
        - 目标: 复算并清零 `utils/shared` 约 84 命中；优先补导出函数 / 公共方法签名。
        - 验收: 该目录单规则 0 命中 / 0 显式豁免；`typecheck` / 定向测试通过；无 `any` / `ts-ignore`。
        - 交付物: 切片提交与复算记录。
        - 依赖: `governance:inventory:eslint-rules` 开工复算。
    - [x] **93.2.2 `server/utils` 切片清零（P1）**
        - 目标: 清零 `server/utils` 约 83 命中，处理返回类型展开为超长内联对象的边界。
        - 验收: 该目录单规则 0 命中 / 0 显式豁免；`typecheck` / 定向测试通过。
        - 交付物: 切片提交与复算记录。
        - 依赖: 93.2.1。
    - [x] **93.2.3 `server/services/ai` 切片清零与断言扩面（P1）**
        - 目标: 清零 `server/services/ai` 约 73 命中；把 `governance:check:explicit-module-boundary-types` 目标扩到新增三目录并补负向验证；回写 #262。
        - 验收: 三目录合计 0 命中；断言脚本负向 1 → EXIT 1 → 还原 EXIT 0；全仓剩余命中登记为未覆盖边界。
        - 交付物: 断言脚本与单测、#262 回写、收口记录。
        - 依赖: 93.2.1 / 93.2.2。
- [ ] **93.3 UI 审计 suggest 收口（backlog #11，P2）**
    - [x] **93.3.1 `transition: all` 逐属性化（P2）**
        - 目标: 把 `styles/` / `components/` / `pages/` / `layouts/` 内 22 处 `transition: all` 改为逐属性声明，保持时长 / 缓动不变。
        - 验收: 扫描 0 命中；受影响页面动效与暗色 / 移动端表现无回归；不再新增 `transition: all`。
        - 交付物: 样式改动、前后截图或录屏证据。
        - 依赖: 现有视觉基线。
    - [ ] **93.3.2 `font-size` 字面量首批 token 化（P2）**
        - 目标: 优先 `public/feed-style.css`、`error.vue` 与 `pages/*`，减少 ≥40 处字面量，仅新增 / 改动文件强制 `--m-font-size-*`。
        - 验收: 首批减少 ≥40 且 `governance:inventory:font-sizes` 基线同步；按现值不批量替换非等值字号；明暗与 390/768/1440 截图回填。
        - 交付物: 样式改动、inventory 前后对比、截图。
        - 依赖: 93.3.1（同批视觉复核）。
        - 阻塞: `governance:inventory:font-sizes` 复算「可等价替换 0」，剩余 off-scale 取值需先确认字阶扩展方案；见 [字号字阶缺口](../design/governance/2026-12-06-phase93-type-scale-gap.md)。
    - [x] **93.3.3 邮件模板预览底色判定（P2）**
        - 目标: 判定 `components/admin/settings/email-template-settings-panel.vue` 的 `#f8fafc`：若用于模拟邮件客户端则保留并注释原因，否则改语义 token。
        - 验收: 判定结论落盘；暗色下预览对比度可读；改动有截图；不新增硬编码浅色。
        - 交付物: 判定记录、样式改动（如有）。
        - 依赖: 93.3.1。
- [ ] **93.4 测试有效性：functions 87.97% → ≥88.3%（P2）**
    - [x] **93.4.1 基线复算与模块选择（P2）**
        - 目标: 干净全量 coverage 复算 branches 80.68% / functions 87.97%；按未覆盖函数与分支选 4-6 个模块并写风险与断言计划。
        - 验收: 模块清单、前后对比与基线记录落盘；无低价值铺量。
        - 交付物: 评估记录与测试计划。
        - 依赖: 93.2 收口后重跑。
    - [ ] **93.4.2 失败 / 边界补测（P2）**
        - 目标: 目标 functions ≥88.3%（约 +30 函数）或 branches ≥81.0%（二选一，开工按实测确认）；statements 不低于 90.54%。
        - 验收: 目标达成；干净全量 `pnpm test:coverage` EXIT 0；无新增 `.skip` / `c8 ignore` 滥用；收口说明写明覆盖了什么风险。
        - 交付物: 测试提交、coverage 产物、收口说明。
        - 依赖: 93.4.1。

## 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](./roadmap.md)
- [开发规范](../standards/development.md)
- [性能规范](../standards/performance.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](../standards/testing.md)
