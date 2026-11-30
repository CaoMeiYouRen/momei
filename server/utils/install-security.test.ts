import { describe, expect, it } from 'vitest'
import { assertInstallAccess } from './install-security'

function createEvent(clientAddress: string) {
    return {
        context: { clientAddress },
        headers: {},
        node: { req: { headers: {}, socket: { remoteAddress: clientAddress } } },
    } as never
}

describe('assertInstallAccess', () => {
    it('allows loopback/private sources when no install token is configured', () => {
        expect(() => assertInstallAccess(createEvent('127.0.0.1'))).not.toThrow()
        expect(() => assertInstallAccess(createEvent('192.168.1.10'))).not.toThrow()
    })

    it('rejects public sources when no install token is configured', () => {
        expect(() => assertInstallAccess(createEvent('8.8.8.8'))).toThrow(/Installation is locked/)
    })
})
