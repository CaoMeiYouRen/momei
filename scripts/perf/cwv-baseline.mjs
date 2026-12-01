import { promises as fs, readdirSync, rmSync } from 'node:fs'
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
    // Lighthouse performance 分类分数（0–100，越高越好）：低于下限即灾难性退化
    performance: { floor: 40, minDrop: 8 },
    // `floor`：指标本身仍在可接受区间时跳过相对回归——CLS 0.0001 → 0.03、TBT 6ms → 238ms
    // 属本机负载抖动；用比例判定会把可接受水位误判成回归（绝对上限仍生效）。
    regression: { ratio: 0.25, minDelta: { lcp: 300, cls: 0.02, tbt: 100 }, floor: { cls: 0.1, tbt: 300 } },
}

/**
 * 环境豁免：首页依赖外部统计脚本（`hm.baidu.com`），在不可达环境下 LCP 会被外链挂起主导
 * （实测 13.9s 量级），三个运行时指标的绝对 / 相对判定都会被环境噪声带偏。
 * 因此首页只保留 Lighthouse `performance` 分数的下限与相对回归判定；其余路由规则不变。
 */
export const CWV_ENVIRONMENT_EXEMPTIONS = {
    home: {
        metrics: ['lcp', 'cls', 'tbt'],
        performanceFloor: 35,
        reason: 'home 依赖外部统计脚本，不可达环境下的 LCP / CLS / TBT 不代表真实水位',
    },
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
 * @param {{ pages?: Record<string, { error?: string, performanceScore?: number|null, lcpValue?: number|null, clsValue?: number|null, tbtValue?: number|null }>, summary?: Record<string, any> }} report 本次采集报告
 * @param {{ summary?: Record<string, { performance?: number|null, lcp?: number|null, cls?: number|null, tbt?: number|null }>, pages?: Record<string, any> } | null} baseline 上次登记基线
 * @param {typeof CWV_GATE_LIMITS} limits 门禁阈值
 * @returns {{ passed: boolean, checkedPages: string[], failures: Array<{ page: string, metric: string, reason: string, current: number|null, baseline: number|null }> } }}
 */
