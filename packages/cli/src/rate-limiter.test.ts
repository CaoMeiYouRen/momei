import { describe, expect, it, vi } from 'vitest'
import { MomeiApiError } from '@momei-blog/api-client'
import { RateLimiter } from './rate-limiter'

describe('RateLimiter', () => {
    describe('execute', () => {
        it('should execute a function successfully', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 10, maxRetries: 0 })
            const fn = vi.fn().mockResolvedValue('ok')
            const result = await limiter.execute(fn)
            expect(result).toBe('ok')
            expect(fn).toHaveBeenCalledTimes(1)
        })

        it('should retry on 429 errors up to maxRetries times', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 10, maxRetries: 2, baseRetryDelayMs: 10 })

            const fn = vi.fn()
                .mockRejectedValueOnce(Object.assign(new Error('Too Many Requests'), { status: 429 }))
                .mockRejectedValueOnce(Object.assign(new Error('Too Many Requests'), { status: 429 }))
                .mockResolvedValue('ok')

            const result = await limiter.execute(fn)
            expect(result).toBe('ok')
            // 1 initial + 2 retries = 3 total calls
            expect(fn).toHaveBeenCalledTimes(3)
        }, 15000)

        it('should throw after exhausting retries', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 10, maxRetries: 1, baseRetryDelayMs: 10 })
            const fn = vi.fn().mockRejectedValue(Object.assign(new Error('Too Many Requests'), { status: 429 }))

            await expect(limiter.execute(fn)).rejects.toMatchObject({ status: 429 })
            // 1 initial + 1 retry = 2 total calls before throwing
            expect(fn).toHaveBeenCalledTimes(2)
        }, 15000)

        it('should not retry non-429 errors', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 10, maxRetries: 3, baseRetryDelayMs: 10 })
            const fn = vi.fn().mockRejectedValue(new Error('Bad Request'))

            await expect(limiter.execute(fn)).rejects.toThrow('Bad Request')
            expect(fn).toHaveBeenCalledTimes(1)
        })

        it('should limit concurrent requests', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 2, maxRetries: 0, baseRetryDelayMs: 10 })
            let concurrent = 0
            let maxConcurrent = 0

            const fn = vi.fn().mockImplementation(async () => {
                concurrent++
                maxConcurrent = Math.max(maxConcurrent, concurrent)
                await new Promise((resolve) => setTimeout(resolve, 50))
                concurrent--
                return 'ok'
            })

            const results = await Promise.all([
                limiter.execute(fn),
                limiter.execute(fn),
                limiter.execute(fn),
                limiter.execute(fn),
            ])

            expect(results).toEqual(['ok', 'ok', 'ok', 'ok'])
            // With concurrency=2 and 4 tasks, the rate limiter should ensure
            // at most 2 tasks run concurrently
            expect(maxConcurrent).toBeLessThanOrEqual(2)
            expect(fn).toHaveBeenCalledTimes(4)
        }, 15000)
    })
})

describe('RateLimiter 额外分支', () => {
    it('MomeiApiError 实例按 status 判定可重试', async () => {
        const limiter = new RateLimiter({ rps: 100, maxRetries: 1, baseRetryDelayMs: 1 })
        let calls = 0

        const result = await limiter.execute(async () => {
            calls += 1
            if (calls === 1) {
                throw new MomeiApiError(429, 'Too Many Requests', 'rate limited')
            }
            return 'recovered'
        })

        expect(result).toBe('recovered')
        expect(calls).toBe(2)
    })

    it('不可重试错误抛出后仍释放令牌', async () => {
        const limiter = new RateLimiter({ rps: 1, concurrency: 1, maxRetries: 0 })

        await expect(limiter.execute(async () => {
            throw new Error('boom')
        })).rejects.toThrow('boom')

        await expect(limiter.execute(async () => 'after')).resolves.toBe('after')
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

    describe('retry detection edge cases', () => {
        it('retries MomeiApiError with 429 status', async () => {
            const limiter = new RateLimiter({ rps: 100, maxRetries: 1, baseRetryDelayMs: 1 })
            const fn = vi.fn()
                .mockRejectedValueOnce(new MomeiApiError(429, 'Too Many Requests', ''))
                .mockResolvedValue('ok')

            await expect(limiter.execute(fn)).resolves.toBe('ok')
            expect(fn).toHaveBeenCalledTimes(2)
        })

        it('does not retry non-object errors', async () => {
            const limiter = new RateLimiter({ rps: 100, maxRetries: 2, baseRetryDelayMs: 1 })
            const fn = vi.fn().mockRejectedValue(null)

            await expect(limiter.execute(fn)).rejects.toBeNull()
            expect(fn).toHaveBeenCalledTimes(1)
        })

        it('does not retry a 429-like message when retries are disabled', async () => {
            const limiter = new RateLimiter({ rps: 100, maxRetries: 0 })
            const fn = vi.fn().mockRejectedValue(Object.assign(new Error('fetch failed: 429'), { statusCode: 500 }))

            await expect(limiter.execute(fn)).rejects.toThrow('fetch failed: 429')
            expect(fn).toHaveBeenCalledTimes(1)
        })
    })

    describe('executeBatch', () => {
        it('runs tasks in batches and reports progress', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 2, maxRetries: 0 })
            const completed: number[] = []

            const results = await limiter.executeBatch(
                [1, 2, 3].map((value) => async () => value * 2),
                (done) => completed.push(done),
            )

            expect(results).toEqual([2, 4, 6])
            expect(completed).toEqual([2, 3])
        })

        it('rejects the batch when any task fails', async () => {
            const limiter = new RateLimiter({ rps: 100, concurrency: 2, maxRetries: 0 })

            await expect(limiter.executeBatch([
                async () => 'ok',
                async () => {
                    throw new Error('batch failure')
                },
            ])).rejects.toThrow('batch failure')
        })
    })

    it('queues concurrent work when the concurrency limit is reached', async () => {
        const limiter = new RateLimiter({ rps: 100, concurrency: 1, maxRetries: 0 })
        let releaseFirst: (() => void) | undefined
        const order: string[] = []

        const first = limiter.execute(async () => {
            order.push('first-start')
            await new Promise<void>((resolve) => {
                releaseFirst = resolve
            })
            order.push('first-end')
            return 'first'
        })
        const second = limiter.execute(async () => {
            order.push('second')
            return 'second'
        })

        await Promise.resolve()
        expect(order).toEqual(['first-start'])
        releaseFirst?.()

        await expect(Promise.all([first, second])).resolves.toEqual(['first', 'second'])
        expect(order).toEqual(['first-start', 'first-end', 'second'])
    })
})
