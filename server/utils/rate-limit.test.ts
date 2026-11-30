import { beforeEach, describe, expect, it, vi } from 'vitest'

const { incrementMock } = vi.hoisted(() => ({
    incrementMock: vi.fn(),
}))

vi.mock('@/server/database/storage', () => ({
    limiterStorage: {
        increment: incrementMock,
    },
}))

// 对 rateLimit 工具函数的单元测试必须禁用 TEST_MODE，否则守卫会跳过所有逻辑
// 全局 E2E 场景中 TEST_MODE 守卫的跳过行为由 playwright.config.ts 的 e2eServerEnv 保障
vi.mock('@/utils/shared/env', () => ({
    TEST_MODE: false,
}))

vi.mock('@/server/utils/request-ip', () => ({
    resolveRequestIp: vi.fn(),
}))

import { rateLimit } from './rate-limit'
import { resolveRequestIp } from '@/server/utils/request-ip'

describe('rateLimit', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('uses request ip and pathname to increment rate limit key', async () => {
        vi.mocked(resolveRequestIp).mockReturnValue('127.0.0.1')
        incrementMock.mockResolvedValue(2)

        await expect(rateLimit({ path: '/api/demo' } as never, { window: 60, max: 3 })).resolves.toBeUndefined()
        expect(incrementMock).toHaveBeenCalledWith('ratelimit:127.0.0.1:/api/demo', 60)
    })

    it('ignores query string when building the rate limit key', async () => {
        vi.mocked(resolveRequestIp).mockReturnValue('127.0.0.1')
        incrementMock.mockResolvedValue(1)

        await rateLimit({ path: '/api/demo?x=random' } as never, { window: 60, max: 3 })

        expect(incrementMock).toHaveBeenCalledWith('ratelimit:127.0.0.1:/api/demo', 60)
    })

    it('falls back to unknown ip', async () => {
        vi.mocked(resolveRequestIp).mockReturnValue('unknown')
        incrementMock.mockResolvedValue(1)

        await rateLimit({ path: '/api/demo' } as never, { window: 60, max: 2 })

        expect(incrementMock).toHaveBeenCalledWith('ratelimit:unknown:/api/demo', 60)
    })

    it('throws 429 when count exceeds max', async () => {
        vi.mocked(resolveRequestIp).mockReturnValue('127.0.0.1')
        incrementMock.mockResolvedValue(5)

        await expect(rateLimit({ path: '/api/demo' } as never, { window: 60, max: 3 })).rejects.toMatchObject({
            statusCode: 429,
            message: '请求过于频繁，请稍后再试',
        })
    })
})
