import { createServer } from 'node:http'
import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import type { AddressInfo } from 'node:net'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
    aggregateRuns,
    buildCwvReport,
    clearLhrFiles,
    collectPageResults,
    extractCwvMetrics,
    median,
    parseArgs,
    PERF_DEMO_ENV,
    rateMetric,
    readLhrFiles,
    runCwvBaseline,
    waitForServer,
} from '@/scripts/perf/cwv-baseline.mjs'

describe('perf demo environment', () => {
    it('在生产运行时显式开启演示模式开关', () => {
        expect(PERF_DEMO_ENV.DEMO_MODE).toBe('true')
        expect(PERF_DEMO_ENV.TEST_MODE).toBe('false')
        expect(PERF_DEMO_ENV.MOMEI_ALLOW_DEMO_IN_PRODUCTION).toBe('true')
        expect(PERF_DEMO_ENV.MOMEI_INSTALLED).toBe('true')
        expect(PERF_DEMO_ENV.NUXT_PUBLIC_DEMO_PASSWORD).toMatch(/demo-password/)
    })
})

function makeLhr(overrides: { performance?: number, lcp?: number, cls?: number, tbt?: number } = {}) {
    return {
        categories: {
            performance: { score: (overrides.performance ?? 90) / 100 },
            accessibility: { score: 0.95 },
            'best-practices': { score: 0.9 },
            seo: { score: 1 },
        },
        audits: {
            'largest-contentful-paint': { numericValue: overrides.lcp ?? 2000, displayValue: '2.0 s' },
            'cumulative-layout-shift': { numericValue: overrides.cls ?? 0.05, displayValue: '0.05' },
            'total-blocking-time': { numericValue: overrides.tbt ?? 100, displayValue: '100 ms' },
            'first-contentful-paint': { numericValue: 1200, displayValue: '1.2 s' },
            'speed-index': { numericValue: 1800, displayValue: '1.8 s' },
            interactive: { numericValue: 2500, displayValue: '2.5 s' },
            'total-byte-weight': { numericValue: 500_000 },
            'dom-size': { numericValue: 900 },
            'render-blocking-resources': { details: { items: [{}, {}] } },
        },
    }
}

describe('parseArgs', () => {
    it('默认值覆盖采集口径', () => {
        expect(parseArgs([])).toEqual({
            port: 3000,
            host: '127.0.0.1',
            output: '.lighthouseci/cwv-baseline.json',
            baseline: '.github/perf/cwv-baseline.json',
            assertGate: false,
            runs: 3,
            mode: 'dev',
            formFactor: 'desktop',
        })
    })

    it('接受显式参数与 --assert 开关', () => {
        const args = parseArgs([
            '--port=3100',
            '--runs=5',
            '--mode=prod',
            '--form-factor=mobile',
            '--output=out.json',
            '--baseline=b.json',
            '--assert',
        ])

        expect(args).toMatchObject({
            port: 3100,
            runs: 5,
            mode: 'prod',
            formFactor: 'mobile',
            output: 'out.json',
            baseline: 'b.json',
            assertGate: true,
        })
    })

    it('非法 mode / form-factor 抛错', () => {
        expect(() => parseArgs(['--mode=staging'])).toThrow(/Unsupported mode/)
        expect(() => parseArgs(['--form-factor=tablet'])).toThrow(/Unsupported form factor/)
    })
})

describe('rateMetric', () => {
    it('按 good / poor 阈值分档并在缺值时返回 not-measured', () => {
        const thresholds = { good: 2500, poor: 4000 }

        expect(rateMetric(null, thresholds)).toBe('not-measured')
        expect(rateMetric(undefined, thresholds)).toBe('not-measured')
        expect(rateMetric(2500, thresholds)).toBe('good')
        expect(rateMetric(2501, thresholds)).toBe('needs-improvement')
        expect(rateMetric(4000, thresholds)).toBe('needs-improvement')
        expect(rateMetric(4001, thresholds)).toBe('poor')
    })
})

