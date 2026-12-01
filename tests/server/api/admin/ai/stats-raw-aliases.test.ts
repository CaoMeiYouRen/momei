import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { AI_STATS_RAW_ALIASES, findMissingRawAliases } from '@/server/api/admin/ai/stats.get'

describe('findMissingRawAliases', () => {
    it('返回 raw 结果中缺失的别名', () => {
        expect(findMissingRawAliases({ totalTasks: '1', actualCost: '0' }, ['totalTasks', 'actualCost', 'quotaUnits']))
            .toEqual(['quotaUnits'])
    })

    it('空数组 / 空对象不视为漂移（无数据不等于别名错误）', () => {
        expect(findMissingRawAliases([], ['status', 'count'])).toEqual([])
        expect(findMissingRawAliases(undefined, ['count'])).toEqual([])
        expect(findMissingRawAliases(null, ['count'])).toEqual([])
    })

    it('数组按首行校验，标量结果视为全部缺失', () => {
        expect(findMissingRawAliases([{ status: 'completed', count: '2' }], ['status', 'count'])).toEqual([])
        expect(findMissingRawAliases([{ status: 'completed' }], ['status', 'count'])).toEqual(['count'])
        expect(findMissingRawAliases('oops', ['count'])).toEqual(['count'])
    })
})

describe('stats.get.ts 的 SQL 别名与常量表一致', () => {
    it('select / addSelect 的第二参数全覆盖且无多余别名', () => {
        const source = readFileSync(
            path.join(process.cwd(), 'server/api/admin/ai/stats.get.ts'),
            'utf8',
        )

        const sqlAliases = [...source.matchAll(/\.(?:select|addSelect)\([^\n]*?,\s*'([A-Za-z]+)'\)/gu)]
            .map((match) => match[1])
            .filter((alias): alias is string => Boolean(alias))

        const declaredAliases = Object.values(AI_STATS_RAW_ALIASES).flat()
        const uniqueSqlAliases = [...new Set(sqlAliases)].sort()
        const uniqueDeclared = [...new Set(declaredAliases)].sort()

        expect(uniqueSqlAliases).toEqual(uniqueDeclared)
    })
})
