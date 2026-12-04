# 分支覆盖率第三十批：基线与模块选择（2026-12-05）

> 承接第九十二阶段 92.3（branches **80.31% → ≥80.6%** 或 functions **≥88.3%**）。
> 本文只记录基线、候选模块与断言计划；最终覆盖率以干净全量 `pnpm test:coverage` 或 CI 为准。

## 1. 基线（2026-12-03 91.3 收口）

- branches **80.31%**（`22,453 / 27,956`）
- functions **87.80%**（`8,198 / 9,337`）
- statements **90.34%**（`36,674 / 40,594`）
- lines **90.48%**（`35,342 / 39,058`）
- 干净全量 696 文件 / 6,648 例（+1 跳过）EXIT 0
- 复算产物：`coverage/coverage-final.json`（2026-12-03 23:45 快照），未覆盖分支合计 **5,503**

目标：branches ≥ **80.6%**（约 +80 分支）或 functions ≥ **88.3%**（约 +47 函数）；statements 不低于 **90.34%**。

## 2. 候选模块（按未覆盖分支数）

| 模块 | 未覆盖分支 | 未覆盖函数 | 选择理由 |
| :--- | ---: | ---: | :--- |
| `server/api/posts/[id]/tts-metadata.put.ts` | 54 | 0 | 错误分支 / 回退路径集中，API 测试可控 |
| `server/database/index.ts` | 45 | 1 | 数据库类型与环境组合分支 |
| `server/services/ai/usage-alerts.ts` | 42 | 0 | 阈值 / 失败窗口 / 去重排序分支 |
| `scripts/security/security-alert-gate-policy.mjs` | 47 | 1 | 归一化与 exception 边界，纯函数易测 |
| `scripts/docs/check-planning-docs.mjs` | 37 | 0 | Markdown 结构边界，fixture 可控 |
| `scripts/ci/workflow-precheck.mjs` | 41 | 8 | 预检分支与子进程失败路径 |

## 3. 已推进（2026-12-05，本批）

| 模块 | 未覆盖分支（前 → 后） | 增量 | 用例 |
| :--- | :--- | ---: | :--- |
| `tts-metadata.put.ts` | 54 → **25** | +29 | 缺失 post / 403 / 404 / 失败未带 taskId / 完成未带 audioUrl / payload 与 result 非法 JSON / providerUsage 非法 / options 保留 |
| `security-alert-gate-policy.mjs` | 47 → **42** | +5 | 严重级归一化、dependabot / code-scanning 默认值、audit 映射、exception 边界 |
| `usage-alerts.ts` | 42 → **39** | +3 | 阈值设置非法 JSON、策略 JSON 非法、失败窗口外 |

**累计 +37 分支**；距 +80 目标尚差约 43。

## 4. 下一批断言计划

1. `server/database/index.ts`：数据库类型 / URL 解析 / SSL 与同步开关组合，优先纯函数分支。
2. `scripts/docs/check-planning-docs.mjs`：缺 marker、表格列数不符、勾选行与 fenced block 边界、`todo` 分片索引缺失。
3. `scripts/ci/workflow-precheck.mjs`：命令失败、超时、缺失文件与 warning 聚合。
4. `server/services/post-distribution.ts`：分发目标缺失 / 失败重试 / 跳过原因。

约束：失败 / 边界优先；不新增 `.skip`；不滥用 `c8 ignore`；每批保留前后未覆盖分支数与定向测试命令。

## 5. 风险与裁决

- 本机 coverage 存在并发 flake（`virtual:intlify-i18n`、`pages/submit` 等），定向覆盖率只作模块内增量参考。
- 最终是否达到 80.6% 以 CI 干净全量或本地「清缓存 + 串行」全量为准；未达按 92.3 kill-switch 保留 80.31% 并把剩余量退回 backlog #1。

## 6. 全量复算（2026-12-05）

- 干净全量：**700 文件 / 6,695 例通过（+1 跳过）EXIT 0**
- branches **80.68%**（`22,622 / 28,036`）—— 达到 ≥80.6% 目标
- functions **87.97%**（`8,284 / 9,416`）—— 未达 88.3%，按「二选一」不构成阻塞
- statements **90.54%**（`36,889 / 40,743`）—— 高于 90.34% 底线
- lines **90.68%**（`35,545 / 39,196`）

本批新增用例：`canvas-nest-effect` 37/37 分支、`detail-metric` 5/5、`admin-list-shell` 4/4、`theme-color-field` 6/6（后者为全量快照后的额外余量），叠加 tts / 安全告警 / 用量告警的首批增量，分支覆盖由 80.31% 提升到 80.68%。

> 说明：全量快照包含 `tts-metadata` / 安全告警 / 用量告警 / canvas-nest / detail-metric / admin-list-shell 的补测；`theme-color-field` 在快照启动后加入，属额外余量。
