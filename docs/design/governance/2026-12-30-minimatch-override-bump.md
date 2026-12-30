# minimatch 11.x override 抬升记录（2026-12-30）

> 触发：`Dependabot Updates` 在 tar 修复后仍因 `minimatch` 安全更新不可行（latest-resolvable 3.1.5 / earliest-fixed 11.0.25）失败；GitHub Dependabot open alert #331（`GHSA-p9q2-3w37-w9wr`，medium，`>=11.0.0 <11.0.25`）。
> 结论：**父级定向 override 的 minimatch 地板由 `^11.0.1` 抬到 `^11.0.25`，并新增版本区间 override `minimatch@^11.0.0: ^11.0.25`**；lock 内 `minimatch@11.0.13` / `11.0.19` 收敛为单一 `11.0.31`；`minimatch@3.1.5`（eslint 9 链）不在受影响区间，保持不变。

## 1. 变更范围

| 项 | 值 |
|:---|:---|
| override | `pnpm-workspace.yaml`：5 条父级定向 `>minimatch` 由 `^11.0.1` → `^11.0.25`；新增 `"minimatch@^11.0.0": "^11.0.25"` 覆盖 eslint / @eslint/config-array / glob@14+ 等 11.x 消费者（3.x / 5.x 不受影响） |
| lockfile | `minimatch@11.0.13`、`minimatch@11.0.19` → `minimatch@11.0.31`；`@isaacs/nonrecursive-glob-match` 1.1.0 / 1.1.9 → 1.1.14；`brace-expansion@5.1.4` 移除（剩 5.1.6）；`minimatch@3.1.5` 不变；安装附带产生的 `get-intrinsic@1.3.2` 重解析已回退为 `1.3.0` |
| 公告 | `GHSA-p9q2-3w37-w9wr`：minimatch 经重复 `#mergeKeys` 重算导致 `mergeRows` 超线性编译期 CPU DoS（medium，修复 `>=11.0.25`）；`GHSA-g3hv-75wg-m249`（`>=7 <11.0.1`）继续由同一批 override 覆盖 |
| 回归守卫 | `tests/scripts/dependency-vulnerability-floor.test.ts` 新增 minimatch 11.x 区间 `>=11.0.0 <11.0.25` 断言与 3.x 未误伤反向断言（直接解析 `pnpm-lock.yaml`，随发布门禁回归） |

## 2. 验证

| 检查 | 结果 |
|:---|:---|
| `pnpm install --frozen-lockfile` | EXIT 0（supply-chain policy pass） |
| `security:validate-overrides` | PASS（`No bare-name override ships a vulnerable version`） |
| `security:audit-deps --policy=release` | Review Gate Pass；`relevant risks: 2`（domutils 既有豁免）；minimatch 无 high+ 阻断项 |
| `pnpm why minimatch` | 仅 `minimatch@3.1.5`（eslint 9 链，不在受影响区间）与 `minimatch@11.0.31` |
| `pnpm lint` | EXIT 0（0 error，既有 3 warning） |
| `pnpm typecheck` | EXIT 0 |
| `pnpm exec vitest run tests/scripts/dependency-vulnerability-floor.test.ts` | 新增断言通过；以 `HEAD` 旧锁（`11.0.13` / `11.0.19`）代入同一区间判定得到非空命中，证明判别力 |
| `pnpm exec vitest run tests/scripts/check-dependency-risk.test.ts tests/scripts/security-alert-gate-policy.test.ts tests/scripts/run-daily-dependency-audit.test.ts` | 3 文件 / 61 用例通过 |

## 3. 残余与回滚

- eslint 9 链的 `minimatch@3.1.5` 不在该公告影响范围，不做大版本强升。
- 回滚：恢复 override 为 `^11.0.1` 并移除 `minimatch@^11.0.0` 条目后重装（会重新引入 alert #331，不推荐）。
