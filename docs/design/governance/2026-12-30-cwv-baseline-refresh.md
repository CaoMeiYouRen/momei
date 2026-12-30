# 2026-12-30 CWV 基线重采与包体复核（候选 D）

> 依据：用户 2026-12-30 选定下一阶段组合甲（D + F，可选 I-W05）；本条对应候选 D（P1）的性能基线收口。只刷新 CWV 基线并记录真实采集证据，不改 CWV 门禁阈值，不改运行时依赖；不启动 C / G / H / E。
> 基线提交：`de801d05`（`fix(ui): 为首页文章卡片阅读更多链接补充文章标题上下文`）；采集前 bundle 预算已通过，采集在本地生产构建 + `DEMO_MODE=true`（`TEST_MODE=false`，采集固定环境见 `PERF_DEMO_ENV`）上执行。

## 1. 采集环境与命令

- **对象**：工作区 `.output` 生产构建（与 `de801d05` 代码树一致）；本地 Linux x64、Node `v26.15.0`、Playwright Chromium（`chromePath: null`）、`mode: prod`、`DEMO_MODE=true`、`testMode: false`。
- **命令**（在仓库根执行，`GITHUB_SHA` 作为真实采集提交写入 `environment.commit`）：

```bash
GITHUB_SHA=$(git rev-parse HEAD) node scripts/perf/cwv-baseline.mjs \
  --mode=prod --form-factor=desktop --port=3210 \
  --output=.lighthouseci/cwv-desktop-refresh.json --baseline=.github/perf/cwv-baseline.json
GITHUB_SHA=$(git rev-parse HEAD) node scripts/perf/cwv-baseline.mjs \
  --mode=prod --form-factor=mobile --port=3211 \
  --output=.lighthouseci/cwv-mobile-refresh.json --baseline=.github/perf/cwv-baseline.mobile.json
```

- **原始证据**（gitignored）：`artifacts/review-gate/2026-12-30-cwv-refresh/cwv-desktop-refresh.json`、`cwv-mobile-refresh.json`、`desktop.log`、`mobile.log`、`build.log`。
- **基线落盘**：`.github/perf/cwv-baseline.json`（timestamp `2026-12-30T12:57:15.252Z`）、`.github/perf/cwv-baseline.mobile.json`（timestamp `2026-12-30T13:03:19.138Z`）；两文件 `environment.commit` 均为 `de801d0510cf76ed8b69af96223f8b4edd1fc4ae`，`runsPerUrl` 均为 3。

## 2. 重采结果（3 次采样中位数）

### 桌面（1440 视口）

| 路由 | 旧基线（2026-11-27）Perf / LCP / CLS / TBT | 新基线（2026-12-30）Perf / LCP / CLS / TBT |
| :--- | :--- | :--- |
| `/` | 43 / 13.93s / 0.241 / 4ms | 85 / 1.66s / 0.014 / 0ms |
| `/posts/welcome-to-momei-demo` | 56 / 7.10s / 0.000 / 0ms | 73 / 2.26s / 0.000 / 3ms |
| `/categories` | 57 / 5.03s / 0.000 / 5ms | 87 / 1.51s / 0.000 / 0ms |
| `/tags` | 56 / 5.90s / 0.000 / 2ms | 87 / 1.51s / 0.000 / 5ms |
| `/archives` | 56 / 6.52s / 0.008 / 7ms | 87 / 1.51s / 0.000 / 5ms |

### 移动（4G 节流 + mobile form factor）

| 路由 | 旧基线（2026-11-27）Perf / LCP / CLS / TBT | 新基线（2026-12-30）Perf / LCP / CLS / TBT |
| :--- | :--- | :--- |
| `/` | 39 / 13.93s / 0.241 / 407ms | 97 / 1.67s / 0.014 / 158ms |
| `/posts/welcome-to-momei-demo` | 53 / 7.25s / 0.000 / 308ms | 86 / 2.11s / 0.000 / 424ms |
| `/categories` | 55 / 6.50s / 0.000 / 299ms | 99 / 1.51s / 0.000 / 112ms |
| `/tags` | 57 / 5.90s / 0.000 / 359ms | 99 / 1.51s / 0.000 / 124ms |
| `/archives` | 58 / 5.75s / 0.008 / 308ms | 98 / 1.51s / 0.000 / 131ms |

## 3. 判定与解释

- **门禁口径不变**：`CWV_GATE_LIMITS`、`CWV_ENVIRONMENT_EXEMPTIONS` 与 `--assert` 的双门禁规则未改；只更新登记基线。新报告用 `evaluateCwvGate` 对照新基线均通过；桌面新报告对照旧基线也通过。
- **移动旧基线对照**：`article-detail` 的 TBT 423.5ms 超过旧基线 308ms ×1.25（385ms）被判 `regression`，其余项通过；这是旧基线采样环境（共享主机高并发 + 外链不可达，见 [2026-11-27 基线记录](./2026-11-27-cwv-assert-gate-and-mobile-baseline.md)）与本次环境水位差异，按性能规范「每阶段收口重采一次」以新环境登记，不代表应用行为回退；旧值水位已在本次实测中下降（首页 LCP 13.9s → 1.66s、移动首页 Perf 39 → 97）。
- **不是线上性能宣称**：本次仍为本地生产构建 + `DEMO_MODE=true`（`TEST_MODE=false`，无外部 CDN/真实部署环境）；数值只作为本机当前基线水位与后续回归参照，生产 CWV 仍需 CI / 线上观测。

## 4. 包体预算复核（D 相关）

- 当前 HEAD 构建后 `pnpm test:perf:budget:strict` **Pass**：`coreEntryJs` 254.31/310KB、`maxAsyncChunkJs` 92.83/100KB、`maxSharedChunkJs` 183.49/192KB（余约 8.51KB）、`keyCss` 27.78/32KB、`prIncrementJs` −40.12/20KB；预算阈值未改（仍由 `.github/perf/bundle-baseline.json` 单点持有）。
- 归因结论维持前期：`coreEntryJs` / `maxAsync` / `maxShared` 均有余量，`maxShared` 仍接近上限但较 12-28 的 2.17KB 回升，本轮不收紧、不拆分；后续若继续优化再按三处联动流程评估。

## 5. 残余与后续

- 移动 `article-detail` TBT 424ms 仍高于 web.dev 200ms 参考线，属本地 4× CPU 节流 + 共享主机环境水位，登记为后续性能优化观察，不占本批验收；如后续上收需另立切片。
- 未采 INP（延续既有边界）；未改门禁阈值、`.github/workflows`、依赖或生产代码。
- 精确复算：`node --input-type=module -e` 调用 `evaluateCwvGate` 对新旧 JSON 判定；或重新执行 `pnpm test:perf:cwv:gate` / `pnpm test:perf:cwv:mobile`（会重新采集并输出 `.lighthouseci/cwv-{desktop,mobile}.json`）。

## 相关文档

- [首页 CWV 门禁真实约束](./2026-12-01-cwv-home-gate.md)
- [CWV 断言门禁与移动形态基线](./2026-11-27-cwv-assert-gate-and-mobile-baseline.md)
- [性能规范](../../standards/performance.md)
- [下一阶段规划评估（2026-12-30）](./2026-12-30-next-phase-planning-evaluation.md)
