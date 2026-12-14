import * as Sentry from '@sentry/nuxt'
import {
    getServerDefaultTracesSampleRate,
    resolveTracesSampleRate,
} from './utils/shared/sentry-sampling'

/**
 * 服务端 trace 采样率。
 *
 * 每个 SSR 请求会被 `@sentry/nuxt` 拆成多个 span：8 个 `server/middleware` 中间件、
 * PV 缓存的 Redis 命令、Axiom 日志上报与根 HTTP span。100% 采样会按请求量放大成
 * 数百万 span，因此生产环境默认只保留 5%，本地/测试保留全量便于调试。
 *
 * 可用 `NUXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE` 覆盖（与客户端共用同一入口）。
 */
function getServerTracesSampleRate(): number {
    return resolveTracesSampleRate(
        process.env.NUXT_PUBLIC_SENTRY_TRACES_SAMPLE_RATE,
        getServerDefaultTracesSampleRate(process.env.NODE_ENV === 'production'),
    )
}

if (process.env.NUXT_PUBLIC_SENTRY_DSN) {
    Sentry.init({
        dsn: process.env.NUXT_PUBLIC_SENTRY_DSN,
        environment: process.env.NUXT_PUBLIC_SENTRY_ENVIRONMENT || 'development',
        tracesSampleRate: getServerTracesSampleRate(),
        // 只保留错误与性能诊断需要的高价值 span：中间件、PV 缓存的 Redis 命令与 Axiom
        // 日志上报是每请求固定产生的噪声，压掉后根 span 仍能反映请求总耗时。
        // 中间件 span 共 8 个/请求。若需保留某个中间件的 span，将下面的 op 过滤替换为
        // 对其余噪声中间件的 name 过滤，或临时移除该 op 过滤。
        ignoreSpans: [
            { op: 'middleware' },
            // Redis 命令 description 形如 `exists momei:pv:...`，锚定命令前缀避免误伤其它 span
            /^[a-z]+ momei:pv:/,
            /^POST https?:\/\/api\.axiom\.co/,
        ],
    })
}
