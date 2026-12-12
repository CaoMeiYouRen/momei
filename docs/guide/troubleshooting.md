# 排障指引 (Troubleshooting)

本页按“先体检、再定位、最后回链”的顺序整理高频问题；完整变量与平台细节分别在[环境与系统设置](./variables.md)与[部署指南](./deploy.md)。

## 0. 先做最小体检

| 检查项 | 期望 |
| :--- | :--- |
| `AUTH_SECRET` | 正式环境已设置随机长字符串；本地开发允许自动生成 |
| `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL` | 使用最终公开域名，协议一致 |
| `DATABASE_URL` | Serverless 使用外部 MySQL / PostgreSQL；本地可用 SQLite |
| `STORAGE_TYPE` | Serverless 不使用 `local`；使用 S3 / R2 等并配置公开地址 |

四项里任何一项不满足，先按[快速开始](./quick-start.md)的“上线前必填”修正，再看具体报错。

## 1. 部署失败、502 或白屏

- **构建成功但页面 502**：先看平台函数日志中的启动错误；常见原因是数据库连接失败或 `AUTH_SECRET` 缺失。
- **安装向导卡在第一步**：对照向导里的“部署路径”和阻塞项摘要，回到[部署指南](./deploy.md)的“部署前体检”和“核心必填”逐项比对。
- **能打开站点但静态资源 404**：检查反向代理是否转发 `/_nuxt/` 与 `/uploads/`，以及 `NUXT_PUBLIC_SITE_URL` 是否与实际访问域名一致。
- **Node 版本报错**：使用 `.nvmrc` 指定的 Node 26.13.1+；Docker 部署请使用官方镜像。

## 2. 数据库

- **SQLite 数据重启后丢失**：确认 `DATABASE_URL=sqlite://database/momei.sqlite` 且 `./database` 已挂载到持久卷；Serverless 文件系统不持久。
- **外部数据库连接失败**：检查 `DATABASE_URL` 协议头（`mysql://` / `postgres://`）、SSL 参数、白名单与连接上限。
- **表不存在 / 初始化失败**：按[部署指南](./deploy.md)的“生产初始化”执行 `init.sql`；不要在未初始化时直接写入数据。
- **Cloudflare D1**：当前不能直接替代主数据库；主栈仍围绕 TypeORM 与 `sqlite/mysql/postgres` 驱动组织。
- **管理员丢失**：确认是否仍在用 SQLite 默认值；Serverless 路径必须切换到外部数据库，否则每次冷启动都会回到初始状态。

## 3. AUTH_SECRET 与认证回调

- **登录后立即退出 / 签名校验失败**：确认 `AUTH_SECRET` 在所有实例间一致；多实例部署不要使用随机生成的临时值。
- **OAuth 回调错误**：`NUXT_PUBLIC_SITE_URL` 与 `NUXT_PUBLIC_AUTH_BASE_URL` 必须使用最终公开域名且协议一致；第三方平台的回调地址也要同步。
- **本地开发能登录、线上不能**：检查平台是否注入了非 `NUXT_` 前缀的兼容变量，以及构建期 / 运行期变量的注入时机。
- **密码文章无法解锁**：`AUTH_SECRET` 变更后旧签名失效，需要重新输入密码。

## 4. 上传与对象存储

- **Serverless 上传失败**：多半仍是 `STORAGE_TYPE=local`；改为 `s3`、`r2` 或 `vercel_blob`，并补齐 Bucket、凭据与公开地址。
- **本地上传 404**：检查 `LOCAL_STORAGE_DIR` 是否存在，以及 `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` 是否与实际静态路径匹配。
- **直传仍走代理**：确认 `STORAGE_TYPE` 为 `s3` / `r2`，对象存储 CORS 与直传授权已配置。
- **图片地址仍是旧域名**：切换 `ASSET_PUBLIC_BASE_URL` 后，旧资源需要迁移或按[迁移链接治理](../design/governance/migration-link-governance.md)重写。

## 5. 定时任务返回 401

触发方式必须与配置一致：

| 触发方式 | 变量 |
| :--- | :--- |
| Vercel Cron | `CRON_SECRET` |
| Token 模式 | `TASKS_TOKEN` |
| HMAC 模式 | `WEBHOOK_SECRET` |

定时发布、外部分发与 AI 媒体巡检都走同一个调度入口；切换触发方式时同步更新平台配置。

## 6. AI 与 ASR

- **AI 兼容接口报错**：检查 `AI_API_ENDPOINT` 是否需要 `/v1` 后缀，`AI_MODEL` 是否为该提供商支持的模型。
- **翻译长文超时**：调小 `AI_TEXT_TASK_CHUNK_SIZE` / `AI_TEXT_TASK_CONCURRENCY`，并检查 `AI_HEAVY_TASK_TIMEOUT`。
- **Volcengine ASR 未生效**：优先检查 `ASR_VOLCENGINE_APP_ID` / `ASR_VOLCENGINE_ACCESS_KEY` / `ASR_VOLCENGINE_CLUSTER_ID`，再看通用 `VOLCENGINE_*` 回退配置。
- **额度耗尽**：检查 `AI_QUOTA_ENABLED` / `AI_QUOTA_POLICIES` 与用户 / 角色配额，见[AI 成本治理](../design/governance/ai-cost-governance.md)。

## 7. 日志与诊断

- **服务端日志**：先看平台函数日志或容器日志；错误堆栈通常包含缺失变量名或数据库连接串。
- **Axiom**：配置 `AXIOM_API_TOKEN` / `AXIOM_DATASET_NAME` 后可在 Axiom 检索结构化日志。
- **Sentry**：配置 `NUXT_PUBLIC_SENTRY_DSN` 后查看前端与服务端异常；注意区分构建期与运行期注入。
- **浏览器网络面板**：401 / 403 先看认证与权限，500 再看服务端日志；不要只看前端 toast。

## 相关文档

- [快速开始](./quick-start.md)
- [部署指南](./deploy.md)
- [环境与系统设置](./variables.md)
- [写文章与发布](./authoring.md)
- [AI 翻译](./ai-translation.md)
