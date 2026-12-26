import { beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '@/server/api/admin/creator-stats.get'
import { dataSource } from '@/server/database'
import { requireAdminOrAuthor } from '@/server/utils/permission'
import {
    buildCreatorStats,
    resolveDistributionChannelEnabled,
} from '@/server/utils/creator-stats'

vi.mock('@/server/database', () => ({
    dataSource: {
        getRepository: vi.fn(),
    },
}))

vi.mock('@/server/utils/permission', () => ({
    requireAdminOrAuthor: vi.fn(),
}))

vi.mock('@/server/utils/creator-stats', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@/server/utils/creator-stats')>()

    return {
        ...actual,
        buildCreatorStats: vi.fn(),
        resolveDistributionChannelEnabled: vi.fn(),
    }
})

interface QueryBuilderMock {
    select: ReturnType<typeof vi.fn>
    addSelect: ReturnType<typeof vi.fn>
    where: ReturnType<typeof vi.fn>
    andWhere: ReturnType<typeof vi.fn>
    groupBy: ReturnType<typeof vi.fn>
    orderBy: ReturnType<typeof vi.fn>
    getRawOne: ReturnType<typeof vi.fn>
    getRawMany: ReturnType<typeof vi.fn>
    getMany: ReturnType<typeof vi.fn>
}

function createRawQueryBuilder(rows: unknown[]): QueryBuilderMock {
    const queryBuilder: QueryBuilderMock = {
        select: vi.fn(),
        addSelect: vi.fn(),
        where: vi.fn(),
        andWhere: vi.fn(),
        groupBy: vi.fn(),
        orderBy: vi.fn(),
        getRawOne: vi.fn().mockResolvedValue(null),
        getRawMany: vi.fn().mockResolvedValue(rows),
        getMany: vi.fn().mockResolvedValue(rows),
    }

    for (const key of Object.keys(queryBuilder) as (keyof QueryBuilderMock)[]) {
        const fn = queryBuilder[key]
        if (key !== 'getRawOne' && key !== 'getRawMany' && key !== 'getMany') {
            fn.mockReturnValue(queryBuilder)
        }
    }

    return queryBuilder
}

function mockSession(role: string, id = `${role}-1`) {
    vi.mocked(requireAdminOrAuthor).mockResolvedValue({
        user: { id, role },
    } as any)
}

function mockRepo(...qbs: QueryBuilderMock[]) {
    const mockCreateQueryBuilder = vi.fn()
    for (const qb of qbs) {
        mockCreateQueryBuilder.mockReturnValueOnce(qb)
    }
    vi.mocked(dataSource).getRepository.mockReturnValue({ createQueryBuilder: mockCreateQueryBuilder } as any)
}

