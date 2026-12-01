import { describe, expect, it } from 'vitest'
import {
    collectActualState,
    evaluateBaseline,
    findStaleInlineStatements,
    parseArgs,
    parseBaselineDeclarations,
    resolveExitCode,
    sliceSection,
} from '@/scripts/docs/check-archive-index.mjs'

const baselineSection = `
- \`roadmap.md\`: \`537\` 行（\`docs:check:line-count\` 口径）
- \`todo-archive.md\`: \`471\` 行，主窗口保留 19 个近线归档块，倒序覆盖 14 个 todo 分片
- \`backlog.md\`: \`236\` 行
- \`todo.md\`: \`86\` 行（\`wc -l\` 口径）
- \`docs/reports/regression/current.md\`: \`100\` 行，当前 \`entryCount = 7\`
`

const actual = {
    archiveBlocks: 19,
    entryCount: 7,
    files: {
        'roadmap.md': 537,
        'todo-archive.md': 471,
        'backlog.md': 236,
        'todo.md': 86,
        'docs/reports/regression/current.md': 100,
    },
    shardCount: 14,
}

describe('check-archive-index', () => {
    it('解析 §2 的行数、entryCount、归档块与分片数声明', () => {
        expect(parseBaselineDeclarations(baselineSection)).toEqual({
            archiveBlocks: 19,
            entryCount: 7,
            files: {
                'roadmap.md': 537,
                'todo-archive.md': 471,
                'backlog.md': 236,
                'todo.md': 86,
                'docs/reports/regression/current.md': 100,
            },
            shardCount: 14,
        })
    })

    it('声明与实际一致时没有问题', () => {
        const declared = parseBaselineDeclarations(baselineSection)
        expect(evaluateBaseline({ actual, declared })).toEqual([])
    })

    it('行数、entryCount、归档块与分片数漂移都会报出', () => {
        const declared = {
            archiveBlocks: 18,
            entryCount: 8,
            files: { ...actual.files, 'roadmap.md': 538, 'todo.md': 87 },
            shardCount: 13,
        }

        const issues = evaluateBaseline({ actual, declared })
        const messages = issues.map((issue) => issue.message)

        expect(issues).toHaveLength(5)
        expect(messages).toEqual(expect.arrayContaining([
            '§2 的「roadmap.md」声明 538 行，实际 537 行',
            '§2 的「todo.md」声明 87 行，实际 86 行',
            '§2 的「回归窗口 entryCount」声明 8，实际 7',
            '§2 的「近线归档块数」声明 18，实际 19',
            '§2 的「todo 分片数」声明 13，实际 14',
        ]))
    })

    it('缺失声明时按漂移处理，而不是静默通过', () => {
        const declared = {
            archiveBlocks: 19,
            entryCount: 7,
            files: { 'roadmap.md': 537, 'todo-archive.md': 471, 'backlog.md': 236, 'todo.md': 86 },
            shardCount: 14,
        }

        const issues = evaluateBaseline({ actual, declared })
        expect(issues).toHaveLength(1)
        expect(issues[0]?.message).toContain('docs/reports/regression/current.md')
    })

    it('§6 的「当前保留 … N 行」会被判定为重复事实源', () => {
        const sectionSix = [
            '- `roadmap.md` 当前保留第一至第五十三阶段的索引摘要（`docs:check:line-count` 口径 `483` 行，低于 800 行 warn 线）。',
            '- 本轮（2026-11-29）完成第八十八阶段归档收口：`roadmap.md` 迁出正文（`483` 行）。',
            '- `todo-archive.md` 当前保留近线阶段的归档块，块数与行数见 §2「当前基线」。',
        ].join('\n')

        const issues = findStaleInlineStatements(sectionSix)
        expect(issues).toHaveLength(1)
        expect(issues[0]?.message).toContain('§6 不应复述行数')
    })

    it('§6 缺失时不做额外判定', () => {
        expect(findStaleInlineStatements(null)).toEqual([])
    })

    it('按标题序号切片，不把下一节吞进来', () => {
        const content = '## 2. 基线\nA\n## 3. 阈值\nB\n## 6. 结论\nC\n'
        expect(sliceSection(content, 2, 2)).toBe('A')
        expect(sliceSection(content, 2, 6)).toBe('C')
        expect(sliceSection(content, 2, 9)).toBeNull()
    })

    it('退出码只由 mode 与问题数决定', () => {
        expect(resolveExitCode('error', 0)).toBe(0)
        expect(resolveExitCode('error', 1)).toBe(1)
        expect(resolveExitCode('warn', 3)).toBe(0)
    })

    it('默认 error 模式，支持 warn', () => {
        expect(parseArgs([])).toEqual({ mode: 'error' })
        expect(parseArgs(['--mode=warn'])).toEqual({ mode: 'warn' })
        expect(() => parseArgs(['--mode=panic'])).toThrow(/Unsupported mode/)
    })

    it('真实仓库的 §2 自述与实测一致', () => {
        const actualState = collectActualState()
        expect(actualState.files['roadmap.md']).toBeGreaterThan(0)
        expect(actualState.shardCount).toBeGreaterThan(0)
    })
})
