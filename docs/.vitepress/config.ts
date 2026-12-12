import { defineConfig } from 'vitepress'

const translatedDocSourcePattern = /^i18n\/(en-US|zh-TW|ko-KR|ja-JP)\//

const buildEditLink = ({ filePath }: { filePath: string }) =>
    `https://github.com/CaoMeiYouRen/momei/edit/master/docs/${filePath}`

// https://vitepress.dev/reference/site-config
export default defineConfig({
    // Shared settings
    lastUpdated: true,
    cleanUrls: true,
    ignoreDeadLinks: true,
    rewrites(id) {
        // 将 i18n 目录下的文件链接重写为根路径，以适配 docs 文档结构变化
        return id.replace(translatedDocSourcePattern, '$1/')
    },
    sitemap: {
        hostname: 'https://docs.momei.app',
    },
    markdown: {
        image: {
            lazyLoading: true,
        },
    },

    locales: {
        root: {
            label: '简体中文',
            lang: 'zh-CN',
            title: '墨梅博客',
            description: 'AI 驱动、原生国际化的开发者博客平台',
            themeConfig: {
                nav: [
                    { text: '首页', link: '/' },
                    { text: '快速开始', link: '/guide/quick-start' },
                    { text: '部署指南', link: '/guide/deploy' },
                    { text: '功能特性', link: '/guide/features' },
                    { text: '项目', link: '/project/' },
                ],
                socialLinks: [
                    { icon: 'github', link: 'https://github.com/CaoMeiYouRen/momei' },
                ],
                sidebar: [
                    {
                        text: '使用',
                        items: [
                            { text: '快速开始', link: '/guide/quick-start' },
                            { text: '部署指南', link: '/guide/deploy' },
                            { text: '功能特性', link: '/guide/features' },
                            { text: '增强包', link: '/guide/enhanced-pack' },
                            { text: '写文章与发布', link: '/guide/authoring' },
                            { text: 'AI 翻译', link: '/guide/ai-translation' },
                            { text: '从 Hexo 迁移', link: '/guide/hexo-migration' },
                            { text: '排障指引', link: '/guide/troubleshooting' },
                        ],
                    },
                    {
                        text: '开发',
                        items: [
                            { text: '开发指南', link: '/guide/development' },
                            { text: 'AI 协同开发', link: '/guide/ai-development' },
                            { text: '翻译治理与贡献流程', link: '/guide/translation-governance' },
                        ],
                    },
                    {
                        text: '参考',
                        items: [
                            { text: '环境与系统设置', link: '/guide/variables' },
                            { text: '方案对比', link: '/guide/comparison' },
                            { text: '法律协议模板', link: '/guide/legal-templates' },
                        ],
                    },
                    {
                        text: '项目',
                        collapsed: true,
                        items: [
                            { text: '项目总览', link: '/project/' },
                            { text: '路线图', link: '/plan/roadmap' },
                            { text: '待办事项', link: '/plan/todo' },
                            { text: '待办归档', link: '/plan/todo-archive' },
                            { text: '回归记录', link: '/reports/regression/' },
                            { text: '审计记录', link: '/reports/audit/' },
                            { text: '开发规范', link: '/standards/development' },
                            { text: 'AI 协作规范', link: '/standards/ai-collaboration' },
                            { text: '规划规范', link: '/standards/planning' },
                            { text: 'API 规范', link: '/standards/api' },
                            { text: '测试规范', link: '/standards/testing' },
                            { text: '安全规范', link: '/standards/security' },
                            { text: '文档规范', link: '/standards/documentation' },
                            { text: 'UI 设计', link: '/design/ui' },
                            { text: 'API 设计', link: '/design/api' },
                            { text: '数据库设计', link: '/design/database' },
                            { text: '功能模块', link: '/design/modules/index' },
                            { text: '专项设计与治理', link: '/design/governance/index' },
                        ],
                    },
                ],
                lastUpdatedText: '最后更新时间',
                docFooter: {
                    prev: '上一页',
                    next: '下一页',
                },
                outline: {
                    label: '页面导航',
                },
                editLink: {
                    pattern: buildEditLink,
                    text: '在 GitHub 上编辑此页',
                },
            },
        },
        'zh-TW': {
            label: '繁體中文',
            lang: 'zh-TW',
            link: '/zh-TW/',
            title: '墨梅部落格',
            description: 'AI 驅動、原生國際化的開發者部落格平台',
            themeConfig: {
                nav: [
                    { text: '首頁', link: '/zh-TW/' },
                    { text: '快速開始', link: '/zh-TW/guide/quick-start' },
                    { text: '翻譯治理', link: '/zh-TW/guide/translation-governance' },
                    { text: '部署指南', link: '/zh-TW/guide/deploy' },
                    { text: '路線圖', link: '/zh-TW/plan/roadmap' },
                ],
                sidebar: [
                    {
                        text: '指南',
                        items: [
                            { text: '快速開始', link: '/zh-TW/guide/quick-start' },
                            { text: '翻譯治理與貢獻流程', link: '/zh-TW/guide/translation-governance' },
                            { text: '部署指南', link: '/zh-TW/guide/deploy' },
                            { text: '變數與設定映射', link: '/zh-TW/guide/variables' },
                            { text: '功能特色', link: '/zh-TW/guide/features' },
                            { text: '增強包', link: '/zh-TW/guide/enhanced-pack' },
                        ],
                    },
                    {
                        text: '規劃',
                        items: [
                            { text: '路線圖', link: '/zh-TW/plan/roadmap' },
                            { text: '中文待辦事項', link: '/plan/todo' },
                        ],
                    },
                ],
                lastUpdatedText: '最後更新',
                docFooter: {
                    prev: '上一頁',
                    next: '下一頁',
                },
                outline: {
                    label: '頁面導覽',
                },
                editLink: {
                    pattern: buildEditLink,
                    text: '在 GitHub 上編輯此頁',
                },
            },
        },
        'en-US': {
            label: 'English',
            lang: 'en-US',
            link: '/en-US/',
            title: 'Momei Blog',
            description: 'AI-driven, native i18n developer blog platform',
            themeConfig: {
                nav: [
                    { text: 'Home', link: '/en-US/' },
                    { text: 'Quick Start', link: '/en-US/guide/quick-start' },
                    { text: 'Translation Governance', link: '/en-US/guide/translation-governance' },
                    { text: 'Deploy', link: '/en-US/guide/deploy' },
                    { text: 'Roadmap', link: '/en-US/plan/roadmap' },
                ],
                sidebar: [
                    {
                        text: 'Guide',
                        items: [
                            { text: 'Quick Start', link: '/en-US/guide/quick-start' },
                            { text: 'Translation Governance', link: '/en-US/guide/translation-governance' },
                            { text: 'Deployment', link: '/en-US/guide/deploy' },
                            { text: 'Variables & Settings', link: '/en-US/guide/variables' },
                            { text: 'Dev Guide', link: '/en-US/guide/development' },
                            { text: 'Features', link: '/en-US/guide/features' },
                            { text: 'Enhanced Pack', link: '/en-US/guide/enhanced-pack' },
                        ],
                    },
                    {
                        text: 'Planning',
                        items: [
                            { text: 'Roadmap', link: '/en-US/plan/roadmap' },

                        ],
                    },
                    {
                        text: 'Standards',
                        items: [
                            { text: 'Planning', link: '/en-US/standards/planning' },
                            { text: 'Development', link: '/en-US/standards/development' },
                            { text: 'AI Collaboration', link: '/en-US/standards/ai-collaboration' },
                            { text: 'Documentation', link: '/en-US/standards/documentation' },
                            { text: 'Security', link: '/en-US/standards/security' },
                            { text: 'Testing', link: '/en-US/standards/testing' },
                        ],
                    },
                ],
                lastUpdatedText: 'Last Updated',
                docFooter: {
                    prev: 'Previous',
                    next: 'Next',
                },
                outline: {
                    label: 'On this page',
                },
                editLink: {
                    pattern: buildEditLink,
                    text: 'Edit this page on GitHub',
                },
            },
        },
        'ko-KR': {
            label: '한국어',
            lang: 'ko-KR',
            link: '/ko-KR/',
            title: '모메이 블로그',
            description: 'AI 기반 네이티브 i18n 개발자 블로그 플랫폼',
            themeConfig: {
                nav: [
                    { text: '홈', link: '/ko-KR/' },
                    { text: '빠른 시작', link: '/ko-KR/guide/quick-start' },
                    { text: '번역 거버넌스', link: '/ko-KR/guide/translation-governance' },
                    { text: '배포 가이드', link: '/ko-KR/guide/deploy' },
                    { text: '로드맵', link: '/ko-KR/plan/roadmap' },
                ],
                sidebar: [
                    {
                        text: '가이드',
                        items: [
                            { text: '빠른 시작', link: '/ko-KR/guide/quick-start' },
                            { text: '번역 거버넌스와 기여 절차', link: '/ko-KR/guide/translation-governance' },
                            { text: '배포 가이드', link: '/ko-KR/guide/deploy' },
                            { text: '변수 및 설정 매핑', link: '/ko-KR/guide/variables' },
                            { text: '기능 개요', link: '/ko-KR/guide/features' },
                            { text: '확장 팩', link: '/ko-KR/guide/enhanced-pack' },
                        ],
                    },
                    {
                        text: '계획',
                        items: [
                            { text: '로드맵', link: '/ko-KR/plan/roadmap' },
                            { text: '중문 할 일 목록', link: '/plan/todo' },
                        ],
                    },
                ],
                lastUpdatedText: '마지막 업데이트',
                docFooter: {
                    prev: '이전',
                    next: '다음',
                },
                outline: {
                    label: '이 페이지에서',
                },
                editLink: {
                    pattern: buildEditLink,
                    text: 'GitHub에서 이 페이지 편집',
                },
            },
        },
        'ja-JP': {
            label: '日本語',
            lang: 'ja-JP',
            link: '/ja-JP/',
            title: 'Momei Blog',
            description: 'AI 駆動・ネイティブ国際化対応の開発者向けブログプラットフォーム',
            themeConfig: {
                nav: [
                    { text: 'ホーム', link: '/ja-JP/' },
                    { text: 'クイックスタート', link: '/ja-JP/guide/quick-start' },
                    { text: 'デプロイガイド', link: '/ja-JP/guide/deploy' },
                    { text: '翻訳ガバナンス', link: '/ja-JP/guide/translation-governance' },
                    { text: 'ロードマップ要約', link: '/ja-JP/plan/roadmap' },
                ],
                sidebar: [
                    {
                        text: 'ガイド',
                        items: [
                            { text: 'クイックスタート', link: '/ja-JP/guide/quick-start' },
                            { text: 'デプロイガイド', link: '/ja-JP/guide/deploy' },
                            { text: '翻訳ガバナンスと貢献方針', link: '/ja-JP/guide/translation-governance' },
                            { text: '拡張パック', link: '/ja-JP/guide/enhanced-pack' },
                        ],
                    },
                    {
                        text: '計画',
                        items: [
                            { text: 'ロードマップ要約', link: '/ja-JP/plan/roadmap' },
                            { text: '中国語 Todo', link: '/plan/todo' },
                        ],
                    },
                    {
                        text: '参加',
                        items: [
                            { text: 'README (日本語)', link: 'https://github.com/CaoMeiYouRen/momei/blob/master/README.ja-JP.md' },
                            { text: 'Contributing', link: 'https://github.com/CaoMeiYouRen/momei/blob/master/CONTRIBUTING.md' },
                        ],
                    },
                ],
                lastUpdatedText: '最終更新',
                docFooter: {
                    prev: '前へ',
                    next: '次へ',
                },
                outline: {
                    label: 'このページの内容',
                },
                editLink: {
                    pattern: buildEditLink,
                    text: 'GitHub でこのページを編集',
                },
            },
        },
    },

    themeConfig: {
        // Shared themeConfig
        socialLinks: [
            { icon: 'github', link: 'https://github.com/CaoMeiYouRen/momei' },
        ],
        search: {
            provider: 'local',
        },
        footer: {
            message: 'Code licensed under <a href="https://github.com/CaoMeiYouRen/momei/blob/master/LICENSE" target="_blank">MIT</a>, docs licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">CC BY-NC-SA 4.0</a>',
            copyright: 'Copyright © 2025 CaoMeiYouRen',
        },
    },
})
