<h1 align="center">
  <img src="./public/logo.png" alt="墨梅ブログ" width="128" />
  <br />
  墨梅ブログ
</h1>
<p align="center">
  <img alt="Version" src="https://img.shields.io/github/package-json/v/CaoMeiYouRen/momei.svg" />
  <a href="https://hub.docker.com/r/caomeiyouren/momei" target="_blank">
    <img alt="Docker Pulls" src="https://img.shields.io/docker/pulls/caomeiyouren/momei">
  </a>
  <a href="https://app.codecov.io/gh/CaoMeiYouRen/momei" target="_blank">
    <img alt="Codecov" src="https://img.shields.io/codecov/c/github/CaoMeiYouRen/momei">
  </a>
  <a href="https://github.com/CaoMeiYouRen/momei/actions?query=workflow%3ARelease" target="_blank">
    <img alt="GitHub Workflow Status" src="https://img.shields.io/github/actions/workflow/status/CaoMeiYouRen/momei/release.yml?branch=master">
  </a>
  <img src="https://img.shields.io/badge/node-26.x-blue.svg" />
  <a href="https://docs.momei.app/ja-JP/" target="_blank">
    <img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen.svg" />
  </a>
  <a href="https://github.com/CaoMeiYouRen/momei/graphs/commit-activity" target="_blank">
    <img alt="Maintenance" src="https://img.shields.io/badge/Maintained%3F-yes-green.svg" />
  </a>
  <a href="https://github.com/CaoMeiYouRen/momei/blob/master/LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/github/license/CaoMeiYouRen/momei?color=yellow" />
  </a>
  <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">
    <img alt="License: CC BY-NC-SA 4.0" src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg" />
  </a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> |
  <a href="./README.zh-TW.md">繁體中文</a> |
  <a href="./README.en-US.md">English</a> |
  <a href="./README.ko-KR.md">한국어</a> |
  <a href="./README.ja-JP.md">日本語</a>
</p>

<p align="center">
  <a href="https://momei.app/"><strong>🌐 メインサイト</strong></a> &nbsp;|&nbsp;
  <a href="https://docs.momei.app/ja-JP/"><strong>📚 ドキュメントサイト</strong></a>
</p>

> **墨梅ブログ - AI 駆動・ネイティブ国際化対応の開発者向けブログプラットフォーム。**
>
> **AI Powered, Global Creation.**

墨梅は Nuxt 4 を基盤に、Markdown 執筆、AI 翻訳、多言語ルーティング、購読配信、運用管理画面を 1 つの技術スタックに統合した、自己ホスト可能なブログプラットフォームです。技術系クリエイターや越境コンテンツチームの運用に向いています。

## 🚀 クイックスタート

### ローカル開発（ゼロコンフィグ）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

<http://localhost:3000> にアクセスします。開発環境ではローカル SQLite と一時的な `AUTH_SECRET` が自動で使われるため、事前に `.env` を書く必要はありません。

### Vercel へのワンクリックデプロイ

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

本番デプロイでは少なくとも `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL`、外部の `DATABASE_URL` を設定してください。Serverless 環境では既定の SQLite と `STORAGE_TYPE=local` を使い続けないでください。

### Docker / 自己ホスト

```bash
docker run -d -p 3000:3000 \
  -e HOST=0.0.0.0 -e NITRO_HOST=0.0.0.0 \
  -e AUTH_SECRET=your-random-secret \
  -e NUXT_PUBLIC_SITE_URL=https://blog.example.com \
  -e NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com \
  -v ./database:/app/database -v ./uploads:/app/public/uploads \
  caomeiyouren/momei
```

