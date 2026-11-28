import { stripTrailingSlash } from '@/utils/shared/url'
import type { AIConfig, AIChatOptions, AIChatResponse, AIProvider, AIImageOptions, AIImageResponse, AIChatMessage } from '@/types/ai'


export interface GeminiConfig extends AIConfig {
    // 这里可以添加任何 Gemini 特有的配置项
    // 例如：projectId, location, etc. 但目前 Gemini API 主要通过 endpoint 和 apiKey 配置
    /**
     * 部分代理平台可能会要求添加一个额外的 API Token 放在 Authorization 用于鉴权
     */
    apiToken?: string
}

interface GeminiUsageMetadata {
    promptTokenCount?: number
    candidatesTokenCount?: number
    totalTokenCount?: number
}

interface GeminiInlineData {
    data?: string
    mimeType?: string
    mime_type?: string
}

interface GeminiPart {
    text?: string
    inlineData?: GeminiInlineData
    inline_data?: GeminiInlineData
    imageUri?: string
    image_uri?: string
}

interface GeminiCandidate {
    content?: { parts?: GeminiPart[] }
    finishReason?: string
}

interface GeminiGeneratedImage {
    bytesBase64Encoded?: string
    imageUri?: string
}

interface GeminiApiResponse {
    candidates?: GeminiCandidate[]
    generatedImages?: GeminiGeneratedImage[]
    modelVersion?: string
    usageMetadata?: GeminiUsageMetadata
}

interface GeminiErrorLike {
    statusCode?: number
    response?: { status?: number }
    data?: { error?: { message?: string } }
    message?: string
}

/**
 * Gemini Provider 实现
 * 支持聊天 (generateContent) 和 图像生成 (generateImage)
 */
export class GeminiProvider implements AIProvider {
    name = 'gemini'
    private config: GeminiConfig

    private buildImageGenerationContext(options: AIImageOptions) {
        const endpoint = this.config.endpoint || 'https://generativelanguage.googleapis.com'

        return {
            baseUrl: stripTrailingSlash(endpoint),
            model: options.model || this.config.model || 'imagen-3.0-generate-001',
            apiKey: this.config.apiKey,
            apiToken: this.config.apiToken,
        }
    }

    constructor(config: GeminiConfig) {
        this.config = config
    }

    async chat(options: AIChatOptions): Promise<AIChatResponse> {
        const endpoint = this.config.endpoint || 'https://generativelanguage.googleapis.com'
        const baseUrl = stripTrailingSlash(endpoint)
        const model = options.model || this.config.model || 'gemini-1.5-flash'
        const apiKey = this.config.apiKey
        const apiToken = this.config.apiToken
        try {
            const systemMessages = options.messages.filter((msg: AIChatMessage) => msg.role === 'system')
            const conversationMessages = options.messages.filter((msg: AIChatMessage) => msg.role !== 'system')

            const contents = conversationMessages.map((msg: AIChatMessage) => ({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }],
            }))

            const systemInstruction = systemMessages.length > 0
                ? {
                    parts: [{
                        text: systemMessages.map((message) => message.content).join('\n'),
                    }],
                }
                : undefined

