import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
    getServerDefaultTracesSampleRate,
    resolveTracesSampleRate,
    SENTRY_TRACES_SAMPLE_RATE_DEFAULTS,
} from './sentry-sampling'

describe('resolveTracesSampleRate', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        vi.spyOn(console, 'warn').mockImplementation(vi.fn())
    })

    it('缺省、null、空串与空白串回退默认值且不告警', () => {
        expect(resolveTracesSampleRate(undefined, 0.05)).toBe(0.05)
        expect(resolveTracesSampleRate(null, 0.05)).toBe(0.05)
        expect(resolveTracesSampleRate('', 0.05)).toBe(0.05)
        expect(resolveTracesSampleRate('   ', 0.05)).toBe(0.05)
        expect(console.warn).not.toHaveBeenCalled()
    })

    it('接受 [0, 1] 内的数字与数字字符串，0 视为显式关闭', () => {
        expect(resolveTracesSampleRate(0.25, 0.05)).toBe(0.25)
        expect(resolveTracesSampleRate('0.35', 0.05)).toBe(0.35)
        expect(resolveTracesSampleRate(0, 0.05)).toBe(0)
        expect(resolveTracesSampleRate('0', 0.05)).toBe(0)
        expect(resolveTracesSampleRate(1, 0.05)).toBe(1)
        expect(resolveTracesSampleRate('1', 0.05)).toBe(1)
        expect(console.warn).not.toHaveBeenCalled()
    })

    it.each([
        ['越界数字', 5],
        ['负数', -1],
        ['越界字符串', '5'],
        ['非数字字符串', 'abc'],
        ['百分比写法', '5%'],
        ['布尔值', true],
    ])('%s 回退默认值并告警', (_label, value) => {
        expect(resolveTracesSampleRate(value, 0.05)).toBe(0.05)
        expect(console.warn).toHaveBeenCalledTimes(1)
    })

    it('默认值单点维护', () => {
        expect(SENTRY_TRACES_SAMPLE_RATE_DEFAULTS).toEqual({
            client: 0.1,
            serverProduction: 0.05,
            serverDevelopment: 1,
        })
    })

    it('服务端默认值按环境选择', () => {
        expect(getServerDefaultTracesSampleRate(true)).toBe(0.05)
        expect(getServerDefaultTracesSampleRate(false)).toBe(1)
    })
})
