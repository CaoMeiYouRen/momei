# 环境配置与系统设置映射 (Variables & Settings Mapping)

本页是环境变量与系统设置映射的完整事实源。只想先把站点跑起来时，先看下面的“常用配置”，再按需查完整映射表；任务型步骤见[快速开始](./quick-start.md)、[部署指南](./deploy.md)与[排障指引](./troubleshooting.md)。

## 0. 常用配置（先看这里）

| 场景 | 变量 | 说明 |
| :--- | :--- | :--- |
| 认证与部署 | `AUTH_SECRET` | 正式环境必填；随机长字符串，多实例必须一致 |
| 公开地址 | `NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` | 使用最终公开域名，协议保持一致 |
| 数据库 | `DATABASE_URL` | `sqlite:` / `mysql:` / `postgres:`；Serverless 必须外部数据库 |
| 对象存储 | `STORAGE_TYPE`、`ASSET_PUBLIC_BASE_URL` | Serverless 不用 `local`；切换 CDN 时同步公共地址 |
| AI 文本与配额 | `AI_ENABLED`、`AI_PROVIDER`、`AI_API_KEY`、`AI_MODEL`、`AI_QUOTA_ENABLED` | 标题、摘要、打标、翻译与额度治理 |
| 定时任务 | `CRON_SECRET`、`TASKS_TOKEN`、`WEBHOOK_SECRET` | 三选一，必须与触发方式一致 |
| 邮件与订阅 | `EMAIL_*`、`LISTMONK_*` | Newsletter 与通知投递 |
## 1. 核心概念说明

### 1.1 配置来源优先级
墨梅采用 **环境变量优先** 的策略：
1. **环境变量 (ENV)**: 最高优先级。如果配置了 ENV，数据库中的对应值将被忽略，且管理后台通常会显示为“只读”或“受限”状态。
2. **系统设置 (Database)**: 若未配置 ENV，系统会尝试从数据库 `setting` 表中读取。这部分内容可以通过管理后台的“系统设置”界面进行热修改。
3. **硬编码默认值**: 若以上两者均无，则回退到代码中的默认值。

### 1.2 配置等级 (Config Level)
用于控制该配置项在 API 响应中的可见性：
- **Level 0 (公开)**: 任何人可见（如站点名称、Logo）。
- **Level 1 (受限)**: 仅登录用户可见。
- **Level 2 (管理)**: 仅管理员可见（支持脱敏显示）。
- **Level 3 (内核)**: 仅服务端可见，永远不会通过 API 返回给前端（如 `AUTH_SECRET`）。

### 1.3 注入时机：构建期 vs 运行期 (Build-time vs Runtime)

`nuxt.config.ts` 只在**构建期**执行，运行期注入只认 `NUXT_*` 前缀。因此：

