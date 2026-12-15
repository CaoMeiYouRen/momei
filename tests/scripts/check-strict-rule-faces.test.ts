import { describe, expect, it } from 'vitest'
import { parseArgs, resolveExitCode, RULE_IDS, summarizeHits } from '@/scripts/governance/check-strict-rule-faces.mjs'

function result(
    filePath: string,
    messages: { ruleId: string, line?: number, column?: number }[],
    suppressedMessages: { ruleId: string, line?: number, column?: number }[] = [],
) {
    return {
        filePath,
        messages: messages.map((message) => ({ line: 1, column: 1, severity: 2, ...message })),
        suppressedMessages: suppressedMessages.map((message) => ({ line: 1, column: 1, severity: 2, ...message })),
    }
}

describe('check-strict-rule-faces', () => {
    it('统计三条规则在 TS / .vue / tests / scripts 面的命中与显式豁免', () => {
        const hits = summarizeHits([
            result('/repo/tests/a.test.ts', [{ ruleId: '@typescript-eslint/no-misused-spread', line: 3, column: 5 }]),
            result('/repo/components/b.vue', [], [{ ruleId: '@typescript-eslint/no-dynamic-delete', line: 8, column: 2 }]),
            result('/repo/server/c.ts', [{ ruleId: '@typescript-eslint/no-unsafe-call' }]),
        ], '/repo')

        expect(hits).toEqual([
            {
                column: 5,
                line: 3,
                path: 'tests/a.test.ts',
                ruleId: '@typescript-eslint/no-misused-spread',
                suppressed: false,
            },
            {
                column: 2,
                line: 8,
                path: 'components/b.vue',
                ruleId: '@typescript-eslint/no-dynamic-delete',
                suppressed: true,
            },
        ])
        expect(RULE_IDS).toHaveLength(3)
    })

    it('支持 Windows 路径分隔符', () => {
        const hits = summarizeHits([
            result('C:\\repo\\components\\c.vue', [{ ruleId: '@typescript-eslint/no-dynamic-delete', line: 9, column: 2 }]),
        ], 'C:\\repo')

        expect(hits[0]?.path).toBe('components/c.vue')
    })

    it('退出码只由 mode 与命中数决定', () => {
        expect(resolveExitCode('error', 0)).toBe(0)
        expect(resolveExitCode('error', 3)).toBe(1)
        expect(resolveExitCode('warn', 3)).toBe(0)
    })

    it('默认 error 模式，支持 warn', () => {
        expect(parseArgs([])).toEqual({ mode: 'error' })
        expect(parseArgs(['--mode=warn'])).toEqual({ mode: 'warn' })
        expect(() => parseArgs(['--mode=panic'])).toThrow(/Unsupported mode/)
    })
})
