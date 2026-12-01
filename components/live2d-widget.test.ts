import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { nextTick, reactive, ref } from 'vue'

const mockRoute = reactive({
    path: '/',
})

const mockSiteConfig = ref({
    live2dEnabled: true,
})
const mockReaderSettings = ref({
    active: false,
})

const mockRunWhenIdle = vi.fn()
const mockCanLoadEffect = vi.fn(() => true)

vi.mock('@/composables/use-reader-mode', () => ({
    useReaderMode: () => ({
        settings: mockReaderSettings,
    }),
}))

mockNuxtImport('useRoute', () => () => mockRoute)
mockNuxtImport('useI18n', () => () => ({
    availableLocales: ['zh-CN', 'en-US'],
}))
mockNuxtImport('useMomeiConfig', () => () => ({
    siteConfig: mockSiteConfig,
}))
mockNuxtImport('useClientEffectGuard', () => () => ({
    canLoadEffect: mockCanLoadEffect,
    runWhenIdle: mockRunWhenIdle,
}))

import Live2dWidget from './live2d-widget.vue'

let wrapper: { unmount: () => void } | null = null

describe('Live2dWidget', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockRoute.path = '/'
        mockSiteConfig.value = {
            live2dEnabled: true,
        }
        mockReaderSettings.value = {
            active: false,
        }
        document.body.innerHTML = ''
    })

    afterEach(() => {
        wrapper?.unmount()
        wrapper = null
        document.body.innerHTML = ''
    })

    it('should schedule init on public content pages', async () => {
        mockRoute.path = '/en-US/about'

        wrapper = await mountSuspended(Live2dWidget)

        expect(mockRunWhenIdle).toHaveBeenCalledTimes(1)
    })

    it('should not schedule init on restricted pages', async () => {
        mockRoute.path = '/zh-CN/login'

        wrapper = await mountSuspended(Live2dWidget)

        expect(mockRunWhenIdle).not.toHaveBeenCalled()
    })

    it('should allow article detail routes with locale prefix', async () => {
        mockRoute.path = '/zh-CN/posts/hello-world'

        wrapper = await mountSuspended(Live2dWidget)

        expect(mockRunWhenIdle).toHaveBeenCalledTimes(1)
    })

    it('should hide and restore injected widget when route visibility changes', async () => {
        const waifu = document.createElement('div')
        waifu.id = 'waifu'
        waifu.style.display = 'none'
        document.body.appendChild(waifu)

        const toggle = document.createElement('div')
        toggle.id = 'waifu-toggle'
        toggle.style.display = 'none'
        document.body.appendChild(toggle)

        mockRoute.path = '/about'
        wrapper = await mountSuspended(Live2dWidget)

        expect(waifu.style.display).toBe('')
        expect(toggle.style.display).toBe('')

        mockRoute.path = '/submit'
        await nextTick()

        expect(waifu.style.display).toBe('none')
        expect(toggle.style.display).toBe('none')

        mockRoute.path = '/zh-CN/posts/demo'
        await nextTick()

        expect(waifu.style.display).toBe('')
        expect(toggle.style.display).toBe('')
    })

    it('should hide the widget when immersive reader mode is enabled', async () => {
        const waifu = document.createElement('div')
        waifu.id = 'waifu'
        document.body.appendChild(waifu)

        const toggle = document.createElement('div')
        toggle.id = 'waifu-toggle'
        document.body.appendChild(toggle)

        mockRoute.path = '/posts/demo'
        wrapper = await mountSuspended(Live2dWidget)

        expect(waifu.style.display).toBe('')

        mockReaderSettings.value.active = true
        await nextTick()

        expect(waifu.style.display).toBe('none')
        expect(toggle.style.display).toBe('none')
    })

    describe('外部资源加载', () => {
        const originalImage = window.Image

        beforeEach(() => {
            delete window.initWidget
            delete window.__live2dImagePatched
            ;(window as unknown as { Image: typeof Image }).Image = originalImage
            document.head.innerHTML = ''
        })

        afterEach(() => {
            vi.restoreAllMocks()
            delete window.initWidget
            delete window.__live2dImagePatched
            ;(window as unknown as { Image: typeof Image }).Image = originalImage
            document.head.innerHTML = ''
        })

        /** 拦截 head 插入，并在插入时同步触发 onload，避免真实网络请求。 */
        function autoLoadAppendedTags() {
            const appended: HTMLElement[] = []
            const spy = vi.spyOn(document.head, 'appendChild').mockImplementation(((node: HTMLElement) => {
                appended.push(node)
                const handler = (node as HTMLElement & { onload?: (() => void) | null }).onload
                handler?.()
                return node
            }) as never)

            return { appended, spy }
        }

        it('loads widget assets in order and merges parsed user options', async () => {
            const { appended } = autoLoadAppendedTags()
            const initWidget = vi.fn()
            window.initWidget = initWidget
            mockSiteConfig.value = { live2dEnabled: true, live2dScriptUrl: 'https://cdn.example/live2d' } as never

            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void
            expect(idle).toBeTypeOf('function')

            idle()
            await nextTick()
            await nextTick()

            // 路径缺尾斜杠时补全后再拼接资源名
            expect((appended[0] as HTMLLinkElement).href).toBe('https://cdn.example/live2d/waifu.css')
            expect((appended[1] as HTMLScriptElement).src).toBe('https://cdn.example/live2d/waifu-tips.js')
            expect(initWidget).toHaveBeenCalledWith(expect.objectContaining({
                waifuPath: 'https://cdn.example/live2d/waifu-tips.json',
                cubism2Path: 'https://cdn.example/live2d/live2d.min.js',
                tools: expect.arrayContaining(['hitokoto', 'quit']),
            }))
        })

        it('patches Image crossOrigin for the widget loader', async () => {
            autoLoadAppendedTags()
            window.initWidget = vi.fn()
            wrapper = await mountSuspended(Live2dWidget)

            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void
            idle()
            await nextTick()
            await nextTick()

            expect(window.__live2dImagePatched).toBe(true)
            const patched = new window.Image()
            expect(patched.crossOrigin).toBe('anonymous')
        })

        it('skips init quietly when the remote widget global is missing', async () => {
            const { appended } = autoLoadAppendedTags()
            const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void

            idle()
            await nextTick()
            await nextTick()

            // 正向锚点：资源确实加载完毕（路径已跑到守卫之后），再断言未进入 catch
            expect(appended).toHaveLength(2)
            // 守卫在 → 直接 return，不进入 catch；删守卫会抛 TypeError 并被 catch 记为告警，断言即红
            expect(warn).not.toHaveBeenCalled()
        })

        it('keeps the Image patch idempotent when it was already applied', async () => {
            const { appended } = autoLoadAppendedTags()
            window.initWidget = vi.fn()
            window.__live2dImagePatched = true
            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void

            idle()
            await nextTick()
            await nextTick()

            expect(appended).toHaveLength(2)
            expect(window.Image).toBe(originalImage)
        })

        it('swallows asset load failures without blocking the page', async () => {
            const appendSpy = vi.spyOn(document.head, 'appendChild').mockImplementation(((node: HTMLElement) => {
                const handler = (node as HTMLElement & { onerror?: (() => void) | null }).onerror
                handler?.()
                return node
            }) as never)
            const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
            const initWidget = vi.fn()
            window.initWidget = initWidget
            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void

            idle()
            await nextTick()
            await nextTick()

            expect(appendSpy).toHaveBeenCalled()
            expect(initWidget).not.toHaveBeenCalled()
            expect(warn).toHaveBeenCalledWith('Live2D init skipped:', expect.any(Error))
        })

        it('falls back to defaults when live2dOptionsJson is invalid', async () => {
            autoLoadAppendedTags()
            const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
            const initWidget = vi.fn()
            window.initWidget = initWidget
            mockSiteConfig.value = { live2dEnabled: true, live2dOptionsJson: '{not-json' } as never

            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void
            idle()
            await nextTick()
            await nextTick()

            expect(warn).toHaveBeenCalledWith('Invalid live2dOptionsJson, fallback to defaults')
            expect(initWidget).toHaveBeenCalledWith(expect.objectContaining({
                drag: false,
                logLevel: 'warn',
            }))
        })

        it('applies typed user overrides and ignores mistyped ones', async () => {
            autoLoadAppendedTags()
            const initWidget = vi.fn()
            window.initWidget = initWidget
            mockSiteConfig.value = {
                live2dEnabled: true,
                live2dOptionsJson: JSON.stringify({
                    waifuPath: '/custom/waifu.json',
                    cubism5Path: 'https://cdn.example/cubism5.js',
                    modelId: 3,
                    drag: true,
                    logLevel: 'info',
                    tools: ['hitokoto'],
                    cdnPath: 42,
                    logLevelTypo: 'verbose',
                }),
            } as never

            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void
            idle()
            await nextTick()
            await nextTick()

            expect(initWidget).toHaveBeenCalledWith(expect.objectContaining({
                waifuPath: '/custom/waifu.json',
                cubism5Path: 'https://cdn.example/cubism5.js',
                modelId: 3,
                drag: true,
                logLevel: 'info',
                tools: ['hitokoto'],
            }))
        })

        it('drops mistyped overrides instead of passing them through', async () => {
            autoLoadAppendedTags()
            const initWidget = vi.fn()
            window.initWidget = initWidget
            mockSiteConfig.value = {
                live2dEnabled: true,
                live2dOptionsJson: JSON.stringify({
                    modelId: '3',
                    drag: 'yes',
                    logLevel: 'verbose',
                    tools: ['hitokoto', 1],
                    cdnPath: 42,
                }),
            } as never

            wrapper = await mountSuspended(Live2dWidget)
            const idle = mockRunWhenIdle.mock.calls[0]?.[0] as () => void
            idle()
            await nextTick()
            await nextTick()

            const options = initWidget.mock.calls[0]?.[0] as Record<string, unknown>
            expect(options.modelId).toBeUndefined()
            expect(options.drag).toBe(false)
            expect(options.logLevel).toBe('warn')
            expect(options.tools).toEqual(['hitokoto', 'asteroids', 'switch-model', 'switch-texture', 'photo', 'info', 'quit'])
            expect(options.cdnPath).toBeUndefined()
        })
    })
})
