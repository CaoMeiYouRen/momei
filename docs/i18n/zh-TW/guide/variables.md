---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# 變數與設定映射

::: warning 翻譯說明
本頁對應 [中文原文](../../../guide/variables.md)。若內容有差異，請以中文原文為準。
:::

本頁用來說明墨梅中的環境變數、系統設定鍵名（`SettingKey`）、可見等級與脫敏策略之間的關係。理解這套映射，能幫助你更安全地配置部署環境，也能避免在後台誤以為某些欄位可以熱修改。

## 0. 常用配置（先看這裡）

| 場景 | 變數 | 說明 |
| :--- | :--- | :--- |
| 認證與部署 | `AUTH_SECRET` | 正式環境必填；隨機長字串，多實例必須一致 |
| 公開位址 | `NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` | 使用最終公開網域，協定保持一致 |
| 資料庫 | `DATABASE_URL` | `sqlite:` / `mysql:` / `postgres:`；Serverless 必須使用外部資料庫 |
| 物件儲存 | `STORAGE_TYPE`、`ASSET_PUBLIC_BASE_URL` | Serverless 不要使用 `local`；切換 CDN 時同步公開位址 |
| AI 文字與配額 | `AI_ENABLED`、`AI_PROVIDER`、`AI_API_KEY`、`AI_MODEL`、`AI_QUOTA_ENABLED` | 標題、摘要、標籤、翻譯與額度治理 |
| 定時任務 | `CRON_SECRET`、`TASKS_TOKEN`、`WEBHOOK_SECRET` | 三選一，必須與觸發方式一致 |
| 郵件與訂閱 | `EMAIL_*`、`LISTMONK_*` | Newsletter 與通知投遞 |

## 1. 核心概念

### 1.1 配置來源優先級

墨梅採用 **環境變數優先** 的策略：

1. **環境變數（ENV）**：最高優先級。若已配置 ENV，資料庫中的對應值通常會被忽略，後台也會顯示為唯讀或受限。
2. **系統設定（Database）**：若未配置 ENV，系統會嘗試從資料庫 `setting` 表讀取，可由後台熱修改。
3. **程式預設值**：若前兩者都沒有，則回退到代碼內預設值。

### 1.2 配置等級

- **Level 0（公開）**：任何人可見，例如站點名稱。
- **Level 1（受限）**：僅登入用戶可見。
- **Level 2（管理）**：僅管理員可見，必要時支援脫敏。
- **Level 3（內核）**：只在服務端可見，不透過 API 返回前端，例如 `AUTH_SECRET`。

### 1.3 注入時機（建置期 vs 執行期）

`nuxt.config.ts` 只在**建置期**執行，執行期注入只認 `NUXT_*` 前綴。

- **執行期可注入**（容器啟動時設定即可）：`NUXT_PUBLIC_*`、`NUXT_*`，以及由服務端程式在執行期讀取的私有密鑰（`GITHUB_CLIENT_SECRET`、`AUTH_CAPTCHA_SECRET_KEY`、`CRON_SECRET` 等）。
- **僅建置期**（必須在建置環境提供）：`KV_REST_API_URL`（Nitro 快取驅動）、i18n / sitemap 使用的站點網址等會被寫入靜態產物的值。
- 依賴私有密鑰的衍生開關（例如 OAuth 是否可用）不可寫進 `public` 設定——建置期會被固化為 `false`；正確做法是由服務端外掛按請求注入。

> 適用於 SSR / 容器部署；`nuxt generate` 靜態產物仍為建置期值。

### 1.4 脫敏方式

- **none**：原樣顯示。
- **password**：完全遮蔽。
- **key**：保留前後少量字元，中間遮蔽。
- **email**：以郵箱規則進行脫敏。

## 2. 重要映射類別

### 2.1 基礎核心配置

