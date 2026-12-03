import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => {
    const queryBuilder = {
        addSelect: vi.fn(),
        andWhere: vi.fn(),
        getRawOne: vi.fn(),
        leftJoin: vi.fn(),
        select: vi.fn(),
        where: vi.fn(),
    }
    for (const method of ['addSelect', 'andWhere', 'leftJoin', 'select', 'where'] as const) {
        queryBuilder[method].mockReturnValue(queryBuilder)
    }
    return {
        queryBuilder,
        getRepository: vi.fn(() => ({ createQueryBuilder: () => queryBuilder })),
    }
})

vi.mock('@/server/database', () => ({
    dataSource: { getRepository: mocks.getRepository },
}))

import { getAITaskDetail } from './task-detail'

describe('getAITaskDetail', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mocks.queryBuilder.getRawOne.mockReset()
    })

    it('returns a normalized detail for an admin', async () => {
        mocks.queryBuilder.getRawOne.mockResolvedValueOnce({ id: 'task-1', status: 'completed' })

        const detail = await getAITaskDetail('task-1', 'admin-1', { isAdmin: true })

        expect(detail.id).toBe('task-1')
        expect(mocks.queryBuilder.where).toHaveBeenCalledWith('task.id = :taskId', { taskId: 'task-1' })
        expect(mocks.queryBuilder.andWhere).not.toHaveBeenCalled()
    })

    it('binds the current user for non-admin access', async () => {
        mocks.queryBuilder.getRawOne.mockResolvedValueOnce({ id: 'task-2', status: 'failed' })

        const detail = await getAITaskDetail('task-2', 'user-1')

        expect(detail.id).toBe('task-2')
        expect(mocks.queryBuilder.andWhere).toHaveBeenCalledWith('task.userId = :userId', { userId: 'user-1' })
    })

    it('throws 404 when the task is missing', async () => {
        mocks.queryBuilder.getRawOne.mockResolvedValueOnce(null)

        await expect(getAITaskDetail('missing', 'user-1')).rejects.toMatchObject({ statusCode: 404 })
    })
})
