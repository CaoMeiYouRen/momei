import { test } from '@playwright/test'
import { VISUAL_THEMES, applyTheme, expectLocatorScreenshot, waitForVisualStable } from './helpers/visual'

/**
 * 视觉回归基线：文章编辑页 Markdown 编辑器（空态 + 内容态 + 预览态 + 窄屏）。
 *
 * 编辑器于第九十阶段由 `mavon-editor` 切换为 `CaomeiRichTextEditor`（`md-editor-v3`）；
 * 该页此前无基线（parity 因无稳定 id / heading 排除），本 spec 为其提供最小回归面。
 *
 * 内容态与预览态在截图前显式 blur 并把滚动位置归零，避免 CodeMirror 光标 / 滚动位置
 * 造成跨环境像素抖动。
 */
const SAMPLE_CONTENT = [
    '# 编辑器基线标题',
    '',
    '这是一段用于视觉回归的正文。',
    '',
    '- 列表项一',
    '- 列表项二',
    '',
    '```ts',
    'const answer = 42',
    '```',
].join('\n')

async function prepareEditor(page: import('@playwright/test').Page) {
    await page.goto('/admin/posts/new')
    const editor = page.locator('.admin-markdown-editor')
    await editor.locator('.cm-content').waitFor({ state: 'visible', timeout: 30000 })
    await waitForVisualStable(page)
    return editor
}

async function fillAndReset(page: import('@playwright/test').Page, editor: import('@playwright/test').Locator) {
    await editor.locator('.cm-content').fill(SAMPLE_CONTENT)
    await page.evaluate(() => {
        (document.activeElement as HTMLElement | null)?.blur()
    })
    await editor.locator('.cm-scroller').evaluate((element) => {
        element.scrollTop = 0
    })
    await waitForVisualStable(page)
}

test.describe('文章编辑页：Markdown 编辑器', () => {
    for (const theme of VISUAL_THEMES) {
        test(`admin-post-editor-${theme}`, async ({ page }) => {
            await applyTheme(page, theme)
            const editor = await prepareEditor(page)
            const area = page.locator('.editor-area')

            await expectLocatorScreenshot(area, `admin-post-editor-empty-${theme}.png`)

            await fillAndReset(page, editor)
            await expectLocatorScreenshot(editor.locator('.md-editor-input-wrapper'), `admin-post-editor-content-${theme}.png`)

            await area.locator('[title="预览"]').first().click()
            await waitForVisualStable(page)
            await expectLocatorScreenshot(editor.locator('.md-editor-preview-wrapper'), `admin-post-editor-preview-${theme}.png`)
        })
    }

    test('admin-post-editor-narrow-light', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await applyTheme(page, 'light')
        const editor = await prepareEditor(page)
        await fillAndReset(page, editor)

        await expectLocatorScreenshot(editor.locator('.md-editor'), 'admin-post-editor-narrow-light.png')
    })
})
