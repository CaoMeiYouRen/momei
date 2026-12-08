import { ms } from 'ms'
import { DataSource, In, type DataSourceOptions } from 'typeorm'
// 通过 ESM import 三个数据库驱动，让 Nitro Rolldown 可静态分析并链接：
// - pg：Vercel 部署需要与内联模块链接
// - better-sqlite3：原生插件，CI 环境（含 node_modules）可正常加载
// - mysql2：JS 模块，可正常加载
// Vitest 中通过 vi.mock('pg') 避免 pg 的 CJS/ESM 互操作问题。
// 注意：Docker 生产镜像不含 node_modules，无法加载 better-sqlite3 原生插件，
// 但 Docker 部署应配置外部 PostgreSQL，不会触发 sqlite 分支。
import pg from 'pg'
import betterSqlite3 from 'better-sqlite3'
import mysql2 from 'mysql2'
import { Account } from '../entities/account'
import { Session } from '../entities/session'
import { User } from '../entities/user'
import { Verification } from '../entities/verification'
import { TwoFactor } from '../entities/two-factor'
import { Jwks } from '../entities/jwks'
import { Post } from '../entities/post'
import { Category } from '../entities/category'
import { Tag } from '../entities/tag'
import { ApiKey } from '../entities/api-key'
import { Subscriber } from '../entities/subscriber'
import { Setting } from '../entities/setting'
import { Comment } from '../entities/comment'
import { Snippet } from '../entities/snippet'
import { Submission } from '../entities/submission'
import { ThemeConfig } from '../entities/theme-config'
import { PostViewHourly } from '../entities/post-view-hourly'
import { AgreementContent } from '../entities/agreement-content'
import { NotificationSettings } from '../entities/notification-settings'
import { MarketingCampaign } from '../entities/marketing-campaign'
import { AdminNotificationSettings } from '../entities/admin-notification-settings'
import { AITask } from '../entities/ai-task'
import { PostVersion } from '../entities/post-version'
import { InAppNotification } from '../entities/in-app-notification'
import { AdPlacement } from '../entities/ad-placement'
import { AdCampaign } from '../entities/ad-campaign'
import { ExternalLink } from '../entities/external-link'
import { FriendLinkCategory } from '../entities/friend-link-category'
import { FriendLink } from '../entities/friend-link'
import { FriendLinkApplication } from '../entities/friend-link-application'
import { LinkGovernanceReport } from '../entities/link-governance-report'
import { SettingAuditLog } from '../entities/setting-audit-log'
import { NotificationDeliveryLog } from '../entities/notification-delivery-log'
import { WebPushSubscription } from '../entities/web-push-subscription'
import { BenefitWaitlist } from '../entities/benefit-waitlist'
import logger from '../utils/logger'
import { isServerlessEnvironment } from '../utils/env'
import { repairLegacyPostVersionRecords } from './post-version-repair'
import { checkPostgresValueTypes } from './pg-value-types'
import { CustomLogger } from './logger'
import { SnakeCaseNamingStrategy } from './naming-strategy'
import { isAdmin } from '@/utils/shared/roles'
import { splitAndNormalizeStringList } from '@/utils/shared/string-list'
import {
    DATABASE_TYPE,
    DATABASE_PATH,
    DATABASE_URL,
    DATABASE_SSL,
    DATABASE_CHARSET,
    DATABASE_TIMEZONE,
    DATABASE_ENTITY_PREFIX,
    DATABASE_SYNCHRONIZE,
    DEMO_MODE,
    TEST_MODE,
    ADMIN_USER_IDS,
} from '@/utils/shared/env'


// 支持的数据库类型
const SUPPORTED_DATABASE_TYPES = ['sqlite', 'mysql', 'postgres']

// 连接状态
let isInitialized = false
let AppDataSource: DataSource | null = null
let connectionInitializationPromise: Promise<DataSource> | null = null
let initializationPromise: Promise<DataSource> | null = null
let dataSourceContext: {
    dataSource: DataSource
    actualDbType: string
    isMemoryDB: boolean
    isTestEnv: boolean
} | null = null

