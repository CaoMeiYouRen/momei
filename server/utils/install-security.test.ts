import { describe, expect, it, vi } from 'vitest'

function createEvent(clientAddress: string, headers: Record<string, string> = {}) {
    return {
        context: { clientAddress },
        headers,
        node: { req: { headers, socket: { remoteAddress: clientAddress } } },
    } as never
}

async function loadGuard(env: { allowPublic?: boolean, token?: string } = {}) {
    vi.resetModules()
    vi.doMock('@/utils/shared/env', () => ({
        MOMEI_ALLOW_PUBLIC_INSTALL: env.allowPublic ?? false,
        MOMEI_INSTALL_TOKEN: env.token ?? '',
        TRUST_PROXY: false,
    }))
    return (await import('./install-security')).assertInstallAccess
}

describe('assertInstallAccess', () => {
    it('allows loopback/private sources when no install token is configured', async () => {
        const guard = await loadGuard()
        expect(() => guard(createEvent('127.0.0.1'))).not.toThrow()
        expect(() => guard(createEvent('192.168.1.10'))).not.toThrow()
    })

    it('rejects public sources when no install token is configured', async () => {
        const guard = await loadGuard()
        expect(() => guard(createEvent('8.8.8.8'))).toThrow(/Installation is locked/)
    })

    it('allows a matching token header', async () => {
        const guard = await loadGuard({ token: 'secret-token' })
        expect(() => guard(createEvent('8.8.8.8', { 'x-install-token': 'secret-token' }))).not.toThrow()
    })

    it('rejects a mismatched token header', async () => {
        const guard = await loadGuard({ token: 'secret-token' })
        expect(() => guard(createEvent('8.8.8.8', { 'x-install-token': 'wrong' }))).toThrow(/Invalid installation token/)
    })

    it('rejects a missing token', async () => {
        const guard = await loadGuard({ token: 'secret-token' })
        expect(() => guard(createEvent('127.0.0.1'))).toThrow(/Invalid installation token/)
    })

    it('allows public sources when MOMEI_ALLOW_PUBLIC_INSTALL is true', async () => {
        const guard = await loadGuard({ allowPublic: true })
        expect(() => guard(createEvent('8.8.8.8'))).not.toThrow()
    })

    it('rejects unknown source addresses', async () => {
        const guard = await loadGuard()
        expect(() => guard(createEvent('unknown'))).toThrow(/Installation is locked/)
    })
})
