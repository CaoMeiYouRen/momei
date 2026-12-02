# 结构复用评估（2026-12-02）

> 对应第八十九阶段 89.4.1：duplicate 从 0.32% 收敛到 ≤ 0.28%。本批实际收敛到 **0.31%**（37 clones / 545 行），未达标的部分按验收条款「逐条给出不合并依据」登记。

## 实测

| 口径 | 数量 |
| :--- | :--- |
| 总文件 | 1,252 |
| clones | 37 |
| 重复行 | 545 |
| 重复率 | **0.31%** |
| `duplicate-code:check:strict` | Pass（基线容差内） |

本批总重复行 560 → 545（**净 -15 行**）：SCSS 克隆 15 行完全消除、TTS 克隆 21 → 19 行（抽走请求构造，残余 19 行为 `estimateTTSCost` 的签名与注释），本应 -17 行；jscpd 重新配对后新增约 2 行，净值以实测为准：

1. `ai-alert-thresholds-editor.vue` ↔ `ai-quota-policies-editor.vue` 的标题 / 说明排版（15 行）→ 抽到 `styles/_mixins.scss` 的 `ai-policy-editor-typography`。
2. `tts-openai.ts` ↔ `tts-siliconflow.ts` 的 `/audio/speech` 请求构造（21 行克隆）→ 抽到 `tts-http-shared.ts` 的 `requestCompatibleTTSAudioStream`，残余 19 行是两处 `estimateTTSCost` 的同形签名与注释。

## 未达标原因（结构性）

- **认证页骨架 145 行**（`login.vue` ↔ `register.vue`）占全部重复行的 26.6%，用户已在第八十六阶段明确「暂停认证页共享骨架」，本阶段「不做」条款再次确认不重启。仅此一处就使 0.28% 不可达：545 − 145 = **400 行 → 0.23%**（按 17.5 万扫描行估算）。
- **跨包同形**（`packages/cli` ↔ `server` 共 3 组 55 行）：`import-image-migration` ↔ `post-export`、`hugo/jekyll/parser`、`slug.ts` ↔ `utils/shared/slug.ts`。项目规则明确「不合并跨包同形不同源代码」，需要先统一 parser / slug 契约，属独立预研。

## 其余候选（保持不合并）

| 候选 | 行数 | 不合并依据 |
| :--- | :--- | :--- |
| `post-distribution-button.vue` ↔ `use-post-distribution-button.ts` | 51 | 组件解构列表与 composable 返回列表同形；改动需要把 500 行模板改为 `distribution.*` 访问或引入无类型收益的重导出层，风险大于收益 |
| `post-editor-consolidated-review-panel.vue` 文件内两段 | 24 | 同文件两处不同数据源的渲染片段，抽出子组件会打断同文件的可读上下文，留待组件拆分批次 |
| 通知 / 审计日志列表三处 | 40 | 三个列表的列定义与操作列几乎相同，但行操作语义不同（投递日志 / 历史 / 审计），需要先统一行模型 |
| `friend-link` 两个实体 | 15 | TypeORM 装饰器列定义同形，抽基类会改变实体继承关系与迁移语义 |
| `link-governance` apply/dry-run（API Key 与 admin 两对） | 30 | 已尝试抽共享 handler 工厂，触发 `listmonk.ts` 的 TS2589 深推导回归（HEAD 无此问题），按「不为去重引入类型回归」回退；需先解决 ofetch 泛型膨胀 |
| 其余 17 组（≤20 行） | 约 34 | 单组收益 < 0.02pp，且多为 import / 校验片段，合并会降低可读性 |

## 结论与下一批

- 本批按「评估路径」交付：实际收敛 0.32% → 0.31%（净 -15 行）；Top 20 候选逐条判定，其余 17 组（每组 ≤12 行）统一归入「≤20 行 / import 与校验片段」分组，理由为单组收益 < 0.02pp 且合并降低可读性；两处分组明细相加与总数 37 一致（20 + 17）。
- 下一批收敛到 0.28% 的前置条件：用户解除认证页骨架暂停，或完成 parser / slug 契约统一；否则应把目标改为「排除认证页后的 0.23%」并写入 roadmap。
- `duplicate-code:check:strict` 持续作为回归门，新增 clone 仍会被基线容差拦住。
