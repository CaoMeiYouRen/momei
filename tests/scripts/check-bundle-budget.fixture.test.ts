import { randomBytes } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { main } from '@/scripts/perf/check-bundle-budget.mjs'

async function writeFixture(relativePath: string, content: string | Buffer) {
    const absolutePath = resolve(process.cwd(), relativePath)
    await mkdir(dirname(absolutePath), { recursive: true })
    await writeFile(absolutePath, content)
}

async function createNuxtFixture(options: { entryCssBytes?: number } = {}) {
    const css = options.entryCssBytes
        ? randomBytes(options.entryCssBytes).toString('base64')
        : '.app{color:#000}'

    await writeFixture('.output/public/_nuxt/entry.AAAA.js', 'export const boot = 1')
    await writeFixture('.output/public/_nuxt/page-home.js', 'export const home = 1')
    await writeFixture('.output/public/_nuxt/shared.js', 'export const shared = 1')
    await writeFixture('.output/public/_nuxt/entry.AAAA.css', css)
    await writeFixture('.output/server/chunks/virtual/precomputed.mjs', `export default ${JSON.stringify({
        entrypoints: ['entry.AAAA.js'],
        modules: { 'entry.AAAA.js': { file: 'entry.AAAA.js' } },
        dependencies: { 'entry.AAAA.js': { preload: { 'page-home.js': { file: 'page-home.js' } } } },
    })}\n`)
}

const repoRoot = process.cwd()

describe('check-bundle-budget main（fixture 产物）', () => {
    let directory: string
    let originalArgv: string[]
    let originalExitCode: string | number | null | undefined
    let infoSpy: ReturnType<typeof vi.spyOn>
    let warnSpy: ReturnType<typeof vi.spyOn>

    beforeEach(async () => {
        // 产物必须落在仓库根内：vitest 的模块加载器无法从 /tmp 动态 import 虚拟 manifest。
        directory = await mkdtemp(join(repoRoot, '.tmp-bundle-budget-'))
        originalArgv = process.argv
        originalExitCode = process.exitCode
        process.exitCode = undefined
        process.chdir(directory)
        infoSpy = vi.spyOn(console, 'info').mockImplementation(() => undefined)
        warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    })

    afterEach(async () => {
        process.argv = originalArgv
        process.exitCode = originalExitCode
        infoSpy.mockRestore()
        warnSpy.mockRestore()
        process.chdir(resolve(directory, '..'))
        await rm(directory, { force: true, recursive: true })
    })

    it('解析产物并落盘报告，预算内不置失败码', async () => {
        await createNuxtFixture()
        process.argv = ['node', 'check-bundle-budget.mjs', '--mode=error', '--output=report.json', '--baseline=missing.json']

        await main()

        const report = JSON.parse(await readFile(join(directory, 'report.json'), 'utf8'))
        expect(report.metrics.coreEntryJsGzipBytes).toBeGreaterThan(0)
        expect(report.metrics.entryCalculation.strategy).toBe('manifest-entry-preload')
        expect(report.checks.some((check: { key: string }) => check.key === 'maxSharedChunkJsGzipBytes')).toBe(true)
        expect(process.exitCode ?? 0).toBe(0)
    })

    it('关键 CSS 超预算时 mode=error 直接退出', async () => {
        await createNuxtFixture({ entryCssBytes: 20_000 })
        process.argv = ['node', 'check-bundle-budget.mjs', '--mode=error', '--output=report.json', '--baseline=missing.json']
        const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
            throw new Error(`EXIT:${code ?? 0}`)
        }) as never)

        await expect(main()).rejects.toThrow('EXIT:1')

        exitSpy.mockRestore()
    })

    it('缺少 .output 产物时给出可操作的报错', async () => {
        process.argv = ['node', 'check-bundle-budget.mjs', '--mode=warn']

        await expect(main()).rejects.toThrow(/Cannot find \.output\/public\/_nuxt/)
    })
})
