import { stripTrailingSlash } from '@/utils/shared/url'
import type { AIProvider, TranscribeOptions, TranscribeResponse } from '@/types/ai'

interface SiliconFlowAsrResponse {
    text?: string
    duration?: number
}

interface SiliconFlowErrorLike {
    statusCode?: number
    response?: { status?: number }
    data?: { error?: { message?: string } }
    message?: string
}

export class SiliconFlowASRProvider implements Partial<AIProvider> {
    name = 'siliconflow'
    private apiKey: string
    private endpoint: string
    public model: string

    constructor(apiKey: string, endpoint = 'https://api.siliconflow.cn/v1', model = 'FunAudioLLM/SenseVoiceSmall') {
        this.apiKey = apiKey
        this.endpoint = stripTrailingSlash(endpoint)
        this.model = model
    }

    async transcribe(options: TranscribeOptions): Promise<TranscribeResponse> {
        const formData = new FormData()

        // Normalize language for SiliconFlow (expects 2-letter codes for most part)
        let normalizedLang = options.language
        if (normalizedLang) {
            const parts = normalizedLang.split(/[-_]/)
            normalizedLang = parts[0]?.toLowerCase() || normalizedLang
        }

        // Create a Blob from the Buffer
        // Important: Buffer needs to be converted to Uint8Array for Blob in some environments
        const uint8Array = new Uint8Array(options.audioBuffer)
        const blob = new Blob([uint8Array], { type: options.mimeType })
        formData.append('file', blob, options.fileName)
        formData.append('model', options.model || this.model)

        if (normalizedLang) {
            formData.append('language', normalizedLang)
        }
        if (options.prompt) {
            formData.append('prompt', options.prompt)
        }

        try {
            const response = await $fetch<SiliconFlowAsrResponse>(`${this.endpoint}/audio/transcriptions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${this.apiKey}`,
                },
                body: formData,
            })

            return {
                text: response.text ?? '',
                language: normalizedLang || 'auto',
                duration: response.duration ?? 0,
                confidence: 1.0,
                usage: {
                    audioSeconds: response.duration ?? 0,
                },
            }
        } catch (error: unknown) {
            const failure = (error ?? {}) as SiliconFlowErrorLike
            const status = failure.statusCode || failure.response?.status || 500
            const message = failure.data?.error?.message || failure.message || 'SiliconFlow ASR request failed'
            const detail = failure.data ? JSON.stringify(failure.data) : ''

            console.error('[ASR-SiliconFlow] Error Response:', detail)

            throw createError({
                statusCode: status,
                message: `SiliconFlow Error: ${message}${detail ? ` - ${detail}` : ''}`,
            })
        }
    }
}
