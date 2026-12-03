import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
    requireAdmin: vi.fn(),
    updateAgreementContent: vi.fn(),
}))

vi.mock('@/server/utils/permission', () => ({
    requireAdmin: mocks.requireAdmin,
}))

vi.mock('@/server/services/agreement', () => ({
    updateAgreementContent: mocks.updateAgreementContent,
}))

describe('PUT /api/admin/agreements/[id]', () => {
    let handler: (event: unknown) => Promise<unknown>

    beforeEach(async () => {
        vi.clearAllMocks()
        vi.resetModules()
        const module = await import('@/server/api/admin/agreements/[id].put')
        handler = module.default as unknown as typeof handler
        mocks.requireAdmin.mockResolvedValue({ user: { id: 'admin-1' } })
        vi.stubGlobal('getValidatedRouterParams', async () => ({ id: 'agreement-1' }))
        vi.stubGlobal('readValidatedBody', async (_event: unknown, parser: (body: unknown) => unknown) => parser({ content: 'updated' }))
    })

    it('returns the updated agreement', async () => {
        mocks.updateAgreementContent.mockResolvedValueOnce({ id: 'agreement-1', content: 'updated' })

        const response = await handler({}) as { code: number, data: unknown }
        expect(response).toMatchObject({ code: 200, data: { id: 'agreement-1', content: 'updated' } })
    })

    it('returns 400 when the service throws a validation error list', async () => {
        mocks.updateAgreementContent.mockRejectedValueOnce({ errors: [{ message: 'invalid content' }] })

        await expect(handler({})).rejects.toMatchObject({ statusCode: 400, statusMessage: 'invalid content' })
    })

    it('returns 403 for protected agreements', async () => {
        mocks.updateAgreementContent.mockRejectedValueOnce(new Error('Cannot modify system agreement'))

        await expect(handler({})).rejects.toMatchObject({ statusCode: 403, statusMessage: 'Cannot modify system agreement' })
    })

    it('returns 403 when the agreement is missing', async () => {
        mocks.updateAgreementContent.mockRejectedValueOnce(new Error('agreement not found'))

        await expect(handler({})).rejects.toMatchObject({ statusCode: 403, statusMessage: 'agreement not found' })
    })

    it('returns 500 for unknown failures', async () => {
        mocks.updateAgreementContent.mockRejectedValueOnce(new Error('boom'))

        await expect(handler({})).rejects.toMatchObject({ statusCode: 500, statusMessage: 'boom' })
    })
})
