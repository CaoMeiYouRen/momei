---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
---

# クイックスタート

::: warning Translation Notice
このページは [中国語原文](../../../guide/quick-start.md) を基準に翻訳しています。差異がある場合は原文を優先してください。
:::

このページの目的は 1 つだけです。最小限の設定で墨梅を起動するか、公開まで持っていくことです。変数の全体像は[環境変数と設定](./variables.md)、プラットフォーム固有の詳細とトラブルシューティングは[デプロイガイド](./deploy.md)を参照してください。

## 0. まずパスを 1 つ選ぶ

| パス | 選ぶ場面 | 初回起動前に最低限確認すること |
| :--- | :--- | :--- |
| ローカル開発 | まず動きを見たい、コードを触りたい、機能を検証したい | `pnpm install`、`pnpm dev`。開発環境は一時的な `AUTH_SECRET` を自動生成し、データベースは既定でローカル SQLite にフォールバックします |
| Vercel | 最速で公開サイトを立ち上げたい | `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`、外部 `DATABASE_URL` |
| Docker / 自己ホスト Node | より強い制御、ローカルディスク、独自の運用が必要 | 上記と同じ。SQLite は `./database` と `./uploads` をマウントし、Serverless 経路では `STORAGE_TYPE=local` を使わない |

## 1. ローカル開発（ゼロコンフィグ）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

<http://localhost:3000> にアクセスします。開発環境ではローカル SQLite と開発用 `AUTH_SECRET` が自動で使われるため、事前に `.env` を用意する必要はありません。

> この「ゼロコンフィグ」はローカル開発専用です。公開、OAuth 接続、公開リンクの生成に進む前に、上の表へ戻ってコア変数を補ってください。

## 2. Vercel へのデプロイ（推奨）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

1. 上のボタンをクリックし、Vercel の案内に従って GitHub リポジトリを作成または選択します。
2. 少なくとも `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`、外部 `DATABASE_URL` を設定します。
3. **Deploy** をクリックします。初回起動後はインストールウィザードで管理者アカウントを作成し、`/admin` にアクセスしてログインします。

## 3. Docker / 自己ホスト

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

`docker-compose.yml` として保存し、`docker compose up -d` を実行します。リバースプロキシ、外向き通信のセキュリティ、定期タスクが必要な場合は[デプロイガイド](./deploy.md)を読み進めてください。

## 4. 公開前に必須の設定

- `AUTH_SECRET`: 認証署名の鍵です。本番環境ではランダムな長い文字列を使ってください。
- `NUXT_PUBLIC_SITE_URL` / `NUXT_PUBLIC_AUTH_BASE_URL`: どちらも最終的な公開ドメインを使い、プロトコルを揃えます。
- `DATABASE_URL`: Vercel / Netlify などの Serverless 経路では外部 MySQL または PostgreSQL が必須です。
- `STORAGE_TYPE`: Serverless 経路で `local` を残さないでください。S3 / R2 などのオブジェクトストレージを使い、公開アドレスを設定します。

Cloudflare は現時点で R2、Scheduled Events など周辺機能の接続のみを推奨しており、サイト本体のデプロイには対応していません。境界は[デプロイガイド](./deploy.md)を参照してください。

## 5. 次のステップ

- **管理画面に入る**: 初回起動時にインストールウィザードで管理者アカウントを作成し、`/admin` にアクセスしてログインします。
- **最初の記事を書く**: [記事の執筆と公開](../../../guide/authoring.md)。
- **AI を有効化する**: `AI_API_KEY` を設定すると、タイトル、要約、翻訳を利用できます。[AI 翻訳](../../../guide/ai-translation.md)を参照してください。
- **Hexo から移行する**: [移行ガイド](../../../guide/hexo-migration.md)。
- **エラーが出た場合**: [トラブルシューティング](../../../guide/troubleshooting.md)。
- **全機能を試す**: `.env.full.example` を基に設定し、設定サービスのマッピングに従います。[環境変数と設定](./variables.md)が全変数の単一の情報源です。

::: tip ヒント
より詳しいプラットフォーム設定、データベース選定、デプロイ時のトラブルシューティングは[デプロイガイド](./deploy.md)、機能の全体像は[機能概要](./features.md)を参照してください。
:::
