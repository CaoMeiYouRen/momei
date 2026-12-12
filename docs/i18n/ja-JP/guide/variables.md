---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# 環境変数と設定マッピング (Variables & Settings Mapping)

::: warning Translation Notice
このページは [中国語原文](../../../guide/variables.md) を基準にした要約です。完全なマッピング表は原文を参照してください。
:::

## 0. よく使う設定（まずここを見る）

| シナリオ | 変数 | 説明 |
| :--- | :--- | :--- |
| 認証とデプロイ | `AUTH_SECRET` | 本番環境では必須。ランダムな長い文字列で、複数インスタンスでは同一値にする |
| 公開アドレス | `NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` | 最終的な公開ドメインを使い、プロトコルを揃える |
| データベース | `DATABASE_URL` | `sqlite:` / `mysql:` / `postgres:`。Serverless では外部データベースが必須 |
| オブジェクトストレージ | `STORAGE_TYPE`、`ASSET_PUBLIC_BASE_URL` | Serverless では `local` を使わない。CDN 切替時は公開アドレスも同期する |
| AI テキストとクォータ | `AI_ENABLED`、`AI_PROVIDER`、`AI_API_KEY`、`AI_MODEL`、`AI_QUOTA_ENABLED` | タイトル、要約、タグ付け、翻訳と利用量ガバナンス |
| 定期タスク | `CRON_SECRET`、`TASKS_TOKEN`、`WEBHOOK_SECRET` | いずれか 1 つを選び、トリガー方式と一致させる |
| メールと購読 | `EMAIL_*`、`LISTMONK_*` | ニュースレターと通知配信 |

## 1. 基本原則

### 1.1 設定の優先順位

Momei は **環境変数優先** の戦略を採用しています：

1. **環境変数 (ENV)**: 最優先。設定されている場合、データベースの値は無視され、管理画面では「読み取り専用」と表示されます。
2. **システム設定 (Database)**: 環境変数がない場合、データベースの `setting` テーブルから読み込みます。管理画面から変更可能です。
3. **ハードコードされたデフォルト値**: 上記がいずれも存在しない場合、コード内のデフォルト値を使用します。

### 1.2 設定レベル (Config Level)

| レベル | 説明 |
| :--- | :--- |
| Level 0 (公開) | 誰でも閲覧可能（サイト名、ロゴ等） |
| Level 1 (制限) | ログインユーザーのみ閲覧可能 |
| Level 2 (管理) | 管理者のみ閲覧可能（マスキング表示対応） |
| Level 3 (内部) | サーバーのみ参照可能。API では決して返されない（`AUTH_SECRET` 等） |

### 1.3 注入タイミング（ビルド時 / 実行時）

`nuxt.config.ts` は**ビルド時**のみ実行され、実行時の注入は `NUXT_*` プレフィックスのみ対象です。

- **実行時注入可**（コンテナ起動時に設定すればよい）：`NUXT_PUBLIC_*`、`NUXT_*`、およびサーバーコードが実行時に読む秘密鍵（`GITHUB_CLIENT_SECRET`、`AUTH_CAPTCHA_SECRET_KEY`、`CRON_SECRET` など）。
- **ビルド時のみ**（ビルド環境で必要）：`KV_REST_API_URL`（Nitro キャッシュドライバ）、i18n / sitemap のサイト URL など静的成果物に埋め込まれる値。
- 秘密鍵に依存する派生スイッチ（OAuth の可否など）は `public` 設定に書いてはいけません（ビルド時に `false` で固定されます）。サーバープラグインでリクエストごとに注入します。

> SSR / コンテナ配備向けの説明です。`nuxt generate` の静的成果物はビルド時の値になります。

### 1.4 マスキング種別 (Mask Type)

- **none**: そのまま表示
- **password**: すべて伏せ字 (********)
- **key**: 前 4 桁と後 4 桁を表示、中間を伏せ字に
- **email**: メールアドレスをマスキング

## 2. 主な環境変数カテゴリ

