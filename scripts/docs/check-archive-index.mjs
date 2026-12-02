#!/usr/bin/env node
/**
 * `docs/plan/archive/index.md` 自述数字机检。
 *
 * 背景：该文件 §2「当前基线」用行数 / 条数 / 分片数描述规划文档现状，但此前只靠人工维护，
 * `docs:check:line-count` 只校验阈值、`docs:check:planning-docs` 只校验结构，自述数字漂移无人发现
 * （§6 曾经保留着旧行数复述，现已改为引用 §2）。
 *
 * 边界：阶段状态词（「未开始 / 进行中 / 已闭环 / 已阻塞」）与「健康窗口」描述不在本脚本判定范围，
 * 由 `docs:check:planning-docs` 与人工复核承接。
 *
 * 本脚本把下列声明与实际值对比，任一不一致即非零退出：
 * - §2 的 `roadmap.md` / `todo-archive.md` / `backlog.md` / `todo.md` / `docs/reports/regression/current.md` 行数；
 * - §2 的回归窗口 `entryCount`、近线归档块数、`todo` 分片数；
 * - §6 的「当前保留 …N 行」式陈述（应引用 §2，而不是复述数字）。
 *
 * 行数口径与 `docs:check:line-count` 一致（`countLines`，等价于 `wc -l + 1`，含末尾换行产生的空行），
 * `todo.md` 例外（该文件未纳入 line-count 目标，文档声明的是 `wc -l` 口径，故脚本减 1）；
 * 条数口径复用周级回归的 `assessRegressionLogWindow`，避免第二份定义。
 *
 * 边界：阶段状态词（未开始 / 进行中 / 已闭环 / 已阻塞）由 `docs:check:planning-docs` 校验；
 * 「健康窗口」描述由 `docs:check:line-count` 阈值与人工复核承接。
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'
import { assessRegressionLogWindow } from '../regression/run-periodic-regression.mjs'
import { countLines } from './check-line-count.mjs'
import { findSection, listTodoShards, markFencedLines, splitLines } from './check-planning-docs.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const ROOT = path.resolve(__dirname, '../..')
export const INDEX_PATH = 'docs/plan/archive/index.md'
export const SHARD_DIR = 'docs/plan/archive'

/** §2 里逐文件声明的行数；`counter: 'wc'` 表示按 `wc -l` 口径（末行换行不计）。 */
export const BASELINE_FILES = [
    { key: 'roadmap.md', file: 'docs/plan/roadmap.md', counter: 'lines' },
    { key: 'todo-archive.md', file: 'docs/plan/todo-archive.md', counter: 'lines' },
    { key: 'backlog.md', file: 'docs/plan/backlog.md', counter: 'lines' },
    { key: 'todo.md', file: 'docs/plan/todo.md', counter: 'wc' },
    { key: 'docs/reports/regression/current.md', file: 'docs/reports/regression/current.md', counter: 'lines' },
]

export const REGRESSION_PATH = 'docs/reports/regression/current.md'
export const TODO_ARCHIVE_PATH = 'docs/plan/todo-archive.md'

/**
 * 命中「当前保留 / 当前为 … N 行」的残留复述；§6 只允许引用 §2。
 * 同时覆盖 `（行数 483）`、`行数：483` 等同义写法。
 */
const STALE_INLINE_RE = /(?:当前(?:保留|为)|(?<![体实发呈表显])现为)[^\n]*?(?:\d+`?\s*行|行数\s*[:：]?\s*`?\d+)|行数\s*[:：]\s*`?\d+/u

export function parseArgs(argv = process.argv) {
    return parseCliOptions(argv, {
        defaults: {
            mode: 'error',
        },
        values: {
            '--mode': {
                key: 'mode',
                allowedValues: ['warn', 'error'],
                invalidMessage: (value) => `Unsupported mode: ${value}`,
            },
        },
    })
}

/** 取 `## <ordinal>.` 小节正文（复用 `check-planning-docs` 的 Markdown 感知切片）。 */
export function sliceSection(content, ordinal) {
    const section = findSection(splitLines(content), new RegExp(`^##\\s+${ordinal}\\.`, 'u'))
    return section ? section.lines.join('\n').trimEnd() : null
}

/** 解析 §2 中声明的行数、`entryCount`、近线归档块数与 `todo.md` 分片数。 */
export function parseBaselineDeclarations(section) {
    const files = {}
    for (const { key } of BASELINE_FILES) {
        const escaped = key.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')
        const match = section.match(new RegExp(`\`${escaped}\`\\s*:\\s*\`(\\d+)\`\\s*行`, 'u'))
        files[key] = match ? Number(match[1]) : null
    }

    const entryCount = section.match(/entryCount\s*=\s*(\d+)/u)
    const archiveBlocks = section.match(/(\d+)\s*个近线归档块/u)
    const shardCount = section.match(/(\d+)\s*个\s*todo\s*分片/u)

    return {
        archiveBlocks: archiveBlocks ? Number(archiveBlocks[1]) : null,
        entryCount: entryCount ? Number(entryCount[1]) : null,
        files,
        shardCount: shardCount ? Number(shardCount[1]) : null,
    }
}