| 環境變數 | 設定鍵名 | 等級 | 說明 |
| :--- | :--- | :--- | :--- |
| `NUXT_PUBLIC_APP_NAME` | `site_name` / `site_title` | 0 | 站點名稱與部分公開文案 |
| `NUXT_PUBLIC_SITE_URL` | - | 0 | SEO、Sitemap、RSS 與公開連結的基礎 URL |
| `AUTH_SECRET` | - | 3 | Better Auth 核心密鑰，僅允許透過 ENV 配置 |
| `NUXT_PUBLIC_AUTH_BASE_URL` | `site_url` | 0 | Better Auth 回呼地址 |
| `NUXT_PUBLIC_POST_COPYRIGHT` | `post_copyright` | 0 | 預設文章版權協議（相容舊變數 `NUXT_PUBLIC_DEFAULT_COPYRIGHT`） |
| `NUXT_PUBLIC_CONTACT_EMAIL` | `contact_email` | 0 | 公開聯絡郵箱 |
| `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER` | `site_copyright_owner` | 0 | 站點版權顯示的權利人（相容舊變數 `NUXT_PUBLIC_FOOTER_COPYRIGHT_OWNER`） |
| `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR` | `site_copyright_start_year` | 0 | 站點版權年份區間的起始年份（相容舊變數 `NUXT_PUBLIC_FOOTER_COPYRIGHT_START_YEAR`） |

### 2.2 AI 與多模態配置

| 環境變數 | 設定鍵名 | 等級 | 說明 |
| :--- | :--- | :--- | :--- |
| `AI_ENABLED` | `ai_enabled` | 0 | 是否開啟全站 AI |
| `AI_PROVIDER` | `ai_provider` | 2 | 文字 AI 提供商 |
| `AI_API_KEY` | `ai_api_key` | 2 | AI 密鑰 |
| `AI_MODEL` | `ai_model` | 2 | 預設模型名稱 |
| `AI_API_ENDPOINT` | `ai_endpoint` | 2 | 相容接口或代理地址 |
| `AI_QUOTA_ENABLED` | `ai_quota_enabled` | 2 | AI 額度治理開關 |
| `AI_QUOTA_POLICIES` | `ai_quota_policies` | 2 | 配額策略 JSON |
| `AI_ALERT_THRESHOLDS` | `ai_alert_thresholds` | 2 | 告警閾值 JSON |
| `ASR_ENABLED` | `asr_enabled` | 0 | 語音轉文字開關 |
| `TTS_ENABLED` | `tts_enabled` | 0 | 文字轉語音開關 |

### 2.3 資料庫與儲存

| 環境變數 | 設定鍵名 | 等級 | 說明 |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | - | 3 | 資料庫連線字串 |
| `REDIS_URL` | - | 3 | 快取 / 限流連線字串 |
| `STORAGE_TYPE` | `storage_type` | 2 | 儲存驅動，標準值為 `local` / `s3` / `r2` / `vercel_blob` |
| `LOCAL_STORAGE_DIR` | `local_storage_dir` | 2 | 本機儲存目錄 |
| `S3_ENDPOINT` | `s3_endpoint` | 2 | S3 相容 endpoint |
| `S3_BUCKET_NAME` | `s3_bucket` | 2 | S3 Bucket 名稱 |
| `ASSET_PUBLIC_BASE_URL` | `asset_public_base_url` | 2 | 靜態資產公共訪問前綴 |
| `ASSET_OBJECT_PREFIX` | `asset_object_prefix` | 2 | 靜態資產對象路徑前綴 |
| `BLOB_READ_WRITE_TOKEN` | `vercel_blob_token` | 3 | Vercel Blob 專用 Token |

說明：目前瀏覽器直傳在 `STORAGE_TYPE=s3` 或 `STORAGE_TYPE=r2` 時優先使用預簽名 `PUT`；其他驅動會回退到服務端代理上傳。

### 2.4 認證與安全

| 環境變數 | 設定鍵名 | 等級 | 說明 |
| :--- | :--- | :--- | :--- |
| `ALLOW_REGISTRATION` | `allow_registration` | 0 | 是否開放註冊 |
| `ENABLE_CAPTCHA` | `enable_captcha` | 0 | 是否啟用驗證碼 |
| `NUXT_PUBLIC_GITHUB_CLIENT_ID` | `github_client_id` | 2 | GitHub OAuth Client ID |
| `GITHUB_CLIENT_SECRET` | - | 3 | GitHub OAuth Secret |
| `NUXT_PUBLIC_AUTH_CAPTCHA_PROVIDER` | `captcha_provider` | 2 | 驗證碼提供商 |
| `AUTH_CAPTCHA_SECRET_KEY` | - | 3 | 驗證碼服務密鑰 |
| `MOMEI_INSTALL_TOKEN` | - | 3 | 安裝介面權杖；設定後安裝 API 必須攜帶 `X-Install-Token` 或 `?token=` |
| `MOMEI_ALLOW_PUBLIC_INSTALL` | - | 3 | 是否允許公網來源執行安裝，預設 `false`（僅回環／私網可安裝） |
| `TRUST_PROXY` | - | 3 | 是否信任反向代理傳入的 `X-Forwarded-For` / `X-Real-IP`；預設 `false` |
| `MOMEI_ALLOW_PRIVATE_OUTBOUND` | - | 3 | 是否允許伺服器端存取私網／回環位址；預設 `false`，用於阻斷 SSRF |
| `MOMEI_ALLOW_DEMO_IN_PRODUCTION` | - | 3 | 是否允許生產環境啟用 Demo／Test 模式；預設 `false` |

