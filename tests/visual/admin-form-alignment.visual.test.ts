import { expect, test } from '@playwright/test'

/**
 * 管理端表单对齐回归（2026-12-09 UI 专项审计）：
 * 字段容器内的 caomei 控件必须铺满字段列（差值 ≤2px），
 * 防止「输入框宽、下拉窄」在设置页 / 列表页 / 个人设置再次出现。
 */
const ADMIN_ROUTES = [
    '/admin/posts',
    '/admin/friend-links',
    '/admin/external-links',
    '/admin/submissions',
    '/admin/calendar',
    '/admin/ad/placements',
    '/admin/ai',
    '/settings?tab=notifications',
    '/settings?tab=profile',
]

async function collectMismatches(page: import('@playwright/test').Page) {
    return page.evaluate(() => {
        const out: { label: string, width: number, containerWidth: number }[] = []
        for (const container of document.querySelectorAll('.setting-form-field__control, .form-group, .field')) {
            const containerWidth = container.getBoundingClientRect().width
            if (containerWidth < 200) {
                continue
            }
            for (const control of container.querySelectorAll(':scope > .caomei-select__field, :scope > .caomei-input, :scope > .caomei-multi-select, :scope > .caomei-date-picker, :scope > .caomei-auto-complete')) {
                const width = control.getBoundingClientRect().width
                if (Math.abs(width - containerWidth) > 2) {
                    const field = container.closest('.setting-form-field')
                    const label = field?.querySelector('.setting-form-field__label')?.textContent?.trim()
                        ?? container.closest('.form-group')?.querySelector('label')?.textContent?.trim()
                        ?? ''
                    out.push({ label, width: Math.round(width), containerWidth: Math.round(containerWidth) })
                }
            }
        }
        return out
    })
}

test.describe('管理端表单对齐', () => {
    test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width: 1600, height: 1000 })
    })

    for (const route of ADMIN_ROUTES) {
        test(`字段控件铺满字段列：${route}`, async ({ page }) => {
            await page.goto(route, { waitUntil: 'domcontentloaded' })
            await page.waitForTimeout(1500)
            expect(await collectMismatches(page)).toEqual([])
        })
    }

    test('设置页各页签字段控件铺满字段列', async ({ page }) => {
        await page.goto('/admin/settings', { waitUntil: 'domcontentloaded' })
        await page.waitForTimeout(2000)
        const tabs = await page.locator('[role="tab"]').allTextContents()
        expect(tabs.length).toBeGreaterThan(0)
        for (const tab of tabs) {
            await page.getByRole('tab', { name: tab, exact: true }).first().click().catch(() => undefined)
            await page.waitForTimeout(700)
            expect(await collectMismatches(page), `页签「${tab}」存在未铺满的控件`).toEqual([])
        }
    })
})
