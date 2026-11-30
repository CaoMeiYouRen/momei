---
source_branch: master
last_sync: 2026-11-30
translation_tier: must-sync
---

# Deployment Guide

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../guide/deploy.md) shall prevail.
:::

Momei uses an environment-variable-first deployment model that stays aligned with the current codebase. Most capabilities follow a simple rule: once the required variables are present, the feature is enabled. Authentication, scheduled tasks, and object storage should still be managed primarily through environment variables rather than runtime edits in the admin panel.

To make rollout easier, the configuration is grouped into three layers: **Essential**, **Recommended for production**, and **Optional enhancements**.

## 0. Preflight Before Deployment

For the first deployment, do not fill every option at once. Check them in this order instead:

1. Choose the deployment path first: local development allows zero-config startup but is only for development and preview; Vercel must switch to an external `DATABASE_URL` instead of default SQLite; Docker / self-hosted Node can keep SQLite as long as the database and upload directories persist; the full application runtime on Cloudflare Pages / Workers is still unsupported, so keep Cloudflare limited to peripheral integrations such as R2 or Scheduled Events.
2. Fill the core variables next: production deployment should provide `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, and `NUXT_PUBLIC_AUTH_BASE_URL` first, and the latter two should usually stay on the same origin.
3. Check configuration conflicts last: Serverless + SQLite loses data after redeploy or restart; Serverless + `STORAGE_TYPE=local` boots but uploads and media flows fail in real use; for missing database connectivity verify `DATABASE_URL`, SQLite path permissions, Docker mounts, and external database reachability first.

If the installation wizard already shows blockers on step 1, clear those blockers before proceeding with database initialization and admin creation.

## 1. Essential

- **`AUTH_SECRET`**: Core secret used by Better Auth and server-side signatures.
	- Generate it with: `openssl rand -hex 32`
- **`NUXT_PUBLIC_SITE_URL`**: Public site URL used for SEO, sitemap, RSS, federation, and absolute links.
- **`NUXT_PUBLIC_AUTH_BASE_URL`**: Base URL used for Better Auth callbacks.
	- In production, it should usually match `NUXT_PUBLIC_SITE_URL`.
- **`DATABASE_URL`**: Database connection string.
	- SQLite: `sqlite://database/momei.sqlite`
	- MySQL: `mysql://user:pass@host:3306/db`
	- PostgreSQL: `postgres://user:pass@host:5432/db`
- **`MOMEI_INSTALL_TOKEN`** (recommended): Install API token. Configure it when installing on a public domain; installation requests must carry `X-Install-Token`. When it is unset, only loopback/private sources may run installation by default. Use `MOMEI_ALLOW_PUBLIC_INSTALL=true` only for temporary joint debugging.
- **`TRUST_PROXY`**: Set to `true` for reverse-proxy deployments, and make sure the proxy overwrites `X-Forwarded-For`; otherwise rate limiting and auditing are calculated from the proxy IP.

## 2. Recommended For Production

These settings are not strictly required to boot the app, but they largely determine whether the production deployment is stable, maintainable, and feature-complete.

### 2.1 Database And Cache

- **`DATABASE_SYNCHRONIZE=false`**: Recommended in production.
- **`REDIS_URL`**: Recommended when you need cache, parts of rate limiting, or distributed behavior.

#### 2.1.1 Production Initialization (init.sql)

When `DATABASE_SYNCHRONIZE=false`, run `database/**/init.sql` manually during first-time deployment: SQLite uses `database/sqlite/init.sql`, MySQL / MariaDB uses `database/mysql/init.sql`, and PostgreSQL uses `database/postgres/init.sql`. Before execution, verify the target database is empty or backed up, `DATABASE_URL` matches the selected engine, and the init.sql files and `server/entities` come from the same branch revision.

```bash
# SQLite
sqlite3 database/momei.sqlite < database/sqlite/init.sql

# MySQL
mysql -u <user> -p <database_name> < database/mysql/init.sql

# PostgreSQL
psql "<DATABASE_URL>" -f database/postgres/init.sql
```

### 2.2 AI And Multimodal Services

