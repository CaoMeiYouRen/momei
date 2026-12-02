/**
 * GET /api/posts/archive — 文章按年月归档列表
 *
 * ## SQL 差异策略
 * - 使用原生 SQL（`dataSource.createQueryBuilder`）按 `YEAR(post.createdAt)` 和 `MONTH(post.createdAt)` 分组，
 *   生成 `{ year, months: [{ month, count }] }` 结构。
 * - 与 `/api/categories` / `/api/tags` 不同：归档接口不走 `applyTaxonomyPublicList*` 复用层，
 *   因为它需要按时间维度聚合而非按分类/标签关联查询。
 *
 * ## 可见性
 * - 仅返回 `status = 'published'` 的文章，且受 `post-access` 可见性规则约束。
 * - 不区分语言版本——同一翻译簇下各语言文章独立计入归档（与 posts list 聚合策略不同）。
 */
import { Brackets, type SelectQueryBuilder, type WhereExpressionBuilder } from 'typeorm'
import { dataSource } from '@/server/database'
import { Post } from '@/server/entities/post'
import { getSetting } from '@/server/services/setting'
import { archiveQuerySchema } from '@/utils/schemas/post'
import { success, paginate } from '@/server/utils/response'
import { applyDefaultPaginationLimit } from '@/server/utils/pagination'
import { processAuthorsPrivacy } from '@/server/utils/author'
import { isAdmin, isAdminOrAuthor } from '@/utils/shared/roles'
import { applyPostVisibilityFilter, rethrowPostAccessError } from '@/server/utils/post-access'
import { applyPostsReadModelFromMetadata } from '@/server/utils/post-metadata'
import { applyPostOrdering } from '@/server/utils/post-ordering'
import { applyPostListSelect } from '@/server/utils/post-list-query'
import { buildRuntimeApiCacheKey, withRuntimeApiCache } from '@/server/utils/api-runtime-cache'
import { SettingKey } from '@/types/setting'

const ARCHIVE_CACHE_TTL_SECONDS = 60
const ARCHIVE_CACHE_NAMESPACE = 'posts:archive'

function buildArchiveCacheKey(query: {
    includePosts?: boolean
    language?: null | string
    limit: number
    month?: number
    page: number
    scope: 'manage' | 'public'
    year?: number
}) {
    return buildRuntimeApiCacheKey(
        ARCHIVE_CACHE_NAMESPACE,
        query.scope,
        query.includePosts ? '1' : '0',
        query.language ?? 'default',
        query.year ?? 'all',
        query.month ?? 'all',
        query.page,
        query.limit,
    )
}

