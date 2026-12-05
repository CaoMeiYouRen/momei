import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
    evaluateAuditPolicyDeclaration,
    evaluateAuditStatus,
    REQUIRED_POLICY_KEYS,
} from '@/scripts/audit/check-audit-cadence.mjs'

const projectRoot = process.cwd()
const validStatus = {
    version: 1,
    tier: 'important',
    externalExposure: 'public-web',
    securityCadenceDays: 7,
    uiCadenceDays: 7,
    lastSecurityAudit: '2026-12-05',
    lastUiAudit: '2026-12-04',
    lastUiAuditSummary: 'docs/reports/audit/2026-12-04-ui-baseline.md',
    uiOpenBlockers: 0,
    uiFindingsPendingReverify: 2,
    updatedAt: '2026-12-05',
}

describe('check-audit-cadence', () => {
    it('接受字段完整的审计策略声明', () => {
        const content = [
            '### 7.7 审计策略',
            '',
            '| 项 | 值 |',
            '| :--- | :--- |',
            ...REQUIRED_POLICY_KEYS.map((key) => `| ${key} | x |`),
        ].join('\n')

        expect(evaluateAuditPolicyDeclaration(content)).toEqual([])
    })

    it('报告缺失的审计策略字段', () => {
        const issues = evaluateAuditPolicyDeclaration('### 7.7 审计策略\n\n| tier | x |')

        expect(issues.some((issue: { code: string }) => issue.code === 'missing-audit-policy-field')).toBe(true)
    })

    it('在当前周期内通过', async () => {
        const issues = await evaluateAuditStatus(validStatus, {
            today: '2026-12-05',
            projectRoot,
        })

        expect(issues).toEqual([])
    })

    it('审计逾期时失败', async () => {
        const issues = await evaluateAuditStatus(validStatus, {
            today: '2026-12-20',
            projectRoot,
        })

        expect(issues.some((issue: { code: string }) => issue.code === 'ui-audit-overdue')).toBe(true)
        expect(issues.some((issue: { code: string }) => issue.code === 'security-audit-overdue')).toBe(true)
    })

    it('外部暴露项目降为 normal 时要求降级记录', async () => {
        const issues = await evaluateAuditStatus({
            ...validStatus,
            tier: 'normal',
        }, {
            today: '2026-12-05',
            projectRoot,
        })

        expect(issues.some((issue: { code: string }) => issue.code === 'missing-downgrade-record')).toBe(true)
    })

    it('登记降级记录后允许 normal + public-web', async () => {
        const issues = await evaluateAuditStatus({
            ...validStatus,
            tier: 'normal',
            downgradeApprovedBy: 'owner',
            downgradeReason: 'temporary internal preview',
            downgradeExpiresAt: '2027-01-01',
        }, {
            today: '2026-12-05',
            projectRoot,
        })

        expect(issues).toEqual([])
    })

    it('release 模式下 open blocker 阻断、待复验只告警', async () => {
        const blocked = await evaluateAuditStatus({
            ...validStatus,
            uiOpenBlockers: 1,
        }, {
            today: '2026-12-05',
            release: true,
            projectRoot,
        })

        expect(blocked.some((issue: { code: string, level?: string }) => issue.code === 'open-ui-blockers' && issue.level === 'error')).toBe(true)

        const warning = await evaluateAuditStatus(validStatus, {
            today: '2026-12-05',
            release: true,
            projectRoot,
        })

        expect(warning.some((issue: { code: string, level?: string }) => issue.code === 'pending-ui-reverify' && issue.level === 'warning')).toBe(true)
        expect(warning.some((issue: { level: string }) => issue.level === 'error')).toBe(false)
    })

    it('缺少 UI 审计摘要文件时失败', async () => {
        const issues = await evaluateAuditStatus({
            ...validStatus,
            lastUiAuditSummary: resolve(projectRoot, 'docs/reports/audit/missing.md'),
        }, {
            today: '2026-12-05',
            projectRoot,
        })

        expect(issues.some((issue: { code: string }) => issue.code === 'missing-ui-audit-summary-file')).toBe(true)
    })
})
