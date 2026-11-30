import { timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'
import { runRoutineMaintenanceTasks } from '@/server/services/task'
import { toQueryString } from '@/server/utils/query-params'
import logger from '@/server/utils/logger'

function safeEqual(left: string, right: string) {
    const leftBuffer = Buffer.from(left)
    const rightBuffer = Buffer.from(right)

    if (leftBuffer.length !== rightBuffer.length) {
        return false
    }

    return timingSafeEqual(leftBuffer, rightBuffer)
}

function resolveScheduledSecret(event: H3Event) {
    const config = useRuntimeConfig()
    const expected = config.cronSecret
        || process.env.CRON_SECRET
        || config.webhookSecret
        || process.env.WEBHOOK_SECRET
        || config.tasksToken
        || process.env.TASKS_TOKEN

    const authorization = getHeader(event, 'authorization')
    const bearerToken = authorization?.toLowerCase().startsWith('bearer ')
        ? authorization.slice(7).trim()
        : ''
    const headerToken = getHeader(event, 'x-cron-secret') || getHeader(event, 'x-tasks-token') || ''
    const queryToken = toQueryString(getQuery(event).token) || ''

    return {
        expected: expected || '',
        provided: headerToken || bearerToken || queryToken,
    }
}

/**
 * Cloudflare Workers Scheduled Events 处理器
 *
 * 当部署到 Cloudflare Workers/Pages 时，此路由会被定时触发。
 * Cloudflare 内部调用通过 `cf-scheduled` 请求头标识。
 *
 * @see https://developers.cloudflare.com/workers/configuration/cron-triggers/
 */
export default defineEventHandler(async (event) => {
    // Cloudflare 内部触发标识（仅作为辅助信号，不能单独作为认证依据）
    const cfScheduled = getHeader(event, 'cf-scheduled')
    const { expected, provided } = resolveScheduledSecret(event)

    if (!expected) {
        if (process.env.NODE_ENV === 'production') {
            logger.error('[CloudflareScheduled] CRON_SECRET/WEBHOOK_SECRET/TASKS_TOKEN not configured')
            throw createError({
                statusCode: 403,
                statusMessage: 'Scheduled task secret is required in production',
            })
        }
    } else if (!safeEqual(provided, expected)) {
        logger.warn('[CloudflareScheduled] Invalid scheduled task secret', { cfScheduled: Boolean(cfScheduled) })
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    // 非 Cloudflare Scheduled 调用且未通过密钥时，按 404 隐藏端点存在性
    if (!cfScheduled && !provided) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Not Found',
        })
    }

    logger.info('[CloudflareScheduled] Triggered by Cloudflare Scheduled Events')

    try {
        const result = await runRoutineMaintenanceTasks()

        return {
            success: true,
            executedAt: new Date().toISOString(),
            source: 'cloudflare',
            friendLinksChecked: result.friendLinksChecked,
            aiMediaCompensation: result.aiMediaCompensation,
        }
    } catch (err: unknown) {
        logger.error('[CloudflareScheduled] Execution failed:', err)
        throw createError({
            statusCode: 500,
            statusMessage: 'Internal Task Error',
        })
    }
})
