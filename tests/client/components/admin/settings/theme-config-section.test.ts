import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { defineComponent, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ThemeConfigSection from '@/components/admin/settings/theme-config-section.vue'

const themeState = vi.hoisted(() => ({
    settings: null as unknown,
    isLocked: null as unknown,
}))

vi.mock('@/composables/use-theme', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    useTheme: () => ({
        settings: themeState.settings,
        isLocked: themeState.isLocked,
    }),
}))

vi.mock('@/composables/use-theme-mode', () => ({
    useThemeMode: () => ref(false),
}))

const SelectStub = defineComponent({
    props: { modelValue: { type: String, default: '' }, disabled: Boolean },
    emits: ['update:modelValue', 'update:model-value'],
    template: '<button class="preset-select" :disabled="disabled" @click="$emit(\'update:modelValue\', \'green\'); $emit(\'update:model-value\', \'green\')">select</button>',
})

const SwitchStub = defineComponent({
    props: { modelValue: Boolean, disabled: Boolean },
    emits: ['update:modelValue'],
    template: '<button class="mourning-switch" :disabled="disabled" @click="$emit(\'update:modelValue\', true)">switch</button>',
})

const SlotStub = defineComponent({ template: '<div><slot /></div>' })

const ColorFieldStub = defineComponent({
    props: ['label', 'placeholder', 'locked', 'value', 'pickerValue'],
    emits: ['update:value', 'update:pickerValue', 'update:picker-value'],
    template: `<div class="color-field" :data-locked="String(locked)" :data-placeholder="placeholder">
        <button class="text-set" @click="$emit('update:value', '123456')" />
        <button class="text-clear" @click="$emit('update:value', '')" />
        <button class="picker-set" @click="$emit('update:pickerValue', 'abcdef'); $emit('update:picker-value', 'abcdef')" />
    </div>`,
})

function createI18nInstance() {
    return createI18n({ legacy: false, locale: 'zh-CN', messages: { 'zh-CN': {} } as never })
}

function createSettings() {
    return {
        themeAccentColor: '#111111',
        themeBorderRadius: null,
        themeDarkAccentColor: null,
        themeDarkPrimaryColor: null,
        themeDarkSurfaceColor: null,
        themeDarkTextColor: null,
        themeFaviconUrl: '',
        themeLogoUrl: '',
        themeMourningMode: false,
        themePreset: 'default',
        themePrimaryColor: '#000000',
        themeSurfaceColor: null,
        themeTextColor: null,
    }
}

function mountSection() {
    return mount(ThemeConfigSection, {
        global: {
            plugins: [createI18nInstance()],
            stubs: {
                AdminSettingsThemeColorField: ColorFieldStub,
                AppTooltip: SlotStub,
                CaomeiCard: SlotStub,
                CaomeiDivider: SlotStub,
                CaomeiSelect: SelectStub,
                CaomeiSwitch: SwitchStub,
                CaomeiTabContent: SlotStub,
                CaomeiTabList: SlotStub,
                CaomeiTabs: SlotStub,
                CaomeiTabTrigger: SlotStub,
                ClientOnly: SlotStub,
                SettingInput: { template: '<input class="setting-input">' },
            },
        },
    })
}

describe('theme-config-section', () => {
    beforeEach(() => {
        const settings = ref(createSettings())
        themeState.settings = settings
        themeState.isLocked = vi.fn((key: string) => key === 'themeLogoUrl')
    })

    it('renders light and dark color fields from the shared settings', () => {
        const wrapper = mountSection()

        expect(wrapper.findAll('.color-field')).toHaveLength(8)
        expect(wrapper.findAll('.color-field[data-locked="false"]')).toHaveLength(8)
        expect(wrapper.find('.mourning-switch').exists()).toBe(true)
    })

    it('associates the preset label with the select', () => {
        const wrapper = mountSection()

        expect(wrapper.find('label[for="themePreset"]').exists()).toBe(true)
        expect(wrapper.find('.preset-select').attributes('id')).toBe('themePreset')
    })

    it('clears manual overrides when a non-custom preset is selected', async () => {
        const settings = themeState.settings as { value: ReturnType<typeof createSettings> }
        const wrapper = mountSection()

        await wrapper.find('.preset-select').trigger('click')

        expect(settings.value.themePreset).toBe('green')
        expect(settings.value.themePrimaryColor).toBeNull()
        expect(settings.value.themeAccentColor).toBeNull()
        expect(settings.value.themeBorderRadius).toBeNull()
    })

    it('writes the mourning mode switch back to settings', async () => {
        const settings = themeState.settings as { value: ReturnType<typeof createSettings> }
        const wrapper = mountSection()

        await wrapper.find('.mourning-switch').trigger('click')

        expect(settings.value.themeMourningMode).toBe(true)
    })

    it('normalizes string "true" mourning mode as enabled', () => {
        const settings = themeState.settings as { value: Record<string, unknown> }
        settings.value.themeMourningMode = 'true'
        const wrapper = mountSection()

        expect(wrapper.findComponent(SwitchStub).props('modelValue')).toBe(true)
    })

    it('writes text and picker model updates back to settings', async () => {
        const settings = themeState.settings as { value: Record<string, unknown> }
        const wrapper = mountSection()
        const firstField = wrapper.findAll('.color-field')[0]!

        await firstField.find('.text-set').trigger('click')
        expect(settings.value.themePrimaryColor).toBe('#123456')

        await firstField.find('.picker-set').trigger('click')
        expect(settings.value.themePrimaryColor).toBe('#abcdef')

        await firstField.find('.text-clear').trigger('click')
        expect(settings.value.themePrimaryColor).toBeNull()
    })

    it('writes dark field updates and exposes preset placeholders', async () => {
        const settings = themeState.settings as { value: Record<string, unknown> }
        const wrapper = mountSection()
        const darkField = wrapper.findAll('.color-field')[4]!

        expect(darkField.attributes('data-placeholder')).toBe('#94a3b8')
        await darkField.find('.text-set').trigger('click')
        expect(settings.value.themeDarkPrimaryColor).toBe('#123456')
    })
})
