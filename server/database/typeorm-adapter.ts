import {
    type DataSource,
    type FindOptionsWhere,
    type ObjectLiteral,
    type EntityManager,
    type FindOptionsRelations,
    type FindOptionsSelect,
    LessThan,
    LessThanOrEqual,
    MoreThan,
    MoreThanOrEqual,
    Like,
    Not,
    In,
} from 'typeorm'
import { BetterAuthError, type DBFieldAttributeConfig, type DBFieldType, generateId } from 'better-auth'
import { getAuthTables } from 'better-auth/db'
import type { DBAdapter, BetterAuthOptions, Where, DBTransactionAdapter } from 'better-auth/types'

type CompatibleDBTransactionAdapter = DBTransactionAdapter & {
    consumeOne: <T>(data: {
        model: string
        where: Where[]
    }) => Promise<T | null>
}

type JoinOption = Record<string, boolean | {
    limit?: number
}>

type FieldAttribute = {
    type: DBFieldType
} & DBFieldAttributeConfig

function withApplyDefault(
    value: unknown,
    field: FieldAttribute,
    action: 'create' | 'update',
): unknown {
    if (action === 'update') {
        return value
    }
    if (value === undefined || value === null) {
        if (field.defaultValue) {
            if (typeof field.defaultValue === 'function') {
                return field.defaultValue()
            }
            return field.defaultValue
        }
    }
    return value
}

function toFindOptionsSelect(select?: string[]): FindOptionsSelect<any> | undefined {
    if (!select || select.length === 0) {
        return undefined
    }
    const result: Record<string, true> = {}
    for (const key of select) {
        result[key] = true
    }
    return result
}

function asRecordOrNull(value: unknown): Record<string, unknown> | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null
    }

    return value as Record<string, unknown>
}

