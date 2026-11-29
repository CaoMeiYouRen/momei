#!/usr/bin/env node
/**
 * `@typescript-eslint/no-unsafe-member-access` 生产面断言。
 *
 * 背景：该规则在主配置中保持 `[0]`（第八十八阶段 88.2.1 的显式决定），
 * 因此 `pnpm lint` 不会暴露新命中；若只靠文档写「0 命中」，结论无法被复算。
 * 本脚本以 ESLint Node API 临时把规则提到 `error`，只对根项目的 typed 生产 TS 面
 * （server / composables / utils / middleware / plugins，排除测试与脚本）求值，
 * 任一命中即非零退出，把「0 命中」变成可机检断言。
 *
 * 边界：`.vue` 不适用 typed 规则（vue-eslint-parser 无 project），`packages/*`
 * 由子项目自身 lint 覆盖，均不在本断言范围。
 */

import process from 'node:process'
import { ESLint } from 'eslint'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

export const RULE_ID = '@typescript-eslint/no-unsafe-member-access'
export const DEFAULT_TARGETS = ['server', 'composables', 'utils', 'middleware', 'plugins']
const TEST_FILE_PATTERN = /\.(test|spec)\.[cm]?[jt]sx?$/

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
            if (message.ruleId !== RULE_ID) {
                continue
            }

            hits.push({
                column: message.column,
                line: message.line,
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
                rules: { [RULE_ID]: 'error' },
            },
        ],
    })

    const results = await eslint.lintFiles(DEFAULT_TARGETS)
    const hits = summarizeHits(results)

    if (hits.length === 0) {
        console.info(`[unsafe-member-access] ok: ${DEFAULT_TARGETS.join(' / ')} 生产面 0 命中`)
        return { hits, passed: true }
    }

    console.warn(`[unsafe-member-access] ${hits.length} 命中（规则在主配置为 [0]，故 lint 不会提示）：`)
    for (const hit of hits) {
        console.warn(`- ${hit.path}:${hit.line}:${hit.column}`)
    }

    if (args.mode === 'error') {
        process.exitCode = 1
    }

    return { hits, passed: false }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[unsafe-member-access] ${error.message}`)
        process.exit(1)
    })
}
