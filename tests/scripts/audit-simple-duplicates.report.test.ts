import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import {
    collectSimpleDuplicateReport,
    renderMarkdownReport,
} from '@/scripts/governance/audit-simple-duplicates.mjs'

// 夹具不需要落在仓库内（扫描按 projectRoot 参数进行），放系统临时目录避免遗留 .tmp-* 目录
let directory: string

afterEach(async () => {
    if (directory) {
        await rm(directory, { force: true, recursive: true })
    }
})

async function writeFixture(relativePath: string, content: string) {
    const absolutePath = join(directory, relativePath)
    await mkdir(join(absolutePath, '..'), { recursive: true })
    await writeFile(absolutePath, content, 'utf8')
}

describe('collectSimpleDuplicateReport', () => {
    it('按根目录扫描声明并汇总同名 / 近名候选', async () => {
        directory = await mkdtemp(join(tmpdir(), 'momei-simple-duplicates-'))
        await writeFixture('src/a.ts', [
            'export function formatUserName(name: string) { return name.trim() }',
            'function buildUserLabel(name: string) { return name }',
            'interface UserRecord { id: string }',
            'type UserId = string',
        ].join('\n'))
        await writeFixture('src/b.ts', [
            'function buildUserLabel(name: string) { return `${name}!` }',
            'function formatUserNameLegacy(name: string) { return name }',
            'interface UserRow { id: string }',
        ].join('\n'))

        const report = await collectSimpleDuplicateReport({ projectRoot: directory, roots: ['src'] })

        expect(report.summary.scannedFiles).toBe(2)
        expect(report.summary.functionDeclarations).toBe(4)
        expect(report.summary.interfaceDeclarations).toBe(2)
        expect(report.summary.typeDeclarations).toBe(1)
        expect(report.sameNameFunctions.length).toBeGreaterThanOrEqual(1)
        // 夹具里两个文件各定义不同名接口（UserRecord / UserRow），同名类型候选必须为空
        expect(report.sameNameTypes).toEqual([])
        expect(report.reviewStatusOptions.length).toBeGreaterThan(0)
        expect(report.generatedAt).toBeTruthy()
    })

    it('空根目录时返回空汇总', async () => {
        directory = await mkdtemp(join(tmpdir(), 'momei-simple-duplicates-'))
        await mkdir(join(directory, 'empty'), { recursive: true })

        const report = await collectSimpleDuplicateReport({ projectRoot: directory, roots: ['empty'] })

        expect(report.summary.scannedFiles).toBe(0)
        expect(report.sameNameFunctions).toEqual([])
    })
})

describe('renderMarkdownReport', () => {
    it('渲染汇总、近名候选与审核状态', async () => {
        directory = await mkdtemp(join(tmpdir(), 'momei-simple-duplicates-'))
        await writeFixture('src/a.ts', 'function buildUserLabel(name: string) { return name }')
        await writeFixture('src/b.ts', 'function buildUserLabelLegacy(name: string) { return name }')

        const report = await collectSimpleDuplicateReport({ projectRoot: directory, roots: ['src'] })
        const markdown = renderMarkdownReport(report as never, '/tmp/artifact.json' as never)

        expect(markdown).toContain('# Governance Baseline — simple-duplicates')
        expect(markdown).toContain('## Summary')
        expect(markdown).toContain('## Near Name Functions')
        expect(markdown).toContain('/tmp/artifact.json')
    })
})
