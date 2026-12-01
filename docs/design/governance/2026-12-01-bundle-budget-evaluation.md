# 包体二次收紧评估（2026-12-01）

> 对应第八十九阶段 89.3.2：评估 `coreEntryJs` 310 → 300KB、`keyCss` 16 → 14KB 的可行性，以实测为准。

## 实测（2026-12-01，`pnpm build` 后 `pnpm test:perf:budget:strict`）

| 指标 | 实测 | 现配额 | 余量（现配额） | 拟收紧 | 余量（拟收紧） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `coreEntryJs` | 301,586 B（294.52 KiB） | 310KB（317,440 B） | 15,854 B / 5.0% | 300KB（307,200 B） | **5,614 B / 1.86%** |
| `keyCss` | 11,170 B（10.91 KiB） | 16KB（16,384 B） | 5,214 B / 31.8% | 14KB（14,336 B） | 3,166 B / **22.1%** |
| `maxAsyncChunkJs` | 95,415 B（93.18 KiB） | 100KB | 7,025 B / 6.9% | 不变 | — |
| `maxSharedChunkJs` | 188,207 B（183.80 KiB） | 192KB | 3,481 B / 1.8% | 不变 | — |

## 结论

1. **`keyCss` 16 → 14KB：收紧**。实测 11,170 B，余量 22%，高于本项目「按实测留 4–7% 余量」的政策线且远离抖动带；入口 CSS 只有基础层与全局 token 桥接，新增样式会先落在路由 chunk，误红风险低。
2. **`coreEntryJs` 310 → 300KB：不收紧**。实测 301,586 B 对 300KB 仅余 1.86%，低于政策线，也低于阶段 89.1.1 观测到的覆盖率式抖动之外的构建噪声水平；同时 `prIncrementJs` 允许单 PR **20KB** 增量（约 6.6%），若绝对上限收到 300KB，单 PR 预算在入口侧即被绝对线先行拦下，两者自相矛盾。按「不机械回落」条款保留 310KB。

## 重新评估触发条件

- 入口 hydration / 拆包预研落地（backlog #8）后重新实测，若实测 ≤ 288KB（300KB 的 4% 余量以下）再收紧到 300KB；
- 若 `maxSharedChunkJs` 余量继续压缩到 1% 以下，优先处理共享 chunk 而不是入口配额；
- 任何依赖大版本升级导致入口 +5KB 以上，先按 [包体增量的归因纪律](../../standards/performance.md) 做字节级归因再谈配额。

## 联动改动

- `scripts/perf/check-bundle-budget.mjs`：`BUDGETS.keyCssGzipBytes` 16 → 14KB，注释更新为本次实测。
- `.github/perf/bundle-baseline.json`：note 记录本次复测与结论；`metrics` 仍保留 2026-11-27 登记值，维持 `prIncrementJs` 的对照基线。
- `docs/standards/performance.md` §4.1：关键 CSS 预算与余量说明同步为 14KB。
