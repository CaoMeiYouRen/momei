import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ThemeGalleryDialog from '@/components/admin/settings/theme-gallery-dialog.vue'

const toastShow = vi.hoisted(() => vi.fn())
const fetchMock = vi.hoisted(() => vi.fn())

vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))
vi.mock('caomei-ui', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    useToast: () => ({ show: toastShow }),
}))

function createI18nInstance() {
    return createI18n({
        legacy: false,
        locale: 'zh-CN',
        messages: {
            'zh-CN': {
                common: {
                    apply: '应用',
                    current: '当前',
                    delete: '删除',
                    error: '错误',
                    no_description: '暂无描述',
                    preview: '预览',
                    success: '成功',
                    system: '系统',
                },
                pages: {
                    admin: {
                        settings: {
                            theme: {
                                apply_success: '应用成功',
                                delete_success: '删除成功',
                                gallery_empty: '暂无主题',
                                gallery_fetch_error: '加载失败',
                                gallery_title: '主题画廊',
                            },
                        },
                    },
                },
            },
        } as never,
    })
}

const galleryItems = [
    { id: 'theme-1', isActive: false, isSystem: false, name: '主题一', description: '描述一', previewImage: 'https://cdn.example.com/1.png' },
    { id: 'theme-2', isActive: true, isSystem: true, name: '主题二', description: '', previewImage: '' },
]

async function mountDialog() {
    const wrapper = mount(ThemeGalleryDialog, {
        props: { modelValue: false },
        global: {
            plugins: [createI18nInstance()],
            stubs: {
                AppTooltip: { template: '<div><slot /></div>' },
                CaomeiDialog: {
                    props: ['open'],
                    template: '<div class="dialog-stub" :data-open="String(open)"><slot /></div>',
                },
            },
        },
    })
    await wrapper.setProps({ modelValue: true })
    return wrapper
}

describe('theme-gallery-dialog', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockResolvedValue({ data: galleryItems })
    })

    it('loads the gallery when opened and renders config cards', async () => {
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/admin/theme-configs'))
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))

        expect(wrapper.text()).toContain('主题一')
        expect(wrapper.text()).toContain('暂无描述')
    })

    it('shows a danger toast when loading fails', async () => {
        fetchMock.mockRejectedValueOnce(new Error('network'))
        await mountDialog()

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: '加载失败',
            tone: 'danger',
        })))
    })

    it('opens the image preview only for items with a preview image', async () => {
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))

        await wrapper.findAll('.theme-config-card__preview')[0]?.trigger('click')
        expect(wrapper.find('.image-preview-dialog img').attributes('src')).toBe('https://cdn.example.com/1.png')

        await wrapper.findAll('.theme-config-card__preview')[1]?.trigger('click')
        expect(wrapper.find('.image-preview-dialog img').attributes('src')).toBe('https://cdn.example.com/1.png')
    })

    it('applies a config, shows success and reloads the page', async () => {
        const reload = vi.fn()
        vi.spyOn(window, 'location', 'get').mockReturnValue({ reload } as unknown as Location)
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))

        const applyButtons = wrapper.findAll('.theme-config-card__actions button').filter((button) => button.text().includes('应用'))
        await applyButtons[0]?.trigger('click')

        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/admin/theme-configs/theme-1/apply', { method: 'POST' }))
        expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ tone: 'success' }))
        expect(reload).toHaveBeenCalled()
    })

    it('shows the API error when applying fails', async () => {
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))
        fetchMock.mockRejectedValueOnce({ data: { message: '应用失败' } })

        const applyButtons = wrapper.findAll('.theme-config-card__actions button').filter((button) => button.text().includes('应用'))
        await applyButtons[0]?.trigger('click')

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: '应用失败',
            tone: 'danger',
        })))
    })

    it('deletes a non-system config and refreshes the gallery', async () => {
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))

        const deleteButtons = wrapper.findAll('.theme-config-card__actions button').filter((button) => button.attributes('aria-label') === '删除')
        expect(deleteButtons).toHaveLength(1)
        await deleteButtons[0]?.trigger('click')

        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/admin/theme-configs/theme-1', { method: 'DELETE' }))
        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3))
        expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ tone: 'success' }))
    })

    it('shows the API error when deleting fails', async () => {
        const wrapper = await mountDialog()
        await vi.waitFor(() => expect(wrapper.findAll('.theme-config-card')).toHaveLength(2))
        fetchMock.mockRejectedValueOnce({ message: '删除失败' })

        const deleteButtons = wrapper.findAll('.theme-config-card__actions button').filter((button) => button.attributes('aria-label') === '删除')
        await deleteButtons[0]?.trigger('click')

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: '删除失败',
            tone: 'danger',
        })))
    })
})
