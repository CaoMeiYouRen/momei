# 包体预算重定标与 shared chunk 单列预算

第八十七阶段条目 87.1 的事实源：把 86.4.2 的 MDI CSS 子集化成果落成更紧的配额，并把长期混在异步面里的 shared chunk 单独计量。口径与归因纪律仍以 [性能规范](../../standards/performance.md) §4.1 / §4.1.1 为准，本文只记录本次数值来源、判定依据与回滚方式。

## 1. 结论

| 指标 | 重定标前配额 | 重定标后配额 | 实测（2026-11-27） | 余量 |
| :--- | ---: | ---: | ---: | ---: |
| `coreEntryJs` | 335KB（343,040 B） | **310KB（317,440 B）** | 301,492 B（294.43KiB） | 15,948 B / 5.0% |
| `maxAsyncChunkJs` | 130KB（133,120 B） | **100KB（102,400 B）** | 95,415 B（93.18KiB） | 6,985 B / 6.8% |
| `maxSharedChunkJs` | 无（并入异步面） | **192KB（196,608 B）** | 188,207 B（183.80KiB） | 8,401 B / 4.3% |
| `keyCss` | 62KB（63,488 B） | **16KB（16,384 B）** | 11,170 B（10.91KiB） | 5,214 B / 31.8% |
| `prIncrementJs` | 20KB | 20KB（不变） | 0 B（基线已同步） | — |

`pnpm test:perf:budget:strict` 通过；未触发条目 kill-switch（收紧后无失败项）。

## 2. 数值来源

- 生产构建产物 `.output`（本阶段重新构建，构建耗时 2m03s）；三项 JS 指标来自 `manifest-entry-preload` 口径，CSS 来自入口 `entry.*.css`。
- 重定标前配额取自脚本 `BUDGETS` 与性能规范 §4.1（第七十二阶段卸载批次 + 第七十四 / 八十六阶段实测），本次按实测向下收紧，不向上放宽任何一项。
- 基线文件 `.github/perf/bundle-baseline.json` 的 `metrics` 同步为本次实测值，故 `prIncrementJs` 归零；后续 PR 的增量从本基线起算。

## 3. shared chunk 单列预算的依据

`maxAsyncChunkJs` 的口径排除 shared chunk，因此「被多个模块共用的大包」此前完全没有预算约束。本次实测的最大 shared chunk：

| 项 | 值 |
| :--- | :--- |
| 文件 | `.output/public/_nuxt/C9wCNSJG.js` |
| 体积 | 634,241 B 原始 / **188,207 B gzip** |
| 身份 | markdown-it + markdown-it-anchor 渲染栈（插件与渲染器） |
| 导入方 | 6 个 chunk（含入口 chunk 的依赖清单与路由 chunk 的静态导入） |
| 首屏是否下载 | 否——首页网络轨迹 249 个请求中未出现该 chunk，属按需加载 |

因此它是「不在入口载荷、但被任一异步面途经即下载」的典型形态：单独设 192KB 上限后，共享包继续变大不会再被单路由包的数值掩盖。

## 4. 异步面 Top 贡献者（归因输出）

`bundle-budget-report.json` 现输出 `metrics.topAsyncChunks`（top 5）：

| 文件 | gzip | 说明 |
| :--- | ---: | :--- |
| `qOA2atN42.js` | 95,415 B | 最大异步 chunk（`maxAsyncChunkJs` 判定对象） |
| `DajgJXFC.js` | 17,305 B | 异步面第二 |
| `OJ3r_tfL.js` | 15,622 B | 异步面第三 |
| `jTQfyrez2.js` | 15,103 B | 异步面第四 |
| `BPGeO-vU.js` | 13,028 B | 异步面第五 |

## 5. 观察项（不构成本阶段改动）

- 首页 HTML 含 127 条 `modulepreload`，对应入口载荷 294.43KiB。入口体积的主要构成为应用启动闭包（Nuxt 运行时 + 全局组件 + 插件），进一步收敛需要按需 hydration 或入口拆包预研，已登记为 backlog 长期主线 #8 的下一方向，不在本阶段实施。
- `keyCss` 余量 31.8% 是 MDI 子集化后的结构性结果（全量图标字体 CSS 已删除）。新增图标必须扩充子集 CSS 清单，禁止回退到全量字体。

## 6. 回滚

- 预算回退：同批 revert 脚本 `BUDGETS` 与 `.github/perf/bundle-baseline.json` 的 `metrics`，并恢复性能规范 §4.1 对应段落，无需重新构建。
- 新增的 `maxSharedChunkJsGzipBytes` 为独立检查项，删除该 check 与报告字段即回到旧口径；不涉及产物变更。