export function evaluateCwvGate(report, baseline, limits = CWV_GATE_LIMITS, exemptions = {}) {
    const failures = []
    const pages = report?.pages ?? {}
    const current = {}
    for (const [name, page] of Object.entries(pages)) {
        current[name] = {
            error: page?.error ?? null,
            lcp: page?.lcpValue ?? null,
            cls: page?.clsValue ?? null,
            tbt: page?.tbtValue ?? null,
            performance: page?.performanceScore ?? page?.performance ?? null,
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
            performance: summary?.performance ?? null,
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

        const exemptMetrics = new Set(exemptions[name]?.metrics ?? [])
        for (const { key } of GATE_METRICS) {
            if (exemptMetrics.has(key)) {
                continue
            }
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
            const noiseFloor = limits.regression.floor?.[key]
            if (typeof noiseFloor === 'number' && value < noiseFloor) {
                continue
            }

            const delta = value - previous
            const ratioLimit = previous * (1 + limits.regression.ratio)
            if (delta > limits.regression.minDelta[key] && value > ratioLimit) {
                failures.push({ page: name, metric: key, reason: 'regression', current: value, baseline: previous })
            }
        }

        // Lighthouse performance 分数：绝对下限 + 相对回归，环境豁免页面同样生效
        const performance = page.performance
        const performanceFloor = exemptions[name]?.performanceFloor ?? limits.performance.floor
        if (typeof performance === 'number') {
            if (performance < performanceFloor) {
                failures.push({
                    page: name,
                    metric: 'performance',
                    reason: 'absolute-floor',
                    current: performance,
                    baseline: performanceFloor,
                })
                continue
            }

            const previousPerformance = baselinePages?.[name]?.performance
            if (typeof previousPerformance === 'number' && previousPerformance > 0) {
                const drop = previousPerformance - performance
                if (drop > limits.performance.minDrop && performance < previousPerformance * (1 - limits.regression.ratio)) {
                    failures.push({
                        page: name,
                        metric: 'performance',
                        reason: 'regression',
                        current: performance,
                        baseline: previousPerformance,
                    })
                }
            }
            continue
        }

        if (!exemptMetrics.has('performance')) {
            failures.push({ page: name, metric: 'performance', reason: 'metric-missing', current: null, baseline: null })
        }
    }

    return { passed: failures.length === 0, checkedPages, failures }
}

// ── CLI 参数解析 ──────────────────────────────────────

export function parseArgs(argv) {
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

export async function waitForServer(host, port, timeoutMs = 120000, options = {}) {
    const sleepFn = options.sleep ?? sleep
    const initialDelayMs = options.initialDelayMs ?? 10000
    const readyDelayMs = options.readyDelayMs ?? 5000
    const retryDelayMs = options.retryDelayMs ?? 2000
    const requestTimeoutMs = options.requestTimeoutMs ?? 5000
    const log = options.logger ?? console

    const start = Date.now()
    // 先给 dev server 冷启动时间（避免 SSR 编译导致首次连接超时）
    await sleepFn(initialDelayMs)
    while (Date.now() - start < timeoutMs) {
        try {
            await new Promise((resolve, reject) => {
                const req = http.get(`http://${host}:${port}/`, (res) => {
                    // 接受任何响应（包括 301/302/401），只要连接成功即可
                    res.resume()
                    resolve()
                })
                req.on('error', reject)
                req.setTimeout(requestTimeoutMs, () => {
                    req.destroy()
                    reject(new Error('timeout'))
                })
            })
            log.info(`  Server ready at http://${host}:${port}/`)
            // 就绪后再等 5 秒让 Nuxt 完成冷编译
            await sleepFn(readyDelayMs)
            return true
        } catch {
            await sleepFn(retryDelayMs)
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

/** 预载模块：把 chrome-launcher 的 WSL 误判强制为 false，避免 Windows 风格临时目录落在 cwd。 */
const POSIX_TMP_PRELOAD = path.resolve('scripts/perf/lhci-posix-tmp.cjs')

/**
 * 清理历史遗留：`C:\Users\...\lighthouse.*` 这类目录是 chrome-launcher 在
 * 「WSL 内核 + 非容器」环境把 Windows tmpdir 当相对路径创建的产物。
 * 只删除匹配该前缀的顶层目录，避免误伤仓库文件。
 */
export function cleanupWindowsTempArtifacts(root = process.cwd()) {
    let removed = 0
    for (const name of readdirSync(root)) {
        if (!/^[A-Za-z]:\\/.test(name)) {
            continue
        }
        rmSync(path.join(root, name), { force: true, recursive: true })
        removed += 1
    }
    return removed
}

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
        const nodeOptions = [process.env.NODE_OPTIONS, `--require ${POSIX_TMP_PRELOAD}`]
            .filter(Boolean)
            .join(' ')
        const child = spawn(process.execPath, [lhciCliPath, ...args], {
            cwd: workDir,
            stdio: ['ignore', 'pipe', 'pipe'],
            shell: false,
            env: { ...process.env, NODE_OPTIONS: nodeOptions },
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

export async function readLhrFiles(lhciDir) {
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

export async function clearLhrFiles(lhciDir) {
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

export function rateMetric(value, thresholds) {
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

export function extractCwvMetrics(lhr, url) {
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

export function median(values) {
    if (values.length === 0) {
        return null
    }
    const sorted = [...values].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

export function aggregateRuns(runs) {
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

/**
 * 逐路由采集并聚合 CWV 指标。
 *
 * 依赖通过 `deps` 注入，便于单测覆盖「采集失败 / 无 LHR / 正常聚合」三类分支，
 * 而不必真的启动 Nuxt 与 Chrome。
 */
export async function collectPageResults({ targets, host, port, runs, formFactor, lhciDir, deps = {} }) {
    const collect = deps.runLhciCollect ?? runLhciCollect
    const readLhrs = deps.readLhrFiles ?? readLhrFiles
    const clearLhrs = deps.clearLhrFiles ?? clearLhrFiles
    const extract = deps.extractCwvMetrics ?? extractCwvMetrics
    const log = deps.logger ?? console

    const results = {}

    for (const target of targets) {
        const url = `http://${host}:${port}${target.path}`
        log.info(`Auditing: ${target.name} (${target.path})`)

        await clearLhrs(lhciDir)

        log.info(`  Running lhci collect (${runs} runs, ${formFactor})...`)
        try {
            await collect(target.path, { host, port, runs, workDir: process.cwd(), formFactor })
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error)
            log.warn(`  Failed: ${message}`)
            results[target.name] = { url, error: message, runs: [] }
            continue
        }

        const lhrs = await readLhrs(lhciDir)
        if (lhrs.length === 0) {
            log.warn('  Warning: No LHR files generated')
            results[target.name] = { url, error: 'No LHR files found', runs: [] }
            continue
        }

        const pageRuns = lhrs.map((lhr) => extract(lhr, url))
        pageRuns.forEach((run, index) => {
            log.info(`  Run ${index + 1}: Perf=${run.performanceScore} LCP=${run.metrics.lcp.displayValue ?? 'N/A'} CLS=${run.metrics.cls.displayValue ?? 'N/A'} TBT=${run.metrics.tbt.displayValue ?? 'N/A'}`)
        })

        results[target.name] = aggregateRuns(pageRuns)
        log.info('')
    }

    return results
}

/** 把逐路由结果整理为落盘报告（含 summary 与 gate 判定所需字段）。 */
export function buildCwvReport({ results, mode, formFactor, environment, timestamp = new Date().toISOString() }) {
    const report = {
        timestamp,
        mode,
        formFactor,
        environment,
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

    return report
}

/**
 * 采集主流程。除 `--assert` 判定外不做策略判断，全部依赖可注入，
 * 便于在测试里替换服务器、lhci、文件系统与退出码。
 */
export async function runCwvBaseline(args, deps = {}) {
    const startDev = deps.startDevServer ?? startDevServer
    const startProd = deps.startProdServer ?? startProdServer
    const waitForReady = deps.waitForServer ?? waitForServer
    const ensureDir = deps.mkdir ?? fs.mkdir
    const ensureBuild = deps.access ?? fs.access
    const writeOutput = deps.writeFile ?? fs.writeFile
    const readFile = deps.readFile ?? fs.readFile
    const collectPages = deps.collectPageResults ?? collectPageResults
    const log = deps.logger ?? console
    const killTimeoutMs = deps.killTimeoutMs ?? 5000

    const modeLabel = args.mode === 'dev' ? 'Nuxt Dev (dev mode)' : 'Nuxt Prod (.output/server)'
    const formFactorLabel = args.formFactor === 'mobile' ? 'Mobile (4G throttling)' : 'Desktop (no throttling)'
    log.info('=== CWV Baseline Collection ===')
    log.info(`Mode: ${modeLabel}`)
    log.info(`Form Factor: ${formFactorLabel}`)
    log.info(`Target: ${TARGET_URLS.length} pages, ${args.runs} runs each`)
    if (args.mode === 'dev') {
        log.info('Note: Dev mode metrics include HMR/dev overhead and may differ from production.')
    }
    log.info('')

    const lhciDir = path.resolve('.lighthouseci')
    await ensureDir(lhciDir, { recursive: true })

    cleanupWindowsTempArtifacts()
    log.info('Starting server...')
    let server
    if (args.mode === 'dev') {
        server = startDev(args.host, args.port)
    } else {
        await ensureBuild('.output/server/index.mjs')
        server = startProd(args.host, args.port)
    }

    try {
        await waitForReady(args.host, args.port)
    } catch (error) {
        // 就绪探测失败时进程已经起来了，必须在这里收尾，否则会留下孤儿 dev/prod 服务
        server.process.kill('SIGTERM')
        throw error
    }

    log.info('')

    try {
        const results = await collectPages({
            targets: TARGET_URLS,
            host: args.host,
            port: args.port,
            runs: args.runs,
            formFactor: args.formFactor,
            lhciDir,
        })

        const report = buildCwvReport({
            results,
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
        })

        if (args.assertGate) {
            const baselinePath = path.resolve(args.baseline)
            let baseline = null
            try {
                baseline = JSON.parse(await readFile(baselinePath, 'utf8'))
            } catch {
                log.error(`[cwv-baseline] --assert 需要可读的基线文件：${args.baseline}（缺失时按失败处理，避免空门禁）`)
                process.exitCode = 1
            }
            if (baseline) {
                report.gate = evaluateCwvGate(report, baseline, CWV_GATE_LIMITS, CWV_ENVIRONMENT_EXEMPTIONS)
                log.info('=== CWV Gate ===')
                if (report.gate.passed) {
                    log.info(`  PASS（${report.gate.checkedPages.length} 页面；绝对上限 LCP≤${CWV_GATE_LIMITS.absolute.lcp}ms / CLS≤${CWV_GATE_LIMITS.absolute.cls} / TBT≤${CWV_GATE_LIMITS.absolute.tbt}ms，有基线时按 max(上限, 基线×${ELEVATED_CEILING_RATIO}) 放大；performance 分数下限 ${CWV_GATE_LIMITS.performance.floor}（home 豁免为 ${CWV_ENVIRONMENT_EXEMPTIONS.home.performanceFloor}）；回归阈值 +${Math.round(CWV_GATE_LIMITS.regression.ratio * 100)}%；home 的 LCP/CLS/TBT 按环境豁免登记：${CWV_ENVIRONMENT_EXEMPTIONS.home.reason}）`)
                } else {
                    log.error(`  FAIL（${report.gate.failures.length} 项）`)
                    for (const failure of report.gate.failures) {
                        log.error(`  - ${failure.page} / ${failure.metric}: ${failure.reason} (current=${failure.current ?? 'N/A'}, baseline=${failure.baseline ?? 'N/A'})`)
                    }
                    process.exitCode = 1
                }
            }
        }

        await ensureDir(path.dirname(path.resolve(args.output)), { recursive: true })
        await writeOutput(path.resolve(args.output), JSON.stringify(report, null, 2), 'utf8')

        log.info('=== CWV Baseline Summary ===')
        for (const [key, summary] of Object.entries(report.summary)) {
            if (summary.error) {
                log.info(`  ${key.padEnd(20)} ERROR: ${summary.error}`)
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
            log.info(`  ${rating} ${key.padEnd(20)} Perf=${summary.performance} LCP=${lcp} CLS=${cls} TBT=${tbt}`)
        }

        log.info(`\nBaseline report written to: ${args.output}`)

        const erroredPages = Object.values(report.summary).filter((summary) => summary.error)
        if (erroredPages.length === Object.keys(report.summary).length) {
            // 全部路由失败通常意味着 Chrome / 服务不可用；以非零退出暴露，避免 warning 步骤长期静默为空。
            log.error('[cwv-baseline] all target pages failed; exiting with status 1')
            process.exitCode = 1
        }

        return report
    } finally {
        cleanupWindowsTempArtifacts()
        server.process.kill('SIGTERM')
        if (killTimeoutMs > 0) {
            const forceKillTimer = setTimeout(() => {
                // `killed` 在 SIGTERM 发出后即为 true，不能用来判断进程是否已退出；
                // `exitCode === null` 才表示仍在运行，据此保留 SIGKILL 兜底。
                if (server.process.exitCode === null) {
                    server.process.kill('SIGKILL')
                }
            }, killTimeoutMs)
            forceKillTimer.unref?.()
        }
    }
}

async function main() {
    const args = parseArgs(process.argv)
    await runCwvBaseline(args)
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[cwv-baseline] ${error.message}`)
        process.exit(1)
    })
}
