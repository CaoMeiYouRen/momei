import { TEST_MODE } from '@/utils/shared/env'
import { getRuntimeCache, setRuntimeCache } from '@/server/utils/runtime-cache'
import { toErrorLike } from '@/server/utils/error'

const INSTALLATION_STATUS_CACHE_KEY = 'installation:status'
// Keep the installed-state probe above common managed Postgres autosuspend windows
// so regular page traffic does not keep waking the database just for installation checks.
const INSTALLATION_STATUS_CACHE_TTL_SECONDS = 60 * 10

function logInstallationProbeStage(pathname: string, stage: string, durationMs: number) {
    const message = `[momei-perf] scope=installation-probe stage=${stage} durationMs=${durationMs} path=${pathname || '/'}`
    return message
}

let installationProbeLoggerPromise: Promise<typeof import('~/server/utils/logger').default> | null = null

async function getInstallationProbeLogger() {
    installationProbeLoggerPromise ??= import('~/server/utils/logger').then((module) => module.default)
    return installationProbeLoggerPromise
}

async function emitInstallationProbeLog(pathname: string, stage: string, durationMs: number) {
    const message = logInstallationProbeStage(pathname, stage, durationMs)
    if (process.env.NODE_ENV !== 'production') {
        console.info(message)
    }
    const logger = await getInstallationProbeLogger()
    logger.info(message)
}

function resolveEnvInstallationFlag() {
    if (process.env.MOMEI_INSTALLED === 'true') {
        return true
    }

    if (process.env.MOMEI_INSTALLED === 'false') {
        return false
    }

    return TEST_MODE
}

/**
 * 安装检查中间件
 * 如果系统未安装，则重定向到安装页面
 * 如果系统已安装，禁止进入安装页面
 * 优先级: 0 (最高优先级，在其他中间件之前执行)
 */
export default defineEventHandler(async (event) => {
    // 提取路径名
    const pathname = (event.path || '').split('?')[0] ?? ''
    if (process.env.NODE_ENV !== 'production') {
        console.info(`[momei-perf] scope=installation-probe stage=entered durationMs=0 path=${pathname || '/'}`)
    }

    // 跳过静态资源
    if (
        pathname.startsWith('/_nuxt')
        || pathname.startsWith('/uploads')
        || pathname.startsWith('/favicon')
        || (/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|json|webp|avif)$/.exec(pathname))
    ) {
        return
    }

    const isInstallationPage = !!(/^(\/(zh-CN|en-US))?\/installation(\/|$)/.exec(pathname))
    const isInstallationApi = pathname.startsWith('/api/install')
    const envInstallationFlag = resolveEnvInstallationFlag()

    if (envInstallationFlag) {
        if (isInstallationPage) {
            return sendRedirect(event, '/', 302)
        }

        if (isInstallationApi && pathname !== '/api/install/status') {
            throw createError({
                statusCode: 403,
                statusMessage: 'System already installed.',
            })
        }

        return
    }

    try {
        let status = getRuntimeCache(INSTALLATION_STATUS_CACHE_KEY) as { installed: boolean, databaseConnected: boolean } | undefined

        if (!status) {
            const installationProbeStartedAt = Date.now()
            const { dataSource, initializeDatabaseConnection } = await import('~/server/database')
            if (!dataSource.isInitialized) {
                // 安装态探测只需要数据库连接与实体元数据；完整维护型初始化交给
                // request-level DB warmup 或具体 handler，避免首页 / 公共 API 首请求
                // 因管理员角色同步或历史修复链路被串行阻塞。
                const databaseConnectionStartedAt = Date.now()
                await initializeDatabaseConnection()
                await emitInstallationProbeLog(pathname, 'database-connection', Date.now() - databaseConnectionStartedAt)
            }

            const { getInstallationProbeStatus } = await import('~/server/services/installation-probe')
            const installationStatusStartedAt = Date.now()
            const freshStatus = await getInstallationProbeStatus()
            await emitInstallationProbeLog(pathname, 'installation-status', Date.now() - installationStatusStartedAt)
            status = {
                installed: freshStatus.installed,
                databaseConnected: freshStatus.databaseConnected,
            }

            if (status.installed) {
                setRuntimeCache(INSTALLATION_STATUS_CACHE_KEY, status, INSTALLATION_STATUS_CACHE_TTL_SECONDS)
            }

            await emitInstallationProbeLog(pathname, 'total', Date.now() - installationProbeStartedAt)
        }

        const installed = status.installed

        if (installed) {
            // 如果系统已安装，却访问安装页面，重定向到首页
            if (isInstallationPage) {
                await sendRedirect(event, '/', 302)
                return
            }
            // 如果系统已安装，且试图调用安装 API（状态查询除外），返回已经安装的提示
            if (isInstallationApi && pathname !== '/api/install/status') {
                throw createError({
                    statusCode: 403,
                    statusMessage: 'System already installed.',
                })
            }

            // 特殊情况：系统已标记安装，但数据库连接失败
            // 对于非必要的 API 请求，我们可以放行（由各个 Handler 降级处理）
            // 但对于某些关键 API，我们可能需要在这里截断
            if (!status.databaseConnected && pathname.startsWith('/api')) {
                // 排除基础 API 和已通过降级处理的 API
                const bypassApis = [
                    '/api/auth',
                    '/api/settings/theme',
                    '/api/settings/public',
                    // posts/home 与 categories、tags 一样属于懒初始化路由(0b-db-ready)，
                    // 其 handler 内部自行调用 ensureDatabaseConnectionReady 并拥有独立的降级 503。
                    // 安装探针的 SELECT 1 如因驱动层错误(false negative)不应连带阻断这些路由。
                    '/api/posts/home',
                    '/api/categories',
                    '/api/tags',
                ]
                const isBypass = bypassApis.some((api) => pathname.startsWith(api))

                if (!isBypass) {
                    throw createError({
                        statusCode: 503,
                        statusMessage: 'Database connection failed. Please check your database settings.',
                    })
                }
            }

            return
        }

        // 如果未安装，但当前就在访问安装页面或 API，直接放行
        if (isInstallationPage || isInstallationApi) {
            return
        }

        // 如果未安装且访问其他路径
        // 如果是 API 请求，返回 503 错误
        if (pathname.startsWith('/api')) {
            // 排除基础 API
            if (pathname.startsWith('/api/auth') || pathname === '/api/settings/theme') {
                return
            }

            throw createError({
                statusCode: 503,
                statusMessage: 'System not installed. Please complete the installation first.',
            })
        }

        // 页面请求重定向到安装页面
        await sendRedirect(event, '/installation', 302)
    } catch (error: unknown) {
        const failure = toErrorLike(error)
        // 抛出已知的控制流错误
        if (failure.statusCode === 403 || failure.statusCode === 503) {
            throw error
        }

        // 记录未知错误
        const logger = await getInstallationProbeLogger()
        logger.error('Installation check middleware error:', error)

        // 关键点：如果我们在安装页面或 API 发生了未知错误（如数据库连接失败），
        // 绝对不要进行重定向，否则可能导致死循环
        if (isInstallationPage || isInstallationApi) {
            return
        }

        // 其他页面请求在错误时尝试重定向到安装页
        if (!pathname.startsWith('/api')) {
            await sendRedirect(event, '/installation', 302)
        }
    }
})
