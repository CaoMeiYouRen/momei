import { detectRequestAuthLocale } from '@/server/utils/locale'
import { resolveRequestIp } from '@/server/utils/request-ip'

let requestLoggerPromise: Promise<typeof import('@/server/utils/logger').default> | null = null

async function getRequestLogger() {
    requestLoggerPromise ??= import('@/server/utils/logger').then((module) => module.default)
    return requestLoggerPromise
}

export default defineEventHandler(async (event) => {
    // 只记录 API 请求
    if (!event.path.startsWith('/api')) {
        return
    }

    const startTime = Date.now()
    const method = event.method
    // 只记录 pathname，避免把 query 中的 token / 敏感参数写入日志。
    const path = (event.path || '/').split('?')[0] || '/'
    const ip = resolveRequestIp(event)
    const userAgent = getHeader(event, 'user-agent') || ''
    const locale = detectRequestAuthLocale(event)

    // 获取用户信息（已由 1-auth.ts 中间件挂载）
    const userId = event.context.user?.id
    const logger = await getRequestLogger()

    // 记录请求
    logger.api.request({
        method,
        path,
        ip,
        userAgent,
        userId,
        locale,
    })

    // 监听响应完成
    event.context.logStartTime = startTime

    // 记录响应
    if (!event.context.logResponseAdded) {
        event.context.logResponseAdded = true
        const response = event.node?.res

        if (!response) {
            return
        }

        // 监听响应完成事件
        response.on('finish', () => {
            void (async () => {
                const responseTime = Date.now() - startTime
                const statusCode = response.statusCode || 200
                const responseLogger = await getRequestLogger()

                // 记录响应
                responseLogger.api.response({
                    method,
                    path,
                    statusCode,
                    responseTime,
                    userId,
                })

                // 如果是错误状态码，额外记录错误信息
                if (statusCode >= 400) {
                    responseLogger.api.error({
                        method,
                        path,
                        error: `HTTP ${statusCode}`,
                        userId,
                    })
                }
            })()
        })
    }
})
