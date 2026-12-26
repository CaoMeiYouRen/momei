# 第九十九阶段 99.2.1 覆盖率基线复算与切片锁定（2026-12-26）

> 对应 99.2.1：在最新 `HEAD` 同源重跑干净全量 `pnpm test:coverage`，复算 branches 分母与分桶，并锁定 99.2.2 的补测切片。目标与验收见 [待办事项](../../plan/todo.md) 99.2 与 [第九十九阶段候选草案](./2026-12-16-phase99-candidates.md) §六。

## 1. 基线复算（2026-12-26）

- 命令：`pnpm test:coverage`（干净工作区；`HEAD = 2e36a584`，领先 `origin/master` 6 个本地提交未推送，远端无新提交）。
- 测试规模：**716 passed | 1 skipped（717 文件）**、**6,917 passed | 1 skipped（6,918 例）**，EXIT 0，全量用时 556.47s。
- 证据：`artifacts/coverage-run-2026-12-26-phase99.log`、`artifacts/review-gate/2026-12-26-phase99-coverage-gap.md`、`coverage/coverage-final.json`（gitignored）。

| 指标 | 2026-12-26 weekly 基线 | 本次同源复算 | 目标 |
| :--- | :--- | :--- | :--- |
| statements | 91.04%（37,109 / 40,757） | **91.04%**（37,109 / 40,757） | ≥91.0%（≥37,089） |
| branches | 81.41%（22,869 / 28,089） | **81.41%**（22,869 / 28,089） | ≥81.6%（≥22,921） |
| functions | 88.78% | **88.78%**（8,210 / 9,247） | 不采用 |
| lines | 91.18% | **91.18%**（35,753 / 39,210） | 不采用 |

- 复算与 2026-12-26 weekly 基线一致（分母 / 分子无漂移），无需按差异调整切片。
- 展示口径：上表百分比取自 vitest 文本摘要（两位截断）；门禁以覆盖数 / 总数复算（branches 22,869 / 28,089 = 81.415%，四舍五入为 81.42%）。

## 2. 目标换算

- branches 目标 ≥81.6%：`ceil(0.816 × 28,089) = 22,921`，需在基线上 **+52 分支**（22,869 → 22,921）。
- 规划按 **+55 ~ +60 分支**留缓冲（覆盖 22,924 ~ 22,929，对应 81.61% ~ 81.63%）；收口以 99.2.2 当次干净全量复算重算。
- statements 下限 ≥91.0%：`ceil(0.91 × 40,757) = 37,089`；基线 37,109 高出 20，补测不得回退。

## 3. 切片锁定（失败 / 边界优先）

| 切片 | 基线（covered / total，未覆盖） | 目标增量 | 断言计划（失败 / 边界优先） |
| :--- | :--- | :--- | :--- |
| `server/services/post-distribution.ts` | 262 / 307（**45**） | +25 ~ +30 | Hexo 仓库同步状态归一（失败时间 / 重试 / 失败优先）；Memos 返回值与公开链接边界（缺 name、缺实例 URL、完整 URL、空资源名）；错误归类（`status` 形态、微信 429 / 不存在 / 内容非法）；更新 / 重试触发与消息分支 |
| `composables/use-post-editor-voice.ts` | 131 / 195（**64**） | +25 ~ +30 | 配置回退（siliconflow / volcengine 缺失）；语音识别回调在非 web-speech 模式下的早退；直连 watcher 的状态切换；代理 WS 启停握手与超时守卫；错误消息形态回落；录音权限 / 批处理失败归类；卸载清理 |

- 合计未覆盖 **109**，相对目标 +52 有充足余量；按两批（99.2.2 单提交）补测，优先命中业务可达的失败 / 边界分支。
- 备用切片（kill-switch 触发时替换）：`composables/use-post-translation-ai.runtime.ts`（89 / 135，未覆盖 46）、`server/database/index.ts`（41 / 86，未覆盖 45）。
- 不选：`scripts/**`（未纳入本口径）、`.vue` 模板分支、结构性不可达守卫（`ensureDistributionMetadata` 内部不变量保证的 fallback 等，逐条登记不强行覆盖）。

## 4. 口径与收口

- 新增用例必须覆盖真实失败 / 边界路径，不补恒真断言、不新增 `.skip` / `c8 ignore`、不放宽覆盖率阈值。
- 每批先跑定向 `pnpm exec vitest run <相关测试>`，收口跑干净全量 `pnpm test:coverage` 并回填本文件 §5。
- 证据落点：`artifacts/review-gate/2026-12-26-phase99-coverage-gap.md`（含分支清单与收口复算）与回归记录。

## 5. 99.2.2 补测结果（2026-12-26）

- 干净全量 `pnpm test:coverage` EXIT 0：**716 passed / 1 skipped（717 文件）**、**6,958 passed / 1 skipped（6,959 例）**，用时 525.84s。证据：`artifacts/coverage-run-2026-12-26-phase99-9922.log`、`artifacts/review-gate/2026-12-26-phase99-9922-coverage.md`、`coverage/coverage-final.json`。

| 指标 | 99.2.1 基线 | 99.2.2 收口 | 目标 | 结论 |
| :--- | :--- | :--- | :--- | :--- |
| statements | 91.04%（37,109 / 40,757） | **91.17%**（37,160 / 40,757） | ≥91.0% | 达成 |
| branches | 81.41%（22,869 / 28,089） | **81.69%**（22,947 / 28,089） | ≥81.6%（≥22,921） | 达成（+78，余量 26） |
| functions | 88.78%（8,210 / 9,247） | **88.83%**（8,215 / 9,247） | 不采用 | — |
| lines | 91.18%（35,753 / 39,210） | **91.31%**（35,804 / 39,210） | 不采用 | — |

- 切片增量：`server/services/post-distribution.ts` 262 → **296 / 307**（+34，未覆盖 45 → 11）；`composables/use-post-editor-voice.ts` 131 → **175 / 195**（+44，未覆盖 64 → 20）。
- 新增用例分布：`server/services/post-distribution.failures.test.ts` 增加 Hexo 同步归一 / Memos 返回值与链接边界 / 并发删除 404 / 更新消息 / 微信策略分类等；`composables/use-post-editor-voice.test.ts` 增加配置回退 / 识别回调模式守卫 / 直连 watcher / 代理 WS 启停与错误回落 / 权限与批处理错误形态 / 卸载清理等。合计全量用例 +41。
- 未覆盖余量 31（11 + 20）为结构性不可达或防御守卫（`ensureDistributionMetadata` 不变量后备、`import.meta.client` 假分支、空样本兜底、未触发的 worklet / 音频上下文分支等），不新增豁免、不放宽阈值。
