import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockFetch } = vi.hoisted(() => ({
    mockFetch: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: mockFetch }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: mockFetch }))
vi.mock('@/utils/shared/url', () => ({
    stripTrailingSlash: (s: string) => s.replace(/\/+$/, ''),
}))

import { GeminiProvider } from './gemini-provider'

function firstFetchCall() {
    const call = mockFetch.mock.calls[0]
    if (!call) {
        throw new Error('expected $fetch to be called')
    }

    return call
}

function createProvider(overrides: Record<string, unknown> = {}) {
    return new GeminiProvider({
        enabled: true,
        provider: 'gemini' as never,
        apiKey: 'test-key',
        model: 'gemini-1.5-flash',
        ...overrides,
    })
}

describe('GeminiProvider', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('exposes the gemini provider name', () => {
        expect(createProvider().name).toBe('gemini')
    })

    describe('chat', () => {
        it('maps assistant role to model and joins system messages into systemInstruction', async () => {
            mockFetch.mockResolvedValueOnce({
                candidates: [{ content: { parts: [{ text: 'hello back' }] } }],
                modelVersion: 'gemini-1.5-flash-002',
                usageMetadata: { promptTokenCount: 7, candidatesTokenCount: 3, totalTokenCount: 10 },
            })

            const provider = createProvider({ apiToken: 'proxy-token', temperature: 0.2, maxTokens: 256 })
            const result = await provider.chat({
                messages: [
                    { role: 'system', content: '你是编辑助手' },
                    { role: 'system', content: '保持简洁' },
                    { role: 'user', content: '写一句话' },
                    { role: 'assistant', content: '好的' },
                ],
            })

            expect(result.content).toBe('hello back')
            expect(result.model).toBe('gemini-1.5-flash-002')
            expect(result.usage).toEqual({ promptTokens: 7, completionTokens: 3, totalTokens: 10 })

            const [url, init] = firstFetchCall()
            expect(url).toContain('/v1beta/models/gemini-1.5-flash:generateContent?key=test-key')
            expect(init.headers.Authorization).toBe('Bearer proxy-token')
            expect(init.body.systemInstruction.parts[0].text).toBe('你是编辑助手\n保持简洁')
            expect(init.body.contents).toEqual([
                { role: 'user', parts: [{ text: '写一句话' }] },
                { role: 'model', parts: [{ text: '好的' }] },
            ])
            expect(init.body.generationConfig).toEqual({ temperature: 0.2, maxOutputTokens: 256 })
        })

        it('omits systemInstruction, usage and Authorization when not provided', async () => {
            mockFetch.mockResolvedValueOnce({ candidates: [] })

            const result = await createProvider().chat({
                messages: [{ role: 'user', content: 'hi' }],
                model: 'gemini-2.0-flash',
                temperature: 0.9,
            })

            expect(result.content).toBe('')
            expect(result.model).toBe('gemini-2.0-flash')
            expect(result.usage).toBeUndefined()

            const [url, init] = firstFetchCall()
            expect(url).toContain('/v1beta/models/gemini-2.0-flash:generateContent')
            expect(init.headers.Authorization).toBeUndefined()
            expect(init.body.systemInstruction).toBeUndefined()
            expect(init.body.generationConfig).toEqual({ temperature: 0.9, maxOutputTokens: undefined })
        })

        it('propagates upstream status and error message', async () => {
            mockFetch.mockRejectedValueOnce({
                statusCode: 429,
                data: { error: { message: 'Resource exhausted' } },
            })

            await expect(createProvider().chat({ messages: [{ role: 'user', content: 'x' }] }))
                .rejects.toMatchObject({
                    statusCode: 429,
                    message: 'Gemini Error: Resource exhausted',
                })
        })

        it('falls back to response.status, then 500, and a default message', async () => {
            mockFetch.mockRejectedValueOnce({ response: { status: 502 } })
            await expect(createProvider().chat({ messages: [{ role: 'user', content: 'x' }] }))
                .rejects.toMatchObject({ statusCode: 502, message: 'Gemini Error: Gemini API request failed' })

            mockFetch.mockRejectedValueOnce(null)
            await expect(createProvider().chat({ messages: [{ role: 'user', content: 'x' }] }))
                .rejects.toMatchObject({ statusCode: 500, message: 'Gemini Error: Gemini API request failed' })
        })
    })

    describe('generateImage', () => {
        it('uses generateContent for gemini models and decodes inline base64 images', async () => {
            mockFetch.mockResolvedValueOnce({
                candidates: [{
                    content: {
                        parts: [
                            { inlineData: { data: 'QUJD', mimeType: 'image/webp' } },
                            { imageUri: 'https://cdn.example/a.png' },
                        ],
                    },
                }],
                usageMetadata: { promptTokenCount: 2, candidatesTokenCount: 5, totalTokenCount: 7 },
            })

            const result = await createProvider().generateImage({
                prompt: '一只猫',
                aspectRatio: ' 16 : 9 ',
                size: '1024x1024',
            })

            expect(result.images).toEqual([
                { url: 'data:image/webp;base64,QUJD' },
                { url: 'https://cdn.example/a.png' },
            ])
            expect(result.usage).toEqual({ promptTokens: 2, completionTokens: 5, totalTokens: 7 })

            const [url, init] = firstFetchCall()
            expect(url).toContain('/v1beta/models/gemini-1.5-flash:generateContent?key=test-key')
            expect(init.body.generationConfig.imageConfig).toEqual({ aspectRatio: '16:9', imageSize: '1K' })
        })

        it('keeps imagen models on the generateImage endpoint with safety settings', async () => {
            mockFetch.mockResolvedValueOnce({
                generatedImages: [{ bytesBase64Encoded: 'WFla' }, { imageUri: 'https://cdn.example/b.png' }],
            })

            const result = await createProvider({ model: 'imagen-3.0-generate-001' }).generateImage({
                prompt: '风景',
                aspectRatio: '3:2',
                size: '2048',
                n: 1,
            })

            expect(result.images).toEqual([
                { url: 'data:image/png;base64,WFla' },
                { url: 'https://cdn.example/b.png' },
            ])
            expect(result.usage).toBeUndefined()

            const [url, init] = firstFetchCall()
            expect(url).toContain('/v1beta/models/imagen-3.0-generate-001:generateImage?key=test-key')
            expect(init.body.prompt).toEqual({ text: '风景' })
            expect(init.body.imageGenerationParams).toEqual({
                numberOfImages: 1,
                aspectRatio: '3:2',
                addWatermark: false,
            })
            expect(init.body.safetySettings).toHaveLength(4)
        })

        it('fans out n > 1 requests for gemini models and aggregates usage', async () => {
            mockFetch
                .mockResolvedValueOnce({
                    candidates: [{ content: { parts: [{ inline_data: { data: 'QQ==' } }] } }],
                    usageMetadata: { promptTokenCount: 1, candidatesTokenCount: 2, totalTokenCount: 3 },
                })
                .mockResolvedValueOnce({
                    candidates: [{ content: { parts: [{ inline_data: { data: 'Qg==' } }] } }],
                    usageMetadata: { promptTokenCount: 4, candidatesTokenCount: 5, totalTokenCount: 9 },
                })

            const result = await createProvider().generateImage({ prompt: 'two', n: 2 })

            expect(mockFetch).toHaveBeenCalledTimes(2)
            expect(result.images).toEqual([
                { url: 'data:image/png;base64,QQ==' },
                { url: 'data:image/png;base64,Qg==' },
            ])
            expect(result.usage).toEqual({ promptTokens: 5, completionTokens: 7, totalTokens: 12 })
            expect(result.raw).toHaveLength(2)
        })

        it('reports safety blocks as a 400 error', async () => {
            mockFetch.mockResolvedValueOnce({ candidates: [{ finishReason: 'SAFETY' }] })

            // 安全拦截在 try 内抛出后会被统一错误处理再包一层前缀，这里按现状锁定状态码与可辨识文案
            await expect(createProvider().generateImage({ prompt: 'blocked' }))
                .rejects.toMatchObject({ statusCode: 400, message: expect.stringContaining('blocked by safety filters') })
        })

        it('surfaces empty responses as a non-2xx error instead of returning silently', async () => {
            mockFetch.mockResolvedValueOnce({ candidates: [{ finishReason: 'STOP' }] })

            await expect(createProvider().generateImage({ prompt: 'empty' }))
                .rejects.toMatchObject({ statusCode: 500, message: 'Gemini Image Error: No images generated by Gemini' })
        })

        it('propagates upstream image errors with status and message', async () => {
            mockFetch.mockRejectedValueOnce({ statusCode: 403, data: { error: { message: 'permission denied' } } })

            await expect(createProvider().generateImage({ prompt: 'x' }))
                .rejects.toMatchObject({ statusCode: 403, message: 'Gemini Image Error: permission denied' })
        })

        it('normalizes unsupported aspect ratios and unknown sizes to defaults', async () => {
            mockFetch.mockResolvedValueOnce({
                candidates: [{ content: { parts: [{ imageUri: 'https://cdn.example/c.png' }] } }],
            })

            await createProvider().generateImage({ prompt: 'x', aspectRatio: '7:3', size: '999' })

            const [, init] = mockFetch.mock.calls[0]
            expect(init.body.generationConfig.imageConfig).toEqual({ aspectRatio: '1:1', imageSize: '1K' })
        })

        it('maps legacy pixel sizes and explicit K sizes', async () => {
            const cases = [
                ['4096x4096', '4K'],
                ['512x512', '512px'],
                ['2K', '2K'],
            ] as const

            for (const [size, expected] of cases) {
                mockFetch.mockResolvedValueOnce({
                    candidates: [{ content: { parts: [{ imageUri: `https://cdn.example/${expected}.png` }] } }],
                })

                await createProvider().generateImage({ prompt: 'x', size })

                const [, init] = mockFetch.mock.calls.at(-1) as [string, { body: { generationConfig: { imageConfig: { imageSize: string } } } }]
                expect(init.body.generationConfig.imageConfig.imageSize).toBe(expected)
            }
        })
    })

    describe('check', () => {
        it('returns true when the models endpoint responds', async () => {
            mockFetch.mockResolvedValueOnce({ models: [] })

            await expect(createProvider().check?.()).resolves.toBe(true)
            expect(mockFetch.mock.calls[0][0]).toContain('/v1beta/models?key=test-key')
        })

        it('returns false when the models endpoint fails', async () => {
            mockFetch.mockRejectedValueOnce(new Error('offline'))

            await expect(createProvider().check?.()).resolves.toBe(false)
        })
    })
})
