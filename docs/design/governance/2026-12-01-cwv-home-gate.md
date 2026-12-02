# 首页 CWV 门禁真实约束（2026-12-01）

> 对应第八十九阶段 89.3.1：让首页在 CWV 门禁下有真实约束，而不是「门禁存在但对首页近乎失效」。

## 问题

`docs/plan/archive/roadmap.md` 登记的基础线里，首页 LCP 曾被外部统计脚本（`hm.baidu.com`）不可达主导到 13.9s 量级，导致：

- 绝对上限按 `max(固定上限, 基线 × 1.5)` 放大后，首页 LCP 上限被抬到 20.9s，等于不设防；
- 相对回归判定同样以这个环境水位为参照，真实回归会被噪声淹没。

## 处置

1. **登记环境豁免**：`CWV_ENVIRONMENT_EXEMPTIONS.home` 豁免 `lcp` / `cls` / `tbt` 三项的绝对与相对判定，理由写进代码常量（外链不可达主导水位）。
2. **用 Lighthouse `performance` 分类分数补真实约束**：门禁新增 `performance` 判定——
   - 绝对下限：全局 40，首页豁免下限 35（低于即视为灾难性退化）；
   - 相对回归：相对登记基线下降超过 25% 且跌幅 > 8 分才判红。
   分数由同一份 Lighthouse 报告给出，不依赖外部脚本可达性；首页从 43 → 20 这类退化会被拦下。
3. **纯函数默认不启用豁免**：`evaluateCwvGate(report, baseline, limits, exemptions = {})`，豁免由 CLI 显式传入，避免单测默认继承生产豁免而失去判别力。

## 实测

- 本批只采用「环境豁免 + performance 分数」路径，**未重采** `.github/perf/cwv-baseline*.json`（仍是 2026-11-27 登记值，首页 LCP 约 13.9s 水位）。
- 桌面门禁在收口前重跑 **PASS**（首页 Perf=59 / LCP 2.42s，日志 `artifacts/review-gate/2026-12-02-phase89-close-cwv.log`）；随后同一脚本在共享主机负载下 TBT 在 0–348ms 波动，对 6.5ms 的旧基线会触发比例回归，属于「旧基线不可比」而非应用回归——门禁现已改为「基线低于 CLS 0.02 / TBT 100ms 时只用绝对上限」。
- 移动门禁本机 TBT 在 302–1,955ms 波动（4× CPU 降速 + 共享主机负载），最近一次因 `article-detail` TBT 1,033ms 超绝对上限 800ms 失败；结论以 CI 空闲 runner 为准，日志 `artifacts/review-gate/2026-12-01-phase89-item6-cwv-mobile.log` 保留原始结果，不作为应用回归判断。
- 新增 6 例门禁单测：首页豁免后仅看分数、分数跌破下限判红、performance 相对下滑判红、非豁免页面缺分数按缺失处理。

## 本机环境与验证边界

- **TBT / CLS 抖动**：门禁对「基线过小」的情况跳过比例判定（基线 CLS < 0.02 或 TBT < 100ms 时只用绝对上限）。本机共享主机负载下桌面 TBT 在 0–350ms 间波动、移动 TBT 在 302–1,955ms 间波动，对接近 0 的旧基线用比例判定会把噪声判成回归。当前 11-27 基线中非首页页面的 TBT/CLS 多低于该门槛，桌面侧相对回归实际不生效，仅绝对上限兜底。
- **移动门禁**：本机 TBT 在 302–1,955ms 间随共享主机负载波动，可能失败；`regression-weekly.yml` 已把桌面与移动两条 `--assert` 都接入 CI。首次 CI 运行（run `46808821755`）**PASS**：5 页面，移动首页 Perf=77 / TBT 84ms，其余页面 Perf 88–95 / TBT 91–130ms。
- **基线**：本批按「二选一」采用「首页环境豁免 + performance 分数门禁」，未重采基线；`performance` 下限对现有登记基线即可生效；`lcp` / `cls` / `tbt` 的相对规则在小基线下不生效（只保留绝对上限），见上文抖动说明。

## 临时目录污染的根因与修复

- 现象：仓库根出现以盘符开头的 Windows 用户临时目录（盘符 + `Users` + `AppData` + `Local` + `lighthouse.随机串` 的层级；每页每次运行一个 Chrome profile）。
- 根因：`chrome-launcher` 用 `is-wsl` 判断环境；在「WSL 内核 + 非容器」的 Linux 里 `is-wsl` 为 true，它把 tmpdir 转成盘符开头的 Windows 用户目录路径交给 Chrome，而 Linux 下反斜杠是合法文件名字符 → 目录落在 `cwd`。
- 修复：`scripts/perf/lhci-posix-tmp.cjs` 作为 `NODE_OPTIONS=--require` 预载，把 `is-wsl` 强制为 `false`，lhci 子进程改走 Linux 的 `mktemp -d`；脚本运行前后调用 `cleanupWindowsTempArtifacts()` 清理历史遗留，并在单测中锁定「只删 Windows 风格目录」。
- 验证：① 预载单测断言 `chrome-launcher`（lighthouse 实际使用的版本）在预载下 `getPlatform() === 'linux'`；② 修复后运行中抽查与运行结束后的清理结果均为 0 个该类目录。

## 边界

- 豁免只针对首页的三个运行时指标；其它路由规则不变。
- `performance` 分数按 Lighthouse 同一次采集，不再额外跑一轮；分数波动本身由 25% + 8 分双阈值吸收。
- 35 分下限只拦截灾难性坍塌；识别 13.9s 量级 LCP 退化依赖重采后的相对回归，若日后外链再次不可达，应重采而不是放宽门禁。
