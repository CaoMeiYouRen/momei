import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SettingKey } from '@/types/setting'
import { getSettingDefaultValue } from '@/server/services/setting.constants'
import { getPublicSettings } from '@/server/services/public-settings'

const initializeDatabaseConnection = vi.fn()

vi.mock('@/server/database', () => ({
    initializeDatabaseConnection: () => initializeDatabaseConnection(),
}))

function createDataSource(options: {
    isInitialized?: boolean
    records?: { key: string, value: string }[]
}) {
    const find = vi.fn().mockResolvedValue(options.records ?? [])
    return {
        dataSource: {
            isInitialized: options.isInitialized ?? true,
            getRepository: vi.fn(() => ({ find })),
        },
        find,
    }
}

describe('getPublicSettings', () => {
    beforeEach(() => {
        initializeDatabaseConnection.mockReset()
    })

    it('数据源未初始化时返回 null', async () => {
        initializeDatabaseConnection.mockResolvedValue(createDataSource({ isInitialized: false }).dataSource)

        await expect(getPublicSettings([SettingKey.SITE_TITLE])).resolves.toBeNull()
    })

    it('按 key 与兼容键去重后一次性查询，并返回解析后的本地化值', async () => {
        const { dataSource, find } = createDataSource({
            records: [{
                key: SettingKey.SITE_TITLE,
                value: JSON.stringify({
                    version: 1,
                    type: 'localized-text',
                    locales: { 'zh-CN': '墨梅', 'en-US': 'Momei' },
                }),
            }],
        })
        initializeDatabaseConnection.mockResolvedValue(dataSource)

        const result = await getPublicSettings([SettingKey.SITE_TITLE, SettingKey.SITE_TITLE])

        expect(find).toHaveBeenCalledTimes(1)
        const firstCall = find.mock.calls[0]
        if (!firstCall) {
            throw new Error('repository.find was not called')
        }
        const lookup = firstCall[0].where.key.value as string[]
        expect(new Set(lookup).size).toBe(lookup.length)
        expect(lookup).toContain(SettingKey.SITE_TITLE)
        expect(result?.[SettingKey.SITE_TITLE]).toMatchObject({
            version: 1,
            locales: { 'zh-CN': '墨梅' },
        })
    })

    it('记录值不是合法本地化 JSON 时包装为 legacy 值', async () => {
        const { dataSource } = createDataSource({
            records: [{ key: SettingKey.SITE_TITLE, value: '旧的站点标题' }],
        })
        initializeDatabaseConnection.mockResolvedValue(dataSource)

        const result = await getPublicSettings([SettingKey.SITE_TITLE])

        expect(result?.[SettingKey.SITE_TITLE]).toMatchObject({
            legacyValue: '旧的站点标题',
            locales: {},
        })
    })

    it('无记录时按配置默认值回落（无默认值则为 null）', async () => {
        const { dataSource } = createDataSource({ records: [] })
        initializeDatabaseConnection.mockResolvedValue(dataSource)

        const result = await getPublicSettings([SettingKey.SITE_TITLE])

        const defaultRaw = getSettingDefaultValue(SettingKey.SITE_TITLE)
        const expected = defaultRaw === null || defaultRaw === undefined
            ? null
            : { version: 1, type: 'localized-text', locales: {}, legacyValue: defaultRaw }

        expect(result).toHaveProperty(SettingKey.SITE_TITLE)
        expect(result?.[SettingKey.SITE_TITLE]).toEqual(expected)
    })
})
