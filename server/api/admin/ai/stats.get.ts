import { dataSource } from '~/server/database'
import { AITask } from '~/server/entities/ai-task'
import { User } from '~/server/entities/user'
import { getAICostDisplayConfig } from '@/server/services/ai/cost-display'
import { evaluateAIUsageAlerts } from '@/server/services/ai/usage-alerts'
import { toNumber } from '@/utils/shared/coerce'
import logger from '@/server/utils/logger'

interface AIStatsOverviewRow {
    totalTasks?: string | number | null
    estimatedCost?: string | number | null
    actualCost?: string | number | null
    estimatedQuotaUnits?: string | number | null
    quotaUnits?: string | number | null
    avgDurationMs?: string | number | null
}

interface AIStatsStatusRow {
    status?: string | null
    count?: string | number | null
}

interface AIStatsTypeRow {
    type?: string | null
    count?: string | number | null
}

interface AIStatsCategoryRow {
    category?: string | null
    count?: string | number | null
    actualCost?: string | number | null
    quotaUnits?: string | number | null
}

interface AIStatsCountRow {
    count?: string | number | null
}

interface AIStatsChargeStatusRow extends AIStatsCountRow {
    chargeStatus?: string | null
}

interface AIStatsFailureStageRow extends AIStatsCountRow {
    failureStage?: string | null
}

interface AIStatsModelRow extends AIStatsCountRow {
    provider?: string | null
    model?: string | null
}

interface AIStatsTopUserRow {
    userId?: string | null
    name?: string | null
    actualCost?: string | number | null
    quotaUnits?: string | number | null
    taskCount?: string | number | null
}

interface AIStatsDailyTrendRow {
    date?: string | null
    count?: string | number | null
    actualCost?: string | number | null
    quotaUnits?: string | number | null
}

/**
 * 各 raw 查询的 SQL 别名。与 `.select(...)` / `.addSelect(...)` 的第二参数一一对应，
 * 用数组常量而非散落字面量，便于端点级漂移断言与后续改名。
 */
export const AI_STATS_RAW_ALIASES = {
    overview: ['totalTasks', 'estimatedCost', 'actualCost', 'estimatedQuotaUnits', 'quotaUnits', 'avgDurationMs'],
    status: ['status', 'count'],
    type: ['type', 'count'],
    category: ['category', 'count', 'actualCost', 'quotaUnits'],
    chargeStatus: ['chargeStatus', 'count'],
    failureStage: ['failureStage', 'count'],
    model: ['provider', 'model', 'count'],
    topUser: ['userId', 'name', 'actualCost', 'quotaUnits', 'taskCount'],
    dailyTrend: ['date', 'count', 'actualCost', 'quotaUnits'],
} as const satisfies Record<string, readonly string[]>

/** 找出 raw 结果里缺失的别名；空数组 / 空对象不视为漂移。 */
export function findMissingRawAliases(raw: unknown, expected: readonly string[]): string[] {
    if (raw === null || raw === undefined) {
        return []
    }

    if (Array.isArray(raw)) {
        if (raw.length === 0) {
            return []
        }

        const first: unknown = raw[0]
        if (!first || typeof first !== 'object') {
            return [...expected]
        }

        return expected.filter((key) => !Object.hasOwn(first, key))
    }

    if (typeof raw !== 'object') {
        return [...expected]
    }

    return expected.filter((key) => !Object.hasOwn(raw, key))
}

