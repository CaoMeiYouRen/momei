# tar override 升级与 html-minifier 孤儿依赖移除记录（2026-12-30）

> 触发：定时巡检发现 master 的 `Daily Dependency Risk Audit`、`Publish Docker Image`（pre-check）与 `Dependabot Updates` 因 `security:audit-deps` 阻断失败；本地复现新增 `tar` 与 `html-minifier-terser` 两包各两条 HIGH（共 4 条）。
> 结论：**`tar` override 抬到 `^8.2.3`（lock `tar@8.2.3`）；移除未使用的 `html-minifier` 别名依赖（`html-minifier-terser@7.2.0`）及 `nuxt.config.ts` 对应 inert externals 条目**；`security:audit-deps` 恢复 Pass（仅余 domutils 两条既有受控豁免），无豁免台账改动。

## 1. 变更范围

| 项 | 值 |
|:---|:---|
| override | `pnpm-workspace.yaml`：`tar: "^8.0.5"` → `"^8.2.3"`（补充 GHSA 注释） |
| 依赖移除 | `package.json` 删除 `"html-minifier": "npm:html-minifier-terser@^7.2.0"`；`nuxt.config.ts` externals inline 删除 `'html-minifier'` / `'html-minifier-terser'` |
| lockfile | `tar@8.0.5` → `tar@8.2.3`；移除 `html-minifier-terser@7.2.0` 及其独占传递依赖（camel-case / clean-css / commander@10 / dot-case / lower-case / no-case / param-case / pascal-case）；无其他版本漂移（安装时产生的 `get-intrinsic@1.3.2` 无关重解析已回退为 `1.3.0`） |
| 依赖路径 | `tar`：`.>nuxt>@nuxt/nitro-server>nitropack>@vercel/nft>@mapbox/node-pre-gyp>tar`（仅构建期）；`html-minifier-terser`：仅 root 直接依赖，`pnpm why html-minifier-terser` 唯一消费者为 `momei` 自身，全仓源码无引用，`node_modules` 内亦无其他包 require |

## 2. 公告与可达性判定

| 公告 | 级别 | 影响范围 | 修复版本 | 处置 |
|:---|:---|:---|:---|:---|
| `GHSA-q6pp-gp3x-fc7h` node-tar `ReadEntry.arrayBuffer()` 泄露进程内存 | high | `<8.1.4` | `>=8.1.4` | 升级 tar |
| `GHSA-qxp6-2fh7-hvwj` node-tar `extract()` gzip 中断退出进程 | high | `<8.1.5` | `>=8.1.5` | 升级 tar |
| `GHSA-q375-c72j-q2hj` node-tar Windows `preservePaths` 绕过 | — | `<8.2.1` | `>=8.2.1` | 一并覆盖（`^8.2.3`） |
| `GHSA-8hjf-fpv2-qp3w` html-minifier 二次方 DoS | high | `html-minifier-terser <=8.0.0` | 无（npm latest 8.0.0，`first_patched_version: null`） | 移除未使用依赖 |
| `GHSA-fqqw-8w82-9whr` html-minifier 模板注入 | high | `html-minifier-terser <=8.0.0` | 无（同上） | 移除未使用依赖 |

- **html-minifier-terser 无可用修复**：npm 最新 8.0.0 仍落在影响范围（GitHub advisory `first_patched_version` 为 null；`pnpm audit` 的 `patched: >=8.0.1` 为上游元数据偏差）。该依赖自 2026-03 由 mjml 4 链遗留，mjml 5 已改用 htmlnano，本仓无调用，按「移除受影响依赖」处置，不登记豁免。
- **tar 仅构建期**：经 `@mapbox/node-pre-gyp` 用于解包预编译二进制；生产 `.output` 不依赖该链路，升到同 major 的 8.2.3 无运行时契约变化。

## 3. 本地验证

| 检查 | 结果 |
|:---|:---|
| `pnpm install --frozen-lockfile` | EXIT 0；supply-chain policy pass；仅 html-minifier 移除 |
| `security:validate-overrides`（npmjs registry） | PASS；`No bare-name override ships a vulnerable version` |
| `security:audit-deps --policy=release` | Review Gate **Pass**；`relevant risks: 2`（domutils 两条既有豁免）；升级前为 Reject（tar ×2 + html-minifier-terser ×2） |
| `pnpm lint` | EXIT 0（0 error；既有 3 warning） |
| `pnpm typecheck` | EXIT 0 |
| `pnpm exec vitest run tests/scripts/check-dependency-risk.test.ts tests/scripts/check-github-security-alerts.test.ts tests/scripts/security-alert-gate-policy.test.ts tests/scripts/run-daily-dependency-audit.test.ts tests/scripts/workflow-precheck.test.ts tests/modules/devtools-simple-git-override-guard.test.ts` | 6 文件 / 105 用例全部通过 |
| `pnpm build` | EXIT 0（Nitro 86.95 MB；移除 externals 条目后构建正常） |

## 4. 残余与回滚

- 既有 domutils 两条 high（2.8.0 / 3.2.2 链）豁免不变，仍由旧双台账管理；domutils medium、tar 低危等随常规升级消解。
- tar 底线提升后需保持 `>=8.2.3`；后续 Dependabot 升级 8.x 补丁应保持 override 区间一致。
- 回滚：恢复 `tar: "^8.0.5"` 与 package.json 的 `html-minifier` 别名并重装（会恢复上述 4 条 HIGH 阻断项，不推荐）；无源码/数据迁移。
