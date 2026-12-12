import MarkdownIt, { type MarkdownIt as MarkdownItInstance } from 'markdown-it'
import MarkdownItAnchor from 'markdown-it-anchor'
import MarkdownItContainer from 'markdown-it-container'
import { light as MarkdownItEmoji } from 'markdown-it-emoji'
import githubAlerts from 'markdown-it-github-alerts'
import sanitizeHtml from 'sanitize-html'
import texmath from 'markdown-it-texmath'
import katex from 'katex'
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import go from 'highlight.js/lib/languages/go'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import plaintext from 'highlight.js/lib/languages/plaintext'
import python from 'highlight.js/lib/languages/python'
import rust from 'highlight.js/lib/languages/rust'
import scss from 'highlight.js/lib/languages/scss'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'
import { slugifyMarkdownHeading } from './markdown-heading'
import { applyMarkdownLinkifyCompatibility } from './markdown-linkify'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('go', go)
hljs.registerLanguage('java', java)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('md', markdown)
hljs.registerLanguage('plaintext', plaintext)
hljs.registerLanguage('text', plaintext)
hljs.registerLanguage('python', python)
hljs.registerLanguage('py', python)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('rs', rust)
hljs.registerLanguage('scss', scss)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('yml', yaml)

interface MarkdownImagePlaceholderMethods {
    __image?: Record<string, string | undefined>
    image_add: (key: string | number, url: string) => void
    image_del: (key: unknown) => void
}

export type MarkdownRendererInstance = MarkdownItInstance & MarkdownImagePlaceholderMethods

type MarkdownImageRenderRule = NonNullable<MarkdownRendererInstance['renderer']['rules']['image']>
type MarkdownTokenList = Parameters<MarkdownImageRenderRule>[0]
type MarkdownContainerRenderRule = (tokens: MarkdownTokenList, idx: number) => string
type MarkdownContainerPlugin = (md: MarkdownItInstance, name: string, options?: { render?: MarkdownContainerRenderRule }) => void

const markdownContainerPlugin = MarkdownItContainer as unknown as MarkdownContainerPlugin

// @types/markdown-it-emoji 仍以 `import = require('markdown-it')` 引用 v14 的类型命名空间，
// 与 markdown-it 15 自带的实例类型不兼容；这里只借用其运行时签名，类型在本地收敛。
// 上游类型包声明支持 markdown-it 15 后删除该桥接。
const markdownEmojiPlugin = MarkdownItEmoji as unknown as (md: MarkdownItInstance) => void

export interface MarkdownOptions {
    /**
     * 是否允许 HTML 标签
     * @default false
     */
    html?: boolean
    /**
     * 是否自动转换链接
     * @default true
     */
    linkify?: boolean
    /**
     * 是否启用典型符号替换
     * @default true
     */
    typographer?: boolean
    /**
     * 是否启用锚点插件 (markdown-it-anchor)
     * @default false
     */
    withAnchor?: boolean
}

const defaultAllowedTags = Array.isArray(sanitizeHtml.defaults.allowedTags)
    ? sanitizeHtml.defaults.allowedTags
    : []

const defaultAllowedAttributes = sanitizeHtml.defaults.allowedAttributes

function mergeAllowedAttributes(tag: string, attributes: string[]) {
    const baseAttributes = Array.isArray(defaultAllowedAttributes[tag])
        ? defaultAllowedAttributes[tag]
        : []

    return Array.from(new Set([...baseAttributes, ...attributes]))
}

/**
 * 从 `<pre><code>…</code></pre>` 高亮结果中抽出内层代码 HTML。
 *
 * 站点管线自身的 highlight 只返回内层高亮片段；第三方编辑器（md-editor-v3）会覆盖
 * `options.highlight` 并返回完整 `<pre>`。识别失败时返回 `null`，由调用方保持原样透传，
 * 避免误伤其它自定义 highlight 输出。
 */
function extractHighlightedPreInnerCode(highlightedHtml: string): string | null {
    const match = /^<pre\b[^>]*>\s*<code\b[^>]*>([\s\S]*)<\/code>\s*<\/pre>\s*$/.exec(highlightedHtml)
    return match?.[1] ?? null
}