- **`AI_PROVIDER`** / **`AI_API_KEY`** / **`AI_MODEL`**: Core text AI engine.
- **`AI_API_ENDPOINT`**: Endpoint for OpenAI-compatible services or proxies.
- **`AI_HEAVY_TASK_TIMEOUT`**: Shared timeout window for TTS, ASR, and other heavy AI jobs.
- **`AI_TEXT_DIRECT_RETURN_MAX_CHARS`** / **`AI_TEXT_TASK_CHUNK_SIZE`** / **`AI_TEXT_TASK_CONCURRENCY`**: Tune direct-return threshold, chunk size, and concurrency for long-text translation.
- **`GEMINI_API_TOKEN`**: Used when Gemini requires a dedicated token.
- **`AI_IMAGE_ENABLED`** / **`AI_IMAGE_PROVIDER`** / **`AI_IMAGE_API_KEY`**: AI image generation pipeline.
- **`ASR_ENABLED`** / **`ASR_PROVIDER`** / **`ASR_API_KEY`** / **`ASR_MODEL`** / **`ASR_ENDPOINT`**: Base ASR configuration.
- **`TTS_ENABLED`** / **`TTS_PROVIDER`** / **`TTS_API_KEY`** / **`TTS_DEFAULT_MODEL`**: Base text-to-speech configuration.
- **`AI_QUOTA_ENABLED`** / **`AI_QUOTA_POLICIES`** / **`AI_ALERT_THRESHOLDS`**: Enable tiered AI quota governance and threshold-based alerts. Reusing JSON exported from the admin settings UI is recommended.

### 2.3 Storage And Media

- **`STORAGE_TYPE`**: Recommended values are `local`, `s3`, `r2`, and `vercel_blob`.
	- Compatibility note: the legacy alias `vercel-blob` is still accepted at runtime, but new configuration should use `vercel_blob`.
