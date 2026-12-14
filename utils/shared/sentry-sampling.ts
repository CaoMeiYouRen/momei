/** Sentry trace 采样率默认值：服务端配置与客户端初始化共用同一来源 */
export const SENTRY_TRACES_SAMPLE_RATE_DEFAULTS = {
    /** 客户端导航 trace */
    client: 0.1,
    /** 服务端生产环境 */
    serverProduction: 0.05,
    /** 服务端非生产环境 */
    serverDevelopment: 1,
} as const

/** 按运行环境选择服务端默认采样率 */
export function getServerDefaultTracesSampleRate(isProduction: boolean): number {
    return isProduction
        ? SENTRY_TRACES_SAMPLE_RATE_DEFAULTS.serverProduction
        : SENTRY_TRACES_SAMPLE_RATE_DEFAULTS.serverDevelopment
}

/**
 * 归一化 Sentry trace 采样率。
 *
 * 合法区间为 `[0, 1]`。越界值（例如把 5% 写成 `5`）会被 SDK 视为非法并静默关闭
 * 全部 trace，因此在进入 `Sentry.init` 前统一回退到默认值并提示。
 *
 * @param value 运行期配置原始值（string / number / undefined）
 * @param fallback 缺省或非法时使用的采样率
 */
export function resolveTracesSampleRate(value: unknown, fallback: number): number {
    if (value === undefined || value === null) {
        return fallback
    }

    if (typeof value !== 'number' && typeof value !== 'string') {
        console.warn(`[sentry] 非法的 tracesSampleRate 类型: ${typeof value}，已回退为 ${fallback}`)
        return fallback
    }

    // 纯空白字符串经 Number() 会变成 0，按缺省值处理而不是意外关闭追踪
    if (typeof value === 'string' && value.trim() === '') {
        return fallback
    }

    const parsed = typeof value === 'number' ? value : Number(value)
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) {
        console.warn(`[sentry] 非法的 tracesSampleRate: ${String(value)}，已回退为 ${fallback}`)
        return fallback
    }

    return parsed
}
