import { afterEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ref } from 'vue'
import PostDetailPage from './[id].vue'

const mockState = vi.hoisted(() => ({ status: 'published' }))

// Mock useAppFetch
vi.mock('@/composables/use-app-fetch', () => ({
    useAppFetch: vi.fn(() => ({
        data: ref({
            data: {
                id: '1',
                title: 'Test Post',
                slug: 'test-post',
                content: '<p>Test content</p>',
                status: mockState.status,
                visibility: 'public',
                createdAt: '2024-01-01',
                updatedAt: '2024-01-01',
            },
        }),
        pending: ref(false),
        error: ref(null),
        refresh: vi.fn(),
    })),
}))

afterEach(() => {
    mockState.status = 'published'
})

describe('posts/[id] page i18n', () => {
    it('草稿状态只渲染一个状态警告图标', async () => {
        mockState.status = 'draft'
        const wrapper = await mountSuspended(PostDetailPage)
        const banner = wrapper.find('.post-detail__status-banner')

        expect(banner.exists()).toBe(true)
        expect(banner.find('.caomei-message--warning').exists()).toBe(true)
        expect(banner.findAll('svg')).toHaveLength(1)
        expect(banner.text()).toContain('草稿')
        expect(banner.text()).not.toContain('pages.posts.status_warning')
    })

    it('应该装配真实公开页文案而不是显示 raw key', async () => {
        const wrapper = await mountSuspended(PostDetailPage)

        expect(wrapper.find('.post-detail__status-banner').exists()).toBe(false)

        const text = wrapper.text()

        // 验证主要 i18n key 不是 raw key
        expect(text).not.toContain('pages.error.404_title')
        expect(text).not.toContain('common.error_occurred')
        expect(text).not.toContain('pages.error.404_desc')
        expect(text).not.toContain('common.back_to_home')
        expect(text).not.toContain('common.retry')
        expect(text).not.toContain('pages.posts.status_warning')
    })

    it('应该显示页面容器', async () => {
        const wrapper = await mountSuspended(PostDetailPage)

        const page = wrapper.find('.post-detail')
        expect(page.exists()).toBe(true)
    })
})