function createTransformHelpers({
    dataSource,
    options,
    schema,
}: {
    dataSource: DataSource
    options: BetterAuthOptions
    schema: ReturnType<typeof getAuthTables>
}) {
    function getField(model: string, field: string): string {
        if (field === 'id') {
            return field
        }
        const modelSchema = schema[model]
        if (!modelSchema) {
            throw new Error(`Model ${model} not found in schema`)
        }
        const f = modelSchema.fields[field]
        return f?.fieldName || field
    }

    function convertOperatorToTypeORM(operator: string, value: unknown) {
        switch (operator) {
            case 'eq':
                return value
            case 'ne':
                return Not(value)
            case 'gt':
                return MoreThan(value)
            case 'lt':
                return LessThan(value)
            case 'gte':
                return MoreThanOrEqual(value)
            case 'lte':
                return LessThanOrEqual(value)
            case 'in':
                return In(value as unknown[])
            case 'contains':
                return Like(`%${String(value)}%`)
            case 'starts_with':
                return Like(`${String(value)}%`)
            case 'ends_with':
                return Like(`%${String(value)}`)
            default:
                return value
        }
    }

    function convertWhereToFindOptions(
        model: string,
        where?: Where[],
    ): FindOptionsWhere<ObjectLiteral> {
        if (!where || where.length === 0) {
            return {}
        }

        const findOptions: FindOptionsWhere<ObjectLiteral> = {}

        for (const w of where) {
            const field = getField(model, w.field)

            if (!w.operator || w.operator === 'eq') {
                findOptions[field] = w.value
            } else {
                findOptions[field] = convertOperatorToTypeORM(w.operator, w.value)
            }
        }

        return findOptions
    }

    function getModelName(model: string): string {
        const modelSchema = schema[model]
        if (!modelSchema) {
            throw new Error(`Model ${model} not found in schema`)
        }
        const modelName = modelSchema.modelName
        let entity = dataSource.entityMetadatas.find(
            (e) => e.name.toLowerCase() === modelName.toLowerCase() || e.tableName.toLowerCase() === modelName.toLowerCase(),
        )
        if (!entity && dataSource.options.entityPrefix) {
            const namingStrategy = dataSource.namingStrategy
            const tableName = namingStrategy.tableName(modelName, modelName)
            const prefixedName = (dataSource.options.entityPrefix + tableName).toLowerCase()
            entity = dataSource.entityMetadatas.find(
                (e) => e.tableName.toLowerCase() === prefixedName,
            )
        }
        return entity?.name || modelName
    }

    function getRelationName(model: string, joinedModel: string): string | undefined {
        const repositoryName = getModelName(model)
        const metadata = dataSource.getRepository(repositoryName).metadata
        const joinedModelName = getModelName(joinedModel)

        const relation = metadata.relations.find((r) => {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 历史数据/测试桩可能为缺省值，类型层未声明可空
            if (r.inverseEntityMetadata) {
                if (r.inverseEntityMetadata.name.toLowerCase() === joinedModelName.toLowerCase()) {
                    return true
                }
                if (r.inverseEntityMetadata.tableName.toLowerCase() === joinedModelName.toLowerCase()) {
                    return true
                }
            }

            let targetName = ''
            if (typeof r.target === 'string') {
                targetName = r.target
            } else if (typeof r.target === 'function') {
                targetName = (r.target).name
            }

            if (targetName.toLowerCase() === joinedModelName.toLowerCase()) {
                return true
            }

            const targetEntity = dataSource.entityMetadatas.find((e) => e.name === targetName || e.target === r.target)
            if (targetEntity) {
                if (targetEntity.name.toLowerCase() === joinedModelName.toLowerCase()) {
                    return true
                }
                if (targetEntity.tableName.toLowerCase() === joinedModelName.toLowerCase()) {
                    return true
                }
            }
            return false
        })

        if (relation) {
            return relation.propertyName
        }

        const relationByProp = metadata.relations.find((r) => r.propertyName === joinedModel)
        if (relationByProp) {
            return relationByProp.propertyName
        }
        return undefined
    }

    function convertJoinToRelations(
        model: string,
        join?: JoinOption,
    ): FindOptionsRelations<ObjectLiteral> | undefined {
        if (!join) {
            return undefined
        }
        const relations: FindOptionsRelations<ObjectLiteral> = {}

        for (const [joinedModel, joinConfig] of Object.entries(join)) {
            if (joinConfig === false) {
                continue
            }
            const relationName = getRelationName(model, joinedModel)
            if (relationName) {
                relations[relationName] = true
            }
        }
        return relations
    }

    const useDatabaseGeneratedId = options.advanced?.database?.generateId === false
    return {
        transformInput(
            data: Record<string, unknown>,
            model: string,
            action: 'create' | 'update',
            forceAllowId?: boolean,
        ): Record<string, unknown> {
            let transformedData: Record<string, unknown>
            if (action === 'update') {
                transformedData = {}
            } else if (forceAllowId && data.id) {
                transformedData = { id: data.id }
            } else if (useDatabaseGeneratedId) {
                transformedData = {}
            } else {
                transformedData = {
                    id: typeof options.advanced?.database?.generateId === 'function'
                        ? options.advanced.database.generateId({ model })
                        : data.id || generateId(),
                }
            }

            const modelSchema = schema[model]
            if (!modelSchema) {
                throw new Error(`Model ${model} not found in schema`)
            }

            const fields = modelSchema.fields
            for (const field in fields) {
                const value = data[field]
                const fieldConfig = fields[field]
                if (!fieldConfig) {
                    continue
                }

                if (value === undefined && (!fieldConfig.defaultValue || action === 'update')) {
                    continue
                }
                transformedData[fieldConfig.fieldName || field] = withApplyDefault(
                    value,
                    fieldConfig,
                    action,
                )
            }
            return transformedData
        },

        transformOutput(
            data: ObjectLiteral | null,
            model: string,
            select: string[] = [],
        ): Record<string, unknown> | null {
            if (!data) {
                return null
            }

            let transformedData: Record<string, unknown> = {}
            if (data.id || data._id) {
                if (select.length === 0 || select.includes('id')) {
                    transformedData = { id: data.id || data._id }
                } else {
                    transformedData = {}
                }
            } else {
                transformedData = {}
            }

            const modelSchema = schema[model]
            if (!modelSchema) {
                throw new Error(`Model ${model} not found in schema`)
            }

            const tableSchema = modelSchema.fields
            for (const key in tableSchema) {
                // id 已在上方按 `data.id || data._id` 归一，二次回写会用 `data.id` 覆盖 `_id` 结果。
                if (key === 'id') {
                    continue
                }
                if (select.length && !select.includes(key)) {
                    continue
                }
                const field = tableSchema[key]
                if (field) {
                    transformedData[key] = data[field.fieldName || key]
                }
            }

            return transformedData
        },

        convertWhereToFindOptions,
        getModelName,
        getField,
        convertJoinToRelations,
        getRelationName,
    }
}

