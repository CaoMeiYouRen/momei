---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# 快速開始

::: warning 翻譯說明
本頁依據 [中文原文](../../../guide/quick-start.md) 完整整理；若內容有差異，請以中文原文為準。
:::

本頁只做一件事：讓你在最少設定下把墨梅跑起來或部署上線。完整變數見[環境與系統設定](./variables.md)，平台細節與排障見[部署指南](./deploy.md)。

## 0. 先選一條路徑

| 路徑 | 什麼時候選它 | 首次啟動前至少確認 |
| :--- | :--- | :--- |
| 本機開發 | 想先看效果、改程式、驗證功能 | `pnpm install`、`pnpm dev`；開發環境自動產生暫存 `AUTH_SECRET`，資料庫預設回退到本機 SQLite |
| Vercel | 想最快上線一個可存取的站點 | `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`、外部 `DATABASE_URL` |
| Docker / 自託管 Node | 需要更高的可控性、本機磁碟或自訂維運 | 同上；SQLite 需掛載 `./database` 與 `./uploads`，Serverless 路徑不要使用 `STORAGE_TYPE=local` |

## 1. 本機開發（零設定）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

造訪 <http://localhost:3000>。開發環境會自動使用本機 SQLite 並產生開發用 `AUTH_SECRET`，無需先寫 `.env`。

> 這個「零設定」只適用於本機開發。準備上線、接入 OAuth 或產生公開連結時，必須回到上表補齊核心變數。

## 2. 部署到 Vercel（推薦）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

1. 點擊上方按鈕，依 Vercel 指引建立或選擇 GitHub 儲存庫。
2. 至少補齊 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` 和外部 `DATABASE_URL`。
3. 點擊 **Deploy**。首次啟動後依安裝精靈建立管理員帳號，再存取 `/admin` 登入。

## 3. Docker / 自託管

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

儲存為 `docker-compose.yml` 後執行 `docker compose up -d`。需要反向代理、對外安全與定時任務時，繼續讀[部署指南](./deploy.md)。

## 4. 上線前必填

- `AUTH_SECRET`：認證簽章密鑰，正式環境必須使用隨機長字串。
- `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL`：都使用最終公開網域，協定保持一致。
- `DATABASE_URL`：Vercel / Netlify 等 Serverless 路徑必須使用外部 MySQL 或 PostgreSQL。
- `STORAGE_TYPE`：Serverless 路徑不要保留 `local`；使用 S3 / R2 等物件儲存並設定公開位址。

Cloudflare 目前只建議接入 R2、Scheduled Events 等外圍能力，不支援整站主體部署；邊界見[部署指南](./deploy.md)。

## 5. 下一步

- **進入後台**：首次啟動依安裝精靈建立管理員帳號，再存取 `/admin` 登入。
- **寫第一篇文章**：[寫文章與發佈](../../../guide/authoring.md)。
- **開啟 AI**：設定 `AI_API_KEY` 後啟用標題、摘要與翻譯；見[AI 翻譯](../../../guide/ai-translation.md)。
- **從 Hexo 遷移**：[遷移指南](../../../guide/hexo-migration.md)。
- **遇到錯誤**：[排障指引](../../../guide/troubleshooting.md)。
- **體驗完整能力**：基於 `.env.full.example` 設定，並以設定服務映射為準；[環境與系統設定](./variables.md)是完整變數單點。

::: tip 提示
更詳細的平台設定、資料庫選型與部署排障見[部署指南](./deploy.md)；功能全貌見[功能特性](./features.md)。
:::