const markdownSanitizeOptions: sanitizeHtml.IOptions = {
    allowedTags: Array.from(new Set([
        ...defaultAllowedTags,
        'abbr',
        'dd',
        'dl',
        'dt',
        'img',
        'input',
        'ins',
        'mark',
        'button',
        'math',
        'semantics',
        'annotation',
        'annotation-xml',
        'mrow',
        'mi',
        'mo',
        'mn',
        'msup',
        'mfrac',
        'msqrt',
        'mtext',
        'sub',
        'sup',
    ])),
    allowedAttributes: {
        ...defaultAllowedAttributes,
        a: mergeAllowedAttributes('a', ['class', 'id', 'rel']),
        abbr: mergeAllowedAttributes('abbr', ['title']),
        img: mergeAllowedAttributes('img', ['loading', 'decoding']),
        code: mergeAllowedAttributes('code', ['class']),
        pre: mergeAllowedAttributes('pre', ['class', 'data-title']),
        div: mergeAllowedAttributes('div', ['class']),
        dl: mergeAllowedAttributes('dl', ['class']),
        dt: mergeAllowedAttributes('dt', ['class']),
        dd: mergeAllowedAttributes('dd', ['class']),
        input: mergeAllowedAttributes('input', ['checked', 'class', 'disabled', 'type']),
        ins: mergeAllowedAttributes('ins', ['class']),
        li: mergeAllowedAttributes('li', ['class']),
        mark: mergeAllowedAttributes('mark', ['class']),
        ol: mergeAllowedAttributes('ol', ['class']),
        p: mergeAllowedAttributes('p', ['class']),
        section: mergeAllowedAttributes('section', ['class', 'data-footnotes']),
        span: mergeAllowedAttributes('span', ['class', 'aria-hidden']),
        sub: mergeAllowedAttributes('sub', ['class']),
        sup: mergeAllowedAttributes('sup', ['class']),
        button: mergeAllowedAttributes('button', ['type', 'class', 'title', 'aria-label']),
        math: mergeAllowedAttributes('math', ['xmlns', 'display']),
        annotation: mergeAllowedAttributes('annotation', ['encoding']),
        'annotation-xml': mergeAllowedAttributes('annotation-xml', ['encoding']),
        h1: mergeAllowedAttributes('h1', ['id', 'tabindex']),
        h2: mergeAllowedAttributes('h2', ['id', 'tabindex']),
        h3: mergeAllowedAttributes('h3', ['id', 'tabindex']),
        h4: mergeAllowedAttributes('h4', ['id', 'tabindex']),
        h5: mergeAllowedAttributes('h5', ['id', 'tabindex']),
        h6: mergeAllowedAttributes('h6', ['id', 'tabindex']),
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
        img: ['http', 'https', 'data'],
    },
}

function attachMarkdownImagePlaceholderSupport(md: MarkdownItInstance): MarkdownRendererInstance {
    const imageMap: Record<string, string | undefined> = {}

    return Object.assign(md, {
        __image: imageMap,
        image_add: (key: string | number, url: string) => {
            imageMap[String(key)] = url
        },
        image_del: (key: unknown) => {
            imageMap[String(key)] = undefined
        },
    })
}

/**
 * 创建并配置 Markdown 渲染器实例
 * @param mdOptions 渲染配置
 * @returns MarkdownIt 实例
 */
export function createMarkdownRenderer(mdOptions: MarkdownOptions = {}): MarkdownRendererInstance {
    const md = attachMarkdownImagePlaceholderSupport(new MarkdownIt({
        html: mdOptions.html ?? false,
        linkify: mdOptions.linkify ?? true,
        typographer: mdOptions.typographer ?? true,
        highlight: (str, lang) => {
            const pureLang = lang ? lang.replace(/\[.*?\]/, '').trim() : ''

            if (pureLang && hljs.getLanguage(pureLang)) {
                try {
                    return hljs.highlight(str, { language: pureLang }).value
                } catch {
                    // ignore error
                }
            }
            return '' // use external default escaping
        },
    }))

    applyMarkdownRendererPlugins(md, mdOptions)

    return md
}