describe('extractCwvMetrics', () => {
    it('提取分类得分、三项 CWV 与诊断指标', () => {
        const metrics = extractCwvMetrics(makeLhr({ performance: 88, lcp: 2400, cls: 0.08, tbt: 150 }), 'http://x/')

        expect(metrics.url).toBe('http://x/')
        expect(metrics.performanceScore).toBe(88)
        expect(metrics.accessibilityScore).toBe(95)
        expect(metrics.bestPracticesScore).toBe(90)
        expect(metrics.seoScore).toBe(100)
        expect(metrics.metrics.lcp).toMatchObject({ value: 2400, rating: 'good' })
        expect(metrics.metrics.cls).toMatchObject({ value: 0.08, rating: 'good' })
        expect(metrics.metrics.tbt).toMatchObject({ value: 150, rating: 'good' })
        expect(metrics.diagnostics).toEqual({ totalByteWeight: 500_000, domSize: 900, renderBlockingResources: 2 })
    })

    it('缺分类与审计时回落 0 / null', () => {
        const metrics = extractCwvMetrics({}, 'http://x/')

        expect(metrics.performanceScore).toBe(0)
        expect(metrics.metrics.lcp).toMatchObject({ value: null, rating: 'not-measured' })
        expect(metrics.diagnostics.renderBlockingResources).toBeNull()
    })
})

describe('median / aggregateRuns', () => {
    it('median 处理空、奇数与偶数', () => {
        expect(median([])).toBeNull()
        expect(median([3, 1, 2])).toBe(2)
        expect(median([4, 1, 3, 2])).toBe(2.5)
    })

    it('aggregateRuns 汇总中位数并保留原始 runs', () => {
        const runs = [
            extractCwvMetrics(makeLhr({ performance: 80, lcp: 2000, cls: 0.02, tbt: 100 }), 'http://x/'),
            extractCwvMetrics(makeLhr({ performance: 90, lcp: 4000, cls: 0.02, tbt: 300 }), 'http://x/'),
            extractCwvMetrics(makeLhr({ performance: 100, lcp: 3000, cls: 0.02, tbt: 200 }), 'http://x/'),
        ]

        const aggregated = aggregateRuns(runs)
        if (!aggregated) {
            throw new Error('expected aggregated result')
        }

        expect(aggregated.performanceScore).toBe(90)
        expect(aggregated.lcpValue).toBe(3000)
        expect(aggregated.tbtValue).toBe(200)
        expect(aggregated.runs).toHaveLength(3)
        expect(aggregateRuns([])).toBeNull()
    })
})

describe('buildCwvReport', () => {
    it('把页面结果映射到 summary 并保留错误态', () => {
        const report = buildCwvReport({
            results: {
                home: { performanceScore: 95, lcpValue: 2000, clsValue: 0.05, tbtValue: 100, runs: [] },
                tags: { url: 'http://x/tags', error: 'boom', runs: [] },
            },
            mode: 'prod',
            formFactor: 'desktop',
            environment: { host: '127.0.0.1' },
            timestamp: '2026-01-01T00:00:00.000Z',
        })

        expect(report).toMatchObject({ timestamp: '2026-01-01T00:00:00.000Z', mode: 'prod', formFactor: 'desktop' })
        expect(report.summary.home).toEqual({ performance: 95, lcp: 2000, cls: 0.05, tbt: 100, error: null })
        expect(report.summary.tags).toMatchObject({ error: 'boom', lcp: undefined })
    })
})

