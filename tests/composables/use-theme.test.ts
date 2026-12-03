import { describe, expect, it } from 'vitest'
import { PRESETS, resolveThemePresetDefinition } from '@/composables/use-theme'

describe('resolveThemePresetDefinition', () => {
    it('returns the matching preset for a known key', () => {
        expect(resolveThemePresetDefinition('green')).toBe(PRESETS.green)
    })

    it('falls back to default for nullish or unknown presets', () => {
        expect(resolveThemePresetDefinition(null)).toBe(PRESETS.default)
        expect(resolveThemePresetDefinition(undefined)).toBe(PRESETS.default)
        // 历史数据 / 手写 API 可能写入非法 preset；必须回退而不是返回 undefined。
        expect(resolveThemePresetDefinition('unknown-preset')).toBe(PRESETS.default)
    })
})

describe('resolveThemePresetDefinition prototype keys', () => {
    it('falls back for inherited object keys', () => {
        expect(resolveThemePresetDefinition('constructor')).toBe(PRESETS.default)
        expect(resolveThemePresetDefinition('toString')).toBe(PRESETS.default)
    })
})
