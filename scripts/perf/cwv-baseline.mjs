import { promises as fs } from 'node:fs'
import { spawn } from 'node:child_process'
import path from 'node:path'
import http from 'node:http'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

// ── 配置 ──────────────────────────────────────────────

/** CWV 基线采集的目标页面（公开页） */
const TARGET_URLS = [
    { name: 'home', path: '/' },
    { name: 'article-detail', path: '/posts/welcome-to-momei-demo' },
    { name: 'categories', path: '/categories' },
    { name: 'tags', path: '/tags' },
    { name: 'archives', path: '/archives' },
]

/** 每个页面的审计次数，取中位数 */
const RUNS_PER_URL = 3

const CWV_THRESHOLDS = {
    lcp: { good: 2500, poor: 4000 },
    cls: { good: 0.1, poor: 0.25 },
    tbt: { good: 200, poor: 600 },
}

/**
 * `--assert` 门禁参数。
 *
 * 本地 / CI 的 TEST_MODE 基线长期高于 web.dev 的 "good" 线（LCP ≈ 3.9–4.5s、首页 CLS ≈ 0.14），
 * 直接把 good 线当门禁会在首次接入即全红，无法区分「既有环境基线」与「新增回归」。
 * 因此门禁分两层：
 * 1. 绝对上限：只拦灾难性退化（远超 "poor" 线 1.5–3 倍），保证环境抖动不误判；
 * 2. 相对回归：对上一次登记基线，任一页面任一指标增长超过 25% 且超过噪声下限才判红。
 */
export const CWV_GATE_LIMITS = {
    absolute: { lcp: 6000, cls: 0.3, tbt: 800 },
    regression: { ratio: 0.25, minDelta: { lcp: 300, cls: 0.02, tbt: 100 } },
}

/** 绝对上限相对登记基线的放大倍数：用于吸收本机与 CI 之间的环境水位差。 */
export const ELEVATED_CEILING_RATIO = 1.5

const GATE_METRICS = [
    { key: 'lcp', unit: 'ms' },
    { key: 'cls', unit: '' },
    { key: 'tbt', unit: 'ms' },
]

/**
 * 判定 CWV 报告是否通过门禁（纯函数，便于单测）。
 *
 * @param {{ pages?: Record<string, { error?: string, lcpValue?: number|null, clsValue?: number|null, tbtValue?: number|null }>, summary?: Record<string, any> }} report 本次采集报告
 * @param {{ summary?: Record<string, { lcp?: number|null, cls?: number|null, tbt?: number|null }>, pages?: Record<string, any> } | null} baseline 上次登记基线
 * @param {typeof CWV_GATE_LIMITS} limits 门禁阈值
 * @returns {{ passed: boolean, checkedPages: string[], failures: Array<{ page: string, metric: string, reason: string, current: number|null, baseline: number|null }> } }}
 */