export const typeormAdapter =
    (dataSource: DataSource) => (options: BetterAuthOptions): DBAdapter => {
        const schema = getAuthTables(options)

        const transformHelpers = createTransformHelpers({ dataSource, options, schema })

        const createAdapter = (manager: EntityManager): CompatibleDBTransactionAdapter => ({
            id: 'typeorm',
            async create<T extends Record<string, unknown>, R = T>(data: {
                model: string
                data: T
                select?: string[]
                forceAllowId?: boolean
            }): Promise<R> {
                const { model, data: values, select, forceAllowId } = data
                const transformed = transformHelpers.transformInput(values, model, 'create', forceAllowId)

                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const result = await repository.save(transformed)
                    return transformHelpers.transformOutput(result, model, select) as R
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to create ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async update<T>(data: {
                model: string
                where: Where[]
                update: Record<string, unknown>
                select?: string[]
            }): Promise<T | null> {
                const { model, where, update, select = [] } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const transformed = transformHelpers.transformInput(update, model, 'update')

                    if (where.length === 1) {
                        const updatedRecord = await repository.findOne({
                            where: findOptions,
                        })

                        if (updatedRecord) {
                            await repository.update(findOptions, transformed)
                            const result = await repository.findOne({
                                where: findOptions,
                            })
                            return transformHelpers.transformOutput(result, model, select) as T
                        }
                    }

                    await repository.update(findOptions, transformed)
                    return null
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to update ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async delete(data: { model: string, where: Where[] }): Promise<void> {
                const { model, where } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    await repository.delete(findOptions)
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to delete ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async consumeOne<T>(data: { model: string, where: Where[] }): Promise<T | null> {
                const { model, where } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    // 仓储来自 manager.getRepository(name)（any 面），经 unknown 收窄为对象映射
                    const target = asRecordOrNull(await repository.findOne({
                        where: findOptions,
                    }))

                    if (!target) {
                        return null
                    }

                    const targetId = target.id
                    if (typeof targetId !== 'string' && typeof targetId !== 'number') {
                        return null
                    }

                    const deleted = await repository.delete(
                        transformHelpers.convertWhereToFindOptions(model, [
                            ...where,
                            {
                                field: 'id',
                                value: targetId,
                                operator: 'eq',
                                connector: 'AND',
                            },
                        ]),
                    )

                    return deleted.affected && deleted.affected > 0
                        ? transformHelpers.transformOutput(target, model) as T
                        : null
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to consume ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async findOne<T>(data: {
                model: string
                where: Where[]
                select?: string[]
                join?: JoinOption
            }): Promise<T | null> {
                const { model, where, select, join } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const relations = transformHelpers.convertJoinToRelations(model, join)
                    const result = await repository.findOne({
                        where: findOptions,
                        select: toFindOptionsSelect(select),
                        relations,
                    })
                    const transformed = transformHelpers.transformOutput(result, model, select)
                    if (transformed && join) {
                        for (const [joinedModel, joinConfig] of Object.entries(join)) {
                            if (joinConfig === false) {
                                continue
                            }
                            const relationName = transformHelpers.getRelationName(model, joinedModel)
                            if (relationName && result && relationName in result) {
                                const relationData = result[relationName] as ObjectLiteral | ObjectLiteral[] | null | undefined
                                if (Array.isArray(relationData)) {
                                    transformed[relationName] = relationData.map((item: ObjectLiteral) => transformHelpers.transformOutput(item, joinedModel))
                                } else if (relationData) {
                                    transformed[relationName] = transformHelpers.transformOutput(relationData, joinedModel)
                                }
                            }
                        }
                    }
                    return transformed as T
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to find ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async findMany<T>(data: {
                model: string
                where?: Where[]
                limit?: number
                offset?: number
                sortBy?: { field: string, direction: 'asc' | 'desc' }
                join?: JoinOption
            }): Promise<T[]> {
                const { model, where, limit, offset, sortBy, join } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const relations = transformHelpers.convertJoinToRelations(model, join)

                    const result = await repository.find({
                        where: findOptions,
                        take: limit || 100,
                        skip: offset || 0,
                        order: sortBy?.field
                            ? {
                                [sortBy.field]: sortBy.direction === 'desc' ? 'DESC' : 'ASC',
                            }
                            : undefined,
                        relations,
                    })

                    return result.map((r) => {
                        const transformed = transformHelpers.transformOutput(r, model)
                        if (transformed && join) {
                            for (const [joinedModel, joinConfig] of Object.entries(join)) {
                                if (joinConfig === false) {
                                    continue
                                }
                                const relationName = transformHelpers.getRelationName(model, joinedModel)
                                if (relationName && relationName in r) {
                                    const relationData = r[relationName] as ObjectLiteral | ObjectLiteral[] | null | undefined
                                    if (Array.isArray(relationData)) {
                                        transformed[relationName] = relationData.map((item: ObjectLiteral) => transformHelpers.transformOutput(item, joinedModel))
                                    } else if (relationData) {
                                        transformed[relationName] = transformHelpers.transformOutput(relationData, joinedModel)
                                    }
                                }
                            }
                        }
                        return transformed
                    }) as T[]
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to find many ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async count(data) {
                const { model, where } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const result = await repository.count({ where: findOptions })
                    return result
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to count ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async updateMany(data) {
                const { model, where, update } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const transformed = transformHelpers.transformInput(update, model, 'update')

                    const result = await repository.update(findOptions, transformed)
                    return result.affected || 0
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to update many ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async deleteMany(data) {
                const { model, where } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const result = await repository.delete(findOptions)
                    return result.affected || 0
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to delete many ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },

            async incrementOne<T>(data: {
                model: string
                where: Where[]
                increment: Record<string, number>
                set?: Record<string, unknown>
            }): Promise<T | null> {
                const { model, where, increment, set } = data
                const repositoryName = transformHelpers.getModelName(model)
                const repository = manager.getRepository(repositoryName)

                try {
                    const findOptions = transformHelpers.convertWhereToFindOptions(model, where)
                    const target = await repository.findOne({ where: findOptions })

                    if (!target) {
                        return null
                    }

                    // Build increment expressions
                    const qb = repository.createQueryBuilder()
                        .update()
                        .set({
                            ...Object.fromEntries(
                                Object.entries(increment).map(([field, delta]) => [
                                    field,
                                    () => `"${field}" + ${delta}`,
                                ]),
                            ),
                            ...(set ? transformHelpers.transformInput(set, model, 'update') : {}),
                        })
                        .where(findOptions)

                    const result = await qb.execute()

                    if (result.affected && result.affected > 0) {
                        const updated = await repository.findOne({ where: findOptions })
                        return transformHelpers.transformOutput(updated, model) as T
                    }

                    return null
                } catch (error: unknown) {
                    throw new BetterAuthError(
                        `Failed to increment ${model}: ${error instanceof Error ? error.message : String(error)}`,
                    )
                }
            },
        })

        return {
            ...createAdapter(dataSource.manager),
            transaction<R>(
                callback: (trx: DBTransactionAdapter) => Promise<R>,
            ): Promise<R> {
                return dataSource.transaction(async (manager) => {
                    const adapter = createAdapter(manager)
                    return callback(adapter)
                })
            },
        }
    }

