---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# Variables & Settings Mapping

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../guide/variables.md) shall prevail.
:::

This page lists the environment variables used by Momei and their corresponding internal settings keys (`SettingKey`), visibility levels, and masking rules.

## 0. Common Configuration (Start Here)

| Scenario | Variables | Notes |
| :--- | :--- | :--- |
| Auth & deployment | `AUTH_SECRET` | Required in production; a long random string, identical across instances |
| Public URLs | `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL` | Use the final public domain with a consistent protocol |
| Database | `DATABASE_URL` | `sqlite:` / `mysql:` / `postgres:`; serverless deployments require an external database |
| Object storage | `STORAGE_TYPE`, `ASSET_PUBLIC_BASE_URL` | Do not use `local` on serverless; update the public base URL when switching CDN |
| AI text & quota | `AI_ENABLED`, `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_QUOTA_ENABLED` | Titles, summaries, tagging, translation, and quota governance |
| Scheduled tasks | `CRON_SECRET`, `TASKS_TOKEN`, `WEBHOOK_SECRET` | Pick one and keep it consistent with the trigger method |
| Email & subscriptions | `EMAIL_*`, `LISTMONK_*` | Newsletter and notification delivery |

## 1. Core Concepts

### 1.1 Configuration Priority

Momei uses an **environment-variable-first** strategy:

1. **Environment variables (ENV)**: Highest priority. If a value exists in ENV, the database value is ignored and the admin panel usually shows the field as read-only or restricted.
2. **System settings (Database)**: If no ENV is set, the system reads from the `setting` table. These values can usually be updated from the admin settings panel.
3. **Hard-coded defaults**: If neither ENV nor database values exist, the code falls back to its default values.

### 1.2 Config Levels

These levels control how much of a setting can appear in API responses:

- **Level 0 (public)**: Visible to everyone, such as site name or logo.
- **Level 1 (restricted)**: Visible only to authenticated users.
- **Level 2 (admin)**: Visible only to administrators and may be masked.
- **Level 3 (kernel)**: Server-only values that are never exposed to the frontend, such as `AUTH_SECRET`.

### 1.3 Injection Timing (Build-time vs Runtime)

`nuxt.config.ts` runs only at build time, and runtime injection only recognizes the `NUXT_*` prefix.

- **Runtime-injectable** (setting them when the container starts is enough): `NUXT_PUBLIC_*`, `NUXT_*`, and private secrets read by server code at runtime (`GITHUB_CLIENT_SECRET`, `AUTH_CAPTCHA_SECRET_KEY`, `CRON_SECRET`, etc.).
- **Build-time only** (must be present in the build environment): `KV_REST_API_URL` (Nitro cache driver), i18n / sitemap base URLs baked into static output.
- Derived switches that depend on private secrets (for example OAuth availability) must be injected per request by a server plugin instead of being written into `public` config, which would freeze them at build time.

> This applies to SSR / container deployments; `nuxt generate` freezes public values at build time.

### 1.4 Mask Types

- **none**: Displayed as-is.
- **password**: Fully hidden as `********`.
- **key**: Keeps the first and last few characters visible, masking the middle.
- **email**: Masks the local part of an email address.

## 2. Mapping Table

### 2.1 Essentials

These values are usually locked at startup and should normally be managed through environment variables only.

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `NUXT_PUBLIC_APP_NAME` | `site_name` / `site_title` | 0 | none | Site name used by public title and branding text |
| `NUXT_PUBLIC_SITE_URL` | - | 0 | none | Public site URL used for SEO, sitemap, RSS, and absolute links |
| `AUTH_SECRET` | - | 3 | password | Core secret, ENV-only |
| `NUXT_PUBLIC_AUTH_BASE_URL` | `site_url` | 0 | none | Better Auth callback base URL; the settings UI lock state is mainly based on this variable |
| `NUXT_PUBLIC_POST_COPYRIGHT` | `post_copyright` | 0 | none | Default post copyright license (legacy alias: `NUXT_PUBLIC_DEFAULT_COPYRIGHT`) |
| `NUXT_PUBLIC_CONTACT_EMAIL` | `contact_email` | 0 | email | Public contact email |
| `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER` | `site_copyright_owner` | 0 | none | Site copyright owner (legacy alias: `NUXT_PUBLIC_FOOTER_COPYRIGHT_OWNER`) |
| `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR` | `site_copyright_start_year` | 0 | none | Site copyright year range start (legacy alias: `NUXT_PUBLIC_FOOTER_COPYRIGHT_START_YEAR`) |
| `MACHINE_ID` | - | 3 | none | Distributed ID machine code (0-1023) |