            const response = await $fetch<GeminiApiResponse>(`${baseUrl}/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 如果有额外的 API Token，添加到 Authorization
                    ...(apiToken ? { Authorization: `Bearer ${apiToken}` } : {}),
                },
                signal: options.signal,
                body: {
                    ...(systemInstruction ? { systemInstruction } : {}),
                    contents,
                    generationConfig: {
                        temperature: options.temperature ?? this.config.temperature,
                        maxOutputTokens: options.maxTokens ?? this.config.maxTokens,
                    },
                },
            })

            const candidate = response.candidates?.[0]
            const content = candidate?.content?.parts?.[0]?.text || ''

            return {
                content,
                model: response.modelVersion || model,
                usage: response.usageMetadata
                    ? {
                        promptTokens: response.usageMetadata.promptTokenCount ?? 0,
                        completionTokens: response.usageMetadata.candidatesTokenCount ?? 0,
                        totalTokens: response.usageMetadata.totalTokenCount ?? 0,
                    }
                    : undefined,
                raw: response,
            }
        } catch (error: unknown) {
            const failure = (error ?? {}) as GeminiErrorLike
            const status = failure.statusCode || failure.response?.status || 500
            const message = failure.data?.error?.message || failure.message || 'Gemini API request failed'

            throw createError({
                statusCode: status,
                message: `Gemini Error: ${message}`,
            })
        }
    }

    async generateImage(options: AIImageOptions): Promise<AIImageResponse> {
        const context = this.buildImageGenerationContext(options)

        const n = options.n || 1
        const useGenerateContentApi = this.shouldUseGenerateContentForImage(context.model)

        // If n > 1 and it's a Gemini model using generateContent, execute multiple requests in parallel.
        // Many Gemini models for IMAGE modality only support candidateCount = 1.
        if (n > 1 && useGenerateContentApi) {
            const tasks = Array.from({ length: n }).map(() => this.executeSingleImageGeneration({
                ...context,
                useGenerateContentApi,
                options: { ...options, n: 1 },
            }))
            const results = await Promise.all(tasks)

            const usageAcc = { promptTokens: 0, completionTokens: 0, totalTokens: 0 }
            return {
                images: results.flatMap((r) => r.images),
                model: context.model,
                usage: results.reduce((acc, r) => {
                    if (r.usage) {
                        acc.promptTokens += r.usage.promptTokens || 0
                        acc.completionTokens += r.usage.completionTokens || 0
                        acc.totalTokens += r.usage.totalTokens || 0
                    }
                    return acc
                }, usageAcc),
                raw: results.map((r) => r.raw),
            }
        }

        return this.executeSingleImageGeneration({
            ...context,
            useGenerateContentApi,
            options,
        })
    }

    private async executeSingleImageGeneration({
        baseUrl,
        model,
        apiKey,
        apiToken,
        useGenerateContentApi,
        options,
    }: {
        baseUrl: string
        model: string
        apiKey: string
        apiToken?: string
        useGenerateContentApi: boolean
        options: AIImageOptions
    }): Promise<AIImageResponse> {
        try {
            const response = await $fetch<GeminiApiResponse>(
                `${baseUrl}/v1beta/models/${model}:${useGenerateContentApi ? 'generateContent' : 'generateImage'}?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        // 如果有额外的 API Token，添加到 Authorization
                        ...(apiToken ? { Authorization: `Bearer ${apiToken}` } : {}),
                    },
                    body: useGenerateContentApi
                        ? {
                            contents: [
                                {
                                    role: 'user',
                                    parts: [{ text: options.prompt }],
                                },
                            ],
                            generationConfig: {
                                responseModalities: ['IMAGE'],
                                // Note: We avoid candidateCount here to prevent "Multiple candidates is not enabled for this model" errors
                                imageConfig: {
                                    aspectRatio: this.mapAspectRatio(options.aspectRatio || '1:1'),
                                    imageSize: this.mapImageSize(options.size || '1K'),
                                },
                            },
                        }
                        : {
                            prompt: {
                                text: options.prompt,
                            },
                            imageGenerationParams: {
                                numberOfImages: options.n || 1,
                                aspectRatio: this.mapAspectRatio(options.aspectRatio || '1:1'),
                                addWatermark: false,
                            },
                            safetySettings: [
                                {
                                    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                                    threshold: 'BLOCK_LOW_AND_ABOVE',
                                },
                                {
                                    category: 'HARM_CATEGORY_HATE_SPEECH',
                                    threshold: 'BLOCK_LOW_AND_ABOVE',
                                },
                                {
                                    category: 'HARM_CATEGORY_HARASSMENT',
                                    threshold: 'BLOCK_LOW_AND_ABOVE',
                                },
                                {
                                    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                                    threshold: 'BLOCK_LOW_AND_ABOVE',
                                },
                            ],
                        },
                },
            )

            const imageUrls = this.extractImageUrlsFromResponse(response)
            if (imageUrls.length === 0) {
                const candidate = response.candidates?.[0]
                if (candidate?.finishReason === 'SAFETY') {
                    throw createError({
                        statusCode: 400,
                        message: 'Gemini Image Error: Image generation blocked by safety filters.',
                    })
                }
                throw new Error('No images generated by Gemini')
            }

            return {
                images: imageUrls.map((url) => ({ url })),
                model,
                usage: response.usageMetadata
                    ? {
                        promptTokens: response.usageMetadata.promptTokenCount ?? 0,
                        completionTokens: response.usageMetadata.candidatesTokenCount ?? 0,
                        totalTokens: response.usageMetadata.totalTokenCount ?? 0,
                    }
                    : undefined,
                raw: response,
            }
        } catch (error: unknown) {
            const failure = (error ?? {}) as GeminiErrorLike
            const status = failure.statusCode || failure.response?.status || 500
            const message = failure.data?.error?.message || failure.message || 'Gemini Image API request failed'

            throw createError({
                statusCode: status,
                message: `Gemini Image Error: ${message}`,
            })
        }
    }

    private mapAspectRatio(ratio: string): string {
        // Gemini 支持多种宽高比，确保大小写和格式正确
        const validRatios = [
            '1:1', '1:4', '1:8', '2:3', '3:2', '3:4', '4:1', '4:3', '4:5', '5:4', '8:1', '9:16', '16:9', '21:9',
        ]
        const normalized = ratio.replace(/\s+/g, '')
        return validRatios.includes(normalized) ? normalized : '1:1'
    }

    private mapImageSize(size: string): string {
        // Gemini 3 支持的可选分辨率标识符 (大写 K)
        const validSizes = ['512px', '1K', '2K', '4K']
        const upperSize = size.toUpperCase()

        if (validSizes.includes(upperSize)) {
            return upperSize
        }

        // 处理形如 '1024x1024' 的传统格式，尝试映射到 1K 等
        if (size.includes('1024')) {
            return '1K'
        }
        if (size.includes('2048')) {
            return '2K'
        }
        if (size.includes('4096')) {
            return '4K'
        }
        if (size.includes('512')) {
            return '512px'
        }

        return '1K' // 默认 1K
    }

    private shouldUseGenerateContentForImage(model: string): boolean {
        // 只有 imagen 系列使用 generateImage，Gemini 3 系列使用 generateContent
        const m = model.toLowerCase()
        return m.includes('gemini') || !m.startsWith('imagen')
    }

    private extractImageUrlsFromResponse(response: GeminiApiResponse): string[] {
        const urls: string[] = []

        // Extract from candidates (Gemini 3 support multiple candidates)
        if (Array.isArray(response?.candidates)) {
            response.candidates.forEach((candidate) => {
                const parts = candidate?.content?.parts
                if (Array.isArray(parts)) {
                    parts.forEach((part) => {
                        const inlineData = part?.inlineData || part?.inline_data
                        const base64Data = inlineData?.data
                        if (typeof base64Data === 'string' && base64Data.length > 0) {
                            const mimeType = inlineData?.mimeType || inlineData?.mime_type || 'image/png'
                            urls.push(`data:${mimeType};base64,${base64Data}`)
                        }

                        const imageUri = part?.imageUri || part?.image_uri
                        if (typeof imageUri === 'string' && imageUri.length > 0) {
                            urls.push(imageUri)
                        }
                    })
                }
            })
        }

        // Handle Imagen older style response which might have generatedImages field
        if (Array.isArray(response?.generatedImages) && response.generatedImages.length > 0) {
            response.generatedImages.forEach((img) => {
                const base64Data = img?.bytesBase64Encoded
                if (typeof base64Data === 'string' && base64Data.length > 0) {
                    urls.push(`data:image/png;base64,${base64Data}`)
                }
                const imageUri = img?.imageUri
                if (typeof imageUri === 'string' && imageUri.length > 0) {
                    urls.push(imageUri)
                }
            })
        }

        return urls.filter((url: string) => url.length > 0)
    }

    async check?(): Promise<boolean> {
        // Simple connectivity check (list models)
        const endpoint = this.config.endpoint || 'https://generativelanguage.googleapis.com'
        const baseUrl = stripTrailingSlash(endpoint)
        try {
            await $fetch(`${baseUrl}/v1beta/models?key=${this.config.apiKey}`)
            return true
        } catch {
            return false
        }
    }
}
