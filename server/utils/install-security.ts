import { timingSafeEqual } from 'node:crypto'
import { createError, getHeader, getQuery, type H3Event } from 'h3'
import { MOMEI_ALLOW_PUBLIC_INSTALL, MOMEI_INSTALL_TOKEN } from '@/utils/shared/env'
import { isPrivateOrLoopbackIp, resolveRequestIp } from '@/server/utils/request-ip'

function safeEqual(left: string, right: string) {
    const leftBuffer = Buffer.from(left)
    const rightBuffer = Buffer.from(right)

    if (leftBuffer.length !== rightBuffer.length) {
        return false
    }

    return timingSafeEqual(leftBuffer, rightBuffer)
}

function readInstallToken(event: H3Event) {
    const headerToken = getHeader(event, 'x-install-token')
    if (headerToken) {
        return headerToken
    }

    const queryToken = getQuery(event).token
    return typeof queryToken === 'string' ? queryToken : ''
}

/**
 * 安装接口访问守卫。
 *
 * 优先级：
 * 1. 配置 `MOMEI_INSTALL_TOKEN` 时必须携带匹配的 `X-Install-Token`（或 `?token=`）；
 * 2. 未配置 token 时，默认只允许回环/私网来源访问；
 * 3. 明确设置 `MOMEI_ALLOW_PUBLIC_INSTALL=true` 时才允许公网安装（不推荐）。
 */
export function assertInstallAccess(event: H3Event): void {
    if (MOMEI_INSTALL_TOKEN) {
        if (!safeEqual(readInstallToken(event), MOMEI_INSTALL_TOKEN)) {
            throw createError({
                statusCode: 403,
                statusMessage: 'Invalid installation token',
            })
        }

        return
    }

    if (MOMEI_ALLOW_PUBLIC_INSTALL) {
        return
    }

    const ip = resolveRequestIp(event)
    if (ip !== 'unknown' && isPrivateOrLoopbackIp(ip)) {
        return
    }

    throw createError({
        statusCode: 403,
        statusMessage: 'Installation is locked. Set MOMEI_INSTALL_TOKEN or access from a trusted private network.',
    })
}