describe('collectPageResults', () => {
    it('正常采集时逐路由聚合', async () => {
        const results = await collectPageResults({
            targets: [{ name: 'home', path: '/' }],
            host: '127.0.0.1',
            port: 3000,
            runs: 1,
            formFactor: 'desktop',
            lhciDir: '/tmp/lhci',
            deps: {
                clearLhrFiles: vi.fn(),
                runLhciCollect: vi.fn(),
                readLhrFiles: vi.fn().mockResolvedValue([makeLhr({ performance: 88 })]),
                logger: { info: vi.fn(), warn: vi.fn() },
            },
        })

        expect(results.home.url).toBe('http://127.0.0.1:3000/')
        expect(results.home.performanceScore).toBe(88)
    })

    it('lhci 采集失败时记录错误并继续下一个路由', async () => {
        const results = await collectPageResults({
            targets: [{ name: 'home', path: '/' }, { name: 'tags', path: '/tags' }],
            host: '127.0.0.1',
            port: 3000,
            runs: 1,
            formFactor: 'desktop',
            lhciDir: '/tmp/lhci',
            deps: {
                clearLhrFiles: vi.fn(),
                runLhciCollect: vi.fn()
                    .mockRejectedValueOnce(new Error('lhci boom'))
                    .mockResolvedValueOnce(undefined),
                readLhrFiles: vi.fn().mockResolvedValue([makeLhr()]),
                logger: { info: vi.fn(), warn: vi.fn() },
            },
        })

        expect(results.home).toMatchObject({ error: 'lhci boom', runs: [] })
        expect(results.tags.performanceScore).toBe(90)
    })

    it('没有生成 LHR 时记录 No LHR files found', async () => {
        const results = await collectPageResults({
            targets: [{ name: 'home', path: '/' }],
            host: '127.0.0.1',
            port: 3000,
            runs: 1,
            formFactor: 'desktop',
            lhciDir: '/tmp/lhci',
            deps: {
                clearLhrFiles: vi.fn(),
                runLhciCollect: vi.fn(),
                readLhrFiles: vi.fn().mockResolvedValue([]),
                logger: { info: vi.fn(), warn: vi.fn() },
            },
        })

        expect(results.home).toMatchObject({ error: 'No LHR files found' })
    })
})

describe('readLhrFiles / clearLhrFiles', () => {
    let dir: string

    afterEach(async () => {
        if (dir) {
            await rm(dir, { recursive: true, force: true })
        }
    })

    it('只读取 lhr-*.json，跳过损坏文件', async () => {
        dir = await mkdtemp(path.join(os.tmpdir(), 'cwv-lhr-'))
        await writeFile(path.join(dir, 'lhr-1.json'), JSON.stringify({ ok: true }))
        await writeFile(path.join(dir, 'lhr-2.json'), '{broken')
        await writeFile(path.join(dir, 'other.json'), '{}')
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

        const lhrs = await readLhrFiles(dir)

        expect(lhrs).toEqual([{ ok: true }])
        expect(warn).toHaveBeenCalled()
        warn.mockRestore()
    })

    it('清理 lhr-*.json 且目录不存在时不抛错', async () => {
        dir = await mkdtemp(path.join(os.tmpdir(), 'cwv-lhr-'))
        await writeFile(path.join(dir, 'lhr-1.json'), '{}')
        await clearLhrFiles(dir)

        expect(await readLhrFiles(dir)).toEqual([])
        await expect(clearLhrFiles(path.join(dir, 'missing'))).resolves.toBeUndefined()
    })
})

