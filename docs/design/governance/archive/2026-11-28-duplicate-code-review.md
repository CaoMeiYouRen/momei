# 结构复用第五批：duplicate 候选逐条判定（不收敛依据）

第八十八阶段条目 88.3.1 的事实源。事实源命令 `pnpm duplicate-code:check`（jscpd，扫描面 1,247 sources），判定纪律见 [性能与治理索引](./index.md) 与 [规划规范](../../../standards/planning.md)。

## 1. 当前实测

| 指标 | 值 |
| :--- | ---: |
| clones | **37** |
| duplicated lines | **545** / 175,105（**0.31%**） |
| duplicated tokens | 3,734 / 871,173（0.43%） |
| 门禁 | `duplicate-code:check:strict` Pass（基线 0.5% / 48 clones，余量充足） |

> 数据口径：立项时为 36 clones / 531 行 / 0.30%；第八十八阶段后续切片（覆盖补测与类型收窄）引入 1 个新 clone / +14 行，故 88.3 收口实测为 37 / 545 / 0.31%。「无新增 clone」的立项承诺不成立，按实测更新。

结论：本批**不做重构**，按「候选逐条判定 + 不合并理由」交付。理由集中在两点——① 达到 0.28% 需削掉约 55 行，只能靠 3 组中等重构（跨模块或影响视觉基线）；② 当前 0.30% 已低于 intern 约定基线（0.5%）且有 0.20pp 余量，本轮预算优先给覆盖率缺口与规则债。

## 2. Top 候选逐条判定

| # | 克隆 | 行数 | 判定 | 理由 |
| :- | :--- | ---: | :--- | :--- |
| 1 | `pages/login.vue` ↔ `pages/register.vue` 模板 14-158 / 14-205 | 145 | 不合并 | 第八十六阶段认证页共享骨架因桌面 parity 超出预算被用户决定取消；重启需独立批次 + parity 参考态重采 |
| 2 | `admin/posts/post-distribution-button.vue` ↔ `composables/use-post-distribution-button.ts` | 51 | 不合并 | 接口契约面：视图模板与 composable 返回面本就同构，抽公共段会把模板耦合进逻辑层（第八十四阶段已判非同源） |
| 3 | `packages/cli/src/import-image-migration.ts` ↔ `server/services/post-export.ts` | 28 | 不合并 | 跨包同形不同源：CLI 侧面向导入源站，服务端面向导出格式，两侧生命周期与错误策略不同 |
| 4 | `packages/cli/src/hugo-parser.ts` ↔ `parser.ts` | 27 | 不合并 | 需先统一 parser 契约（backlog #2 已登记为前置条件），本批不动 |
| 5 | `packages/cli/src/slug.ts` ↔ `utils/shared/slug.ts` | 26 | 不合并 | 跨包同形；CLI 需独立发版与零服务端依赖，共享会引入跨包构建耦合 |
| 6 | `post-editor-consolidated-review-panel.vue` 自身 343-366 ↔ 385-408 | 24 | 不合并 | 同文件内两段结构相似但语义不同（一为「建议」列表、一为「历史」列表），合并会用一个模板承载两种文案与操作 |
| 7 | `utils/ai/tts-openai.ts` ↔ `tts-siliconflow.ts` | 21 | **可合并（下一批）** | 同一 provider 工厂形态，抽 `buildTtsRequestPayload` 可消 21 行；本批未做以保预算，登记为 88.3 后续切片 |
| 8 | `notification-delivery-log-list.vue` ↔ `notification-history-list.vue` | 20 | 不合并 | 两个页面的数据源、筛选条件与列语义不同，仅表格骨架相似 |
| 9 | `notification-delivery-log-list.vue` ↔ `setting-audit-log-list.vue` | 20 | 不合并 | 同上，属「列表页骨架」而非同源逻辑 |
| 10 | `api/ai/tts/task.post.ts` ↔ `schemas/ai.ts` | 17 | 不合并 | 契约面：端点与 schema 的字段声明重复是校验契约的正常形态，合并会把 schema 藏进运行时依赖 |

其余 26 组均 ≤17 行，属「装饰器块 / 错误分支 / 图标映射」等低价值同形片段；逐组合并的维护成本高于收益，按观察项保留。

## 3. 下一批可执行候选

1. `utils/ai/tts-openai.ts` ↔ `tts-siliconflow.ts`（21 行，同源工厂形态）→ 预计 0.30% → **0.29%**。
2. `ai-alert-thresholds-editor.vue` ↔ `ai-quota-policies-editor.vue`（15 行，同为数值阈值编辑器）→ 需先确认两处校验规则一致。
3. 两组同时落地后约 0.27%，可达 0.28% 目标；本阶段不再追加新的跨模块重构。

## 4. 回滚

本批未产生代码改动，无回滚面；若后续按 §3 合并，按文件 revert 并重跑 `duplicate-code:check:strict`。
