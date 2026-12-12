# 包体预算 keyCss 重定标（2026-12-12）

> 来源：Release run `48984325782`（HEAD `88ff52ac`）在 `test:perf:budget:strict` 被 `keyCss 20.02KB > 14KB` 阻断；用户确认按三处联动重定标。规范见 [性能规范 §4.1](../../standards/performance.md#41-jscss-预算)。

## 1. 事实与证据

-   2026-12-12 本地产物（HEAD `88ff52ac`，Nuxt build）：`entry.B_jRgygr.css` 100.67KB raw / 20.70KB gzip；`test:perf:budget:strict` 复算 **keyCss 20.02KB / 14KB**（CI run `48984325782` 同值）。
-   既有漂移：1.7.0 升级记录记载 CI 1.6 master `entry.CHhKxWos.css` 20,380B、1.7.0 20,503B；本轮 20,500B。12-09 的 10.95KB 为当时产物口径，之后入口 CSS 增长已超出 14KB 配额，非本次审计改动引入。
-   其余预算：coreEntryJs 300.73KB / 310KB、maxAsync 94.68KB / 100KB、maxShared 183.82KB / 192KB、prIncrement 6.31KB / 20KB，均通过。

## 2. 决策

-   `keyCssGzipBytes` 14KB → **24KB**（24,576B），相对当前 20,500B 余约 20%，与 14KB 相对 11,170B 的 22% 余量口径一致。
-   其余四项预算不变；不调整 `coreEntryJs` / `maxAsync` / `maxShared` / `prIncrement`。
-   本次重定标只解除发布阻断，不表示入口 CSS 不再治理：增长来源仍按 backlog 长期主线 #8 跟踪，定位后应重新评估收紧。

## 3. 三处联动

-   `scripts/perf/check-bundle-budget.mjs`：`BUDGETS.keyCssGzipBytes = 24 * KB` + 注释。
-   `docs/standards/performance.md` §4.1：表格与关键 CSS 说明。
-   `.github/perf/bundle-baseline.json`：`metrics.keyCssGzipBytes = 20500` + note。
-   本记录为最近一次重定标文档。

## 4. 验证

-   `pnpm test:perf:budget:strict` → Pass（keyCss 20.02KB / 24KB）。
-   `docs:check:*`、`governance:check:index:strict` 与定向单测见提交记录。
-   Release 重新触发后以 CI 回执为准。

## 5. 后续

-   backlog #8：定位入口 CSS 增长来源（caomei-ui 基础层 / 全局 token 桥接 / MDI 子集），评估拆分或收紧。
-   下次预算收紧须重新走三处联动并更新本类型记录，不得机械回落。
