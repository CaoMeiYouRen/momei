import { afterEach, describe, expect, it, vi } from 'vitest'

const lintFilesMock = vi.hoisted(() => vi.fn())

vi.mock('eslint', () => ({
    ESLint: class {
        lintFiles = lintFilesMock
    },
}))

const { main: runUnsafeReturnCheck } = await import('@/scripts/governance/check-unsafe-return.mjs')

function hit(ruleId: string, path = '/repo/server/utils/probe.ts') {
    return {
        filePath: path,
        messages: [{ ruleId, line: 4, column: 5 }],
    }
}

describe('typed rule assertion failure path', () => {
    afterEach(() => {
        lintFilesMock.mockReset()
        process.exitCode = 0
    })

    it('命中时以 error 模式置 exitCode=1，供 weekly 必过步断言', async () => {
        lintFilesMock.mockResolvedValue([hit('@typescript-eslint/no-unsafe-return')])

        const result = await runUnsafeReturnCheck([])

        expect(result.passed).toBe(false)
        expect(result.hits).toHaveLength(1)
        expect(process.exitCode).toBe(1)
    })

    it('warn 模式命中不改变退出码', async () => {
        lintFilesMock.mockResolvedValue([hit('@typescript-eslint/no-unsafe-return')])

        const result = await runUnsafeReturnCheck(['--mode=warn'])

        expect(result.passed).toBe(false)
        expect(process.exitCode).toBe(0)
    })

    it('其他规则的命中不计入本规则断言', async () => {
        lintFilesMock.mockResolvedValue([hit('@typescript-eslint/no-unsafe-assignment')])

        const result = await runUnsafeReturnCheck([])

        expect(result).toEqual({ hits: [], passed: true })
        expect(process.exitCode).toBe(0)
    })
})
