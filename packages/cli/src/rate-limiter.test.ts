import { describe, expect, it } from 'vitest'
import { MomeiApiError } from '@momei-blog/api-client'
import { RateLimiter } from './rate-limiter'

function create429() {
    return new MomeiApiError(429, 'Too Many Requests', 'rate limited')
}

describe('RateLimiter', () => {
    it('直接执行并返回结果', async () => {
        const limiter = new RateLimiter({ rps: 100, concurrency: 3 })

        await expect(limiter.execute(async () => 'ok')).resolves.toBe('ok')
    })

    it('429 时按配置重试并最终成功', async () => {
        const limiter = new RateLimiter({ rps: 100, maxRetries: 1, baseRetryDelayMs: 1 })
        let calls = 0

        const result = await limiter.execute(async () => {
            calls += 1
            if (calls === 1) {
                throw create429()
            }
            return 'recovered'
        })

        expect(result).toBe('recovered')
        expect(calls).toBe(2)
    })

    it('重试耗尽后抛出最后一次错误', async () => {
        const limiter = new RateLimiter({ rps: 100, maxRetries: 1, baseRetryDelayMs: 1 })
        let calls = 0

        await expect(limiter.execute(async () => {
            calls += 1
            throw create429()
        })).rejects.toThrow('429')
        expect(calls).toBe(2)
    })

    it('不可重试错误立即抛出并释放令牌', async () => {
        const limiter = new RateLimiter({ rps: 1, concurrency: 1 })

        await expect(limiter.execute(async () => {
            throw new Error('boom')
        })).rejects.toThrow('boom')

        await expect(limiter.execute(async () => 'after')).resolves.toBe('after')
    })

    it('并发上限之外的任务排队执行', async () => {
        const limiter = new RateLimiter({ rps: 100, concurrency: 1 })
        let active = 0
        let maxActive = 0

        await Promise.all([1, 2, 3].map((value) => limiter.execute(async () => {
            active += 1
            maxActive = Math.max(maxActive, active)
            await new Promise((resolve) => setTimeout(resolve, 5))
            active -= 1
            return value
        })))

        expect(maxActive).toBe(1)
    })

    it('duck-typing 识别 statusCode 与消息中的 429', async () => {
        const limiter = new RateLimiter({ rps: 100, maxRetries: 1, baseRetryDelayMs: 1 })
        let calls = 0

        const result = await limiter.execute(async () => {
            calls += 1
            if (calls === 1) {
                throw Object.assign(new Error('HTTP 429 Too Many Requests'), { statusCode: 429 })
            }
            return 'ok'
        })

        expect(result).toBe('ok')
        expect(calls).toBe(2)
    })
})
