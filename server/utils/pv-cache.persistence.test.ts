import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Redis } from 'ioredis'
import { pvCache } from './pv-cache'
import { isServerlessEnvironment } from './env'
import { Post } from '@/server/entities/post'
import { PostViewHourly } from '@/server/entities/post-view-hourly'
import { dataSource } from '@/server/database'
import logger from '@/server/utils/logger'

vi.mock('@/server/database', () => ({
    dataSource: {
        getRepository: vi.fn(),
        transaction: vi.fn(),
    },
}))

vi.mock('@/server/utils/logger', () => ({
    default: {
        info: vi.fn(),
        warn: vi.fn(),
        error: vi.fn(),
    },
}))

vi.mock('./env', () => ({
    isServerlessEnvironment: vi.fn(() => false),
}))

vi.mock('./snowflake', () => ({
    snowflake: {
        generateId: vi.fn(() => 'generated-hourly-id'),
    },
}))

vi.mock('ioredis', () => {
    class MockRedis {
        multi = vi.fn().mockReturnValue({
            incr: vi.fn().mockReturnThis(),
            sadd: vi.fn().mockReturnThis(),
            exec: vi.fn().mockResolvedValue([]),
        })

        get = vi.fn().mockResolvedValue(null)
        keys = vi.fn().mockResolvedValue(['momei:pv:a', 'momei:pv:b'])
        del = vi.fn().mockResolvedValue(1)
        exists = vi.fn().mockResolvedValue(0)
        rename = vi.fn().mockResolvedValue('OK')
        sadd = vi.fn().mockResolvedValue(1)
        smembers = vi.fn().mockResolvedValue([])
        getset = vi.fn().mockResolvedValue('0')
        srem = vi.fn().mockResolvedValue(1)
        incrby = vi.fn().mockResolvedValue(1)
        decrby = vi.fn().mockResolvedValue(0)
        set = vi.fn().mockResolvedValue('OK')
    }

    return { Redis: MockRedis }
})

interface RepoMocks {
    postRepo: { increment: ReturnType<typeof vi.fn> }
    hourlyRepo: { increment: ReturnType<typeof vi.fn>, insert: ReturnType<typeof vi.fn> }
}

function installTransaction(overrides: Partial<RepoMocks> = {}) {
    const repos: RepoMocks = {
        postRepo: { increment: vi.fn().mockResolvedValue({ affected: 1 }) },
        hourlyRepo: {
            increment: vi.fn().mockResolvedValue({ affected: 1 }),
            insert: vi.fn().mockResolvedValue({ identifiers: [] }),
        },
        ...overrides,
    }

    const manager = {
        getRepository: vi.fn((entity: unknown) => {
            if (entity === Post) {
                return repos.postRepo
            }
            if (entity === PostViewHourly) {
                return repos.hourlyRepo
            }
            throw new Error('Unexpected repository request')
        }),
    }

    vi.mocked(dataSource.transaction).mockImplementation(async (callback: never) => (
        (callback as (manager: unknown) => Promise<unknown>)(manager) as Promise<never>
    ))

    return repos
}