export function evaluateCwvGate(report, baseline, limits = CWV_GATE_LIMITS) {
    const failures = []
    const pages = report?.pages ?? {}
    const current = {}
    for (const [name, page] of Object.entries(pages)) {
        current[name] = {
            error: page?.error ?? null,
            lcp: page?.lcpValue ?? null,
            cls: page?.clsValue ?? null,
            tbt: page?.tbtValue ?? null,
        }
    }
    for (const [name, summary] of Object.entries(report?.summary ?? {})) {
        if (current[name]) {
            continue
        }
        current[name] = {
            error: summary?.error ?? null,
            lcp: summary?.lcp ?? null,
            cls: summary?.cls ?? null,
            tbt: summary?.tbt ?? null,
        }
    }

    const baselinePages = baseline?.summary ?? baseline?.pages ?? {}
    const checkedPages = Object.keys(current).toSorted()
    if (checkedPages.length === 0) {
        failures.push({ page: '(report)', metric: '-', reason: 'no-pages', current: null, baseline: null })
    }

    for (const name of checkedPages) {
        const page = current[name]
        if (page.error) {
            failures.push({ page: name, metric: '-', reason: `page-error: ${page.error}`, current: null, baseline: null })
            continue
        }

        for (const { key } of GATE_METRICS) {
            const value = page[key]
            const ceiling = limits.absolute[key]
            const previous = baselinePages?.[name]?.[key]
            if (typeof value !== 'number') {
                failures.push({ page: name, metric: key, reason: 'metric-missing', current: null, baseline: null })
                continue
            }
            /*
             * 绝对上限随登记基线放大：`max(固定上限, 基线 × 1.5)`。
             * 本机 TEST_MODE 与 CI runner 的绝对水位相差可达 2–3 倍，固定上限会把环境差异
             * 判成回归；按基线放大的上限仍能拦住「相对自身环境再翻倍」的灾难性退化。
             */
            const effectiveCeiling = typeof previous === 'number'
                ? Math.max(ceiling, previous * ELEVATED_CEILING_RATIO)
                : ceiling
            if (value > effectiveCeiling) {
                failures.push({
                    page: name,
                    metric: key,
                    reason: 'absolute-ceiling',
                    current: value,
                    baseline: typeof previous === 'number' ? previous : ceiling,
                    ceiling: effectiveCeiling,
                })
                continue
            }

            if (typeof previous !== 'number' || previous <= 0) {
                continue
            }
            const delta = value - previous
            const ratioLimit = previous * (1 + limits.regression.ratio)
            if (delta > limits.regression.minDelta[key] && value > ratioLimit) {
                failures.push({ page: name, metric: key, reason: 'regression', current: value, baseline: previous })
            }
        }
    }

    return { passed: failures.length === 0, checkedPages, failures }
}

// ── CLI 参数解析 ──────────────────────────────────────

function parseArgs(argv) {
    return parseCliOptions(argv, {
        defaults: {
            port: 3000,
            host: '127.0.0.1',
            output: '.lighthouseci/cwv-baseline.json',
            baseline: '.github/perf/cwv-baseline.json',
            assertGate: false,
            runs: RUNS_PER_URL,
            mode: 'dev',
            formFactor: 'desktop',
        },
        flags: {
            '--assert': { key: 'assertGate', value: true },
        },
        values: {
            '--port': { key: 'port', parse: Number },
            '--host': { key: 'host' },
            '--output': { key: 'output' },
            '--baseline': { key: 'baseline' },
            '--runs': { key: 'runs', parse: Number },
            '--mode': {
                key: 'mode',
                allowedValues: ['dev', 'prod'],
                invalidMessage: (value) => `Unsupported mode: ${value} (use 'dev' or 'prod')`,
            },
            '--form-factor': {
                key: 'formFactor',
                allowedValues: ['mobile', 'desktop'],
                invalidMessage: (value) => `Unsupported form factor: ${value} (use 'mobile' or 'desktop')`,
            },
        },
    })
}

// ── 工具函数 ──────────────────────────────────────────

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function waitForServer(host, port, timeoutMs = 120000) {
    const start = Date.now()
    // 先给 dev server 冷启动时间（避免 SSR 编译导致首次连接超时）
    await sleep(10000)
    while (Date.now() - start < timeoutMs) {
        try {
            await new Promise((resolve, reject) => {
                const req = http.get(`http://${host}:${port}/`, (res) => {
                    // 接受任何响应（包括 301/302/401），只要连接成功即可
                    res.resume()
                    resolve()
                })
                req.on('error', reject)
                req.setTimeout(5000, () => {
                    req.destroy()
                    reject(new Error('timeout'))
                })
            })
            console.info(`  Server ready at http://${host}:${port}/`)
            // 就绪后再等 5 秒让 Nuxt 完成冷编译
            await sleep(5000)
            return true
        } catch {
            await sleep(2000)
        }
    }
    throw new Error(`Server did not start within ${timeoutMs}ms at http://${host}:${port}/`)
}

