import { type SelectQueryBuilder, type Repository, type ObjectLiteral, type FindOptionsSelect, type FindOptionsWhere, In } from 'typeorm'
import { getLocaleRegistryItem } from '@/i18n/config/locale-registry'

function toFindOptionsSelect<T extends ObjectLiteral>(select?: readonly (keyof T)[]): FindOptionsSelect<T> | undefined {
    if (!select || select.length === 0) {
        return undefined
    }

    const findSelect = {} as FindOptionsSelect<T>
    for (const key of select) {
        (findSelect as Record<string, true>)[key as string] = true
    }

    return findSelect
}

export function resolveTranslationFallbackChain(language?: string): string[] {
    return [...getLocaleRegistryItem(language).fallbackChain]
}

/**
 * 为 QueryBuilder 应用翻译聚合逻辑
 * 仅显示目标语言版本，如果目标语言不存在则显示默认/第一个版本
 *
 * @param qb 主查询 QueryBuilder
 * @param repo 对应的 Repository (用于创建子查询)
 * @param options 配置项
 */
export function applyTranslationAggregation<T extends ObjectLiteral>(
    qb: SelectQueryBuilder<T>,
    repo: Repository<T>,
    options: {
        language?: string
        mainAlias: string
        subAlias?: string
        applyFilters?: (subQuery: SelectQueryBuilder<T>) => void
    },
): SelectQueryBuilder<T> {
    const { language = 'zh-CN', mainAlias, subAlias = 't2', applyFilters } = options
    const [preferredLanguage, ...fallbackLanguages] = resolveTranslationFallbackChain(language)
    const fallbackParams = fallbackLanguages.reduce<Record<string, string>>((acc, fallbackLanguage, index) => {
        acc[`fallbackLang${index}`] = fallbackLanguage
        return acc
    }, {})

    const languageSelectors = [
        `MIN(CASE WHEN ${subAlias}.language = :prefLang THEN ${subAlias}.id END)`,
        ...fallbackLanguages.map((_, index) => `MIN(CASE WHEN ${subAlias}.language = :fallbackLang${index} THEN ${subAlias}.id END)`),
    ]

    const subQuery = repo.createQueryBuilder(subAlias)
        .select(`COALESCE(${languageSelectors.join(', ')}, MIN(${subAlias}.id))`)
        .groupBy(`COALESCE(${subAlias}.translationId, ${subAlias}.id)`)

    if (applyFilters) {
        applyFilters(subQuery)
    }

    qb.andWhere(`${mainAlias}.id IN (${subQuery.getQuery()})`)
    qb.setParameter('prefLang', preferredLanguage)
    qb.setParameters(fallbackParams)
    qb.setParameters(subQuery.getParameters())

    return qb
}

/**
 * 获取并附加翻译信息
 * @param items 数据列表
 * @param repo 对应的 Repository
 * @param options 配置项
 */
export async function attachTranslations<T extends ObjectLiteral & { translationId: string | null, id: string, language: string }>(
    items: T[],
    repo: Repository<T>,
    options: {
        select?: (keyof T)[] | FindOptionsSelect<T>
    } = {},
): Promise<T[]> {
    if (items.length === 0) {
        return items
    }

    const selectOption = Array.isArray(options.select)
        ? toFindOptionsSelect(options.select)
        : options.select

    const translationIds = items
        .map((item) => item.translationId)
        .filter((id): id is string => id !== null)

    if (translationIds.length === 0) {
        items.forEach((item) => {
            (item as T & { translations: unknown[] }).translations = [{
                id: item.id,
                language: item.language,
                translationId: item.translationId,
            }]
        })
        return items
    }

    const allTranslations = await repo.find({
        where: { translationId: In(translationIds) } as FindOptionsWhere<T>,
        select: selectOption,
    })

    items.forEach((item) => {
        if (item.translationId) {
            (item as T & { translations: unknown[] }).translations = allTranslations
                .filter((t) => t.translationId === item.translationId)
                .map((t) => {
                    const trans: Record<string, unknown> = {
                        id: t.id,
                        language: t.language,
                        translationId: t.translationId,
                    }
                    // 如果有其他字段在 select 中，也一并带上
                    if (options.select) {
                        const keys = Array.isArray(options.select)
                            ? options.select
                            : Object.keys(options.select) as (keyof T)[]
                        keys.forEach((key) => {
                            trans[key as string] = t[key]
                        })
                    }
                    return trans
                })
        } else {
            (item as T & { translations: unknown[] }).translations = [{
                id: item.id,
                language: item.language,
                translationId: item.translationId,
            }]
        }
    })

    return items
}
