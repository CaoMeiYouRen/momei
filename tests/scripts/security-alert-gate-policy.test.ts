import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
    annotateAlerts,
    fetchRepositoryAlerts,
    normalizeCodeScanningAlert,
} from '@/scripts/security/security-alert-gate-shared.mjs'
import {
    classifyAlert,
    evaluateSecurityAlertGate,
    main as securityAlertMain,
    normalizeExceptionEntries,
} from '@/scripts/security/check-github-security-alerts.mjs'
import {
    mapAuditRiskToDependabotAlert,
    normalizeCodeScanningAlert as normalizeCodeScanningPolicyAlert,
    normalizeDependabotAlert,
    normalizeSeverity,
    severityAtLeast,
    toArray,
} from '@/scripts/security/security-alert-gate-policy.mjs'

beforeEach(() => {
    vi.restoreAllMocks()
    delete process.env.SECURITY_ALERTS_TOKEN
    delete process.env.GH_TOKEN
    delete process.env.GITHUB_TOKEN
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

describe('security alert dismissed / fail-closed policy', () => {
    function buildDismissedAlert(overrides = {}) {
        const alert = {
            alertNumber: '77',
            classification: null,
            dismissedReason: 'used in tests',
            htmlUrl: 'https://example.com/alert/77',
            locationPath: 'scripts/governance/example.mjs',
            packageName: null,
            paths: [],
            ruleId: 'js/example',
            severity: 'high',
            source: 'code-scanning',
            state: 'dismissed',
            ...overrides,
        }

        return {
            ...alert,
            classification: classifyAlert(alert),
        }
    }

    function buildExceptionEntry(overrides = {}) {
        return normalizeExceptionEntries({
            entries: [{
                category: 'false-positive',
                expiresAt: '2099-01-01',
                id: '77',
                location: 'scripts/governance/example.mjs',
                reason: '原 dismiss 原因：used in tests；已确认测试辅助代码不进入生产路径',
                review: '上游复扫关闭后移除',
                severity: 'high',
                source: 'code-scanning',
                target: 'js/example',
                tracking: 'docs/plan/backlog.md',
                ...overrides,
            }],
        })
    }

    it('classifies dismissed high+ and critical alerts as blocking buckets', () => {
        expect(buildDismissedAlert().classification.bucket).toBe('dismissed-high')
        expect(buildDismissedAlert({ severity: 'critical' }).classification.bucket).toBe('dismissed-critical')
        expect(buildDismissedAlert({ locationPath: 'tests/modules/example.ts' }).classification.bucket).toBe('observe')
    })

    it('allows dismissed high alerts only with a false-positive baseline', () => {
        const alert = buildDismissedAlert()
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries: buildExceptionEntry(),
            minSeverity: 'high',
        })

        expect(result.excepted).toHaveLength(1)
        expect(result.dismissedBlocking).toHaveLength(0)
        expect(result.blocking).toHaveLength(0)
    })

    it('keeps dismissed high alerts blocking when the baseline is not false-positive', () => {
        const alert = buildDismissedAlert()
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries: buildExceptionEntry({ category: 'no-fix' }),
            minSeverity: 'high',
        })

        expect(result.excepted).toHaveLength(0)
        expect(result.dismissedBlocking).toEqual([alert])
    })

    it('keeps dismissed critical alerts blocking even with an exception', () => {
        const alert = buildDismissedAlert({ severity: 'critical' })
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries: buildExceptionEntry({ severity: 'high' }),
            minSeverity: 'high',
        })

        expect(result.blocking).toEqual([alert])
    })

    it('treats expired exceptions as inactive and reports them', () => {
        const alert = buildDismissedAlert()
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries: buildExceptionEntry({ expiresAt: '2020-01-01' }),
            minSeverity: 'high',
        })

        expect(result.excepted).toHaveLength(0)
        expect(result.dismissedBlocking).toEqual([alert])
        expect(result.expiredExceptions).toHaveLength(1)
    })

    it('fails closed when an official source cannot be read', () => {
        const result = evaluateSecurityAlertGate({
            alerts: [],
            exceptionEntries: [],
            minSeverity: 'high',
            sourceStatuses: {
                codeScanning: { detail: 'No GitHub token available', kind: 'missing-token', sourceName: 'github-api' },
                dependabot: { detail: 'ok', kind: 'ok', sourceName: 'github-api' },
            },
        })

        expect(result.blocking).toHaveLength(0)
        expect(result.sourceFailures).toHaveLength(1)
        expect(result.transitionBlocking).toHaveLength(1)
    })

    it('requires location for code-scanning exception entries', () => {
        expect(() => buildExceptionEntry({ location: '' })).toThrow(/missing location/)
    })

    it('keeps transition-only findings report-only in main flow', async () => {
        const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'momei-security-transition-'))
        const inputPath = path.join(tempRoot, 'snapshot.json')
        const exceptionsPath = path.join(tempRoot, 'exceptions.json')
        const outputJsonPath = path.join(tempRoot, 'artifacts', 'alerts.json')
        const outputMdPath = path.join(tempRoot, 'artifacts', 'alerts.md')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        try {
            await writeFile(inputPath, JSON.stringify({
                codeScanningAlerts: [{
                    dismissed_reason: `won't fix`,
                    most_recent_instance: {
                        classifications: [],
                        location: { path: 'scripts/docs/check-doc-markers.mjs' },
                    },
                    number: 43,
                    rule: { id: 'js/bad-tag-filter', security_severity_level: 'high', severity: 'error' },
                    state: 'dismissed',
                }],
                dependabotAlerts: [],
                repository: { owner: 'CaoMeiYouRen', repo: 'momei' },
                sourceStatuses: {
                    codeScanning: { detail: 'snapshot', kind: 'ok', sourceName: 'input' },
                    dependabot: { detail: 'snapshot', kind: 'ok', sourceName: 'input' },
                },
            }), 'utf8')
            await writeFile(exceptionsPath, JSON.stringify({ entries: [] }), 'utf8')

            process.argv = [
                process.argv[0] || 'node',
                'check-github-security-alerts.mjs',
                `--input=${inputPath}`,
                `--exceptions=${exceptionsPath}`,
                `--output-json=${outputJsonPath}`,
                `--output-md=${outputMdPath}`,
                '--min-severity=high',
                '--mode=error',
                '--transition-mode',
            ]
            process.exitCode = undefined

            await securityAlertMain()

            const jsonArtifact = JSON.parse(readFileSync(outputJsonPath, 'utf8'))

            expect(process.exitCode ?? 0).toBe(0)
            expect(jsonArtifact.gateConclusion).toBe('Pass')
            expect(jsonArtifact.results.transitionBlocking).toHaveLength(1)
            expect(jsonArtifact.results.effectiveBlocking).toHaveLength(0)
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(tempRoot, { force: true, recursive: true })
        }
    })

    it('keeps open blockers when a source is partially unavailable in transition mode', async () => {
        const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'momei-security-partial-transition-'))
        const inputPath = path.join(tempRoot, 'snapshot.json')
        const exceptionsPath = path.join(tempRoot, 'exceptions.json')
        const outputJsonPath = path.join(tempRoot, 'artifacts', 'alerts.json')
        const outputMdPath = path.join(tempRoot, 'artifacts', 'alerts.md')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        try {
            await writeFile(inputPath, JSON.stringify({
                codeScanningAlerts: [{
                    most_recent_instance: {
                        classifications: [],
                        location: { path: 'server/api/example.ts' },
                    },
                    number: 91,
                    rule: { id: 'js/example', security_severity_level: 'high', severity: 'error' },
                    state: 'open',
                }],
                dependabotAlerts: [],
                repository: { owner: 'CaoMeiYouRen', repo: 'momei' },
                sourceStatuses: {
                    codeScanning: { detail: 'dismissed state failed', kind: 'unavailable', sourceName: 'github-api' },
                    dependabot: { detail: 'snapshot', kind: 'ok', sourceName: 'input' },
                },
            }), 'utf8')
            await writeFile(exceptionsPath, JSON.stringify({ entries: [] }), 'utf8')

            process.argv = [
                process.argv[0] || 'node',
                'check-github-security-alerts.mjs',
                `--input=${inputPath}`,
                `--exceptions=${exceptionsPath}`,
                `--output-json=${outputJsonPath}`,
                `--output-md=${outputMdPath}`,
                '--min-severity=high',
                '--mode=error',
                '--transition-mode',
            ]
            process.exitCode = undefined

            await securityAlertMain()

            const jsonArtifact = JSON.parse(readFileSync(outputJsonPath, 'utf8'))

            expect(process.exitCode).toBe(1)
            expect(jsonArtifact.gateConclusion).toBe('Reject')
            expect(jsonArtifact.results.blocking).toHaveLength(1)
            expect(jsonArtifact.results.effectiveBlocking).toHaveLength(1)
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(tempRoot, { force: true, recursive: true })
        }
    })

    it('fails closed on source gaps outside transition mode', async () => {
        const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'momei-security-source-gap-'))
        const inputPath = path.join(tempRoot, 'snapshot.json')
        const exceptionsPath = path.join(tempRoot, 'exceptions.json')
        const outputJsonPath = path.join(tempRoot, 'artifacts', 'alerts.json')
        const outputMdPath = path.join(tempRoot, 'artifacts', 'alerts.md')
        const originalArgv = process.argv
        const originalExitCode = process.exitCode
        const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)

        try {
            await writeFile(inputPath, JSON.stringify({
                codeScanningAlerts: [],
                dependabotAlerts: [],
                repository: { owner: 'CaoMeiYouRen', repo: 'momei' },
                sourceStatuses: {
                    codeScanning: { detail: 'No GitHub token available', kind: 'missing-token', sourceName: 'github-api' },
                    dependabot: { detail: 'snapshot', kind: 'ok', sourceName: 'input' },
                },
            }), 'utf8')
            await writeFile(exceptionsPath, JSON.stringify({ entries: [] }), 'utf8')

            process.argv = [
                process.argv[0] || 'node',
                'check-github-security-alerts.mjs',
                `--input=${inputPath}`,
                `--exceptions=${exceptionsPath}`,
                `--output-json=${outputJsonPath}`,
                `--output-md=${outputMdPath}`,
                '--min-severity=high',
                '--mode=error',
            ]
            process.exitCode = undefined

            await securityAlertMain()

            const jsonArtifact = JSON.parse(readFileSync(outputJsonPath, 'utf8'))

            expect(process.exitCode).toBe(1)
            expect(jsonArtifact.gateConclusion).toBe('Reject')
            expect(jsonArtifact.results.effectiveBlocking).toHaveLength(1)
            expect(infoSpy).toHaveBeenCalledWith(expect.stringContaining('Blocking source failures'))
        } finally {
            process.argv = originalArgv
            process.exitCode = originalExitCode
            infoSpy.mockRestore()
            await rm(tempRoot, { force: true, recursive: true })
        }
    })

    it('fetches open and dismissed states in one source read', async () => {
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                text: () => Promise.resolve(JSON.stringify([{ number: 1 }])),
            })
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                text: () => Promise.resolve(JSON.stringify([{ number: 2 }])),
            }))

        const result = await fetchRepositoryAlerts({
            endpoint: 'code-scanning/alerts',
            failureResolver: vi.fn(),
            normalizer: (alert: { number: number }) => ({
                alertNumber: String(alert.number),
                source: 'code-scanning',
                state: 'open',
            }),
            owner: 'CaoMeiYouRen',
            perPage: 100,
            repo: 'momei',
            states: ['open', 'dismissed'],
            token: 'token-123',
        })

        expect(result.alerts).toHaveLength(2)
        expect(result.sourceStatus.detail).toBe('Fetched 2 alerts (open=1, dismissed=1).')
    })

    it('keeps partial open alerts when a later state fails', async () => {
        vi.stubGlobal('fetch', vi.fn()
            .mockResolvedValueOnce({
                ok: true,
                status: 200,
                text: () => Promise.resolve(JSON.stringify([{
                    most_recent_instance: {
                        classifications: [],
                        location: { path: 'server/api/example.ts' },
                    },
                    number: 91,
                    rule: { id: 'js/example', security_severity_level: 'high' },
                    state: 'open',
                }])),
            })
            .mockResolvedValueOnce({
                ok: false,
                status: 500,
                text: () => Promise.resolve(JSON.stringify({ message: 'boom' })),
            }))

        const result = await fetchRepositoryAlerts({
            endpoint: 'code-scanning/alerts',
            failureResolver: () => ({ detail: 'HTTP 500', kind: 'unavailable', sourceName: 'github-api' }),
            normalizer: normalizeCodeScanningAlert,
            owner: 'CaoMeiYouRen',
            perPage: 100,
            repo: 'momei',
            states: ['open', 'dismissed'],
            token: 'token-123',
        })

        expect(result.alerts).toHaveLength(1)
        expect(result.sourceStatus.kind).toBe('unavailable')

        const evaluated = evaluateSecurityAlertGate({
            alerts: annotateAlerts(result.alerts),
            exceptionEntries: [],
            minSeverity: 'high',
            sourceStatuses: {
                codeScanning: result.sourceStatus,
                dependabot: { detail: 'ok', kind: 'ok', sourceName: 'github-api' },
            },
        })

        expect(evaluated.blocking).toHaveLength(1)
        expect(evaluated.sourceFailures).toHaveLength(1)
    })

    it('requires expiresAt and tracking for new ledger entries', () => {
        expect(() => buildExceptionEntry({ expiresAt: '' })).toThrow(/missing expiresAt/)
        expect(() => buildExceptionEntry({ tracking: '' })).toThrow(/missing tracking/)
    })

    it('rejects entries whose target or location does not match the alert', () => {
        const alert = buildDismissedAlert()

        for (const overrides of [
            { location: 'scripts/other.mjs' },
            { target: 'js/other-rule' },
        ]) {
            const result = evaluateSecurityAlertGate({
                alerts: [alert],
                exceptionEntries: buildExceptionEntry(overrides),
                minSeverity: 'high',
            })

            expect(result.excepted).toHaveLength(0)
            expect(result.dismissedBlocking).toEqual([alert])
        }
    })

    it('rejects dependabot entries whose path does not cover the alert path', () => {
        const alert = {
            alertNumber: '88',
            classification: classifyAlert({
                alertNumber: '88',
                dismissedReason: 'tolerable_risk',
                packageName: 'demo-package',
                paths: ['.>a>demo-package'],
                severity: 'high',
                source: 'dependabot',
                state: 'dismissed',
            }),
            dismissedReason: 'tolerable_risk',
            packageName: 'demo-package',
            paths: ['.>a>demo-package'],
            severity: 'high',
            source: 'dependabot',
            state: 'dismissed',
        }
        const exceptionEntries = normalizeExceptionEntries({
            entries: [{
                category: 'false-positive',
                expiresAt: '2099-01-01',
                id: '88',
                path: '.>other>demo-package',
                reason: '原 dismiss 原因：tolerable_risk',
                review: '复核后移除',
                severity: 'high',
                source: 'dependabot',
                target: 'demo-package',
                tracking: 'docs/plan/backlog.md',
            }],
        })
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries,
            minSeverity: 'high',
        })

        expect(result.excepted).toHaveLength(0)
        expect(result.dismissedBlocking).toEqual([alert])
    })

    it('requires the original dismiss reason in a dismissed exception', () => {
        const alert = buildDismissedAlert()
        const result = evaluateSecurityAlertGate({
            alerts: [alert],
            exceptionEntries: buildExceptionEntry({ reason: '已确认误报' }),
            minSeverity: 'high',
        })

        expect(result.excepted).toHaveLength(0)
        expect(result.dismissedBlocking).toEqual([alert])
    })
})

