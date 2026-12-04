import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ThemeColorField from './theme-color-field.vue'

const TooltipStub = {
    props: ['content'],
    template: '<div class="tooltip-stub" :data-content="content"><slot /></div>',
}
const ColorPickerStub = {
    props: ['modelValue', 'format', 'disabled'],
    template: '<div class="picker-stub" :data-disabled="String(disabled)" />',
}
const InputStub = {
    props: ['modelValue', 'placeholder', 'disabled'],
    template: '<input class="input-stub" :data-disabled="String(disabled)" :placeholder="placeholder" />',
}

const global = {
    stubs: {
        AppTooltip: TooltipStub,
        CaomeiColorPicker: ColorPickerStub,
        CaomeiInput: InputStub,
    },
    mocks: {
        $t: (key: string) => key,
    },
}

describe('ThemeColorField', () => {
    it('renders editable controls without a lock', async () => {
        const wrapper = await mountSuspended(ThemeColorField, {
            props: {
                label: 'Primary',
                placeholder: '#123456',
                value: '#123456',
                pickerValue: '#123456',
                locked: false,
            },
            global,
        })

        expect(wrapper.find('.tooltip-stub').exists()).toBe(false)
        expect(wrapper.find('.picker-stub').attributes('data-disabled')).toBe('false')
        expect(wrapper.find('.input-stub').attributes('data-disabled')).toBe('false')
        expect(wrapper.find('.input-stub').attributes('placeholder')).toBe('#123456')
    })

    it('shows the env lock and disables controls when locked', async () => {
        const wrapper = await mountSuspended(ThemeColorField, {
            props: {
                label: 'Primary',
                value: '#123456',
                pickerValue: '#123456',
                locked: true,
            },
            global,
        })

        expect(wrapper.find('.tooltip-stub').exists()).toBe(true)
        expect(wrapper.find('.picker-stub').attributes('data-disabled')).toBe('true')
        expect(wrapper.find('.input-stub').attributes('data-disabled')).toBe('true')
    })
})
