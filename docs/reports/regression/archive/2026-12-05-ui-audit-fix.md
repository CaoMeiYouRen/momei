# 回归窗口归档：2026-12-05 92.5 UI 审计修复

> 返回：[当前回归窗口](../current.md) · [回归归档索引](../archive/index.md)

<!-- regression-window:start:item-close:ui-audit:2026-12-05 -->
## 2026-12-05 92.5 UI 审计修复（人工回填）

- 执行入口: `pnpm lint` / `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` / 定向 `npx vitest run`（article-card、article-content、admin index/posts、article-sponsor、post-history、pages/index）；Playwright 探针（hydration 矩阵、暗色 hero、阅读宽度、空态、表格标题）
- 证据 artifact: `artifacts/ui-audit/REPORT.md`、`fix1-*` / `fix2-*` 截图、`check-hydration-matrix.mjs` 输出
- 结果摘要: **Pass（代码与功能验证）**。2 blocker + 8 warning 全部修复：暗色 hero headline 18.41:1 / eyebrow 8.91:1、浅色强调色文本约 6.17:1、正文 636px（约 72 西文 / 36 中文字符）、热门标签 / 分类空态显示「暂无数据」、390 标题省略、折叠 / 版本选择改 button、编辑器 `100dvh`；首页 light/dark × 390/768/1440 无 hydration mismatch；`pnpm typecheck` 0；`pnpm lint` 0 error（既有 warning 不变）；`pnpm build` EXIT 0；全量 696 文件 / 6,653 例通过（+1 跳过）
- 视觉回归: 本机 `test:visual` 在未改动页面（agreements / comments / external-links / marketing 等）同样全量失败，判定为环境级字体 / 浏览器基线漂移；按项目口径以 CI 为最终裁决，未重采基线
- Review Gate: 92.5.1–92.5.4 逐条修复；阶段文档 R1 Reject → R2 Pass
- 未覆盖边界: `test:visual:parity` 未在本机复跑（同上环境漂移）；CI run `47482954275` 的 Visual Regression 已确认暗色 hero / 阅读宽度变更后的视觉基线与 parity allowlist 全绿

<!-- regression-window:end:item-close:ui-audit:2026-12-05 -->
