#!/usr/bin/env node
/**
 * 严格规则面外余量断言。
 *
 * 对 `no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments`
 * 在 TS / .vue / tests / scripts 全适用面强制 error 求值；任一命中或显式 eslint-disable
 * 豁免即非零退出。typed 规则（no-misused-spread / no-unnecessary-type-arguments）
 * 仅覆盖 `.ts`（vue-eslint-parser 无 project），`.vue` 只覆盖非 typed 的 no-dynamic-delete。
 * 额外对 `tests/**` 面强制 `unbound-method` error 断言（仅 `tests/` 路径计入）；
 * 同位 `.test.ts` 余量与生产 TS `[1]` 不纳入本断言。
 */

import process from 'node:process'
import { ESLint } from 'eslint'
import tseslint from 'typescript-eslint'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

export const TYPED_RULE_IDS = [
    '@typescript-eslint/no-misused-spread',
    '@typescript-eslint/no-unnecessary-type-arguments',
]
export const SYNTAX_RULE_IDS = [
    '@typescript-eslint/no-dynamic-delete',
]
export const RULE_IDS = [...TYPED_RULE_IDS, ...SYNTAX_RULE_IDS]
export const TEST_RULE_IDS = [
    '@typescript-eslint/unbound-method',
]
const TEST_FACE_PREFIX = 'tests/'
export const DEFAULT_TARGETS = [
    'app.vue',
    'components',
    'composables',
    'error.vue',
    'layouts',
    'lib',
    'middleware',
    'pages',
    'plugins',
    'server',
    'types',
    'utils',
    'tests',
    'scripts',
]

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

export function isAssertedRuleHit(ruleId, relativePath) {
    if (RULE_IDS.includes(ruleId)) {
        return true
    }

    return TEST_RULE_IDS.includes(ruleId) && relativePath.startsWith(TEST_FACE_PREFIX)
}

export function summarizeHits(results, projectRoot = process.cwd()) {
    const hits = []

    for (const result of results) {
        const relativePath = result.filePath
            .replace(projectRoot, '')
            .replace(/^[/\\]/, '')
            .replaceAll('\\', '/')

        for (const message of result.messages) {
            if (!isAssertedRuleHit(message.ruleId, relativePath)) {
                continue
            }

            hits.push({
                column: message.column,
                line: message.line,
                path: relativePath,
                ruleId: message.ruleId,
                suppressed: false,
            })
        }

        for (const message of result.suppressedMessages ?? []) {
            if (!isAssertedRuleHit(message.ruleId, relativePath)) {
                continue
            }

            hits.push({
                column: message.column,
                line: message.line,
                path: relativePath,
                ruleId: message.ruleId,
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
                plugins: { '@typescript-eslint': tseslint.plugin },
                rules: {
                    ...Object.fromEntries(TYPED_RULE_IDS.map((ruleId) => [ruleId, 'error'])),
                    ...Object.fromEntries(SYNTAX_RULE_IDS.map((ruleId) => [ruleId, 'error'])),
                },
            },
            {
                files: ['**/*.vue'],
                linterOptions: { reportUnusedDisableDirectives: 'error' },
                plugins: { '@typescript-eslint': tseslint.plugin },
                rules: Object.fromEntries(SYNTAX_RULE_IDS.map((ruleId) => [ruleId, 'error'])),
            },
            {
                files: ['tests/**/*.{ts,tsx,mts,cts}'],
                linterOptions: { reportUnusedDisableDirectives: 'error' },
                plugins: { '@typescript-eslint': tseslint.plugin },
                rules: Object.fromEntries(TEST_RULE_IDS.map((ruleId) => [ruleId, 'error'])),
            },
        ],
    })
    const results = await eslint.lintFiles(DEFAULT_TARGETS)
    const hits = summarizeHits(results)

    if (hits.length === 0) {
        console.info(`[strict-rule-faces] ok: ${RULE_IDS.join(' / ')}（全适用面） / ${TEST_RULE_IDS.join(' / ')}（tests/**） 0 命中 / 0 豁免`)
        return { hits, passed: true }
    }

    console.warn(`[strict-rule-faces] ${hits.length} 命中 / 显式豁免：`)
    for (const hit of hits) {
        console.warn(`- ${hit.path}:${hit.line}:${hit.column} ${hit.ruleId}${hit.suppressed ? ' (suppressed)' : ''}`)
    }

    if (resolveExitCode(args.mode, hits.length) !== 0) {
        process.exitCode = 1
    }

    return { hits, passed: false }
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[strict-rule-faces] ${error.message}`)
        process.exit(1)
    })
}
