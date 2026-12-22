import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'

/**
 * 回归守卫：GHSA-wp8c-jm64-5g84 / CVE-2026-133245（parse5 >=7.0.0 <8.1.1）。
 *
 * parse5 7.0.0–8.1.0 的 `Preprocessor#_processSurrogate` 未收窄相邻低代理对：
 * 输入 `U+DC00 U+DC00` 会解出越界码点 0x110000，在 `parse` / `parseFragment` /
 * 流式解析路径抛出 RangeError。momei 生产依赖链（mjml → mjml-core → cheerio）
 * 曾解析到 parse5 7.3.0，现经 pnpm-workspace.yaml 定向 override 抬到 8.1.1。
 * 这里从生产链实物解析包并直接喂入畸形代理对，钉住「不抛错、不挂起」的运行时行为。
 */

interface Parse5Like {
    parse: (html: string) => unknown
    parseFragment: (context: unknown, html: string) => unknown
}

interface CheerioLike {
    load: (html: string) => { html: () => string }
}

interface ProductionChain {
    cheerio: CheerioLike
    parse5: Parse5Like
}

function resolveFromProductionChain(): ProductionChain {
    const rootReq = createRequire(import.meta.url)
    const mjmlEntry = rootReq.resolve('mjml')
    const mjmlReq = createRequire(mjmlEntry)
    const mjmlCoreEntry = mjmlReq.resolve('mjml-core')
    const coreReq = createRequire(mjmlCoreEntry)
    const cheerioEntry = coreReq.resolve('cheerio')
    const cheerioReq = createRequire(cheerioEntry)
    return {
        cheerio: coreReq('cheerio') as CheerioLike,
        parse5: cheerioReq('parse5') as Parse5Like,
    }
}

const MALFORMED_PAYLOAD = '<p>\uDC00\uDC00</p>'

describe('parse5 畸形低代理对 DoS 回归（GHSA-wp8c-jm64-5g84）', () => {
    it('生产链解析到的 parse5 对连续低代理对不抛错、不挂起', () => {
        const { parse5 } = resolveFromProductionChain()

        expect(() => parse5.parse(MALFORMED_PAYLOAD)).not.toThrow()
        expect(() => parse5.parseFragment(null, MALFORMED_PAYLOAD)).not.toThrow()
        expect(() => parse5.parse(MALFORMED_PAYLOAD.repeat(200))).not.toThrow()
    })

    it('cheerio 包装路径接受畸形代理对输入而不抛错', () => {
        const { cheerio } = resolveFromProductionChain()
        const $ = cheerio.load(`<div>异常代理对 \uDC00\uDC00 测试</div>`)

        expect($.html()).toContain('异常代理对')
    })
})