describe('PVCache flush persistence', () => {
    beforeEach(async () => {
        vi.clearAllMocks()
        // clearAllMocks 不清 mockImplementation，显式重置避免上一用例的 transaction 实现串到下一条
        vi.mocked(dataSource.transaction).mockReset()
        vi.mocked(isServerlessEnvironment).mockReturnValue(false)
        // @ts-expect-error test-internal
        pvCache.redis = null
        await pvCache.clear()
    })

    it('skips hourly persistence for posts that no longer exist', async () => {
        const repos = installTransaction({
            postRepo: { increment: vi.fn().mockResolvedValue({ affected: 0 }) },
        })

        await pvCache.record('post-deleted', '2026-06-01T10:30:00Z')
        await pvCache.flush()

        expect(repos.postRepo.increment).toHaveBeenCalledWith({ id: 'post-deleted' }, 'views', 1)
        expect(repos.hourlyRepo.increment).not.toHaveBeenCalled()
        expect(vi.mocked(logger.warn)).toHaveBeenCalledWith(
            expect.stringContaining('not found during flush'),
            expect.objectContaining({ module: 'PVCache' }),
        )
        expect(await pvCache.getPending('post-deleted')).toBe(0)
    })

    it('retries the increment when hourly insert hits a unique constraint race', async () => {
        const uniqueError = Object.assign(new Error('UNIQUE constraint failed'), { code: 'SQLITE_CONSTRAINT_UNIQUE' })
        const repos = installTransaction({
            hourlyRepo: {
                increment: vi.fn()
                    .mockResolvedValueOnce({ affected: 0 })
                    .mockResolvedValueOnce({ affected: 1 }),
                insert: vi.fn().mockRejectedValueOnce(uniqueError),
            },
        })

        await pvCache.record('post-race', '2026-06-01T10:30:00Z')
        await pvCache.flush()

        expect(repos.hourlyRepo.insert).toHaveBeenCalledTimes(1)
        expect(repos.hourlyRepo.increment).toHaveBeenCalledTimes(2)
        expect(repos.hourlyRepo.increment).toHaveBeenLastCalledWith(
            { postId: 'post-race', bucketHourUtc: new Date('2026-06-01T10:00:00.000Z') },
            'views',
            1,
        )
    })

    it('propagates non-unique insert failures and restores in-memory counters', async () => {
        installTransaction({
            hourlyRepo: {
                increment: vi.fn().mockResolvedValue({ affected: 0 }),
                insert: vi.fn().mockRejectedValue(new Error('disk full')),
            },
        })

        await pvCache.record('post-broken', '2026-06-01T10:30:00Z')

        await expect(pvCache.flush()).resolves.toBeUndefined()

        expect(vi.mocked(logger.error)).toHaveBeenCalledWith(
            expect.stringContaining('Error flushing hourly bucket'),
            expect.objectContaining({ module: 'PVCache' }),
        )
        // 未落库的计数必须回到内存，避免静默丢量
        expect(await pvCache.getPending('post-broken')).toBe(1)
    })

    it('ignores concurrent flush calls while one is already in flight', async () => {
        let releaseTransaction: ((value: unknown) => void) | undefined
        vi.mocked(dataSource.transaction).mockReturnValueOnce(
            new Promise((resolve) => {
                releaseTransaction = resolve
            }) as never,
        )

        await pvCache.record('post-concurrent', '2026-06-01T10:30:00Z')

        const firstFlush = pvCache.flush()
        await pvCache.flush()

        expect(dataSource.transaction).toHaveBeenCalledTimes(1)

        releaseTransaction?.(undefined)
        await firstFlush
    })

    it('falls back to the memory buffer when the serverless direct write fails', async () => {
        vi.mocked(isServerlessEnvironment).mockReturnValue(true)
        vi.mocked(dataSource.transaction).mockRejectedValueOnce(new Error('db unavailable'))

        await pvCache.record('post-serverless-down', '2026-06-01T10:30:00Z')

        expect(vi.mocked(logger.error)).toHaveBeenCalledWith(
            expect.stringContaining('Direct DB update failed in serverless'),
            expect.objectContaining({ module: 'PVCache' }),
        )
        expect(await pvCache.getPending('post-serverless-down')).toBe(1)
    })

    it('returns early without a transaction when nothing was recorded', async () => {
        await pvCache.flush()

        expect(dataSource.transaction).not.toHaveBeenCalled()
    })

    it('clears Redis keys on clear()', async () => {
        const redis = new Redis()
        // @ts-expect-error test-internal
        pvCache.redis = redis

        await pvCache.clear()

        expect(vi.mocked(redis.keys)).toHaveBeenCalledWith('momei:pv:*')
        expect(vi.mocked(redis.del)).toHaveBeenCalledWith('momei:pv:a', 'momei:pv:b')

        // @ts-expect-error test-internal
        pvCache.redis = null
    })

    it('tolerates Redis read failures when reporting pending counts', async () => {
        await pvCache.record('post-redis-down', '2026-06-01T10:30:00Z')

        const redis = new Redis()
        vi.mocked(redis.get).mockRejectedValueOnce(new Error('connection reset'))
        // @ts-expect-error test-internal
        pvCache.redis = redis

        expect(await pvCache.getPending('post-redis-down')).toBe(1)

        // @ts-expect-error test-internal
        pvCache.redis = null
    })
})

