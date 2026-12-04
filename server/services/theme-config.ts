import { dataSource } from '@/server/database'
import { ThemeConfig } from '@/server/entities/theme-config'
import { Setting } from '@/server/entities/setting'
import type { ThemeConfigInput, ThemeConfigUpdateInput } from '@/utils/schemas/theme-config'
import { assignDefined, toPlainObject } from '@/server/utils/object'
import { SettingKey } from '@/types/setting'

/**
 * 获取所有主题方案
 */
export const getThemeConfigsService = async (): Promise<({ name: string, description: string | null, configData: string, previewImage: string | null, isSystem: boolean, id: string, createdAt: Date, updatedAt: Date } & { isActive: boolean })[]> => {
    const themeConfigRepo = dataSource.getRepository(ThemeConfig)
    const settingRepo = dataSource.getRepository(Setting)

    const [themeConfigs, activeThemeSetting] = await Promise.all([
        themeConfigRepo.find({
            order: {
                createdAt: 'DESC',
            },
        }),
        settingRepo.findOneBy({ key: SettingKey.THEME_ACTIVE_CONFIG_ID }),
    ])

    const activeConfigId = activeThemeSetting?.value || null

    return themeConfigs.map((themeConfig) => Object.assign(toPlainObject(themeConfig), {
        isActive: themeConfig.id === activeConfigId,
    }))
}

/**
 * 创建新主题方案
 */
export const createThemeConfigService = (body: ThemeConfigInput): Promise<ThemeConfig> => {
    const themeConfigRepo = dataSource.getRepository(ThemeConfig)
    const themeConfig = new ThemeConfig()

    assignDefined(themeConfig, body, ['name', 'description', 'configData', 'previewImage'])
    themeConfig.isSystem = false

    return themeConfigRepo.save(themeConfig)
}

/**
 * 更新主题方案
 */
export const updateThemeConfigService = async (id: string, body: ThemeConfigUpdateInput): Promise<ThemeConfig> => {
    const themeConfigRepo = dataSource.getRepository(ThemeConfig)
    const themeConfig = await themeConfigRepo.findOneBy({ id })

    if (!themeConfig) {
        throw createError({ statusCode: 404, statusMessage: 'Theme config not found' })
    }

    if (themeConfig.isSystem) {
        // 系统内置方案仅允许更新预览图或其他元数据，不允许破坏核心配置数据（可选逻辑）
        // 这里暂时允许更新，但通常系统方案应该标记为只读
    }

    assignDefined(themeConfig, body, ['name', 'description', 'configData', 'previewImage'])

    return themeConfigRepo.save(themeConfig)
}

/**
 * 删除主题方案
 */
export const deleteThemeConfigService = async (id: string): Promise<ThemeConfig> => {
    const themeConfigRepo = dataSource.getRepository(ThemeConfig)
    const themeConfig = await themeConfigRepo.findOneBy({ id })

    if (!themeConfig) {
        throw createError({ statusCode: 404, statusMessage: 'Theme config not found' })
    }

    if (themeConfig.isSystem) {
        throw createError({ statusCode: 403, statusMessage: 'System theme config cannot be deleted' })
    }

    return themeConfigRepo.remove(themeConfig)
}

/**
 * 应用主题方案
 * 将方案中的配置数据同步到 Setting 表
 */
export const applyThemeConfigService = async (id: string): Promise<{ success: boolean }> => {
    const themeConfigRepo = dataSource.getRepository(ThemeConfig)
    const settingRepo = dataSource.getRepository(Setting)

    const themeConfig = await themeConfigRepo.findOneBy({ id })
    if (!themeConfig) {
        throw createError({ statusCode: 404, statusMessage: 'Theme config not found' })
    }

    let config: Record<string, unknown> = {}
    try {
        config = JSON.parse(themeConfig.configData) as Record<string, unknown>
    } catch {
        throw createError({ statusCode: 400, statusMessage: 'Invalid config data' })
    }

    // 将配置项逐个保存到 Setting 表
    // 假设 config 包含 theme_primary_color, theme_border_radius 等键
    for (const [key, value] of Object.entries(config)) {
        let setting = await settingRepo.findOneBy({ key })
        if (!setting) {
            setting = new Setting()
            setting.key = key
        }
        // 只有非空值才更新，避免 null 覆盖已有的保底设置
        if (value !== null && typeof value !== 'undefined') {
            setting.value = typeof value === 'string' ? value : JSON.stringify(value)
            await settingRepo.save(setting)
        }
    }

    // 特殊：保存当前生效的画廊 ID (可选，用于在画廊中标注“使用中”)
    let activeSetting = await settingRepo.findOneBy({ key: SettingKey.THEME_ACTIVE_CONFIG_ID })
    if (!activeSetting) {
        activeSetting = new Setting()
        activeSetting.key = SettingKey.THEME_ACTIVE_CONFIG_ID
        activeSetting.description = '当前生效的主题方案 ID'
    }
    activeSetting.value = id
    await settingRepo.save(activeSetting)

    return { success: true }
}