| カテゴリ | 代表的な変数 | 説明 |
| :--- | :--- | :--- |
| 基本設定 | `NUXT_PUBLIC_APP_NAME`, `NUXT_PUBLIC_SITE_URL` | サイト名・URL・デフォルト言語等 |
| データベース | `DATABASE_URL` | SQLite / MySQL / PostgreSQL 対応 |
| 認証 | `AUTH_SECRET`, `GITHUB_CLIENT_ID`, `GOOGLE_CLIENT_ID` | OAuth 認証とセッション管理 |
| AI | `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL` | AI プロバイダー設定 |
| TTS/ASR | `TTS_PROVIDER`, `ASR_PROVIDER`, `VOLCENGINE_*` | 音声合成・音声認識設定 |
| メール | `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS` | SMTP 設定 |
| ストレージ | `STORAGE_TYPE`, `S3_*`, `BLOB_READ_WRITE_TOKEN` | ファイル保存先 |
|  analytics | `NUXT_PUBLIC_BAIDU_ANALYTICS_ID` | アクセス解析設定 |
| レート制限 | `NUXT_RATE_LIMIT_*` | API レート制限の調整 |
| 運用 | `ADMIN_USER_IDS`, `CRON_SECRET` | 管理者権限・タスクスケジューラ |
| ログ集約 (Axiom) | `LOG_LEVEL`, `LOGFILES`, `LOG_DIR`, `AXIOM_DATASET_NAME`, `AXIOM_API_TOKEN` | Winston と `@axiomhq/winston` 経由で Axiom に送信。`LOGFILES` は Serverless 環境で自動無効化 |

### 2.1 デプロイと外向き通信のセキュリティ制約

デプロイ経路とサーバーからの外向き通信に関わる設定は、いずれも Level 3（サーバーのみ参照）です。

| 環境変数 | 設定キー (SettingKey) | レベル | マスキング | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `MOMEI_INSTALL_TOKEN` | - | 3 | password | インストール API トークン。設定時は `X-Install-Token` または `?token=` が必要 |
| `MOMEI_ALLOW_PUBLIC_INSTALL` | - | 3 | none | 公開ネットワークからのインストールを許可するか。既定 `false`（ループバック／プライベートのみ） |
| `TRUST_PROXY` | - | 3 | none | リバースプロキシの `X-Forwarded-For` / `X-Real-IP` を信頼するか。既定 `false` |
| `MOMEI_ALLOW_PRIVATE_OUTBOUND` | - | 3 | none | サーバーからプライベート／ループバック宛の通信を許可するか。SSRF 対策のため既定 `false` |
| `MOMEI_ALLOW_DEMO_IN_PRODUCTION` | - | 3 | none | 本番環境で Demo / Test モードを許可するか。既定 `false` |

- **インストール API**: `/api/install/*`（`status` を除く）はインストール完了までガードされます。`MOMEI_INSTALL_TOKEN` 設定時は `X-Install-Token` が必須、未設定時はループバック／プライベートのみ許可です。公開インストールには `MOMEI_ALLOW_PUBLIC_INSTALL=true` の明示が必要です。
- **リバースプロキシ**: 信頼できるプロキシが `X-Forwarded-For` を上書きする場合のみ `TRUST_PROXY=true` を設定してください。そうでなければクライアントが送信元 IP を偽装してレート制限を回避できます。無効時は socket アドレスを使います。
- **レート制限**: バケットは pathname 単位で数え、query string はキーに含みません。`TRUST_PROXY` が送信元 IP の解決方法を決めます。
- **アップロード**: パス接頭辞で `.` / `..` と許可外文字を拒否します。HTML / SVG / JS / PHP / Shell などの危険な拡張子は常に拒否し、画像・音声は別の拡張子許可リストを使います。
- **外向きリクエスト**: リンク検査、外部 Feed、AI 画像取得、音声プローブ、Web Push は SSRF 検証を経由し、ループバック・プライベート・リンクローカル・CGNAT・マルチキャスト・クラウドメタデータを拒否します。社内アクセスが必要な場合のみ `MOMEI_ALLOW_PRIVATE_OUTBOUND` を有効化してください。
- **スケジュールタスク**: 本番環境で `/_scheduled` または `/api/tasks/run-scheduled` にアクセスするには `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` のいずれかが必須です。
- **Demo / Test モード**: 本番では既定で無効です。`MOMEI_ALLOW_DEMO_IN_PRODUCTION=true` が必須で、Demo パスワードの既定値は提供されません。

## 3. 管理画面から設定可能な項目

環境変数で設定された値は管理画面の「システム設定」から確認できますが、環境変数が設定されている項目はロックされ編集できません。管理画面から設定可能な主なカテゴリ：

- サイト情報（名称・説明・キーワード・ロゴ等）
- AI 設定（プロバイダー・モデル・API キー等）
- メール設定（SMTP サーバー・認証情報等）
- ストレージ設定（ローカル / S3 / R2 / Vercel Blob）
- 認証設定（OAuth クライアントID・キャプチャ等）
- テーマ設定（カラー・背景・ダークモード等）
- 分析設定（Google Analytics / Baidu / Clarity / Umami）

> 完全なマッピング表（100+ の全環境変数と SettingKey の対応）は [中国語原文](../../../guide/variables.md) を参照してください。
