/**
 * typed 生产面规则断言的共用实现。
 *
 * 背景：静态规则债批次推进期间，多条规则在主配置保持 `[0]`，`pnpm lint` 不会暴露新命中；
 * 若只靠文档写「0 命中」，结论无法被复算。本模块以 ESLint Node API 临时把规则提到 `error`，
 * 只对根项目的 typed 生产 TS 面（server / composables / utils / middleware / plugins，
 * 排除测试与脚本）求值，任一命中即非零退出，把「0 命中」变成可机检断言。
 *
 * 边界：`.vue` 不适用 typed 规则（vue-eslint-parser 无 project）；`packages/*` 子包为非
 * type-aware 配置，typed 规则在子包内不生效；`lib/` 与 `types/` 不在断言目标目录内，
 * 均属未覆盖面而非已覆盖。
 */

import process from 'node:process'
import { ESLint } from 'eslint'
import { parseCliOptions } from './cli.mjs'

export const DEFAULT_TARGETS = ['server', 'composables', 'utils', 'middleware', 'plugins']
const TEST_FILE_PATTERN = /\.(test|spec)\.[cm]?[jt]sx?$/

/** 退出码决策：命中且 mode=error 才失败；warn 模式始终 0。 */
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
 * 从 ESLint 结果中筛出指定规则的非测试命中。
 * 纯函数，便于单测锁定「测试文件不计入债」的口径。
 */
export function summarizeHits(results, ruleId, projectRoot = process.cwd()) {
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
            if (message.ruleId !== ruleId) {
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

/**
 * 创建一条规则的断言入口。
 *
 * @param {{ ruleId: string, label: string }} options `label` 用于日志前缀，通常为规则短名。
 */
export function createTypedRuleAssertion({ ruleId, label }) {
    function summarize(results, projectRoot = process.cwd()) {
        return summarizeHits(results, ruleId, projectRoot)
    }

    async function main(argv = process.argv) {
        const args = parseArgs(argv)
        const eslint = new ESLint({
            cwd: process.cwd(),
            overrideConfig: [
                {
                    files: ['**/*.{ts,tsx,mts,cts}'],
                    rules: { [ruleId]: 'error' },
                },
            ],
        })

        const results = await eslint.lintFiles(DEFAULT_TARGETS)
        const hits = summarize(results)

        if (hits.length === 0) {
            console.info(`[${label}] ok: ${DEFAULT_TARGETS.join(' / ')} 生产面 0 命中`)
            return { hits, passed: true }
        }

        console.warn(`[${label}] ${hits.length} 命中（规则在主配置为 [0]，故 lint 不会提示）：`)
        for (const hit of hits) {
            console.warn(`- ${hit.path}:${hit.line}:${hit.column}`)
        }

        if (resolveExitCode(args.mode, hits.length) !== 0) {
            process.exitCode = 1
        }

        return { hits, passed: false }
    }

    return {
        ruleId,
        label,
        summarizeHits: summarize,
        resolveExitCode,
        parseArgs,
        main,
    }
}