const entities = [
    Account,
    Session,
    User,
    Verification,
    TwoFactor,
    Jwks,
    Post,
    Category,
    Tag,
    ApiKey,
    Subscriber,
    Setting,
    Comment,
    Snippet,
    Submission,
    ThemeConfig,
    PostViewHourly,
    AgreementContent,
    NotificationSettings,
    MarketingCampaign,
    AdminNotificationSettings,
    AITask,
    PostVersion,
    InAppNotification,
    AdPlacement,
    AdCampaign,
    ExternalLink,
    FriendLinkCategory,
    FriendLink,
    FriendLinkApplication,
    LinkGovernanceReport,
    SettingAuditLog,
    NotificationDeliveryLog,
    WebPushSubscription,
    BenefitWaitlist,
]

function getDataSourceContext() {
    if (dataSourceContext) {
        return dataSourceContext
    }

    // 从环境变量获取数据库类型
    const dbType = DATABASE_TYPE

    // Demo 模式强制使用内存 SQLite 数据库
    const actualDbType = dbType
    const isMemoryDB = DEMO_MODE

    // 检查数据库类型是否支持
    if (!SUPPORTED_DATABASE_TYPES.includes(actualDbType)) {
        throw new Error(`Unsupported database type: ${actualDbType}. Please use one of: ${SUPPORTED_DATABASE_TYPES.join(', ')}`)
    }

    // better-sqlite3 / pg 未随包提供类型声明，导入值在 TS 中为 error-typed；
    // 先收窄为 unknown，再交给 TypeORM 的 `driver?: any` 槽位，避免 any 逃逸。
    const sqliteDriver: unknown = betterSqlite3
    const postgresDriver: unknown = pg

    // 数据库配置
    let options: DataSourceOptions

    // 环境检查：如果在 Serverless 环境或生产环境中使用 SQLite，给出警告
    if (actualDbType === 'sqlite' && !DEMO_MODE && (isServerlessEnvironment() || process.env.NODE_ENV === 'production')) {
        logger.warn('⚠️ Detection: Using SQLite in production or Serverless environment. Data will not persist across deployments or restarts!')
    }

    // 配置数据库连接
    switch (actualDbType) {
        case 'sqlite': {
            options = {
                type: 'better-sqlite3',
                database: DATABASE_PATH,
                // 显式传入驱动，绕过 TypeORM v1.1.0 PlatformTools.load() 动态 require
                driver: sqliteDriver,
            }
            break
        }
        case 'mysql': {
            options = {
                type: actualDbType,
                url: DATABASE_URL,
                supportBigNumbers: true,
                bigNumberStrings: false,
                // 显式传入驱动，绕过 TypeORM v1.1.0 PlatformTools.load() 动态 require
                driver: mysql2,
                ssl: DATABASE_SSL ? { rejectUnauthorized: false } : false,
                connectTimeout: ms('60 s'),
                charset: DATABASE_CHARSET,
                timezone: DATABASE_TIMEZONE,
            }
            break
        }
        case 'postgres': {
            options = {
                type: actualDbType,
                url: DATABASE_URL,
                parseInt8: true,
                // 显式传入驱动，绕过 TypeORM v1.1.0 PlatformTools.load() 动态 require
                // pg 通过顶层 ESM import 导入，Nitro Rolldown 可静态分析并链接到内联模块
                driver: postgresDriver,
                ssl: DATABASE_SSL ? { rejectUnauthorized: false } : false,
                extra: {
                    max: 20,
                    connectionTimeoutMillis: ms('60s'),
                },
            }
            break
        }
        default:
            throw new Error(`Unsupported database type: ${actualDbType}. Please use one of: ${SUPPORTED_DATABASE_TYPES.join(', ')}`)
    }

    const isTestEnv = process.env.NODE_ENV === 'test' || process.env.VITEST === 'true'
    const isDevEnv = process.env.NODE_ENV === 'development'

    const dataSource = new DataSource({
        ...options,
        entities,
        synchronize: DATABASE_SYNCHRONIZE || DEMO_MODE || TEST_MODE || isTestEnv || isDevEnv,
        logging: isTestEnv ? false : process.env.NODE_ENV === 'development',
        logger: isTestEnv ? undefined : new CustomLogger(),
        entityPrefix: DATABASE_ENTITY_PREFIX,
        namingStrategy: new SnakeCaseNamingStrategy(),
        cache: false,
        maxQueryExecutionTime: isTestEnv ? 10000 : 3000,
    })

    dataSourceContext = {
        dataSource,
        actualDbType,
        isMemoryDB,
        isTestEnv,
    }
    AppDataSource = dataSource

    return dataSourceContext
}