### 2.2 AI Integration

These variables control the site-wide AI capabilities.

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `AI_ENABLED` | `ai_enabled` | 0 | none | Global AI switch |
| `AI_PROVIDER` | `ai_provider` | 2 | none | Text AI provider |
| `AI_API_KEY` | `ai_api_key` | 2 | key | Provider API key |
| `AI_MODEL` | `ai_model` | 2 | none | Default text model |
| `AI_API_ENDPOINT` | `ai_endpoint` | 2 | none | API endpoint or proxy |
| `AI_HEAVY_TASK_TIMEOUT` | - | 3 | none | Shared timeout window for TTS, ASR, image generation, and other heavy jobs |
| `AI_TEXT_DIRECT_RETURN_MAX_CHARS` | - | 3 | none | Character threshold for switching long-text translation to async task mode |
| `AI_FALLBACK_PROVIDER` | `ai_fallback_provider` | 2 | none | Backup AI provider (openai/siliconflow, etc.); auto-switches when the primary provider fails; two independent config sets for text and image |
| `AI_FALLBACK_API_KEY` | `ai_fallback_api_key` | 2 | key | Backup AI API key |
| `AI_FALLBACK_MODEL` | `ai_fallback_model` | 2 | none | Backup model name |
| `AI_FALLBACK_ENDPOINT` | `ai_fallback_endpoint` | 2 | none | Backup API endpoint or proxy |
| `AI_TEXT_TASK_CHUNK_SIZE` | - | 3 | none | Default chunk size for long-text translation tasks |
| `AI_TEXT_TASK_CONCURRENCY` | - | 3 | none | Default concurrency for long-text translation tasks |
| `GEMINI_API_TOKEN` | `gemini_api_token` | 2 | key | Dedicated Gemini token |
| `AI_IMAGE_ENABLED` | `ai_image_enabled` | 0 | none | Whether AI image generation is enabled |
| `AI_IMAGE_PROVIDER` | `ai_image_provider` | 2 | none | AI image provider |
| `AI_IMAGE_API_KEY` | `ai_image_api_key` | 2 | key | AI image API key |
| `AI_IMAGE_MODEL` | `ai_image_model` | 2 | none | Default AI image model |
| `AI_IMAGE_ENDPOINT` | `ai_image_endpoint` | 2 | none | AI image endpoint or proxy |
| `AI_IMAGE_FALLBACK_PROVIDER` | `ai_image_fallback_provider` | 2 | none | AI image fallback provider, auto-switches when the primary provider fails |
| `AI_IMAGE_FALLBACK_API_KEY` | `ai_image_fallback_api_key` | 2 | key | AI image fallback API key |
| `AI_IMAGE_FALLBACK_MODEL` | `ai_image_fallback_model` | 2 | none | AI image fallback model |
| `AI_IMAGE_FALLBACK_ENDPOINT` | `ai_image_fallback_endpoint` | 2 | none | AI image fallback endpoint or proxy |
| `AI_QUOTA_ENABLED` | `ai_quota_enabled` | 2 | none | Enables tiered AI quota governance |
| `AI_QUOTA_POLICIES` | `ai_quota_policies` | 2 | none | JSON quota policy set for global / role / trust-level / user scopes |
| `AI_ALERT_THRESHOLDS` | `ai_alert_thresholds` | 2 | none | JSON alert thresholds for quota, cost, and failure bursts |
| `ASR_ENABLED` | `asr_enabled` | 0 | none | Speech-to-text switch |
| `ASR_PROVIDER` | `asr_provider` | 2 | none | ASR provider |
| `ASR_API_KEY` | `asr_api_key` | 2 | key | Generic ASR API key |
| `ASR_MODEL` | `asr_model` | 2 | none | Default ASR model or resource ID |
| `ASR_ENDPOINT` | `asr_endpoint` | 2 | none | ASR endpoint |
| `ASR_SILICONFLOW_API_KEY` | `asr_siliconflow_api_key` | 2 | key | Dedicated SiliconFlow ASR key |
| `ASR_SILICONFLOW_MODEL` | `asr_siliconflow_model` | 2 | none | Dedicated SiliconFlow ASR model |
| `ASR_VOLCENGINE_APP_ID` | `asr_volcengine_app_id` | 2 | none | Volcengine ASR App ID |
| `ASR_VOLCENGINE_ACCESS_KEY` | `asr_volcengine_access_key` | 2 | key | Volcengine ASR access key |
| `ASR_VOLCENGINE_SECRET_KEY` | `asr_volcengine_secret_key` | 2 | password | Volcengine ASR secret key |
| `ASR_VOLCENGINE_CLUSTER_ID` | `asr_volcengine_cluster_id` | 2 | none | Volcengine ASR resource/cluster ID |
| `TTS_ENABLED` | `tts_enabled` | 0 | none | Text-to-speech switch |
| `TTS_PROVIDER` | `tts_provider` | 2 | none | TTS provider |
| `TTS_API_KEY` | `tts_api_key` | 2 | key | TTS API key, with optional fallback to `AI_API_KEY` |
| `TTS_ENDPOINT` | `tts_endpoint` | 2 | none | TTS endpoint or proxy |
| `TTS_DEFAULT_MODEL` | `tts_model` | 2 | none | Default TTS model |
| `TTS_DEFAULT_VOICE` | - | 2 | none | Default TTS voice |
| `TTS_FRONTEND_DIRECT` | - | 2 | none | Explicitly enables Volcengine frontend-direct TTS mode |
| `TTS_CREDENTIAL_TTL_SECONDS` | `tts_credential_ttl_seconds` | 2 | none | TTL for Volcengine frontend-direct credentials |

