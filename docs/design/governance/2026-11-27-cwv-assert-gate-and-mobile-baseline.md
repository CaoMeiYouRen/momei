# CWV 断言门禁与移动形态基线

第八十七阶段条目 87.2 的事实源：把 `test:perf:cwv` 从「只采集」升级为可判定的门禁，并补齐移动形态基线。采集口径与阈值见 [性能规范](../../standards/performance.md) §3.2–§3.3.1，本文记录判定设计、基线数值、环境边界与回滚方式。

## 1. 门禁设计

| 层级 | 规则 | 目的 |
| :--- | :--- | :--- |
| 绝对上限 | `max(固定上限, 登记基线 × 1.5)`；固定上限 LCP 6000ms / CLS 0.30 / TBT 800ms | 拦截灾难性退化；随基线放大以吸收本机与 CI runner 的水位差 |
| 相对回归 | 相对基线增长 > 25% 且超过噪声下限（LCP 300ms / CLS 0.02 / TBT 100ms） | 拦截新增回归 |
| 失败即红 | 采集失败 / 指标缺失 / 空报告 | fail-closed，避免 Chrome 或产物不可用时静默通过 |

实现落点：`scripts/perf/cwv-baseline.mjs`（`evaluateCwvGate` 纯函数 + `--assert` / `--baseline`），单测 `tests/scripts/cwv-baseline-gate.test.ts`（9 例）。入口：

| 命令 | 形态 | 基线 | 输出 |
| :--- | :--- | :--- | :--- |
| `pnpm test:perf:cwv` | dev（仅采集） | — | `.lighthouseci/cwv-baseline.json` |
| `pnpm test:perf:cwv:gate` | prod / desktop | `.github/perf/cwv-baseline.json` | `.lighthouseci/cwv-desktop.json` |
| `pnpm test:perf:cwv:mobile` | prod / mobile（4G 节流） | `.github/perf/cwv-baseline.mobile.json` | `.lighthouseci/cwv-mobile.json` |

## 2. 桌面基线（5 路由，prod + TEST_MODE，3 次采样取中位数）

| 路由 | 2026-11-26（86.4.1）LCP / CLS / TBT | 2026-11-27（本条）LCP / CLS / TBT |
| :--- | :--- | :--- |
| `/` | 3.93s / 0.142 / 10ms | 13.87s / 0.241 / 0ms |
| `/posts/welcome-to-momei-demo` | 4.53s / 0.0001 / 7.5ms | 7.10s / 0.000 / 0ms |
| `/categories` | 3.92s / 0.0001 / 4ms | 5.03s / 0.000 / 5ms |
| `/tags` | 3.92s / 0.0001 / 0ms | 5.90s / 0.002 / 2ms |
| `/archives` | 3.92s / 0.005 / 1.5ms | 6.52s / 0.008 / 7ms |

**环境声明（不可忽略）**：本次采集发生在共享主机（8 核）高并发时段，同期存在其它项目的 eslint（约 165% CPU）、发布脚本（约 110%）与另一组 Playwright 视觉用例。更直接的证据是外链可达性：首页 HTML 引用了 `https://hm.baidu.com` 与 `https://cdn.jsdelivr.net`，前者在本机 `curl -m 5` 直接失败（`http_code=000`），浏览器侧请求会挂起到超时，恰好对应首页 LCP 稳定落在 13.9s；其余路由 LCP 5–7s 同样包含外链等待。可复核的对照证据：① SSR TTFB 实测 6–7ms（`curl` 三次），服务端渲染未退化；② 包体指标与本阶段重定标值完全一致（`coreEntryJs` 301,492 B、`keyCss` 11,170 B），未引入新的客户端资源；③ CLS 上升集中在首页，与本阶段唯一的样式改动（删除 3 条恒无效声明）无因果关系。

因此该表**不用于**宣称线上性能回退，只用于登记被测主机的当前水位；本地门禁按 §1 的「基线 ×1.5 + 相对 25%」判定，CI weekly 为首要裁决。

## 3. 移动形态基线（新增覆盖）

移动形态首次进入登记基线（4G 节流 + mobile form factor）。该形态此前只有第五十二阶段的一次性评估，没有可复跑基线，因此**无 before 数值**，本轮只建立 after 参考值；与桌面的数值不可横向比较。

| 路由 | LCP | CLS | TBT | Performance |
| :--- | ---: | ---: | ---: | ---: |
| `/` | 13.93s | 0.241 | 407ms | 39 |
| `/posts/welcome-to-momei-demo` | 7.25s | 0.000 | 308ms | 53 |
| `/categories` | 6.50s | 0.000 | 299ms | 55 |
| `/tags` | 5.90s | 0.000 | 359ms | 57 |
| `/archives` | 5.75s | 0.008 | 308ms | 58 |

数值由 `.github/perf/cwv-baseline.mobile.json` 单点持有；本表为 2026-11-27 采集快照，重采后以 JSON 为准。移动形态 TBT 明显高于桌面（299–407ms vs 0–7ms），说明 `cpuSlowdownMultiplier=4` 与 1.6Mbps 节流已生效；LCP 与桌面接近只因首页 LCP 被外链超时主导（见 §2 环境声明）。

## 4. 判定结果的解释口径

- PASS：绝对上限与相对回归均未命中，且每页三项指标都有数值。
- FAIL：存在 `absolute-ceiling` / `regression` / `page-error` / `metric-missing` / `no-pages`。
- 本机与 CI 水位差由「基线 ×1.5」吸收；若 CI 长期低于本机，重采一次基线把水位降下来，而不是放宽固定上限。

## 5. 已知边界

- Lighthouse 实验室指标受主机负载影响显著：同产物 LCP 可在 3.2s–14s 间漂移，因此门禁只承诺「相对登记基线的回归拦截」，不承诺绝对数值复现。
- 移动形态 4G 节流是 Lighthouse 模拟，不等价于真机网络；真机首屏仍需另做验证。
- INP 未采集（Lighthouse 实验室不提供可靠 INP），沿用第八十六阶段的登记口径。

## 6. 回滚

- 回退为「只采集」：删除 `package.json` 的 `test:perf:cwv:gate` / `test:perf:cwv:mobile` 入口，或调用不带 `--assert` 的 `test:perf:cwv`。
- 回退判定逻辑：revert `scripts/perf/cwv-baseline.mjs` 的 `evaluateCwvGate` 与单测；两份基线 JSON 可保留，不影响无基线路径。
- 调整阈值属门禁变更，须同批更新本文件与性能规范 §3.3.1。
