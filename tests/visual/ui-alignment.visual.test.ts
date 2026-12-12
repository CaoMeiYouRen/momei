import { expect, test } from '@playwright/test'

/**
 * 表单 / 列表对齐回归：用真实浏览器的几何与计算样式锁定
 * [UI 设计 §3.1.1](../../docs/design/ui.md) 的约定，避免「只写 w-full 不生效」
 * 「flex 自动外边距把页面压成一列」「长列表不滚动」等问题再次回归。
 */
const VIEWPORT = { width: 1920, height: 1080 }

test.describe('UI 对齐约束', () => {
    test.beforeEach(async ({ page }) => {
        await page.setViewportSize(VIEWPORT)
    })

    test('分类页根节点撑满内容列且网格多列', async ({ page }) => {
        await page.goto('/categories', { waitUntil: 'domcontentloaded' })
        const root = page.locator('.categories-index').first()
        await expect(root).toBeVisible({ timeout: 30000 })
        const info = await root.evaluate((el) => {
            const grid = el.querySelector('.categories-index__grid')
            return {
                rootWidth: Math.round(el.getBoundingClientRect().width),
                columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
            }
        })
        /* 回归点：flex 自动外边距曾把根节点压到 162px，网格退化为 1 列 */
        expect(info.rootWidth).toBeGreaterThan(1000)
        expect(info.columns).toBeGreaterThanOrEqual(3)
    })

    test('文章正文与摘要铺满内容列', async ({ page }) => {
        await page.goto('/posts/hello-momei-test', { waitUntil: 'domcontentloaded' })
        await page.locator('.post-detail').waitFor({ state: 'visible', timeout: 30000 })
        const widths = await page.evaluate(() => {
            const width = (selector: string) => {
                const el = document.querySelector(selector)
                return el ? Math.round(el.getBoundingClientRect().width) : 0
            }
            return {
                main: width('.post-detail__main'),
                body: width('.markdown-body'),
                summary: width('.post-detail__summary-text'),
            }
        })
        expect(widths.body).toBeGreaterThan(800)
        expect(widths.summary).toBeGreaterThan(700)
        expect(Math.abs(widths.body - widths.summary)).toBeLessThan(120)
    })

    test('编辑器顶栏在 1440 下不产生页面级横向溢出', async ({ page }) => {
        const postResponse = await page.request.get('/api/posts/slug/hello-momei-test?language=zh-CN')
        const postPayload = await postResponse.json()
        const postId = postPayload?.data?.id
        expect(typeof postId).toBe('string')
        expect(postId.length).toBeGreaterThan(0)

        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto(`/admin/posts/${postId}`, { waitUntil: 'domcontentloaded' })
        await page.locator('.editor-layout').first().waitFor({ state: 'visible', timeout: 60000 })
        await page.locator('.top-bar-right').first().waitFor({ state: 'visible', timeout: 60000 })
        /* 等待 ResizeObserver 把顶栏实测高度写回 CSS 变量，避免固定等待掩盖同步缺陷。 */
        await page.waitForFunction(() => {
            const layout = document.querySelector('.editor-layout')
            const bar = document.querySelector('.top-bar')
            if (!layout || !bar) {
                return false
            }
            const value = getComputedStyle(layout).getPropertyValue('--editor-top-bar-height').trim()
            return Math.abs(Number.parseFloat(value) - bar.getBoundingClientRect().height) <= 1
        }, null, { timeout: 10000 })

        const geometry = await page.evaluate(() => {
            const bar = document.querySelector('.top-bar')
            const root = document.documentElement
            return {
                pageOverflow: root.scrollWidth - root.clientWidth,
                barOverflow: bar ? bar.scrollWidth - bar.clientWidth : null,
            }
        })

        /* 回归点：顶栏右侧操作组在 1440 下曾把页面撑出 126px 横向滚动。 */
        expect(geometry.pageOverflow).toBeLessThanOrEqual(1)
        expect(geometry.barOverflow).toBeLessThanOrEqual(1)
    })

    test('编辑器预览复用正文管线：代码组页签、无数学占位标签、公式不裁剪', async ({ page }) => {
        const content = [
            '$$',
            String.raw`I = \int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}`,
            '$$',
            '',
            '::: code-group',
            '',
            '```js [hello.js]',
            'console.log(\'Hello\')',
            '```',
            '',
            '```ts [hello.ts]',
            'console.log(\'Hello from TS\')',
            '```',
            '',
            ':::',
        ].join('\n')

        await page.goto('/admin/posts/new', { waitUntil: 'domcontentloaded' })
        const editor = page.locator('.admin-markdown-editor')
        await editor.locator('.cm-content').waitFor({ state: 'visible', timeout: 60000 })
        await editor.locator('.cm-content').fill(content)
        await page.waitForTimeout(800)

        const preview = page.locator('.markdown-editor-preview')
        /* 编辑器默认展开预览；仅在未展开时才点工具栏的「预览」按钮，避免把预览关掉。 */
        if (!await preview.isVisible().catch(() => false)) {
            await editor.locator('[title="预览"]').first().click()
        }
        await expect(preview).toBeVisible({ timeout: 15000 })
        await page.waitForTimeout(500)

        const previewHtml = await preview.innerHTML()
        expect(previewHtml).not.toContain('<$')
        expect(previewHtml).not.toContain('data-processed')

        const tabs = page.locator('.markdown-editor-preview .code-group-tabs button')
        await expect(tabs).toHaveCount(2)
        await expect(tabs.nth(0)).toHaveText('hello.js')
        await expect(tabs.nth(1)).toHaveText('hello.ts')

        const math = page.locator('.markdown-editor-preview .katex-display').first()
        await expect(math).toBeVisible({ timeout: 10000 })
        const geometry = await math.evaluate((element) => {
            const katex = element.querySelector('.katex')
            const displayRect = element.getBoundingClientRect()
            const katexRect = katex?.getBoundingClientRect()
            return {
                overflowY: getComputedStyle(element).overflowY,
                displayTop: displayRect.top,
                displayBottom: displayRect.bottom,
                katexTop: katexRect?.top ?? null,
                katexBottom: katexRect?.bottom ?? null,
            }
        })
        /* 预览与正文共用 CSS：不再用 overflow-y: hidden 裁剪积分上下限。 */
        expect(geometry.overflowY).toBe('visible')
        if (geometry.katexTop !== null && geometry.katexBottom !== null) {
            expect(geometry.katexTop).toBeGreaterThanOrEqual(geometry.displayTop - 2)
            expect(geometry.katexBottom).toBeLessThanOrEqual(geometry.displayBottom + 2)
        }
    })

    test('分发主弹窗内的预览弹窗层级高于主弹窗', async ({ page }) => {
        const postResponse = await page.request.get('/api/posts/slug/hello-momei-test?language=zh-CN')
        const postPayload = await postResponse.json()
        const postId = postPayload?.data?.id
        expect(typeof postId).toBe('string')
        expect(postId.length).toBeGreaterThan(0)

        /* 模拟 WeChatSync 扩展账号，走真实 UI 打开预览，不依赖扩展安装。 */
        await page.addInitScript(() => {
            (window as Window & { $syncer?: unknown }).$syncer = {
                getAccounts: (callback: (accounts: { type: string, title: string }[]) => void) => {
                    callback([{ type: 'wechat', title: '测试账号' }])
                },
                addTask: (_payload: unknown, _onStatus: unknown, onReady?: () => void) => {
                    onReady?.()
                },
            }
        })

        await page.goto(`/admin/posts/${postId}`, { waitUntil: 'domcontentloaded' })
        await page.locator('.top-bar').waitFor({ state: 'visible', timeout: 60000 })
        await page.waitForTimeout(1500)
        await page.locator('.post-distribution-button button').first().click()
        await page.locator('.post-distribution-dialog').first().waitFor({ state: 'visible', timeout: 30000 })

        const accountCheckbox = page.getByRole('checkbox', { name: '测试账号' }).first()
        await expect(accountCheckbox).toBeVisible({ timeout: 30000 })
        await accountCheckbox.check()
        const expandPreview = page.locator('.post-distribution-dialog__preview-launcher').first()
            .getByRole('button', { name: /展开|expand/i }).first()
        await expect(expandPreview).toBeVisible({ timeout: 15000 })
        await expandPreview.click()

        await expect(page.locator('.post-distribution-preview-dialog')).toBeVisible({ timeout: 10000 })

        const layers = await page.evaluate(() => {
            const read = (selector: string) => {
                const element = document.querySelector(selector)
                if (!element) {
                    return null
                }
                return { zIndex: getComputedStyle(element).zIndex }
            }
            const top = document.elementFromPoint(
                Math.round(window.innerWidth / 2),
                Math.round(window.innerHeight / 2),
            )
            let topLayer = 'other'
            if (top?.closest('.post-distribution-preview-dialog')) {
                topLayer = 'preview'
            } else if (top?.closest('.post-distribution-dialog')) {
                topLayer = 'main'
            }
            return {
                preview: read('.post-distribution-preview-dialog'),
                main: read('.post-distribution-dialog'),
                topLayer,
            }
        })

        /* 回归点：未传 zIndex 时两层同为 1001，后挂载的主弹窗会盖住预览。 */
        expect(layers.preview?.zIndex).toBe('1003')
        expect(layers.main?.zIndex).toBe('1001')
        expect(layers.topLayer).toBe('preview')

        /* 最终投递源码面板使用明确的代码块样式，标题不再重复「最终投递内容」。 */
        await expect(page.locator('.post-distribution-preview-dialog__panel--code')).toBeVisible()
        await expect(page.locator('.post-distribution-preview-dialog__code-surface')).toBeVisible()
    })

    test('订阅与通知的勾选区长列表限高滚动', async ({ page }) => {
        await page.goto('/settings?tab=notifications', { waitUntil: 'domcontentloaded' })
        const grid = page.locator('.subscription-settings__grid').first()
        await grid.waitFor({ state: 'visible', timeout: 30000 }).catch(() => undefined)
        if (await grid.count() === 0) {
            test.skip(true, '当前环境无分类订阅数据')
            return
        }
        const styles = await grid.evaluate((el) => {
            const style = getComputedStyle(el)
            return { maxHeight: Number.parseFloat(style.maxHeight), overflowY: style.overflowY }
        })
        expect(styles.maxHeight).toBeLessThanOrEqual(320)
        expect(styles.overflowY).toBe('auto')
    })

    test('通知投递筛选三列等宽', async ({ page }) => {
        await page.goto('/admin/notifications', { waitUntil: 'domcontentloaded' })
        const filters = page.locator('.notification-delivery-log-list__filters').first()
        await expect(filters).toBeVisible({ timeout: 30000 })
        const widths = await filters.evaluate((el) =>
            [...el.children].slice(0, 3).map((child) => Math.round(child.getBoundingClientRect().width)),
        )
        expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(2)
    })

    test('主题定制圆角字段使用 InputGroup', async ({ page }) => {
        await page.goto('/admin/settings/theme', { waitUntil: 'domcontentloaded' })
        await page.waitForTimeout(1500)
        /* 圆角等几何项位于「设置」页签下；先激活再断言，避免读默认页签。 */
        const settingsTab = page.getByRole('tab', { name: '设置', exact: true }).first()
        if (await settingsTab.count() > 0) {
            await settingsTab.click().catch(() => undefined)
        }
        const addon = page.locator('.caomei-input-group .addon').first()
        await addon.waitFor({ state: 'visible', timeout: 15000 }).catch(() => undefined)
        if (await addon.count() === 0) {
            test.skip(true, '当前 settings 页面入口未渲染主题定制表单')
            return
        }
        await expect(addon).toBeVisible({ timeout: 15000 })
    })

    test('文章设置栏的输入组合无缝隙', async ({ page }) => {
        await page.goto('/admin/posts/new', { waitUntil: 'domcontentloaded' })
        await page.locator('.admin-markdown-editor .cm-content').waitFor({ state: 'visible', timeout: 60000 })
        const settingsButton = page.getByRole('button', { name: /文章设置|设置/ }).first()
        if (await settingsButton.count() > 0) {
            await settingsButton.click().catch(() => undefined)
        }
        await page.waitForTimeout(800)
        const groups = await page.evaluate(() => [...document.querySelectorAll('.settings-sidebar .caomei-input-group')].map((group) => {
            const boxes = [...group.children].map((child) => child.getBoundingClientRect())
            const gaps = boxes.slice(1).map((box, index) => Math.round(box.left - (boxes[index]!.right)))
            return { count: boxes.length, gaps }
        }))
        const composite = groups.filter((group) => group.count > 1)
        expect(composite.length).toBeGreaterThan(0)
        for (const group of composite) {
            for (const gap of group.gaps) {
                /* 相邻成员用 -1px 重叠边框拼接，允许 ±1px 取整误差 */
                expect(Math.abs(gap)).toBeLessThanOrEqual(1)
            }
        }

        /* 组内 ghost 按钮必须带可见边框，否则会像「无边框图标悬浮在输入框外」 */
        const buttonBorders = await page.evaluate(() => [...document.querySelectorAll('.caomei-input-group > .caomei-button')].map((button) => {
            const style = getComputedStyle(button)
            return { width: style.borderTopWidth, style: style.borderTopStyle, color: style.borderTopColor }
        }))
        expect(buttonBorders.length).toBeGreaterThan(0)
        for (const border of buttonBorders) {
            expect(border.style).not.toBe('none')
            expect(Number.parseFloat(border.width)).toBeGreaterThanOrEqual(1)
            expect(border.color).not.toContain('rgba(0, 0, 0, 0)')
        }
    })

    test('顶栏通知面板限量且无横向滚动', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' })
        const trigger = page.locator('#notification-btn').first()
        if (await trigger.count() === 0) {
            test.skip(true, '未登录或无通知入口')
            return
        }
        await trigger.click()
        const list = page.locator('.notification-list').first()
        await list.waitFor({ state: 'visible', timeout: 15000 }).catch(() => undefined)
        if (await list.count() === 0) {
            return
        }
        const info = await list.evaluate((el) => ({
            items: el.children.length,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
        }))
        expect(info.items).toBeLessThanOrEqual(10)
        expect(info.scrollWidth).toBeLessThanOrEqual(info.clientWidth + 1)
    })
})