export function applyMarkdownRendererPlugins(md: MarkdownRendererInstance, mdOptions: MarkdownOptions = {}): void {
    // markdown-it 15 升级到 linkify-it 6 后默认关闭 fuzzyLink / urlAuth，
    // 显式恢复以保持既有渲染输出语义（见 applyMarkdownLinkifyCompatibility）。
    applyMarkdownLinkifyCompatibility(md)

    // 为图片添加懒加载属性
    const defaultImageRender: MarkdownImageRenderRule = md.renderer.rules.image || function (tokens, idx, options, _env, self) {
        return self.renderToken(tokens, idx, options)
    }

    md.renderer.rules.image = function (tokens, idx, options, env, self) {
        const token = tokens[idx]
        if (token) {
            const srcIndex = token.attrIndex('src')
            if (srcIndex >= 0) {
                const rawSrc = token.attrs?.[srcIndex]?.[1]
                const resolvedSrc = rawSrc ? md.__image?.[rawSrc] : undefined

                if (rawSrc && resolvedSrc) {
                    token.attrSet('rel', rawSrc)
                    const sourceAttribute = token.attrs?.[srcIndex]
                    if (sourceAttribute) {
                        sourceAttribute[1] = resolvedSrc
                    }
                }
            }

            token.attrSet('loading', 'lazy')
            token.attrSet('decoding', 'async')
        }
        return defaultImageRender(tokens, idx, options, env, self)
    }

    md.renderer.rules.fence = function (tokens, idx, options) {
        const token = tokens[idx]
        if (!token) {
            return ''
        }

        const info = token.info ? md.utils.unescapeAll(token.info).trim() : ''
        const titleMatch = /\[(.*?)\]/.exec(info)
        const title = titleMatch ? titleMatch[1] : ''

        // 如果 highlight 返回了内容，我们手动包裹它
        const langName = info.replace(/\[.*?\]/, '').trim().split(/\s+/g)[0] || ''
        let highlighted = ''
        if (options.highlight) {
            highlighted = options.highlight(token.content, langName, '') || md.utils.escapeHtml(token.content)
        } else {
            highlighted = md.utils.escapeHtml(token.content)
        }

        // 如果 highlight 返回的结果已经包含了 <pre，则直接使用
        if (highlighted.startsWith('<pre')) {
            // 但编辑器（md-editor-v3）会用自己的 highlight 覆盖 options.highlight 并返回完整
            // `<pre><code>`；直接透传会丢掉站点的代码块结构与 data-title，代码组页签只剩语言名。
            // 能识别这种结构时抽出内层代码，按站点结构重新包裹。
            const innerCode = extractHighlightedPreInnerCode(highlighted)
            if (innerCode === null) {
                return `${highlighted}\n`
            }
            highlighted = innerCode
        }

        const titleAttr = title ? ` data-title="${md.utils.escapeHtml(title)}"` : ''
        return `<pre class="hljs"${titleAttr}><div class="copy-code-wrapper"><button class="copy-code-button" title="Copy Code"></button></div><code class="language-${md.utils.escapeHtml(langName)}">${highlighted}</code></pre>\n`
    }

    if (mdOptions.withAnchor) {
        md.use(MarkdownItAnchor, {
            slugify: slugifyMarkdownHeading,
            permalink: MarkdownItAnchor.permalink.headerLink(),
        })
    }

    // 集成表情符号
    md.use(markdownEmojiPlugin)

    // 集成数学公式
    md.use(texmath, {
        engine: katex,
        delimiters: 'dollars',
        katexOptions: { macros: { '\\RR': '\\mathbb{R}' } },
    })

    // 集成 GitHub 警报语法
    md.use(githubAlerts)

    // 集成自定义容器 (tip, warning, danger, info)
    const containers = ['tip', 'warning', 'danger', 'info']
    containers.forEach((type) => {
        md.use(markdownContainerPlugin, type, {
            render: (tokens: MarkdownTokenList, idx: number) => {
                const token = tokens[idx]
                if (!token) {
                    return ''
                }

                const info = token.info.trim().slice(type.length).trim()
                if (token.nesting === 1) {
                    const title = info || type.toUpperCase()
                    return `<div class="${type} custom-block"><p class="custom-block-title">${title}</p>\n`
                }
                return '</div>\n'

            },
        })
    })

    // 集成代码组 (Code Group)
    md.use(markdownContainerPlugin, 'code-group', {
        render: (tokens: MarkdownTokenList, idx: number) => {
            const token = tokens[idx]
            if (!token) {
                return ''
            }

            if (token.nesting === 1) {
                return '<div class="code-group">\n'
            }
            return '</div>\n'

        },
    })

}

export function sanitizeRenderedMarkdownHtml(value: string): string {
    if (!value) {
        return ''
    }

    return sanitizeHtml(value, markdownSanitizeOptions)
}
