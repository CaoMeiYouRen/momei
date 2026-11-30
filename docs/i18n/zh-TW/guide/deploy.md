---
source_branch: master
last_sync: 2026-11-30
translation_tier: summary-sync
---

# 部署指南

::: warning 翻譯說明
本頁依據 [中文原文](../../../guide/deploy.md) 整理；若內容有差異，請以中文原文為準。
:::

墨梅的部署配置以環境變數為核心，且盡量與實際程式實作保持同步。大多數能力都遵循「填入對應變數即可啟用」的原則，但認證、定時任務與物件儲存仍建議優先由部署層管理，而不是依賴後台即時變更。

為了方便落地，本指南把配置分成三層：**核心必填**、**生產建議** 與 **體驗增強**。

## 0. 部署前體檢

第一次部署時，建議依序檢查，而不是一次把所有設定填滿：

1. 先選部署路徑：本機開發允許零設定啟動，但只適用於開發與體驗；Vercel 必須切換到外部 `DATABASE_URL`，不要繼續使用預設 SQLite；Docker / 自託管 Node 可以保留 SQLite，但要先確認資料庫與上傳目錄能持久化；Cloudflare Pages / Workers 目前仍不支援整站主體執行，僅建議保留 R2、Scheduled Events 等外圍能力。
2. 再補核心變數：正式部署至少先補齊 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`，後兩者在生產環境中通常應保持同源。
3. 最後檢查組合衝突：Serverless + SQLite 會在重部署或重啟後遺失資料；Serverless + `STORAGE_TYPE=local` 時站點也許能先啟動，但上傳與媒體鏈路會在實際使用時失敗；資料庫無法連線時優先檢查 `DATABASE_URL`、SQLite 路徑權限、Docker 掛載與外部資料庫可達性。

若安裝精靈第一步已經提示阻塞項，請先解決這些阻塞，再繼續資料庫初始化與管理員建立。

## 1. 核心必填

缺少以下配置時，系統要嘛無法啟動，要嘛會在登入、資料庫初始化或公開連結生成階段出現明顯錯誤。

- **`AUTH_SECRET`**：Better Auth 與服務端簽章的核心密鑰。
	- 建議使用 `openssl rand -hex 32` 產生。
- **`NUXT_PUBLIC_SITE_URL`**：站點對外公開網址，影響 SEO、Sitemap、RSS 與公開連結。
- **`NUXT_PUBLIC_AUTH_BASE_URL`**：Better Auth 回呼基址。
	- 生產環境下通常應與 `NUXT_PUBLIC_SITE_URL` 一致。
- **`DATABASE_URL`**：資料庫連線字串。
	- SQLite：`sqlite://database/momei.sqlite`
	- MySQL：`mysql://user:pass@host:3306/db`
	- PostgreSQL：`postgres://user:pass@host:5432/db`
- **`MOMEI_INSTALL_TOKEN`**（建議）：安裝介面權杖。公網網域安裝時設定，安裝請求需攜帶 `X-Install-Token`；未設定時預設只允許回環／私網來源安裝。僅臨時聯合除錯時才使用 `MOMEI_ALLOW_PUBLIC_INSTALL=true`。
- **`TRUST_PROXY`**：反向代理部署時設定為 `true`，並確保代理覆寫寫入 `X-Forwarded-For`；否則限流與稽核會依代理 IP 計算。

## 2. 生產建議配置

這一層不是「能否開機」的門檻，但幾乎決定了線上部署是否穩定、好維護且具備完整能力。

### 2.1 資料庫與快取

- **`DATABASE_SYNCHRONIZE=false`**：生產環境建議固定為 `false`。
- **`REDIS_URL`**：若要使用快取、部分限流或分散式能力，建議補齊。

### 2.2 AI 與多模態能力

- **`AI_PROVIDER`** / **`AI_API_KEY`** / **`AI_MODEL`**：文字 AI 主引擎。
- **`AI_API_ENDPOINT`**：OpenAI 相容服務或代理端點。
- **`AI_HEAVY_TASK_TIMEOUT`**：控制 TTS / ASR / AI 圖像等重任務的超時窗口。
- **`AI_TEXT_DIRECT_RETURN_MAX_CHARS`**、**`AI_TEXT_TASK_CHUNK_SIZE`**、**`AI_TEXT_TASK_CONCURRENCY`**：控制翻譯與長文本處理的直返門檻、分塊大小與併發。
- **`GEMINI_API_TOKEN`**：Gemini 使用獨立 Token 驗證時需要。
- **`AI_IMAGE_ENABLED`**、**`AI_IMAGE_PROVIDER`**、**`AI_IMAGE_API_KEY`**：AI 配圖鏈路。
- **`ASR_ENABLED`**、**`ASR_PROVIDER`**、**`ASR_API_KEY`**、**`ASR_MODEL`**、**`ASR_ENDPOINT`**：語音識別基礎配置。
- **`TTS_ENABLED`**、**`TTS_PROVIDER`**、**`TTS_API_KEY`**、**`TTS_DEFAULT_MODEL`**：文字轉語音配置。
- **`AI_QUOTA_ENABLED`**、**`AI_QUOTA_POLICIES`**、**`AI_ALERT_THRESHOLDS`**：AI 成本與額度治理。