- **Local storage**: `LOCAL_STORAGE_DIR` + `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` + `LOCAL_STORAGE_MIN_FREE_SPACE`
- **S3-compatible storage**: `S3_ENDPOINT`, `S3_BUCKET_NAME`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BASE_URL`
- **Cloudflare R2**: `CLOUDFLARE_R2_ACCOUNT_ID`, `CLOUDFLARE_R2_ACCESS_KEY`, `CLOUDFLARE_R2_SECRET_KEY`, `CLOUDFLARE_R2_BUCKET`, `CLOUDFLARE_R2_BASE_URL`
- **Path prefix governance**:
	- `ASSET_PUBLIC_BASE_URL`: Unified CDN or public asset domain.
	- `ASSET_OBJECT_PREFIX`: Unified object-key prefix.
	- `BUCKET_PREFIX`: Backward-compatible S3-style prefix.
- **Path prefix**: `BUCKET_PREFIX`
- **Vercel Blob**: `BLOB_READ_WRITE_TOKEN`

Note: browser direct upload currently uses presigned `PUT` requests when `STORAGE_TYPE=s3` or `STORAGE_TYPE=r2`. `local` and `vercel_blob` still fall back to proxy upload through the app server.

### 2.4 Email And Notifications

- **`EMAIL_HOST`** / **`EMAIL_PORT`** / **`EMAIL_USER`** / **`EMAIL_PASS`** / **`EMAIL_FROM`**
- **`EMAIL_REQUIRE_VERIFICATION`**: Recommended in production to reduce abusive registrations.

### 2.5 Scheduled Tasks And Automation

- **`CRON_SECRET`**: Bearer auth secret dedicated to Vercel Cron. Vercel sends it automatically as `Authorization: Bearer <secret>`.
- **`TASKS_TOKEN`**: Base token used for task webhook authentication, mainly for manual triggers or legacy integrations.
- **`WEBHOOK_SECRET`**: Recommended as a dedicated HMAC signing secret.
- **`TASK_CRON_EXPRESSION`**: Only effective in self-hosted mode to override the built-in cron frequency. The main task run now covers article / marketing scheduling plus AI media timeout compensation.
- **`FRIEND_LINKS_CHECK_CRON`**: Only effective in self-hosted mode to override the standalone friend-links inspection cron. The default is once per day at UTC 02:00.
- **`DISABLE_CRON_JOB=true`**: Explicitly disables the built-in cron job in self-hosted mode.
- **`FRIEND_LINKS_CHECK_INTERVAL_MINUTES`**: Minimum effective friend-links inspection interval. Admin settings may adjust it, but the final value never goes below 60 minutes.
- **`FRIEND_LINKS_CHECK_BATCH_SIZE`**: Batch size per friend-links inspection round. Default `20`.
- **`FRIEND_LINKS_CHECK_TIMEOUT_MS`**: Per-site probe timeout. Default `8000` ms.
- **`FRIEND_LINKS_FAILURE_BACKOFF_MAX_MINUTES`**: Maximum cooldown window for repeatedly failing sites. Default `10080` minutes (7 days).
- **`FRIEND_LINKS_AUTO_DISABLE_FAILURE_THRESHOLD`**: After this consecutive-failure threshold, a link can be auto-switched to `inactive`. Disabled by default.

`WEBHOOK_TIMESTAMP_TOLERANCE` still appears in the example file, but the current implementation does not read it; Webhook validation uses a fixed 5-minute tolerance window.

- Vercel / Cloudflare / manual webhook entry points run article scheduling, marketing scheduling, AI media timeout compensation, and friend-links inspection through the unified task entry.
- In self-hosted mode, the main cron handles article / marketing scheduling and AI media timeout compensation, while friend-links inspection keeps its own cron so it does not inherit the default 5-minute main-task cadence.
- Non-production environments do not register either built-in cron by default, so local development against a remote database does not periodically wake compute; set `ENABLE_CRON_JOB=true` explicitly for local joint debugging.
- The unified entry only scans image-generation and podcast tasks that exceeded the timeout threshold and stayed stale long enough, resuming or closing them from persisted checkpoints instead of regenerating on every run.
- Friend-links inspection only probes records that passed the minimum interval and are not inside their failure cooldown window, even when the unified entry triggers more frequently.

### 2.6 Reverse Proxy And Outbound Security

- **Reverse proxy / CDN**: set `TRUST_PROXY=true`, and make sure the proxy overwrites `X-Forwarded-For` (do not merely append the client-supplied value). When it is off, rate limiting and auditing use the socket address, so users behind a shared proxy IP compete for the same limit budget.
- **Installation entry**: configure `MOMEI_INSTALL_TOKEN` when installing on a public domain, and send `X-Install-Token` with installation requests; by default only loopback/private sources may call the install API. After installation completes, `/api/install/*` rejects requests automatically (except `status`).
- **Scheduled task entry**: in production, `/_scheduled` and `/api/tasks/run-scheduled` must have `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` configured, and must never rely on spoofable request headers alone.
- **Outbound requests**: friend-links inspection, external feeds, AI image fetching, audio probing, and Web Push reject private / loopback / cloud metadata addresses by default; enable `MOMEI_ALLOW_PRIVATE_OUTBOUND=true` only when intranet fetching is genuinely required.
- **Upload directory**: `/uploads/**` already carries `nosniff` and a sandbox CSP; if a reverse proxy serves the upload directory directly, configure equivalent response headers there as well.

## 3. Optional Enhancements

These settings round out observability, branding, visual effects, and monetization defaults.

- **Site metadata**:
	- `NUXT_PUBLIC_APP_NAME`
	- `NUXT_PUBLIC_SITE_DESCRIPTION`
	- `NUXT_PUBLIC_SITE_KEYWORDS`
	- `NUXT_PUBLIC_CONTACT_EMAIL`
	- `NUXT_PUBLIC_POST_COPYRIGHT`
	- `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER`
	- `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR`
- **Analytics and monitoring**:
	- `NUXT_PUBLIC_BAIDU_ANALYTICS_ID`
	- `NUXT_PUBLIC_GOOGLE_ANALYTICS_ID`
	- `NUXT_PUBLIC_CLARITY_PROJECT_ID`
	- `NUXT_PUBLIC_SENTRY_DSN`
- **Log aggregation (Axiom)**:
	- `AXIOM_DATASET_NAME`
	- `AXIOM_API_TOKEN`
	- `LOG_LEVEL` (recommended `info` or `warn` in production to avoid ingestion storms from `http` / `silly`)
	- `LOGFILES` (set `true` only for Docker / self-hosted deployments; Vercel / Serverless must keep it `false`)
	- Once enabled, every Winston log — including uncaught exceptions and Promise rejections — is shipped to the Axiom dataset. You can query with APL and configure alerts in the Axiom dashboard. See [Environment configuration → Logging and Axiom integration](./variables.md#251-logging-and-axiom-integration) for the full variable matrix.
- **Visual effects**:
	- `NUXT_PUBLIC_LIVE2D_ENABLED`
	- `NUXT_PUBLIC_CANVAS_NEST_ENABLED`
	- `NUXT_PUBLIC_EFFECTS_MOBILE_ENABLED`
- **China-region compliance**:
	- `NUXT_PUBLIC_SHOW_COMPLIANCE_INFO`
	- `NUXT_PUBLIC_ICP_LICENSE_NUMBER`
	- `NUXT_PUBLIC_PUBLIC_SECURITY_NUMBER`
- **Commercial defaults**:
	- `COMMERCIAL_SPONSORSHIP_JSON`

## 4. Channel-Specific Examples

### 4.1 SiliconFlow: Text + ASR/TTS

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

### 4.2 Volcengine / Doubao: Split Text And ASR Access

If you only use Volcengine for ASR, prefer the dedicated ASR credentials:

```dotenv
ASR_ENABLED=true
ASR_PROVIDER=volcengine
ASR_VOLCENGINE_APP_ID=888888
ASR_VOLCENGINE_ACCESS_KEY=AK-xxx
ASR_VOLCENGINE_SECRET_KEY=SK-xxx
ASR_VOLCENGINE_CLUSTER_ID=volc.bigasr.sauc.duration
```

If text AI also runs on Volcengine, add:

```dotenv
AI_PROVIDER=volcengine
AI_API_KEY=your-text-api-key
AI_MODEL=ep-2024xxx
```

### 4.3 Memos Sync

```dotenv
MEMOS_ENABLED=true
MEMOS_INSTANCE_URL=https://memos.yourdomain.com
MEMOS_ACCESS_TOKEN=xxx
MEMOS_DEFAULT_VISIBILITY=PRIVATE
```

### 4.4 Axiom Log Aggregation

```dotenv
AXIOM_DATASET_NAME=momei-prod
AXIOM_API_TOKEN=xaat-xxxxxxxx
LOG_LEVEL=info
LOGFILES=true
```

Winston composes the `console + file + Axiom` pipeline automatically; uncaught exceptions and Promise rejections are routed through Axiom's `exceptionHandlers`. `LOGFILES` is only for Docker / self-hosted deployments and must stay `false` on Vercel / Serverless. For field-level details, query examples, and alert setup see [Environment configuration → Logging and Axiom integration](./variables.md#251-logging-and-axiom-integration).

## 5. Deploying To Major Platforms

- **Vercel**: Best for serverless deployments.
	- Prefer `STORAGE_TYPE=vercel_blob` or an external S3/R2 bucket.
	- Configure `CRON_SECRET` so Vercel can inject the Bearer token automatically. Add `TASKS_TOKEN` or `WEBHOOK_SECRET` only if you also need manual or external triggers.
	- Built-in scheduled triggers are defined in [vercel.json](../../../../vercel.json) and currently run once per day.
- **Docker / Self-hosted server**: Best when you need local disk, built-in cron, and tighter operational control.
	- Mount `database/` and upload directories.
	- Use `TASK_CRON_EXPRESSION` to customize the main cron schedule and `FRIEND_LINKS_CHECK_CRON` when friend-links inspection needs an independent cadence.
	- Non-production environments do not auto-register the built-in cron jobs unless `ENABLE_CRON_JOB=true` is set explicitly.
- **Docker + Umami (optional enhancement)**:
	- `docker-compose.umami.yml` is provided as an additive template so Umami + PostgreSQL can run alongside the existing `docker-compose.yml`.
	- Copy `umami.env.example` to `.env.umami` and set strong credentials, especially `UMAMI_APP_SECRET`.
	- Start command:
		- `docker compose -f docker-compose.yml -f docker-compose.umami.yml --env-file .env --env-file .env.umami up -d`
	- For guided output, run `pnpm setup:umami` (`--website-id`, `--script-url`, and `--json` are supported).
- **Cloudflare (Peripheral integrations only)**:
	- The current version does not support deploying the main application to Cloudflare Pages / Workers because it still depends on TypeORM and Node runtime capabilities; the study and stop-loss conclusion are documented in [Cloudflare Runtime Compatibility Study And Stop-Loss Conclusion](../../../design/governance/archive/cloudflare-runtime-study.md).
	- Cloudflare R2 can still be used as object storage; Scheduled Events-related trigger adaptation and [wrangler.toml](../../../../wrangler.toml) are kept as peripheral-integration design / experimentation entry points, and `pnpm deploy:wrangler` is only for wrangler-side integration debugging, so neither should be read as full Cloudflare runtime support nor used as a production full-site deployment command.

## 6. Troubleshooting

- **The installation wizard is blocked on step 1**: check the deployment path and blocker summary in the wizard first, then compare them against the preflight checklist and essential variables on this page.
- **Auth callback errors**: Verify that both `NUXT_PUBLIC_SITE_URL` and `NUXT_PUBLIC_AUTH_BASE_URL` use the final public domain and the same protocol.
- **Scheduled task returns 401**: Check which auth mode your trigger is using.
	- Vercel Cron mode: `CRON_SECRET`
	- Token mode: `TASKS_TOKEN`
	- HMAC mode: `WEBHOOK_SECRET`
- **Volcengine ASR is not taking effect**: Check `ASR_VOLCENGINE_APP_ID`, `ASR_VOLCENGINE_ACCESS_KEY`, and `ASR_VOLCENGINE_CLUSTER_ID` first, then inspect generic `VOLCENGINE_*` fallback config.
- **OpenAI-compatible endpoint errors**: Confirm whether `AI_API_ENDPOINT` needs a `/v1` suffix.
- **Direct upload still falls back to proxy mode**: Make sure `STORAGE_TYPE` is `s3` or `r2` and that bucket credentials, bucket name, and public base URL are configured.
- **Local uploads return 404**: Verify that `LOCAL_STORAGE_DIR` exists and that `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` matches the exposed static path.
- **Vercel / Netlify resets data or loses the admin account after the first boot**: confirm that you are no longer relying on default SQLite. Serverless paths must switch to an external `DATABASE_URL`.
- **Vercel / Netlify opens the site but uploads fail**: you are usually still using `STORAGE_TYPE=local`. Switch to `s3`, `r2`, or `vercel_blob`.
- **Cloudflare Pages / Workers shows TypeORM or Node-compatibility errors**: This is a known platform boundary, not a missed deployment step. Keep the main app on Vercel, Docker, or a self-hosted Node environment; if you need Cloudflare, use it only for peripheral integrations such as R2 or Scheduled Events-related experiments.
- **Can Cloudflare D1 replace the current database directly?**: No. The current stack still revolves around TypeORM and the `sqlite/mysql/postgres` driver set. D1 remains a future conditional-research topic rather than a supported production substitute.
- **Umami starts but no traffic appears in dashboard**: Verify that `NUXT_PUBLIC_UMAMI_ANALYTICS` uses the same instance for both `websiteId` and `scriptUrl`, and confirm the Umami port mapping (default `3001`) is publicly reachable.

## 7. References

- [Variables & Settings Mapping](./variables): Overview of how environment variables map to settings keys.
- [Full environment variable example (.env.full.example)](../../../../.env.full.example): Complete configuration matrix supported by the current version.
- [System integration design docs](../../../design/modules/index): Module-level integration boundaries and implementation notes.

Momei keeps the same deployment principle: configure the essential variables first so the site runs reliably, then enable AI, storage, tasks, and monetization step by step.
