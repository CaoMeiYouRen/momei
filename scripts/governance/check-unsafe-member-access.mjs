#!/usr/bin/env node
/**
 * `@typescript-eslint/no-unsafe-member-access` 生产面断言。
 *
 * 口径与边界见 `scripts/shared/typed-rule-assertion.mjs`：只扫 typed 五目录的非测试文件，
 * 命中即非零退出。
 */

import process from 'node:process'
import { isDirectExecution } from '../shared/cli.mjs'
import { createTypedRuleAssertion, DEFAULT_TARGETS, resolveExitCode } from '../shared/typed-rule-assertion.mjs'

const assertion = createTypedRuleAssertion({
    label: 'unsafe-member-access',
    ruleId: '@typescript-eslint/no-unsafe-member-access',
})

export const RULE_ID = assertion.ruleId
export const parseArgs = assertion.parseArgs
export const main = assertion.main
export const summarizeHits = assertion.summarizeHits
export { DEFAULT_TARGETS, resolveExitCode }

if (isDirectExecution(import.meta.url)) {
    assertion.main().catch((error) => {
        console.error(`[unsafe-member-access] ${error.message}`)
        process.exit(1)
    })
}