/**
 * 同步环境变量中的管理员角色到数据库
 */
async function syncAdminRoles(ds: DataSource) {
    if (ADMIN_USER_IDS.length === 0) {
        return
    }

    try {
        const userRepo = ds.getRepository(User)
        const admins = await userRepo.findBy({ id: In(ADMIN_USER_IDS) })

        for (const user of admins) {
            if (!isAdmin(user.role)) {
                const roles = splitAndNormalizeStringList(user.role, {
                    delimiters: ',',
                })
                if (!roles.includes('admin')) {
                    roles.push('admin')
                    user.role = roles.join(',')
                    await userRepo.save(user)
                    logger.info(`Synchronized admin role for user: ${user.email} (id: ${user.id})`)
                }
            }
        }
    } catch (error) {
        logger.error('Failed to synchronize admin roles:', error)
    }
}

/**
 * PostgreSQL 值类型自检：确认驱动仍返回真实布尔/整型/JSON。
 *
 * 仅记录 error 日志（不抛出）：真正的修复在构建层（`pg-types` 副作用白名单），
 * 自检的价值是让「解析器再次退化」不再静默通过。
 */
async function runPostgresValueTypeCheck(ds: DataSource) {
    const startedAt = Date.now()

    try {
        const result = await checkPostgresValueTypes(ds)
        if (!result.ok) {
            logger.error(
                `[db-type-guard] PostgreSQL 值类型解析异常，布尔/整型/JSON 列会以字符串返回，`
                + `可能导致「所有文章显示置顶」等真值误判。请检查构建产物中 pg-types 默认解析器是否被摇树：${
                    result.issues.join('；')}`,
            )
        }
    } catch (error) {
        logger.warn('PostgreSQL value type probe failed:', error)
    }

    logPerformanceStage('db-init', 'pg-value-type-check', Date.now() - startedAt, {
        databaseType: 'postgres',
    })
}

function reportDatabaseInitializationFailure(error: unknown, actualDbType: string, isTestEnv: boolean) {
    if (!(error instanceof Error)) {
        logger.error('Database initialization failed with a non-Error value')
        return
    }

    if (isTestEnv) {
        logger.error(`Database initialization failed: ${error.message}`)
        return
    }

    logger.database.error({
        error: error.message,
        stack: error.stack,
        query: `database_initialization (${actualDbType})`,
    })
    logger.error('Database connection failed during startup. The application will continue but features requiring a database will be disabled until corrected.')
}

function logPerformanceStage(scope: string, stage: string, durationMs: number, details?: Record<string, string | number | boolean | undefined>) {
    const serializedDetails = Object.entries(details ?? {})
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => `${key}=${String(value)}`)
        .join(' ')

    const message = `[momei-perf] scope=${scope} stage=${stage} durationMs=${durationMs}${serializedDetails ? ` ${serializedDetails}` : ''}`
    if (process.env.NODE_ENV !== 'production') {
        console.info(message)
    }
    logger.info(message)
}

/**
 * 仅初始化数据库连接与实体元数据，供安装态探测等冷路径使用。
 * 维护型动作（管理员角色同步、历史数据修复）仍由完整 initializeDB() 负责。
 *
 * resolve 的 DataSource 不保证 `isInitialized`：驱动初始化失败时仍会返回未就绪实例，
 * 调用方需自行判断 `isInitialized` 或改用 `ensureDatabaseConnectionReady`。
 */