### 2.3 儲存與媒體資產

- **`STORAGE_TYPE`**：建議使用 `local`、`s3`、`r2` 或 `vercel_blob`。
	- 舊值 `vercel-blob` 仍可讀取，但新配置統一使用 `vercel_blob`。
- **本機儲存**：`LOCAL_STORAGE_DIR`、`NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL`、`LOCAL_STORAGE_MIN_FREE_SPACE`
- **S3 相容儲存**：`S3_ENDPOINT`、`S3_BUCKET_NAME`、`S3_ACCESS_KEY_ID`、`S3_SECRET_ACCESS_KEY`、`S3_BASE_URL`
- **Cloudflare R2**：`CLOUDFLARE_R2_ACCOUNT_ID`、`CLOUDFLARE_R2_ACCESS_KEY`、`CLOUDFLARE_R2_SECRET_KEY`、`CLOUDFLARE_R2_BUCKET`、`CLOUDFLARE_R2_BASE_URL`
- **公共資產治理**：`ASSET_PUBLIC_BASE_URL`、`ASSET_OBJECT_PREFIX`、`BUCKET_PREFIX`
- **Vercel Blob**：`BLOB_READ_WRITE_TOKEN`

說明：當 `STORAGE_TYPE=s3` 或 `STORAGE_TYPE=r2` 時，瀏覽器直傳會優先走 `PUT` 預簽名授權；`local` 與 `vercel_blob` 則繼續回退到服務端代理上傳。

### 2.4 郵件與通知

- **`EMAIL_HOST`** / **`EMAIL_PORT`** / **`EMAIL_USER`** / **`EMAIL_PASS`** / **`EMAIL_FROM`**
- **`EMAIL_REQUIRE_VERIFICATION`**：生產環境建議開啟，降低垃圾註冊風險。

### 2.5 定時任務與自動化

- **`CRON_SECRET`**：Vercel Cron 專用 Bearer 驗證密鑰。
- **`TASKS_TOKEN`**：排程任務 Webhook 的基礎驗證令牌。
- **`WEBHOOK_SECRET`**：建議額外配置，用於 HMAC 驗簽。
- **`TASK_CRON_EXPRESSION`**：自託管環境覆蓋內建排程頻率。主任務目前會統一執行文章 / 行銷排程與 AI 媒體超時補償。
- **`FRIEND_LINKS_CHECK_CRON`**：僅自託管環境有效，用來覆蓋獨立友鏈巡檢 Cron，預設每天 UTC 02:00 執行一次。
- **`DISABLE_CRON_JOB=true`**：顯式停用自託管環境中的內建 Cron。
- **`FRIEND_LINKS_CHECK_INTERVAL_MINUTES`**：友鏈巡檢最小生效間隔；最終值不會低於 60 分鐘。
- **`FRIEND_LINKS_CHECK_BATCH_SIZE`**：單輪友鏈巡檢批量，預設 `20`。
- **`FRIEND_LINKS_CHECK_TIMEOUT_MS`**：單站點探測超時，預設 `8000` 毫秒。
- **`FRIEND_LINKS_FAILURE_BACKOFF_MAX_MINUTES`**：連續失敗站點的最大冷卻窗口，預設 `10080` 分鐘（7 天）。
- **`FRIEND_LINKS_AUTO_DISABLE_FAILURE_THRESHOLD`**：連續失敗達到閾值後可自動轉為 `inactive`，預設關閉。

說明：`WEBHOOK_TIMESTAMP_TOLERANCE` 目前仍保留在示例檔中，但現版本實作尚未讀取；Webhook 校驗固定使用 5 分鐘容差。Vercel / Cloudflare / 手動 Webhook 入口會統一執行文章排程、行銷排程、AI 媒體超時補償與友鏈巡檢；自託管環境下，主 Cron 負責文章 / 行銷排程與 AI 媒體補償，友鏈巡檢維持獨立 Cron，避免跟隨預設 5 分鐘主任務頻率高頻觸發。

