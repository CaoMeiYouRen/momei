import { expect, test } from '@playwright/test'
import { VISUAL_THEMES, applyTheme } from '../helpers/visual'
import { getMobileBudgetEntry, readMobileBudget } from './budget'
import { blockExternalRequests, mobileMask, waitForMobileStable, writeMobileReport } from './helpers'
import { MOBILE_READER_ROUTES } from './reader.routes'

/**
 * 移动端公开页视觉基线（390×844 / DPR 3）。
 *
 * 覆盖 12 条 reader 路由 × 明暗两套主题。与桌面基线层同口径：
 * - 只截视口首屏（默认 `fullPage: false`），避免长页面高度随数据变化；
 * - 动态区域一律遮蔽，不靠容差兜底（口径见 `./helpers.ts`）；
 * - 阈值按路由分档，读取 `./parity-budget.json`（未登记即失败），失败时按
 *   `test-results/visual-mobile/report/<name>.json` 与 `*-diff.png` 定位路由与区域。
 */
const budgetFile = readMobileBudget()

test.describe('移动端公开页视觉基线', () => {
    for (const route of MOBILE_READER_ROUTES) {
        for (const theme of VISUAL_THEMES) {
            const name = `${route.name}-${theme}`
            const entry = getMobileBudgetEntry(name, budgetFile)

            test(name, async ({ page }, testInfo) => {
                const report = {
                    name,
                    route: route.path,
                    theme,
                    tier: entry.tier,
                    budget: { maxDiffPixels: entry.maxDiffPixels },
                    outputDir: testInfo.outputDir,
                }

                try {
                    await applyTheme(page, theme)
                    await blockExternalRequests(page)
                    await page.goto(route.path, route.gotoWaitUntil ? { waitUntil: route.gotoWaitUntil } : undefined)

                    await waitForMobileStable(page, { lenient: route.stable === 'lenient' })

                    /* 就绪按标题锚点判定：页面错误态 / 骨架屏会因缺少标题而响亮失败，
                     * 而不是把错误页当作基线截下来。 */
                    await page.getByRole('heading', { name: route.heading, exact: true }).first().waitFor({ state: 'visible' })

                    /* 演示数据播种竞态：首次导航可能拿到空列表。与桌面 parity 的
                     * `requireSelector` 同口径，缺失锚点时刷新重试（有界）后再截图。 */
                    if (route.requireSelector) {
                        const deadline = Date.now() + 20000
                        while (Date.now() < deadline && await page.locator(route.requireSelector).count() === 0) {
                            await page.reload(route.gotoWaitUntil ? { waitUntil: route.gotoWaitUntil } : undefined)
                            await waitForMobileStable(page, { lenient: route.stable === 'lenient' })
                        }
                        await expect(page.locator(route.requireSelector).first()).toBeVisible({ timeout: 5000 })
                    }

                    await expect(page).toHaveScreenshot(`${name}.png`, {
                        mask: mobileMask(page),
                        maxDiffPixels: entry.maxDiffPixels,
                        threshold: budgetFile.meta.pixelThreshold,
                    })
                    writeMobileReport({ ...report, status: 'pass' })
                } catch (error) {
                    writeMobileReport({
                        ...report,
                        status: 'fail',
                        error: error instanceof Error ? error.message.slice(0, 2000) : String(error),
                    })
                    throw error
                }
            })
        }
    }
})

/**
 * 列表页空态基线（骨架屏基线转 backlog #6：Nuxt 路由导航等待数据完成，TEST_MODE 下无法稳定捕获 pending 态）。
 */
test.describe('移动端列表骨架屏', () => {
    for (const theme of VISUAL_THEMES) {
        const name = `mobile-posts-skeleton-${theme}`

        test(name, async ({ page }, testInfo) => {
            const entry = getMobileBudgetEntry(name, budgetFile)
            const report = { name, route: '/__visual/posts-skeleton', theme, tier: entry.tier, budget: { maxDiffPixels: entry.maxDiffPixels }, outputDir: testInfo.outputDir }

            try {
                await applyTheme(page, theme)
                await blockExternalRequests(page)
                /* 真实 `/posts` 的客户端 pending 被 Nuxt suspense 收敛；用 TEST_MODE 专用挂载页冻结骨架屏外观。 */
                await page.goto('/__visual/posts-skeleton', { waitUntil: 'domcontentloaded' })
                await page.getByRole('heading', { name: '文章列表', exact: true }).first().waitFor({ state: 'visible' })
                await expect(page.locator('.posts-page__skeleton').first()).toBeVisible()

                await expect(page).toHaveScreenshot(`${name}.png`, {
                    mask: mobileMask(page),
                    maxDiffPixels: entry.maxDiffPixels,
                    threshold: budgetFile.meta.pixelThreshold,
                })
                writeMobileReport({ ...report, status: 'pass' })
            } catch (error) {
                writeMobileReport({
                    ...report,
                    status: 'fail',
                    error: error instanceof Error ? error.message.slice(0, 2000) : String(error),
                })
                throw error
            }
        })
    }
})

test.describe('移动端列表数据态', () => {
    for (const theme of VISUAL_THEMES) {
        const emptyName = `mobile-posts-empty-${theme}`

        test(emptyName, async ({ page }, testInfo) => {
            const entry = getMobileBudgetEntry(emptyName, budgetFile)
            const report = { name: emptyName, route: '/posts?page=2', theme, tier: entry.tier, budget: { maxDiffPixels: entry.maxDiffPixels }, outputDir: testInfo.outputDir }
            try {
                await applyTheme(page, theme)
                await blockExternalRequests(page)
                await page.goto('/posts?page=2', { waitUntil: 'domcontentloaded' })
                await waitForMobileStable(page, { lenient: true })
                const emptyState = page.locator('.app-empty-state')
                await expect(emptyState).toBeVisible()
                await expect(emptyState).toHaveScreenshot(`${emptyName}.png`, { maxDiffPixels: entry.maxDiffPixels, threshold: budgetFile.meta.pixelThreshold })
                writeMobileReport({ ...report, status: 'pass' })
            } catch (error) {
                writeMobileReport({ ...report, status: 'fail', error: error instanceof Error ? error.message.slice(0, 2000) : String(error) })
                throw error
            }
        })

    }
})