### 2.3 Storage And Database

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `DATABASE_URL` | - | 3 | password | Database DSN, never stored in the database |
| `REDIS_URL` | - | 3 | password | Cache / rate-limit DSN |
| `STORAGE_TYPE` | `storage_type` | 2 | none | Canonical storage type: `local` / `s3` / `r2` / `vercel_blob`; legacy alias `vercel-blob` is still accepted |
| `LOCAL_STORAGE_DIR` | `local_storage_dir` | 2 | none | Local storage directory |
| `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` | `local_storage_base_url` | 2 | none | Public base path for local assets |
| `LOCAL_STORAGE_MIN_FREE_SPACE` | `local_storage_min_free_space` | 2 | none | Minimum free-space guard for local storage |
| `S3_ENDPOINT` | `s3_endpoint` | 2 | none | S3-compatible endpoint |
| `S3_BUCKET_NAME` | `s3_bucket` | 2 | none | S3-compatible bucket name |
| `S3_REGION` | `s3_region` | 2 | none | S3 region |
| `S3_ACCESS_KEY_ID` | `s3_access_key` | 2 | key | S3-compatible access key |
| `S3_SECRET_ACCESS_KEY` | `s3_secret_key` | 2 | password | S3-compatible secret key |
| `S3_BASE_URL` | `s3_base_url` | 2 | none | Public base URL for S3-compatible assets |
| `BUCKET_PREFIX` | `s3_bucket_prefix` | 2 | none | Backward-compatible object prefix |
| `ASSET_PUBLIC_BASE_URL` | `asset_public_base_url` | 2 | none | Unified public asset base URL, higher priority than driver-specific base URLs |
| `ASSET_OBJECT_PREFIX` | `asset_object_prefix` | 2 | none | Unified object-key prefix, higher priority than `s3_bucket_prefix` |
| `CLOUDFLARE_R2_ACCOUNT_ID` | `cloudflare_r2_account_id` | 2 | none | Cloudflare R2 account ID |
| `CLOUDFLARE_R2_ACCESS_KEY` | `cloudflare_r2_access_key` | 2 | key | Cloudflare R2 access key |
| `CLOUDFLARE_R2_SECRET_KEY` | `cloudflare_r2_secret_key` | 2 | password | Cloudflare R2 secret key |
| `CLOUDFLARE_R2_BUCKET` | `cloudflare_r2_bucket` | 2 | none | Cloudflare R2 bucket |
| `CLOUDFLARE_R2_BASE_URL` | `cloudflare_r2_base_url` | 2 | none | Public base URL for Cloudflare R2 |
| `BLOB_READ_WRITE_TOKEN` | `vercel_blob_token` | 3 | password | Vercel Blob token |

Browser direct upload currently prefers presigned `PUT` mode when `STORAGE_TYPE=s3` or `STORAGE_TYPE=r2`. Other drivers still fall back to server-side proxy upload.