非生產環境預設不註冊這兩組內建 Cron，避免本機開發直連遠端資料庫時週期性喚醒 compute；需要本機聯調時再明確設定 `ENABLE_CRON_JOB=true`。即使統一定時入口觸發更頻繁，友鏈巡檢也只會探測已達最小間隔且不在失敗冷卻期內的記錄；AI 媒體補償只會掃描超時且長期無更新的圖片生成 / 播客任務，並依既有 checkpoint 決定續跑、補寫或最終失敗落點。

### 2.6 反向代理與對外出站安全

- **反向代理／CDN**：設定 `TRUST_PROXY=true`，並確保代理覆寫寫入 `X-Forwarded-For`（不要只附加用戶端傳入的值）。未開啟時，限流和稽核使用 socket 位址，多用戶共用代理 IP 會互相排擠限流額度。
- **安裝入口**：公網網域安裝時設定 `MOMEI_INSTALL_TOKEN`，安裝請求攜帶 `X-Install-Token`；預設僅回環／私網可呼叫安裝 API。安裝完成後 `/api/install/*` 會自動拒絕（`status` 除外）。
- **定時任務入口**：`/_scheduled` 與 `/api/tasks/run-scheduled` 在生產環境必須設定 `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN`，不得只依賴可偽造的請求標頭。
- **對外出站請求**：友鏈巡檢、外部 Feed、AI 圖片回源、音訊探測與 Web Push 預設拒絕私網／回環／雲端中繼資料位址；確有內網抓取需求時才設定 `MOMEI_ALLOW_PRIVATE_OUTBOUND=true`。
- **上傳目錄**：`/uploads/**` 已附加 `nosniff` 與 sandbox CSP；若使用反向代理直接託管上傳目錄，也應同步設定等價的回應標頭。

## 3. 體驗增強配置

這一層主要補齊監控、品牌資訊、視覺效果與商業化預設。

- **站點元資料**：
	- `NUXT_PUBLIC_APP_NAME`
	- `NUXT_PUBLIC_SITE_DESCRIPTION`
	- `NUXT_PUBLIC_SITE_KEYWORDS`
	- `NUXT_PUBLIC_CONTACT_EMAIL`
	- `NUXT_PUBLIC_POST_COPYRIGHT`
	- `NUXT_PUBLIC_SITE_COPYRIGHT_OWNER`
	- `NUXT_PUBLIC_SITE_COPYRIGHT_START_YEAR`
- **分析與監控**：
	- `NUXT_PUBLIC_BAIDU_ANALYTICS_ID`
	- `NUXT_PUBLIC_GOOGLE_ANALYTICS_ID`
	- `NUXT_PUBLIC_CLARITY_PROJECT_ID`
	- `NUXT_PUBLIC_SENTRY_DSN`
