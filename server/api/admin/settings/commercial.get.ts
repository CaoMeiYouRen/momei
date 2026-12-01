import { getSetting } from '@/server/services/setting'
import { requireAdmin } from '@/server/utils/permission'
import { SettingKey } from '@/types/setting'
import { success } from '@/server/utils/response'
import { getDemoCommercialSettingsPreview } from '@/server/utils/demo-settings'

export default defineEventHandler(async (event) => {
    await requireAdmin(event)

    if (useRuntimeConfig().public.demoMode) {
        return success(getDemoCommercialSettingsPreview())
    }

    const raw = await getSetting(SettingKey.COMMERCIAL_SPONSORSHIP)
    const parsedConfig: unknown = raw ? JSON.parse(raw) : null
    // 历史脏数据可能是数组 / 标量：只接受普通对象，其余回落默认值，避免展开出数字键或字符索引
    const config = parsedConfig && typeof parsedConfig === 'object' && !Array.isArray(parsedConfig)
        ? parsedConfig as Record<string, unknown>
        : { enabled: false, donationLinks: [], socialLinks: [] }

    return success({
        ...config,
        demoPreview: false,
    })
})
