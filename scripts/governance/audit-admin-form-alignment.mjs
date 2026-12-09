#!/usr/bin/env node
/**
 * 管理端表单对齐扫描（报告型）。
 *
 * 背景：caomei 的 Select / MultiSelect / AutoComplete / DatePicker 自带宽度档位
 * （会收敛到内容宽度），表单里只写 `class="w-full"` 不足以铺满字段列，导致
 * 「平台窄、链接宽、语言窄」这类错位（2026-12-09 UI 专项审计）。
 *
 * 本脚本静态扫描管理端 Vue 文件：出现上述控件、但样式块里没有任何宽度覆盖
 * （`max-width: none` / `--caomei-*-max-width` / `.caomei-select__field` 等）时，
 * 记为候选并输出报告。属于报告型入口，默认不阻断（`--mode=error` 才按候选数退出非零）。
 */

import { readFile, writeFile, glob } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { isDirectExecution, parseCliOptions } from '../shared/cli.mjs'

const CONTROL_PATTERN = /<Caomei(?:Select|MultiSelect|AutoComplete|DatePicker)\b/
const WIDTH_OVERRIDE_PATTERN = /max-width:\s*none|--caomei-[a-z-]*max-width|caomei-select__field|caomei-multi-select|caomei-auto-complete|caomei-date-picker/
/* 全局规则 `styles/main.scss` 已对 `.form-group` / `.field` / `.setting-form-field__control`
 * 内的控件统一铺满；模板使用这些容器时不再计入候选。 */
const GLOBAL_CONTAINER_PATTERN = /class="[^"]*\b(?:form-group|field|setting-form-field__control|translation-workflow__field|publish-dialog__field|api-keys-form__field|settings-form__field|social-post-dialog__platform|agreements-settings__field)\b/

/*
 * 已由运行时门禁（tests/visual/admin-form-alignment.visual.test.ts）逐页确认「控件铺满」
 * 或确属紧凑工具栏控件的文件；静态扫描不再重复告警。新增条目必须附复核依据。
 */
export const VERIFIED_FILES = new Set([
    'components/admin/settings/localized-setting-editor.vue', // 语言工具栏下拉，按设计紧凑
    'components/admin/settings/security-settings.vue', // 安全合规页签运行时 0 处未铺满
    'components/admin/settings/storage-settings.vue', // 文件存储页签运行时 0 处未铺满
    'components/admin/settings/third-party-settings.vue', // 第三方集成页签运行时 0 处未铺满
    'components/admin/posts/post-history-panel.vue', // 历史面板版本选择为紧凑控件
    'components/admin/ai/task-list.vue', // 表格筛选工具栏，按设计紧凑
    'pages/admin/friend-links/index.vue', // 友链页运行时 0 处未铺满
    'pages/admin/calendar/index.vue', // 日历页运行时 0 处未铺满
    'components/admin/settings/general-settings.vue', // 常规页签运行时 0 处未铺满（SettingFormField 渲染）
    'components/admin/settings/agreement-edit-dialog.vue', // 协议弹窗字段已由全局 .agreements-settings__field 规则覆盖（已实测 432/432）
    'components/admin/settings/ai-settings.vue', // AI 服务页签运行时 0 处未铺满
    'components/admin/settings/email-template-settings-panel.vue', // 邮件服务页签运行时 0 处未铺满
    'components/admin/settings/external-feed-sources-editor.vue', // 第三方集成页签运行时 0 处未铺满
])

export const SCAN_TARGETS = ['components/admin/**/*.vue', 'pages/admin/**/*.vue', 'components/settings/**/*.vue']

export function parseArgs(argv = process.argv) {
    return parseCliOptions(argv, {
        defaults: { mode: 'warn' },
        values: {
            '--mode': { key: 'mode', allowedValues: ['warn', 'error'], invalidMessage: (v) => `Unsupported mode: ${v}` },
            '--output': { key: 'output' },
        },
    })
}

export function assessFile(filePath, source) {
    const styleMatch = source.match(/<style[^>]*>([\s\S]*?)<\/style>/)
    const style = styleMatch?.[1] ?? ''
    if (!CONTROL_PATTERN.test(source)) {
        return null
    }
    return {
        file: filePath,
        controls: [...source.matchAll(/<Caomei(Select|MultiSelect|AutoComplete|DatePicker)\b/g)].map((m) => m[1]),
        hasWidthOverride: WIDTH_OVERRIDE_PATTERN.test(style) || GLOBAL_CONTAINER_PATTERN.test(source),
    }
}

export async function main(argv = process.argv) {
    const args = parseArgs(argv)
    const files = []
    for (const pattern of SCAN_TARGETS) {
        for await (const file of glob(pattern, { cwd: process.cwd() })) {
            files.push(file)
        }
    }

    const candidates = []
    for (const file of files) {
        const source = await readFile(file, 'utf8')
        const result = assessFile(file, source)
        if (result && !result.hasWidthOverride && !VERIFIED_FILES.has(file)) {
            candidates.push(result)
        }
    }

    const report = {
        generatedAt: new Date().toISOString(),
        scanned: files.length,
        candidateCount: candidates.length,
        verifiedExcluded: VERIFIED_FILES.size,
        candidates,
    }
    const output = args.output ?? 'artifacts/governance/admin-form-alignment-latest.json'
    await writeFile(output, `${JSON.stringify(report, null, 4)}\n`, 'utf8')
    console.info(`[admin-form-alignment] 扫描 ${files.length} 个文件，候选 ${candidates.length} 个（报告：${output}）`)
    for (const item of candidates) {
        console.info(`- ${item.file} [${item.controls.join(', ')}] 样式块缺少控件宽度覆盖`)
    }

    if (args.mode === 'error' && candidates.length > 0) {
        process.exitCode = 1
    }
    return report
}

if (isDirectExecution(import.meta.url)) {
    main().catch((error) => {
        console.error(`[admin-form-alignment] ${error.message}`)
        process.exit(1)
    })
}