データベース、オブジェクトストレージ、AI、メール、定期タスクの全変数は[デプロイガイド](https://docs.momei.app/ja-JP/guide/deploy)と[環境変数と設定](https://docs.momei.app/ja-JP/guide/variables)を参照してください。

## ✨ 主な特徴

- **AI 創作アシスタント**: タイトル提案、要約、タグ付け、Slug、画像生成、音声入力、ワンクリック全文翻訳まで、着想から公開までの導線をカバーします。
- **ネイティブ国際化**: 翻訳クラスター管理、多言語ルーティング、`hreflang`、言語間ジャンプに対応し、カテゴリとタグも多言語化できます。
- **コンテンツワークフロー**: Markdown エディタ、2 ペイン分割プレビュー、画像アップロード、記事ピン留め、予約公開、バージョン管理。
- **購読と配信**: 全体 / カテゴリ / タグ単位の RSS、Atom、JSON Feed、ニュースレター、Memos、WechatSync、リモートリポジトリ配信。
- **検索と読書**: ローカル全文検索、`Ctrl+K`、KaTeX、TOC、没入型リーディングモード、ダークモード。
- **運用とコンプライアンス**: 管理画面のコンテンツ分析、コメント承認、キャプチャ、法的文書テンプレート、多言語サイト設定。
- **移行とオープン API**: Hexo / Hugo / Jekyll / WordPress 取り込み CLI、旧リンク管理、外部公開 API、MCP サーバー。
- **明確なデプロイ境界**: Vercel、Docker、自己ホスト Node に対応。Cloudflare は現時点で R2 や Scheduled Events など周辺機能の接続にとどめることを推奨します。

## 🏠 オンライン体験

- **デモサイト**: [demo.momei.app](https://demo.momei.app/)（管理者 `admin@example.com` / `momei123456`）
- **正式サイト**: [momei.app](https://momei.app/)
- **ドキュメントサイト**: [docs.momei.app](https://docs.momei.app/ja-JP/)
- **フィードバック**: [Issues](https://github.com/CaoMeiYouRen/momei/issues) · QQ グループ `807530287` · [Discord](https://discord.gg/6bfPevfyr6)

![墨梅ブログのホーム](https://oss.cmyr.dev/images/20251221221052130.png)

![墨梅ブログの記事ページ](https://oss.cmyr.dev/images/20251221221240366.png)

## 📚 ドキュメント

| やりたいこと | 入口 |
| :--- | :--- |
| まず動きを見たい | [機能概要](https://docs.momei.app/ja-JP/guide/features) · [比較ガイド](https://docs.momei.app/guide/comparison) · [オンラインデモ](https://demo.momei.app/) |
| デプロイしたい | [クイックスタート](https://docs.momei.app/ja-JP/guide/quick-start) · [デプロイガイド](https://docs.momei.app/ja-JP/guide/deploy) · [環境変数と設定](https://docs.momei.app/ja-JP/guide/variables) |
| 記事を書いて公開したい | [記事の執筆と公開](https://docs.momei.app/guide/authoring)（中国語） · [AI 翻訳](https://docs.momei.app/guide/ai-translation)（中国語） · [拡張パック](https://docs.momei.app/ja-JP/guide/enhanced-pack) |
| Hexo から移行したい | [移行ガイド](https://docs.momei.app/guide/hexo-migration)（中国語） · [CLI README](./packages/cli/README.md) |
| トラブルを解決したい | [トラブルシューティング](https://docs.momei.app/guide/troubleshooting)（中国語） |
| プロジェクトに参加したい | [開発ガイド](https://docs.momei.app/guide/development) · [プロジェクト概要](https://docs.momei.app/project/) · [AGENTS.md](./AGENTS.md) |

## 🤝 開発とコントリビューション

技術スタックは Nuxt 4 / Vue 3 / TypeScript / Nitro、スタイルは SCSS + BEM、コンポーネントライブラリは caomei-ui です。ディレクトリ構成、ビルドコマンド、コード生成規約は[開発規範](https://docs.momei.app/standards/development)を参照してください。

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
```

Node.js 26.13.1+（`.nvmrc` に準拠）、PNPM。コミット前に [CONTRIBUTING.md](./CONTRIBUTING.md) を読んでください。AI エージェントと人間の開発者は [AGENTS.md](./AGENTS.md) の PDTFC+ フローを共有します。AI 協調開発の入口は[AI 協調開発](https://docs.momei.app/guide/ai-development)です。

## 🔄 Hexo からの移行

`packages/cli` は移行 CLI を提供し、再帰スキャン、Front-matter 解析、カテゴリ / タグのマッピング、画像アップロード、レジューム、dry run に対応します。

```bash
cd packages/cli && pnpm install && pnpm build
pnpm start import ./hexo-blog/source/_posts --dry-run --verbose
```

詳細な引数と旧リンク管理は[移行ガイド](https://docs.momei.app/guide/hexo-migration)と [packages/cli/README.md](./packages/cli/README.md) を参照してください。

## 👤 作者

**CaoMeiYouRen** · [Blog](https://blog.cmyr.ltd/) · [GitHub](https://github.com/CaoMeiYouRen)

## 💰 サポート

このプロジェクトが役に立ったら、⭐️ を付けていただくか、[愛発電](https://afdian.com/a/CaoMeiYouRen)での継続的な維持を支援していただけると嬉しいです。

<a href="https://afdian.com/@CaoMeiYouRen">
  <img src="https://oss.cmyr.dev/images/202306192324870.png" width="312px" height="78px" alt="愛発電でサポート">
</a>

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=CaoMeiYouRen/momei&type=Date)](https://star-history.com/#CaoMeiYouRen/momei&Date)

## 📝 License

Copyright © 2025 [CaoMeiYouRen](https://github.com/CaoMeiYouRen).

- コード部分: [MIT](./LICENSE)
- ドキュメント部分: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ja)

**Logo は上記ライセンスの対象外です。画像の著作権はプロジェクト所有者が留保します。商用利用では Logo を差し替えてください。非商用利用は、プロジェクト所有者の権益を害さない範囲で許可されます。**

---

_This README was generated with ❤️ by [cmyr-template-cli](https://github.com/CaoMeiYouRen/cmyr-template-cli)_
