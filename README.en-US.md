<h1 align="center">
  <img src="./public/logo.png" alt="Momei Blog" width="128" />
  <br />
  Momei Blog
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
  <a href="https://docs.momei.app/en-US/" target="_blank">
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
  <a href="https://momei.app/"><strong>🌐 Main Site</strong></a> &nbsp;|&nbsp;
  <a href="https://docs.momei.app/en-US/"><strong>📚 Docs</strong></a>
</p>

> **Momei Blog - An AI-driven, native i18n blog platform for developers.**
>
> **AI Powered, Global Creation.**

Momei is built on Nuxt 4 and keeps Markdown authoring, AI translation, multilingual routing, subscription distribution, and an operations backend on one stack. It is designed for technical creators and cross-border content teams that self-host their blog.

## 🚀 Quick Start

### Local Development (Zero-Config)

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

Visit <http://localhost:3000>. Development mode automatically uses local SQLite and generates a temporary `AUTH_SECRET`, so no `.env` file is required to get started.

### One-Click Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

For a production deployment, provide at least `AUTH_SECRET`, `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_AUTH_BASE_URL`, and an external `DATABASE_URL`. Do not keep the default SQLite or `STORAGE_TYPE=local` on serverless platforms.

### Docker / Self-Hosting

```bash
docker run -d -p 3000:3000 \
  -e HOST=0.0.0.0 -e NITRO_HOST=0.0.0.0 \
  -e AUTH_SECRET=your-random-secret \
  -e NUXT_PUBLIC_SITE_URL=https://blog.example.com \
  -e NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com \
  -v ./database:/app/database -v ./uploads:/app/public/uploads \
  caomeiyouren/momei
```

For the full set of database, object storage, AI, email, and scheduled-task variables, see the [Deployment Guide](https://docs.momei.app/en-US/guide/deploy) and [Variables & Settings](https://docs.momei.app/en-US/guide/variables).

## ✨ Core Features

- **AI Writing Assistant**: title suggestions, summaries, tagging, slugs, illustrations, voice input, and one-click full-text translation across the path from idea to publish.
- **Native i18n**: translation cluster management, multilingual routes, `hreflang`, locale-linked navigation, and multilingual categories and tags.
- **Content Workflow**: Markdown editor, side-by-side preview, image upload, post pinning, scheduled publishing, and version management.
- **Subscription & Distribution**: global / category / tag RSS, Atom, and JSON Feed, plus Newsletter, Memos, WechatSync, and remote repository distribution.
- **Search & Reading**: local full-text search, `Ctrl+K`, KaTeX, TOC, immersive reading mode, and dark mode.
- **Operations & Compliance**: admin content insights, comment moderation, CAPTCHA, legal policy templates, and multilingual site configuration.
- **Migration & Open Interfaces**: Hexo / Hugo / Jekyll / WordPress import CLI, legacy link governance, external publishing API, and an MCP server.
- **Clear Deployment Boundaries**: Vercel, Docker, and self-hosted Node are supported; Cloudflare is currently recommended only for peripheral capabilities such as R2 and Scheduled Events.

## 🏠 Online Experience

- **Demo Site**: [demo.momei.app](https://demo.momei.app/) (admin `admin@example.com` / `momei123456`)
- **Official Site**: [momei.app](https://momei.app/)
- **Docs Site**: [docs.momei.app](https://docs.momei.app/en-US/)
- **Feedback**: [Issues](https://github.com/CaoMeiYouRen/momei/issues) · QQ Group `807530287` · [Discord](https://discord.gg/6bfPevfyr6)

![Momei Blog home page](https://oss.cmyr.dev/images/20251221221052130.png)

![Momei Blog post page](https://oss.cmyr.dev/images/20251221221240366.png)

## 📚 Documentation

| I want to | Start here |
| :--- | :--- |
| See it in action | [Features](https://docs.momei.app/en-US/guide/features) · [Comparison](https://docs.momei.app/en-US/guide/comparison) · [Online Demo](https://demo.momei.app/) |
| Deploy it | [Quick Start](https://docs.momei.app/en-US/guide/quick-start) · [Deployment Guide](https://docs.momei.app/en-US/guide/deploy) · [Variables & Settings](https://docs.momei.app/en-US/guide/variables) |
| Write and publish | [Authoring & Publishing](https://docs.momei.app/guide/authoring) (Chinese) · [AI Translation](https://docs.momei.app/guide/ai-translation) (Chinese) · [Enhanced Pack](https://docs.momei.app/en-US/guide/enhanced-pack) |
| Migrate from Hexo | [Migration Guide](https://docs.momei.app/guide/hexo-migration) (Chinese) · [CLI README](./packages/cli/README.md) |
| Troubleshoot | [Troubleshooting](https://docs.momei.app/guide/troubleshooting) (Chinese) |
| Contribute | [Development Guide](https://docs.momei.app/en-US/guide/development) · [Project Overview](https://docs.momei.app/project/) · [AGENTS.md](./AGENTS.md) |

## 🤝 Development & Contributing

Tech stack: Nuxt 4 / Vue 3 / TypeScript / Nitro; styles use SCSS + BEM and the component library is caomei-ui. For the directory structure, build commands, and this repository's code-generation rules, see the [Development Standards](https://docs.momei.app/en-US/standards/development).

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
```

Node.js 26.13.1+ (pinned by `.nvmrc`) and PNPM. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before committing; AI agents and human developers share the PDTFC+ workflow in [AGENTS.md](./AGENTS.md), and the AI collaboration entry is [AI-Assisted Development](https://docs.momei.app/en-US/guide/ai-development).

## 🔄 Migrating from Hexo

`packages/cli` provides a migration CLI with recursive scanning, front-matter parsing, category / tag mapping, image upload, resumable runs, and dry run:

```bash
cd packages/cli && pnpm install && pnpm build
pnpm start import ./hexo-blog/source/_posts --dry-run --verbose
```

For detailed parameters and legacy link governance, see the [Migration Guide](https://docs.momei.app/guide/hexo-migration) and [packages/cli/README.md](./packages/cli/README.md).

## 👤 Author

**CaoMeiYouRen** · [Blog](https://blog.cmyr.ltd/) · [GitHub](https://github.com/CaoMeiYouRen)

## 💰 Support

If this project helps you, a ⭐️ is welcome, or you can support ongoing maintenance via [Afdian](https://afdian.com/a/CaoMeiYouRen).

<a href="https://afdian.com/@CaoMeiYouRen">
  <img src="https://oss.cmyr.dev/images/202306192324870.png" width="312px" height="78px" alt="Support me on Afdian">
</a>

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=CaoMeiYouRen/momei&type=Date)](https://star-history.com/#CaoMeiYouRen/momei&Date)

## 📝 License

Copyright © 2025 [CaoMeiYouRen](https://github.com/CaoMeiYouRen).

- Code: [MIT](./LICENSE)
- Documentation: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

**The project logo is not covered by the licenses above. Image copyright is retained by the project owner. Commercial use requires replacing the logo; non-commercial use is allowed as long as it does not affect the project owner's rights.**

---

_This README was generated with ❤️ by [cmyr-template-cli](https://github.com/CaoMeiYouRen/cmyr-template-cli)_
