# 回归窗口归档：2026-12-02 发版前周期性回归

> 返回：[当前回归窗口](../current.md) · [回归归档索引](../archive/index.md)

<!-- regression-window:start:periodic-regression:pre-release:2026-12-02 -->
## 2026-12-02 发版前周期性回归（人工回填，修正自动回填）

- 执行入口: `pnpm regression:pre-release`（首跑 E2E 因本机 3001 端口占用失败）→ `E2E_PORT=3101 E2E_INSTALLATION_PORT=3102` 复跑
- 证据 artifact: `../../../artifacts/review-gate/2026-12-02-pre-release-regression.md` / `.json`、`2026-12-02-prerelease.log`
- 结果摘要: **Pass**。`release:check:full` 13/14 项通过（lint / lint:i18n / lint:css / lint:md / i18n:audit:missing / typecheck / docs×4 / security×2 / test）；E2E 首跑因 `EADDRINUSE 3001` 整体失败，改用 3101/3102 后 `playwright test --retries=2` **exit 0**（302 passed / 1 flaky / 58 skipped，flaky 为商用缩略图可见性时序，隔离复跑通过）
- 已执行验证: test=353.7s；typecheck=61.1s；`test:perf:budget:strict` Pass（coreEntryJs 294.52/310KB、keyCss 10.91/14KB）；`duplicate-code:check` 0.31%（37/545）Pass
- 回归窗口: 按本条记录前窗口 8 条计，最旧 2026-11-24 窗口已迁入 `archive/2026-11-24-phase83-close.md`
- Review Gate: `Pass`（残留仅本机端口占用与 E2E 时序 flake，CI 为最终裁决）
- 未覆盖边界: 移动 CWV 以 weekly CI 裁决；图表 / 富文本组件替换评估转 backlog #12

<!-- regression-window:end:periodic-regression:pre-release:2026-12-02 -->
