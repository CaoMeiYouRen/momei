import { beforeEach, describe, expect, it, vi } from 'vitest'
import { evaluateAIUsageAlerts } from './usage-alerts'
import { dataSource } from '@/server/database'
import { getSetting } from '@/server/services/setting'
import { AITask } from '@/server/entities/ai-task'
import { User } from '@/server/entities/user'

vi.mock('@/server/database', () => ({
    dataSource: {
        isInitialized: true,
        getRepository: vi.fn(),
    },
}))

vi.mock('@/server/services/setting', () => ({
    getSetting: vi.fn(),
}))

describe('evaluateAIUsageAlerts', () => {
    const mockTaskRepo = {
        find: vi.fn(),
    }

    const mockUserRepo = {
        find: vi.fn(),
        findOne: vi.fn(),
    }

    beforeEach(() => {
        vi.clearAllMocks()
        mockUserRepo.findOne.mockResolvedValue(null)
        vi.mocked(dataSource.getRepository).mockImplementation((entity: unknown) => {
            if (entity === AITask) {
                return mockTaskRepo as never
            }

            if (entity === User) {
                return mockUserRepo as never
            }

            throw new Error('Unknown repository')
        })
    })

    it('emits quota and cost alerts using the highest triggered threshold', async () => {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)

            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve(JSON.stringify({
                    quotaUsageRatios: [0.5, 0.8, 1],
                    costUsageRatios: [0.8, 1],
                    failureBurst: {
                        enabled: false,
                    },
                }))
            }

            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve('true')
            }

            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve(JSON.stringify([
                    {
                        subjectType: 'global',
                        subjectValue: 'default',
                        scope: 'all',
                        period: 'day',
                        maxQuotaUnits: 20,
                        maxActualCost: 10,
                        enabled: true,
                    },
                ]))
            }

            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })

        mockTaskRepo.find.mockResolvedValue([
            {
                userId: 'user-1',
                category: 'text',
                type: 'summarize',
                status: 'completed',
                quotaUnits: 18,
                estimatedQuotaUnits: 18,
                actualCost: 9,
                estimatedCost: 9,
                createdAt: new Date('2026-03-08T09:00:00.000Z'),
            },
        ])
        mockUserRepo.find.mockResolvedValue([
            {
                id: 'user-1',
                name: 'Author',
                role: 'author',
            },
        ])

        const alerts = await evaluateAIUsageAlerts({
            now: new Date('2026-03-08T10:00:00.000Z'),
        })

        expect(alerts).toEqual(expect.arrayContaining([
            expect.objectContaining({
                kind: 'quota_usage',
                severity: 'warning',
                threshold: 0.8,
                usedValue: 18,
                limitValue: 20,
            }),
            expect.objectContaining({
                kind: 'cost_usage',
                severity: 'warning',
                threshold: 0.8,
                usedValue: 9,
                limitValue: 10,
            }),
        ]))
        expect(alerts.some((alert) => alert.kind === 'quota_usage' && alert.threshold === 0.5)).toBe(false)
    })

    it('emits failure burst alerts for configured high-cost categories', async () => {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)

            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve(JSON.stringify({
                    quotaUsageRatios: [0.8],
                    costUsageRatios: [1],
                    failureBurst: {
                        enabled: true,
                        windowMinutes: 10,
                        maxFailures: 2,
                        categories: ['image'],
                    },
                }))
            }

            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve('false')
            }

            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve('[]')
            }

            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })

        mockTaskRepo.find.mockResolvedValue([
            {
                userId: 'user-2',
                category: 'image',
                type: 'image_generation',
                status: 'failed',
                quotaUnits: 0,
                estimatedQuotaUnits: 0,
                actualCost: 0,
                estimatedCost: 0,
                createdAt: new Date('2026-03-08T09:52:00.000Z'),
            },
            {
                userId: 'user-2',
                category: 'image',
                type: 'image_generation',
                status: 'failed',
                quotaUnits: 0,
                estimatedQuotaUnits: 0,
                actualCost: 0,
                estimatedCost: 0,
                createdAt: new Date('2026-03-08T09:58:00.000Z'),
            },
        ])
        mockUserRepo.find.mockResolvedValue([
            {
                id: 'user-2',
                name: 'Low Trust User',
                role: 'user',
            },
        ])

        const alerts = await evaluateAIUsageAlerts({
            now: new Date('2026-03-08T10:00:00.000Z'),
        })

        expect(alerts).toEqual([
            expect.objectContaining({
                kind: 'failure_burst',
                scope: 'image',
                subjectValue: 'user-2',
                failureCount: 2,
                limitValue: 2,
            }),
        ])
    })

    it('falls back to defaults when threshold settings are invalid JSON', async () => {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)

            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve('{invalid')
            }

            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve('false')
            }

            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve('[]')
            }

            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })
        mockTaskRepo.find.mockResolvedValue([])

        const alerts = await evaluateAIUsageAlerts({
            now: new Date('2026-03-08T10:00:00.000Z'),
        })

        expect(alerts).toEqual([])
    })

    it('treats invalid quota policy JSON as an empty policy set', async () => {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)

            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve(JSON.stringify({
                    quotaUsageRatios: [0.8],
                    costUsageRatios: [0.8],
                    failureBurst: { enabled: false },
                }))
            }

            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve('true')
            }

            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve('{invalid')
            }

            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })
        mockTaskRepo.find.mockResolvedValue([])

        const alerts = await evaluateAIUsageAlerts({
            now: new Date('2026-03-08T10:00:00.000Z'),
        })

        expect(alerts).toEqual([])
    })

    it('ignores failure bursts outside the configured window', async () => {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)

            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve(JSON.stringify({
                    quotaUsageRatios: [0.8],
                    costUsageRatios: [0.8],
                    failureBurst: {
                        enabled: true,
                        windowMinutes: 5,
                        maxFailures: 2,
                        categories: ['image'],
                    },
                }))
            }

            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve('false')
            }

            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve('[]')
            }

            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })
        mockTaskRepo.find.mockResolvedValue([
            {
                userId: 'user-3',
                category: 'image',
                type: 'image_generation',
                status: 'failed',
                quotaUnits: 0,
                estimatedQuotaUnits: 0,
                actualCost: 0,
                estimatedCost: 0,
                createdAt: new Date('2026-03-08T09:40:00.000Z'),
            },
            {
                userId: 'user-3',
                category: 'image',
                type: 'image_generation',
                status: 'failed',
                quotaUnits: 0,
                estimatedQuotaUnits: 0,
                actualCost: 0,
                estimatedCost: 0,
                createdAt: new Date('2026-03-08T09:42:00.000Z'),
            },
        ])
        mockUserRepo.find.mockResolvedValue([])

        const alerts = await evaluateAIUsageAlerts({
            now: new Date('2026-03-08T10:00:00.000Z'),
        })

        expect(alerts).toEqual([])
    })

    function mockSettings(thresholds: unknown, quotaPolicies = '[]', quotaEnabled = 'false') {
        vi.mocked(getSetting).mockImplementation((key: string, defaultValue?: unknown) => {
            const settingKey = String(key)
            if (settingKey === 'ai_alert_thresholds') {
                return Promise.resolve(typeof thresholds === 'string' ? thresholds : JSON.stringify(thresholds))
            }
            if (settingKey === 'ai_quota_enabled') {
                return Promise.resolve(quotaEnabled)
            }
            if (settingKey === 'ai_quota_policies') {
                return Promise.resolve(quotaPolicies)
            }
            return Promise.resolve(typeof defaultValue === 'string' ? defaultValue : '')
        })
    }

    function failedTask(overrides: Record<string, unknown> = {}) {
        return {
            userId: 'user-3',
            category: 'image',
            type: 'image_generation',
            status: 'failed',
            quotaUnits: 0,
            estimatedQuotaUnits: 0,
            actualCost: 0,
            estimatedCost: 0,
            createdAt: new Date('2026-03-08T09:58:00.000Z'),
            ...overrides,
        }
    }

    it('returns no alerts when alerting is disabled in settings', async () => {
        mockSettings({ enabled: false })

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toEqual([])
        expect(mockTaskRepo.find).not.toHaveBeenCalled()
    })

    it('returns no alerts when there are no recent tasks', async () => {
        mockSettings({ failureBurst: { enabled: true } })
        mockTaskRepo.find.mockResolvedValue([])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toEqual([])
    })

    it('escalates failure bursts to critical at twice the configured maximum', async () => {
        mockSettings({
            failureBurst: { enabled: true, windowMinutes: 10, maxFailures: 2, categories: ['all'] },
            maxAlerts: 5,
        })
        mockTaskRepo.find.mockResolvedValue([
            failedTask({ createdAt: new Date('2026-03-08T09:55:00.000Z') }),
            failedTask({ createdAt: new Date('2026-03-08T09:56:00.000Z') }),
            failedTask({ createdAt: new Date('2026-03-08T09:57:00.000Z') }),
            failedTask({ createdAt: new Date('2026-03-08T09:58:00.000Z') }),
        ])
        mockUserRepo.find.mockResolvedValue([{ id: 'user-3', name: 'Burst User', role: 'user' }])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toHaveLength(1)
        expect(alerts[0]).toMatchObject({
            kind: 'failure_burst',
            severity: 'critical',
            failureCount: 4,
            subjectName: 'Burst User',
        })
    })

    it('skips failure alerts when the burst window is disabled', async () => {
        mockSettings({
            failureBurst: { enabled: false },
            quotaUsageRatios: [],
            costUsageRatios: [],
        })
        mockTaskRepo.find.mockResolvedValue([failedTask(), failedTask()])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toEqual([])
    })

    it('ignores failed tasks from categories outside the configured selection', async () => {
        mockSettings({
            failureBurst: { enabled: true, windowMinutes: 10, maxFailures: 2, categories: ['image'] },
        })
        mockTaskRepo.find.mockResolvedValue([
            failedTask({ category: 'text', type: 'text_completion' }),
            failedTask({ category: 'text', type: 'text_completion' }),
        ])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toEqual([])
    })

    it('caps the returned alerts at maxAlerts', async () => {
        mockSettings({
            failureBurst: { enabled: true, windowMinutes: 10, maxFailures: 2, categories: ['all'] },
            maxAlerts: 1,
        })
        mockTaskRepo.find.mockResolvedValue([
            failedTask({ userId: 'user-a', category: 'image' }),
            failedTask({ userId: 'user-a', category: 'image' }),
            failedTask({ userId: 'user-b', category: 'asr' }),
            failedTask({ userId: 'user-b', category: 'asr' }),
        ])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toHaveLength(1)
    })

    it('emits an info alert at the lowest triggered quota threshold', async () => {
        mockSettings({
            quotaUsageRatios: [0.5],
            costUsageRatios: [],
            failureBurst: { enabled: false },
        }, JSON.stringify([
            {
                subjectType: 'global',
                subjectValue: 'default',
                scope: 'all',
                period: 'day',
                maxQuotaUnits: 10,
                enabled: true,
            },
        ]), 'true')
        mockTaskRepo.find.mockResolvedValue([
            {
                userId: 'user-4',
                category: 'text',
                type: 'text_completion',
                status: 'succeeded',
                quotaUnits: 6,
                estimatedQuotaUnits: 6,
                actualCost: 0,
                estimatedCost: 0,
                createdAt: new Date('2026-03-08T09:30:00.000Z'),
            },
        ])
        mockUserRepo.find.mockResolvedValue([{ id: 'user-4', name: 'Quota User', role: 'user' }])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toHaveLength(1)
        expect(alerts[0]).toMatchObject({
            kind: 'quota_usage',
            severity: 'info',
            threshold: 0.5,
            limitValue: 10,
            usedValue: 6,
        })
    })


    it('emits cost alerts when actual cost exceeds the configured limit', async () => {
        mockSettings({
            quotaUsageRatios: [1],
            costUsageRatios: [1],
            failureBurst: { enabled: false },
            maxAlerts: 10,
        }, JSON.stringify([
            {
                subjectType: 'global',
                subjectValue: 'default',
                scope: 'all',
                period: 'day',
                maxQuotaUnits: 10,
                maxActualCost: 1,
                enabled: true,
            },
        ]), 'true')
        mockTaskRepo.find.mockResolvedValue([
            {
                userId: 'user-6',
                category: 'text',
                type: 'text_completion',
                status: 'succeeded',
                quotaUnits: 5,
                estimatedQuotaUnits: 5,
                actualCost: 3,
                estimatedCost: 3,
                createdAt: new Date('2026-03-08T09:30:00.000Z'),
            },
        ])
        mockUserRepo.find.mockResolvedValue([{ id: 'user-6', name: 'Cost User', role: 'user' }])

        const alerts = await evaluateAIUsageAlerts({ now: new Date('2026-03-08T10:00:00.000Z') })

        expect(alerts).toHaveLength(1)
        expect(alerts[0]).toMatchObject({ kind: 'cost_usage', severity: 'critical', limitValue: 1 })
    })
})
