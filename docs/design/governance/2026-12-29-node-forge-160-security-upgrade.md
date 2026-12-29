# node-forge 1.6.0 安全升级记录（2026-12-29）

> 触发：CMYR 安全台账增量 2026-12-29 P0 HIGH（node-forge 两条增强公告）。用户授权将本仓库 `node-forge` override 升至 `^1.6.0` 并完成本地验证。
> 结论：**override 已由 `^1.4.4` 升至 `^1.6.0`，lock 解析 `node-forge@1.6.0`**；两条 HIGH 及关联 low/moderate 均不在 1.6.0 影响范围内，`pnpm audit` 的 node-forge 告警为 0；无应用源码改动；本地质量门与 listhen HTTPS 证书生成冒烟通过。仅本地提交，未 push。

## 1. 变更范围

| 项 | 值 |
|:---|:---|
| override | `pnpm-workspace.yaml`：`node-forge: "^1.4.4"` → `"^1.6.0"`（依赖告警注释同步） |
| lockfile | `node-forge@1.4.4` → `node-forge@1.6.0`；仅 overrides specifier、package integrity、`listhen` 快照依赖与 top-level snapshot 4 处变动，无其他依赖升级 |
| 依赖路径 | `listhen@1.10.1 → nitropack@2.14.0 → @nuxt/nitro-server@4.7.1 → nuxt@4.7.1`（`pnpm why node-forge` 唯一版本，透传路径不变） |
| 供应链隔离 | `node-forge@1.6.0` 于 2026-12-29T00:21:49Z 发布，处于 `minimumReleaseAge: 60` 窗口；在 `minimumReleaseAgeExclude` 精确登记 `node-forge@1.6.0` 单版本（同日安全修复，沿用 `caomei-ui@1.9.1` 先例，不改隔离窗口/其他包）；`pnpm install --frozen-lockfile` 通过 supply-chain policy |
| 源码影响 | 无。全仓无 `node-forge` / `forge.http` 直接引用 |

## 2. 公告与可达性判定

| 公告 | 级别 / CVE | 影响范围 | 修复版本 | 本仓来源 |
|:---|:---|:---|:---|:---|
| `GHSA-9qhm-wq3j-j774` Forge: Host name check of forge.http ignores subjectAltName | high / CVE-2026-159117 | `>=1.4.3 <1.5.0` | `>=1.5.0` | Dependabot open **#323**（scope runtime，`pnpm-lock.yaml`）；`pnpm audit` 1254937 |
| `GHSA-q5xr-2c22-5qfr` Forge: Certificates can be changed without invalidating signature via misplaced `=` in base64 | high / CVE-2026-161164 | `<=1.4.5` | `>=1.4.6` | `pnpm audit` 1254938；查询时 Dependabot 未入库 |
| 关联 low/moderate（GHSA-4f24-j528-49r3 / 8vcw-c7rf-mfwq / v27q-xm59-5w47 / j9p8-jr9h-jf4f / cr65-7wx4-q5vw） | low/moderate | 1.4.x 各段 | `>=1.4.6` / `>=1.5.0` | Dependabot #321 / #322、`pnpm audit` 1254820/1254871/1254902/1254936/1254939 |

- **修复前后**：升级前 lock `1.4.4` 落在上述两条 HIGH 与全部关联公告范围内；升级后 `1.6.0` 超出所有范围，`pnpm audit` 过滤 `node-forge` 为 **0 条**。
- **运行时可达性**：`listhen` 仅使用 `forge.pki` 生成/解析自签证书（`privateKeyToPem` / `certificateFromPem` / `createCertificate` / `pkcs12` / RSA），未调用 `forge.http`；本仓源码无直接引用；生产构建 `.output` 无 `node-forge` / `listhen` / `forge.pki` 文件或引用，Dockerfile 生产阶段仅复制 `.output` 并以 `node .output/server/index.mjs` 启动。因此两条公告在生产运行时不可达，风险范围为 Nuxt dev/listen 工具链；仍按安全门禁修复（Dependabot high 阻断项与供应链卫生），未登记 allowlist。

## 3. 本地验证

| 检查 | 结果 |
|:---|:---|
| `pnpm why node-forge` | `node-forge@1.6.0`；路径 `listhen@1.10.1 → nitropack@2.14.0 → @nuxt/nitro-server@4.7.1 → nuxt@4.7.1` |
| `pnpm audit --json`（node-forge 过滤） | 升级前 7 条（high 2 / moderate 2 / low 3）→ 升级后 **0 条** |
| `pnpm install --frozen-lockfile` | EXIT 0（supply-chain policy pass） |
| `pnpm typecheck` | EXIT 0 |
| `pnpm build` | EXIT 0（Nitro 86.89 MB）；`.output` 仍无 `node-forge` / `listhen` 运行时产物或代码引用（仅包元数据字符串） |
| `pnpm test` | EXIT 0：**716 文件通过 + 1 跳过（717）/ 6,959 用例通过 + 1 跳过（6,960）** |
| listhen HTTPS 冒烟 | 使用本仓 `listhen@1.10.1` 以 `{ https: true, hostname: 127.0.0.1, port: 34999 }` 启动临时服务：node-forge 1.6.0 成功生成 RSA 2048 / sha256WithRSA 自签证书（SAN `DNS:localhost, IP:127.0.0.1, IP:0:0:0:0:0:0:0:1`）；`curl -sk https://127.0.0.1:34999/` 返回 `ok` / HTTP **200**；随后关闭临时进程 |
| 证据 artifact | `artifacts/node-forge-160/`（frozen/typecheck/build/test 日志与 audit/why 输出；gitignored） |

## 4. 残余与回滚

- `pnpm-workspace.yaml` 的 `minimumReleaseAgeExclude` 新增 `node-forge@1.6.0` 为同日安全修复的精确单版本豁免，不改隔离窗口或其他包；窗口后可评估清理该条目。
- `node-forge` 仍存在于 Nuxt dev/listen 传递链（非生产产物）；后续 Nuxt/listhen 升级时应继续保持 `>=1.6.0` 下限。
- 未 push / 未发布 / 未触发 release、tag、workflow_dispatch；仅本地提交。
- 回滚：将 override 与 lock 恢复至 `^1.4.4` / `1.4.4` 并移除 `node-forge@1.6.0` 豁免（不推荐，会恢复两条 HIGH 告警）；无运行时契约或数据迁移。