#### 2.4.1 部署與對外出站安全約束

- **安裝介面**：`/api/install/*`（`status` 除外）在安裝完成前受存取守衛保護。設定 `MOMEI_INSTALL_TOKEN` 時必須攜帶 `X-Install-Token`；未設定時預設只允許回環／私網來源。只有顯式設定 `MOMEI_ALLOW_PUBLIC_INSTALL=true` 才允許公網安裝。
- **反向代理**：僅在請求確實經過受信代理且代理會覆寫 `X-Forwarded-For` 時設定 `TRUST_PROXY=true`；否則用戶端可偽造來源 IP 繞過限流。未開啟時，限流與稽核使用 socket 位址。
- **限流**：限流桶依 pathname 計數，query string 不參與 key；`TRUST_PROXY` 決定來源 IP 的取值口徑。
- **上傳**：上傳路徑前綴拒絕 `.` / `..` 與非白名單字元；HTML / SVG / JS / PHP / Shell 等危險副檔名始終拒絕；圖片與音訊另有副檔名白名單。
- **對外出站請求**：友鏈巡檢、外部 Feed、AI 圖片回源、音訊探測與 Web Push 統一經過 SSRF 校驗，拒絕回環、私網、鏈路本地、CGNAT、多播與雲端中繼資料位址；確需存取內網時才開啟 `MOMEI_ALLOW_PRIVATE_OUTBOUND`。
- **定時任務**：生產環境存取 `/_scheduled` 或 `/api/tasks/run-scheduled` 必須設定 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` 之一。
- **Demo / Test 模式**：生產環境預設停用；必須顯式設定 `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true` 才生效，且 Demo 密碼不再提供預設值。

### 2.5 任務、通知與第三方服務

| 環境變數 | 設定鍵名 | 等級 | 說明 |
| :--- | :--- | :--- | :--- |
| `CRON_SECRET` | - | 3 | Vercel Cron Bearer 驗證密鑰 |
| `TASKS_TOKEN` | - | 3 | 任務 Webhook 驗證令牌 |
| `WEBHOOK_SECRET` | - | 3 | HMAC 驗簽密鑰 |
| `MEMOS_ENABLED` | `memos_enabled` | 2 | 是否啟用 Memos 同步 |
| `MEMOS_INSTANCE_URL` | `memos_instance_url` | 2 | Memos 實例位址 |
| `MEMOS_ACCESS_TOKEN` | `memos_access_token` | 2 | Memos API Token |
| `HEXO_SYNC_ENABLED` | `hexo_sync_enabled` | 2 | 是否啟用將 Hexo 風格文章輸出同步到遠端倉庫 |
| `HEXO_SYNC_PROVIDER` | `hexo_sync_provider` | 2 | 目標提供商，當前支援 `github` / `gitee` |
| `HEXO_SYNC_OWNER` | `hexo_sync_owner` | 2 | 目標倉庫 Owner / 命名空間 |
| `HEXO_SYNC_REPO` | `hexo_sync_repo` | 2 | 目標倉庫名稱 |
| `HEXO_SYNC_BRANCH` | `hexo_sync_branch` | 2 | 目標分支，預設 `main` |
| `HEXO_SYNC_POSTS_DIR` | `hexo_sync_posts_dir` | 2 | 倉庫內文章目錄，預設 `source/_posts` |
| `HEXO_SYNC_ACCESS_TOKEN` | `hexo_sync_access_token` | 3 | 倉庫寫入令牌，僅服務端可讀 |
| `LOG_LEVEL` | - | 3 | 全域日誌等級，可選 `silly` / `debug` / `http` / `info` / `warn` / `error`；未設置時開發環境預設 `silly`、生產環境預設 `http` |
| `LOGFILES` | - | 3 | 是否開啟檔案日誌；`true` 時按日寫入 `LOG_DIR`，在 Serverless 環境會自動降級為關閉 |
| `LOG_DIR` | - | 3 | 檔案日誌輸出目錄，預設 `logs` |
| `AXIOM_DATASET_NAME` | - | 3 | Axiom 資料集名稱；與 `AXIOM_API_TOKEN` 同時配置後才會啟用 Axiom 日誌傳輸 |
| `AXIOM_API_TOKEN` | - | 3 | Axiom API Token，基礎設施鑑權密鑰，僅透過 ENV 注入 |

補充：`HEXO_SYNC_*` 已接入後台「系統設定 > 第三方整合」面板。`HEXO_SYNC_ACCESS_TOKEN` 在後台會以密碼欄位遮罩顯示；若部署層同時提供同名環境變數，該欄位仍會保持 ENV 鎖定只讀。

日誌與 Axiom：墨梅使用 Winston 作為統一日誌通道，並透過 `@axiomhq/winston` 將日誌按需推送到 Axiom。`AXIOM_DATASET_NAME` 與 `AXIOM_API_TOKEN` 同時設定時，Winston transport、exceptionHandlers、rejectionHandlers 都會一併上報到 Axiom；任意清空其中一項重啟即可關閉。生產環境建議固定 `LOG_LEVEL` 為 `info` 或 `warn`，`LOGFILES` 在 Docker / 自託管環境可開啟，Vercel / Serverless 環境必須保持 `false`。完整欄位說明、查詢指引與告警接入見 [中文原文 §2.5.1](../../../guide/variables.md#251-日志与-axiom-集成-logging-and-axiom-integration)。

### 2.6 API 限流配置

限流規則定義在 `server/utils/rate-limit-config.ts` 中，每條規則可透過同名環境變數覆蓋預設值。

命名規則：`NUXT_RATE_LIMIT_<RULE_NAME>_MAX`（最大請求數）/ `NUXT_RATE_LIMIT_<RULE_NAME>_WINDOW`（時間窗口秒數）

| 環境變數 | 預設值 | 說明 |
| :--- | :--- | :--- |
| `NUXT_RATE_LIMIT_EXTERNAL_MAX` | 300 | 外部 API（CLI/MCP 導入導出等批量操作）每分鐘最大請求數 |
| `NUXT_RATE_LIMIT_EXTERNAL_WINDOW` | 60 | 外部 API 限流窗口（秒） |
| `NUXT_RATE_LIMIT_AI_MAX` | 10 | AI 接口每分鐘最大請求數，防止 API 費用超支 |
| `NUXT_RATE_LIMIT_AI_WINDOW` | 60 | AI 接口限流窗口（秒） |
| `NUXT_RATE_LIMIT_AI_STATUS_MAX` | 30 | AI 任務輪詢每分鐘最大請求數 |
| `NUXT_RATE_LIMIT_SEARCH_MAX` | 5 | 搜索每分鐘最大請求數，防止全文搜索壓力過大 |
| `NUXT_RATE_LIMIT_DEFAULT_POST_MAX` | 20 | 通用寫請求（POST/PATCH/PUT/DELETE）每分鐘最大請求數 |
| `NUXT_RATE_LIMIT_DEFAULT_POST_WINDOW` | 60 | 通用寫請求限流窗口（秒） |
| `NUXT_RATE_LIMIT_DEFAULT_GET_MAX` | 60 | 通用讀請求（GET）每分鐘最大請求數 |
| `NUXT_RATE_LIMIT_DEFAULT_GET_WINDOW` | 60 | 通用讀請求限流窗口（秒） |

## 3. 鎖定機制與注意事項

1. **環境變數鎖定**：由於部分第三方庫會直接讀取 `process.env`，某些配置會被強制鎖定為部署層管理，後台無法修改。
2. **內部獨占配置**：像 `DATABASE_URL`、`REDIS_URL`、`AUTH_SECRET` 這類系統核心變數，永遠不應進入一般後台設定介面；`HEXO_SYNC_ACCESS_TOKEN` 也遵循同樣規則。
3. **熱更新邊界**：非鎖定類配置通常可在後台即時生效，但切換儲存驅動等場景仍可能需要重啟。
4. **排程補充**：`WEBHOOK_TIMESTAMP_TOLERANCE` 目前仍存在於示例檔案中，但當前實作尚未真正讀取它。

## 4. 使用建議

- 生產環境請優先用環境變數管理敏感資訊。
- 在後台修改前，先確認欄位是否已被 ENV 鎖定。
- 若配置涉及 AI、儲存、通知與任務，建議同步閱讀 [部署指南](./deploy.md) 與 [API 規範](../standards/api.md)。
