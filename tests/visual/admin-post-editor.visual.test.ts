import { test } from '@playwright/test'
import { VISUAL_THEMES, applyTheme, expectLocatorScreenshot, waitForVisualStable } from './helpers/visual'

/**
 * 视觉回归基线：文章编辑页 Markdown 编辑器空态（浅色 / 深色）。
 *
 * 有内容 / 预览 / 窄屏态依赖 CodeMirror 光标与滚动位置，本机与 CI 渲染差异较大，
 * 暂由 E2E / 组件单测覆盖，待稳定后再补视觉基线（见 todo 90.5.1 剩余项）。
 *
 * 编辑器于第九十阶段由 `mavon-editor` 切换为 `CaomeiRichTextEditor`（`md-editor-v3`）；
 * 该页此前无基线（parity 因无稳定 id / heading 排除），本 spec 为其提供最小回归面。
 */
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
            await prepareEditor(page)
            const area = page.locator('.editor-area')

            await expectLocatorScreenshot(area, `admin-post-editor-empty-${theme}.png`)
        })
    }
})