- **日誌聚合（Axiom）**：
	- `AXIOM_DATASET_NAME`
	- `AXIOM_API_TOKEN`
	- `LOG_LEVEL`（建議生產環境固定為 `info` 或 `warn`，避免 `http` / `silly` 造成攝取暴增）
	- `LOGFILES`（Docker / 自託管環境可設 `true`，Vercel / Serverless 必須保持 `false`）
	- 啟用後所有 Winston 日誌（含未捕獲例外與 Promise 拒絕）會一併推送到 Axiom Dataset，可在 Axiom 控制台使用 APL 查詢與設定告警。詳細變數與欄位說明見 [變數與設定映射 §2.5](./variables.md#25-任務通知與第三方服務)。
- **視覺特效**：
	- `NUXT_PUBLIC_LIVE2D_ENABLED`
	- `NUXT_PUBLIC_CANVAS_NEST_ENABLED`
	- `NUXT_PUBLIC_EFFECTS_MOBILE_ENABLED`
- **中國區合規資訊**：
	- `NUXT_PUBLIC_SHOW_COMPLIANCE_INFO`
	- `NUXT_PUBLIC_ICP_LICENSE_NUMBER`
	- `NUXT_PUBLIC_PUBLIC_SECURITY_NUMBER`
- **商業化預設**：`COMMERCIAL_SPONSORSHIP_JSON`

## 4. 常見服務通道示例

### 4.1 SiliconFlow：文字 + ASR / TTS 一體化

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

### 4.2 Volcengine / 豆包：文字或 ASR 分離接入

如果你只接入火山 ASR：

```dotenv
ASR_ENABLED=true
ASR_PROVIDER=volcengine
ASR_VOLCENGINE_APP_ID=888888
ASR_VOLCENGINE_ACCESS_KEY=AK-xxx
ASR_VOLCENGINE_SECRET_KEY=SK-xxx
ASR_VOLCENGINE_CLUSTER_ID=volc.bigasr.sauc.duration
```

如果文字 AI 也走火山鏈路，再補充：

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

### 4.4 Axiom 日誌聚合

```dotenv
AXIOM_DATASET_NAME=momei-prod
AXIOM_API_TOKEN=xaat-xxxxxxxx
LOG_LEVEL=info
LOGFILES=true
```

Winston 會自動組合 `console + file + Axiom` 三路日誌；未捕獲例外與 Promise 拒絕會透過 Axiom 的 `exceptionHandlers` 一併上報。`LOGFILES` 僅在 Docker / 自託管環境設為 `true`，Vercel / Serverless 必須為 `false`。詳細欄位說明、查詢範例與告警接入見 [中文原文 §2.5.1](../../../guide/variables.md#251-日志与-axiom-集成-logging-and-axiom-integration)。

## 5. 部署到主流平台

- **Vercel**：適合 Serverless 部署。
	- 建議 `STORAGE_TYPE=vercel_blob` 或外接 S3 / R2。
	- 應配置 `CRON_SECRET` 供平台自動注入 Bearer Header。
	- 內建排程由 [vercel.json](../../../../vercel.json) 觸發。
- **Docker / 自託管主機**：適合需要本機磁碟、排程控制與較高可控性的場景。
	- 建議掛載 `database/` 與上傳目錄。
	- 若需內建 Cron，可使用 `TASK_CRON_EXPRESSION` 自訂頻率。
- **Cloudflare（外圍能力接入）**：
	- 目前版本暫不支援將應用主體完整部署到 Cloudflare Pages / Workers，根因是專案仍依賴 TypeORM 與 Node 執行時能力；研究結論與止損條件請參考 [Cloudflare 執行時相容研究與止損結論](../../../design/governance/archive/cloudflare-runtime-study.md)。
	- Cloudflare R2 可繼續作為物件儲存接入；Scheduled Events 相關觸發適配與 [wrangler.toml](../../../../wrangler.toml) 配置目前保留為外圍能力設計 / 實驗入口，`pnpm deploy:wrangler` 僅用於 wrangler 側適配調試，不應被解讀為整站 Cloudflare 執行時已受支援，也不應作為生產環境整站部署指令。

## 6. 排障指引

- **安裝精靈卡在第一步**：先查看精靈裡的部署路徑與阻塞摘要，再回到本頁的部署前體檢與核心必填逐項核對。
- **登入回呼錯誤**：檢查 `NUXT_PUBLIC_SITE_URL` 與 `NUXT_PUBLIC_AUTH_BASE_URL` 是否都指向最終公開域名，且協議一致。
- **定時任務 401**：確認觸發方式是否與 `CRON_SECRET`、`TASKS_TOKEN` 或 `WEBHOOK_SECRET` 的配置相符。
- **Volcengine ASR 未生效**：優先檢查 `ASR_VOLCENGINE_APP_ID`、`ASR_VOLCENGINE_ACCESS_KEY`、`ASR_VOLCENGINE_CLUSTER_ID`。
- **AI 相容接口報錯**：確認 `AI_API_ENDPOINT` 是否需要帶 `/v1`。
- **直傳仍走代理上傳**：確認 `STORAGE_TYPE` 是否為 `s3` 或 `r2`，並檢查 Bucket、憑據與公開地址是否完整。
- **本機資源 404**：檢查 `LOCAL_STORAGE_DIR` 是否存在，以及 `NUXT_PUBLIC_LOCAL_STORAGE_BASE_URL` 是否與實際靜態路徑一致。
- **Vercel / Netlify 首次啟動後資料重置或管理員遺失**：請確認是否仍在使用預設 SQLite。Serverless 路徑必須切換到外部 `DATABASE_URL`。
- **Vercel / Netlify 可以打開站點但上傳失敗**：通常仍在使用 `STORAGE_TYPE=local`。請改成 `s3`、`r2` 或 `vercel_blob`。
- **Cloudflare Pages / Workers 出現 TypeORM / Node 相容錯誤**：這是目前已知的平台邊界，不是部署步驟遺漏。請改用 Vercel、Docker 或自託管 Node 環境作為應用主體；若需要 Cloudflare，當前僅保留 R2 / Scheduled Events 等外圍能力接入。
- **Cloudflare D1 能否直接替代目前資料庫？**：不能。現行主棧仍圍繞 TypeORM 與 `sqlite/mysql/postgres` 三類驅動組織，D1 仍屬未來條件觸發型研究項，而非正式支援路徑。

## 7. 延伸閱讀

- [變數與設定映射](./variables.md)：查看環境變數與設定中心鍵名的大致對應。
- [完整環境變數示例](../../../../.env.full.example)：查看當前版本支援的完整矩陣。
- [系統集成設計文檔](../design/api.md)：從高層理解後端、儲存與外部服務的整合邊界。

墨梅的部署原則很直接：**先把核心變數配齊讓系統穩定跑起來，再按模組逐步啟用 AI、儲存、任務與營運能力。**
