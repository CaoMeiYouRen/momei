import { H3Event } from 'h3'
import { TEST_MODE } from '@/utils/shared/env'
import { resolveRequestIp } from '@/server/utils/request-ip'

interface RateLimitOptions {
    // 窗口时间，秒
    window: number
    // 最大请求次数
    max: number
}

export async function rateLimit(event: H3Event, options: RateLimitOptions): Promise<void> {
    // 测试模式下跳过所有限流，避免 E2E 测试因 429 重试阻塞
    if (TEST_MODE) {
        return
    }

    const ip = resolveRequestIp(event)
    // 限流桶必须按 pathname 计数，不能把 query string 计入 key，
    // 否则攻击者可通过追加任意 query 参数无限绕过限流。
    const pathname = (event.path || '/').split('?')[0] || '/'
    const key = `ratelimit:${ip}:${pathname}`
    const { limiterStorage } = await import('@/server/database/storage')
    const $store = limiterStorage
    const count = await $store.increment(key, options.window)

    if (count > options.max) {
        throw createError({
            statusCode: 429,
            message: '请求过于频繁，请稍后再试',
        })
    }
}
