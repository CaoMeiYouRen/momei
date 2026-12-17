import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { assertSafeOutboundUrl, safeFetchOutbound } from './ssrf'

const envSnapshot = {
    NODE_ENV: process.env.NODE_ENV,
    MOMEI_ALLOW_PRIVATE_OUTBOUND: process.env.MOMEI_ALLOW_PRIVATE_OUTBOUND,
    MOMEI_TEST_STRICT_SSRF: process.env.MOMEI_TEST_STRICT_SSRF,
}

describe('ssrf', () => {
    beforeEach(() => {
        vi.stubEnv('NODE_ENV', 'production')
        vi.stubEnv('MOMEI_ALLOW_PRIVATE_OUTBOUND', 'false')
        vi.stubEnv('MOMEI_TEST_STRICT_SSRF', 'true')
    })

    afterEach(() => {
        vi.unstubAllEnvs()
        vi.unstubAllGlobals()
        if (envSnapshot.NODE_ENV !== undefined) {
            process.env.NODE_ENV = envSnapshot.NODE_ENV
        }
        if (envSnapshot.MOMEI_ALLOW_PRIVATE_OUTBOUND !== undefined) {
            process.env.MOMEI_ALLOW_PRIVATE_OUTBOUND = envSnapshot.MOMEI_ALLOW_PRIVATE_OUTBOUND
        }
        if (envSnapshot.MOMEI_TEST_STRICT_SSRF !== undefined) {
            process.env.MOMEI_TEST_STRICT_SSRF = envSnapshot.MOMEI_TEST_STRICT_SSRF
        }
    })

    it('rejects loopback, private, link-local and metadata addresses', async () => {
        await expect(assertSafeOutboundUrl('http://127.0.0.1/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://10.0.0.8/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://169.254.169.254/latest/meta-data')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://localhost/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[::1]/')).rejects.toMatchObject({ statusCode: 400 })
    })

    it('rejects IPv4-mapped and embedded IPv6 literals after WHATWG URL normalization', async () => {
        await expect(assertSafeOutboundUrl('http://[::ffff:127.0.0.1]:8080/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[::ffff:169.254.169.254]/latest/meta-data')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[::ffff:10.0.0.1]/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[::7f00:1]/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[64:ff9b::7f00:1]/')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://[fec0::1]/')).rejects.toMatchObject({ statusCode: 400 })

        const fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)
        await expect(safeFetchOutbound('http://[::ffff:7f00:1]:8080/')).rejects.toMatchObject({ statusCode: 400 })
        expect(fetchMock).not.toHaveBeenCalled()
    })

    it('rejects non-http protocols and embedded credentials', async () => {
        await expect(assertSafeOutboundUrl('file:///etc/passwd')).rejects.toMatchObject({ statusCode: 400 })
        await expect(assertSafeOutboundUrl('http://user:pass@8.8.8.8/')).rejects.toMatchObject({ statusCode: 400 })
    })

    it('allows public IP literals without DNS resolution', async () => {
        await expect(assertSafeOutboundUrl('http://8.8.8.8/')).resolves.toBeUndefined()
    })

    it('revalidates redirect targets and blocks redirect-to-private', async () => {
        const fetchMock = vi.fn().mockResolvedValue({
            status: 302,
            headers: new Headers({ location: 'http://127.0.0.1/secret' }),
        })
        vi.stubGlobal('fetch', fetchMock)

        await expect(safeFetchOutbound('http://8.8.8.8/')).rejects.toMatchObject({ statusCode: 400 })
        expect(fetchMock).toHaveBeenCalledTimes(1)

        fetchMock.mockClear()
        fetchMock.mockResolvedValue({
            status: 302,
            headers: new Headers({ location: 'http://[::ffff:7f00:1]/secret' }),
        })
        await expect(safeFetchOutbound('http://8.8.8.8/')).rejects.toMatchObject({ statusCode: 400 })
        expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it('rejects brotli encoded responses', async () => {
        const cancel = vi.fn()
        const fetchMock = vi.fn().mockResolvedValue({
            status: 200,
            headers: new Headers({ 'content-encoding': 'br' }),
            body: { cancel },
        })
        vi.stubGlobal('fetch', fetchMock)

        await expect(safeFetchOutbound('http://8.8.8.8/')).rejects.toThrow('Brotli')
        expect(cancel).toHaveBeenCalled()
    })
})
