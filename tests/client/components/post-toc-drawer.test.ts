import { mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PostTocDrawer from '@/components/post-toc-drawer.vue'

const ButtonStub = defineComponent({
    emits: ['click'],
    template: '<button class="toc-trigger" @click="$emit(\'click\')"><slot /></button>',
})

const DrawerStub = defineComponent({
    props: { open: { type: Boolean, default: false } },
    emits: ['update:open'],
    template: '<div class="toc-drawer" :data-open="String(open)"><slot /></div>',
})

const TocStub = defineComponent({
    emits: ['navigate'],
    template: '<button class="toc-nav" @click="$emit(\'navigate\', \'heading-1\')"><slot /></button>',
})

function mountDrawer() {
    return mount(PostTocDrawer, {
        props: { content: '# Heading' },
        global: {
            plugins: [createI18n({
                legacy: false,
                locale: 'zh-CN',
                messages: { 'zh-CN': { components: { toc: { title: '目录' } } } } as never,
            })],
            stubs: {
                CaomeiButton: ButtonStub,
                CaomeiDrawer: DrawerStub,
                TableOfContents: TocStub,
            },
        },
    })
}

describe('post-toc-drawer', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('opens the drawer from the trigger and follows external open changes', async () => {
        const wrapper = mountDrawer()
        expect(wrapper.find('.toc-drawer').attributes('data-open')).toBe('false')

        await wrapper.find('.toc-trigger').trigger('click')
        expect(wrapper.find('.toc-drawer').attributes('data-open')).toBe('true')

        wrapper.findComponent(DrawerStub).vm.$emit('update:open', false)
        await nextTick()
        expect(wrapper.find('.toc-drawer').attributes('data-open')).toBe('false')
    })

    it('closes the drawer and scrolls to the heading after navigation', async () => {
        const wrapper = mountDrawer()
        const element = {
            getBoundingClientRect: () => ({ top: 200 }),
        } as unknown as HTMLElement
        vi.spyOn(document, 'getElementById').mockReturnValue(element)
        const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
        vi.spyOn(window, 'getComputedStyle').mockReturnValue({ overflow: 'auto' } as CSSStyleDeclaration)

        await wrapper.find('.toc-trigger').trigger('click')
        await wrapper.find('.toc-nav').trigger('click')
        await nextTick()
        await nextTick()

        expect(wrapper.find('.toc-drawer').attributes('data-open')).toBe('false')
        expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'smooth', top: 120 })
    })

    it('waits for the body scroll lock to be released before scrolling', async () => {
        const wrapper = mountDrawer()
        const element = {
            getBoundingClientRect: () => ({ top: 10 }),
        } as unknown as HTMLElement
        vi.spyOn(document, 'getElementById').mockReturnValue(element)
        const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
        const computed = vi.spyOn(window, 'getComputedStyle')
            .mockReturnValueOnce({ overflow: 'hidden' } as CSSStyleDeclaration)
            .mockReturnValue({ overflow: 'auto' } as CSSStyleDeclaration)
        const rafCallbacks: FrameRequestCallback[] = []
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
            rafCallbacks.push(callback)
            return rafCallbacks.length
        })

        await wrapper.find('.toc-trigger').trigger('click')
        await wrapper.find('.toc-nav').trigger('click')
        await nextTick()
        await nextTick()

        expect(scrollSpy).not.toHaveBeenCalled()
        expect(computed).toHaveBeenCalled()
        rafCallbacks.shift()?.(0)
        expect(scrollSpy).toHaveBeenCalled()
    })

    it('does nothing when the target heading is missing', async () => {
        const wrapper = mountDrawer()
        vi.spyOn(document, 'getElementById').mockReturnValue(null)
        const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)

        await wrapper.find('.toc-trigger').trigger('click')
        await wrapper.find('.toc-nav').trigger('click')
        await nextTick()
        await nextTick()

        expect(scrollSpy).not.toHaveBeenCalled()
    })
})
