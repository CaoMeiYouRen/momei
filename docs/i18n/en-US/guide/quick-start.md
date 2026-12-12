---
source_branch: master
last_sync: 2026-12-13
translation_tier: must-sync
---

# Quick Start

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../guide/quick-start.md) shall prevail.
:::

This page does one thing: get Momei running or deployed with the least configuration. For the full variable list, see [Variables & Settings](./variables.md); for platform details and troubleshooting, see the [Deployment Guide](./deploy.md).

## 0. Pick One Path First

| Path | When to choose it | Confirm at minimum before first startup |
| :--- | :--- | :--- |
| Local development | You want to see the app, change code, or verify features first | `pnpm install`, `pnpm dev`; development mode generates a temporary `AUTH_SECRET` and falls back to local SQLite |
| Vercel | You want the fastest publicly reachable site | `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`, external `DATABASE_URL` |
| Docker / self-hosted Node | You need stronger control, local disk, or custom ops | Same as above; mount `./database` and `./uploads` for SQLite, and do not use `STORAGE_TYPE=local` on serverless paths |

## 1. Local Development (Zero-Config)

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

Visit <http://localhost:3000>. Development mode automatically uses local SQLite and generates a development `AUTH_SECRET`, so no `.env` file is required.

> This "zero-config" experience only applies to local development. Before going live, wiring OAuth, or generating public links, go back to the table above and complete the core variables.

## 2. Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

1. Click the button above and follow Vercel to create or select a GitHub repository.
2. Provide at least `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`, and an external `DATABASE_URL`.
3. Click **Deploy**. On first startup, the installation wizard creates the admin account; then visit `/admin` to sign in.

## 3. Docker / Self-Hosted

```yaml
services:
    momei:
        image: caomeiyouren/momei
        ports:
            - "3000:3000"
        environment:
            - NODE_ENV=production
            - HOST=0.0.0.0
            - NITRO_HOST=0.0.0.0
            - AUTH_SECRET=your-random-secret
            - NUXT_PUBLIC_SITE_URL=https://blog.example.com
            - NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com
        volumes:
            - ./database:/app/database
            - ./uploads:/app/public/uploads
```

Save it as `docker-compose.yml` and run `docker compose up -d`. If you need a reverse proxy, outbound security, and scheduled tasks, continue with the [Deployment Guide](./deploy.md).

## 4. Required Before Going Live

- `AUTH_SECRET`: signing secret for authentication; use a long random string in production.
- `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL`: both use the final public domain with a consistent protocol.
- `DATABASE_URL`: serverless platforms such as Vercel / Netlify must use an external MySQL or PostgreSQL database.
- `STORAGE_TYPE`: do not keep `local` on serverless paths; use S3 / R2 object storage and configure the public base URL.

Cloudflare is currently recommended only for peripheral capabilities such as R2 and Scheduled Events; full application hosting is not supported. See the [Deployment Guide](./deploy.md) for the boundary.

## 5. Next Steps

- **Enter the admin**: on first startup, the installation wizard creates the admin account; then visit `/admin` to sign in.
- **Write your first post**: [Authoring & Publishing](../../../guide/authoring.md).
- **Enable AI**: configure `AI_API_KEY` to enable titles, summaries, and translation; see [AI Translation](../../../guide/ai-translation.md).
- **Migrate from Hexo**: [Migration Guide](../../../guide/hexo-migration.md).
- **Hit an error**: [Troubleshooting](../../../guide/troubleshooting.md).
- **Explore the full feature set**: start from `.env.full.example` and follow the settings-service mapping; [Variables & Settings](./variables.md) is the single source for the full variable list.

::: tip
For detailed platform configuration, database choices, and deployment troubleshooting, see the [Deployment Guide](./deploy.md); for the full feature picture, see [Features](./features.md).
:::
