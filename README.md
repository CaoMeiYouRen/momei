<h1 align="center">
  <img src="./public/logo.png" alt="墨梅博客" width="128" />
  <br />
  墨梅博客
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
  <a href="https://docs.momei.app/" target="_blank">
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
  <a href="https://docs.momei.app/"><strong>📚 文档站</strong></a>
</p>

> **墨梅博客 - AI 驱动、原生国际化的开发者博客平台。**
>
> **AI 赋能，全球创作。**

墨梅基于 Nuxt 4 构建，把 Markdown 创作、AI 翻译、多语言路由、订阅分发与运营后台放在同一套技术栈内，适合技术创作者与跨境内容团队自部署。

## 🚀 快速开始

### 本地开发（零配置）

```bash
git clone https://github.com/CaoMeiYouRen/momei.git
cd momei
pnpm install
pnpm dev
```

访问 <http://localhost:3000>。开发环境会自动使用本地 SQLite 并生成临时 `AUTH_SECRET`，无需先写 `.env`。

### 一键部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FCaoMeiYouRen%2Fmomei)

正式部署至少补齐 `AUTH_SECRET`、`NUXT_PUBLIC_SITE_URL`、`NUXT_PUBLIC_AUTH_BASE_URL` 与外部 `DATABASE_URL`。Serverless 环境不要继续使用默认 SQLite 与 `STORAGE_TYPE=local`。

### Docker / 自托管

```bash
docker run -d -p 3000:3000 \
  -e HOST=0.0.0.0 -e NITRO_HOST=0.0.0.0 \
  -e AUTH_SECRET=your-random-secret \
  -e NUXT_PUBLIC_SITE_URL=https://blog.example.com \
  -e NUXT_PUBLIC_AUTH_BASE_URL=https://blog.example.com \
  -v ./database:/app/database -v ./uploads:/app/public/uploads \
  caomeiyouren/momei
```

数据库、对象存储、AI、邮件与定时任务的完整变量见[部署指南](https://docs.momei.app/guide/deploy)与[环境与系统设置](https://docs.momei.app/guide/variables)。

## ✨ 核心特性

- **AI 创作助手**: 标题建议、摘要、打标、Slug、配图、语音输入与一键全文翻译，覆盖从灵感到发布的链路。
- **原生国际化**: 翻译簇管理、多语言路由、`hreflang`、语言关联跳转，分类与标签同样支持多语言。
- **内容工作流**: Markdown 编辑器、双栏预览、图片上传、文章置顶、定时发布与版本管理。
- **订阅与分发**: 全局 / 分类 / 标签 RSS、Atom、JSON Feed，Newsletter、Memos、WechatSync 与远程仓库分发。
- **搜索与阅读**: 本地全文检索、`Ctrl+K`、KaTeX、TOC、沉浸式阅读模式与暗色模式。
- **运营与合规**: 管理端内容洞察、评论审核、验证码、法律协议模板与多语言站点配置。
- **迁移与开放接口**: Hexo / Hugo / Jekyll / WordPress 导入 CLI、旧链接治理、外部发布 API 与 MCP 服务器。
- **部署边界清晰**: 支持 Vercel、Docker 与自托管 Node；Cloudflare 当前只建议接入 R2、Scheduled Events 等外围能力。

## 🏠 在线体验

- **演示站点**: [demo.momei.app](https://demo.momei.app/)（管理员 `admin@example.com` / `momei123456`）
- **正式站点**: [momei.app](https://momei.app/)
- **文档站点**: [docs.momei.app](https://docs.momei.app/)
- **问题反馈**: [Issues](https://github.com/CaoMeiYouRen/momei/issues) · QQ 群 `807530287` · [Discord](https://discord.gg/6bfPevfyr6)

![墨梅博客首页](https://oss.cmyr.dev/images/20251221221052130.png)

![墨梅博客文章页](https://oss.cmyr.dev/images/20251221221240366.png)

## 📚 文档

| 我想…… | 入口 |
| :--- | :--- |
| 先看效果 | [功能特性](https://docs.momei.app/guide/features) · [方案对比](https://docs.momei.app/guide/comparison) · [在线 Demo](https://demo.momei.app/) |
| 部署上线 | [快速开始](https://docs.momei.app/guide/quick-start) · [部署指南](https://docs.momei.app/guide/deploy) · [环境与系统设置](https://docs.momei.app/guide/variables) |
| 写文章与发布 | [写文章与发布](https://docs.momei.app/guide/authoring) · [AI 翻译](https://docs.momei.app/guide/ai-translation) · [增强包](https://docs.momei.app/guide/enhanced-pack) |
| 从 Hexo 迁移 | [迁移指南](https://docs.momei.app/guide/hexo-migration) · [CLI README](./packages/cli/README.md) |
| 排查问题 | [排障指引](https://docs.momei.app/guide/troubleshooting) |
| 参与项目 | [开发指南](https://docs.momei.app/guide/development) · [项目总览](https://docs.momei.app/project/) · [AGENTS.md](./AGENTS.md) |

## 🤝 开发与贡献

技术栈为 Nuxt 4 / Vue 3 / TypeScript / Nitro，样式使用 SCSS + BEM，组件库为 caomei-ui；目录结构、构建命令与代码生成准则见[开发规范](https://docs.momei.app/standards/development)。

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
```

Node.js 26.13.1+（以 `.nvmrc` 为准）、PNPM。提交前请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)；AI 代理与人类开发者共用 [AGENTS.md](./AGENTS.md) 的 PDTFC+ 流程，AI 协作入口见[AI 协同开发](https://docs.momei.app/guide/ai-development)。

## 🔄 从 Hexo 迁移

`packages/cli` 提供迁移 CLI，支持递归扫描、Front-matter 解析、分类 / 标签映射、图片上传、断点续传与 dry run：

```bash
cd packages/cli && pnpm install && pnpm build
pnpm start import ./hexo-blog/source/_posts --dry-run --verbose
```

详细参数与旧链接治理见[迁移指南](https://docs.momei.app/guide/hexo-migration)与 [packages/cli/README.md](./packages/cli/README.md)。

## 👤 作者

**CaoMeiYouRen** · [Blog](https://blog.cmyr.ltd/) · [GitHub](https://github.com/CaoMeiYouRen)

## 💰 支持

如果这个项目对你有帮助，欢迎给一颗 ⭐️，或通过[爱发电](https://afdian.com/a/CaoMeiYouRen)支持持续维护。

<a href="https://afdian.com/@CaoMeiYouRen">
  <img src="https://oss.cmyr.dev/images/202306192324870.png" width="312px" height="78px" alt="在爱发电支持我">
</a>

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=CaoMeiYouRen/momei&type=Date)](https://star-history.com/#CaoMeiYouRen/momei&Date)

## 📝 License

Copyright © 2025 [CaoMeiYouRen](https://github.com/CaoMeiYouRen).

- 代码部分：[MIT](./LICENSE)
- 文档部分：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)

**Logo 不在上述协议范围内，图片版权由项目所有者保留。商业化使用需更换 Logo；非商业化使用允许在不影响项目所有者权益的前提下使用。**

---

_This README was generated with ❤️ by [cmyr-template-cli](https://github.com/CaoMeiYouRen/cmyr-template-cli)_
