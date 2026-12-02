import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import SnippetQuickCapture from '@/components/admin/snippets/snippet-quick-capture.vue'

const uploadFile = vi.hoisted(() => vi.fn())
const toastShow = vi.hoisted(() => vi.fn())
const fetchMock = vi.hoisted(() => vi.fn())

vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))

vi.mock('caomei-ui', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    useToast: () => ({ show: toastShow }),
}))

vi.mock('@/composables/use-upload', async () => {
    const { ref } = await import('vue')
    return {
        UploadType: { IMAGE: 'image' },
        useUpload: () => ({ uploadFile, uploading: ref(false) }),
    }
})

function createI18nInstance() {
    return createI18n({
        legacy: false,
        locale: 'zh-CN',
        fallbackLocale: 'zh-CN',
        messages: {
            'zh-CN': {
                common: {
                    delete: '删除',
                    error: '错误',
                    save: '保存',
                    save_failed: '保存失败',
                    save_success: '保存成功',
                    success: '成功',
                },
                pages: {
                    admin: {
                        snippets: {
                            quick_capture_placeholder: '记录一条灵感',
                            quick_capture_title: '快速捕捉',
                            upload_image: '上传图片',
                        },
                    },
                },
            },
        } as never,
    })
}

function mountComponent() {
    return mount(SnippetQuickCapture, {
        global: {
            plugins: [createI18nInstance()],
            stubs: {
                AppTooltip: { template: '<div><slot /></div>' },
                AppVoiceInputTrigger: true,
            },
        },
    })
}

describe('snippet-quick-capture', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockResolvedValue({ success: true })
        uploadFile.mockResolvedValue('https://cdn.example.com/image.png')
    })

    it('does not save when both content and media are empty', async () => {
        const wrapper = mountComponent()

        await wrapper.find('.save-btn').trigger('click')

        expect(fetchMock).not.toHaveBeenCalled()
    })

    it('saves the snippet and emits success', async () => {
        const wrapper = mountComponent()
        await wrapper.find('textarea').setValue('  灵感  ')
        await wrapper.find('.save-btn').trigger('click')
        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalled())

        expect(fetchMock).toHaveBeenCalledWith('/api/snippets', expect.objectContaining({
            method: 'POST',
            body: expect.objectContaining({ content: '  灵感  ', media: [], source: 'web' }),
        }))
        expect(wrapper.emitted('success')).toHaveLength(1)
        expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ tone: 'success' }))
        expect((wrapper.find('textarea').element as HTMLTextAreaElement).value).toBe('')
    })

    it('shows the API error message when saving fails', async () => {
        const wrapper = mountComponent()
        fetchMock.mockRejectedValueOnce({ data: { message: '服务不可用' } })
        await wrapper.find('textarea').setValue('内容')
        await wrapper.find('.save-btn').trigger('click')

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: '服务不可用',
            tone: 'danger',
        })))
        expect(wrapper.emitted('success')).toBeUndefined()
    })

    it('uploads selected files, renders media and removes one', async () => {
        const wrapper = mountComponent()
        uploadFile
            .mockResolvedValueOnce('https://cdn.example.com/a.png')
            .mockResolvedValueOnce('https://cdn.example.com/b.png')
        const input = wrapper.find('input[type="file"]')
        const files = [new File(['a'], 'a.png'), new File(['b'], 'b.png')]
        Object.defineProperty(input.element, 'files', { value: files, configurable: true })

        await input.trigger('change')

        await vi.waitFor(() => expect(wrapper.findAll('.media-item')).toHaveLength(2))
        expect(uploadFile).toHaveBeenCalledTimes(2)

        await wrapper.find('.media-item .remove-btn').trigger('click')
        expect(wrapper.findAll('.media-item')).toHaveLength(1)
    })

    it('ignores an empty file selection and keeps media when upload fails', async () => {
        const wrapper = mountComponent()
        uploadFile.mockRejectedValueOnce(new Error('upload failed'))
        const input = wrapper.find('input[type="file"]')
        Object.defineProperty(input.element, 'files', { value: [], configurable: true })

        await input.trigger('change')
        expect(uploadFile).not.toHaveBeenCalled()

        Object.defineProperty(input.element, 'files', {
            value: [new File(['a'], 'a.png')],
            configurable: true,
        })
        await input.trigger('change')
        await vi.waitFor(() => expect(uploadFile).toHaveBeenCalledTimes(1))
        expect(wrapper.findAll('.media-item')).toHaveLength(0)
    })
})
