import { createError } from 'h3'

interface RequestTTSAudioStreamOptions {
    endpoint: string
    apiKey: string
    payload: Record<string, unknown>
    resolveErrorMessage: (errorData: Record<string, unknown>, fallback: string) => string
    noResponseBodyMessage: string
    requestFailedMessage: string
}

export async function requestTTSAudioStream(options: RequestTTSAudioStreamOptions): Promise<ReadableStream<Uint8Array>> {
    try {
        const response = await fetch(options.endpoint, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${options.apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(options.payload),
        })

        if (!response.ok) {
            const errorPayload: unknown = await response.json().catch(() => ({}))
            const errorData = typeof errorPayload === 'object' && errorPayload !== null
                ? errorPayload as Record<string, unknown>
                : {}
            throw createError({
                statusCode: response.status,
                message: options.resolveErrorMessage(errorData, response.statusText),
            })
        }

        if (!response.body) {
            throw createError({
                statusCode: 500,
                message: options.noResponseBodyMessage,
            })
        }

        return response.body
    } catch (e: unknown) {
        const error = e as { message?: string, statusCode?: number }
        throw createError({
            statusCode: error.statusCode || 500,
            message: error.message || options.requestFailedMessage,
        })
    }
}

/**
 * OpenAI 兼容 `/audio/speech` 的公共请求构造：两个 provider 只差额外负载与错误文案，
 * 避免逐行复制 endpoint / payload / 错误处理参数。
 */
export function requestCompatibleTTSAudioStream(options: {
    endpoint: string
    apiKey: string
    model: string
    text: string
    voice: string
    ttsOptions: { outputFormat?: string, speed?: number }
    extraPayload?: Record<string, unknown>
    resolveErrorMessage: (errorData: Record<string, unknown>, fallback: string) => string
    noResponseBodyMessage: string
    requestFailedMessage: string
}): Promise<ReadableStream<Uint8Array>> {
    return requestTTSAudioStream({
        endpoint: `${options.endpoint}/audio/speech`,
        apiKey: options.apiKey,
        payload: {
            model: options.model,
            input: options.text,
            voice: options.voice,
            response_format: options.ttsOptions.outputFormat || 'mp3',
            speed: options.ttsOptions.speed || 1.0,
            ...options.extraPayload,
        },
        resolveErrorMessage: options.resolveErrorMessage,
        noResponseBodyMessage: options.noResponseBodyMessage,
        requestFailedMessage: options.requestFailedMessage,
    })
}
