import { toProviderUserId } from './user-id'
import { stripTrailingSlash } from '@/utils/shared/url'
import type { AIConfig, AIChatOptions, AIChatResponse, AIProvider } from '@/types/ai'

interface AnthropicContentBlock {
    type?: string
    text?: string
}

interface AnthropicUsage {
    input_tokens?: number
    output_tokens?: number
}

interface AnthropicMessageResponse {
    content?: AnthropicContentBlock[]
    model?: string
    usage?: AnthropicUsage
}

interface AnthropicErrorLike {
    statusCode?: number
    response?: { status?: number }
    data?: { error?: { message?: string } }
    message?: string
}

export class AnthropicProvider implements AIProvider {
    name = 'anthropic'
    private config: AIConfig

    constructor(config: AIConfig) {
        this.config = config
        if (config.provider) {
            this.name = config.provider
        }
    }

    async chat(options: AIChatOptions): Promise<AIChatResponse> {
        const endpoint = this.config.endpoint || 'https://api.anthropic.com/v1'
        const baseUrl = stripTrailingSlash(endpoint)
        const providerUserId = toProviderUserId(options.userId)

        try {
            const response = await $fetch<AnthropicMessageResponse>(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': this.config.apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json',
                },
                signal: options.signal,
                body: {
                    model: options.model || this.config.model,
                    messages: options.messages.filter((m) => m.role !== 'system'),
                    system: options.messages.find((m) => m.role === 'system')?.content,
                    max_tokens: options.maxTokens ?? this.config.maxTokens,
                    temperature: options.temperature ?? this.config.temperature,
                    stream: options.stream ?? false,
                    ...(providerUserId
                        ? { metadata: { user_id: providerUserId } }
                        : {}),
                },
            })

            // Anthropic response format differs from OpenAI
            // content is an array of blocks
            const content = (response.content ?? [])
                .filter((block) => block.type === 'text')
                .map((block) => block.text ?? '')
                .join('\n')

            return {
                content,
                model: response.model ?? (options.model || this.config.model),
                usage: response.usage
                    ? {
                        promptTokens: Number(response.usage.input_tokens),
                        completionTokens: Number(response.usage.output_tokens),
                        totalTokens: Number(response.usage.input_tokens) + Number(response.usage.output_tokens),
                    }
                    : undefined,
                raw: response,
            }
        } catch (error: unknown) {
            const failure = (error ?? {}) as AnthropicErrorLike
            const status = failure.statusCode || failure.response?.status || 500
            const message = failure.data?.error?.message || failure.message || 'Anthropic API request failed'

            throw createError({
                statusCode: status,
                message: `Anthropic Error: ${message}`,
            })
        }
    }

    async check(): Promise<boolean> {
        const endpoint = this.config.endpoint || 'https://api.anthropic.com/v1'
        const baseUrl = stripTrailingSlash(endpoint)

        try {
            await $fetch(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': this.config.apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json',
                },
                body: {
                    model: this.config.model,
                    messages: [{ role: 'user', content: 'hi' }],
                    max_tokens: 1,
                },
            })
            return true
        } catch {
            return false
        }
    }
}
