#!/usr/bin/env node

import { readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const projectRoot = path.resolve(__dirname, '..', '..')
export const DEFAULT_PROFILE = 'default'
export const DEFAULT_MODE = 'error'

export const README_TARGETS = [
    'README.md',
    'README.en-US.md',
    'README.ja-JP.md',
    'README.ko-KR.md',
    'README.zh-TW.md',
].map((file) => ({
    file,
    warningLimit: 180,
    errorLimit: 240,
    rationale: '根目录 README 及其多语言镜像只保留门户摘要：快速开始与部署命令在前 80 行，技术栈只留一行指针，细节回链 docs。',
}))

function docsTargets(defaultRationale, rows) {
    return rows.map(([file, warningLimit, errorLimit, rationale]) => ({
        errorLimit,
        file,
        rationale: rationale ?? defaultRationale,
        warningLimit,
    }))
}

const PLAN_RATIONALE = '规划主文档只保留摘要、索引与最终结论；正文与批次流水必须写入 archive 分片，越线即应归档而不是继续追加。'
const DESIGN_RATIONALE = '设计文档应以当前实现为准并保持总览形态；细节应下沉到模块或治理专题，避免重新长成实现手册。'
const STANDARDS_RATIONALE = '规范只保留判断口径与审查落点；阈值、命令与文件清单以脚本为单点，越线应先删重复事实而非放宽阈值。'
const GUIDE_RATIONALE = '面向读者的指南保持操作路径与排障入口；平台细节与治理细则应回链专题文档。'

export const PLAN_TARGETS = docsTargets(PLAN_RATIONALE, [
    ['docs/plan/roadmap.md', 200, 300, '路线图只保留阶段摘要表与索引；阶段正文必须在归档时写入待办归档分片。'],
    ['docs/plan/backlog.md', 160, 240, 'backlog 只保留短期候选结论与待跟踪项；长期主线与历史流水已外置。'],
    ['docs/plan/backlog-long-term.md', 130, 170, '长期主线每条只留目标、状态、最新基线与下一方向；批次明细写 archive 流水。'],
    ['docs/plan/todo-archive.md', 120, 200, '待办归档主文件只是索引；阶段正文写入 archive 分片，索引增长靠区间合并控制行数。'],
    ['docs/plan/archive/index.md', 80, 120, '归档治理只写规则、阈值与当前基线；逐轮执行流水不得回到本文件。'],
])

export const DESIGN_TARGETS = docsTargets(DESIGN_RATIONALE, [
    ['docs/design/ui.md', 240, 300],
    ['docs/design/api.md', 90, 130],
    ['docs/design/database.md', 250, 320],
    ['docs/design/ui-review-checklist.md', 120, 160],
    ['docs/design/governance/index.md', 150, 200, '治理索引只登记在役事实源与一句话说明；已归档文档由 archive/index.md 单点维护。'],
    ['docs/design/modules/index.md', 90, 130, '模块索引只保留入口与一句话职责。'],
])

export const STANDARDS_TARGETS = docsTargets(STANDARDS_RATIONALE, [
    ['docs/standards/development.md', 620, 720],
    ['docs/standards/testing.md', 430, 500],
    ['docs/standards/planning.md', 365, 400],
    ['docs/standards/ai-collaboration.md', 320, 400],
    ['docs/standards/documentation.md', 285, 320],
    ['docs/standards/performance.md', 260, 340],
    ['docs/standards/git.md', 170, 230],
    ['docs/standards/api.md', 170, 230],
    ['docs/standards/ai-governance.md', 160, 220],
    ['docs/standards/security.md', 140, 200],
    ['docs/standards/audit.md', 130, 180],
    ['docs/standards/planning-docs.md', 125, 170],
    ['docs/standards/external-skills-intake.md', 50, 80],
])

export const GUIDE_TARGETS = docsTargets(GUIDE_RATIONALE, [
    ['docs/guide/variables.md', 300, 400],
    ['docs/guide/translation-governance.md', 220, 240],
    ['docs/guide/deploy.md', 260, 300],
    ['docs/guide/quick-start.md', 120, 160, '快速开始只保留最小可运行路径与一种部署；第一个代码块应在前 25 行内。'],
    ['docs/guide/development.md', 130, 180],
    ['docs/guide/ai-development.md', 130, 180],
    ['docs/guide/enhanced-pack.md', 120, 180],
    ['docs/guide/features.md', 130, 180],
    ['docs/guide/comparison.md', 120, 180],
    ['docs/guide/legal-templates.md', 120, 180],
    ['docs/guide/authoring.md', 100, 140],
    ['docs/guide/ai-translation.md', 100, 140],
    ['docs/guide/hexo-migration.md', 110, 150],
    ['docs/guide/troubleshooting.md', 100, 140],
])

const FRONT_DOOR_LOCALES = ['en-US', 'ja-JP', 'ko-KR', 'zh-TW']

export const FRONT_DOOR_TARGETS = docsTargets('前门页面只服务评估者、部署者与贡献者；内部规划、规范、设计与治理入口收进项目分区。行数口径含文件尾空行（与 docs:check:line-count 一致）。', [
    ['docs/index.md', 80, 120, '文档首页只保留三条路径与用户入口，不出现项目规划 / 待办 / 规范 / 设计 / 治理卡片。'],
    ['docs/project/index.md', 90, 130, '项目门户只做内部文档索引，不承接规范或设计正文。'],
    ...FRONT_DOOR_LOCALES.map((locale) => [`docs/i18n/${locale}/index.md`, 80, 120, `${locale} 首页与 root 首页保持同一前门合同。`]),
    ...FRONT_DOOR_LOCALES.map((locale) => [`docs/i18n/${locale}/guide/quick-start.md`, 120, 160, `${locale} quick-start 与 root 保持同一最小路径合同。`]),
])

export const BASE_TARGETS = [
    ...README_TARGETS,
    ...FRONT_DOOR_TARGETS,
    ...PLAN_TARGETS,
    ...DESIGN_TARGETS,
    ...STANDARDS_TARGETS,
    ...GUIDE_TARGETS,
    {
        file: 'docs/reports/regression/current.md',
        warningLimit: 500,
        errorLimit: 700,
        rationale: '活动回归窗口应只保留最近 1 - 2 个阶段或近线记录；超过 warning 后尽快滚动归档，超过 error 线则视为阻断。',
    },
]

export const CANDIDATE_TARGETS = [
    {
        file: 'docs/standards/testing.md',
        warningLimit: 380,
        errorLimit: 460,
        rationale: '测试规范仍有压缩空间（覆盖率与方法论细节可继续指针化），先以 warning 观察再收紧。',
    },
    {
        file: 'docs/standards/development.md',
        warningLimit: 580,
        errorLimit: 700,
        rationale: '开发规范体量最大，SCSS 与示例章节可继续下沉，先以 warning 观察再收紧。',
    },
]

export const LINE_COUNT_PROFILES = {
    candidate: [...BASE_TARGETS, ...CANDIDATE_TARGETS],
    default: [...BASE_TARGETS],
}

export function parseArgs(argv = process.argv) {
    return parseCliOptions(argv, {
        defaults: {
            mode: DEFAULT_MODE,
            profile: DEFAULT_PROFILE,
        },
        values: {
            '--mode': {
                allowedValues: ['error', 'warn'],
                key: 'mode',
            },
            '--profile': {
                allowedValues: Object.keys(LINE_COUNT_PROFILES),
                key: 'profile',
            },
        },
    })
}

export function countLines(content) {
    if (content.length === 0) {
        return 0
    }

    return content.split(/\r?\n/u).length
}

export async function inspectTarget(target) {
    const absolutePath = path.join(projectRoot, target.file)
    const content = await readFile(absolutePath, 'utf8')
    const lines = countLines(content)

    if (lines > target.errorLimit) {
        return {
            ...target,
            lines,
            severity: 'error',
        }
    }

    if (lines > target.warningLimit) {
        return {
            ...target,
            lines,
            severity: 'warning',
        }
    }

    return {
        ...target,
        lines,
        severity: 'pass',
    }
}

export async function collectLineCountReport(options = {}) {
    const profile = options.profile ?? DEFAULT_PROFILE
    const targets = LINE_COUNT_PROFILES[profile] ?? LINE_COUNT_PROFILES.default
    const results = await Promise.all(targets.map(inspectTarget))
    const warnings = results.filter((item) => item.severity === 'warning')
    const errors = results.filter((item) => item.severity === 'error')

    return {
        errors,
        profile,
        results,
        warnings,
    }
}

export async function main(argv = process.argv) {
    const { mode, profile } = parseArgs(argv)
    const { errors, results, warnings } = await collectLineCountReport({ profile })

    for (const result of results) {
        let prefix = '[docs-line-count] ok'

        if (result.severity === 'error') {
            prefix = '[docs-line-count] error'
        } else if (result.severity === 'warning') {
            prefix = '[docs-line-count] warning'
        }

        console.info(`${prefix}: ${result.file} -> ${result.lines} lines (warn>${result.warningLimit}, error>${result.errorLimit})`)
    }

    if (warnings.length > 0) {
        console.warn('\n[docs-line-count] warning summary:')
        for (const warning of warnings) {
            console.warn(`- ${warning.file}: ${warning.lines} lines. ${warning.rationale}`)
        }
    }

    if (errors.length > 0) {
        const summaryLabel = mode === 'error' ? 'error summary' : 'candidate summary'
        const writer = mode === 'error' ? console.error : console.warn

        writer(`\n[docs-line-count] ${summaryLabel}:`)
        for (const error of errors) {
            writer(`- ${error.file}: ${error.lines} lines. ${error.rationale}`)
        }

        if (mode === 'error') {
            process.exitCode = 1
            return
        }

        console.warn('\n[docs-line-count] completed in warn mode: error-threshold breaches are reported for candidate review only.')
        return
    }

    console.info('\n[docs-line-count] passed: no document exceeded the error threshold.')
}

if (isDirectExecution(import.meta.url)) {
    await main()
}
