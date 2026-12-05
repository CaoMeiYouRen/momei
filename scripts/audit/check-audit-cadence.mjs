#!/usr/bin/env node
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { isDirectExecution } from '../shared/cli.mjs'

export const DEFAULT_STATUS_PATH = 'docs/reports/audit/audit-status.json'
export const DEFAULT_AGENTS_PATH = 'AGENTS.md'
export const REQUIRED_POLICY_KEYS = [
    'tier',
    'externalExposure',
    'securityCadence',
    'uiCadence',
    'lastAudit',
    'nextAudit',
    'confirmedBy',
    'confirmedAt',
    'evidencePath',
]
export const VALID_TIERS = ['important', 'normal']
export const VALID_EXPOSURES = ['none', 'internal', 'public-web', 'public-api', 'other']

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/u
const DAY_MS = 24 * 60 * 60 * 1000

function buildIssue(level, code, message) {
    return { level, code, message }
}

function parseDate(value) {
    if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
        return null
    }

    const timestamp = Date.parse(`${value}T00:00:00Z`)
    return Number.isNaN(timestamp) ? null : timestamp
}

function daysBetween(later, earlier) {
    return Math.floor((later - earlier) / DAY_MS)
}

async function pathExists(targetPath) {
    try {
        await access(targetPath)
        return true
    } catch {
        return false
    }
}

export function evaluateAuditPolicyDeclaration(content) {
    const issues = []
    const hasSection = content.includes('审计策略')

    if (!hasSection) {
        issues.push(buildIssue('error', 'missing-audit-policy', 'AGENTS.md 缺少「审计策略」小节。'))
        return issues
    }

    for (const key of REQUIRED_POLICY_KEYS) {
        if (!content.includes(`| ${key} |`)) {
            issues.push(buildIssue('error', 'missing-audit-policy-field', `AGENTS.md 审计策略表缺少字段: ${key}`))
        }
    }

    return issues
}

export async function evaluateAuditStatus(status, options = {}) {
    const issues = []
    const today = parseDate(options.today ?? new Date().toISOString().slice(0, 10))
    const release = options.release === true
    const projectRoot = options.projectRoot ?? process.cwd()

    if (!today) {
        issues.push(buildIssue('error', 'invalid-today', '无法解析今天的日期。'))
        return issues
    }

    if (!status || typeof status !== 'object' || Array.isArray(status)) {
        issues.push(buildIssue('error', 'invalid-status', 'audit-status.json 必须是对象。'))
        return issues
    }

    if (status.version !== 1) {
        issues.push(buildIssue('error', 'invalid-status-version', 'audit-status.json 的 version 必须为 1。'))
    }

    if (!VALID_TIERS.includes(status.tier)) {
        issues.push(buildIssue('error', 'invalid-tier', `tier 必须是 ${VALID_TIERS.join(' / ')}。`))
    }

    if (!VALID_EXPOSURES.includes(status.externalExposure)) {
        issues.push(buildIssue('error', 'invalid-external-exposure', `externalExposure 必须是 ${VALID_EXPOSURES.join(' / ')}。`))
    }

    if (
        status.tier === 'normal'
        && status.externalExposure !== 'none'
        && (!status.downgradeApprovedBy || !status.downgradeReason || !status.downgradeExpiresAt)
    ) {
        issues.push(buildIssue(
            'error',
            'missing-downgrade-record',
            '外部暴露项目降为 normal 时必须登记 downgradeApprovedBy / downgradeReason / downgradeExpiresAt。',
        ))
    }

    for (const field of ['securityCadenceDays', 'uiCadenceDays']) {
        if (!Number.isInteger(status[field]) || status[field] <= 0) {
            issues.push(buildIssue('error', 'invalid-cadence', `${field} 必须是正整数。`))
        }
    }

    const securityTimestamp = parseDate(status.lastSecurityAudit)
    const uiTimestamp = parseDate(status.lastUiAudit)

    if (!securityTimestamp) {
        issues.push(buildIssue('error', 'invalid-last-security-audit', 'lastSecurityAudit 必须是 YYYY-MM-DD。'))
    }

    if (!uiTimestamp) {
        issues.push(buildIssue('error', 'invalid-last-ui-audit', 'lastUiAudit 必须是 YYYY-MM-DD。'))
    }

    if (securityTimestamp && Number.isInteger(status.securityCadenceDays)) {
        const elapsed = daysBetween(today, securityTimestamp)

        if (elapsed > status.securityCadenceDays) {
            issues.push(buildIssue(
                'error',
                'security-audit-overdue',
                `安全审计已逾期 ${elapsed - status.securityCadenceDays} 天（上次 ${status.lastSecurityAudit}，周期 ${status.securityCadenceDays} 天）。`,
            ))
        }
    }

    if (uiTimestamp && Number.isInteger(status.uiCadenceDays)) {
        const elapsed = daysBetween(today, uiTimestamp)

        if (elapsed > status.uiCadenceDays) {
            issues.push(buildIssue(
                'error',
                'ui-audit-overdue',
                `UI 审计已逾期 ${elapsed - status.uiCadenceDays} 天（上次 ${status.lastUiAudit}，周期 ${status.uiCadenceDays} 天）。`,
            ))
        }
    }

    if (!status.lastUiAuditSummary) {
        issues.push(buildIssue('error', 'missing-ui-audit-summary', 'lastUiAuditSummary 不能为空。'))
    } else {
        const summaryPath = path.resolve(projectRoot, status.lastUiAuditSummary)

        if (!await pathExists(summaryPath)) {
            issues.push(buildIssue('error', 'missing-ui-audit-summary-file', `UI 审计摘要不存在: ${status.lastUiAuditSummary}`))
        }
    }

    if (!Number.isInteger(status.uiOpenBlockers) || status.uiOpenBlockers < 0) {
        issues.push(buildIssue('error', 'invalid-open-blockers', 'uiOpenBlockers 必须是大于等于 0 的整数。'))
    }

    if (!Number.isInteger(status.uiFindingsPendingReverify) || status.uiFindingsPendingReverify < 0) {
        issues.push(buildIssue('error', 'invalid-pending-reverify', 'uiFindingsPendingReverify 必须是大于等于 0 的整数。'))
    }

    if (release) {
        if (status.uiOpenBlockers > 0) {
            issues.push(buildIssue('error', 'open-ui-blockers', `存在 ${status.uiOpenBlockers} 个未关闭 UI blocker，禁止进入发版。`))
        }

        if (status.uiFindingsPendingReverify > 0) {
            issues.push(buildIssue(
                'warning',
                'pending-ui-reverify',
                `有 ${status.uiFindingsPendingReverify} 个 blocker 修复待 before/after 复验，需在下次周审计补齐。`,
            ))
        }
    }

    return issues
}