### 2.4 Security And Authentication

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `ALLOW_REGISTRATION` | `allow_registration` | 0 | none | Whether public sign-up is enabled |
| `ANONYMOUS_LOGIN_ENABLED` | `anonymous_login_enabled` | 0 | none | Whether guest access is enabled |
| `ENABLE_CAPTCHA` | `enable_captcha` | 0 | none | Whether captcha is enabled |
| `NUXT_PUBLIC_GITHUB_CLIENT_ID` | `github_client_id` | 2 | none | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | - | 3 | password | GitHub OAuth secret, ENV-locked |
| `NUXT_PUBLIC_AUTH_CAPTCHA_PROVIDER` | `captcha_provider` | 2 | none | Captcha provider |
| `NUXT_PUBLIC_AUTH_CAPTCHA_SITE_KEY` | `captcha_site_key` | 2 | none | Captcha site key |
| `AUTH_CAPTCHA_SECRET_KEY` | - | 3 | password | Captcha secret key, ENV-locked |
| `MOMEI_INSTALL_TOKEN` | - | 3 | password | Install API token; once set, install APIs must send `X-Install-Token` or `?token=` |
| `MOMEI_ALLOW_PUBLIC_INSTALL` | - | 3 | none | Whether public sources may run installation; defaults to `false` (loopback/private only) |
| `TRUST_PROXY` | - | 3 | none | Whether to trust `X-Forwarded-For` / `X-Real-IP` from a reverse proxy; defaults to `false` |
| `MOMEI_ALLOW_PRIVATE_OUTBOUND` | - | 3 | none | Whether server-side requests may reach private / loopback addresses; defaults to `false` to block SSRF |
| `MOMEI_ALLOW_DEMO_IN_PRODUCTION` | - | 3 | none | Whether Demo / Test mode may be enabled in production; defaults to `false` |

#### 2.4.1 Deployment And Outbound Security Constraints

- **Install APIs**: `/api/install/*` (except `status`) is guarded until installation completes. When `MOMEI_INSTALL_TOKEN` is set, requests must carry `X-Install-Token`; when it is unset, only loopback/private sources are allowed. Public installation requires explicitly setting `MOMEI_ALLOW_PUBLIC_INSTALL=true`.
- **Reverse proxy**: set `TRUST_PROXY=true` only when requests really pass through a trusted proxy that overwrites `X-Forwarded-For`; otherwise clients can spoof their source IP and bypass rate limiting. When off, rate limiting and auditing use the socket address.
- **Rate limiting**: buckets count by pathname, query strings are not part of the key; `TRUST_PROXY` decides how the source IP is resolved.
- **Uploads**: upload path prefixes reject `.` / `..` and any character outside the allowlist; dangerous extensions such as HTML / SVG / JS / PHP / Shell are always rejected; images and audio use separate extension allowlists.
- **Outbound requests**: friend-links inspection, external feeds, AI image fetching, audio probing, and Web Push all pass through SSRF validation that rejects loopback, private, link-local, CGNAT, multicast, and cloud metadata addresses; enable `MOMEI_ALLOW_PRIVATE_OUTBOUND` only when intranet access is required.
- **Scheduled tasks**: in production, `/_scheduled` and `/api/tasks/run-scheduled` require one of `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN`.
- **Demo / Test mode**: disabled in production by default; requires `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true`, and production Demo passwords no longer have a default value.

### 2.5 Operations And Visual Services

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `CRON_SECRET` | - | 3 | password | Vercel Cron Bearer auth secret |
| `TASKS_TOKEN` | - | 3 | password | Task webhook token |
| `WEBHOOK_SECRET` | - | 3 | password | Webhook HMAC signing secret |
| `TASK_CRON_EXPRESSION` | - | 3 | none | Built-in cron expression for self-hosted deployments |
| `FRIEND_LINKS_CHECK_CRON` | - | 3 | none | Dedicated cron expression for standalone friend-links inspection |
| `ENABLE_CRON_JOB` | - | 3 | none | Explicitly enables built-in cron registration outside production |
| `DISABLE_CRON_JOB` | - | 3 | none | Explicitly disables the built-in cron job |
| `NUXT_PUBLIC_BAIDU_ANALYTICS_ID` | `baidu_analytics` | 0 | none | Baidu Analytics ID |
| `NUXT_PUBLIC_UMAMI_ANALYTICS` | `umami_analytics` | 0 | none | Umami analytics config as JSON (`websiteId` + `scriptUrl`) |
| `NUXT_PUBLIC_SENTRY_DSN` | - | 0 | key | Shared Sentry DSN for frontend and backend |
| `LOG_LEVEL` | - | 3 | none | Global log level: `silly` / `debug` / `http` / `info` / `warn` / `error`; defaults to `silly` in development and `http` in production |
| `LOGFILES` | - | 3 | none | Enables file logging; when `true`, files are written daily into `LOG_DIR` and auto-disabled in Serverless environments |
| `LOG_DIR` | - | 3 | none | Output directory for file logs; relative paths are resolved from the project root, default `logs` |
| `AXIOM_DATASET_NAME` | - | 3 | none | Axiom dataset name; the Axiom transport is enabled only when paired with `AXIOM_API_TOKEN` |
| `AXIOM_API_TOKEN` | - | 3 | password | Axiom API token, treated as an infrastructure credential; not exposed via the admin UI |
| `NUXT_PUBLIC_LIVE2D_ENABLED` | `live2d_enabled` | 0 | none | Live2D widget switch |