describe('GET /api/admin/creator-stats', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        ;(dataSource as unknown as { options?: { type?: string } }).options = { type: 'better-sqlite3' }
        vi.stubGlobal('getQuery', vi.fn((event: { query?: unknown }) => event.query || {}))

        vi.mocked(buildCreatorStats).mockReturnValue({
            range: 30,
            aggregationGranularity: 'week' as const,
            timezone: 'UTC',
            publishing: { totalPublished: 0, draftCount: 0, trend: [] },
            distribution: { wechatsync: null, hexoRepositorySync: null },
            generatedAt: new Date().toISOString(),
        })

        vi.mocked(resolveDistributionChannelEnabled).mockResolvedValue({
            wechatsync: true,
            hexoRepositorySync: false,
        })
    })

    it('returns empty stats for author with no posts', async () => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '0' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        const event = { query: {} } as any as Parameters<typeof handler>[0]
        const result = await handler(event)

        expect(result.publishing.totalPublished).toBe(0)
        expect(result.publishing.draftCount).toBe(0)
        expect(result.publishing.trend).toEqual([])
    })

    it('includes authorId filter for author role', async () => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '5' }])
        const draftCountQb = createRawQueryBuilder([{ count: '1' }])
        const trendQb = createRawQueryBuilder([{ periodStart: '2026-05-04', count: '3' }])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: {} } as any as Parameters<typeof handler>[0])

        expect(publishedCountQb.andWhere).toHaveBeenCalledWith(
            'post.authorId = :authorId',
            { authorId: 'author-1' },
        )
        expect(draftCountQb.andWhere).toHaveBeenCalledWith(
            'post.authorId = :authorId',
            { authorId: 'author-1' },
        )
    })

    it('admin can see all posts without authorId filter', async () => {
        mockSession('admin')
        const publishedCountQb = createRawQueryBuilder([{ count: '10' }])
        const draftCountQb = createRawQueryBuilder([{ count: '3' }])
        const trendQb = createRawQueryBuilder([{ periodStart: '2026-05-04', count: '5' }])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: {} } as any as Parameters<typeof handler>[0])

        const calls = vi.mocked(publishedCountQb).andWhere.mock.calls
        const authorIdCalls = calls.filter((call: unknown[]) =>
            typeof call[0] === 'string' && call[0].includes('authorId'),
        )
        expect(authorIdCalls.length).toBe(0)
    })

    it('admin can filter by specific authorId', async () => {
        mockSession('admin')
        const publishedCountQb = createRawQueryBuilder([{ count: '3' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: { authorId: '11111111-1111-4111-8111-111111111111' } } as any as Parameters<typeof handler>[0])

        expect(publishedCountQb.andWhere).toHaveBeenCalledWith(
            'post.authorId = :authorId',
            { authorId: '11111111-1111-4111-8111-111111111111' },
        )
    })

    it('author role ignores authorId query param', async () => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '5' }])
        const draftCountQb = createRawQueryBuilder([{ count: '1' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: { authorId: '99999999-9999-4999-8999-999999999999' } } as any as Parameters<typeof handler>[0])

        expect(publishedCountQb.andWhere).toHaveBeenCalledWith(
            'post.authorId = :authorId',
            { authorId: 'author-1' },
        )
    })

    it('returns correct stats for structured response', async () => {
        mockSession('author')

        vi.mocked(buildCreatorStats).mockReturnValue({
            range: 30,
            aggregationGranularity: 'week' as const,
            timezone: 'Asia/Shanghai',
            publishing: {
                totalPublished: 12,
                draftCount: 4,
                trend: [
                    { periodStart: '2026-04-27', count: 3 },
                    { periodStart: '2026-05-04', count: 5 },
                ],
            },
            distribution: {
                wechatsync: {
                    enabled: true,
                    overallSuccessRate: 0.8,
                    trend: [
                        { periodStart: '2026-05-04', total: 5, succeeded: 4, failed: 1 },
                    ],
                },
                hexoRepositorySync: null,
            },
            generatedAt: '2026-05-03T10:00:00.000Z',
        })

        const publishedCountQb = createRawQueryBuilder([{ count: '12' }])
        const draftCountQb = createRawQueryBuilder([{ count: '4' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        const result = await handler({ query: { range: '30', timezone: 'Asia/Shanghai' } } as any as Parameters<typeof handler>[0])

        expect(result.range).toBe(30)
        expect(result.publishing.totalPublished).toBe(12)
        expect(result.publishing.draftCount).toBe(4)
        expect(result.publishing.trend.length).toBe(2)
        expect(result.distribution.wechatsync).not.toBeNull()
        expect(result.distribution.wechatsync!.overallSuccessRate).toBe(0.8)
        expect(result.distribution.hexoRepositorySync).toBeNull()
    })

    it('applies date window filter on publishing trend query', async () => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '0' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: { range: '7' } } as any as Parameters<typeof handler>[0])

        // Trend query must have a date window filter
        expect(trendQb.andWhere).toHaveBeenCalledWith(
            'post.publishedAt >= :windowStart',
            expect.objectContaining({ windowStart: expect.any(Date) }),
        )
    })

    it('returns daily granularity for 7-day range', async () => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '0' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        vi.mocked(buildCreatorStats).mockReturnValue({
            range: 7,
            aggregationGranularity: 'day',
            timezone: 'UTC',
            publishing: { totalPublished: 0, draftCount: 0, trend: [] },
            distribution: { wechatsync: null, hexoRepositorySync: null },
            generatedAt: new Date().toISOString(),
        })

        const result = await handler({ query: { range: '7' } } as any as Parameters<typeof handler>[0])
        expect(result.aggregationGranularity).toBe('day')
    })

    it.each([
        ['7', 'DATE(post.publishedAt)'],
        ['30', 'DATE(post.publishedAt, \'weekday 0\', \'-6 days\')'],
        ['90', 'strftime(\'%Y-%m-01\', post.publishedAt)'],
    ])('uses SQLite-compatible period expression for range %s', async (range, expectedExpression) => {
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '0' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: { range } } as any as Parameters<typeof handler>[0])

        expect(trendQb.select).toHaveBeenCalledWith(expectedExpression, 'periodStart')
        expect(trendQb.groupBy).toHaveBeenCalledWith(expectedExpression)
    })

    it('returns null for disabled distribution channels', async () => {
        vi.mocked(resolveDistributionChannelEnabled).mockResolvedValue({
            wechatsync: false,
            hexoRepositorySync: false,
        })
        mockSession('author')
        const publishedCountQb = createRawQueryBuilder([{ count: '3' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        vi.mocked(buildCreatorStats).mockReturnValue({
            range: 30,
            aggregationGranularity: 'week',
            timezone: 'UTC',
            publishing: { totalPublished: 3, draftCount: 0, trend: [] },
            distribution: { wechatsync: null, hexoRepositorySync: null },
            generatedAt: new Date().toISOString(),
        })

        const result = await handler({ query: {} } as any as Parameters<typeof handler>[0])
        expect(result.distribution.wechatsync).toBeNull()
        expect(result.distribution.hexoRepositorySync).toBeNull()
    })

    it('buckets distribution events by ISO week and skips posts without integration metadata', async () => {
        mockSession('author')

        const recentSuccess = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        const recentFailure = new Date(Date.now() - 40 * 24 * 60 * 60 * 1000)
        const staleEvent = new Date(Date.now() - 400 * 24 * 60 * 60 * 1000)

        const publishedCountQb = createRawQueryBuilder([{ count: '2' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([
            {
                id: 'post-1',
                metadata: {
                    integration: {
                        distribution: {
                            channels: {
                                wechatsync: {
                                    lastSuccessAt: recentSuccess.toISOString(),
                                    lastFailureAt: recentFailure.toISOString(),
                                },
                            },
                        },
                        hexoRepositorySync: {
                            lastSyncedAt: recentSuccess.toISOString(),
                            lastFailureAt: staleEvent.toISOString(),
                        },
                    },
                },
            },
            { id: 'post-2', metadata: null },
            { id: 'post-3', metadata: { integration: {} } },
        ])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: {} } as any as Parameters<typeof handler>[0])

        const options = vi.mocked(buildCreatorStats).mock.calls[0]![0] as {
            distributionRawRows: {
                weekStart: Date
                wechatsyncSuccess: number
                wechatsyncFail: number
                hexoSuccess: number
                hexoFail: number
            }[]
        }
        const rows = options.distributionRawRows

        expect(rows).toHaveLength(2)
        expect(rows[0]!.weekStart.getTime()).toBeLessThanOrEqual(rows[1]!.weekStart.getTime())

        const successBucket = rows.find((row) => row.weekStart.getTime() === getMondayStart(recentSuccess).getTime())
        expect(successBucket).toEqual({
            weekStart: getMondayStart(recentSuccess),
            wechatsyncSuccess: 1,
            wechatsyncFail: 0,
            hexoSuccess: 1,
            hexoFail: 0,
        })

        const failureBucket = rows.find((row) => row.weekStart.getTime() === getMondayStart(recentFailure).getTime())
        expect(failureBucket).toEqual({
            weekStart: getMondayStart(recentFailure),
            wechatsyncSuccess: 0,
            wechatsyncFail: 1,
            hexoSuccess: 0,
            hexoFail: 0,
        })

        // 超出分发窗口的旧事件不得进桶
        expect(rows.some((row) => row.hexoFail > 0)).toBe(false)
    })

    it('accumulates multiple events inside the same week bucket', async () => {
        mockSession('admin')

        // 固定到上周本地周一 10:00 / 11:00，避免 now-3d 在周日窗口跨周导致的抖动
        const first = localMondayHoursAgo(7, 10)
        const second = localMondayHoursAgo(7, 11)

        const publishedCountQb = createRawQueryBuilder([{ count: '2' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        const trendQb = createRawQueryBuilder([])
        const distQb = createRawQueryBuilder([
            { id: 'post-a', metadata: { integration: { distribution: { channels: { wechatsync: { lastSuccessAt: first.toISOString() } } } } } },
            { id: 'post-b', metadata: { integration: { distribution: { channels: { wechatsync: { lastSuccessAt: second.toISOString() } } } } } },
        ])
        mockRepo(publishedCountQb, draftCountQb, trendQb, distQb)

        await handler({ query: {} } as any as Parameters<typeof handler>[0])

        const options = vi.mocked(buildCreatorStats).mock.calls[0]![0] as {
            distributionRawRows: { wechatsyncSuccess: number }[]
        }

        expect(options.distributionRawRows).toHaveLength(1)
        expect(options.distributionRawRows[0]!.wechatsyncSuccess).toBe(2)
    })

    it('fails loudly when the database type is not configured', async () => {
        mockSession('author')
        ;(dataSource as unknown as { options?: { type?: string } }).options = undefined

        const publishedCountQb = createRawQueryBuilder([{ count: '0' }])
        const draftCountQb = createRawQueryBuilder([{ count: '0' }])
        mockRepo(publishedCountQb, draftCountQb)

        await expect(handler({ query: {} } as any as Parameters<typeof handler>[0]))
            .rejects.toMatchObject({ statusCode: 500, statusMessage: 'Database type is not configured' })
    })

    it('rejects unsupported range values before querying', async () => {
        mockSession('author')

        await expect(handler({ query: { range: '14' } } as any as Parameters<typeof handler>[0]))
            .rejects.toThrow()
        expect(vi.mocked(dataSource).getRepository.mock.calls).toHaveLength(0)
    })
})

function localMondayHoursAgo(daysAgo: number, hour: number): Date {
    const base = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
    const day = base.getDay()
    base.setDate(base.getDate() - (day === 0 ? 6 : day - 1))
    base.setHours(hour, 0, 0, 0)
    return base
}

function getMondayStart(value: Date): Date {
    const day = value.getDay()
    const offset = day === 0 ? 6 : day - 1
    const monday = new Date(value)
    monday.setHours(0, 0, 0, 0)
    monday.setDate(monday.getDate() - offset)
    // 生产实现先 format('YYYY-MM-DD') 再构造 Date，UTC 零点解析
    return new Date(`${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}T00:00:00.000Z`)
}