/** 从仓库实际状态计算 §2 应声明的数值。 */
export function collectActualState(root = ROOT) {
    const read = (relativePath) => readFileSync(path.join(root, relativePath), 'utf8')
    const files = {}
    let regressionContent = ''

    for (const { key, file, counter } of BASELINE_FILES) {
        const content = key === REGRESSION_PATH ? (regressionContent ||= read(file)) : read(file)
        files[key] = counter === 'wc'
            ? content.split('\n').length - 1
            : countLines(content)
    }

    const todoArchiveLines = splitLines(read(TODO_ARCHIVE_PATH))
    const fenced = markFencedLines(todoArchiveLines)
    const archiveBlocks = todoArchiveLines.filter((line, index) => !fenced[index] && line.startsWith('## 第')).length

    return {
        archiveBlocks,
        entryCount: assessRegressionLogWindow(regressionContent).entryCount,
        files,
        shardCount: listTodoShards(path.join(root, SHARD_DIR)).length,
    }
}

/** 对比声明值与实际值，返回问题列表（空数组表示一致）。 */
export function evaluateBaseline({ actual, declared }) {
    const issues = []

    for (const { key } of BASELINE_FILES) {
        const declaredValue = declared.files[key]
        const actualValue = actual.files[key]

        if (declaredValue === null || declaredValue === undefined) {
            issues.push({
                actual: actualValue,
                declared: null,
                message: `§2 缺少「${key}」的行数声明`,
                target: key,
            })
            continue
        }

        if (declaredValue !== actualValue) {
            issues.push({
                actual: actualValue,
                declared: declaredValue,
                message: `§2 的「${key}」声明 ${declaredValue} 行，实际 ${actualValue} 行`,
                target: key,
            })
        }
    }

    const scalarPairs = [
        ['entryCount', '回归窗口 entryCount'],
        ['archiveBlocks', '近线归档块数'],
        ['shardCount', 'todo.md 分片数'],
    ]

    for (const [key, label] of scalarPairs) {
        const declaredValue = declared[key]
        const actualValue = actual[key]

        if (declaredValue === null || declaredValue === undefined) {
            issues.push({
                actual: actualValue,
                declared: null,
                message: `§2 缺少「${label}」声明`,
                target: key,
            })
            continue
        }

        if (declaredValue !== actualValue) {
            issues.push({
                actual: actualValue,
                declared: declaredValue,
                message: `§2 的「${label}」声明 ${declaredValue}，实际 ${actualValue}`,
                target: key,
            })
        }
    }

    return issues
}

/** §6 的「当前保留 … N 行」陈述属于重复事实源，检出即报。 */
export function findStaleInlineStatements(sectionSix) {
    if (!sectionSix) {
        return []
    }

    return sectionSix
        .split(/\r?\n/u)
        .filter((line) => STALE_INLINE_RE.test(line))
        .map((line) => ({
            message: `§6 不应复述行数（应引用 §2「当前基线」）：${line.trim().slice(0, 80)}`,
            target: 'section-6',
        }))
}

/** 退出码决策：有问题且 mode=error 才失败；warn 模式始终 0。 */
export function resolveExitCode(mode, issueCount) {
    return mode === 'error' && issueCount > 0 ? 1 : 0
}

export function inspectArchiveIndex(root = ROOT) {
    const content = readFileSync(path.join(root, INDEX_PATH), 'utf8')
    const baselineSection = sliceSection(content, 2)
    const sectionSix = sliceSection(content, 6)

    if (!baselineSection) {
        return { issues: [{ actual: null, declared: null, message: '未找到 §2「当前基线」小节', target: 'section-2' }] }
    }

    const declared = parseBaselineDeclarations(baselineSection)
    const actual = collectActualState(root)
    const issues = [
        ...evaluateBaseline({ actual, declared }),
        ...findStaleInlineStatements(sectionSix),
    ]

    return { actual, declared, issues }
}

export async function main(argv = process.argv) {
    const args = parseArgs(argv)
    const { issues } = inspectArchiveIndex()

    if (issues.length === 0) {
        console.info('[archive-index] ok: §2 自述数字与 §6 引用口径一致')
        return { issues, passed: true }
    }

    console.warn(`[archive-index] ${issues.length} 处自述数字漂移：`)
    for (const issue of issues) {
        console.warn(`- ${issue.message}`)
    }

    if (resolveExitCode(args.mode, issues.length) !== 0) {
        process.exitCode = 1
    }

    return { issues, passed: false }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[archive-index] ${error.message}`)
        process.exit(1)
    })
}
