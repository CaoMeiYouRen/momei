---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
    name: "墨梅博客"
    text: "AI 赋能，全球创作"
    tagline: "AI 驱动、原生国际化的开发者博客平台"
    actions:
        - theme: brand
          text: 快速开始
          link: /guide/quick-start
        - theme: alt
          text: GitHub
          link: https://github.com/CaoMeiYouRen/momei

features:
    - title: 快速开始
      details: 本地开发、Vercel 或 Docker，先跑通一条最小路径。
      link: /guide/quick-start
    - title: 部署指南
      details: 核心变量、数据库、对象存储与平台运行边界。
      link: /guide/deploy
    - title: 功能特性
      details: AI 创作、国际化、订阅分发与阅读体验。
      link: /guide/features
    - title: 写文章与发布
      details: 编辑器、定时发布、翻译簇与多平台分发。
      link: /guide/authoring
    - title: AI 翻译
      details: 一键全文翻译、术语与配额治理、失败排查。
      link: /guide/ai-translation
    - title: 从 Hexo 迁移
      details: CLI 导入文章、旧链接治理与图片上传。
      link: /guide/hexo-migration
---

## 三条路径

| 我想…… | 从这里开始 |
| :--- | :--- |
| 先看效果 | [功能特性](guide/features.md) · [方案对比](guide/comparison.md) · [在线 Demo](https://demo.momei.app/) |
| 部署上线 | [快速开始](guide/quick-start.md) · [部署指南](guide/deploy.md) · [环境与系统设置](guide/variables.md) |
| 参与项目 | [开发指南](guide/development.md) · [AI 协同开发](guide/ai-development.md) · [项目总览](project/index.md) |

## 更多入口

- [增强包](guide/enhanced-pack.md)：批量翻译编排、多平台分发追踪与内容资产统一管理。
- [排障指引](guide/troubleshooting.md)：部署失败、数据库、`AUTH_SECRET`、上传与定时任务。
- [法律协议模板](guide/legal-templates.md)：用户协议与隐私政策的默认模板。

内部规划、规范、设计与审计记录统一收在[项目总览](project/index.md)；首页只保留用户入口。
