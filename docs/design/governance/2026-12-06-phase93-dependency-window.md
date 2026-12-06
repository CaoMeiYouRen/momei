# 第九十三阶段 93.1 依赖窗口与 caomei-ui 1.6.0 升级记录

> 记录日期：2026-12-06。范围：93.1.1（`caomei-ui` `1.4.0 → ^1.6.0` 升级与视觉复核）与 93.1.2（依赖窗口与安全告警处置）。

## 升级结论

- `caomei-ui` 由 `^1.4.0` 升至 `^1.6.0`，锁文件解析 `1.6.0`；传递升级 `reka-ui 2.11.0 → 2.12.0`，新增 `qrcode` / `embla-carousel` / `@formkit/drag-and-drop` 等依赖，均由上游直接依赖引入。
- 消费方适配：
  - `CaomeiRichTextEditor` 按 1.6.0 升级指南显式注入内核 `{ MdEditor, config }` 并引入 `md-editor-v3/lib/style.css`；未注入时浏览器构建会落到「内核不可用」占位。
  - `DatePicker` 默认宽度收敛为内容档位，广告活动弹窗与通知投递日志筛选恢复 `--caomei-date-picker-max-width: 100%`，实测宽度分别为 240px（字段列宽）与 426px（网格列宽），明暗截图见 `artifacts/review-gate/2026-12-06-phase93-datepicker-*.png`。
  - 移除项目侧全局 `.caomei-tooltip-text { vertical-align: top }`：1.5.0 起上游已在 `CaomeiDataTable` 内部处理表格文本盒顶对齐。
- 视觉复核：本机 `test:visual` 的 25 条基线在**未升级的 HEAD（1.4.0）** 同样失败（同环境文本渲染差异，HEAD 53,846 px vs 升级后 53,917 px），判定为基线环境漂移而非 93.1 引入；以「HEAD 构建 vs 升级后构建」同环境实拍逐页对比，全部页面差异合计 14,276 px（约 0.03%），集中在按钮行高与窄屏编辑器右侧裁切区，符合 1.6.0 发布说明。最终以 CI Visual Regression 为裁决（与 92.5 记录口径一致）。
- 包体：`test:perf:budget:strict` Pass（`coreEntryJs` 299.38 / 310KB、`maxAsync` 94.49 / 100KB、`maxShared` 183.79 / 192KB、`keyCss` 10.94 / 14KB）。

## 依赖窗口处置

| 告警 | 级别 | 处置 | 结论 |
| :--- | :--- | :--- | :--- |
| issue #1139（`@intlify/*` / `vue-i18n` GHSA-9qc3-h48f-7h96） | high | 已由 `d8080342` 升级 `vue-i18n 11.4.25`（≥11.4.19）修复 | issue 已于 2026-12-06 关闭 |
| 某 Dependabot alert 300（`glob` GHSA-c6wh-w8c3-cv3g） | medium | 保留；受影响实例仅 `glob 7.2.3`（`commitizen@4` 与 `@lhci/cli → chrome-launcher → rimraf@3`，均为 devDependencies）；7.x 无补丁，父链声明 `^7` 无法在不破坏 API 的前提下升级到 14.x | 受控接受：仅开发 / CI 工具链，不进入生产运行时，不处理不可信 root/cwd；待父链升级后移除 |
| Dependabot alert 297（`terser` GHSA-6jpm-p5cq-9q44） | medium | `pnpm-workspace.yaml` 增加 `terser: ^5.51.3`，锁文件解析 `5.51.4` | 已修复，push 后告警关闭 |
| Dependabot alert 298（`node-forge` GHSA-w73w-hhm4-q25p） | low | 下限由 `^1.4.2` 抬到 `^1.4.4`，锁文件解析 `1.4.4` | 已修复，push 后告警关闭 |

## PR #1142（glob 14 → 15）评估

- 全部业务检查通过（Unit / Coverage / CLI / Build / E2E / Visual 等），仅 `Dependabot Major Guard` 按大版本守卫预期失败；PR 保持 draft。
- 消费面仅 `packages/cli/src/parser.ts` 的 `await glob(pattern, { ignore, absolute })`，属于 glob 9+ 稳定 API；CLI Test 已通过。
- 父链不受影响：`js-beautify` / `mjml-cli` / `workbox-build` / `zhlint` / `@lint-md/cli` / `@intlify/*` / `@vercel/nft` 均按父级定向 override 固定在 `^14.0.6`；`rimraf@3` 与 `commitizen` 仍走 `glob 7`。
- 处置：保留 draft，等待项目所有者按大版本迁移窗口审批后合并；本次不以自有提交重复该升级。

## 验证

- `pnpm security:alerts`：Pass（open 3 / high+ blocking 0；allowlist 无过期）。
- `pnpm security:audit-deps`：Pass（high+ relevant 0）。
- `pnpm lint` / `pnpm typecheck` / `pnpm build` / `test:perf:budget:strict` 通过；定向 `campaigns.test.ts` 11 例、编辑器视觉 3 例通过。