function startDevServer(host, port) {
    const env = {
        ...process.env,
        DEMO_MODE: 'true',
        NUXT_PUBLIC_DEMO_MODE: 'true',
        TEST_MODE: 'true',
        NUXT_PUBLIC_TEST_MODE: 'true',
        MOMEI_INSTALLED: 'true',
        DISABLE_CRON_JOB: 'true',
        HOST: host,
        PORT: String(port),
        NUXT_PUBLIC_SITE_URL: `http://${host}:${port}`,
        NUXT_PUBLIC_AUTH_BASE_URL: `http://${host}:${port}`,
    }

    const serverProcess = spawn(
        'node',
        ['node_modules/nuxt/bin/nuxt.mjs', 'dev', '--port', String(port), '--host', host],
        { env, stdio: ['ignore', 'pipe', 'pipe'], shell: false },
    )

    let output = ''
    serverProcess.stdout.on('data', (chunk) => {
        output += chunk.toString()
    })
    serverProcess.stderr.on('data', (chunk) => {
        output += chunk.toString()
    })

    return { process: serverProcess, output }
}

function startProdServer(host, port) {
    const env = {
        ...process.env,
        DEMO_MODE: 'true',
        NUXT_PUBLIC_DEMO_MODE: 'true',
        TEST_MODE: 'true',
        NUXT_PUBLIC_TEST_MODE: 'true',
        MOMEI_INSTALLED: 'true',
        DISABLE_CRON_JOB: 'true',
        HOST: host,
        AUTH_SECRET: 'cwv-baseline-test-secret-0123456789',
        BETTER_AUTH_SECRET: 'cwv-baseline-test-secret-0123456789',
        PORT: String(port),
        NUXT_PUBLIC_SITE_URL: `http://${host}:${port}`,
        NUXT_PUBLIC_AUTH_BASE_URL: `http://${host}:${port}`,
    }

    const serverProcess = spawn('node', ['.output/server/index.mjs'], {
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: false,
    })

    let output = ''
    serverProcess.stdout.on('data', (chunk) => {
        output += chunk.toString()
    })
    serverProcess.stderr.on('data', (chunk) => {
        output += chunk.toString()
    })

    return { process: serverProcess, output }
}

// ── lhci CLI 封装 ─────────────────────────────────────

function resolveLhciCliPath() {
    // 通过 pnpm 的顶层软链解析，避免把 @lhci/cli 版本号硬编码进脚本。
    return path.resolve('node_modules/@lhci/cli/src/cli.js')
}

async function runLhciCollect(url, { host, port, runs, workDir, formFactor = 'desktop' }) {
    const fullUrl = `http://${host}:${port}${url}`
    const lhciCliPath = resolveLhciCliPath()

    return new Promise((resolve, reject) => {
        const isMobile = formFactor === 'mobile'
        const args = [
            'collect',
            `--url=${fullUrl}`,
            `--numberOfRuns=${runs}`,
            '--settings.chromeFlags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage',
            `--settings.formFactor=${formFactor}`,
            '--settings.screenEmulation.disabled=true',
            `--settings.throttling.cpuSlowdownMultiplier=${isMobile ? 4 : 1}`,
        ]

        if (isMobile) {
            args.push('--settings.throttling.rttMs=150')
            args.push(`--settings.throttling.throughputKbps=${1.6 * 1024}`)
        }

        // 数组传参 + 不同 shell：chromeFlags 中的空格天然成组，也避免路径 / URL 被 shell 二次解释。
        const child = spawn(process.execPath, [lhciCliPath, ...args], {
            cwd: workDir,
            stdio: ['ignore', 'pipe', 'pipe'],
            shell: false,
        })

        let stdout = ''
        let stderr = ''

        child.stdout.on('data', (chunk) => {
            stdout += chunk.toString()
        })
        child.stderr.on('data', (chunk) => {
            stderr += chunk.toString()
        })

        child.on('close', (code) => {
            if (code !== 0) {
                reject(new Error(`lhci collect failed (code ${code}): ${stderr || stdout}`))
                return
            }
            resolve({ stdout, stderr })
        })

        child.on('error', reject)
    })
}

