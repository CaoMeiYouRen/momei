import { describe, expect, it } from 'vitest'
import { DEFAULT_TARGETS, parseArgs, resolveExitCode, RULE_ID, summarizeHits } from '@/scripts/governance/check-explicit-module-boundary-types.mjs'

function result(
    filePath: string,
    messages: { ruleId: string | null, line?: number, column?: number, message?: string }[],
    suppressedMessages: { ruleId: string, line?: number, column?: number, message?: string }[] = [],
) {
    return {
        filePath,
        messages: messages.map((message) => ({ line: 1, column: 1, ...message })),
        suppressedMessages: suppressedMessages.map((message) => ({ line: 1, column: 1, ...message })),
    }
}

describe('check-explicit-module-boundary-types', () => {
    it('只统计目标规则，且排除测试文件', () => {
        const hits = summarizeHits([
            result('/repo/server/services/a.ts', [{ ruleId: RULE_ID, line: 3, column: 5 }]),
            result('/repo/composables/a.test.ts', [{ ruleId: RULE_ID }]),
            result('/repo/composables/b.ts', [{ ruleId: '@typescript-eslint/no-unsafe-member-access' }]),
        ], '/repo')

        expect(hits).toEqual([{
            column: 5,
            line: 3,
            message: undefined,
            path: 'server/services/a.ts',
            suppressed: false,
        }])
    })

    it('支持 Windows 路径分隔符', () => {
        const hits = summarizeHits([
            result('C:\\repo\\composables\\x.ts', [{ ruleId: RULE_ID, line: 9, column: 2 }]),
        ], 'C:\\repo')

        expect(hits).toEqual([{
            column: 2,
            line: 9,
            message: undefined,
            path: 'composables/x.ts',
            suppressed: false,
        }])
    })

    it('把未使用的 disable 指令计入命中', () => {
        const hits = summarizeHits([
            result('/repo/composables/a.ts', [{
                ruleId: null,
                line: 7,
                column: 1,
                message: 'Unused eslint-disable directive (no problems were reported from \'@typescript-eslint/explicit-module-boundary-types\').',
            }]),
        ], '/repo')

        expect(hits).toHaveLength(1)
        expect(hits[0]?.line).toBe(7)
    })

    it('把显式 disable 压制的命中同样计入', () => {
        const hits = summarizeHits([
            result('/repo/composables/a.ts', [], [{ ruleId: RULE_ID, line: 11, column: 3 }]),
        ], '/repo')

        expect(hits).toHaveLength(1)
        expect(hits[0]?.suppressed).toBe(true)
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

    it('断言面覆盖服务端五目录、utils 两目录、lib、composables 与 i18n/config、plugins', () => {
        expect(DEFAULT_TARGETS).toEqual([
            'server/services',
            'server/utils',
            'server/api',
            'server/database',
            'server/middleware',
            'server/decorators',
            'server/plugins',
            'utils/shared',
            'utils/web',
            'lib',
            'composables',
            'i18n/config',
            'plugins',
        ])
    })
})