export default defineEventHandler(async (event) => {
    await requireAdmin(event)

    const repo = dataSource.getRepository(AITask)
    const assertRawAliases = (raw: unknown, aliases: readonly string[], scope: string) => {
        const missing = findMissingRawAliases(raw, aliases)
        if (missing.length > 0) {
            // 别名漂移不会让 TS 报错（raw 泛型是开发者断言），这里至少留下可观测告警
            logger.warn(`[AI Admin Stats] raw alias drift (${scope}): ${missing.join(', ')}`)
        }
    }

    const overviewRaw = await repo.createQueryBuilder('task')
        .select('COUNT(*)', 'totalTasks')
        .addSelect('COALESCE(SUM(task.estimatedCost), 0)', 'estimatedCost')
        .addSelect('COALESCE(SUM(task.actualCost), 0)', 'actualCost')
        .addSelect('COALESCE(SUM(task.estimatedQuotaUnits), 0)', 'estimatedQuotaUnits')
        .addSelect('COALESCE(SUM(task.quotaUnits), 0)', 'quotaUnits')
        .addSelect('COALESCE(AVG(task.durationMs), 0)', 'avgDurationMs')
        .getRawOne<AIStatsOverviewRow>()

    assertRawAliases(overviewRaw, AI_STATS_RAW_ALIASES.overview, 'overview')

    // 1. 按状态统计
    const statusStats = await repo.createQueryBuilder('task')
        .select('task.status', 'status')
        .addSelect('COUNT(*)', 'count')
        .groupBy('task.status')
        .getRawMany<AIStatsStatusRow>()

    assertRawAliases(statusStats, AI_STATS_RAW_ALIASES.status, 'status')

    const normalizedStatusStats = statusStats.map((item) => ({
        status: item.status,
        count: toNumber(item.count),
    }))

    // 2. 按类型统计
    const typeStats = await repo.createQueryBuilder('task')
        .select('task.type', 'type')
        .addSelect('COUNT(*)', 'count')
        .groupBy('task.type')
        .getRawMany<AIStatsTypeRow>()

    assertRawAliases(typeStats, AI_STATS_RAW_ALIASES.type, 'type')

    const categoryStats = await repo.createQueryBuilder('task')
        .select('task.category', 'category')
        .addSelect('COUNT(*)', 'count')
        .addSelect('COALESCE(SUM(task.actualCost), 0)', 'actualCost')
        .addSelect('COALESCE(SUM(task.quotaUnits), 0)', 'quotaUnits')
        .where('task.category IS NOT NULL')
        .groupBy('task.category')
        .getRawMany<AIStatsCategoryRow>()

    assertRawAliases(categoryStats, AI_STATS_RAW_ALIASES.category, 'category')

    const chargeStatusStats = await repo.createQueryBuilder('task')
        .select('task.chargeStatus', 'chargeStatus')
        .addSelect('COUNT(*)', 'count')
        .where('task.chargeStatus IS NOT NULL')
        .groupBy('task.chargeStatus')
        .getRawMany<AIStatsChargeStatusRow>()

    assertRawAliases(chargeStatusStats, AI_STATS_RAW_ALIASES.chargeStatus, 'chargeStatus')

    const failureStageStats = await repo.createQueryBuilder('task')
        .select('task.failureStage', 'failureStage')
        .addSelect('COUNT(*)', 'count')
        .where('task.failureStage IS NOT NULL')
        .groupBy('task.failureStage')
        .getRawMany<AIStatsFailureStageRow>()

    assertRawAliases(failureStageStats, AI_STATS_RAW_ALIASES.failureStage, 'failureStage')

    // 3. 模型与提供商分布
    const modelStats = await repo.createQueryBuilder('task')
        .select('task.provider', 'provider')
        .addSelect('task.model', 'model')
        .addSelect('COUNT(*)', 'count')
        .groupBy('task.provider')
        .addGroupBy('task.model')
        .getRawMany<AIStatsModelRow>()

    assertRawAliases(modelStats, AI_STATS_RAW_ALIASES.model, 'model')

    const topUsers = await repo.createQueryBuilder('task')
        .leftJoin(User, 'user', 'task.userId = user.id')
        .select('task.userId', 'userId')
        .addSelect('user.name', 'name')
        .addSelect('COALESCE(SUM(task.actualCost), 0)', 'actualCost')
        .addSelect('COALESCE(SUM(task.quotaUnits), 0)', 'quotaUnits')
        .addSelect('COUNT(*)', 'taskCount')
        .groupBy('task.userId')
        .addGroupBy('user.name')
        .orderBy('COALESCE(SUM(task.quotaUnits), 0)', 'DESC')
        .limit(5)
        .getRawMany<AIStatsTopUserRow>()

    assertRawAliases(topUsers, AI_STATS_RAW_ALIASES.topUser, 'topUser')

    // 4. 最近 14 天的每日趋势
    const fourteenDaysAgo = new Date()
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14)

    // 注意：SQLite 和 MySQL/Postgres 的日期函数不同
    // 这里使用更通用的方式或者按数据库类型处理
    const dbType = (dataSource.options.type as string) || ''

    let trendQuery = repo.createQueryBuilder('task')
        .select('COUNT(*)', 'count')
        .addSelect('COALESCE(SUM(task.actualCost), 0)', 'actualCost')
        .addSelect('COALESCE(SUM(task.quotaUnits), 0)', 'quotaUnits')
        .where('task.createdAt >= :date', { date: fourteenDaysAgo })

    if (dbType.includes('sqlite')) {
        trendQuery = trendQuery.addSelect('strftime(\'%Y-%m-%d\', task.createdAt)', 'date')
    } else if (dbType.includes('postgres')) {
        trendQuery = trendQuery.addSelect('TO_CHAR(task.createdAt, \'YYYY-MM-DD\')', 'date')
    } else {
        trendQuery = trendQuery.addSelect('DATE_FORMAT(task.createdAt, \'%Y-%m-%d\')', 'date')
    }

    const dailyTrend = await trendQuery
        .groupBy('date')
        .orderBy('date', 'ASC')
        .getRawMany<AIStatsDailyTrendRow>()

    assertRawAliases(dailyTrend, AI_STATS_RAW_ALIASES.dailyTrend, 'dailyTrend')

    const totalTasks = toNumber(overviewRaw?.totalTasks)
    const completedTasks = normalizedStatusStats.find((item) => item.status === 'completed')?.count || 0
    const failedTasks = normalizedStatusStats.find((item) => item.status === 'failed')?.count || 0
    const alerts = await evaluateAIUsageAlerts()
    const costDisplay = await getAICostDisplayConfig()

    return {
        overview: {
            totalTasks,
            estimatedCost: toNumber(overviewRaw?.estimatedCost),
            actualCost: toNumber(overviewRaw?.actualCost),
            estimatedQuotaUnits: toNumber(overviewRaw?.estimatedQuotaUnits),
            quotaUnits: toNumber(overviewRaw?.quotaUnits),
            avgDurationMs: Math.round(toNumber(overviewRaw?.avgDurationMs)),
            successRate: totalTasks > 0 ? completedTasks / totalTasks : 0,
            failureRate: totalTasks > 0 ? failedTasks / totalTasks : 0,
        },
        statusStats: normalizedStatusStats,
        typeStats: typeStats.map((item) => ({
            type: item.type,
            count: toNumber(item.count),
        })),
        categoryStats: categoryStats.map((item) => ({
            category: item.category,
            count: toNumber(item.count),
            actualCost: toNumber(item.actualCost),
            quotaUnits: toNumber(item.quotaUnits),
        })),
        chargeStatusStats: chargeStatusStats.map((item) => ({
            chargeStatus: item.chargeStatus,
            count: toNumber(item.count),
        })),
        failureStageStats: failureStageStats.map((item) => ({
            failureStage: item.failureStage,
            count: toNumber(item.count),
        })),
        modelStats: modelStats.map((item) => ({
            provider: item.provider,
            model: item.model,
            count: toNumber(item.count),
        })),
        topUsers: topUsers.map((item) => ({
            userId: item.userId,
            name: item.name,
            actualCost: toNumber(item.actualCost),
            quotaUnits: toNumber(item.quotaUnits),
            taskCount: toNumber(item.taskCount),
        })),
        dailyTrend: dailyTrend.map((item) => ({
            date: item.date,
            count: toNumber(item.count),
            actualCost: toNumber(item.actualCost),
            quotaUnits: toNumber(item.quotaUnits),
        })),
        alerts,
        costDisplay,
    }
})