// ── CWV 指标提取 ─────────────────────────────────────

async function readLhrFiles(lhciDir) {
    const files = await fs.readdir(lhciDir)
    const lhrFiles = files
        .filter((f) => f.startsWith('lhr-') && f.endsWith('.json'))
        .sort()

    const results = []
    for (const file of lhrFiles) {
        const content = await fs.readFile(path.join(lhciDir, file), 'utf8')
        try {
            results.push(JSON.parse(content))
        } catch {
            console.warn(`  Warning: Could not parse ${file}`)
        }
    }
    return results
}

async function clearLhrFiles(lhciDir) {
    try {
        const files = await fs.readdir(lhciDir)
        for (const file of files) {
            if (file.startsWith('lhr-') && file.endsWith('.json')) {
                await fs.unlink(path.join(lhciDir, file))
            }
        }
    } catch {
        // 目录不存在则忽略
    }
}

function rateMetric(value, thresholds) {
    if (value === null || value === undefined) {
        return 'not-measured'
    }
    if (value <= thresholds.good) {
        return 'good'
    }
    if (value <= thresholds.poor) {
        return 'needs-improvement'
    }
    return 'poor'
}

function extractCwvMetrics(lhr, url) {
    const audits = lhr.audits || {}

    return {
        url,
        performanceScore: Math.round((lhr.categories?.performance?.score ?? 0) * 100),
        accessibilityScore: Math.round((lhr.categories?.accessibility?.score ?? 0) * 100),
        bestPracticesScore: Math.round((lhr.categories?.['best-practices']?.score ?? 0) * 100),
        seoScore: Math.round((lhr.categories?.seo?.score ?? 0) * 100),
        metrics: {
            lcp: {
                value: audits['largest-contentful-paint']?.numericValue ?? null,
                displayValue: audits['largest-contentful-paint']?.displayValue ?? null,
                rating: rateMetric(
                    audits['largest-contentful-paint']?.numericValue ?? null,
                    CWV_THRESHOLDS.lcp,
                ),
            },
            cls: {
                value: audits['cumulative-layout-shift']?.numericValue ?? null,
                displayValue: audits['cumulative-layout-shift']?.displayValue ?? null,
                rating: rateMetric(
                    audits['cumulative-layout-shift']?.numericValue ?? null,
                    CWV_THRESHOLDS.cls,
                ),
            },
            tbt: {
                value: audits['total-blocking-time']?.numericValue ?? null,
                displayValue: audits['total-blocking-time']?.displayValue ?? null,
                rating: rateMetric(
                    audits['total-blocking-time']?.numericValue ?? null,
                    CWV_THRESHOLDS.tbt,
                ),
            },
            fcp: {
                value: audits['first-contentful-paint']?.numericValue ?? null,
                displayValue: audits['first-contentful-paint']?.displayValue ?? null,
            },
            si: {
                value: audits['speed-index']?.numericValue ?? null,
                displayValue: audits['speed-index']?.displayValue ?? null,
            },
            tti: {
                value: audits['interactive']?.numericValue ?? null,
                displayValue: audits['interactive']?.displayValue ?? null,
            },
        },
        diagnostics: {
            totalByteWeight: audits['total-byte-weight']?.numericValue ?? null,
            domSize: audits['dom-size']?.numericValue ?? null,
            renderBlockingResources: audits['render-blocking-resources']?.details?.items?.length ?? null,
        },
    }
}

