# 包体预算 keyCss 重定标（2026-12-17）

> 来源：Release run `50048013712`（HEAD `6fa0a5ab`）在 `test:perf:budget:strict` 被 `keyCss 27.32KB > 24KB` 阻断（`Publish Docker Image` 已成功，回归门禁失败）。规范见 [性能规范 §4.1](../../standards/performance.md#41-jscss-预算)。

## 1. 事实与证据

-   2026-12-17 本地产物（`6fa0a5ab`，Nuxt build）：`entry.Y0n4SyHB.css` 162,004 B raw / 27,973 B gzip；`test:perf:budget:strict` 复算 **keyCss 27.32KB / 24KB**。
-   新旧 CI 产物对照（旧：run `49973676473` HEAD `51ba8d45` 的 `nuxt-output` artifact；新：同一依赖升级后的本地产物）：
    - CSS 文件数 111 → 94；全部 CSS 合计 gzip **133,287 B → 127,011 B（−6,276 B）**。
    - 入口 `entry.*.css` gzip 20,479 B → 27,973 B（+7,494 B）；原因是 `app-footer` / `app-search` / `button` / `dialog` / `drawer` / `popover-trigger` / `tooltip-trigger` / `internal-icons` / `theme` 等共享组件 CSS 由独立 chunk 合并进入口样式。这些样式原本在入口预加载列表（`entry.styles`）中，旧 `keyCss` 只统计最大 `entry.*.css` 文件，未计入同页预加载的独立样式文件；合并后入口样式更接近首屏实际 CSS 字节。
    - 其余预算：coreEntryJs **308,618 B → 262,135 B**（−46,483 B）、maxAsync 97,467 B → 97,294 B、maxShared 188,310 B → 194,388 B（仍低于 192KB 配额，换算 189.83KB），prIncrement −38.43KB。
-   归因：`7b4dca06` 依赖升级（Nuxt 4.6.4 → 4.7.1、Vite 8.1.7 → 8.4.4、Rolldown 1.2.16 → 1.5.0）带来的 chunk/CSS 归属与内联优化，非应用新增样式；总 CSS 与首屏 JS 均下降。

## 2. 决策

-   `keyCssGzipBytes` 24KB → **32KB**（32,768 B），相对当前 27,973 B 余约 17.1%，与 2026-12-12 重定标（20,500 B / 24KB，余约 19.9%）口径一致。
-   其余四项预算不变；不调整 `coreEntryJs` / `maxAsync` / `maxShared` / `prIncrement`。
-   本次重定标解除 Release 阻断，不表示入口 CSS 不再治理：后续若稳定在 27–28KB，应评估新语义下是否按实收紧；入口 CSS 组成归因见 §1。

## 3. 三处联动

-   `scripts/perf/check-bundle-budget.mjs`：`BUDGETS.keyCssGzipBytes = 32 * KB` + 注释。
-   `docs/standards/performance.md` §4.1：首屏关键 CSS 配额与关键 CSS 说明。
-   `.github/perf/bundle-baseline.json`：`metrics.keyCssGzipBytes = 27973` + note 追加。
-   本记录为最近一次重定标文档。

## 4. 验证

-   `pnpm test:perf:budget:strict` → Pass（keyCss 27.32KB / 32KB；其余四项通过）。
-   `pnpm docs:check:*` / `governance:check:index:strict` 与定向单测见提交记录。
-   Release 重新触发后以 CI 回执为准。

## 5. 后续

-   观察 Vite / Rolldown 后续版本的 CSS 归属策略；若下游恢复独立 CSS chunk 或提供更细的入口 CSS 统计，应重新评估并收紧配额，不得机械回落。
-   下次预算收紧须重新走三处联动并更新本类型记录。
