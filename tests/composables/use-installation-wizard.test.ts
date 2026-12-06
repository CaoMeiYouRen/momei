import { defineComponent } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'

const { fetchMock, navigateToMock } = vi.hoisted(() => ({
    fetchMock: vi.fn(),
    navigateToMock: vi.fn(),
}))

mockNuxtImport('useI18n', () => () => ({
    t: (key: string) => key,
}))

mockNuxtImport('navigateTo', () => navigateToMock)
vi.stubGlobal('$fetch', fetchMock)

async function flushPromises() {
    await Promise.resolve()
    await Promise.resolve()
    await new Promise((resolve) => setTimeout(resolve, 0))
}

async function mountComposable() {
    let composable: Record<string, any> | null = null
    const { useInstallationWizard } = await import('@/composables/use-installation-wizard')

    const TestComponent = defineComponent({
        setup() {
            composable = useInstallationWizard() as Record<string, any>
            return () => null
        },
    })

    await mountSuspended(TestComponent)
    await flushPromises()

    if (!composable) {
        throw new Error('useInstallationWizard was not initialized')
    }

    return composable
}

const statusResponse = {
    data: {
        installed: false,
        databaseConnected: true,
        hasUsers: false,
        hasInstallationFlag: false,
        envInstallationFlag: false,
        nodeVersion: 'v26.0.0',
        os: 'linux',
        databaseType: 'sqlite',
        databaseVersion: '3',
        isServerless: false,
        isNodeVersionSafe: true,
        runtime: 'node',
        envSettings: {
            site_title: { value: 'Env Title', isLocked: false, maskType: 'none', envKey: 'SITE_TITLE', lockReason: null },
        },
        deploymentDiagnostics: {},
    },
}

describe('useInstallationWizard', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockReset()
        navigateToMock.mockReset()
        fetchMock.mockResolvedValue(statusResponse)
    })

    it('暴露步骤、清单与语言/协议选项', async () => {
        const w = await mountComposable()

        expect(w.installationMode.value).toBe('production')
        expect(w.setupChecklist.value).toBeTruthy()
        expect(w.immediateChecklist.value).toBeTruthy()
        expect(w.languageOptions.value.length).toBeGreaterThan(0)
        expect(w.licenseOptions.value.length).toBeGreaterThan(0)
    })

    it('挂载时拉取安装状态并回填 ENV 站点标题', async () => {
        const w = await mountComposable()

        expect(fetchMock).toHaveBeenCalledWith('/api/install/status')
        expect(JSON.stringify(w.siteConfig.value.siteTitle)).toContain('Env Title')
    })

    it('已安装时跳转首屏，成功后按激活回调推进步骤', async () => {
        const w = await mountComposable()
        navigateToMock.mockResolvedValue(undefined)

        fetchMock.mockResolvedValueOnce({ data: { ...statusResponse.data, installed: true, envSettings: {} } })
        await w.fetchInstallationStatus()
        expect(navigateToMock).toHaveBeenCalledWith('/')

        fetchMock.mockResolvedValueOnce({ data: {} })
        await w.initDatabase()
        expect(w.dbInitSuccess.value).toBe(true)

        fetchMock.mockResolvedValueOnce({ data: {} })
        const siteActivate = vi.fn()
        await w.saveSiteConfig(siteActivate)
        expect(siteActivate).toHaveBeenCalledWith(4)

        fetchMock.mockResolvedValueOnce({ data: {} })
        const adminActivate = vi.fn()
        await w.createAdmin(adminActivate)
        expect(adminActivate).toHaveBeenCalledWith(5)

        fetchMock.mockResolvedValueOnce({ data: {} })
        await w.finalizeInstallation()
        expect(w.finalizeSuccess.value).toBe(true)
    })

    it('请求失败时写入错误文案并复位 loading', async () => {
        const w = await mountComposable()

        fetchMock.mockRejectedValueOnce(new Error('db failed'))
        await w.initDatabase()
        expect(w.dbInitLoading.value).toBe(false)
        expect(w.dbInitError.value).toBe('installation.database.error')

        fetchMock.mockRejectedValueOnce(new Error('site failed'))
        await w.saveSiteConfig(vi.fn())
        expect(w.siteConfigLoading.value).toBe(false)
        expect(w.siteConfigError.value).toBe('installation.siteConfig.error')

        fetchMock.mockRejectedValueOnce(new Error('extra failed'))
        const extraActivate = vi.fn()
        await w.saveExtraConfig(extraActivate)
        expect(extraActivate).toHaveBeenCalledWith(6)
        expect(w.extraConfigLoading.value).toBe(false)
    })

    it('打开管理设置时走登录重定向并触发跳转兜底', async () => {
        const w = await mountComposable()
        navigateToMock.mockRejectedValueOnce(new Error('router not ready'))

        await w.openAdminSettings()

        expect(w.finalizeLoading.value).toBe(false)
    })
})
