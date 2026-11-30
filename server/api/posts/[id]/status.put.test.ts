import { beforeEach, describe, expect, it, vi } from 'vitest'

const { requireAdminOrAuthor, postRepo } = vi.hoisted(() => ({
    requireAdminOrAuthor: vi.fn(),
    postRepo: {
        findOne: vi.fn(),
        save: vi.fn((post: unknown) => Promise.resolve(post)),
    },
}))

vi.mock('@/server/database', () => ({
    dataSource: {
        getRepository: vi.fn(() => postRepo),
    },
}))

vi.mock('@/server/utils/permission', () => ({
    requireAdminOrAuthor,
}))

vi.stubGlobal('getRouterParam', vi.fn(() => 'post-1'))
vi.stubGlobal('createError', vi.fn((options: { statusCode?: number, statusMessage?: string }) => Object.assign(new Error(options.statusMessage), options)))
vi.stubGlobal('readValidatedBody', vi.fn(async (_event: unknown, parse: (value: unknown) => unknown) => parse({ status: 'scheduled' })))

import handler from './status.put'

describe('PUT /api/posts/:id/status', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('moves author scheduled requests to pending review', async () => {
        requireAdminOrAuthor.mockResolvedValue({
            user: { id: 'author-1', role: 'author' },
        })
        postRepo.findOne.mockResolvedValue({
            id: 'post-1',
            authorId: 'author-1',
            status: 'draft',
        })

        const result = await handler({} as never)

        expect(result.data.status).toBe('pending')
        expect(postRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'pending' }))
    })

    it('keeps admin scheduled requests unchanged', async () => {
        requireAdminOrAuthor.mockResolvedValue({
            user: { id: 'admin-1', role: 'admin' },
        })
        postRepo.findOne.mockResolvedValue({
            id: 'post-1',
            authorId: 'author-1',
            status: 'draft',
        })

        const result = await handler({} as never)

        expect(result.data.status).toBe('scheduled')
    })
})