describe('runCwvBaseline', () => {
    function createDeps(overrides: Record<string, unknown> = {}) {
        return {
            startProdServer: vi.fn(() => ({ process: { killed: false, kill: vi.fn() } })),
            waitForServer: vi.fn().mockResolvedValue(true),
            mkdir: vi.fn().mockResolvedValue(undefined),
            access: vi.fn().mockResolvedValue(undefined),
            writeFile: vi.fn().mockResolvedValue(undefined),
            readFile: vi.fn(),
            collectPageResults: vi.fn(),
            killTimeoutMs: 0,
            logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
            ...overrides,
        }
    }

    afterEach(() => {
        process.exitCode = 0
    })

    it('采集完成后落盘报告，gate 通过时退出码不变', async () => {
        const deps = createDeps({
            collectPageResults: vi.fn().mockResolvedValue({
                home: { performanceScore: 90, lcpValue: 2000, clsValue: 0.05, tbtValue: 100, runs: [] },
            }),
            readFile: vi.fn().mockResolvedValue(JSON.stringify({ summary: { home: { lcp: 2000, cls: 0.05, tbt: 100 } } })),
        })

        const report = await runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: true,
        }, deps)

        expect(report.gate.passed).toBe(true)
        expect(process.exitCode ?? 0).toBe(0)
        const writeCalls = (deps.writeFile as ReturnType<typeof vi.fn>).mock.calls
        const firstWrite = writeCalls[0]
        if (!firstWrite) {
            throw new Error('expected report write')
        }
        expect(String(firstWrite[0])).toContain('out.json')
    })

    it('gate 失败时置退出码 1', async () => {
        const deps = createDeps({
            collectPageResults: vi.fn().mockResolvedValue({
                // 首页 LCP 已按环境豁免登记，故用 performance 分数低于豁免下限（35）触发失败
                home: { performanceScore: 20, lcpValue: 9000, clsValue: 0.05, tbtValue: 100, runs: [] },
            }),
            readFile: vi.fn().mockResolvedValue(JSON.stringify({ summary: { home: { lcp: 2000, cls: 0.05, tbt: 100 } } })),
        })

        await runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: true,
        }, deps)

        expect(process.exitCode).toBe(1)
    })

    it('基线缺失时按失败处理但仍写报告', async () => {
        const deps = createDeps({
            collectPageResults: vi.fn().mockResolvedValue({
                home: { performanceScore: 90, lcpValue: 2000, clsValue: 0.05, tbtValue: 100, runs: [] },
            }),
            readFile: vi.fn().mockRejectedValue(new Error('ENOENT')),
        })

        const report = await runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: true,
        }, deps)

        expect(report.gate).toBeUndefined()
        expect(process.exitCode).toBe(1)
        expect(deps.writeFile).toHaveBeenCalled()
    })

    it('全部路由失败时置退出码 1', async () => {
        const deps = createDeps({
            collectPageResults: vi.fn().mockResolvedValue({
                home: { url: 'http://x/', error: 'No LHR files found', runs: [] },
            }),
        })

        await runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: false,
        }, deps)

        expect(process.exitCode).toBe(1)
    })


    it('就绪探测失败时先杀掉已启动的服务，避免留下孤儿进程', async () => {
        const kill = vi.fn()
        const deps = createDeps({
            startProdServer: vi.fn(() => ({ process: { exitCode: null, kill } })),
            waitForServer: vi.fn().mockRejectedValue(new Error('not ready')),
        })

        await expect(runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: false,
        }, deps)).rejects.toThrow('not ready')

        expect(kill).toHaveBeenCalledWith('SIGTERM')
    })

    it('SIGTERM 后进程仍在运行时，超时兜底发 SIGKILL', async () => {
        vi.useFakeTimers()
        try {
            const kill = vi.fn()
            const deps = createDeps({
                // SIGTERM 后 killed 已为 true，但 exitCode 仍为 null（进程没退）
                startProdServer: vi.fn(() => ({ process: { exitCode: null, kill, killed: true } })),
                collectPageResults: vi.fn().mockResolvedValue({}),
                killTimeoutMs: 50,
            })

            await runCwvBaseline({
                port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
                runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: false,
            }, deps)

            expect(kill).toHaveBeenCalledWith('SIGTERM')
            vi.advanceTimersByTime(60)
            expect(kill).toHaveBeenCalledWith('SIGKILL')
        } finally {
            vi.useRealTimers()
        }
    })

    it('进程已退出时不再发 SIGKILL', async () => {
        vi.useFakeTimers()
        try {
            const kill = vi.fn()
            const deps = createDeps({
                startProdServer: vi.fn(() => ({ process: { exitCode: 0, kill } })),
                collectPageResults: vi.fn().mockResolvedValue({}),
                killTimeoutMs: 50,
            })

            await runCwvBaseline({
                port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
                runs: 1, mode: 'prod', formFactor: 'desktop', assertGate: false,
            }, deps)

            vi.advanceTimersByTime(60)
            expect(kill).toHaveBeenCalledTimes(1)
            expect(kill).toHaveBeenCalledWith('SIGTERM')
        } finally {
            vi.useRealTimers()
        }
    })

    it('dev 模式走 startDevServer 且不校验 .output', async () => {
        const deps = createDeps({
            collectPageResults: vi.fn().mockResolvedValue({
                home: { performanceScore: 90, lcpValue: 2000, clsValue: 0.05, tbtValue: 100, runs: [] },
            }),
        })
        const startDev = vi.fn(() => ({ process: { killed: false, kill: vi.fn() } }))

        await runCwvBaseline({
            port: 3000, host: '127.0.0.1', output: 'out.json', baseline: 'b.json',
            runs: 1, mode: 'dev', formFactor: 'desktop', assertGate: false,
        }, { ...deps, startDevServer: startDev })

        expect(startDev).toHaveBeenCalled()
        expect(deps.access).not.toHaveBeenCalled()
    })
})