describe('security alert normalization edge cases', () => {
    it('normalizes severities and rejects unsupported values', () => {
        expect(normalizeSeverity(' HIGH ')).toBe('high')
        expect(() => normalizeSeverity('unknown')).toThrow(/Unsupported severity/)
        expect(severityAtLeast('critical', 'high')).toBe(true)
        expect(severityAtLeast('moderate', 'high')).toBe(false)
        expect(toArray('not-array')).toEqual([])
        expect(toArray([1, 2])).toEqual([1, 2])
    })

    it('normalizes dependabot alerts with patched versions and fallback summaries', () => {
        const alert = normalizeDependabotAlert({
            number: 7,
            dependency: { package: { ecosystem: 'pip', name: 'requests' }, manifest_path: 'requirements.txt' },
            security_advisory: {
                ghsa_id: 'GHSA-test',
                severity: 'critical',
                description: 'fallback description',
                vulnerabilities: [{ first_patched_version: { identifier: '2.32.0' } }],
            },
            security_vulnerability: { package: { ecosystem: 'pip', name: 'requests' } },
            state: 'OPEN',
            html_url: 'https://example.com/7',
        })

        expect(alert).toMatchObject({
            advisoryId: 'GHSA-test',
            alertNumber: '7',
            ecosystem: 'pip',
            packageName: 'requests',
            patchedVersion: '2.32.0',
            severity: 'critical',
            state: 'open',
            summary: 'fallback description',
        })

        const minimal = normalizeDependabotAlert({})
        expect(minimal).toMatchObject({
            alertNumber: 'unknown',
            ecosystem: 'npm',
            packageName: 'unknown-package',
            severity: 'medium',
            state: 'open',
        })
        expect(minimal.summary).toContain('security alert')
    })

    it('normalizes code scanning alerts with severity mapping and defaults', () => {
        const mapped = normalizeCodeScanningPolicyAlert({
            number: 3,
            rule: { id: 'rule-1', severity: 'error', description: 'rule description' },
            tool: { name: 'CodeQL' },
            most_recent_instance: { location: { path: 'src/a.ts' }, classifications: ['test'] },
        })
        expect(mapped).toMatchObject({
            alertNumber: '3',
            locationPath: 'src/a.ts',
            ruleId: 'rule-1',
            ruleSeverity: 'error',
            severity: 'high',
            toolName: 'CodeQL',
            summary: 'rule description',
            classifications: ['test'],
        })

        const fallback = normalizeCodeScanningPolicyAlert({})
        expect(fallback).toMatchObject({
            alertNumber: 'unknown',
            ruleId: 'unknown-rule',
            severity: 'medium',
            toolName: 'unknown-tool',
            summary: 'Code scanning alert',
        })
    })

    it('maps audit risks and treats unpatched sentinels as no patch', () => {
        const mapped = mapAuditRiskToDependabotAlert({
            advisoryId: 'GHSA-audit',
            packageName: 'lodash',
            patchedVersions: '>=4.17.21',
            source: 'pnpm audit',
            severity: 'high',
            title: 'audit title',
        })
        expect(mapped).toMatchObject({
            advisoryId: 'GHSA-audit',
            alertNumber: 'audit:lodash:GHSA-audit',
            packageName: 'lodash',
            patchedVersion: '>=4.17.21',
            patchAvailable: true,
            severity: 'high',
            summary: 'audit title',
        })

        const unpatched = mapAuditRiskToDependabotAlert({
            packageName: 'left-pad',
            patchedVersions: '<0.0.0',
            severity: 'moderate',
        })
        expect(unpatched.patchedVersion).toBeNull()
        expect(unpatched.patchAvailable).toBe(false)
    })

    it('rejects malformed exception ledgers and entries', () => {
        expect(() => normalizeExceptionEntries({ version: 3 })).toThrow(/Unsupported security alert exception ledger version/)
        expect(() => normalizeExceptionEntries({
            entries: [{ source: 'dependabot', id: '1', reason: 'r', review: 'yes' }],
        })).toThrow(/severity must be high/)
        expect(() => normalizeExceptionEntries({
            entries: [{ source: 'dependabot', id: '1', reason: 'r', review: 'yes', severity: 'high' }],
        })).toThrow(/unsupported category/)
        expect(() => normalizeExceptionEntries({
            entries: [{ source: 'dependabot', id: '1', reason: 'r', review: 'yes', severity: 'high', category: 'no-fix' }],
        })).toThrow(/missing target/)
        expect(() => normalizeExceptionEntries({
            entries: [{ source: 'dependabot', id: '1', reason: 'r', review: 'yes', severity: 'high', category: 'no-fix', target: 'lodash' }],
        })).toThrow(/missing tracking/)
        expect(() => normalizeExceptionEntries({
            entries: [{ source: 'dependabot', id: '1', reason: 'r', review: 'yes', severity: 'high', category: 'no-fix', target: 'lodash', tracking: 'issue' }],
        })).toThrow(/missing expiresAt/)
    })
})
