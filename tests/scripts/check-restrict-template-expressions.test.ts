import { describe, expect, it } from 'vitest'
import { hasFatalErrors, parseArgs, resolveExitCode, RULE_ID, summarizeHits } from '@/scripts/governance/check-restrict-template-expressions.mjs'

function result(filePath: string, messages: { ruleId: string, line?: number, column?: number }[]) {
    return {
        filePath,
        messages: messages.map((message) => ({ line: 1, column: 1, ...message })),
    }
}

describe('check-restrict-template-expressions', () => {
    it('只统计目标规则，且排除测试文件', () => {
        const hits = summarizeHits([
            result('/repo/server/utils/a.ts', [{ ruleId: RULE_ID, line: 3, column: 5 }]),
            result('/repo/server/utils/a.test.ts', [{ ruleId: RULE_ID }]),
            result('/repo/server/utils/b.ts', [{ ruleId: '@typescript-eslint/no-unnecessary-condition' }]),
        ], '/repo')

        expect(hits).toEqual([{ column: 5, line: 3, path: 'server/utils/a.ts' }])
    })

    it('支持 Windows 路径分隔符', () => {
        const hits = summarizeHits([
            result('C:\\repo\\server\\api\\x.ts', [{ ruleId: RULE_ID, line: 9, column: 2 }]),
        ], 'C:\\repo')

        expect(hits).toEqual([{ column: 2, line: 9, path: 'server/api/x.ts' }])
    })

    it('把未使用的 disable 指令计入命中', () => {
        const hits = summarizeHits([
            result('/repo/server/utils/a.ts', [{
                ruleId: null as unknown as string,
                line: 7,
                column: 1,
                message: 'Unused eslint-disable directive (no problems were reported from \'@typescript-eslint/restrict-template-expressions\').',
            } as never]),
        ], '/repo')

        expect(hits).toHaveLength(1)
        expect(hits[0]?.line).toBe(7)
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

    it('解析失败时必须显式失败，不能当作 0 命中', () => {
        expect(hasFatalErrors([{ fatalErrorCount: 0 }])).toBe(false)
        expect(hasFatalErrors([{ fatalErrorCount: 1 }])).toBe(true)
    })

    it('命中时以 error 模式返回失败，供 weekly 必过步断言', () => {
        const hits = summarizeHits([
            result('/repo/server/services/x.ts', [{ ruleId: RULE_ID, line: 12, column: 9 }]),
        ], '/repo')

        expect(resolveExitCode('error', hits.length)).toBe(1)
        expect(hits).toHaveLength(1)
    })
})
