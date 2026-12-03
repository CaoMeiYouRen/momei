#!/usr/bin/env node
/**
 * `@typescript-eslint/restrict-template-expressions` 生产面断言。
 *
 * 背景：该规则在主配置中保持 `[0]`（静态规则债批次推进中的显式决定），
 * 因此 `pnpm lint` 不会暴露新命中；若只靠文档写「0 命中」，结论无法被复算。
 * 本脚本以 ESLint Node API 临时把规则提到 `error`，沿用主配置的
 * `allowNumber / allowBoolean / allowRegExp` 选项，对根项目的 typed 生产 TS 面
 * （server / composables / utils / middleware / plugins / lib / types，排除测试与脚本）求值，
 * 任一命中即非零退出，把「0 命中」变成可机检断言。
 *
 * 边界：`.vue` 不适用 typed 规则（vue-eslint-parser 无 project）；`packages/*` 子包为非
 * type-aware 配置，本规则在子包内不生效；上述两面为未覆盖边界。
 */

import process from 'node:process'
import { ESLint } from 'eslint'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

export const RULE_ID = '@typescript-eslint/restrict-template-expressions'
export const DEFAULT_TARGETS = ['server', 'composables', 'utils', 'middleware', 'plugins', 'lib', 'types']
const TEST_FILE_PATTERN = /\.(test|spec)\.[cm]?[jt]sx?$/
const RULE_OPTIONS = {
    allowAny: false,
    allowBoolean: true,
    allowNever: false,
    allowNullish: false,
    allowNumber: true,
    allowRegExp: true,
}

/** 退出码决策：命中且 mode=error 才失败；warn 模式始终 0。 */
export function resolveExitCode(mode, hitCount) {
    return mode === 'error' && hitCount > 0 ? 1 : 0
}

/** 解析失败 / 文件掉出 tsconfig 时必须显式失败，避免「0 命中」假绿。 */
export function hasFatalErrors(results) {
    return results.some((result) => (result.fatalErrorCount ?? 0) > 0)
}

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

/**
 * 从 ESLint 结果中筛出目标规则的非测试命中。
 * 纯函数，便于单测锁定「测试文件不计入债」的口径。
 */
export function summarizeHits(results, projectRoot = process.cwd()) {
    const hits = []

    for (const result of results) {
        const relativePath = result.filePath
            .replace(projectRoot, '')
            .replace(/^[/\\]/, '')
            .replaceAll('\\', '/')

        if (TEST_FILE_PATTERN.test(relativePath)) {
            continue
        }

        for (const message of result.messages) {
            const isUnusedDirective = message.ruleId === null
                && message.message.includes('Unused eslint-disable directive')
                && message.message.includes(RULE_ID)
            if (message.ruleId !== RULE_ID && !isUnusedDirective) {
                continue
            }

            hits.push({
                column: message.column,
                line: message.line,
                message: message.message,
                path: relativePath,
            })
        }
    }

    return hits
}

export async function main(argv = process.argv) {
    const args = parseArgs(argv)
    const eslint = new ESLint({
        cwd: process.cwd(),
        overrideConfig: [
            {
                files: ['**/*.{ts,tsx,mts,cts}'],
                linterOptions: { reportUnusedDisableDirectives: 'error' },
                rules: { [RULE_ID]: ['error', RULE_OPTIONS] },
            },
        ],
    })

    const results = await eslint.lintFiles(DEFAULT_TARGETS)
    if (hasFatalErrors(results)) {
        console.error('[restrict-template-expressions] fatal: ESLint 解析或 project 加载失败')
        process.exitCode = 1
        return { hits: [], passed: false }
    }
    const hits = summarizeHits(results)

    if (hits.length === 0) {
        console.info(`[restrict-template-expressions] ok: ${DEFAULT_TARGETS.join(' / ')} 生产面 0 命中`)
        return { hits, passed: true }
    }

    console.warn(`[restrict-template-expressions] ${hits.length} 命中（规则在主配置为 [0]，故 lint 不会提示）：`)
    for (const hit of hits) {
        console.warn(`- ${hit.path}:${hit.line}:${hit.column} ${hit.message ?? ''}`)
    }

    if (resolveExitCode(args.mode, hits.length) !== 0) {
        process.exitCode = 1
    }

    return { hits, passed: false }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[restrict-template-expressions] ${error.message}`)
        process.exit(1)
    })
}