#### 2.5.1 Logging and Axiom Integration

The blog uses [Winston](https://github.com/winstonjs/winston) as the unified logging pipeline and streams logs to [Axiom](https://axiom.co/) through [`@axiomhq/winston`](https://github.com/axiomhq/axiom-js/tree/main/packages/winston). `server/utils/logger.ts` composes the following transports:

- **Console** — always on, with color in development and auto-disabled in Serverless environments.
- **File rotation** — only when `LOGFILES=true` and the runtime is not Serverless. Daily rotation (`%DATE%.log` + `%DATE%.errors.log`), 20m per file, 31-day retention.
- **Axiom** — enabled when both `AXIOM_DATASET_NAME` and `AXIOM_API_TOKEN` are set; also wired into `exceptionHandlers` and `rejectionHandlers` so uncaught exceptions and Promise rejections are reported.

**Enable Axiom (recommended)**:

1. Create a Dataset in the Axiom dashboard (suggested name: `momei-prod`).
2. Generate an `Ingest` token in Settings → API Tokens.
3. Fill in `.env`:
   ```dotenv
   AXIOM_DATASET_NAME=momei-prod
   AXIOM_API_TOKEN=xaat-xxxxxxxx
   ```
4. Redeploy the application. No code changes required.

**Querying logs**:

- Open the Axiom dashboard → Datasets → select the dataset → Query, and use APL (Axiom Processing Language) to filter on `level`, `msg`, tags, etc.
- Common examples:
  ```apl
  ['momei-prod']
  | where ['level'] == "error"
  | where _time > ago(24h)
  | summarize count() by bin(_time, 1h)
  ```
- Connect Monitors and Notifiers (Slack / Email / Webhook, etc.) for alerting.

**Disabling Axiom**:

- Clear `AXIOM_DATASET_NAME` or `AXIOM_API_TOKEN` and restart the service. The Axiom transport is removed from the Winston pipeline automatically; console and file logs are unaffected.

**Notes**:

- `AXIOM_API_TOKEN` is an `@internalOnly` infrastructure credential. It must be supplied via environment variables and is never stored in the database or shown in the admin UI.
- `LOGFILES=true` is auto-disabled with a warning in Serverless environments to avoid writing to a read-only filesystem.
- Axiom's free tier includes 500GB ingestion per month with 30-day retention; overage is billed by usage — estimate against your log volume.

### 2.6 API Rate Limiting

Rate limit rules are defined in `server/utils/rate-limit-config.ts`. Each rule can be overridden by environment variables.

Naming: `NUXT_RATE_LIMIT_<RULE_NAME>_MAX` (max requests) / `NUXT_RATE_LIMIT_<RULE_NAME>_WINDOW` (window in seconds)

| Environment Variable | Default | Description |
| :--- | :--- | :--- |
| `NUXT_RATE_LIMIT_EXTERNAL_MAX` | 300 | External API (CLI/MCP import/export) max requests per window |
| `NUXT_RATE_LIMIT_EXTERNAL_WINDOW` | 60 | External API window (seconds) |
| `NUXT_RATE_LIMIT_AI_MAX` | 10 | AI API max requests per window |
| `NUXT_RATE_LIMIT_AI_WINDOW` | 60 | AI API window (seconds) |
| `NUXT_RATE_LIMIT_AI_STATUS_MAX` | 30 | AI task polling max requests per window |
| `NUXT_RATE_LIMIT_SEARCH_MAX` | 5 | Search max requests per window |
| `NUXT_RATE_LIMIT_DEFAULT_POST_MAX` | 20 | Default write (POST/PATCH/PUT/DELETE) max requests per window |
| `NUXT_RATE_LIMIT_DEFAULT_POST_WINDOW` | 60 | Default write window (seconds) |
| `NUXT_RATE_LIMIT_DEFAULT_GET_MAX` | 60 | Default read (GET) max requests per window |
| `NUXT_RATE_LIMIT_DEFAULT_GET_WINDOW` | 60 | Default read window (seconds) |

### 2.7 Third-party And Distribution

| Environment Variable | SettingKey | Level | Mask | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `MEMOS_ENABLED` | `memos_enabled` | 2 | none | Enables Memos publishing sync |
| `MEMOS_INSTANCE_URL` | `memos_instance_url` | 2 | none | Memos instance base URL |
| `MEMOS_ACCESS_TOKEN` | `memos_access_token` | 2 | key | Memos API token |
| `MEMOS_DEFAULT_VISIBILITY` | `memos_default_visibility` | 2 | none | Default Memos visibility |
| `LISTMONK_ENABLED` | `listmonk_enabled` | 2 | none | Enables listmonk newsletter delivery |
| `LISTMONK_INSTANCE_URL` | `listmonk_instance_url` | 2 | none | listmonk instance URL |
| `LISTMONK_USERNAME` | `listmonk_username` | 2 | none | listmonk admin username |
| `LISTMONK_ACCESS_TOKEN` | `listmonk_access_token` | 2 | password | listmonk API token |
| `LISTMONK_DEFAULT_LIST_IDS` | `listmonk_default_list_ids` | 2 | none | Default list IDs for listmonk delivery |
| `LISTMONK_CATEGORY_LIST_MAP` | `listmonk_category_list_map` | 2 | none | JSON mapping from categories to listmonk lists |
| `LISTMONK_TAG_LIST_MAP` | `listmonk_tag_list_map` | 2 | none | JSON mapping from tags to listmonk lists |
| `LISTMONK_TEMPLATE_ID` | `listmonk_template_id` | 2 | none | Optional listmonk template ID |
| `HEXO_SYNC_ENABLED` | `hexo_sync_enabled` | 2 | none | Enables remote repository sync for Hexo-style article exports |
| `HEXO_SYNC_PROVIDER` | `hexo_sync_provider` | 2 | none | Target provider, currently `github` or `gitee` |
| `HEXO_SYNC_OWNER` | `hexo_sync_owner` | 2 | none | Target repository owner or namespace |
| `HEXO_SYNC_REPO` | `hexo_sync_repo` | 2 | none | Target repository name |
| `HEXO_SYNC_BRANCH` | `hexo_sync_branch` | 2 | none | Target branch, default `main` |
| `HEXO_SYNC_POSTS_DIR` | `hexo_sync_posts_dir` | 2 | none | Posts directory inside the repository, default `source/_posts` |
| `HEXO_SYNC_ACCESS_TOKEN` | `hexo_sync_access_token` | 3 | password | Repository write token, server-only |

Note: `HEXO_SYNC_*` is now exposed in the admin panel under System Settings > Integrations. `HEXO_SYNC_ACCESS_TOKEN` is still masked in the UI, and any value injected via environment variables remains locked as deployment-managed configuration.

## 3. Locking Rules And Notes

1. **Environment lock (`FORCED_ENV_LOCKED`)**:
   Some third-party integrations, especially Better Auth, read directly from `process.env` instead of the settings center. For `SITE_URL`, `GITHUB_*`, `GOOGLE_*`, and `CAPTCHA_*`, Momei enforces an ENV lock, so those values cannot be edited from the admin panel.

2. **Internal-only values (`INTERNAL_ONLY`)**:
   `DATABASE_URL`, `REDIS_URL`, and `AUTH_SECRET` are always host-level secrets. They never appear in the database and are not editable in the admin UI. `HEXO_SYNC_ACCESS_TOKEN` follows the same server-only rule.

3. **Hot-update behavior**:
   Non-locked settings usually take effect immediately after changes in the admin panel. Some storage-engine changes may still require a restart so the driver can be reinitialized.

4. **Distribution note**:
   `LISTMONK_*` and `HEXO_SYNC_*` now sit on the same integration surface in admin settings, but server-only tokens remain masked and stay environment-locked when injected at deploy time.

4. **Scheduled-task note**:
   `WEBHOOK_TIMESTAMP_TOLERANCE` still appears in the example file, but the current implementation does not read it. Webhook timestamp tolerance is fixed to 5 minutes.
