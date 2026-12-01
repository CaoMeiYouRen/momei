import { computed, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createExpandedPreviewController } from './use-post-distribution-button.helpers'
import type { ExpandedDistributionPreview } from '@/utils/web/post-distribution-dialog'

const mocks = vi.hoisted(() => ({
    createMemosExpandedPreview: vi.fn(() => ({ channel: 'memos', title: 'memos-preview' })),
    createWechatSyncExpandedPreview: vi.fn(() => ({ channel: 'wechatsync', title: 'wechat-preview' })),
    renderDistributionPreviewHtml: vi.fn((value?: string | null) => `<p>${value ?? ''}</p>`),
}))

vi.mock('@/utils/web/post-distribution-dialog', () => ({
    createMemosExpandedPreview: mocks.createMemosExpandedPreview,
    createWechatSyncExpandedPreview: mocks.createWechatSyncExpandedPreview,
}))

vi.mock('@/utils/shared/post-distribution-preview-renderer', () => ({
    renderDistributionPreviewHtml: mocks.renderDistributionPreviewHtml,
}))

function createController(overrides: {
    memosPreview?: unknown
    expandedPreview?: unknown
} = {}) {
    const expandedPreview = ref<ExpandedDistributionPreview | null>(
        (overrides.expandedPreview as ExpandedDistributionPreview | undefined) ?? null,
    )
    const expandedPreviewVisible = ref(false)
    const memosPreview = computed(() => overrides.memosPreview ?? null)
    const showErrorToast = vi.fn()
    const showSuccessToast = vi.fn()

    const controller = createExpandedPreviewController({
        expandedPreview,
        expandedPreviewVisible,
        memosPreview: memosPreview as never,
        showErrorToast: showErrorToast as never,
        showSuccessToast: showSuccessToast as never,
        t: ((key: string) => key) as never,
    })

    return { controller, expandedPreview, expandedPreviewVisible, showErrorToast, showSuccessToast }
}

