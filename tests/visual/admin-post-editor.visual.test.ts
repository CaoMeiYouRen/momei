import { test } from '@playwright/test'
import { VISUAL_THEMES, applyTheme, expectLocatorScreenshot, waitForVisualStable } from './helpers/visual'

/**
 * 视觉回归基线：文章编辑页 Markdown 编辑器（空 / 有内容 / 预览三态）+ 窄屏。
 *
 * 编辑器于第九十阶段由 `mavon-editor` 切换为 `CaomeiRichTextEditor`（`md-editor-v3`）；
 * 该页此前无基线（parity 因无稳定 id / heading 排除），本 spec 为其提供最小回归面。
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

test.describe('文章编辑页：Markdown 编辑器', () => {
    for (const theme of VISUAL_THEMES) {
        test(`admin-post-editor-${theme}`, async ({ page }) => {
            await applyTheme(page, theme)
            const editor = await prepareEditor(page)
            const area = page.locator('.editor-area')

            await expectLocatorScreenshot(area, `admin-post-editor-empty-${theme}.png`)

            await editor.locator('.cm-content').click()
            await page.keyboard.type(SAMPLE_CONTENT)
            await waitForVisualStable(page)
            await expectLocatorScreenshot(area, `admin-post-editor-content-${theme}.png`)

            const previewButton = area.locator('[title="预览"]').first()
            if (await previewButton.count()) {
                await previewButton.click()
                await waitForVisualStable(page)
                await expectLocatorScreenshot(area, `admin-post-editor-preview-${theme}.png`)
            }
        })
    }

    test('admin-post-editor-narrow-light', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await applyTheme(page, 'light')
        const editor = await prepareEditor(page)
        await editor.locator('.cm-content').click()
        await page.keyboard.type(SAMPLE_CONTENT)
        await waitForVisualStable(page)

        await expectLocatorScreenshot(page.locator('.editor-area'), 'admin-post-editor-narrow-light.png')
    })
})
