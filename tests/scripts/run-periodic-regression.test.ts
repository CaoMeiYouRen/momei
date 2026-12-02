import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { BASE_TARGETS } from '@/scripts/docs/check-line-count.mjs'
import {
    buildEvidence,
    LOG_WINDOW_LIMITS,
    PERIODIC_REGRESSION_PROFILES,
    assessRegressionLogWindow,
    resolveRegressionProfile,
    resolveRegressionFailureSummary,
    summarizeRegressionRun,
} from '@/scripts/regression/run-periodic-regression.mjs'

describe('run-periodic-regression', () => {
    it('行数窗口与 docs:check:line-count 的 current.md 目标同源', () => {
        const target = BASE_TARGETS.find((item) => item.file === 'docs/reports/regression/current.md')
        expect(target).toBeDefined()
        expect(LOG_WINDOW_LIMITS.maxLines).toBe(target?.errorLimit)
    })

    it('行数阈值不得回退为字面量（锁定同源派生）', () => {
        const source = readFileSync(resolve(process.cwd(), 'scripts/regression/run-periodic-regression.mjs'), 'utf8')
        expect(source).not.toMatch(/maxLines:\s*\d/u)
    })

    it('exposes the three fixed cadence profiles', () => {
        expect(Object.keys(PERIODIC_REGRESSION_PROFILES)).toEqual([
            'weekly',
            'pre-release',
            'phase-close',
        ])
        expect(resolveRegressionProfile('weekly').steps.map((step) => step.label)).toEqual([
            'test:coverage',
            'security:audit-deps',
            'docs:check:source-of-truth',
            'docs:check:i18n',
            'docs:check:line-count',
            'docs:check:planning-docs',
            'docs:check:archive-index',
            'i18n:audit:missing',
            'i18n:audit:field-copy',
            'duplicate-code:check',
            'governance:check:scripts',
            'governance:check:index',
            'governance:audit:unused-components',
            'governance:audit:eslint-debt',
            'governance:audit:comment-drift',
            'governance:audit:simple-duplicates',
            'governance:check:unsafe-member-access',
            'governance:check:unsafe-assignment',
            'governance:check:token-map',
            'probe:build-geometry',
        ])
        expect(resolveRegressionProfile('phase-close').steps.at(-1)).toMatchObject({
            label: 'review-gate:generate:check',
            timeoutBudget: '20m',
        })
    })

    it('keeps the weekly governance entries on the warning surface', () => {
        const governanceSteps = resolveRegressionProfile('weekly').steps
            .filter((step) => step.label.startsWith('governance:'))

        // 报告型治理入口不得升为阻断；允许的阻断型只有 token-map 与两条 unsafe 断言。
        // 后两者是规则在 `[0]` 档位下唯一的机检断言，必须阻断才能守住「0 命中」。
        expect(governanceSteps.filter((step) => step.required !== false).map((step) => step.label)).toEqual([
            'governance:check:unsafe-member-access',
            'governance:check:unsafe-assignment',
            'governance:check:token-map',
        ])
        expect(governanceSteps.map((step) => step.label)).toEqual(expect.arrayContaining([
            'governance:check:index',
            'governance:audit:unused-components',
        ]))
        // 构建产物几何探针同样只报告，不阻断 weekly
        expect(resolveRegressionProfile('weekly').steps.find((step) => step.label === 'probe:build-geometry')?.required).toBe(false)
    })

    it('marks regression-log as archive-required once the activity window exceeds limits', () => {
        const content = [
            '# 回归日志',
            '## 说明',
            '## 当前窗口与索引',
            '## 维护规则',
            '## 归档规则',
            ...Array.from({ length: LOG_WINDOW_LIMITS.maxEntries + 1 }, (_, index) => `## 2026-12-${String(index + 1).padStart(2, '0')} 记录 ${index + 1}`),
            ...Array.from({ length: LOG_WINDOW_LIMITS.maxLines }, () => '- filler'),
        ].join('\n')

        const logHealth = assessRegressionLogWindow(content)

        expect(logHealth.shouldArchive).toBe(true)
        expect(logHealth.entryCount).toBe(LOG_WINDOW_LIMITS.maxEntries + 1)
        expect(logHealth.reasons).toEqual(expect.arrayContaining([
            expect.stringContaining(`超过 ${LOG_WINDOW_LIMITS.maxEntries} 条窗口`),
            expect.stringContaining(`超过 ${LOG_WINDOW_LIMITS.maxLines} 行窗口`),
        ]))
    })

    it('does not count the fixed 说明 section as an activity record', () => {
        const content = [
            '# 回归日志',
            '## 说明',
            ...Array.from({ length: LOG_WINDOW_LIMITS.maxEntries }, (_, index) => `## 2026-12-${String(index + 1).padStart(2, '0')} 记录 ${index + 1}`),
        ].join('\n')

        const logHealth = assessRegressionLogWindow(content)

        // 说明节只是窗口的固定说明，不是一条活动记录；计入会把满窗口误判为超限。
        expect(logHealth.entryCount).toBe(LOG_WINDOW_LIMITS.maxEntries)
        expect(logHealth.shouldArchive).toBe(false)
        expect(logHealth.recordHeadings).not.toContain('说明')
    })

    it('only counts dated headings as records', () => {
        const content = [
            '# 回归日志',
            '## 维护规则',
            '## 2026-12-01 收口',
            '## 临时附录',
        ].join('\n')

        const logHealth = assessRegressionLogWindow(content)

        // 记录以日期标题为结构判据，未带日期的附录不再计入窗口条数。
        expect(logHealth.entryCount).toBe(1)
        expect(logHealth.recordHeadings).toEqual(['2026-12-01 收口'])
    })

    it('treats archive overflow as a phase-close blocker but only warning for weekly cadence', () => {
        const logHealth = {
            entryCount: LOG_WINDOW_LIMITS.maxEntries + 1,
            lineCount: LOG_WINDOW_LIMITS.maxLines + 1,
            reasons: ['活动日志超过窗口'],
            shouldArchive: true,
        }
        const passingResults = resolveRegressionProfile('weekly').steps.map((step) => ({
            ...step,
            ok: true,
            skipped: false,
        }))

        const weekly = summarizeRegressionRun({
            logHealth,
            profile: resolveRegressionProfile('weekly'),
            results: passingResults,
        })
        const phaseClose = summarizeRegressionRun({
            logHealth,
            profile: resolveRegressionProfile('phase-close'),
            results: resolveRegressionProfile('phase-close').steps.map((step) => ({
                ...step,
                ok: true,
                skipped: false,
            })),
        })

        expect(weekly.conclusion).toBe('Pass')
        expect(weekly.warnings).toEqual(expect.arrayContaining([
            expect.stringContaining('regression-log window exceeded'),
        ]))
        expect(phaseClose.conclusion).toBe('Reject')
        expect(phaseClose.blockers).toEqual(expect.arrayContaining([
            expect.stringContaining('regression-log window exceeded'),
        ]))
    })

    it('keeps non-required command failures as warnings', () => {
        const profile = resolveRegressionProfile('pre-release')
        const results = profile.steps.map((step) => ({
            ...step,
            ok: step.label !== 'duplicate-code:check',
            skipped: false,
        }))

        const summary = summarizeRegressionRun({
            logHealth: {
                entryCount: 6,
                lineCount: 180,
                reasons: [],
                shouldArchive: false,
            },
            profile,
            results,
        })

        expect(summary.conclusion).toBe('Pass')
        expect(summary.blockers).toHaveLength(0)
        expect(summary.warnings).toEqual(['duplicate-code:check failed'])
    })

    it('surfaces nested pre-release-check failures in regression findings', () => {
        const profile = resolveRegressionProfile('pre-release')
        const [releaseCheckStep, ...otherSteps] = profile.steps
        const results = [
            {
                ...releaseCheckStep,
                ok: false,
                output: '[pre-release-check] 致命错误: "lint:i18n" 失败，阻断后续校验。',
                skipped: false,
            },
            ...otherSteps.map((step) => ({
                ...step,
                ok: true,
                skipped: false,
            })),
        ]

        const summary = summarizeRegressionRun({
            logHealth: {
                entryCount: 2,
                lineCount: 80,
                reasons: [],
                shouldArchive: false,
            },
            profile,
            results,
        })

        expect(resolveRegressionFailureSummary(results[0])).toBe('release:check:full failed -> lint:i18n')
        expect(summary.conclusion).toBe('Reject')
        expect(summary.blockers).toEqual(['release:check:full failed -> lint:i18n'])
    })

    it('builds markdown evidence with command status and review-gate findings', () => {
        const profile = resolveRegressionProfile('weekly')
        const evidence = buildEvidence({
            artifactJsonPath: '/tmp/weekly.json',
            artifactMarkdownPath: '/tmp/weekly.md',
            dryRun: true,
            logHealth: {
                entryCount: 3,
                lineCount: 120,
                reasons: [],
                shouldArchive: false,
            },
            mode: 'warn',
            profile,
            results: profile.steps.slice(0, 2).map((step, index) => ({
                ...step,
                ok: index === 0,
                skipped: index === 1,
            })),
            summary: {
                blockers: [],
                conclusion: 'Prepared',
                warnings: ['duplicate-code:check failed'],
            },
        })

        expect(evidence).toContain('Review Gate Record — weekly periodic regression')
        expect(evidence).toContain('- 结果: PASS')
        expect(evidence).toContain('- 结果: DRY RUN')
        expect(evidence).toContain('- 结论: Prepared')
        expect(evidence).toContain('- duplicate-code:check failed')
    })

    it('includes nested failure location in evidence output', () => {
        const profile = resolveRegressionProfile('pre-release')
        const evidence = buildEvidence({
            artifactJsonPath: '/tmp/pre-release.json',
            artifactMarkdownPath: '/tmp/pre-release.md',
            dryRun: false,
            logHealth: {
                entryCount: 2,
                lineCount: 120,
                reasons: [],
                shouldArchive: false,
            },
            mode: 'error',
            profile,
            results: [
                {
                    ...profile.steps[0],
                    ok: false,
                    output: '[pre-release-check] 致命错误: "security:alerts" 失败，阻断后续校验。',
                    skipped: false,
                },
            ],
            summary: {
                blockers: ['release:check:full failed -> security:alerts'],
                conclusion: 'Reject',
                warnings: [],
            },
        })

        expect(evidence).toContain('- 失败定位: security:alerts')
        expect(evidence).toContain('- release:check:full failed -> security:alerts')
    })

    it('throws for unsupported regression profiles', () => {
        expect(() => resolveRegressionProfile('nightly')).toThrow(/Unsupported regression profile/)
    })
})