- **运行期可注入**（容器启动时设置即可，无需重建镜像）：`NUXT_PUBLIC_*`（映射到 `runtimeConfig.public`）、`NUXT_*`（映射到私有 `runtimeConfig`），以及在服务端代码里直接读取的私有密钥（如 `GITHUB_CLIENT_SECRET` / `GOOGLE_CLIENT_SECRET` / `AUTH_CAPTCHA_SECRET_KEY` / `CRON_SECRET` / `TASKS_TOKEN` / `WEBHOOK_SECRET`）。
- **构建期专属**（必须在构建环境提供，运行期设置不生效）：`KV_REST_API_URL`（决定 Nitro 缓存驱动）、`i18n.baseUrl` / sitemap 中使用的站点地址等被写入静态产物的值。
- 依赖私有密钥的**派生开关**（如「社交登录是否可用」）不能写进 `public` 配置——构建期会被固化为 `false`；正确做法是服务端按请求注入（见 [开发规范 §7.1](../standards/development.md#71-构建期与运行期的注入口径-build-time-vs-runtime)）。

> 该口径适用于 SSR / 容器部署；`nuxt generate` 的静态产物仍会把 `public` 值固化在构建期。回归守卫见 `tests/modules/runtime-config-env-injection.test.ts`。

### 1.4 脱敏类型 (Mask Type)
- **none**: 原样显示。
- **password**: 全部遮蔽 (********)。
- **key**: 保留前 4 位和后 4 位，中间遮蔽 (sk-a...bc12)。
- **email**: 邮箱脱敏 (a***@example.com)。

---

## 2. 完整映射表 (Mapping Table)

### 2.1 基础核心 (Essential)
这些变量通常由系统初始化时锁定，建议仅通过环境变量配置。

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `NUXT_PUBLIC_APP_NAME` | `site_name` / `site_title` | 0 | none | 站点名称，同时影响标题与部分公开文案 |
| `NUXT_PUBLIC_SITE_URL` | - | 0 | none | 运行时公开站点 URL，用于 SEO、Sitemap、RSS 和公开链接生成 |
| `AUTH_SECRET` | - | 3 | password | **核心密钥**，不进入数据库，仅限 ENV |
| `NUXT_PUBLIC_AUTH_BASE_URL` | `site_url` | 0 | none | Better Auth 回调地址，系统设置锁定态主要基于此变量 |
| `NUXT_PUBLIC_POST_COPYRIGHT` | `post_copyright` | 0 | none | 默认文章版权协议类型（兼容旧变量 `NUXT_PUBLIC_DEFAULT_COPYRIGHT`） |
| `NUXT_PUBLIC_CONTACT_EMAIL` | `contact_email` | 0 | none | 站点公开联系邮箱；因已通过 `/api/settings/public` 公开返回，后台设置页不再额外脱敏 |
| `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER` | `site_copyright_owner` | 0 | none | 站点版权展示的版权所有者（兼容旧变量 `NUXT_PUBLIC_FOOTER_COPYRIGHT_OWNER`） |
| `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR` | `site_copyright_start_year` | 0 | none | 站点版权年份区间的起始年份（兼容旧变量 `NUXT_PUBLIC_FOOTER_COPYRIGHT_START_YEAR`） |
| `MACHINE_ID` | - | 3 | none | 分布式 ID 机器码 (0-1023) |

### 2.2 AI 引擎 (AI Integration)
控制全站 AI 赋能的核心开关。

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `AI_ENABLED` | `ai_enabled` | 0 | none | 是否启用全站 AI 功能 |
| `AI_PROVIDER` | `ai_provider` | 2 | none | 文本 AI 提供商 (openai/siliconflow 等) |
| `AI_API_KEY` | `ai_api_key` | 2 | key | AI 服务商生成的 API 密钥 |
| `AI_MODEL` | `ai_model` | 2 | none | 默认执行模型名称 |
| `AI_API_ENDPOINT` | `ai_endpoint` | 2 | none | API 代理/转发地址 |
| `AI_HEAVY_TASK_TIMEOUT` | - | 3 | none | TTS / ASR / 图片生成等重任务的统一超时窗口 |
| `AI_TEXT_DIRECT_RETURN_MAX_CHARS` | - | 3 | none | 文本翻译在同步直返和异步任务之间切换的字符阈值 |
| `AI_FALLBACK_PROVIDER` | `ai_fallback_provider` | 2 | none | 备用 AI 提供商（openai/siliconflow 等），主提供商失败时自动切换；分 text/image 两套独立配置 |
| `AI_FALLBACK_API_KEY` | `ai_fallback_api_key` | 2 | key | 备用 AI API 密钥 |
| `AI_FALLBACK_MODEL` | `ai_fallback_model` | 2 | none | 备用执行模型名称 |
| `AI_FALLBACK_ENDPOINT` | `ai_fallback_endpoint` | 2 | none | 备用 API 代理/转发地址 |
| `AI_TEXT_TASK_CHUNK_SIZE` | - | 3 | none | 长文本翻译任务的默认分块大小 |
| `AI_TEXT_TASK_CONCURRENCY` | - | 3 | none | 长文本翻译任务的默认并发度 |
| `GEMINI_API_TOKEN` | `gemini_api_token` | 2 | key | Gemini 独立 Token 鉴权 |
| `AI_IMAGE_ENABLED` | `ai_image_enabled` | 0 | none | 是否启用 AI 图像能力 |
| `AI_IMAGE_PROVIDER` | `ai_image_provider` | 2 | none | AI 图像提供商 |
| `AI_IMAGE_API_KEY` | `ai_image_api_key` | 2 | key | AI 图像 API Key |
| `AI_IMAGE_MODEL` | `ai_image_model` | 2 | none | AI 图像模型 |
| `AI_IMAGE_ENDPOINT` | `ai_image_endpoint` | 2 | none | AI 图像兼容接口或代理端点 |
| `AI_IMAGE_FALLBACK_PROVIDER` | `ai_image_fallback_provider` | 2 | none | AI 图像备用提供商，主提供商失败时自动切换 |
| `AI_IMAGE_FALLBACK_API_KEY` | `ai_image_fallback_api_key` | 2 | key | AI 图像备用 API 密钥 |
| `AI_IMAGE_FALLBACK_MODEL` | `ai_image_fallback_model` | 2 | none | AI 图像备用模型名称 |
| `AI_IMAGE_FALLBACK_ENDPOINT` | `ai_image_fallback_endpoint` | 2 | none | AI 图像备用 API 代理/转发地址 |
| `AI_QUOTA_ENABLED` | `ai_quota_enabled` | 2 | none | 是否启用 AI 分级额度治理 |
| `AI_QUOTA_POLICIES` | `ai_quota_policies` | 2 | none | AI 配额策略 JSON，支持 global / role / trust_level / user 多层覆盖 |
| `AI_ALERT_THRESHOLDS` | `ai_alert_thresholds` | 2 | none | AI 告警阈值 JSON，覆盖额度、成本与失败突增告警 |
| `ASR_ENABLED` | `asr_enabled` | 0 | none | 语音转文字 (ASR) 开关 |
| `ASR_PROVIDER` | `asr_provider` | 2 | none | ASR 提供商 |
| `ASR_API_KEY` | `asr_api_key` | 2 | key | ASR 通用 API Key |
| `ASR_MODEL` | `asr_model` | 2 | none | ASR 默认模型或资源 ID |
| `ASR_ENDPOINT` | `asr_endpoint` | 2 | none | ASR 兼容接口或直连端点 |
| `ASR_SILICONFLOW_API_KEY` | `asr_siliconflow_api_key` | 2 | key | SiliconFlow ASR 专用 Key |
| `ASR_SILICONFLOW_MODEL` | `asr_siliconflow_model` | 2 | none | SiliconFlow ASR 专用模型 |
| `ASR_VOLCENGINE_APP_ID` | `asr_volcengine_app_id` | 2 | none | Volcengine ASR 专用 App ID |
| `ASR_VOLCENGINE_ACCESS_KEY` | `asr_volcengine_access_key` | 2 | key | Volcengine ASR 专用 Access Key |
| `ASR_VOLCENGINE_SECRET_KEY` | `asr_volcengine_secret_key` | 2 | password | Volcengine ASR 专用 Secret Key |
| `ASR_VOLCENGINE_CLUSTER_ID` | `asr_volcengine_cluster_id` | 2 | none | Volcengine ASR 专用资源 ID |
| `TTS_ENABLED` | `tts_enabled` | 0 | none | 文字转语音 (TTS) 开关 |
| `TTS_PROVIDER` | `tts_provider` | 2 | none | TTS 提供商 |
| `TTS_API_KEY` | `tts_api_key` | 2 | key | TTS API Key，默认可回退复用 `AI_API_KEY` |
| `TTS_ENDPOINT` | `tts_endpoint` | 2 | none | TTS 兼容接口或代理端点 |
| `TTS_DEFAULT_MODEL` | `tts_model` | 2 | none | 默认 TTS 模型 |
| `TTS_DEFAULT_VOICE` | - | 2 | none | 默认 TTS 音色 |
| `TTS_FRONTEND_DIRECT` | - | 2 | none | 显式启用 TTS 前端直连模式（仅 Volcengine）。默认在 Serverless 环境自动启用；内部与外部 TTS 任务入口都会返回 `frontend-direct` |
| `TTS_CREDENTIAL_TTL_SECONDS` | `tts_credential_ttl_seconds` | 2 | none | TTS 前端直连凭证有效期（秒）。默认 600（10min），范围 [300, 43200]；仅用于 Volcengine 临时 JWT |

### 2.3 数据库与存储 (Storage & DB)

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `DATABASE_URL` | - | 3 | password | 数据库连接串，不进入数据库 |
| `REDIS_URL` | - | 3 | password | 缓存/限流连接串 |
| `STORAGE_TYPE` | `storage_type` | 2 | none | 存储引擎，规范值为 `local` / `s3` / `r2` / `vercel_blob`，兼容旧值 `vercel-blob` |
| `LOCAL_STORAGE_DIR` | `local_storage_dir` | 2 | none | 本地存储目录 |
| `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` | `local_storage_base_url` | 2 | none | 本地静态资源公开前缀 |
| `LOCAL_STORAGE_MIN_FREE_SPACE` | `local_storage_min_free_space` | 2 | none | 本地磁盘剩余空间保护阈值 |
| `S3_ENDPOINT` | `s3_endpoint` | 2 | none | S3 兼容存储 endpoint |
| `S3_BUCKET_NAME` | `s3_bucket` | 2 | none | S3 兼容存储桶名称 |
| `S3_REGION` | `s3_region` | 2 | none | S3 区域 |
| `S3_ACCESS_KEY_ID` | `s3_access_key` | 2 | key | S3 兼容存储的归档 Key |
| `S3_SECRET_ACCESS_KEY` | `s3_secret_key` | 2 | password | S3 兼容存储的机密密钥 |
| `S3_BASE_URL` | `s3_base_url` | 2 | none | S3 兼容存储的公共访问域名 |
| `BUCKET_PREFIX` | `s3_bucket_prefix` | 2 | none | 兼容旧配置的对象前缀 |
| `ASSET_PUBLIC_BASE_URL` | `asset_public_base_url` | 2 | none | 静态资源统一公共访问前缀，优先级高于驱动 base_url |
| `ASSET_OBJECT_PREFIX` | `asset_object_prefix` | 2 | none | 静态资源统一对象前缀，优先级高于 `s3_bucket_prefix` |
| `CLOUDFLARE_R2_ACCOUNT_ID` | `cloudflare_r2_account_id` | 2 | none | Cloudflare R2 账户 ID |
| `CLOUDFLARE_R2_ACCESS_KEY` | `cloudflare_r2_access_key` | 2 | key | Cloudflare R2 Access Key |
| `CLOUDFLARE_R2_SECRET_KEY` | `cloudflare_r2_secret_key` | 2 | password | Cloudflare R2 Secret Key |
| `CLOUDFLARE_R2_BUCKET` | `cloudflare_r2_bucket` | 2 | none | Cloudflare R2 存储桶 |
| `CLOUDFLARE_R2_BASE_URL` | `cloudflare_r2_base_url` | 2 | none | Cloudflare R2 公共访问域名 |
| `BLOB_READ_WRITE_TOKEN`| `vercel_blob_token` | 3 | password | Vercel Blob 专有令牌 |

说明：浏览器直传目前在 `STORAGE_TYPE=s3` 或 `STORAGE_TYPE=r2` 时优先走预签名 `PUT` 上传；其他驱动仍回退到服务端代理上传。对前端 TTS 来说，这意味着 `local` / `vercel_blob` 仍支持“浏览器合成 + 服务端上传”的混合链路，但不属于纯前端直传 OSS。

### 2.4 认证与系统安全 (Security)

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `ALLOW_REGISTRATION` | `allow_registration` | 0 | none | 是否开放新用户注册 |
| `ANONYMOUS_LOGIN_ENABLED`| `anonymous_login_enabled`| 0 | none | 是否开启免密匿名访问 |
| `ENABLE_CAPTCHA` | `enable_captcha` | 0 | none | 是否启用验证码 |
| `NUXT_PUBLIC_GITHUB_CLIENT_ID`| `github_client_id` | 2 | none | GitHub OAuth ID |
| `GITHUB_CLIENT_SECRET` | `github_client_secret` | 3 | password | GitHub OAuth Secret (系统锁定) |
| `NUXT_PUBLIC_AUTH_CAPTCHA_PROVIDER` | `captcha_provider` | 2 | none | 验证码提供商 |
| `NUXT_PUBLIC_AUTH_CAPTCHA_SITE_KEY` | `captcha_site_key` | 2 | none | 验证码站点公钥 |
| `AUTH_CAPTCHA_SECRET_KEY` | `captcha_secret_key` | 3 | password | 验证码密钥 (系统锁定) |
| `MOMEI_INSTALL_TOKEN` | - | 3 | password | 安装接口令牌；配置后安装 API 必须携带 `X-Install-Token` 或 `?token=` |
| `MOMEI_ALLOW_PUBLIC_INSTALL` | - | 3 | none | 是否允许公网来源执行安装，默认 `false`（仅回环/私网可安装） |
| `TRUST_PROXY` | - | 3 | none | 是否信任反向代理传入的 `X-Forwarded-For` / `X-Real-IP`；默认 `false` |
| `MOMEI_ALLOW_PRIVATE_OUTBOUND` | - | 3 | none | 是否允许服务端访问私网/回环地址；默认 `false`，用于阻断 SSRF |
| `MOMEI_ALLOW_DEMO_IN_PRODUCTION` | - | 3 | none | 是否允许生产环境启用 Demo/Test 模式；默认 `false` |

#### 2.4.1 部署与出站安全约束 (Deployment & Outbound Security)

- **安装接口**：`/api/install/*`（`status` 除外）在安装完成前受访问守卫保护。配置 `MOMEI_INSTALL_TOKEN` 时必须携带 `X-Install-Token`；未配置时默认只允许回环/私网来源。只有显式设置 `MOMEI_ALLOW_PUBLIC_INSTALL=true` 才允许公网安装。
- **反向代理**：仅在请求确实经过受信代理且代理会覆盖 `X-Forwarded-For` 时设置 `TRUST_PROXY=true`；否则客户端可伪造来源 IP 绕过限流。未开启时，限流与审计使用 socket 地址。
- **限流**：限流桶按 pathname 计数，query string 不参与 key；`TRUST_PROXY` 决定来源 IP 的取值口径。
- **上传**：上传路径前缀拒绝 `.` / `..` 与非白名单字符；HTML / SVG / JS / PHP / Shell 等危险扩展名始终拒绝；图片与音频另有扩展名白名单。
- **出站请求**：友链巡检、外部 Feed、AI 图片回源、音频探测与 Web Push 统一经过 SSRF 校验，拒绝回环、私网、链路本地、CGNAT、组播与云元数据地址；确需访问内网时才开启 `MOMEI_ALLOW_PRIVATE_OUTBOUND`。
- **定时任务**：生产环境访问 `/_scheduled` 或 `/api/tasks/run-scheduled` 必须配置 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` 之一。
- **Demo / Test 模式**：生产环境默认禁用；必须显式设置 `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true` 才生效，且 Demo 密码不再提供默认值。

### 2.5 运维与视觉服务 (Operations)

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `CRON_SECRET` | - | 3 | password | Vercel Cron Bearer 鉴权密钥 |
| `TASKS_TOKEN` | - | 3 | password | Webhook 任务鉴权令牌 |
| `WEBHOOK_SECRET` | - | 3 | password | Webhook HMAC 验签密钥 |
| `TASK_CRON_EXPRESSION` | - | 3 | none | 自部署环境主任务 Cron 表达式，默认每 5 分钟执行一次；统一处理文章 / 营销调度与 AI 媒体超时补偿 |
| `FRIEND_LINKS_CHECK_CRON` | - | 3 | none | 自部署环境独立友链巡检 Cron 表达式，默认每天 UTC 02:00 执行一次 |
| `ENABLE_CRON_JOB` | - | 3 | none | 在非生产环境显式启用自部署内置 Cron；默认仅生产环境自动注册 |
| `DISABLE_CRON_JOB` | - | 3 | none | 显式禁用自部署环境内置 Cron |
| `NUXT_PUBLIC_BAIDU_ANALYTICS_ID`| `baidu_analytics` | 0 | none | 百度统计 ID |
| `NUXT_PUBLIC_UMAMI_ANALYTICS` | `umami_analytics` | 0 | none | Umami 统计配置（JSON，含 `websiteId` 与 `scriptUrl`） |
| `NUXT_PUBLIC_SENTRY_DSN` | - | 0 | key | Sentry 前后端共享监控 DSN |
| `LOG_LEVEL` | - | 3 | none | 全局日志等级，可选 `silly` / `debug` / `http` / `info` / `warn` / `error`；未设置时开发环境默认 `silly`、生产环境默认 `http` |
| `LOGFILES` | - | 3 | none | 是否开启文件日志；`true` 时按日写入 `LOG_DIR` 目录并在 Serverless 环境下自动降级为关闭 |
| `LOG_DIR` | - | 3 | none | 文件日志输出目录，相对路径以项目根目录为基准，默认 `logs` |
| `AXIOM_DATASET_NAME` | - | 3 | none | Axiom 数据集名称；与 `AXIOM_API_TOKEN` 同时配置后才会启用 Axiom 日志传输 |
| `AXIOM_API_TOKEN` | - | 3 | password | Axiom API Token，基础设施鉴权密钥；不在管理后台暴露 |
| `NUXT_PUBLIC_LIVE2D_ENABLED`| `live2d_enabled` | 0 | none | 看板娘系统开关 |

#### 2.5.1 日志与 Axiom 集成 (Logging and Axiom Integration)

墨梅博客使用 [Winston](https://github.com/winstonjs/winston) 作为统一日志通道，并通过 [`@axiomhq/winston`](https://github.com/axiomhq/axiom-js/tree/main/packages/winston) 将日志按需推送到 [Axiom](https://axiom.co/)。`server/utils/logger.ts` 负责组装以下传输：

- **控制台输出** — 始终启用，开发环境带颜色，Serverless 环境自动关闭颜色。
- **文件日志** — 仅当 `LOGFILES=true` 且不在 Serverless 环境时启用，按日轮转（`%DATE%.log` + `%DATE%.errors.log`），单文件最大 20m，保留 31 天。
- **Axiom 传输** — 当 `AXIOM_DATASET_NAME` 与 `AXIOM_API_TOKEN` 同时配置时启用；同时接管 `exceptionHandlers` 与 `rejectionHandlers`，未捕获异常与 Promise 拒绝也会一并上报。

**启用 Axiom（推荐方式）**：

1. 在 Axiom 控制台创建 Dataset（建议命名 `momei-prod`）。
2. 在 Settings → API Tokens 生成一个 `Ingest` 权限的 Token。
3. 在 `.env` 中填写：
   ```dotenv
   AXIOM_DATASET_NAME=momei-prod
   AXIOM_API_TOKEN=xaat-xxxxxxxx
   ```
4. 重新部署应用即可，无需修改代码。

**查询指引**：

- 进入 Axiom 控制台 → Datasets → 选择对应 Dataset → Query，使用 APL（Axiom Processing Language）按 `level`、`msg`、tag 等字段检索。
- 常用示例：
  ```apl
  ['momei-prod']
  | where ['level'] == "error"
  | where _time > ago(24h)
  | summarize count() by bin(_time, 1h)
  ```
- 通过 Monitor 与 Notifier 接入告警（Slack / Email / Webhook 等）。

**关闭方式**：

- 任意时刻清空 `AXIOM_DATASET_NAME` 或 `AXIOM_API_TOKEN`，重启服务后 Axiom 传输自动从 Winston transport 列表中移除，控制台与文件日志不受影响。

**注意事项**：

- `AXIOM_API_TOKEN` 属于 `@internalOnly` 基础设施密钥，仅通过环境变量注入，不进入数据库与系统设置页。
- `LOGFILES=true` 在 Serverless 环境中会输出告警并自动降级为关闭，避免写入只读文件系统。
- Axiom 免费额度为每月 500GB 摄入 + 30 天保留；超出后按用量计费，请结合日志量评估。

### 2.6 API 限流配置 (Rate Limiting)

限流规则定义在 `server/utils/rate-limit-config.ts` 中，每条规则可通过同名环境变量覆盖默认值。

命名规则：`NUXT_RATE_LIMIT_<RULE_NAME>_MAX`（最大请求数） / `NUXT_RATE_LIMIT_<RULE_NAME>_WINDOW`（时间窗口秒数）

| 环境变量 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `NUXT_RATE_LIMIT_EXTERNAL_MAX` | 300 | 外部 API（CLI/MCP 导入导出等批量操作）每分钟最大请求数 |
| `NUXT_RATE_LIMIT_EXTERNAL_WINDOW` | 60 | 外部 API 限流窗口（秒） |
| `NUXT_RATE_LIMIT_AI_MAX` | 10 | AI 接口每分钟最大请求数，防止 API 费用超支 |
| `NUXT_RATE_LIMIT_AI_WINDOW` | 60 | AI 接口限流窗口（秒） |
| `NUXT_RATE_LIMIT_AI_STATUS_MAX` | 30 | AI 任务轮询每分钟最大请求数 |
| `NUXT_RATE_LIMIT_SEARCH_MAX` | 5 | 搜索每分钟最大请求数，防止全文搜索压力过大 |
| `NUXT_RATE_LIMIT_DEFAULT_POST_MAX` | 20 | 通用写请求（POST/PATCH/PUT/DELETE）每分钟最大请求数 |
| `NUXT_RATE_LIMIT_DEFAULT_POST_WINDOW` | 60 | 通用写请求限流窗口（秒） |
| `NUXT_RATE_LIMIT_DEFAULT_GET_MAX` | 60 | 通用读请求（GET）每分钟最大请求数 |
| `NUXT_RATE_LIMIT_DEFAULT_GET_WINDOW` | 60 | 通用读请求限流窗口（秒） |

### 2.7 第三方与内容分发 (Third-party & Distribution)

| 环境变量 | 系统设置键名 (SettingKey) | 等级 | 脱敏 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `MEMOS_ENABLED` | `memos_enabled` | 2 | none | 是否启用 Memos 发布同步 |
| `MEMOS_INSTANCE_URL` | `memos_instance_url` | 2 | none | Memos 实例地址 |
| `MEMOS_ACCESS_TOKEN` | `memos_access_token` | 2 | password | Memos API Token |
| `MEMOS_DEFAULT_VISIBILITY` | `memos_default_visibility` | 2 | none | Memos 默认可见性 |
| `LISTMONK_ENABLED` | `listmonk_enabled` | 2 | none | 是否启用 listmonk Newsletter 外部分发 |
| `LISTMONK_INSTANCE_URL` | `listmonk_instance_url` | 2 | none | listmonk 后台实例地址 |
| `LISTMONK_USERNAME` | `listmonk_username` | 2 | none | listmonk 管理员用户名 |
| `LISTMONK_ACCESS_TOKEN` | `listmonk_access_token` | 2 | password | listmonk API Access Token |
| `LISTMONK_DEFAULT_LIST_IDS` | `listmonk_default_list_ids` | 2 | none | 默认接收列表 ID，逗号分隔 |
| `LISTMONK_CATEGORY_LIST_MAP` | `listmonk_category_list_map` | 2 | none | 分类到 listmonk 列表的 JSON 映射 |
| `LISTMONK_TAG_LIST_MAP` | `listmonk_tag_list_map` | 2 | none | 标签到 listmonk 列表的 JSON 映射 |
| `LISTMONK_TEMPLATE_ID` | `listmonk_template_id` | 2 | none | 可选的 listmonk 模板 ID |
| `HEXO_SYNC_ENABLED` | `hexo_sync_enabled` | 2 | none | 是否启用将 Hexo 风格文章导出同步到远程仓库 |
| `HEXO_SYNC_PROVIDER` | `hexo_sync_provider` | 2 | none | 仓库提供商，当前支持 `github` / `gitee` |
| `HEXO_SYNC_OWNER` | `hexo_sync_owner` | 2 | none | 目标仓库 Owner / 命名空间 |
| `HEXO_SYNC_REPO` | `hexo_sync_repo` | 2 | none | 目标仓库名称 |
| `HEXO_SYNC_BRANCH` | `hexo_sync_branch` | 2 | none | 同步写入的目标分支，默认 `main` |
| `HEXO_SYNC_POSTS_DIR` | `hexo_sync_posts_dir` | 2 | none | 仓库内文章目录，默认 `source/_posts` |
| `HEXO_SYNC_ACCESS_TOKEN` | `hexo_sync_access_token` | 3 | password | 仓库写入令牌，后台仅脱敏展示；若通过环境变量注入则保持锁定 |

说明：当 `LISTMONK_ENABLED=true` 时，营销 Campaign 发送会优先切换到 listmonk。若本地 Campaign 已记录远端 `remoteCampaignId`，后续重发会走更新而不是重新创建；若远端请求失败，系统会把失败原因、人工处理建议与远端 ID 一并回写到投递审计与 Campaign 元数据中。

补充：`HEXO_SYNC_*` 已接入后台“系统设置 -> 第三方集成”面板。`HEXO_SYNC_ACCESS_TOKEN` 在后台按密码字段脱敏展示；若部署层同时提供同名环境变量，则该字段会被系统判定为 ENV 锁定，后台只读。

---

## 3. 锁定机制与注意事项

1. **环境变量锁定 (FORCED_ENV_LOCKED)**: 
   由于部分第三方库 (如 Better-Auth) 会避开系统设置直接读取 `process.env`，因此针对 `SITE_URL`、`GITHUB_*`、`GOOGLE_*` 以及 `CAPTCHA_*` 等配置，系统强制执行环境变量锁定策略，无法在管理后台进行修改。

2. **内部独占 (INTERNAL_ONLY)**:
   `DATABASE_URL`、`REDIS_URL` 和 `AUTH_SECRET` 是系统的命脉，它们永远不会出现在数据库中，也不会在后台设置界面显示，必须通过宿主机环境变量传入。

3. **热更新响应**:
   非锁定类的配置在后台修改后通常会立即生效（部分存储引擎切换可能需要重启服务以重置驱动）。

4. **调度相关补充**:
   `WEBHOOK_TIMESTAMP_TOLERANCE` 这个变量名目前仍保留在示例文件中，但当前实现尚未真正读取；Webhook 时间戳容差默认固定为 5 分钟。

5. **公开字段不重复脱敏**:
   若某个设置键已经通过 `/api/settings/public` 以原值公开返回，则系统设置页会优先按公开字段处理，不再额外做 `email` / `key` 类脱敏展示，以免出现“公开接口能看到原值，后台反而只看到掩码”的无效遮罩。
