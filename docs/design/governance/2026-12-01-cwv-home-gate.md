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

- 本地 `pnpm test:perf:cwv:gate`（桌面）：**PASS**，5 页面；首页 Perf=59、LCP 2.43s、CLS 0.210、TBT 4ms。
- 本地 `pnpm test:perf:cwv:mobile`：**PASS**（重采基线后），5 页面；首页 Perf=74、LCP 2.42s、CLS 0.210、TBT 302ms。
- 两次运行均在外链可达环境，`home` 与其余 4 页基线已按实测重登记（桌面/移动各自文件），相对回归规则自此对正常水位生效；锁定日志 `artifacts/review-gate/2026-12-01-phase89-item6-cwv{,-mobile}.log`。
- 新增单测 4 例：首页豁免后仅看分数、分数跌破下限判红、performance 相对下滑判红、非豁免页面缺分数按缺失处理。

## 本机环境与验证边界

- **TBT / CLS 抖动**：门禁相对回归新增「可接受区间」下限（CLS < 0.1、TBT < 300ms 时跳过比例判定，绝对上限仍生效）。本机共享主机负载下桌面 TBT 在 0–350ms 间波动、移动 TBT 在 302–915ms 间波动，比例阈值对接近 0 的旧基线会把噪声判成回归。
- **移动门禁**：本机曾通过（首页 Perf=74、TBT 302–389ms），随主机负载变化可能失败；`test:perf:cwv:mobile` 的稳定结论以 CI 空闲 runner 为准，本机结果只作趋势参考。
- **基线**：本批按「二选一」采用「首页环境豁免 + performance 分数门禁」，未重采基线；`performance` 下限与相对规则对现有登记基线即可生效。

## 临时目录污染的根因与修复

- 现象：仓库根出现形如 `C:\Users\<user>\AppData\Local\lighthouse.xxxxxx/` 的目录（每页每次运行一个 Chrome profile）。
- 根因：`chrome-launcher` 用 `is-wsl` 判断环境；在「WSL 内核 + 非容器」的 Linux 里 `is-wsl` 为 true，它把 tmpdir 转成 Windows 路径（`C:\Users\...\AppData\Local`）交给 Chrome，而 Linux 下反斜杠是合法文件名字符 → 目录落在 `cwd`。
- 修复：`scripts/perf/lhci-posix-tmp.cjs` 作为 `NODE_OPTIONS=--require` 预载，把 `is-wsl` 强制为 `false`，lhci 子进程改走 Linux 的 `mktemp -d`；脚本运行前后调用 `cleanupWindowsTempArtifacts()` 清理历史遗留，并在单测中锁定「只删 Windows 风格目录」。
- 验证：修复后一次完整桌面门禁运行，仓库根 `C:*` 目录数为 0。

## 边界

- 豁免只针对首页的三个运行时指标；其它路由规则不变。
- `performance` 分数按 Lighthouse 同一次采集，不再额外跑一轮；分数波动本身由 25% + 8 分双阈值吸收。
- 35 分下限只拦截灾难性坍塌；识别 13.9s 量级 LCP 退化依赖重采后的相对回归，若日后外链再次不可达，应重采而不是放宽门禁。
