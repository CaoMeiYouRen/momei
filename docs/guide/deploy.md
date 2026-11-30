# 部署指南 (Deployment Guide)

墨梅博客 的部署配置以环境变量为主，并与当前代码实现保持同步。大多数功能遵循“填入对应变量即可启用”的原则，但认证、定时任务与对象存储仍建议优先通过环境变量管理，而不是依赖后台动态修改。为了方便落地，本指南把配置分为三层：**核心必填**、**生产推荐** 和 **体验增强**。

## 0. 部署前体检 (Preflight)

第一次部署时，请先按下面的顺序排查，而不是直接把所有配置项一次性填满：

1. **先选部署路径**：本地开发允许零配置启动，仅用于开发和体验；Vercel 必须改用外部 `DATABASE_URL`，不要继续依赖默认 SQLite；Docker / 自托管 Node 可继续使用 SQLite，但要先确认数据库目录和上传目录可持久化；Cloudflare Pages / Workers 当前不支持整站主体部署，只保留 R2、Scheduled Events 等外围能力接入。
2. **再补核心变量**：正式部署至少先补齐 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`，后两者在生产环境中通常应保持同源。
3. **最后看配置组合冲突**：Serverless + SQLite 会在重部署或重启后丢失数据；Serverless + `STORAGE_TYPE=local` 时站点也许能先启动，但上传和媒体链路会在实际使用时失败；缺少数据库连接时优先检查 `DATABASE_URL`、SQLite 路径权限、Docker 挂载和外部数据库可达性。

如果安装向导第一步已经提示阻塞项，请先解决这些问题，再继续数据库初始化和管理员创建。

## 1. 核心必填 (Level 1: Essential)

> 缺失这些配置时，系统要么无法启动，要么会在认证、公开链接生成或数据库初始化阶段出现明显错误。

- **`AUTH_SECRET`**: Better Auth 与服务端签名的核心密钥。
  - 生成方式：`openssl rand -hex 32`
- **`NUXT_PUBLIC_SITE_URL`**: 站点公开访问地址，用于 SEO、Sitemap、RSS、联邦协议和公开链接生成。
- **`NUXT_PUBLIC_AUTH_BASE_URL`**: Better Auth 回调基址。
  - 生产环境中通常应与 `NUXT_PUBLIC_SITE_URL` 保持一致。
- **`DATABASE_URL`**: 数据库连接串。
  - SQLite：`sqlite://database/momei.sqlite`
  - MySQL：`mysql://user:pass@host:3306/db`
  - PostgreSQL：`postgres://user:pass@host:5432/db`
- **`MOMEI_INSTALL_TOKEN`**（推荐）: 安装接口令牌。公网域名安装时配置，安装请求需携带 `X-Install-Token`；未配置时默认只允许回环/私网来源安装。仅临时联调时才使用 `MOMEI_ALLOW_PUBLIC_INSTALL=true`。
- **`TRUST_PROXY`**: 反向代理部署时设置为 `true`，并确保代理覆盖写入 `X-Forwarded-For`；否则限流与审计会按代理 IP 计算。

## 2. 生产推荐 (Level 2: Recommended)

> 这些配置不是“启动必需”，但基本决定了线上部署是否稳定、好用、可维护。

### 2.1 数据库与缓存

- **`DATABASE_SYNCHRONIZE=false`**: 生产环境建议固定为 `false`。
- **`REDIS_URL`**: 启用缓存、部分限流与分布式能力时推荐配置。

#### 2.1.1 生产初始化（init.sql）

当 `DATABASE_SYNCHRONIZE=false` 时，首次部署需要手动执行 `database/**/init.sql` 完成建表：SQLite 用 `database/sqlite/init.sql`，MySQL / MariaDB 用 `database/mysql/init.sql`，PostgreSQL 用 `database/postgres/init.sql`。执行前请确认数据库实例为空库或已完成备份、`DATABASE_URL` 与目标引擎一致、初始化脚本与实体事实源（`server/entities`）来自同一分支版本。

```bash
# SQLite
sqlite3 database/momei.sqlite < database/sqlite/init.sql

# MySQL
mysql -u <user> -p <database_name> < database/mysql/init.sql

# PostgreSQL
psql "<DATABASE_URL>" -f database/postgres/init.sql
```

### 2.2 AI 与多模态能力