export default defineEventHandler(async (event) => {
    const query = await getValidatedQuery(event, async (q) => {
        const normalizedQuery = q as Record<string, unknown>

        // 显式 limit 的归档请求不应在命中 runtime cache 前额外读取 settings。
        if (normalizedQuery.limit !== undefined && normalizedQuery.limit !== null && normalizedQuery.limit !== '') {
            return archiveQuerySchema.parse(normalizedQuery)
        }

        const postsPerPage = await getSetting(SettingKey.POSTS_PER_PAGE, '10')
        return archiveQuerySchema.parse(applyDefaultPaginationLimit(normalizedQuery, postsPerPage))
    })

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
    const session = event.context?.auth
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
    const user = event.context?.user
    const isSharedPublicResponse = query.scope === 'public' && !session?.user && !user
    const archiveCacheKey = buildArchiveCacheKey(query)

    const postRepo = dataSource.getRepository(Post)

    // Helper to apply common filters including multi-language aggregation
    const applyCommonFilters = async (qb: SelectQueryBuilder<Post>) => {
        if (query.scope === 'public') {
            try {
                await applyPostVisibilityFilter(qb, user, 'public')
            } catch (error) {
                rethrowPostAccessError(error)
            }
        }

        const targetLang = query.language || 'zh-CN'

        if (query.scope === 'manage') {
            if (query.language) {
                qb.andWhere('post.language = :language', { language: query.language })
            }
        } else {
            // Public Multi-language aggregation logic:
            // 1. Show posts in the target language.
            // 2. Show posts in other languages ONLY IF there is no version in the target language for that cluster.
            // 3. Unique posts (translationId is null) are always shown.
            qb.andWhere(new Brackets((sub: WhereExpressionBuilder) => {
                sub.where('post.language = :language', { language: targetLang })
                    .orWhere(new Brackets((ss: WhereExpressionBuilder) => {
                        ss.where('post.translationId IS NOT NULL')
                            .andWhere('post.language != :language', { language: targetLang })
                            .andWhere((subQb: SelectQueryBuilder<Post>) => {
                                const existsQuery = subQb.subQuery()
                                    .select('1')
                                    .from(Post, 'p2')
                                    .where('p2.translationId = post.translationId')
                                    .andWhere('p2.language = :language', { language: targetLang })
                                    .andWhere('p2.status = :status', { status: 'published' })
                                    .getQuery()
                                return `NOT EXISTS ${existsQuery}`
                            })
                    }))
                    .orWhere('post.translationId IS NULL')
            }))
        }

        qb.andWhere('post.publishedAt IS NOT NULL')
    }

    // Permission checks for manage scope
    if (query.scope === 'manage') {
        if (!session?.user) {
            throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
        }
        const sessionUser = session.user
        const role = sessionUser.role
        if (!isAdminOrAuthor(role)) {
            throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
        }
    }

    // Detect DB type for date functions
    const dbType = (dataSource.options.type as string) || ''


    let yearExpr = ''
    let monthExpr = ''

    if (dbType.includes('sqlite')) {
        yearExpr = `strftime('%Y', post.published_at)`
        monthExpr = `strftime('%m', post.published_at)`
    } else if (dbType.includes('postgres')) {
        yearExpr = `EXTRACT(YEAR FROM post.published_at)`
        monthExpr = `EXTRACT(MONTH FROM post.published_at)`
    } else {
        // mysql / others
        yearExpr = `YEAR(post.published_at)`
        monthExpr = `MONTH(post.published_at)`
    }

    // If includePosts = false, return aggregated tree
    if (!query.includePosts) {
        return withRuntimeApiCache({
            event,
            key: archiveCacheKey,
            namespace: ARCHIVE_CACHE_NAMESPACE,
            ttlSeconds: ARCHIVE_CACHE_TTL_SECONDS,
            isSharedPublicResponse,
            loader: async () => {
                const rawQb = postRepo.createQueryBuilder('post')
                    .select([`${yearExpr} as year`, `${monthExpr} as month`, 'COUNT(*) as count'])

                await applyCommonFilters(rawQb)

                rawQb.groupBy('year')
                    .addGroupBy('month')
                    .orderBy('year', 'DESC')
                    .addOrderBy('month', 'DESC')

                const raw = await rawQb.getRawMany<{ year?: string | number, month?: string | number, count?: string | number }>()
                // Normalize raw rows to numbers and group by year
                const yearsMap = new Map<number, { month: number, count: number }[]>()

                for (const r of raw) {
                    const year = Number(r.year)
                    const month = Number(r.month)
                    const count = Number(r.count)

                    const bucket = yearsMap.get(year)
                    if (bucket) {
                        bucket.push({ month, count })
                    } else {
                        yearsMap.set(year, [{ month, count }])
                    }
                }

                const items = Array.from(yearsMap.entries()).map(([year, months]) => ({ year, months }))
                return success(items)
            },
        })
    }

    // includePosts = true -> require year and month to be meaningful
    if (!query.year || !query.month) {
        throw createError({ statusCode: 400, statusMessage: 'year and month required when includePosts=true' })
    }
    const targetYear = query.year
    const targetMonth = query.month

    return withRuntimeApiCache({
        event,
        key: archiveCacheKey,
        namespace: ARCHIVE_CACHE_NAMESPACE,
        ttlSeconds: ARCHIVE_CACHE_TTL_SECONDS,
        isSharedPublicResponse,
        loader: async () => {
            // Fetch posts for specific year/month with pagination
            const postsQb = applyPostListSelect(postRepo.createQueryBuilder('post'), { includeAuthorEmail: false })

            await applyCommonFilters(postsQb)

            // Add year/month filter depending on DB
            if (dbType.includes('sqlite')) {
                postsQb.andWhere('strftime(\'%Y\', post.published_at) = :y AND strftime(\'%m\', post.published_at) = :m', { y: `${targetYear}`, m: targetMonth.toString().padStart(2, '0') })
            } else if (dbType.includes('postgres')) {
                postsQb.andWhere('EXTRACT(YEAR FROM post.published_at) = :y AND EXTRACT(MONTH FROM post.published_at) = :m', { y: targetYear, m: targetMonth })
            } else {
                postsQb.andWhere('YEAR(post.published_at) = :y AND MONTH(post.published_at) = :m', { y: targetYear, m: targetMonth })
            }

            applyPostOrdering(postsQb, {
                alias: 'post',
                orderBy: 'publishedAt',
                order: 'DESC',
                prioritizePinned: true,
            })
            postsQb.skip((query.page - 1) * query.limit)
            postsQb.take(query.limit)

            const [items, total] = await postsQb.getManyAndCount()
            applyPostsReadModelFromMetadata(items)

            // 处理作者哈希并保护隐私
            const isUserAdmin = session?.user && isAdmin(session.user.role)
            await processAuthorsPrivacy(items, !!isUserAdmin)

            return success(paginate(items, total, query.page, query.limit))
        },
    })
})
