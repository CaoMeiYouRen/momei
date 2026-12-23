import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { promisify } from 'node:util'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
    assertSupportedAuditReport,
    evaluateAllowlistReviewDates,
    evaluateDependencyRiskGate,
    loadAuditReport,
    main as dependencyRiskMain,
    normalizeAllowlistDefinition,
    parseArgs,
    parseAuditReport,
    printAllowlistReviewDates,
    readAllowlist,
} from '@/scripts/security/check-dependency-risk.mjs'

const execFileAsync = promisify(execFile)

function getNodeCliExecution() {
    const scriptPath = resolve(process.cwd(), 'scripts/security/check-dependency-risk.mjs')

    return {
        command: process.execPath,
        args: [scriptPath],
    }
}

describe('check-dependency-risk', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        process.exitCode = undefined
    })

    it('parses legacy pnpm audit advisories and keeps risk paths', () => {
        const risks = parseAuditReport({
            advisories: {
                '1105440': {
                    id: 1105440,
                    title: 'html-minifier high risk',
                    module_name: 'html-minifier',
                    severity: 'high',
                    url: 'https://github.com/advisories/GHSA-pfq8-rq6v-vf5m',
                    github_advisory_id: 'GHSA-pfq8-rq6v-vf5m',
                    recommendation: 'None',
                    patched_versions: '<0.0.0',
                    findings: [{ paths: ['.>mjml>mjml-cli>html-minifier'] }],
                },
            },
        })

        expect(risks).toHaveLength(1)
        expect(risks[0]).toMatchObject({
            advisoryId: 'GHSA-pfq8-rq6v-vf5m',
            packageName: 'html-minifier',
            severity: 'high',
        })
        expect(risks[0].paths).toEqual(['.>mjml>mjml-cli>html-minifier'])
    })

    it('defaults to the release dependency risk policy and supports explicit overrides', () => {
        expect(parseArgs(['node', 'check-dependency-risk.mjs'])).toMatchObject({
            minSeverity: 'high',
            mode: 'error',
            policy: 'release',
        })

        expect(parseArgs([
            'node',
            'check-dependency-risk.mjs',
            '--policy=daily',
            '--mode=error',
        ])).toMatchObject({
            minSeverity: 'high',
            mode: 'error',
            policy: 'daily',
        })
    })

    it('allows known high risks while still blocking new high and critical risks', () => {
        const allowlistEntries = normalizeAllowlistDefinition({
            entries: [
                {
                    advisoryId: 'GHSA-pfq8-rq6v-vf5m',
                    packageName: 'html-minifier',
                    approvedPaths: ['.>mjml>mjml-cli>html-minifier'],
                    severity: 'high',
                    reason: 'known upstream issue',
                    source: 'https://github.com/advisories/GHSA-pfq8-rq6v-vf5m',
                    temporaryException: 'temporary release exception',
                },
            ],
        })

        const result = evaluateDependencyRiskGate({
            allowlistEntries,
            minSeverity: 'high',
            risks: [
                {
                    advisoryId: 'GHSA-pfq8-rq6v-vf5m',
                    key: 'html-minifier:GHSA-pfq8-rq6v-vf5m:high',
                    packageName: 'html-minifier',
                    patchedVersions: 'unavailable',
                    paths: ['.>mjml>mjml-cli>html-minifier'],
                    recommendation: 'None',
                    severity: 'high',
                    source: 'https://github.com/advisories/GHSA-pfq8-rq6v-vf5m',
                    title: 'html-minifier high risk',
                },
                {
                    advisoryId: 'GHSA-new-critical',
                    key: 'serialize-javascript:GHSA-new-critical:critical',
                    packageName: 'serialize-javascript',
                    patchedVersions: '>=7.0.3',
                    paths: ['.>serialize-javascript'],
                    recommendation: 'Upgrade serialize-javascript to 7.0.3',
                    severity: 'critical',
                    source: 'https://github.com/advisories/GHSA-new-critical',
                    title: 'serialize-javascript critical risk',
                },
                {
                    advisoryId: 'GHSA-moderate-only',
                    key: 'mjml:GHSA-moderate-only:moderate',
                    packageName: 'mjml',
                    patchedVersions: 'unavailable',
                    paths: ['.>mjml'],
                    recommendation: 'None',
                    severity: 'moderate',
                    source: 'https://github.com/advisories/GHSA-moderate-only',
                    title: 'mjml moderate risk',
                },
            ],
        })

        expect(result.allowlisted).toHaveLength(1)
        expect(result.blocking).toHaveLength(1)
        expect(result.blocking[0].packageName).toBe('serialize-javascript')
    })

    it('ignores low-severity allowlist entries at the release high threshold', () => {
        const lowRisk = {
            advisoryId: 'GHSA-low-tracking',
            key: 'deepmerge:GHSA-low-tracking:low',
            packageName: 'deepmerge',
            patchedVersions: 'unavailable',
            paths: ['.>nuxt>@nuxt/nitro-server>nitropack>@rollup/plugin-node-resolve>deepmerge'],
            recommendation: 'None',
            severity: 'low',
            source: 'https://github.com/advisories/GHSA-low-tracking',
            title: 'deepmerge low risk',
        }
        const allowlistEntries = normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-low-tracking',
                packageName: 'deepmerge',
                approvedPaths: lowRisk.paths,
                severity: 'low',
                reason: 'tracking only',
                source: 'https://github.com/advisories/GHSA-low-tracking',
                temporaryException: 'review by 2027-05-14',
            }],
        })

        const releaseResult = evaluateDependencyRiskGate({ allowlistEntries, minSeverity: 'high', risks: [lowRisk] })
        expect(releaseResult.relevantRisks).toHaveLength(0)
        expect(releaseResult.allowlisted).toHaveLength(0)
        expect(releaseResult.blocking).toHaveLength(0)

        // low 条目只作追踪：若有人下调阈值，它会成为真实豁免，因此行为必须被显式钉住
        const loweredResult = evaluateDependencyRiskGate({ allowlistEntries, minSeverity: 'low', risks: [lowRisk] })
        expect(loweredResult.allowlisted).toHaveLength(1)
        expect(loweredResult.blocking).toHaveLength(0)
    })

    it('rejects critical advisories from the allowlist definition', () => {
        expect(() => normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-critical-demo',
                packageName: 'demo-package',
                approvedPaths: ['.>demo-package'],
                severity: 'critical',
                reason: 'temporary exception draft',
                source: 'https://github.com/advisories/GHSA-critical-demo',
                temporaryException: 'never allowed for critical',
            }],
        })).toThrow(/Critical advisories cannot be allowlisted/)
    })

    it('keeps critical risks blocking even with a matching allowlist entry', () => {
        const result = evaluateDependencyRiskGate({
            allowlistEntries: [{
                advisoryId: 'GHSA-critical-demo',
                approvedPaths: ['.>demo-package'],
                packageName: 'demo-package',
                severity: 'critical',
            }],
            minSeverity: 'high',
            risks: [{
                advisoryId: 'GHSA-critical-demo',
                key: 'demo-package:GHSA-critical-demo:critical',
                packageName: 'demo-package',
                patchedVersions: 'unavailable',
                paths: ['.>demo-package'],
                recommendation: 'None',
                severity: 'critical',
                source: 'https://github.com/advisories/GHSA-critical-demo',
                title: 'demo-package critical risk',
            }],
        })

        expect(result.allowlisted).toHaveLength(0)
        expect(result.blocking).toHaveLength(1)
    })

    it('blocks allowlisted advisories when they appear on unapproved dependency paths', () => {
        const allowlistEntries = normalizeAllowlistDefinition({
            entries: [
                {
                    advisoryId: 'GHSA-pfq8-rq6v-vf5m',
                    packageName: 'html-minifier',
                    approvedPaths: ['.>mjml>mjml-cli>html-minifier'],
                    severity: 'high',
                    reason: 'known upstream issue',
                    source: 'https://github.com/advisories/GHSA-pfq8-rq6v-vf5m',
                    temporaryException: 'temporary release exception',
                },
            ],
        })

        const result = evaluateDependencyRiskGate({
            allowlistEntries,
            minSeverity: 'high',
            risks: [
                {
                    advisoryId: 'GHSA-pfq8-rq6v-vf5m',
                    key: 'html-minifier:GHSA-pfq8-rq6v-vf5m:high',
                    packageName: 'html-minifier',
                    patchedVersions: 'unavailable',
                    paths: ['.>another-chain>html-minifier'],
                    recommendation: 'None',
                    severity: 'high',
                    source: 'https://github.com/advisories/GHSA-pfq8-rq6v-vf5m',
                    title: 'html-minifier high risk',
                },
            ],
        })

        expect(result.allowlisted).toHaveLength(0)
        expect(result.blocking).toHaveLength(1)
    })

    it('fails closed when audit payload is missing schema or carries an explicit error', () => {
        expect(() => assertSupportedAuditReport({})).toThrow(/missing advisories\/vulnerabilities data/)
        expect(() => assertSupportedAuditReport({ error: 'registry unavailable' })).toThrow(/registry unavailable/)
    })

    it('fails closed for invalid --input payloads at the CLI boundary', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-gate-'))
        const inputPath = resolve(directory, 'invalid-audit.json')

        await writeFile(inputPath, JSON.stringify({ error: 'registry unavailable' }), 'utf8')

        try {
            const execution = getNodeCliExecution()
            await expect(execFileAsync(execution.command, [
                ...execution.args,
                `--input=${inputPath}`,
                '--allowlist=.github/security/dependency-risk-allowlist.json',
                '--min-severity=high',
                '--mode=error',
            ])).rejects.toMatchObject({
                code: 1,
                stderr: expect.stringContaining('registry unavailable'),
            })
        } finally {
            await rm(directory, { force: true, recursive: true })
        }
    })

    it('parses modern vulnerability reports from npm audit compatible payloads', () => {
        const risks = parseAuditReport({
            vulnerabilities: {
                quill: {
                    name: 'quill',
                    severity: 'low',
                    via: [
                        {
                            source: 1112197,
                            name: 'quill',
                            severity: 'low',
                            title: 'Quill is vulnerable to XSS via HTML export feature',
                            url: 'https://github.com/advisories/GHSA-v3m3-f69x-jf25',
                        },
                    ],
                    nodes: ['node_modules/quill'],
                    fixAvailable: false,
                },
            },
        })

        expect(risks).toHaveLength(1)
        expect(risks[0]).toMatchObject({
            advisoryId: 'https://github.com/advisories/GHSA-v3m3-f69x-jf25',
            packageName: 'quill',
            severity: 'low',
        })
    })

    it('dedupes repeated risk records and merges their dependency paths', () => {
        const risks = parseAuditReport({
            vulnerabilities: {
                serializeJavascript: {
                    name: 'serialize-javascript',
                    severity: 'high',
                    via: [
                        {
                            source: 'GHSA-dup-risk',
                            name: 'serialize-javascript',
                            severity: 'high',
                            title: 'serialize-javascript high risk',
                            url: 'https://github.com/advisories/GHSA-dup-risk',
                        },
                    ],
                    nodes: ['node_modules/serialize-javascript'],
                    fixAvailable: false,
                },
                serializeJavascriptNested: {
                    name: 'serialize-javascript',
                    severity: 'high',
                    via: [
                        {
                            source: 'GHSA-dup-risk',
                            name: 'serialize-javascript',
                            severity: 'high',
                            title: 'serialize-javascript high risk',
                            url: 'https://github.com/advisories/GHSA-dup-risk',
                        },
                    ],
                    nodes: ['node_modules/some-wrapper/node_modules/serialize-javascript'],
                    fixAvailable: false,
                },
            },
        })

        expect(risks).toHaveLength(1)
        expect(risks[0]?.paths).toEqual([
            'node_modules/serialize-javascript',
            'node_modules/some-wrapper/node_modules/serialize-javascript',
        ])
    })

    it('uses fixAvailable objects as patched version recommendations', () => {
        const risks = parseAuditReport({
            vulnerabilities: {
                vite: {
                    name: 'vite',
                    severity: 'high',
                    via: [],
                    nodes: ['node_modules/vite'],
                    title: 'vite vulnerability',
                    fixAvailable: {
                        name: 'vite',
                        version: '7.3.9',
                    },
                },
            },
        })

        expect(risks).toHaveLength(1)
        expect(risks[0]).toMatchObject({
            patchedVersions: 'vite@7.3.9',
            recommendation: 'No direct upgrade recommendation from audit source',
        })
    })

    it('rejects malformed allowlist entries and unsupported severities', () => {
        expect(() => normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-invalid',
                packageName: 'vite',
                approvedPaths: ['node_modules/vite'],
                severity: 'unknown',
                reason: 'test',
                source: 'https://github.com/advisories/GHSA-invalid',
                temporaryException: 'temporary',
            }],
        })).toThrow(/Unsupported severity/)

        expect(() => normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-invalid',
                packageName: 'vite',
                approvedPaths: [],
                severity: 'high',
                reason: 'test',
                source: 'https://github.com/advisories/GHSA-invalid',
                temporaryException: 'temporary',
            }],
        })).toThrow(/Invalid allowlist entry/)
    })

    it('rejects malformed reviewBy dates and keeps them optional for legacy entries', () => {
        expect(() => normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-invalid-review',
                packageName: 'vite',
                approvedPaths: ['node_modules/vite'],
                severity: 'high',
                reason: 'test',
                reviewBy: '2027-02-30',
                source: 'https://github.com/advisories/GHSA-invalid-review',
                temporaryException: 'temporary',
            }],
        })).toThrow(/Invalid allowlist reviewBy/)

        const [entry] = normalizeAllowlistDefinition({
            entries: [{
                advisoryId: 'GHSA-review-optional',
                packageName: 'vite',
                approvedPaths: ['node_modules/vite'],
                severity: 'high',
                reason: 'test',
                source: 'https://github.com/advisories/GHSA-review-optional',
                temporaryException: 'temporary',
            }],
        })

        expect(entry?.reviewBy).toBeNull()
    })

    it('buckets allowlist review dates into expired / due soon / scheduled / missing', () => {
        const review = evaluateAllowlistReviewDates({
            allowlistEntries: [
                { advisoryId: 'GHSA-expired', packageName: 'alpha', reviewBy: '2026-11-01', severity: 'high' },
                { advisoryId: 'GHSA-due-soon', packageName: 'beta', reviewBy: '2026-12-01', severity: 'high' },
                { advisoryId: 'GHSA-scheduled', packageName: 'gamma', reviewBy: '2027-05-14', severity: 'low' },
                { advisoryId: 'GHSA-missing', packageName: 'delta', reviewBy: null, severity: 'high' },
            ],
            now: new Date('2026-11-17T08:00:00.000Z'),
        })

        expect(review.today).toBe('2026-11-17')
        expect(review.expired).toHaveLength(1)
        expect(review.expired[0]).toMatchObject({ daysUntil: -16, entry: { packageName: 'alpha' } })
        expect(review.dueSoon).toHaveLength(1)
        expect(review.dueSoon[0]).toMatchObject({ daysUntil: 14, entry: { packageName: 'beta' } })
        expect(review.scheduled).toHaveLength(1)
        expect(review.scheduled[0]).toMatchObject({ daysUntil: 178, entry: { packageName: 'gamma' } })
        expect(review.missing).toHaveLength(1)
        expect(review.missing[0]).toMatchObject({ packageName: 'delta' })
    })

    it('marks an expired reviewBy as a failure while a future reviewBy stays green', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-review-date-'))
        const inputPath = resolve(directory, 'audit.json')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        // 复核日期按当前时钟推导，避免用例随年份推移失效
        const dayMs = 24 * 60 * 60 * 1000
        const toDateKey = (offsetDays) => new Date(Date.now() + offsetDays * dayMs).toISOString().slice(0, 10)

        await writeFile(inputPath, JSON.stringify({ vulnerabilities: {} }), 'utf8')

        const writeAllowlist = async (reviewBy) => {
            const allowlistPath = resolve(directory, `allowlist-${reviewBy ?? 'missing'}.json`)
            const entry: Record<string, unknown> = {
                advisoryId: 'GHSA-review-window',
                approvedPaths: ['node_modules/vite'],
                packageName: 'vite',
                reason: 'temporary upstream exception',
                severity: 'high',
                source: 'https://github.com/advisories/GHSA-review-window',
                temporaryException: 'recheck next vite release',
            }

            if (reviewBy) {
                entry.reviewBy = reviewBy
            }

            await writeFile(allowlistPath, JSON.stringify({ entries: [entry] }), 'utf8')

            return allowlistPath
        }

        const runMain = async (allowlistPath, mode) => {
            process.argv = [
                process.argv[0] || 'node',
                'check-dependency-risk.mjs',
                `--input=${inputPath}`,
                `--allowlist=${allowlistPath}`,
                '--min-severity=high',
                `--mode=${mode}`,
            ]
            process.exitCode = undefined

            await dependencyRiskMain()
        }

        try {
            await runMain(await writeAllowlist(toDateKey(365)), 'error')
            expect(process.exitCode).toBeUndefined()

            await runMain(await writeAllowlist(toDateKey(-30)), 'error')
            expect(process.exitCode).toBe(1)
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('passed their reviewBy date'))

            // 缺登记与过期同样判红（新增条目必须登记复核日期）
            await runMain(await writeAllowlist(null), 'error')
            expect(process.exitCode).toBe(1)
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('have no reviewBy date'))

            // warn 模式只打印不判红：daily 巡检不得因台账到期而整体变红
            await runMain(await writeAllowlist(toDateKey(-30)), 'warn')
            expect(process.exitCode).toBeUndefined()

            // 缺登记在 warn 下同样不判红（与过期分支同构，防止只改一处）
            await runMain(await writeAllowlist(null), 'warn')
            expect(process.exitCode).toBeUndefined()
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(directory, { force: true, recursive: true })
        }
    })

    it('keeps every tracked allowlist entry carrying a reviewBy date', async () => {
        const allowlist = JSON.parse(await readFile(resolve(process.cwd(), '.github/security/dependency-risk-allowlist.json'), 'utf8'))
        const entries = normalizeAllowlistDefinition(allowlist)

        expect(entries.length).toBeGreaterThan(0)
        expect(entries.filter((entry) => !entry.reviewBy)).toEqual([])
    })

    it('records bounded domutils high exceptions with upstream tracking and review dates', async () => {
        const allowlist = JSON.parse(await readFile(resolve(process.cwd(), '.github/security/dependency-risk-allowlist.json'), 'utf8'))
        const entries = normalizeAllowlistDefinition(allowlist)
        const domutilsEntries = entries.filter((entry) => entry.packageName === 'domutils')

        expect(domutilsEntries.map((entry) => entry.advisoryId).sort()).toEqual([
            'GHSA-42h4-gpjh-8xhf',
            'GHSA-67qx-9g9r-35qr',
        ])

        expect(domutilsEntries.find((entry) => entry.advisoryId === 'GHSA-42h4-gpjh-8xhf')?.reason).toContain('CVE-2026-145165')
        expect(domutilsEntries.find((entry) => entry.advisoryId === 'GHSA-67qx-9g9r-35qr')?.reason).toContain('CVE-2026-145164')

        for (const entry of domutilsEntries) {
            expect(entry.severity).toBe('high')
            expect(entry.reviewBy).toBe('2027-03-31')
            expect(entry.approvedPaths).toContain('.>html-to-text>htmlparser2>domutils')
            expect(entry.approvedPaths).toContain('.>mjml>mjml-cli>mjml-core>cheerio>domutils')
            expect(entry.approvedPaths.length).toBeGreaterThan(100)
            expect(entry.reason).toContain('domutils 4.1.0+')
            expect(entry.reason).toContain('项目所有者')
            expect(entry.reason).toContain('复审计划')
            expect(entry.temporaryException).toContain('domutils 4.1.0+')
            expect(entry.temporaryException).toContain('2027-03-31')
        }
    })

    it('runs main with an input snapshot and exits cleanly when all high risks are allowlisted', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-main-pass-'))
        const inputPath = resolve(directory, 'audit.json')
        const allowlistPath = resolve(directory, 'allowlist.json')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        await writeFile(inputPath, JSON.stringify({
            vulnerabilities: {
                vite: {
                    name: 'vite',
                    severity: 'high',
                    via: [{
                        source: 'GHSA-vite-risk',
                        name: 'vite',
                        severity: 'high',
                        title: 'vite vulnerability',
                        url: 'https://github.com/advisories/GHSA-vite-risk',
                    }],
                    nodes: ['node_modules/vite'],
                    fixAvailable: false,
                },
            },
        }), 'utf8')
        await writeFile(allowlistPath, JSON.stringify({
            entries: [{
                advisoryId: 'https://github.com/advisories/GHSA-vite-risk',
                approvedPaths: ['node_modules/vite'],
                packageName: 'vite',
                reason: 'temporary upstream exception',
                reviewBy: '2027-05-14',
                severity: 'high',
                source: 'https://github.com/advisories/GHSA-vite-risk',
                temporaryException: 'recheck next vite release',
            }],
        }), 'utf8')

        process.argv = [
            process.argv[0] || 'node',
            'check-dependency-risk.mjs',
            `--input=${inputPath}`,
            `--allowlist=${allowlistPath}`,
            '--min-severity=high',
            '--mode=error',
        ]
        process.exitCode = undefined

        try {
            await dependencyRiskMain()

            expect(process.exitCode).toBeUndefined()
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('Dependency Risk Gate'))
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('No blocking dependency risks found.'))
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(directory, { force: true, recursive: true })
        }
    })

    it('runs main in error mode and marks blocking dependency risks as failures', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-main-fail-'))
        const inputPath = resolve(directory, 'audit.json')
        const allowlistPath = resolve(directory, 'allowlist.json')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        await writeFile(inputPath, JSON.stringify({
            vulnerabilities: {
                serializeJavascript: {
                    name: 'serialize-javascript',
                    severity: 'critical',
                    via: [{
                        source: 'GHSA-serialize-critical',
                        name: 'serialize-javascript',
                        severity: 'critical',
                        title: 'serialize critical risk',
                        url: 'https://github.com/advisories/GHSA-serialize-critical',
                    }],
                    nodes: ['node_modules/serialize-javascript'],
                    fixAvailable: {
                        name: 'serialize-javascript',
                        version: '7.0.3',
                    },
                },
            },
        }), 'utf8')
        await writeFile(allowlistPath, JSON.stringify({ entries: [] }), 'utf8')

        process.argv = [
            process.argv[0] || 'node',
            'check-dependency-risk.mjs',
            `--input=${inputPath}`,
            `--allowlist=${allowlistPath}`,
            '--min-severity=high',
            '--mode=error',
        ]
        process.exitCode = undefined

        try {
            await dependencyRiskMain()

            expect(process.exitCode).toBe(1)
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('Blocking risks:'))
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(directory, { force: true, recursive: true })
        }
    })
})