- **`AI_PROVIDER`** / **`AI_API_KEY`** / **`AI_MODEL`**: 文本 AI 主引擎。
- **`AI_API_ENDPOINT`**: OpenAI 兼容服务或代理端点。
- **`AI_HEAVY_TASK_TIMEOUT`**: 统一控制 TTS / ASR / AI 图片等重任务超时窗口。
- **`AI_TEXT_DIRECT_RETURN_MAX_CHARS`** / **`AI_TEXT_TASK_CHUNK_SIZE`** / **`AI_TEXT_TASK_CONCURRENCY`**: 控制翻译与长文本处理的直返阈值、分块大小和并发度。
- **`GEMINI_API_TOKEN`**: 当 Gemini 需要独立 Token 鉴权时使用。
- **`AI_IMAGE_ENABLED`** / **`AI_IMAGE_PROVIDER`** / **`AI_IMAGE_API_KEY`**: AI 绘图链路。
- **`ASR_ENABLED`** / **`ASR_PROVIDER`** / **`ASR_API_KEY`** / **`ASR_MODEL`** / **`ASR_ENDPOINT`**: 语音识别基础配置。
- **`TTS_ENABLED`** / **`TTS_PROVIDER`** / **`TTS_API_KEY`** / **`TTS_DEFAULT_MODEL`**: 文本转语音基础配置。
- **`AI_QUOTA_ENABLED`** / **`AI_QUOTA_POLICIES`** / **`AI_ALERT_THRESHOLDS`**: 启用 AI 分级额度与阈值告警；建议直接复用后台设置页导出的 JSON 结构。

### 2.3 存储与媒体

- **`STORAGE_TYPE`**: 推荐使用 `local`、`s3`、`r2` 或 `vercel_blob`。
  - 兼容说明：历史值 `vercel-blob` 仍可读取，但新配置统一使用 `vercel_blob`。
