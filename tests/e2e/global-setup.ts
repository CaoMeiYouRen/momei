import fs from 'fs'
import path from 'path'
import { chromium, type FullConfig } from '@playwright/test'
import { TEST_ADMIN } from './helpers/auth.helper'

/**
 * Playwright 全局设置
 * 在所有测试运行前创建测试管理员账户
 */
async function globalSetup(config: FullConfig) {
    /* 必须按名字取主实例的 baseURL：门禁层有第二个 project（未安装态 3002），
     * 若目录顺序被调整而仍取 `projects[0]`，登录会打到 3002 并使 admin 用例整体失去鉴权态。 */
    const primaryProject = config.projects.find((project) => project.name === 'chromium-visual-parity')
        ?? config.projects[0]
    const baseURL = primaryProject?.use?.baseURL ?? 'http://127.0.0.1:3001'
    const authFile = path.resolve(process.cwd(), 'tests/e2e/.auth/admin.json')
    const browser = await chromium.launch()
    const context = await browser.newContext({
        baseURL,
    })
    const page = await context.newPage()

    // 通用请求头，包含 Origin
    const headers = {
        'Content-Type': 'application/json',
        Origin: baseURL,
    }

    try {
        // 等待服务器就绪。注意：这里不能先 goto('/')——首页会在测试种子落库前请求
        // /api/posts/home，把空列表写入 60s runtime 缓存，后续视觉用例整段重试都拿到空列表。
        console.info('[Global Setup] Waiting for server to be ready...')
        const maxServerAttempts = 120
        let serverReady = false
        for (let i = 0; i < maxServerAttempts; i++) {
            try {
                const response = await page.request.get(`${baseURL}/api/install/status`, { timeout: 5000 })
                if (response.ok()) {
                    serverReady = true
                    break
                }
            } catch {
                // 服务器尚未监听 / 请求超时，继续等
            }
            await page.waitForTimeout(500)
        }
        console.info(serverReady ? '[Global Setup] Server is ready' : '[Global Setup] Server not ready after timeout')

        // 测试模式下会通过 seed-test 插件异步预置数据，这里给其预留就绪时间
        const maxInstallCheckAttempts = 60
        let installed = false
        for (let i = 0; i < maxInstallCheckAttempts; i++) {
            try {
                const installStatusResponse = await page.request.get(`${baseURL}/api/install/status`, { timeout: 5000 })
                const installStatus = await installStatusResponse.json()

                if (installStatus.data?.installed) {
                    installed = true
                    console.info('[Global Setup] System already installed')
                    break
                }
            } catch {
                // 单次探测失败按未就绪处理，继续轮询
            }

            if (i === 0) {
                console.info('[Global Setup] System not installed yet, waiting for test seed...')
            }

            await page.waitForTimeout(500)
        }
        if (!installed) {
            console.info('[Global Setup] System not installed after timeout')
        }

        /* installed 标记在测试文章落库前就会写入；必须等种子文章可读，否则首个首页请求
         * 会把空列表写入 60s runtime 缓存。用公开文章详情端点做锚点，避免触碰首页缓存。 */
        console.info('[Global Setup] Waiting for test seed data...')
        const maxSeedAttempts = 60
        let seedReady = false
        for (let i = 0; i < maxSeedAttempts; i++) {
            try {
                const postResponse = await page.request.get(`${baseURL}/api/posts/slug/hello-momei-test?language=zh-CN`, { timeout: 5000 })
                if (postResponse.ok()) {
                    seedReady = true
                    break
                }
            } catch {
                // 单次探测失败按未就绪处理，继续轮询
            }
            await page.waitForTimeout(500)
        }
        console.info(seedReady ? '[Global Setup] Test seed data is ready' : '[Global Setup] Test seed data not ready after timeout')

        // 保存登录状态以供后续测试使用
        console.info('[Global Setup] Logging in to save authentication state...')

        const maxLoginAttempts = 20
        let loggedIn = false

        for (let i = 0; i < maxLoginAttempts; i++) {
            const loginResponse = await page.request.post(`${baseURL}/api/auth/sign-in/email`, {
                headers,
                data: {
                    email: TEST_ADMIN.email,
                    password: TEST_ADMIN.password,
                    rememberMe: true,
                },
            })

            if (loginResponse.ok()) {
                const authDir = path.dirname(authFile)
                if (!fs.existsSync(authDir)) {
                    fs.mkdirSync(authDir, { recursive: true })
                }
                await context.storageState({ path: authFile })
                console.info('[Global Setup] Authentication state saved')
                loggedIn = true
                break
            }

            const errorText = await loginResponse.text()
            if (i === maxLoginAttempts - 1) {
                console.info('[Global Setup] Login failed:', loginResponse.status(), errorText)
            }
            await page.waitForTimeout(500)
        }

        if (!loggedIn) {
            console.info('[Global Setup] Admin auth state not available, related tests may be skipped')
        }

    } catch (error) {
        console.error('[Global Setup] Error:', error)
        // 不抛出错误，让测试继续运行（admin 测试会被跳过）
    } finally {
        await context.close()
        await browser.close()
    }
}

export default globalSetup