describe('waitForServer', () => {
    it('服务就绪后返回 true，并跳过雷暴式轮询等待', async () => {
        const server = createServer((request, response) => {
            response.writeHead(200)
            response.end('ok')
        })
        await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
        const { port } = server.address() as AddressInfo

        const ready = await waitForServer('127.0.0.1', port, 5000, {
            initialDelayMs: 0,
            readyDelayMs: 0,
            retryDelayMs: 1,
            requestTimeoutMs: 1000,
            logger: { info: vi.fn() },
        })

        expect(ready).toBe(true)
        await new Promise<void>((resolve) => server.close(() => resolve()))
    })

    it('超时后抛出包含目标地址的错误', async () => {
        await expect(waitForServer('127.0.0.1', 9, 30, {
            initialDelayMs: 0,
            readyDelayMs: 0,
            retryDelayMs: 1,
            requestTimeoutMs: 10,
            logger: { info: vi.fn() },
        })).rejects.toThrow(/Server did not start within 30ms/)
    })
})

describe('cleanupWindowsTempArtifacts', () => {
    it('只清理 Windows 风格临时目录，保留仓库文件', async () => {
        const { tmpdir } = await import('node:os')
        const { join } = await import('node:path')
        const { cleanupWindowsTempArtifacts } = await import('@/scripts/perf/cwv-baseline.mjs')

        const root = await mkdtemp(join(tmpdir(), 'momei-cwv-cleanup-'))
        try {
            await mkdir(join(root, 'C:\\Users\\demo\\AppData\\Local\\lighthouse.abc'), { recursive: true })
            await writeFile(join(root, 'keep.txt'), 'keep')
            // 诱饵：盘符前缀但不是 Windows 用户目录，不能删
            await writeFile(join(root, 'C:notes.txt'), 'notes')

            expect(cleanupWindowsTempArtifacts(root)).toBe(1)
            expect((await readdir(root)).sort()).toEqual(['C:notes.txt', 'keep.txt'])
        } finally {
            await rm(root, { force: true, recursive: true })
        }
    })

    describe('lhci-posix-tmp 预载', () => {
        it('把 chrome-launcher 的 WSL 判定强制为 linux（覆盖 lighthouse 实际使用的 1.2.3）', async () => {
            const { createRequire } = await import('node:module')
            const { spawnSync } = await import('node:child_process')
            const require = createRequire(import.meta.url)

            const lhci = require.resolve('@lhci/cli/package.json')
            const lighthouse = require.resolve('lighthouse/package.json', { paths: [lhci] })
            const utilsPath = require.resolve('chrome-launcher/dist/utils.js', { paths: [lighthouse] })
            const preload = require.resolve('../../scripts/perf/lhci-posix-tmp.cjs')

            const result = spawnSync(process.execPath, [
                '--input-type=module',
                '-e',
                `import('file://${utilsPath}').then((m) => console.log(m.getPlatform()))`,
            ], {
                encoding: 'utf8',
                env: { ...process.env, NODE_OPTIONS: `--require ${preload}` },
            })

            expect(result.stdout.trim()).toBe('linux')
        })
    })

})
