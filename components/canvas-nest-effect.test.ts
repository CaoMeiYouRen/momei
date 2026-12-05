import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { ref } from 'vue'

const canvasNestState = vi.hoisted(() => {
    const instances: { container: unknown, options: unknown, destroy: ReturnType<typeof vi.fn> }[] = []
    class MockCanvasNest {
        destroy = vi.fn()

        constructor(public container: unknown, public options: unknown) {
            instances.push(this)
        }
    }

    return { instances, MockCanvasNest }
})

vi.mock('canvas-nest.js', () => ({
    default: canvasNestState.MockCanvasNest,
}))

const mockSiteConfig = ref<Record<string, unknown> | null>({})
const mockCanLoadEffect = vi.fn(() => true)
const mockRunWhenIdle = vi.fn((callback: () => void) => {
    callback()
})

mockNuxtImport('useMomeiConfig', () => () => ({
    siteConfig: mockSiteConfig,
}))
mockNuxtImport('useClientEffectGuard', () => () => ({
    canLoadEffect: mockCanLoadEffect,
    runWhenIdle: mockRunWhenIdle,
}))

import CanvasNestEffect from './canvas-nest-effect.vue'

let wrapper: { unmount: () => void } | null = null

describe('CanvasNestEffect', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        canvasNestState.instances.length = 0
        mockCanLoadEffect.mockReturnValue(true)
        mockRunWhenIdle.mockImplementation((callback: () => void) => {
            callback()
        })
        mockSiteConfig.value = {
            canvasNestEnabled: true,
            canvasNestMinWidth: 800,
        }
    })

    afterEach(() => {
        wrapper?.unmount()
        wrapper = null
    })

    it('initializes canvas nest with parsed options', async () => {
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            canvasNestOptionsJson: JSON.stringify({
                color: '1,2,3',
                pointColor: '4,5,6',
                opacity: 0.5,
                count: 12,
                zIndex: 3,
            }),
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(mockRunWhenIdle).toHaveBeenCalledTimes(1)
        expect(canvasNestState.instances).toHaveLength(1)
        expect(canvasNestState.instances[0]?.options).toMatchObject({
            color: '1,2,3',
            pointColor: '4,5,6',
            opacity: 0.5,
            count: 12,
            zIndex: 3,
        })
    })

    it('falls back to defaults for invalid JSON', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            canvasNestOptionsJson: '{invalid',
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(warn).toHaveBeenCalledWith('Invalid canvasNestOptionsJson, fallback to defaults')
        expect(canvasNestState.instances[0]?.options).toMatchObject({
            color: '0,0,0',
            pointColor: '0,0,0',
            opacity: 0.7,
            count: 88,
            zIndex: -1,
        })
    })

    it('ignores non-object JSON payloads', async () => {
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            canvasNestOptionsJson: '[1,2,3]',
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(canvasNestState.instances[0]?.options).toMatchObject({
            color: '0,0,0',
            opacity: 0.7,
        })
    })

    it('omits invalid option types', async () => {
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            canvasNestOptionsJson: JSON.stringify({
                color: 1,
                pointColor: null,
                opacity: '0.5',
                count: null,
                zIndex: {},
            }),
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(canvasNestState.instances[0]?.options).toMatchObject({
            color: '0,0,0',
            pointColor: '0,0,0',
            opacity: 0.7,
            count: 88,
            zIndex: -1,
        })
    })

    it('does not schedule when the effect guard rejects loading', async () => {
        mockCanLoadEffect.mockReturnValue(false)

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(mockRunWhenIdle).not.toHaveBeenCalled()
        expect(canvasNestState.instances).toHaveLength(0)
    })

    it('skips initialization when the container is already gone and avoids double init', async () => {
        const scheduledCallbacks: (() => void)[] = []
        mockRunWhenIdle.mockImplementation((callback: () => void) => {
            scheduledCallbacks.push(callback)
        })

        wrapper = await mountSuspended(CanvasNestEffect)
        wrapper.unmount()
        wrapper = null
        scheduledCallbacks[0]?.()
        await flushPromises()

        expect(canvasNestState.instances).toHaveLength(0)
    })

    it('destroys the canvas nest instance on unmount', async () => {
        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        const instance = canvasNestState.instances[0]
        expect(instance).toBeDefined()

        wrapper.unmount()
        wrapper = null

        expect(instance?.destroy).toHaveBeenCalledTimes(1)
    })

    it('does not initialize twice when the idle callback fires repeatedly', async () => {
        const scheduledCallbacks: (() => void)[] = []
        mockRunWhenIdle.mockImplementation((callback: () => void) => {
            scheduledCallbacks.push(callback)
        })

        wrapper = await mountSuspended(CanvasNestEffect)
        scheduledCallbacks[0]?.()
        await flushPromises()
        scheduledCallbacks[0]?.()
        await flushPromises()

        expect(canvasNestState.instances).toHaveLength(1)
    })

    it('handles a missing site config object', async () => {
        mockSiteConfig.value = null
        mockCanLoadEffect.mockReturnValue(false)

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(mockCanLoadEffect).toHaveBeenCalledWith(expect.objectContaining({
            enabled: false,
        }))
        expect(canvasNestState.instances).toHaveLength(0)
    })

    it('uses the shared effects min width when provided', async () => {
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            effectsMinWidth: 640,
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(mockCanLoadEffect).toHaveBeenCalledWith(expect.objectContaining({
            minWidth: 640,
        }))
    })

    it('accepts an options object without JSON parsing', async () => {
        mockSiteConfig.value = {
            ...mockSiteConfig.value,
            canvasNestOptionsJson: { color: '9,9,9' },
        }

        wrapper = await mountSuspended(CanvasNestEffect)
        await flushPromises()

        expect(canvasNestState.instances[0]?.options).toMatchObject({
            color: '9,9,9',
        })
    })
})