- **本地存储**: `LOCAL_STORAGE_DIR` + `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` + `LOCAL_STORAGE_MIN_FREE_SPACE`
- **S3 兼容存储**: `S3_ENDPOINT`、`S3_BUCKET_NAME`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`、`S3_BASE_URL`
- **Cloudflare R2**: `CLOUDFLARE_R2_ACCOUNT_ID`、`CLOUDFLARE_R2_ACCESS_KEY`、`CLOUDFLARE_R2_SECRET_KEY`、`CLOUDFLARE_R2_BUCKET`、`CLOUDFLARE_R2_BASE_URL`
- **路径前缀治理**:
  - `ASSET_PUBLIC_BASE_URL`: 统一 CDN/公共访问域名。
  - `ASSET_OBJECT_PREFIX`: 统一对象存储路径前缀。
  - `BUCKET_PREFIX`: 兼容旧版 S3 前缀配置。
- **Vercel Blob**: `BLOB_READ_WRITE_TOKEN`

说明：浏览器直传目前在 `STORAGE_TYPE=s3` 或 `STORAGE_TYPE=r2` 时优先走 `PUT` 预签名授权；`local` 和 `vercel_blob` 继续回退到服务端代理上传。

### 2.4 邮件与通知

- **`EMAIL_HOST`** / **`EMAIL_PORT`** / **`EMAIL_USER`** / **`EMAIL_PASS`** / **`EMAIL_FROM`**
- **`EMAIL_REQUIRE_VERIFICATION`**: 生产环境推荐开启，减少垃圾注册。

### 2.5 定时任务与自动化

- **`CRON_SECRET`**: Vercel Cron 专用 Bearer 鉴权密钥，平台会自动以 `Authorization: Bearer <secret>` 调用任务端点。
- **`TASKS_TOKEN`**: 定时任务 Webhook 的基础鉴权令牌，主要用于手动触发或兼容旧集成。
- **`WEBHOOK_SECRET`**: 推荐单独配置，用于 HMAC 模式验签。
- **`TASK_CRON_EXPRESSION`**: 仅自部署环境有效，用于覆盖主任务 Cron 频率。主任务会统一执行文章 / 营销调度与 AI 媒体超时补偿。
- **`FRIEND_LINKS_CHECK_CRON`**: 仅自部署环境有效，用于覆盖独立友链巡检 Cron，默认每天 UTC 02:00 执行一次。
- **`ENABLE_CRON_JOB=true`**: 在开发或测试环境中显式启用自部署内置 Cron；默认仅生产环境会自动注册内置 Cron。
- **`DISABLE_CRON_JOB=true`**: 用于显式关闭自部署环境内置 Cron。
- **`FRIEND_LINKS_CHECK_INTERVAL_MINUTES`**: 友链巡检的最小生效间隔。后台可调整，但最终不会低于 60 分钟。
- **`FRIEND_LINKS_CHECK_BATCH_SIZE`**: 单轮友链巡检批量，默认 `20`。
- **`FRIEND_LINKS_CHECK_TIMEOUT_MS`**: 单站点探测超时，默认 `8000` 毫秒。
- **`FRIEND_LINKS_FAILURE_BACKOFF_MAX_MINUTES`**: 连续失败站点的最大冷却窗口，默认 `10080` 分钟（7 天）。
- **`FRIEND_LINKS_AUTO_DISABLE_FAILURE_THRESHOLD`**: 连续失败达到阈值后自动转为 `inactive`，默认关闭。

说明：`WEBHOOK_TIMESTAMP_TOLERANCE` 仍保留在示例文件中，但现版本实现尚未读取它，Webhook 校验默认固定为 5 分钟容差。Vercel / Cloudflare / 手动 Webhook 入口统一执行文章 / 营销调度、AI 媒体超时补偿和友链巡检；自部署环境由主 Cron 负责文章 / 营销调度与 AI 媒体补偿，友链巡检由独立 Cron 执行，避免跟随 5 分钟主任务频率高频触发。

非生产环境默认不注册这两组内置 Cron，避免本地开发直连远端数据库时周期性唤醒 compute；确需本地联调时再显式设置 `ENABLE_CRON_JOB=true`。统一定时入口只扫描超过超时阈值且长期无更新的图片生成 / 播客任务，并根据已持久化 checkpoint 决定补写结果、续跑处理或最终失败落点，不会在每次调度中盲目重生成；即使统一定时入口触发更频繁，友链服务也只探测已达到最小间隔且不处于失败冷却期的记录。

### 2.6 反向代理与出站安全

- **反向代理 / CDN**：设置 `TRUST_PROXY=true`，并确保代理覆盖写入 `X-Forwarded-For`（不要仅追加客户端传入值）。未开启时，限流和审计使用 socket 地址，多用户共享代理 IP 会互相挤占限流额度。
- **安装入口**：公网域名安装时配置 `MOMEI_INSTALL_TOKEN`，安装请求携带 `X-Install-Token`；默认仅回环/私网可调用安装 API。安装完成后 `/api/install/*` 会自动拒绝（`status` 除外）。
- **定时任务入口**：`/_scheduled` 与 `/api/tasks/run-scheduled` 在生产环境必须配置 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN`，不得仅依赖可伪造请求头。
- **出站请求**：友链巡检、外部 Feed、AI 图片回源、音频探测与 Web Push 默认拒绝私网/回环/云元数据地址；确有内网抓取需求时才设置 `MOMEI_ALLOW_PRIVATE_OUTBOUND=true`。
- **上传目录**：`/uploads/**` 已附加 `nosniff` 与 sandbox CSP；如使用反向代理直接托管上传目录，也应同步配置等价响应头。

## 3. 体验增强 (Level 3: Optional)

> 用于补齐监控、站点品牌、视觉效果与商业化默认配置。

- **站点元数据**:
  - `NUXT_PUBLIC_APP_NAME`
  - `NUXT_PUBLIC_SITE_DESCRIPTION`
  - `NUXT_PUBLIC_SITE_KEYWORDS`
  - `NUXT_PUBLIC_CONTACT_EMAIL`
  - `NUXT_PUBLIC_POST_COPYRIGHT`
  - `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER`
  - `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR`
- **统计与监控**:
  - `NUXT_PUBLIC_BAIDU_ANALYTICS_ID`
  - `NUXT_PUBLIC_GOOGLE_ANALYTICS_ID`
  - `NUXT_PUBLIC_CLARITY_PROJECT_ID`
  - `NUXT_PUBLIC_SENTRY_DSN`
- **日志聚合 (Axiom)**:
  - `AXIOM_DATASET_NAME`
  - `AXIOM_API_TOKEN`
  - `LOG_LEVEL`（推荐生产环境固定为 `info` 或 `warn`，避免 `http` / `silly` 上报量过大）
  - `LOGFILES`（仅在 Docker / 自部署环境设为 `true`，Vercel / Serverless 环境必须为 `false`）
  - 启用后所有 Winston 日志（含未捕获异常与 Promise 拒绝）会同时推送到 Axiom Dataset，可在 Axiom 控制台使用 APL 查询、配置告警。详细变量与字段说明见 [环境配置与系统设置映射 (Variables and Settings Mapping)](./variables.md#251-日志与-axiom-集成-logging-and-axiom-integration)。
- **视觉特效**:
  - `NUXT_PUBLIC_LIVE2D_ENABLED`
  - `NUXT_PUBLIC_CANVAS_NEST_ENABLED`
  - `NUXT_PUBLIC_EFFECTS_MOBILE_ENABLED`
- **中国区合规**:
  - `NUXT_PUBLIC_SHOW_COMPLIANCE_INFO`
  - `NUXT_PUBLIC_ICP_LICENSE_NUMBER`
  - `NUXT_PUBLIC_PUBLIC_SECURITY_NUMBER`
- **商业化默认配置**:
  - `COMMERCIAL_SPONSORSHIP_JSON`

## 4. 各渠道配置示例 (Channel-Specific Guide)

### 4.1 SiliconFlow: 文本 + ASR/TTS 一体化

```dotenv
AI_PROVIDER=siliconflow
AI_API_KEY=sk-xxxx
AI_MODEL=Qwen/Qwen2.5-72B-Instruct
AI_API_ENDPOINT=https://api.siliconflow.cn/v1

ASR_ENABLED=true
ASR_PROVIDER=siliconflow
ASR_SILICONFLOW_API_KEY=sk-xxxx
ASR_SILICONFLOW_MODEL=FunAudioLLM/SenseVoiceSmall

TTS_ENABLED=true
TTS_PROVIDER=siliconflow
TTS_API_KEY=sk-xxxx
```

### 4.2 Volcengine / 豆包: 文本或 ASR 分离接入

如果你只接入火山 ASR，建议优先填写 ASR 专用凭据：

```dotenv
ASR_ENABLED=true
ASR_PROVIDER=volcengine
ASR_VOLCENGINE_APP_ID=888888
ASR_VOLCENGINE_ACCESS_KEY=AK-xxx
ASR_VOLCENGINE_SECRET_KEY=SK-xxx
ASR_VOLCENGINE_CLUSTER_ID=volc.bigasr.sauc.duration
```

如果文本 AI 也走火山体系，再补充：

```dotenv
AI_PROVIDER=volcengine
AI_API_KEY=your-text-api-key
AI_MODEL=ep-2024xxx
```

### 4.3 Memos 同步

```dotenv
MEMOS_ENABLED=true
MEMOS_INSTANCE_URL=https://memos.yourdomain.com
MEMOS_ACCESS_TOKEN=xxx
MEMOS_DEFAULT_VISIBILITY=PRIVATE
```

### 4.4 Axiom 日志聚合

```dotenv
AXIOM_DATASET_NAME=momei-prod
AXIOM_API_TOKEN=xaat-xxxxxxxx
LOG_LEVEL=info
LOGFILES=true
```

Winston 会把 `console + file + Axiom` 三路日志统一组装，未捕获异常和 Promise 拒绝也会经 `exceptionHandlers` 上报；`LOGFILES` 仅在 Docker / 自部署环境设为 `true`，Vercel / Serverless 必须为 `false`。详细字段、查询示例与告警接入见 [环境配置 → 日志与 Axiom 集成](./variables.md#251-日志与-axiom-集成-logging-and-axiom-integration)。

## 5. 部署到主流平台

- **Vercel**: 适合 Serverless 部署。
  - 推荐 `STORAGE_TYPE=vercel_blob` 或外接 S3/R2。
  - 应配置 `CRON_SECRET` 供平台自动注入 Bearer 头；如需兼容手动调用，再额外配置 `TASKS_TOKEN` 或 `WEBHOOK_SECRET`。
  - 内置 Cron 由 [vercel.json](../../vercel.json) 触发，默认每天一次。
- **Docker / 自部署服务器**: 适合需要本地磁盘、定时任务和更强可控性的场景。
  - 建议挂载 `database/` 与上传目录。
  - 如需内置 Cron，可使用 `TASK_CRON_EXPRESSION` 自定义主任务频率，并用 `FRIEND_LINKS_CHECK_CRON` 单独调整友链巡检节奏。
- **Docker + Umami（可选增强）**:
  - 已提供 `docker-compose.umami.yml` 作为增量模板，用于在现有 `docker-compose.yml` 基础上附加 Umami + PostgreSQL 服务。
  - 建议先复制 `umami.env.example` 到 `.env.umami` 并填入强口令与 `UMAMI_APP_SECRET`。
  - 启动命令：
    - `docker compose -f docker-compose.yml -f docker-compose.umami.yml --env-file .env --env-file .env.umami up -d`
  - 若需快速生成建议配置，可执行 `pnpm setup:umami`（支持 `--website-id` / `--script-url` / `--json`）。
- **Cloudflare（外围能力接入）**:
  - 当前版本暂不支持将应用主体完整部署到 Cloudflare Pages / Workers，根因是项目仍依赖 TypeORM 与 Node 运行时能力；研究结论与止损条件见 [Cloudflare 运行时兼容研究与止损结论](../design/governance/archive/cloudflare-runtime-study.md)。
  - Cloudflare R2 可继续作为对象存储接入；Scheduled Events 相关触发适配与 [wrangler.toml](../../wrangler.toml) 配置当前保留为外围能力设计 / 实验入口；`pnpm deploy:wrangler` 仅用于 wrangler 侧适配调试，不应解读为整站 Cloudflare 运行时已受支持，也不应作为生产环境整站部署命令。

## 6. 排障指引 (Troubleshooting)

- **安装向导卡在第一步**: 先查看向导里的“部署路径”和阻塞项摘要，再回到本页“部署前体检”与“核心必填”逐项比对。
- **认证回调错误**: 检查 `NUXT_PUBLIC_SITE_URL` 与 `NUXT_PUBLIC_AUTH_BASE_URL` 是否都使用最终公开域名，且协议一致。
- **定时任务返回 401**: 检查触发方式是否和当前配置一致。
  - Vercel Cron 模式：`CRON_SECRET`
  - Token 模式：`TASKS_TOKEN`
  - HMAC 模式：`WEBHOOK_SECRET`
- **Volcengine ASR 未生效**: 优先检查 `ASR_VOLCENGINE_APP_ID` / `ASR_VOLCENGINE_ACCESS_KEY` / `ASR_VOLCENGINE_CLUSTER_ID`，其次再检查通用 `VOLCENGINE_*` 回退配置。
- **AI 兼容接口报错**: 检查 `AI_API_ENDPOINT` 是否需要带 `/v1` 后缀。
- **直传仍走代理上传**: 检查 `STORAGE_TYPE` 是否为 `s3` 或 `r2`，并确认对象存储凭据、Bucket 与公开地址已配置完整。
- **本地上传资源 404**: 检查 `LOCAL_STORAGE_DIR` 是否存在，以及 `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` 是否与实际静态路径匹配。
- **Vercel / Netlify 首启后数据重置或管理员丢失**: 先确认当前是否仍在使用 SQLite 默认值。Serverless 路径必须切换到外部 `DATABASE_URL`。
- **Vercel / Netlify 能打开站点但上传失败**: 多半仍在使用 `STORAGE_TYPE=local`。这属于已知组合冲突，请改为 `s3`、`r2` 或 `vercel_blob`。
- **Cloudflare Pages / Workers 运行时报 TypeORM / Node 兼容错误**: 这是当前已知边界，不是部署步骤遗漏。请改用 Vercel、Docker 或自托管 Node 环境作为应用主体；如需 Cloudflare，当前仅保留 R2 / Scheduled Events 等外围能力接入。
- **Cloudflare D1 是否能直接替代当前数据库**: 不能。当前主栈仍围绕 TypeORM 与 `sqlite/mysql/postgres` 三类驱动组织，D1 只应继续保留为后续条件触发型研究项，详见 [Cloudflare 运行时兼容研究与止损结论](../design/governance/archive/cloudflare-runtime-study.md)。
- **Umami 启动成功但站点无统计数据**: 先确认 `NUXT_PUBLIC_UMAMI_ANALYTICS` 的 `websiteId` 与 `scriptUrl` 指向同一 Umami 实例，并检查 Umami 映射端口（默认 `3001`）是否可从公网访问。

## 7. 更多参考资源 (References)

- **[环境配置与系统设置映射 (Variables & Settings Mapping)](./variables)**: 查看变量和设置中心键名的大致对应关系。
- **[完整环境变量示例文件 (.env.full.example)](../../.env.full.example)**: 查看当前版本支持的完整环境变量矩阵。
- **[系统集成设计文档](../design/modules/index)**: 了解各功能模块的技术边界与集成方式。

部署原则不变：**先把核心变量配齐让系统稳定跑起来，再按模块逐步点亮 AI、存储、任务和商业化能力。**
