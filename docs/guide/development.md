# 开发指南 (Development Guide)

本指南旨在帮助开发者快速搭建墨梅博客 的本地开发环境，并参与项目的代码贡献。

## 1. 环境准备

在开始之前，请确保你的系统中已安装：

-   **Node.js**: 26.13.1+（版本以 `.nvmrc` 为准，`nvm use` 即可对齐）
-   **PNPM**: 推荐使用最新的稳定版
-   **Git**

## 2. 本地搭建

1. **克隆项目**:

    ```bash
    git clone https://github.com/CaoMeiYouRen/momei.git
    cd momei
    ```

2. **安装依赖**:

    ```bash
    pnpm install
    ```

3. **配置环境变量 (可选)**:
   墨梅支持开发环境零配置启动。如果你需要自定义数据库或 AI Key，可以从模板中选择一个复制：

    ```bash
    # 快速开始
    cp .env.example .env
    # 或者查看完整配置
    cp .env.full.example .env
    ```

    修改 `.env` 中的配置。如不配置，系统将默认使用 SQLite 并自动生成开发 Secret。
    涉及后台“设置中心”可管理项时，请优先使用与 `server/services/setting.ts` 映射一致的变量名（例如 `AI_QUOTA_ENABLED`、`AI_QUOTA_POLICIES`、`ASSET_PUBLIC_BASE_URL`、`ASSET_OBJECT_PREFIX`、`MEMOS_INSTANCE_URL`、`MEMOS_ACCESS_TOKEN`）。

4. **启动开发服务器**:
    ```bash
    pnpm dev
    ```
    访问 `http://localhost:3000` 即可看到实时生效的改动。

## 3. 开发规范概要

为了保证代码逻辑的一致性，请在开发时遵循以下核心准则：

-   **命名**: 文件使用 `kebab-case`，组件使用 `PascalCase`。
-   **逻辑**: 优先使用 `Early Return`，减少嵌套。
-   **样式**: 使用 SCSS + BEM，严禁使用 `!important`。
-   **国际化**: 所有 UI 文本必须经过 `$t()` 包装。

::: tip 提示
更深入的代码规范、目录结构说明及安全要求，请务必阅读 [**开发规范文档 (Development Standards)**](../standards/development.md)。
:::

## 4. 常用命令

| 命令 | 说明 |
| :--- | :--- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm lint` | 运行 TS/Vue 代码检查 |
| `pnpm lint:i18n` | 单独运行 `@intlify/vue-i18n` 慢规则校验 |
| `pnpm lint:css` | 运行样式检查 |
| `pnpm i18n:audit` | 审计 i18n 词条与模块拆分状态 |
| `pnpm i18n:audit:missing` | 运行缺词 parity 审计，发现缺失字段直接失败 |
| `pnpm i18n:audit:unused` | 单独审计未引用词条候选，默认作为治理线索而非 blocker |
| `pnpm governance:check:scripts` | 运行脚本目录治理体检，输出稳定入口、临时残留与文档漂移 baseline |
| `pnpm governance:audit:simple-duplicates` | 运行简单重复候选盘点，输出结构复用的同名 / 近似命名 baseline |
| `pnpm governance:audit:eslint-debt` | 运行 ESLint / 类型债 inventory，输出 rule / 目录 / 显式豁免 baseline |
| `pnpm governance:audit:comment-drift` | 运行注释治理 inventory，输出高复杂度缺注释、TODO、复述与漂移候选 |
| `pnpm docs:check:line-count:candidate` | 运行文档行数扩面 candidate profile，只输出 warning baseline |
| `pnpm docs:check:source-of-truth:candidate` | 运行翻译 freshness 收紧 candidate profile，只输出 warning baseline |
| `pnpm regression:weekly` | 执行周级周期性回归，固定覆盖 coverage、依赖安全、文档事实源 / i18n 检查、重复代码基线与脚本治理体检 |
| `pnpm regression:pre-release` | 执行发版前周期性回归，固定覆盖完整发布前校验（内含缺词 parity 审计）、文档 i18n 检查与性能预算 |
| `pnpm regression:phase-close` | 执行阶段收口前周期性回归，并把回归日志窗口超限与 release 内部 i18n 缺词一起升级为 blocker |
| `pnpm test` | 运行单测 |
| `pnpm test:e2e` | 运行 Playwright 端到端测试 |
| `pnpm test:e2e:critical` | 运行认证会话治理 + 移动端编辑器 smoke 的最小浏览器基线 |
| `pnpm test:e2e:review-gate --scope=<change>` | 运行可复跑的 UI Review Gate 基线，并把日志、报告、失败附件写入 `artifacts/testing/ui-regression/` |
| `pnpm typecheck`| 运行类型检查 |
| `pnpm deploy:wrangler` | 调试 wrangler 侧适配（不代表支持整站部署到 Cloudflare） |

`pnpm test:e2e` 与 `pnpm test:e2e:critical` 会在执行前检查 `.output/server/index.mjs` 是否落后于当前源文件；若检测到构建产物陈旧，会先自动重建，避免 Playwright 继续复用过期服务。

如果需要把 UI 真实环境验证结果带进 Review Gate，优先执行 `pnpm test:e2e:review-gate --scope=<change>`：它会清理过期认证态、重建本次运行的登录态，并把 HTML 报告、失败截图 / trace、`evidence.md` 与 `manifest.json` 收敛到同一个运行目录，便于后续回归记录直接引用。

其中 `manifest.json` 是优先给 Review Gate / 回归日志引用的结构化产物，包含本次运行的目录命名、环境准备边界、关键场景矩阵和失败归因分类；`evidence.md` 保留给人工阅读的 V3 摘要。

周期性回归现在统一收敛到三条固定入口，而不是按人手工拼命令：

- 周级治理优先执行 `pnpm regression:weekly`。
- 发版前统一执行 `pnpm regression:pre-release`；其中 `release:check:full` 会阻断 `i18n:audit:missing`。
- 阶段归档前统一执行 `pnpm regression:phase-close`；若 `docs/reports/regression/current.md` 越过窗口阈值（行数以 `scripts/docs/check-line-count.mjs`、条数以 `LOG_WINDOW_LIMITS` 为单点），脚本会直接提示必须先滚动归档到 `docs/reports/regression/archive/`。

## 5. 参与贡献

1. Fork 本项目。
2. 创建你的特性分支 (`git checkout -b feat/amazing-feature`)。
3. 提交你的更改。
4. 推送到分支 (`git push origin feat/amazing-feature`)。
5. 提交 Pull Request。

---

::: tip 提示
更深入的代码规范细节，请参考 [开发规范文档](../standards/development.md)。
:::