function median(values) {
    if (values.length === 0) {
        return null
    }
    const sorted = [...values].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

function aggregateRuns(runs) {
    if (runs.length === 0) {
        return null
    }

    return {
        url: runs[0].url,
        performanceScore: median(runs.map((r) => r.performanceScore)),
        accessibilityScore: median(runs.map((r) => r.accessibilityScore)),
        bestPracticesScore: median(runs.map((r) => r.bestPracticesScore)),
        seoScore: median(runs.map((r) => r.seoScore)),
        lcpValue: median(runs.map((r) => r.metrics.lcp.value).filter((v) => v !== null)),
        clsValue: median(runs.map((r) => r.metrics.cls.value).filter((v) => v !== null)),
        tbtValue: median(runs.map((r) => r.metrics.tbt.value).filter((v) => v !== null)),
        runs,
    }
}

// ── 主流程 ────────────────────────────────────────────

async function main() {
    const args = parseArgs(process.argv)

    const modeLabel = args.mode === 'dev' ? 'Nuxt Dev (dev mode)' : 'Nuxt Prod (.output/server)'
    const formFactorLabel = args.formFactor === 'mobile' ? 'Mobile (4G throttling)' : 'Desktop (no throttling)'
    console.info('=== CWV Baseline Collection ===')
    console.info(`Mode: ${modeLabel}`)
    console.info(`Form Factor: ${formFactorLabel}`)
    console.info(`Target: ${TARGET_URLS.length} pages, ${args.runs} runs each`)
    if (args.mode === 'dev') {
        console.info('Note: Dev mode metrics include HMR/dev overhead and may differ from production.')
    }
    console.info('')

    const lhciDir = path.resolve('.lighthouseci')
    await fs.mkdir(lhciDir, { recursive: true })

    // 启动服务器
    console.info('Starting server...')
    let server
    if (args.mode === 'dev') {
        server = startDevServer(args.host, args.port)
    } else {
        await fs.access('.output/server/index.mjs')
        server = startProdServer(args.host, args.port)
    }

    await waitForServer(args.host, args.port)
    console.info('')

    try {
        const results = {}

        for (const target of TARGET_URLS) {
            const label = `${target.name} (${target.path})`
            console.info(`Auditing: ${label}`)

            await clearLhrFiles(lhciDir)

            console.info(`  Running lhci collect (${args.runs} runs, ${args.formFactor})...`)
            try {
                await runLhciCollect(target.path, { host: args.host, port: args.port, runs: args.runs, workDir: process.cwd(), formFactor: args.formFactor })
            } catch (err) {
                console.warn(`  Failed: ${err.message}`)
                results[target.name] = {
                    url: `http://${args.host}:${args.port}${target.path}`,
                    error: err.message,
                    runs: [],
                }
                continue
            }

            const lhrs = await readLhrFiles(lhciDir)
            if (lhrs.length === 0) {
                console.warn(`  Warning: No LHR files generated`)
                results[target.name] = {
                    url: `http://${args.host}:${args.port}${target.path}`,
                    error: 'No LHR files found',
                    runs: [],
                }
                continue
            }

            const runs = lhrs.map((lhr) => extractCwvMetrics(lhr, `http://${args.host}:${args.port}${target.path}`))

            runs.forEach((run, i) => {
                console.info(
                    `  Run ${i + 1}: Perf=${run.performanceScore} LCP=${run.metrics.lcp.displayValue ?? 'N/A'} CLS=${run.metrics.cls.displayValue ?? 'N/A'} TBT=${run.metrics.tbt.displayValue ?? 'N/A'}`,
                )
            })

            results[target.name] = aggregateRuns(runs)
            console.info('')
        }

        const report = {
            timestamp: new Date().toISOString(),
            mode: args.mode,
            formFactor: args.formFactor,
            environment: {
                host: args.host,
                port: args.port,
                runsPerUrl: args.runs,
                cwvThresholds: CWV_THRESHOLDS,
                node: process.version,
                platform: process.platform,
                arch: process.arch,
                chromePath: process.env.CHROME_PATH ?? null,
                testMode: process.env.TEST_MODE === 'true',
                commit: process.env.GITHUB_SHA ?? null,
            },
            pages: results,
            summary: {},
        }

        for (const [key, page] of Object.entries(results)) {
            report.summary[key] = {
                performance: page.performanceScore,
                lcp: page.lcpValue,
                cls: page.clsValue,
                tbt: page.tbtValue,
                error: page.error ?? null,
            }
        }

        if (args.assertGate) {
            const baselinePath = path.resolve(args.baseline)
            let baseline = null
            try {
                baseline = JSON.parse(await fs.readFile(baselinePath, 'utf8'))
            } catch {
                console.error(`[cwv-baseline] --assert 需要可读的基线文件：${args.baseline}（缺失时按失败处理，避免空门禁）`)
                process.exitCode = 1
            }
            if (baseline) {
                report.gate = evaluateCwvGate(report, baseline)
                console.info('=== CWV Gate ===')
                if (report.gate.passed) {
                    console.info(`  PASS（${report.gate.checkedPages.length} 页面；绝对上限 LCP≤${CWV_GATE_LIMITS.absolute.lcp}ms / CLS≤${CWV_GATE_LIMITS.absolute.cls} / TBT≤${CWV_GATE_LIMITS.absolute.tbt}ms，有基线时按 max(上限, 基线×${ELEVATED_CEILING_RATIO}) 放大；回归阈值 +${Math.round(CWV_GATE_LIMITS.regression.ratio * 100)}%）`)
                } else {
                    console.error(`  FAIL（${report.gate.failures.length} 项）`)
                    for (const failure of report.gate.failures) {
                        console.error(`  - ${failure.page} / ${failure.metric}: ${failure.reason} (current=${failure.current ?? 'N/A'}, baseline=${failure.baseline ?? 'N/A'})`)
                    }
                    process.exitCode = 1
                }
            }
        }

        await fs.mkdir(path.dirname(path.resolve(args.output)), { recursive: true })
        await fs.writeFile(path.resolve(args.output), JSON.stringify(report, null, 2), 'utf8')

        console.info('=== CWV Baseline Summary ===')
        for (const [key, summary] of Object.entries(report.summary)) {
            if (summary.error) {
                console.info(`  ${key.padEnd(20)} ERROR: ${summary.error}`)
                continue
            }
            const lcp = summary.lcp !== null ? `${(summary.lcp / 1000).toFixed(2)}s` : 'N/A'
            const cls = summary.cls !== null ? summary.cls.toFixed(3) : 'N/A'
            const tbt = summary.tbt !== null ? `${summary.tbt.toFixed(0)}ms` : 'N/A'
            let rating = '⚪'
            if (summary.performance !== null) {
                if (summary.performance >= 90) {
                    rating = '🟢'
                } else if (summary.performance >= 60) {
                    rating = '🟡'
                } else {
                    rating = '🔴'
                }
            }
            console.info(`  ${rating} ${key.padEnd(20)} Perf=${summary.performance} LCP=${lcp} CLS=${cls} TBT=${tbt}`)
        }

        console.info(`\nBaseline report written to: ${args.output}`)

        const erroredPages = Object.values(report.summary).filter((summary) => summary.error)
        if (erroredPages.length === Object.keys(report.summary).length) {
            // 全部路由失败通常意味着 Chrome / 服务不可用；以非零退出暴露，避免 warning 步骤长期静默为空。
            console.error('[cwv-baseline] all target pages failed; exiting with status 1')
            process.exitCode = 1
        }
    } finally {
        server.process.kill('SIGTERM')
        setTimeout(() => {
            if (!server.process.killed) {
                server.process.kill('SIGKILL')
            }
        }, 5000)
    }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[cwv-baseline] ${error.message}`)
        process.exit(1)
    })
}