export const initializeDatabaseConnection = async (): Promise<DataSource> => {
    if (AppDataSource?.isInitialized) {
        return AppDataSource
    }

    if (connectionInitializationPromise) {
        return connectionInitializationPromise
    }

    connectionInitializationPromise = (async () => {
        const { dataSource, actualDbType, isTestEnv } = getDataSourceContext()
        AppDataSource = dataSource
        const connectionStartedAt = Date.now()

        try {
            if (!AppDataSource.isInitialized) {
                await AppDataSource.initialize()
            }

            logPerformanceStage('db-init', 'connection', Date.now() - connectionStartedAt, {
                databaseType: actualDbType,
            })

            return AppDataSource
        } catch (error) {
            reportDatabaseInitializationFailure(error, actualDbType, isTestEnv)
            return AppDataSource
        } finally {
            // 只把 promise 作为并发中的初始化锁；完成后统一释放，后续再按当前连接状态判断是否重试。
            connectionInitializationPromise = null
        }
    })()

    return connectionInitializationPromise
}

export const initializeDB = async (): Promise<DataSource> => {
    if (isInitialized && AppDataSource?.isInitialized) {
        return AppDataSource
    }

    if (initializationPromise) {
        return initializationPromise
    }

    initializationPromise = (async () => {
        const { dataSource, actualDbType, isMemoryDB, isTestEnv } = getDataSourceContext()
        AppDataSource = dataSource
        const initializationStartedAt = Date.now()

        try {
            const initializedDataSource = await initializeDatabaseConnection()

            if (!initializedDataSource.isInitialized) {
                logPerformanceStage('db-init', 'full-initialize', Date.now() - initializationStartedAt, {
                    databaseType: actualDbType,
                    ready: false,
                })
                return initializedDataSource
            }

            const syncAdminRolesStartedAt = Date.now()
            await syncAdminRoles(initializedDataSource)
            logPerformanceStage('db-init', 'sync-admin-roles', Date.now() - syncAdminRolesStartedAt, {
                databaseType: actualDbType,
            })

            const repairPostVersionsStartedAt = Date.now()
            await repairLegacyPostVersionRecords(initializedDataSource)
            logPerformanceStage('db-init', 'repair-post-versions', Date.now() - repairPostVersionsStartedAt, {
                databaseType: actualDbType,
            })

            if (actualDbType === 'postgres' && !isTestEnv) {
                await runPostgresValueTypeCheck(initializedDataSource)
            }

            logPerformanceStage('db-init', 'full-initialize', Date.now() - initializationStartedAt, {
                databaseType: actualDbType,
                ready: true,
            })

            isInitialized = true

            if (!isTestEnv) {
                logger.system.startup({
                    dbType: actualDbType,
                    env: process.env.NODE_ENV,
                    port: Number(process.env.PORT || process.env.NITRO_PORT || 3000),
                })
                logger.info(`Database initialized successfully with type: ${actualDbType}${isMemoryDB ? ' (memory)' : ''}${DEMO_MODE ? ' [DEMO MODE]' : ''}`)
            }

            return initializedDataSource
        } catch (error) {
            reportDatabaseInitializationFailure(error, actualDbType, isTestEnv)

            return AppDataSource
        } finally {
            // 只把 promise 作为并发中的 full-init 锁；只要本轮没有把维护链完整跑完，下一次就必须允许重试。
            initializationPromise = null

            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 历史数据/测试桩可能为缺省值，类型层未声明可空
            if (!isInitialized || !AppDataSource?.isInitialized) {
                isInitialized = false
            }
        }
    })()

    return initializationPromise
}

export const ensureDatabaseReady = async (): Promise<boolean> => {
    if (isInitialized && dataSource.isInitialized) {
        return true
    }

    await initializeDB()
    return dataSource.isInitialized
}

export const ensureDatabaseConnectionReady = async (): Promise<boolean> => {
    if (dataSource.isInitialized) {
        return true
    }

    await initializeDatabaseConnection()
    return dataSource.isInitialized
}

export const dataSource: DataSource = getDataSourceContext().dataSource
