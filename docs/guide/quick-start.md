# 快速开始 (Quick Start)

本页只做一件事：让你在最少配置下把墨梅跑起来或部署上线。完整变量见[环境与系统设置](./variables.md)，平台细节与排障见[部署指南](./deploy.md)。

## 0. 先选一条路径

| 路径 | 什么时候选它 | 首次启动前至少确认 |
| :--- | :--- | :--- |
| 本地开发 | 想先看效果、改代码、验证功能 | `pnpm install`、`pnpm dev`；开发环境自动生成临时 `AUTH_SECRET`，数据库默认回退到本地 SQLite |
| Vercel | 想最快上线一个可访问站点 | `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`、外部 `DATABASE_URL` |
| Docker / 自托管 Node | 需要更强的可控性、本地磁盘或自定义运维 | 同上；SQLite 需挂载 `./database` 与 `./uploads`，Serverless 路径不要使用 `STORAGE_TYPE=local` |

## 1. 本地开发（零配置）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

访问 <http://localhost:3000>。开发环境会自动使用本地 SQLite 并生成开发用 `AUTH_SECRET`，无需先写 `.env`。

> 这个“零配置”只适用于本地开发。准备上线、接入 OAuth 或生成公开链接时，必须回到上表补齐核心变量。

## 2. 部署到 Vercel（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

1. 点击上方按钮，按 Vercel 指引创建或选择 GitHub 仓库。
2. 至少补齐 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` 和外部 `DATABASE_URL`。
3. 点击 **Deploy**。首次启动后按安装向导创建管理员账号，再访问 `/admin` 登录。

## 3. Docker / 自托管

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

保存为 `docker-compose.yml` 后运行 `docker compose up -d`。需要反向代理、出站安全与定时任务时，继续读[部署指南](./deploy.md)。

## 4. 上线前必填

- `AUTH_SECRET`：认证签名密钥，正式环境必须使用随机长字符串。
- `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL`：都使用最终公开域名，协议保持一致。
- `DATABASE_URL`：Vercel / Netlify 等 Serverless 路径必须使用外部 MySQL 或 PostgreSQL。
- `STORAGE_TYPE`：Serverless 路径不要保留 `local`；使用 S3 / R2 等对象存储并配置公开地址。

Cloudflare 当前只建议接入 R2、Scheduled Events 等外围能力，不支持整站主体部署；边界见[部署指南](./deploy.md)。

## 5. 下一步

- **进入后台**：首次启动按安装向导创建管理员账号，再访问 `/admin` 登录。
- **写第一篇文章**：[写文章与发布](./authoring.md)。
- **开启 AI**：配置 `AI_API_KEY` 后启用标题、摘要与翻译；见[AI 翻译](./ai-translation.md)。
- **从 Hexo 迁移**：[迁移指南](./hexo-migration.md)。
- **遇到报错**：[排障指引](./troubleshooting.md)。
- **体验完整能力**：基于 `.env.full.example` 配置，并以设置服务映射为准；[环境与系统设置](./variables.md)是完整变量单点。

::: tip 提示
更详细的平台配置、数据库选型与部署排障见[部署指南](./deploy.md)；功能全貌见[功能特性](./features.md)。
:::
