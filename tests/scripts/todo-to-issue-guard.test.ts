import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

/**
 * todo-to-issue 误报守卫。
 *
 * `.github/workflows/todo.yml` 使用 `alstr/todo-to-issue-action`，会把注释中
 * 待办触发词（英文标记后接空白或冒号）当成待办入口并自动建 issue。2026-12-02 的
 * `check-archive-index.mjs` 注释「…与待办分片数」因此建出了标题为「分片数。」的
 * 误报 issue #1137。本守卫只拦截注释散文中的触发词，允许注释行首的显式待办标记
 * （英文标记后接冒号，那是有意交给 action 的入口）。
 */

// 覆盖 15 个源码目录；根级配置文件、`public` 与 `docs/.vitepress` 不在扫描面，另行处理。
const SCAN_ROOTS = ['scripts', 'tests', 'server', 'composables', 'utils', 'components', 'pages', 'lib', 'types', 'packages', 'plugins', 'middleware', 'layouts', 'modules', 'i18n']
const SOURCE_EXTENSIONS = new Set(['.mjs', '.ts', '.js', '.vue'])
const PROSE_TRIGGER_RE = new RegExp('\\btodo[\\s:]', 'iu')
const INTENTIONAL_MARKER_RE = new RegExp('^todo\\s*:', 'iu')

function listSourceFiles(directory: string): string[] {
    const files: string[] = []
    for (const entry of readdirSync(directory)) {
        if (entry === 'node_modules' || entry === '__fixtures__' || entry.startsWith('.')) {
            continue
        }
        const fullPath = path.join(directory, entry)
        const stats = statSync(fullPath)
        if (stats.isDirectory()) {
            files.push(...listSourceFiles(fullPath))
        } else if (SOURCE_EXTENSIONS.has(path.extname(entry))) {
            files.push(fullPath)
        }
    }
    return files
}

function extractCommentText(line: string): string | null {
    const trimmed = line.trimStart()
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
        return trimmed
            .replace(/^\/{2,}/u, '')
            .replace(/^\/\*+!?/u, '')
            .replace(/^\*+/u, '')
            .replace(/\*+\/$/u, '')
            .trim()
    }
    const inlineIndex = line.indexOf('//')
    if (inlineIndex >= 0) {
        return line.slice(inlineIndex + 2).trim()
    }
    return null
}

function findProseTriggers(content: string): { line: number, text: string }[] {
    const violations: { line: number, text: string }[] = []
    content.split('\n').forEach((line, index) => {
        const commentText = extractCommentText(line)
        if (!commentText || INTENTIONAL_MARKER_RE.test(commentText)) {
            return
        }
        if (PROSE_TRIGGER_RE.test(commentText)) {
            violations.push({ line: index + 1, text: commentText })
        }
    })
    return violations
}

/** 拼出触发词样本，避免本文件自身出现可被 action 命中的字面量。 */
const TRIGGER_WORD = 'todo'
const proseSample = `/** 解析近线归档块数与 ${TRIGGER_WORD} 分片数。 */`

describe('todo-to-issue 误报守卫', () => {
    it('注释散文中不出现触发词（显式标记除外）', () => {
        const root = process.cwd()
        const violations: string[] = []
        for (const scanRoot of SCAN_ROOTS) {
            const absoluteRoot = path.join(root, scanRoot)
            let exists = true
            try {
                statSync(absoluteRoot)
            } catch {
                exists = false
            }
            if (!exists) {
                continue
            }
            for (const file of listSourceFiles(absoluteRoot)) {
                for (const violation of findProseTriggers(readFileSync(file, 'utf8'))) {
                    violations.push(`${path.relative(root, file)}:${violation.line} ${violation.text}`)
                }
            }
        }
        expect(violations).toEqual([])
    })

    it('识别注释散文中的触发词，同时放过 todo.md 与行首显式标记', () => {
        expect(findProseTriggers(proseSample)).toHaveLength(1)
        expect(findProseTriggers('/** 解析 `todo.md` 分片数。 */')).toHaveLength(0)
        expect(findProseTriggers(`// ${TRIGGER_WORD}: 补齐失败路径`)).toHaveLength(0)
        expect(findProseTriggers(`const value = 1 // 这段 ${TRIGGER_WORD} 说明`)).toHaveLength(1)
    })

    it('不把块注释首行的散文当成显式标记', () => {
        expect(findProseTriggers(`/* ${TRIGGER_WORD} 分片数 */`)).toHaveLength(1)
        expect(findProseTriggers(`/** ${TRIGGER_WORD} 说明 */`)).toHaveLength(1)
    })
})
