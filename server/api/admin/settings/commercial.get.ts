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
    const config = (raw ? JSON.parse(raw) : { enabled: false, donationLinks: [], socialLinks: [] }) as Record<string, unknown>

    return success({
        ...config,
        demoPreview: false,
    })
})