describe('check-dependency-risk 额外分支', () => {
    it('非法 mode / policy 抛错并带提示', () => {
        expect(() => parseArgs(['node', 'x.mjs', '--mode=panic'])).toThrow(/Unsupported mode/)
        expect(() => parseArgs(['node', 'x.mjs', '--policy=unknown'])).toThrow(/Unsupported dependency risk policy/)
    })

    it('legacy 报告的 advisory 标识与修复建议按回退链解析', () => {
        const risks = parseAuditReport({
            advisories: {
                '1': {
                    id: 1,
                    cves: ['CVE-2026-0001'],
                    module_name: 'alpha',
                    severity: 'high',
                    findings: [{ paths: ['.>alpha'] }],
                    fixAvailable: { name: 'alpha', version: '2.0.0' },
                },
                '2': {
                    id: 2,
                    source: 99,
                    module_name: 'beta',
                    severity: 'moderate',
                    findings: [{ paths: ['.>beta'] }],
                    recommendation: 'Upgrade beta to 3.x',
                },
                '3': {
                    id: 3,
                    module_name: 'gamma',
                    severity: 'low',
                    findings: [{ paths: [] }],
                },
            },
            actions: [
                {
                    module: 'alpha',
                    action: 'update',
                    target: '2.0.0',
                    resolves: [{ id: 1 }, { id: null }],
                },
                { module: 'beta', action: 'review', resolves: [] },
            ],
        })

        const byName = new Map(risks.map((risk) => [risk.packageName, risk]))
        expect(byName.get('alpha')?.advisoryId).toBe('CVE-2026-0001')
        expect(byName.get('alpha')?.patchedVersions).toBe('2.0.0')
        expect(byName.get('beta')?.advisoryId).toBe('99')
        expect(byName.get('beta')?.recommendation).toContain('Upgrade beta to 3.x')
        expect(byName.get('gamma')?.advisoryId).toBe('3')
        expect(byName.get('gamma')?.recommendation).toContain('No direct upgrade recommendation')
    })

    it('现代报告的 via 数组与直接漏洞都会被归一并去重排序', () => {
        const risks = parseAuditReport({
            vulnerabilities: {
                alpha: {
                    name: 'alpha',
                    severity: 'high',
                    nodes: ['node_modules/alpha', 'node_modules/x/node_modules/alpha'],
                    via: [
                        {
                            name: 'alpha',
                            severity: 'high',
                            title: 'alpha issue',
                            url: 'https://github.com/advisories/GHSA-alpha',
                        },
                    ],
                    fixAvailable: '1.2.3',
                },
                beta: {
                    name: 'beta',
                    severity: 'moderate',
                    nodes: ['node_modules/beta'],
                    via: [],
                    title: 'beta issue',
                    url: 'https://github.com/advisories/GHSA-beta',
                },
            },
        })

        const alpha = risks.filter((risk) => risk.packageName === 'alpha')
        expect(alpha).toHaveLength(1)
        expect(alpha[0].paths).toEqual(['node_modules/alpha', 'node_modules/x/node_modules/alpha'])
        expect(alpha[0].patchedVersions).toBe('1.2.3')

        const beta = risks.find((risk) => risk.packageName === 'beta')
        expect(beta?.title).toBe('beta issue')
        const sortedBySeverity = [...risks].map((risk) => risk.severity)
        expect(sortedBySeverity[0]).toBe('high')
    })

    it('allowlist 复核为空时不打印任何内容', () => {
        const logSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)
        const review = evaluateAllowlistReviewDates({ allowlistEntries: [], now: new Date('2026-11-28T00:00:00Z') })

        printAllowlistReviewDates(review)

        expect(logSpy).not.toHaveBeenCalled()
        logSpy.mockRestore()
    })

    it('assertSupportedAuditReport 拒绝错误载荷并给出原因', () => {
        expect(() => assertSupportedAuditReport(null)).toThrow(/expected a JSON object/)
        expect(() => assertSupportedAuditReport({ error: 'boom' })).toThrow(/pnpm audit reported an error: boom/)
        expect(() => assertSupportedAuditReport({ error: { summary: 'network down' } })).toThrow(/network down/)
    })

    it('readAllowlist 读取并归一化，文件缺失时抛错', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-allowlist-'))
        const allowlistPath = join(directory, 'allowlist.json')

        await writeFile(allowlistPath, JSON.stringify({
            entries: [{
                advisoryId: 'GHSA-demo',
                packageName: 'demo',
                approvedPaths: ['.>demo'],
                severity: 'high',
                reason: 'demo reason',
                source: 'https://example.com',
                temporaryException: 'temp',
            }],
        }), 'utf8')

        const entries = await readAllowlist(allowlistPath)
        expect(entries).toHaveLength(1)
        expect(entries[0]).toMatchObject({ advisoryId: 'GHSA-demo', packageName: 'demo' })

        await expect(readAllowlist(join(directory, 'missing.json'))).rejects.toThrow()
        await rm(directory, { force: true, recursive: true })
    })

    it('loadAuditReport 从 --input 读取报告，非法 JSON 抛错', async () => {
        const directory = await mkdtemp(join(tmpdir(), 'dependency-risk-input-'))
        const validPath = join(directory, 'audit.json')
        const brokenPath = join(directory, 'broken.json')

        await writeFile(validPath, JSON.stringify({ advisories: {} }), 'utf8')
        await writeFile(brokenPath, '{oops', 'utf8')

        await expect(loadAuditReport({ input: validPath })).resolves.toEqual({ advisories: {} })
        await expect(loadAuditReport({ input: brokenPath })).rejects.toThrow()
        await rm(directory, { force: true, recursive: true })
    })
})
