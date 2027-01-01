# 2027-01-01 Open PR 处置记录（2026-12-31 用户裁定）

> 背景：用户 2026-12-31 裁定先处理本仓 open PR，暂缓候选 C 设计输入、候选 G repo-v1 切换、候选 E 与 UI-W04/W06。
> 快照：2027-01-01 处置前 `master` 为 `d4f95753`；open PR 共 6 个，全部作者为 `app/dependabot`（可信机器人），无外部不可信 PR。
> 依据：[Git 工作流规范 §6.3](../../standards/git.md#63-pr-处置)、[Dependabot major 升级自动合并门禁](./2026-11-26-dependabot-major-merge-guard.md)；major PR 的 `Dependabot Major Guard` 失败属预期阻断，需人工复核后处置。

## 1. 处置总览

| PR | 变更 | 类型 / 检查 | 处置 | 结果与依据 |
| :--- | :--- | :--- | :--- | :--- |
| #1254 | `commitlint-config-cmyr` 1.0.1 → 2.0.0 | devDependencies / major；CI 除 Major Guard 外全绿 | 合并 | `21200460`；Node 最低要求 `>=26.13.0` 与本仓 `.nvmrc` 26.13.1 一致；新增 `breaking-review` 人工授权门禁与 [破坏性提交人工审查](./2026-11-21-breaking-change-human-review) 对齐；仅影响提交校验，不改运行时代码 |
| #1252 | `nodemailer` 10.6.8 → 11.4.0 | runtime / major；CI 除 Major Guard 外全绿 | 合并 | `955bcc47`；11.0 破坏性变更收紧地址解析（非法地址 / 无效发件人或收件人改为 `EENVELOPE`），本仓 `createDefaultMailer` 传选项对象且布尔 / 数字为真实值，用户邮箱输入经 Zod 校验；11.x 含安全修复（连接 URL 限制、HTTP 客户端收窄）；邮件工厂测试通过 |
| #1251 | `diff` 9.0.0 → 10.0.1 | runtime / major；CI 除 Major Guard 外全绿 | 合并后补齐 | `924a091d`；本仓仅使用 `diffLines`（`server/services/post-version.ts`），10.x 结果与 API 兼容且含性能 / 正确性改进；合并后发现锁文件仍被 `pnpm-workspace.yaml` 旧 override `diff: ^9.0.0` 固定在 9.0.0，遂以 `9f5a4f61` 将 override 对齐为 `^10.0.1` 并重解析锁文件 |
| #1248 | `@vercel/blob` 2.9.0 → 3.0.1 | runtime / major；CI 除 Major Guard 外全绿 | 合并 | `99a273a3`；3.0 破坏性变更为要求 Node.js >=22（本仓 Node 26 满足）并移除运行时依赖，`put` 调用参数与返回值未变；本仓仅 `server/utils/storage/vercel-blob.ts` 单点使用 |
| #1237 | `dependfix/dependfix` 1.3.1 → 2.1.0 | GitHub Actions / major；CI 除 Major Guard 外全绿 | 保留 open，待裁定 | action 输入项兼容且自带 Node 26.15.0 安装，但与候选 G（repo-v1 发布门禁切换）强关联；本批用户明确不实施 G，且规划评估要求 G 与 #1237 经 owner 授权、迁移 PR / 等价双跑后再处理，故暂不合并 |
| #1221 | `eslint-config-cmyr` 2.4.0 → 3.0.0（3 个子包） | devDependencies / major，draft；CI 除 Major Guard 外全绿 | 保留 open（draft），待迁移 | 根包已迁移至 `eslint-config-cmyr ^3.0.0` + `eslint ^10.17.0`，但本 PR 仅更新 `packages/api-client` / `packages/cli` / `packages/mcp-server` 的配置版本，子包 `eslint` 仍为 `^9.39.5`；配置 3.0.0 的 peer 要求 `eslint ^10.0.0`，不能按现状合并，需子包 ESLint 10 迁移后重做 |

## 2. 合并与复核依据

- 6 个 PR 的常规 PR 检查（Build deps / Nuxt、Test、Typecheck、Unit、Coverage、E2E、Visual、API Client / CLI / MCP 等）均通过；唯一失败为 `Dependabot Major Guard`，属于 major 升级不自动合并的门禁设计，不视为 CI 绿但有独立人工复核依据。
- #1254 / #1252 / #1251 / #1248 均为可信 `app/dependabot` 提交、非 draft、无冲突，变更范围分别为 2 个文件（package.json + lockfile）或单个 workflow / 依赖声明；以 rebase 方式合并后 master 历史无合并提交。
- #1252 的 11.0 破坏性变更已按本仓实际调用面核对：`server/utils/email/factory.ts` 仅传 `{ host, port, secure, auth }` 选项对象（真实布尔 / 数值），不传连接 URL；用户邮箱入口由 Zod 校验；`nodemailer` 从未被直接用于原始畸形地址修复场景。
- #1251 合并后的锁文件一致性由 `9f5a4f61` 补齐；`pnpm install --frozen-lockfile` 通过，`diff` 解析版本为 10.0.1，`pnpm why diff` 全树收敛单一版本。
- #1237 若后续合并，需与候选 G 授权、迁移 PR、repo-v1 等价双跑及审计元数据一同处理；#1221 需要在子包同步升级 ESLint 10（并按子包 lint 门禁复验）后再合并。

## 3. 验证与边界

- 本地验证：`pnpm install --frozen-lockfile` 通过（合并后及 `9f5a4f61` 后）；`pnpm typecheck` 通过；定向测试 `server/utils/email/factory.test.ts`、`server/utils/email/index.test.ts`、`server/services/post-version.test.ts`、`server/utils/storage/vercel-blob.test.ts` 共 24 例通过；运行时导入冒烟确认 `nodemailer@11.4.0`、`diff@10.0.1`、`@vercel/blob@3.0.1` 可用；`commitlint-config-cmyr@2.0.0` 提交消息校验通过。
- 跨年视觉基线修复：`app-footer.vue` 将动态版权年份包裹为 `data-visual-mask`，消除 2026→2027 年切换导致的 `admin-comments-list-light` / `admin-external-links-list-light` 截图超 200px 阈值漂移（不改变页面视觉呈现）；`app-footer.test.ts` 补充掩码断言（6 例通过），`docs/plan/archive/index.md` 自述行数同步为 101 行。
- 未启动候选 C 设计输入、候选 G repo-v1 切换、候选 E、UI-W04/W06；未改安全门禁豁免台账或发布权威。
- 推送审计：`.github/workflows/release.yml` 的 `push.master` 触发已注释，仅保留 `workflow_dispatch` 与定时调度；普通 push 不会触发自动 Release / tag。本轮未手动触发 release / tag / workflow_dispatch。
- 变更文件：`pnpm-workspace.yaml`、`pnpm-lock.yaml`（`9f5a4f61`）；本处置记录与 `docs/plan` 基线 / 待跟踪更新。

## 4. 残余待决

1. **#1237 dependfix 2.1.0**：保留 open；待候选 G 授权后与 repo-v1 切换、等价双跑一并处理，或在单独任务中完成 action 行为验证后合并。
2. **#1221 eslint-config-cmyr 3.0.0（draft）**：保留 open；建议后续任务先升级 3 个子包的 ESLint 至 `^10` 并跑子包 lint / build / test，再重开或替换 PR。
3. **High 告警**：当前 Dependabot open High 为 domutils #319 / #320（既有 owner 批准 mitigated 豁免，2027-03-31 复审）；Code Scanning open 0；非 High 告警见前面告警处置记录。
4. **待启动候选**：候选 C、G、E、UI-W04/W06 按用户 2026-12-31 裁定保持未启动。
