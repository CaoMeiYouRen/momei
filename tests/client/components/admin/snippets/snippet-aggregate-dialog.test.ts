import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { defineComponent } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SnippetAggregateDialog from '@/components/admin/snippets/snippet-aggregate-dialog.vue'

const toastShow = vi.hoisted(() => vi.fn())
const fetchMock = vi.hoisted(() => vi.fn())
const navigateToMock = vi.hoisted(() => vi.fn())
const clipboardWrite = vi.hoisted(() => vi.fn())

vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))
vi.mock('#imports', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    navigateTo: navigateToMock,
}))
vi.mock('#app', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    navigateTo: navigateToMock,
}))
vi.mock('caomei-ui', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    useToast: () => ({ show: toastShow }),
}))

const SlotStub = defineComponent({ template: '<div><slot /></div>' })

const ButtonStub = defineComponent({
    props: { disabled: Boolean, loading: Boolean },
    emits: ['click'],
    template: '<button :disabled="disabled" @click="$emit(\'click\')"><slot /></button>',
})

const InputStub = defineComponent({
    props: { modelValue: { type: [String, Number], default: '' }, disabled: Boolean },
    emits: ['update:modelValue'],
    template: '<input :value="modelValue" :disabled="disabled" @input="$emit(\'update:modelValue\', $event.target.value)">',
})

const SelectStub = defineComponent({
    props: { modelValue: { type: [String, Number], default: '' }, options: { type: Array, default: () => [] }, disabled: Boolean },
    emits: ['update:modelValue'],
    template: '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option></select>',
})

const SwitchStub = defineComponent({
    props: { modelValue: Boolean },
    emits: ['update:modelValue'],
    template: '<button class="switch" @click="$emit(\'update:modelValue\', !modelValue)" />',
})

function createI18nInstance() {
    return createI18n({ legacy: false, locale: 'zh-CN', messages: { 'zh-CN': {} } as never })
}

function mountDialog(selectedSnippetIds: string[] = []) {
    return mount(SnippetAggregateDialog, {
        props: { selectedSnippetIds, visible: true },
        global: {
            plugins: [createI18nInstance()],
            stubs: {
                CaomeiButton: ButtonStub,
                CaomeiDialog: SlotStub,
                CaomeiDivider: SlotStub,
                CaomeiInput: InputStub,
                CaomeiProgressSpinner: SlotStub,
                CaomeiSelect: SelectStub,
                CaomeiSwitch: SwitchStub,
            },
        },
    })
}

function buttonByText(wrapper: ReturnType<typeof mountDialog>, text: string) {
    return wrapper.findAll('button').find((button) => button.text().includes(text))
}

describe('snippet-aggregate-dialog', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
        vi.restoreAllMocks()
    })

    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockResolvedValue({ data: { metadata: { topic: '主题' }, scaffold: '# 大纲' } })
        vi.stubGlobal('navigator', { clipboard: { writeText: clipboardWrite } })
    })

    it('warns when generating from snippets without a selection', async () => {
        const wrapper = mountDialog([])

        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')

        expect(fetchMock).not.toHaveBeenCalled()
        expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ tone: 'warning' }))
    })

    it('generates a scaffold and renders it', async () => {
        const wrapper = mountDialog(['s1'])
        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')

        await vi.waitFor(() => expect(wrapper.find('.scaffold-preview-container').exists()).toBe(true))
        expect(fetchMock).toHaveBeenCalledWith('/api/ai/scaffold/generate', expect.objectContaining({
            body: expect.objectContaining({ snippetIds: ['s1'] }),
            method: 'POST',
        }))
        expect(wrapper.text()).toContain('大纲')
    })

    it('shows an error toast when scaffold generation fails', async () => {
        fetchMock.mockRejectedValueOnce({ data: { message: '生成失败' } })
        const wrapper = mountDialog(['s1'])

        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: '生成失败',
            tone: 'danger',
        })))
    })

    it('expands a section, copies the result and converts the scaffold to a post', async () => {
        const wrapper = mountDialog(['s1'])
        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')
        await vi.waitFor(() => expect(wrapper.find('.scaffold-preview-container').exists()).toBe(true))

        const sectionInput = wrapper.findAll('input')[0]!
        await sectionInput.setValue('第一节')
        fetchMock.mockResolvedValueOnce({ data: { expansion: '扩写内容' } })
        await buttonByText(wrapper, 'expand_btn')?.trigger('click')

        await vi.waitFor(() => expect(wrapper.find('.expansion-result-box').exists()).toBe(true))
        expect(fetchMock).toHaveBeenCalledWith('/api/ai/scaffold/expand-section', expect.objectContaining({
            body: expect.objectContaining({ sectionTitle: '第一节' }),
        }))

        await buttonByText(wrapper, 'apply_expansion')?.trigger('click')
        expect(clipboardWrite).toHaveBeenCalledWith('扩写内容')

        fetchMock.mockResolvedValueOnce({ data: { post: { id: 'post-1' } } })
        await buttonByText(wrapper, 'convert_to_post')?.trigger('click')

        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/admin/snippets/scaffold-to-post', expect.objectContaining({ method: 'POST' })))
        expect(toastShow).toHaveBeenLastCalledWith(expect.objectContaining({ description: 'pages.admin.snippets.convert_success' }))
    })

    it('reports expansion and conversion failures', async () => {
        const wrapper = mountDialog(['s1'])
        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')
        await vi.waitFor(() => expect(wrapper.find('.scaffold-preview-container').exists()).toBe(true))
        await wrapper.findAll('input')[0]!.setValue('第一节')

        fetchMock.mockRejectedValueOnce({ data: { message: '扩写失败' } })
        await buttonByText(wrapper, 'expand_btn')?.trigger('click')
        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ description: '扩写失败' })))

        fetchMock.mockRejectedValueOnce(new Error('convert failed'))
        await buttonByText(wrapper, 'convert_to_post')?.trigger('click')
        await vi.waitFor(() => expect(toastShow).toHaveBeenLastCalledWith(expect.objectContaining({ description: 'common.unexpected_error', tone: 'danger' })))
    })

    it('copies the scaffold and resets it', async () => {
        const wrapper = mountDialog(['s1'])
        await buttonByText(wrapper, 'generate_scaffold')?.trigger('click')
        await vi.waitFor(() => expect(wrapper.find('.scaffold-preview-container').exists()).toBe(true))

        const copyButton = wrapper.findAll('button').find((button) => button.text().includes('common.copy'))
        await copyButton?.trigger('click')
        expect(clipboardWrite).toHaveBeenCalledWith('# 大纲')

        const regenerateButton = wrapper.findAll('button').find((button) => button.text().includes('common.regenerate'))
        await regenerateButton?.trigger('click')
        expect(wrapper.find('.aggregate-options').exists()).toBe(true)
    })
})
