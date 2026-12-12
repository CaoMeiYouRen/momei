<h1 align="center">
  <img src="./public/logo.png" alt="墨梅部落格" width="128" />
  <br />
  墨梅部落格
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
  <a href="https://docs.momei.app/zh-TW/" target="_blank">
    <img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen.svg" />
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
  <a href="https://momei.app/"><strong>🌐 主站</strong></a> &nbsp;|&nbsp;
  <a href="https://docs.momei.app/zh-TW/"><strong>📚 文檔站</strong></a>
</p>

> **墨梅部落格 - AI 驅動、原生國際化的開發者部落格平台。**
>
> **AI 賦能，全球創作。**

墨梅基於 Nuxt 4 建構，把 Markdown 創作、AI 翻譯、多語言路由、訂閱分發與營運後台放在同一套技術棧內，適合技術創作者與跨境內容團隊自託管。

## 🚀 快速開始

### 本機開發（零設定）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

造訪 <http://localhost:3000>。開發環境會自動使用本機 SQLite 並產生暫存 `AUTH_SECRET`，無需先寫 `.env`。

### 一鍵部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

正式部署至少補齊 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` 與外部 `DATABASE_URL`。Serverless 環境不要繼續使用預設 SQLite 與 `STORAGE_TYPE=local`。

### Docker / 自託管

```bash
docker run -d -p 3000:3000 \
  -e HOST=0.0.0.0 -e NITRO_HOST=0.0.0.0 \
  -e AUTH_SECRET=your-random-secret \
  -e NUXT_PUBLIC_SITE_URL=https://blog.example.com \
  -e NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com \
  -v ./database:/app/database -v ./uploads:/app/public/uploads \
  caomeiyouren/momei
```

資料庫、物件儲存、AI、郵件與定時任務的完整變數見[部署指南](https://docs.momei.app/zh-TW/guide/deploy)與[環境與系統設定](https://docs.momei.app/zh-TW/guide/variables)。

## ✨ 核心特性

- **AI 創作助手**: 標題建議、摘要、標籤、Slug、配圖、語音輸入與一鍵全文翻譯，覆蓋從靈感到發佈的鏈路。
- **原生國際化**: 翻譯叢集管理、多語言路由、`hreflang`、語言關聯跳轉，分類與標籤同樣支援多語言。
- **內容工作流**: Markdown 編輯器、雙欄預覽、圖片上傳、文章置頂、定時發佈與版本管理。
- **訂閱與分發**: 全域 / 分類 / 標籤 RSS、Atom、JSON Feed，Newsletter、Memos、WechatSync 與遠端倉庫分發。
- **搜尋與閱讀**: 本機全文檢索、`Ctrl+K`、KaTeX、TOC、沉浸式閱讀模式與暗色模式。
- **營運與合規**: 管理端內容洞察、評論審核、驗證碼、法律協議範本與多語言站點設定。
- **遷移與開放介面**: Hexo / Hugo / Jekyll / WordPress 匯入 CLI、舊連結治理、外部發佈 API 與 MCP 伺服器。
- **部署邊界清晰**: 支援 Vercel、Docker 與自託管 Node；Cloudflare 目前只建議接入 R2、Scheduled Events 等外圍能力。

## 🏠 線上體驗

- **示範站點**: [demo.momei.app](https://demo.momei.app/)（管理員 `admin@example.com` / `momei123456`）
- **正式站點**: [momei.app](https://momei.app/)
- **文檔站點**: [docs.momei.app](https://docs.momei.app/zh-TW/)
- **問題回饋**: [Issues](https://github.com/CaoMeiYouRen/momei/issues) · QQ 群 `807530287` · [Discord](https://discord.gg/6bfPevfyr6)

![墨梅部落格首頁](https://oss.cmyr.dev/images/20251221221052130.png)

![墨梅部落格文章頁](https://oss.cmyr.dev/images/20251221221240366.png)

## 📚 文檔

| 我想…… | 入口 |
| :--- | :--- |
| 先看效果 | [功能特性](https://docs.momei.app/zh-TW/guide/features) · [方案比較](https://docs.momei.app/zh-TW/guide/comparison) · [線上 Demo](https://demo.momei.app/) |
| 部署上線 | [快速開始](https://docs.momei.app/zh-TW/guide/quick-start) · [部署指南](https://docs.momei.app/zh-TW/guide/deploy) · [環境與系統設定](https://docs.momei.app/zh-TW/guide/variables) |
| 寫文章與發佈 | [寫文章與發佈](https://docs.momei.app/guide/authoring)（中文） · [AI 翻譯](https://docs.momei.app/guide/ai-translation)（中文） · [增強包](https://docs.momei.app/zh-TW/guide/enhanced-pack) |
| 從 Hexo 遷移 | [遷移指南](https://docs.momei.app/guide/hexo-migration)（中文） · [CLI README](./packages/cli/README.md) |
| 排查問題 | [排障指引](https://docs.momei.app/guide/troubleshooting)（中文） |
| 參與專案 | [開發指南](https://docs.momei.app/zh-TW/guide/development) · [專案總覽](https://docs.momei.app/project/) · [AGENTS.md](./AGENTS.md) |

## 🤝 開發與貢獻

技術棧為 Nuxt 4 / Vue 3 / TypeScript / Nitro，樣式使用 SCSS + BEM，元件庫為 caomei-ui；目錄結構、建置命令與程式碼生成準則見[開發規範](https://docs.momei.app/zh-TW/standards/development)。

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
```

Node.js 26.13.1+（以 `.nvmrc` 為準）、PNPM。提交前請閱讀 [CONTRIBUTING.md](./CONTRIBUTING.md)；AI 代理與人類開發者共用 [AGENTS.md](./AGENTS.md) 的 PDTFC+ 流程，AI 協作入口見[AI 協同開發](https://docs.momei.app/zh-TW/guide/ai-development)。

## 🔄 從 Hexo 遷移

`packages/cli` 提供遷移 CLI，支援遞迴掃描、Front-matter 解析、分類 / 標籤映射、圖片上傳、斷點續傳與 dry run：

```bash
cd packages/cli && pnpm install && pnpm build
pnpm start import ./hexo-blog/source/_posts --dry-run --verbose
```

詳細參數與舊連結治理見[遷移指南](https://docs.momei.app/guide/hexo-migration)與 [packages/cli/README.md](./packages/cli/README.md)。

## 👤 作者

**CaoMeiYouRen** · [Blog](https://blog.cmyr.ltd/) · [GitHub](https://github.com/CaoMeiYouRen)

## 💰 支持

如果這個專案對你有幫助，歡迎給一顆 ⭐️，或透過[愛發電](https://afdian.com/a/CaoMeiYouRen)支持持續維護。

<a href="https://afdian.com/@CaoMeiYouRen">
  <img src="https://oss.cmyr.dev/images/202306192324870.png" width="312px" height="78px" alt="在愛發電支持我">
</a>

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=CaoMeiYouRen/momei&type=Date)](https://star-history.com/#CaoMeiYouRen/momei&Date)

## 📝 License

Copyright © 2025 [CaoMeiYouRen](https://github.com/CaoMeiYouRen).

- 程式碼部分：[MIT](./LICENSE)
- 文檔部分：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant)

**Logo 不在上述協議範圍內，圖片版權由專案所有者保留。商業化使用需更換 Logo；非商業化使用允許在不影響專案所有者權益的前提下使用。**

---

_This README was generated with ❤️ by [cmyr-template-cli](https://github.com/CaoMeiYouRen/cmyr-template-cli)_
