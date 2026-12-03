import { describe, expect, it, vi } from 'vitest'

vi.mock('@/server/database', () => ({
    dataSource: {
        getRepository: vi.fn(),
    },
}))

import {
    normalizeAIAdminTaskDetailItem,
    normalizeAIAdminTaskListItem,
} from './task-detail'

describe('task-detail normalizers', () => {
    it('normalizes a complete list item', () => {
        const item = normalizeAIAdminTaskListItem({
            id: 'task-1',
            category: 'text',
            type: 'summary',
            status: 'completed',
            provider: 'openai',
            model: 'gpt-4o-mini',
            estimatedCost: '12',
            actualCost: 8,
            estimatedQuotaUnits: null,
            quotaUnits: '3',
            chargeStatus: 'charged',
            failureStage: null,
            durationMs: '1500',
            createdAt: '2026-12-03T00:00:00.000Z',
            startedAt: null,
            completedAt: '2026-12-03T00:01:00.000Z',
            userId: 'user-1',
            user_name: 'Tester',
            user_email: null,
            user_image: 'avatar.png',
        })

        expect(item.id).toBe('task-1')
        expect(item.estimatedCost).toBe(12)
        expect(item.actualCost).toBe(8)
        expect(item.estimatedQuotaUnits).toBe(0)
        expect(item.quotaUnits).toBe(3)
        expect(item.durationMs).toBe(1500)
        expect(item.startedAt).toBeNull()
        expect(item.user_name).toBe('Tester')
        expect(item.user_email).toBeNull()
    })

    it('falls back for an empty list item', () => {
        const item = normalizeAIAdminTaskListItem({})

        expect(item.id).toBe('')
        expect(item.category).toBeNull()
        expect(item.provider).toBeNull()
        expect(item.model).toBeNull()
        expect(item.chargeStatus).toBeNull()
        expect(item.failureStage).toBeNull()
        expect(item.startedAt).toBeNull()
        expect(item.completedAt).toBeNull()
        expect(item.userId).toBe('')
        expect(item.user_name).toBeNull()
        expect(item.user_email).toBeNull()
        expect(item.user_image).toBeNull()
    })

    it('normalizes a complete detail item and preserves optional payloads', () => {
        const detail = normalizeAIAdminTaskDetailItem({
            id: 'task-2',
            type: 'translation',
            status: 'failed',
            error: 'boom',
            usageSnapshot: { tokens: 10 },
            payload: { text: 'hello' },
            result: { text: '你好' },
            audioDuration: '3.5',
            audioSize: null,
            textLength: 120,
            language: 'zh-CN',
        })

        expect(detail.error).toBe('boom')
        expect(detail.usageSnapshot).toEqual({ tokens: 10 })
        expect(detail.payload).toEqual({ text: 'hello' })
        expect(detail.audioDuration).toBe(3.5)
        expect(detail.audioSize).toBe(0)
        expect(detail.textLength).toBe(120)
        expect(detail.language).toBe('zh-CN')
    })

    it('normalizes an empty detail item', () => {
        const detail = normalizeAIAdminTaskDetailItem({})

        expect(detail.usageSnapshot).toBeNull()
        expect(detail.payload).toBeNull()
        expect(detail.result).toBeNull()
        expect(detail.error).toBeNull()
        expect(detail.audioDuration).toBe(0)
        expect(detail.audioSize).toBe(0)
        expect(detail.textLength).toBe(0)
        expect(detail.language).toBeNull()
    })
})
