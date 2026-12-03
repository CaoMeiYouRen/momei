import { afterEach, describe, expect, it, vi } from 'vitest'
import { AnthropicProvider } from './anthropic-provider'
import type { AIConfig } from '@/types/ai'

const fetchMock = vi.hoisted(() => vi.fn())

vi.mock('#build/fetch', () => ({ $fetch: fetchMock }))

function createConfig(overrides: Partial<AIConfig> = {}): AIConfig {
    return {
        provider: 'anthropic',
        apiKey: 'key',
        model: 'claude-test',
        endpoint: 'https://api.example.com/v1/',
        maxTokens: 128,
        temperature: 0.2,
        ...overrides,
    } as AIConfig
}

afterEach(() => {
    fetchMock.mockReset()
})

describe('AnthropicProvider', () => {
    it('maps text blocks, model and usage from a successful response', async () => {
        fetchMock.mockResolvedValueOnce({
            content: [
                { type: 'text', text: 'Hello' },
                { type: 'tool_use' },
                { type: 'text', text: 'World' },
            ],
            model: 'claude-response',
            usage: { input_tokens: 3, output_tokens: 5 },
        })

        const provider = new AnthropicProvider(createConfig())
        const result = await provider.chat({ messages: [{ role: 'user', content: 'hi' }] })

        expect(result.content).toBe('Hello\nWorld')
        expect(result.model).toBe('claude-response')
        expect(result.usage).toEqual({ promptTokens: 3, completionTokens: 5, totalTokens: 8 })
        expect(fetchMock).toHaveBeenCalledWith('https://api.example.com/v1/messages', expect.anything())
    })

    it('passes system message, metadata and stream options', async () => {
        fetchMock.mockResolvedValueOnce({ content: [], model: 'claude-test' })
        const provider = new AnthropicProvider(createConfig({ endpoint: undefined }))

        await provider.chat({
            userId: 'user-1',
            messages: [
                { role: 'system', content: 'be nice' },
                { role: 'user', content: 'hi' },
            ],
            maxTokens: 10,
            temperature: 0,
            stream: true,
        })

        const [, init] = fetchMock.mock.calls[0] as [string, { body: Record<string, unknown> }]
        expect(init.body.messages).toEqual([{ role: 'user', content: 'hi' }])
        expect(init.body.system).toBe('be nice')
        expect(init.body.max_tokens).toBe(10)
        expect(init.body.temperature).toBe(0)
        expect(init.body.stream).toBe(true)
        expect(init.body.metadata).toEqual({ user_id: expect.any(String) })
    })

    it('wraps API errors with upstream message and status', async () => {
        fetchMock.mockRejectedValueOnce({
            statusCode: 429,
            data: { error: { message: 'rate limited' } },
        })
        const provider = new AnthropicProvider(createConfig())

        await expect(provider.chat({ messages: [] })).rejects.toMatchObject({
            statusCode: 429,
            message: 'Anthropic Error: rate limited',
        })
    })

    it('falls back to response status and default message', async () => {
        fetchMock.mockRejectedValueOnce({ response: { status: 503 } })
        const provider = new AnthropicProvider(createConfig())

        await expect(provider.chat({ messages: [] })).rejects.toMatchObject({
            statusCode: 503,
            message: 'Anthropic Error: Anthropic API request failed',
        })
    })

    it('returns true / false from check()', async () => {
        fetchMock.mockResolvedValueOnce({})
        const provider = new AnthropicProvider(createConfig())

        await expect(provider.check()).resolves.toBe(true)

        fetchMock.mockRejectedValueOnce(new Error('down'))
        await expect(provider.check()).resolves.toBe(false)
    })
})
