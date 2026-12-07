import { isIP } from 'node:net'
import { getRequestIP, type H3Event } from 'h3'
import { TRUST_PROXY } from '@/utils/shared/env'

function normalizeIp(value: string) {
    return value.trim().replace(/^\[|\]$/g, '').split('%')[0] || ''
}

function isPrivateIpv4(ip: string) {
    const octets = ip.split('.').map((part) => Number(part))
    if (octets.length !== 4 || octets.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
        return false
    }

    const a = octets[0] ?? 0
    const b = octets[1] ?? 0

    return a === 0
        || a === 10
        || a === 127
        || (a === 100 && b >= 64 && b <= 127)
        || (a === 169 && b === 254)
        || (a === 172 && b >= 16 && b <= 31)
        || (a === 192 && b === 168)
        || a >= 224
}

function isPrivateIpv6(ip: string) {
    const normalized = ip.toLowerCase()

    if (normalized === '::1' || normalized === '::') {
        return true
    }

    if (normalized.startsWith('::ffff:')) {
        return isPrivateIpv4(normalized.slice('::ffff:'.length))
    }

    return normalized.startsWith('fc')
        || normalized.startsWith('fd')
        || normalized.startsWith('fe8')
        || normalized.startsWith('fe9')
        || normalized.startsWith('fea')
        || normalized.startsWith('feb')
        || normalized.startsWith('ff')
}

/**
 * 判断 IP 是否属于回环、私网、链路本地、CGNAT、保留/组播地址。
 * 无法识别的输入按“非私网”处理，由调用方决定是否拒绝。
 */
export function isPrivateOrLoopbackIp(value: string | null | undefined): boolean {
    const ip = normalizeIp(value || '')

    if (!ip) {
        return false
    }

    if (ip.toLowerCase() === 'localhost') {
        return true
    }

    const family = isIP(ip)
    if (family === 4) {
        return isPrivateIpv4(ip)
    }

    if (family === 6) {
        return isPrivateIpv6(ip)
    }

    return false
}

/**
 * 解析请求来源 IP。
 *
 * 默认只信任 socket 地址；`TRUST_PROXY=true` 时才读取 `X-Forwarded-For`，
 * 避免客户端伪造 `X-Forwarded-For` 绕过限流或审计。
 */
export function resolveRequestIp(event: H3Event, options?: { trustProxy?: boolean }): string {
    const trustProxy = options?.trustProxy ?? TRUST_PROXY

    try {
        return getRequestIP(event, { xForwardedFor: trustProxy }) || 'unknown'
    } catch {
        // 单测 / 非标准事件可能没有 node/context，按未知来源处理。
        return 'unknown'
    }
}