describe('PVCache flush with Redis buffers', () => {
    beforeEach(async () => {
        vi.clearAllMocks()
        // clearAllMocks 不清 mockImplementation，显式重置避免上一用例的 transaction 实现串到下一条
        vi.mocked(dataSource.transaction).mockReset()
        vi.mocked(isServerlessEnvironment).mockReturnValue(false)
        // @ts-expect-error test-internal
        pvCache.redis = null
        await pvCache.clear()
    })

    function installRedisWithBuffers() {
        const redis = new Redis()
        vi.mocked(redis.exists).mockResolvedValue(1)
        vi.mocked(redis.smembers).mockResolvedValue(['2026-06-01T10:00:00.000Z|post-redis'])
        vi.mocked(redis.getset).mockResolvedValue('10')
        // @ts-expect-error test-internal
        pvCache.redis = redis
        return redis
    }

    afterEach(() => {
        // @ts-expect-error test-internal
        pvCache.redis = null
    })

    it('captures Redis buckets, persists them and clamps negative remainders to zero', async () => {
        const redis = installRedisWithBuffers()
        vi.mocked(redis.decrby).mockResolvedValue(-3)
        const repos = installTransaction()

        await pvCache.flush()

        expect(redis.rename).toHaveBeenCalledWith('momei:pv:pending_hourly_keys', 'momei:pv:pending_hourly_keys:processing')
        expect(redis.getset).toHaveBeenCalledWith('momei:pv:buf:2026-06-01T10:00:00.000Z|post-redis', '0')
        expect(repos.postRepo.increment).toHaveBeenCalledWith({ id: 'post-redis' }, 'views', 10)
        expect(redis.decrby).toHaveBeenCalledWith('momei:pv:post:post-redis', 10)
        expect(redis.set).toHaveBeenCalledWith('momei:pv:post:post-redis', '0')
        expect(redis.del).toHaveBeenCalledWith('momei:pv:pending_hourly_keys:processing')
    })

    it('logs but does not fail the flush when the Redis cleanup throws', async () => {
        const redis = installRedisWithBuffers()
        vi.mocked(redis.decrby).mockRejectedValue(new Error('cleanup exploded'))
        installTransaction()

        await expect(pvCache.flush()).resolves.toBeUndefined()

        expect(vi.mocked(logger.error)).toHaveBeenCalledWith(
            '[PVCache] Redis cleanup after successful flush failed:',
            expect.objectContaining({ module: 'PVCache' }),
        )
    })

    it('restores captured Redis buckets when the transaction fails', async () => {
        const redis = installRedisWithBuffers()
        vi.mocked(dataSource.transaction).mockRejectedValue(new Error('transaction aborted'))

        await expect(pvCache.flush()).resolves.toBeUndefined()

        expect(redis.incrby).toHaveBeenCalledWith('momei:pv:buf:2026-06-01T10:00:00.000Z|post-redis', 10)
        expect(redis.sadd).toHaveBeenCalledWith('momei:pv:pending_hourly_keys', '2026-06-01T10:00:00.000Z|post-redis')
        expect(vi.mocked(logger.error)).toHaveBeenCalledWith(
            '[PVCache] Critical error during flush:',
            expect.objectContaining({ module: 'PVCache' }),
        )
    })

    it('logs a restore failure without rethrowing', async () => {
        const redis = installRedisWithBuffers()
        vi.mocked(redis.incrby).mockRejectedValue(new Error('redis down'))
        vi.mocked(dataSource.transaction).mockRejectedValue(new Error('transaction aborted'))

        await expect(pvCache.flush()).resolves.toBeUndefined()

        expect(vi.mocked(logger.error)).toHaveBeenCalledWith(
            '[PVCache] Failed to restore Redis buckets after flush error:',
            expect.objectContaining({ module: 'PVCache' }),
        )
    })
})

