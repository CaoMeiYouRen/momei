#!/usr/bin/env node
/**
 * `@typescript-eslint/explicit-module-boundary-types` 生产面断言。
 *
 * 背景：该规则在主配置中保持 `[0]`（静态规则债批次推进中的显式决定），
 * 因此 `pnpm lint` 不会暴露新命中；若只靠文档写「0 命中」，结论无法被复算。
 * 本脚本以 ESLint Node API 临时把规则提到 `error`，对下列目录求值，任一命中或对
 * 规则的显式 `eslint-disable` 豁免即非零退出。
 *
 * 边界：断言面为 `server/services`、`server/utils`、`server/api`、`server/database`、
 * `server/middleware`、`server/decorators`、`server/plugins`、`utils/shared`、`utils/web`、
 * `lib`、`composables`、`i18n/config` 与 `plugins`；`.vue`、`packages/*` 与 `types/` 不在断言面内，
 * 属未覆盖面而非已覆盖。
 */

import process from 'node:process'
import { ESLint } from 'eslint'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

export const RULE_ID = '@typescript-eslint/explicit-module-boundary-types'
export const DEFAULT_TARGETS = [
    'server/services',
    'server/utils',
    'server/api',
    'server/database',
    'server/middleware',
    'server/decorators',
    'server/plugins',
    'utils/shared',
    'utils/web',
    'lib',
    'composables',
    'i18n/config',
    'plugins',
]
const TEST_FILE_PATTERN = /\.(test|spec)\.[cm]?[jt]sx?$/

/** 退出码决策：命中或显式豁免且 mode=error 才失败；warn 模式始终 0。 */
export function resolveExitCode(mode, hitCount) {
    return mode === 'error' && hitCount > 0 ? 1 : 0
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
 * 从 ESLint 结果中筛出目标规则的非测试命中、未使用 disable 与显式豁免。
 * 纯函数，便于单测锁定「测试文件不计入债 / 显式豁免同样算债」的口径。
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
                suppressed: false,
            })
        }

        for (const message of result.suppressedMessages ?? []) {
            if (message.ruleId !== RULE_ID) {
                continue
            }

            hits.push({
                column: message.column,
                line: message.line,
                message: message.message ?? 'explicit eslint-disable suppression',
                path: relativePath,
                suppressed: true,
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
                rules: { [RULE_ID]: 'error' },
            },
        ],
    })

    const results = await eslint.lintFiles(DEFAULT_TARGETS)
    const hits = summarizeHits(results)

    if (hits.length === 0) {
        console.info(`[explicit-module-boundary-types] ok: ${DEFAULT_TARGETS.join(' / ')} 0 命中 / 0 显式豁免`)
        return { hits, passed: true }
    }

    console.warn(`[explicit-module-boundary-types] ${hits.length} 命中 / 显式豁免（规则在主配置为 [0]，故 lint 不会提示）：`)
    for (const hit of hits) {
        console.warn(`- ${hit.path}:${hit.line}:${hit.column}${hit.suppressed ? ' [explicit disable]' : ''} ${hit.message ?? ''}`)
    }

    if (resolveExitCode(args.mode, hits.length) !== 0) {
        process.exitCode = 1
    }

    return { hits, passed: false }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[explicit-module-boundary-types] ${error.message}`)
        process.exit(1)
    })
}
