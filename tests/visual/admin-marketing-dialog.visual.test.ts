import { test } from '@playwright/test'
import { VISUAL_THEMES, applyTheme, expectLocatorScreenshot, waitForVisualStable } from './helpers/visual'

/**
 * 视觉回归基线：营销「创建推送」弹窗内的 Markdown 编辑器态。
 *
 * 编辑器于第九十阶段切换为 `CaomeiRichTextEditor`；弹窗宽度固定 680px，
 * 此处覆盖弹窗整体，确保编辑器工具栏 / 预览布局与弹窗尺寸不漂移。
 */
test.describe('营销创建推送弹窗', () => {
    for (const theme of VISUAL_THEMES) {
        test(`admin-marketing-dialog-${theme}`, async ({ page }) => {
            await applyTheme(page, theme)
            await page.goto('/admin/marketing')
            await waitForVisualStable(page)
            await page.getByRole('heading', { name: '营销中心' }).waitFor({ state: 'visible' })

            await page.getByRole('button', { name: /创建推送/ }).first().click()
            const dialog = page.getByRole('dialog')
            await dialog.waitFor({ state: 'visible' })
            await dialog.locator('.admin-markdown-editor .cm-content').waitFor({ state: 'visible', timeout: 30000 })
            await waitForVisualStable(page)

            await expectLocatorScreenshot(dialog, `admin-marketing-dialog-${theme}.png`)
        })
    }
})
