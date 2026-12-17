import { BlockList, isIP } from 'node:net'
import { getRequestIP, type H3Event } from 'h3'
import { TRUST_PROXY } from '@/utils/shared/env'

function normalizeIp(value: string) {
    return value.trim().replace(/^\[|\]$/g, '').split('%')[0] || ''
}

const PRIVATE_IP_BLOCK_LIST = new BlockList()
const PRIVATE_IPV4_SUBNETS: [string, number][] = [
    ['0.0.0.0', 8],
    ['10.0.0.0', 8],
    ['127.0.0.0', 8],
    ['100.64.0.0', 10],
    ['169.254.0.0', 16],
    ['172.16.0.0', 12],
    ['192.168.0.0', 16],
    ['224.0.0.0', 3],
]
const PRIVATE_IPV6_SUBNETS: [string, number][] = [
    // 覆盖 :: 与 ::1，以及 IPv4-compatible IPv6（::a.b.c.d）的整个 ::/96 段。
    ['::', 96],
    ['64:ff9b::', 96],
    ['64:ff9b:1::', 48],
    ['100::', 64],
    ['2001::', 32],
    ['2002::', 16],
    ['fc00::', 7],
    ['fe80::', 10],
    ['fec0::', 10],
    ['ff00::', 8],
]

for (const [network, prefix] of PRIVATE_IPV4_SUBNETS) {
    PRIVATE_IP_BLOCK_LIST.addSubnet(network, prefix, 'ipv4')
}

for (const [network, prefix] of PRIVATE_IPV6_SUBNETS) {
    PRIVATE_IP_BLOCK_LIST.addSubnet(network, prefix, 'ipv6')
}

/**
 * 判断 IP 是否属于回环、私网、链路本地、CGNAT、保留/组播地址。
 * 使用 net.BlockList 同时处理 IPv4-mapped IPv6（含 WHATWG URL 归一化后的十六进制形式）。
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
        return PRIVATE_IP_BLOCK_LIST.check(ip, 'ipv4')
    }

    if (family === 6) {
        return PRIVATE_IP_BLOCK_LIST.check(ip, 'ipv6')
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