export async function loadAuditStatus(statusPath = DEFAULT_STATUS_PATH) {
    return JSON.parse(await readFile(statusPath, 'utf8'))
}

function parseArgs(argv) {
    const options = {
        mode: 'warn',
        release: false,
        json: false,
        today: undefined,
        statusPath: DEFAULT_STATUS_PATH,
        agentsPath: DEFAULT_AGENTS_PATH,
    }

    for (const arg of argv) {
        if (arg === '--release') {
            options.release = true
            continue
        }

        if (arg === '--json') {
            options.json = true
            continue
        }

        if (arg.startsWith('--mode=')) {
            options.mode = arg.slice('--mode='.length)
            continue
        }

        if (arg.startsWith('--today=')) {
            options.today = arg.slice('--today='.length)
            continue
        }

        if (arg.startsWith('--status=')) {
            options.statusPath = arg.slice('--status='.length)
            continue
        }

        if (arg.startsWith('--agents=')) {
            options.agentsPath = arg.slice('--agents='.length)
            continue
        }

        throw new Error(`Unsupported argument: ${arg}`)
    }

    if (!['warn', 'error'].includes(options.mode)) {
        throw new Error(`Unsupported mode: ${options.mode}`)
    }

    return options
}

export function formatIssues(issues) {
    if (issues.length === 0) {
        return '审计节奏检查通过。'
    }

    return issues
        .map((issue) => `${issue.level === 'error' ? '✗' : '!'} [${issue.code}] ${issue.message}`)
        .join('\n')
}

export async function main(argv = process.argv.slice(2)) {
    const options = parseArgs(argv)
    const issues = []

    try {
        issues.push(...evaluateAuditPolicyDeclaration(await readFile(options.agentsPath, 'utf8')))
    } catch (error) {
        issues.push(buildIssue('error', 'missing-agents-policy', `无法读取 AGENTS.md 审计策略: ${error.message}`))
    }

    try {
        const status = await loadAuditStatus(options.statusPath)
        issues.push(...await evaluateAuditStatus(status, {
            today: options.today,
            release: options.release,
            projectRoot: process.cwd(),
        }))
    } catch (error) {
        issues.push(buildIssue('error', 'invalid-status-file', `无法读取 audit-status.json: ${error.message}`))
    }

    if (options.json) {
        console.info(JSON.stringify({ issues }, null, 4))
    } else {
        console.info(`审计节奏检查（${options.release ? 'release' : 'cadence'}，mode=${options.mode}）`)
        console.info(formatIssues(issues))
    }

    const hasError = issues.some((issue) => issue.level === 'error')

    if (hasError && options.mode === 'error') {
        process.exitCode = 1
    }

    return issues
}

if (isDirectExecution(import.meta.url)) {
    await main()
}