describe('createExpandedPreviewController', () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

    beforeEach(() => {
        vi.clearAllMocks()
    })

    afterEach(() => {
        if (originalClipboard) {
            Object.defineProperty(navigator, 'clipboard', originalClipboard)
        } else {
            // @ts-expect-error 清理测试注入的 clipboard
            delete navigator.clipboard
        }
        vi.unstubAllGlobals()
    })

    function stubClipboard(clipboard: Record<string, unknown>) {
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: clipboard,
        })
    }

    it('renders placeholder text for empty values and trims live values', () => {
        const { controller } = createController()

        expect(controller.renderPreviewValue()).toBe('pages.admin.posts.distribution.preview.empty')
        expect(controller.renderPreviewValue('   ')).toBe('pages.admin.posts.distribution.preview.empty')
        expect(controller.renderPreviewValue('  正文  ')).toBe('正文')
    })

    it('delegates markdown rendering with the empty placeholder and content profile', () => {
        const { controller } = createController()

        expect(controller.renderPreviewMarkdownHtml('# 标题', 'weibo')).toBe('<p># 标题</p>')
        expect(mocks.renderDistributionPreviewHtml).toHaveBeenCalledWith(
            '# 标题',
            'pages.admin.posts.distribution.preview.empty',
            { contentProfile: 'weibo' },
        )
    })

    it('opens and closes the expanded preview state', () => {
        const { controller, expandedPreview, expandedPreviewVisible } = createController()
        const preview = { channel: 'memos', title: 'x' } as never

        controller.openExpandedPreview(preview)
        expect(expandedPreview.value).toEqual(preview)
        expect(expandedPreviewVisible.value).toBe(true)

        controller.closeExpandedPreview()
        expect(expandedPreviewVisible.value).toBe(false)
    })

    it('does nothing when the memos preview is unavailable', () => {
        const { controller, expandedPreviewVisible } = createController()

        controller.openMemosPreviewDialog()

        expect(mocks.createMemosExpandedPreview).not.toHaveBeenCalled()
        expect(expandedPreviewVisible.value).toBe(false)
    })

    it('builds the memos expanded preview from the computed preview', () => {
        const { controller, expandedPreviewVisible } = createController({ memosPreview: { title: 'memos' } })

        controller.openMemosPreviewDialog()

        expect(mocks.createMemosExpandedPreview).toHaveBeenCalledWith({ title: 'memos' }, expect.any(Function))
        expect(expandedPreviewVisible.value).toBe(true)
    })

    it('builds the wechat sync expanded preview from the group', () => {
        const { controller, expandedPreviewVisible } = createController()
        const group = { channel: 'wechatsync' } as never

        controller.openWechatSyncPreviewDialog(group)

        expect(mocks.createWechatSyncExpandedPreview).toHaveBeenCalledWith(group, expect.any(Function))
        expect(expandedPreviewVisible.value).toBe(true)
    })

    it('reports an empty-preview error without reaching the clipboard', async () => {
        const writeText = vi.fn()
        stubClipboard({ writeText })
        const { controller, showErrorToast, showSuccessToast } = createController()

        await controller.copyExpandedPreviewContent()

        // 首参取 t('...preview.empty')，与「剪贴板不可用」分支（t('common.error_loading')）可区分
        expect(showErrorToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'pages.admin.posts.distribution.preview.empty' }),
            { fallbackKey: 'pages.admin.posts.distribution.preview.copy_formatted_failed' },
        )
        expect(writeText).not.toHaveBeenCalled()
        expect(showSuccessToast).not.toHaveBeenCalled()
    })

    it('treats a whitespace-only preview as empty', async () => {
        const writeText = vi.fn()
        stubClipboard({ writeText })
        const { controller, showErrorToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '   ' },
        })

        await controller.copyExpandedPreviewContent()

        expect(showErrorToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'pages.admin.posts.distribution.preview.empty' }),
            { fallbackKey: 'pages.admin.posts.distribution.preview.copy_formatted_failed' },
        )
        expect(writeText).not.toHaveBeenCalled()
    })

    it('reports an error when the clipboard API is unavailable', async () => {
        const { controller, showErrorToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '# hi' },
        })
        stubClipboard(undefined as never)

        await controller.copyExpandedPreviewContent()

        expect(showErrorToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'common.error_loading' }),
            { fallbackKey: 'pages.admin.posts.distribution.preview.copy_formatted_failed' },
        )
    })

    it('writes both plain text and html when ClipboardItem is supported', async () => {
        const write = vi.fn().mockResolvedValue(undefined)
        const writeText = vi.fn().mockResolvedValue(undefined)
        stubClipboard({ write, writeText })
        vi.stubGlobal('ClipboardItem', class {
            items: Record<string, unknown>

            constructor(items: Record<string, unknown>) {
                this.items = items
            }
        })
        const { controller, showSuccessToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: ' # hi ', contentProfile: 'weibo' },
        })

        await controller.copyExpandedPreviewContent()

        expect(write).toHaveBeenCalledTimes(1)
        expect(writeText).not.toHaveBeenCalled()
        const payload = write.mock.calls[0]![0] as { items: Record<string, Blob> }[]
        expect(payload[0]?.items['text/plain']).toBeInstanceOf(Blob)
        expect(payload[0]?.items['text/html']).toBeInstanceOf(Blob)
        expect(showSuccessToast).toHaveBeenCalledWith('pages.admin.posts.distribution.preview.copy_formatted_success')
    })

    it('falls back to writeText when ClipboardItem is missing', async () => {
        const write = vi.fn().mockResolvedValue(undefined)
        const writeText = vi.fn().mockResolvedValue(undefined)
        stubClipboard({ write, writeText })
        vi.stubGlobal('ClipboardItem', undefined)
        const { controller, showSuccessToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '# hi' },
        })

        await controller.copyExpandedPreviewContent()

        expect(write).not.toHaveBeenCalled()
        expect(writeText).toHaveBeenCalledWith('# hi')
        expect(showSuccessToast).toHaveBeenCalledWith('pages.admin.posts.distribution.preview.copy_formatted_success')
    })

    it('surfaces clipboard write failures as error toasts', async () => {
        stubClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) })
        const { controller, showErrorToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '# hi' },
        })

        await controller.copyExpandedPreviewContent()

        expect(showErrorToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'denied' }),
            { fallbackKey: 'pages.admin.posts.distribution.preview.copy_formatted_failed' },
        )
    })

    it('copies the rendered html variant and reports success', async () => {
        const writeText = vi.fn().mockResolvedValue(undefined)
        stubClipboard({ writeText })
        const { controller, showSuccessToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '# hi' },
        })

        await controller.copyExpandedPreviewRenderedHtml()

        expect(writeText).toHaveBeenCalledWith('<p># hi</p>')
        expect(showSuccessToast).toHaveBeenCalledWith('pages.admin.posts.distribution.preview.copy_rendered_html_success')
    })

    it('surfaces rendered html clipboard failures separately from the formatted copy', async () => {
        stubClipboard({ writeText: vi.fn().mockRejectedValue(new Error('offline')) })
        const { controller, showErrorToast } = createController({
            expandedPreview: { channel: 'memos', finalMarkdown: '# hi' },
        })

        await controller.copyExpandedPreviewRenderedHtml()

        expect(showErrorToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: 'offline' }),
            { fallbackKey: 'pages.admin.posts.distribution.preview.copy_rendered_html_failed' },
        )
    })
})
