import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { createError } from 'h3'
import { MOMEI_ALLOW_PRIVATE_OUTBOUND } from '@/utils/shared/env'
import { isPrivateOrLoopbackIp } from '@/server/utils/request-ip'
import { isBrotliEncoding, UnsafeContentEncodingError } from '@/server/utils/fetch'

const MAX_REDIRECTS = 5
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

const BLOCKED_HOSTNAMES = new Set([
    'localhost',
    'localhost.localdomain',
    'metadata.google.internal',
    'metadata.goog',
    'instance-data',
])

function isTestEnvironment() {
    return process.env.NODE_ENV === 'test' && process.env.MOMEI_TEST_STRICT_SSRF !== 'true'
}

function createUnsafeUrlError(message: string) {
    return createError({
        statusCode: 400,
        statusMessage: message,
    })
}

/**
 * 校验出站 URL 是否允许访问。
 *
 * 默认拒绝：
 * - 非 http/https 协议、带用户名密码的 URL；
 * - localhost / 云厂商元数据主机名；
 * - 回环、私网、链路本地、CGNAT、保留/组播 IP（含 IPv6）。
 *
 * `MOMEI_ALLOW_PRIVATE_OUTBOUND=true` 仅用于确有内网抓取需求的部署。
 */
export async function assertSafeOutboundUrl(url: string) {
    if (MOMEI_ALLOW_PRIVATE_OUTBOUND || isTestEnvironment()) {
        return
    }

    const parsed = new URL(url)

    if (!['http:', 'https:'].includes(parsed.protocol)) {
        throw createUnsafeUrlError('不允许的出站协议')
    }

    if (parsed.username || parsed.password) {
        throw createUnsafeUrlError('不允许携带凭据的出站 URL')
    }

    const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '')

    if (!hostname) {
        throw createUnsafeUrlError('出站 URL 缺少主机名')
    }

    if (BLOCKED_HOSTNAMES.has(hostname) || hostname.endsWith('.localhost')) {
        throw createUnsafeUrlError('不允许访问内部主机')
    }

    if (isIP(hostname)) {
        if (isPrivateOrLoopbackIp(hostname)) {
            throw createUnsafeUrlError('不允许访问内部地址')
        }
        return
    }

    const addresses = await lookup(hostname, { all: true, verbatim: true })

    if (addresses.length === 0) {
        throw createUnsafeUrlError('无法解析目标主机')
    }

    if (addresses.some((record) => isPrivateOrLoopbackIp(record.address))) {
        throw createUnsafeUrlError('不允许访问内部地址')
    }
}

/**
 * 带 SSRF 校验与重定向复检的 fetch。
 *
 * `redirect` 强制为 manual，每一跳都会重新校验目标地址，避免公网 URL 302 到内网。
 */
export async function safeFetchOutbound(
    input: string,
    init: RequestInit = {},
    options: { maxRedirects?: number } = {},
): Promise<Response> {
    const maxRedirects = options.maxRedirects ?? MAX_REDIRECTS
    let currentUrl = input
    let currentMethod = (init.method || 'GET').toUpperCase()
    let currentBody = init.body

    for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount += 1) {
        await assertSafeOutboundUrl(currentUrl)

        const response = await fetch(currentUrl, {
            ...init,
            method: currentMethod,
            body: currentBody,
            redirect: 'manual',
        })

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
        const contentEncoding = response.headers?.get?.('content-encoding')
        if (contentEncoding && isBrotliEncoding(contentEncoding)) {
            try {
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
                await response.body?.cancel?.()
            } catch {
                // 取消失败不影响拒绝结果
            }
            throw new UnsafeContentEncodingError(contentEncoding)
        }

        if (!REDIRECT_STATUSES.has(response.status)) {
            return response
        }

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
        const location = response.headers?.get?.('location')
        if (!location) {
            return response
        }

        currentUrl = new URL(location, currentUrl).toString()

        // 303 或 301/302 后的非 HEAD 请求按浏览器语义改为 GET，且丢弃 body。
        if (response.status === 303 || ((response.status === 301 || response.status === 302) && currentMethod === 'POST')) {
            currentMethod = 'GET'
            currentBody = undefined
        }
    }

    throw createUnsafeUrlError('出站重定向次数过多')
}
