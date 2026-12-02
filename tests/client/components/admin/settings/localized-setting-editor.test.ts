import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { defineComponent } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LocalizedSettingEditor from '@/components/admin/settings/localized-setting-editor.vue'

const appFetchMock = vi.hoisted(() => vi.fn())
const toastShow = vi.hoisted(() => vi.fn())

vi.mock('caomei-ui', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    useToast: () => ({ show: toastShow }),
}))
vi.mock('@/composables/use-app-fetch', () => ({
    useAppApi: () => ({ $appFetch: appFetchMock }),
}))

const SlotStub = defineComponent({ template: '<div><slot /></div>' })

const InputStub = defineComponent({
    props: { modelValue: { type: String, default: '' }, disabled: Boolean, id: String },
    emits: ['update:modelValue', 'update:model-value'],
    template: '<input class="setting-input" :value="modelValue" :disabled="disabled" @input="$emit(\'update:modelValue\', $event.target.value); $emit(\'update:model-value\', $event.target.value)">',
})

const SelectStub = defineComponent({
    props: { modelValue: String, options: { type: Array, default: () => [] }, disabled: Boolean },
    emits: ['update:modelValue'],
    template: '<select class="locale-select" :disabled="disabled" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option></select>',
})

const ButtonStub = defineComponent({
    props: { disabled: Boolean, loading: Boolean, label: String },
    emits: ['click'],
    template: '<button class="ai-draft-btn" :disabled="disabled" @click="$emit(\'click\')">AI</button>',
})

function createI18nInstance() {
    return createI18n({ legacy: false, locale: 'zh-CN', messages: { 'zh-CN': {} } as never })
}

function mountEditor(overrides: Record<string, unknown> = {}) {
    return mount(LocalizedSettingEditor, {
        props: {
            fieldKey: 'site_description',
            inputId: 'site-description',
            label: '站点描述',
            modelValue: undefined,
            ...overrides,
        },
        global: {
            plugins: [createI18nInstance()],
            stubs: {
                AppTooltip: SlotStub,
                CaomeiButton: ButtonStub,
                CaomeiMessage: SlotStub,
                CaomeiSelect: SelectStub,
                SettingFormField: SlotStub,
                SettingInput: InputStub,
                SettingTextarea: InputStub,
            },
        },
    })
}

describe('localized-setting-editor', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        appFetchMock.mockResolvedValue({ data: { value: { version: 1, type: 'localized-text', locales: { 'zh-CN': 'AI 草稿' }, legacyValue: null } } })
    })

    it('shows the missing translation notice and empty input for an empty value', () => {
        const wrapper = mountEditor()

        expect((wrapper.find('.setting-input').element as HTMLInputElement).value).toBe('')
        expect(wrapper.text()).toContain('pages.admin.settings.system.localized.missing_translation')
    })

    it('writes a text value for the active locale', async () => {
        const wrapper = mountEditor({ modelValue: { version: 1, type: 'localized-text', locales: {}, legacyValue: null } })

        await wrapper.find('.setting-input').setValue('你好')

        const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as { locales: Record<string, string> }
        expect(emitted.locales['zh-CN']).toBe('你好')
    })

    it('removes the locale entry when the value is cleared', async () => {
        const wrapper = mountEditor({ modelValue: { version: 1, type: 'localized-text', locales: { 'zh-CN': '已有' }, legacyValue: null } })

        await wrapper.find('.setting-input').setValue('   ')

        const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as { locales: Record<string, string> }
        expect(emitted.locales['zh-CN']).toBeUndefined()
    })

    it('normalizes string list values', async () => {
        const wrapper = mountEditor({
            modelValue: { version: 1, type: 'localized-string-list', locales: {}, legacyValue: null },
            stringList: true,
        })

        await wrapper.find('.setting-input').setValue('a, b, a')

        const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as { locales: Record<string, string[]> }
        expect(emitted.locales['zh-CN']).toEqual(['a', 'b', 'a'])
    })

    it('shows legacy and env override notices from metadata', () => {
        const legacy = mountEditor({
            metadata: { isLocked: false, source: 'db', localized: { legacyFormat: true } },
        })
        expect(legacy.text()).toContain('pages.admin.settings.system.localized.legacy_title')

        const envLocked = mountEditor({
            metadata: { isLocked: true, source: 'env', localized: { legacyFormat: false } },
        })
        expect(envLocked.text()).toContain('pages.admin.settings.system.localized.env_override_legacy_title')
        expect(envLocked.find('.setting-input').attributes('disabled')).toBeDefined()
    })

    it('generates an AI draft from fallback content', async () => {
        const wrapper = mountEditor({
            modelValue: { version: 1, type: 'localized-text', locales: {}, legacyValue: '原始文案' },
        })

        await wrapper.find('.ai-draft-btn').trigger('click')

        await vi.waitFor(() => expect(appFetchMock).toHaveBeenCalledWith('/api/admin/settings/ai-localized-draft', expect.objectContaining({
            body: expect.objectContaining({ key: 'site_description', targetLocale: 'zh-CN' }),
            method: 'POST',
        })))
        expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({ tone: 'success' }))
        const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as { locales: Record<string, string> }
        expect(emitted.locales['zh-CN']).toBe('AI 草稿')
    })

    it('shows the AI draft failure message', async () => {
        appFetchMock.mockRejectedValueOnce(new Error('AI 服务不可用'))
        const wrapper = mountEditor({
            modelValue: { version: 1, type: 'localized-text', locales: {}, legacyValue: '原始文案' },
        })

        await wrapper.find('.ai-draft-btn').trigger('click')

        await vi.waitFor(() => expect(toastShow).toHaveBeenCalledWith(expect.objectContaining({
            description: 'AI 服务不可用',
            tone: 'danger',
        })))
    })

    it('shows the structured env override notice when metadata is structured', () => {
        const wrapper = mountEditor({
            metadata: { isLocked: true, source: 'env', localized: { structured: true } },
        })

        expect(wrapper.text()).toContain('pages.admin.settings.system.localized.env_override_structured_title')
    })

    it('previews the legacy fallback for locked fields without a locale value', () => {
        const wrapper = mountEditor({
            metadata: { isLocked: true, source: 'db', localized: { structured: false } },
            modelValue: { version: 1, type: 'localized-text', locales: {}, legacyValue: '旧版文案' },
        })

        expect((wrapper.find('.setting-input').element as HTMLInputElement).value).toBe('旧版文案')
        expect(wrapper.find('.setting-input').attributes('disabled')).toBeDefined()
    })

    it('serializes the active locale string list into the input', () => {
        const wrapper = mountEditor({
            modelValue: { version: 1, type: 'localized-string-list', locales: { 'zh-CN': ['a', 'b'] }, legacyValue: null },
            stringList: true,
        })

        expect((wrapper.find('.setting-input').element as HTMLInputElement).value).toBe('a, b')
    })

    it('switches the active locale and shows the fallback chain in the notice', async () => {
        const wrapper = mountEditor({
            modelValue: { version: 1, type: 'localized-text', locales: { 'zh-CN': '中文' }, legacyValue: null },
        })

        await wrapper.find('.locale-select').setValue('en-US')

        expect((wrapper.find('.locale-select').element as HTMLSelectElement).value).toBe('en-US')
        expect(wrapper.text()).toContain('pages.admin.settings.system.localized.missing_translation')
        expect((wrapper.find('.setting-input').element as HTMLInputElement).value).toBe('')
    })
})
