import { describe, expect, it } from 'vitest'
import { CWV_ENVIRONMENT_EXEMPTIONS, CWV_GATE_LIMITS, evaluateCwvGate } from '@/scripts/perf/cwv-baseline.mjs'

function buildReport(pages: Record<string, { lcp?: number | null, cls?: number | null, tbt?: number | null, error?: string }>) {
    const summary: Record<string, unknown> = {}
    for (const [name, page] of Object.entries(pages)) {
        summary[name] = {
            performance: 55,
            lcp: page.lcp ?? null,
            cls: page.cls ?? null,
            tbt: page.tbt ?? null,
            error: page.error ?? null,
        }
    }
    return { pages: {}, summary }
}

describe('evaluateCwvGate', () => {
    it('无基线且未触绝对上限时通过', () => {
        const result = evaluateCwvGate(buildReport({ home: { lcp: 3900, cls: 0.14, tbt: 10 } }), null)

        expect(result.passed).toBe(true)
        expect(result.checkedPages).toEqual(['home'])
        expect(result.failures).toEqual([])
    })

    it('超过绝对上限判失败', () => {
        const result = evaluateCwvGate(
            buildReport({ home: { lcp: CWV_GATE_LIMITS.absolute.lcp + 1, cls: 0.01, tbt: 0 } }),
            null,
        )

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'home', metric: 'lcp', reason: 'absolute-ceiling' }),
        ])
    })

    it('相对基线回归超过 25% 且超过噪声下限时判失败', () => {
        const result = evaluateCwvGate(
            buildReport({ home: { lcp: 4200, cls: 0.01, tbt: 0 } }),
            { summary: { home: { lcp: 3000, cls: 0.01, tbt: 0 } } },
        )

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'home', metric: 'lcp', reason: 'regression', baseline: 3000 }),
        ])
    })

    it('低于噪声下限的 CLS 波动不判失败', () => {
        const result = evaluateCwvGate(
            buildReport({ home: { lcp: 3900, cls: 0.155, tbt: 0 } }),
            { summary: { home: { lcp: 3900, cls: 0.14, tbt: 0 } } },
        )

        expect(result.passed).toBe(true)
    })

    it('页面采集失败判失败', () => {
        const result = evaluateCwvGate(buildReport({ home: { error: 'No LHR files found' } }), null)

        expect(result.passed).toBe(false)
        expect(result.failures[0]).toEqual(expect.objectContaining({ page: 'home', reason: 'page-error: No LHR files found' }))
    })

    it('指标缺失判失败（避免空值静默通过）', () => {
        const result = evaluateCwvGate(buildReport({ home: { lcp: 3900 } }), null)

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'home', metric: 'cls', reason: 'metric-missing' }),
            expect.objectContaining({ page: 'home', metric: 'tbt', reason: 'metric-missing' }),
        ])
    })

    it('绝对上限随登记基线放大，吸收环境水位差', () => {
        const result = evaluateCwvGate(
            buildReport({ home: { lcp: 13_900, cls: 0.24, tbt: 0 } }),
            { summary: { home: { lcp: 13_900, cls: 0.24, tbt: 0 } } },
        )

        expect(result.passed).toBe(true)
    })

    it('放大后的上限仍拦截灾难性退化', () => {
        const result = evaluateCwvGate(
            buildReport({ home: { lcp: 25_000, cls: 0.24, tbt: 0 } }),
            { summary: { home: { lcp: 13_900, cls: 0.24, tbt: 0 } } },
        )

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'home', metric: 'lcp', reason: 'absolute-ceiling' }),
        ])
    })

    it('空报告判失败', () => {
        const result = evaluateCwvGate({ pages: {}, summary: {} }, null)

        expect(result.passed).toBe(false)
        expect(result.failures[0]).toEqual(expect.objectContaining({ page: '(report)', reason: 'no-pages' }))
    })

    it('首页环境豁免：LCP/CLS/TBT 不参与判定，但 performance 分数仍有下限', () => {
        const report = {
            pages: {},
            summary: {
                home: { performance: 43, lcp: 13931, cls: 0.24, tbt: 4, error: null },
            },
        }

        const exempt = evaluateCwvGate(report, null, CWV_GATE_LIMITS, CWV_ENVIRONMENT_EXEMPTIONS)
        expect(exempt.passed).toBe(true)

        const tooLow = evaluateCwvGate({
            pages: {},
            summary: { home: { performance: 20, lcp: 13931, cls: 0.24, tbt: 4, error: null } },
        }, null, CWV_GATE_LIMITS, CWV_ENVIRONMENT_EXEMPTIONS)
        expect(tooLow.failures).toEqual([
            expect.objectContaining({ page: 'home', metric: 'performance', reason: 'absolute-floor' }),
        ])
    })

    it('performance 相对基线大幅下滑时判失败', () => {
        const result = evaluateCwvGate(
            { pages: {}, summary: { 'article-detail': { performance: 42, lcp: 1000, cls: 0, tbt: 0 } } },
            { summary: { 'article-detail': { performance: 60, lcp: 1000, cls: 0, tbt: 0 } } },
        )

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'article-detail', metric: 'performance', reason: 'regression', baseline: 60 }),
        ])
    })

    it('非豁免页面缺少 performance 分数时按缺失处理', () => {
        const result = evaluateCwvGate(
            { pages: {}, summary: { 'article-detail': { lcp: 1000, cls: 0, tbt: 0 } } },
            null,
        )

        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'article-detail', metric: 'performance', reason: 'metric-missing' }),
        ])
    })

    it('豁免只作用于登记的页面', () => {
        const result = evaluateCwvGate(
            { pages: {}, summary: { categories: { performance: 55, lcp: CWV_GATE_LIMITS.absolute.lcp + 1, cls: 0, tbt: 0 } } },
            null,
            CWV_GATE_LIMITS,
            CWV_ENVIRONMENT_EXEMPTIONS,
        )

        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'categories', metric: 'lcp', reason: 'absolute-ceiling' }),
        ])
    })


    it('基线过小时跳过比例回归，仅保留绝对上限', () => {
        const result = evaluateCwvGate(
            buildReport({ 'article-detail': { lcp: 1000, cls: 0.03, tbt: 238 } }),
            { summary: { 'article-detail': { performance: 60, lcp: 1000, cls: 0.0001, tbt: 6.5 } } },
        )

        expect(result.passed).toBe(true)
    })

    it('基线可比较时 CLS / TBT 仍按相对回归判红', () => {
        const cls = evaluateCwvGate(
            buildReport({ 'article-detail': { lcp: 1000, cls: 0.2, tbt: 0 } }),
            { summary: { 'article-detail': { performance: 60, lcp: 1000, cls: 0.05, tbt: 0 } } },
        )
        expect(cls.failures).toEqual([
            expect.objectContaining({ page: 'article-detail', metric: 'cls', reason: 'regression' }),
        ])

        const tbt = evaluateCwvGate(
            buildReport({ archives: { lcp: 1000, cls: 0.01, tbt: 450 } }),
            { summary: { archives: { performance: 60, lcp: 1000, cls: 0.01, tbt: 200 } } },
        )
        expect(tbt.failures).toEqual([
            expect.objectContaining({ page: 'archives', metric: 'tbt', reason: 'regression' }),
        ])
    })


    it('基线过小时仍受绝对上限约束', () => {
        const result = evaluateCwvGate(
            buildReport({ archives: { lcp: 1000, cls: 0.01, tbt: 900 } }),
            { summary: { archives: { performance: 60, lcp: 1000, cls: 0.01, tbt: 6.5 } } },
        )

        expect(result.passed).toBe(false)
        expect(result.failures).toEqual([
            expect.objectContaining({ page: 'archives', metric: 'tbt', reason: 'absolute-ceiling' }),
        ])
    })

})
