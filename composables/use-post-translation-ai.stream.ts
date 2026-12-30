export type TranslationStreamFallbackMode = 'direct' | 'task'

export interface TranslationStreamChunk {
    content?: string
    chunk?: string
    delta?: string
    chunkIndex?: number
    totalChunks?: number
    isChunkComplete?: boolean
}

interface TranslationStreamErrorPayload {
    message?: string
    statusMessage?: string
    data?: {
        fallbackMode?: TranslationStreamFallbackMode
    }
}

interface TranslationStreamFailure {
    message: string
    fallbackMode: TranslationStreamFallbackMode | null
}

export class TranslationStreamFallbackError extends Error {
    fallbackMode: TranslationStreamFallbackMode

    constructor(message: string, fallbackMode: TranslationStreamFallbackMode) {
        super(message)
        this.name = 'TranslationStreamFallbackError'
        this.fallbackMode = fallbackMode
    }
}

export function isTranslationStreamFallbackError(error: unknown): error is TranslationStreamFallbackError {
    return error instanceof TranslationStreamFallbackError
}

/**
 * 从失败的翻译流响应中提取错误信息：优先解析 JSON 的 message/statusMessage 与 fallbackMode，
 * 文本为空时采用调用方兜底文案，非 JSON 响应按原文透传。
 */
export async function extractTranslationStreamFailure(response: Response, fallbackMessage: string): Promise<TranslationStreamFailure> {
    const responseText = await response.text().catch(() => '')
    if (!responseText) {
        return {
            message: fallbackMessage,
            fallbackMode: null,
        }
    }

    try {
        const parsed = JSON.parse(responseText) as TranslationStreamErrorPayload
        return {
            message: parsed.message || parsed.statusMessage || responseText,
            fallbackMode: parsed.data?.fallbackMode || null,
        }
    } catch {
        return {
            message: responseText,
            fallbackMode: null,
        }
    }
}

export function normalizeTranslationStreamChunk(payload: unknown): TranslationStreamChunk {
    if (typeof payload === 'string') {
        return { content: payload }
    }

    if (payload && typeof payload === 'object') {
        return payload
    }

    return {}
}

type ResolveTranslationChunkContentReturn = ReturnType<typeof createResolveTranslationChunkContent>

function createResolveTranslationChunkContent(currentContent: string, chunk: TranslationStreamChunk) {
    if (typeof chunk.content === 'string' && chunk.content.length > 0) {
        return chunk.content
    }

    if (typeof chunk.chunk === 'string' && chunk.chunk.length > 0) {
        return chunk.chunk
    }

    if (typeof chunk.delta === 'string' && chunk.delta.length > 0) {
        return `${currentContent}${chunk.delta}`
    }

    return currentContent
}

export function resolveTranslationChunkContent(...args: Parameters<typeof createResolveTranslationChunkContent>): ResolveTranslationChunkContentReturn {
    return createResolveTranslationChunkContent(...args)
}


type ParseTranslationSSEBlockReturn = ReturnType<typeof createParseTranslationSSEBlock>

async function createParseTranslationSSEBlock(
    block: string,
    onChunk: (chunk: TranslationStreamChunk) => Promise<void> | void,
    toErrorMessage: (payload: unknown) => string,
) {
    const lines = block
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)

    if (lines.length === 0) {
        return false
    }

    let eventName = 'message'
    const dataLines: string[] = []

    for (const line of lines) {
        if (line.startsWith('event:')) {
            eventName = line.slice(6).trim() || 'message'
            continue
        }

        if (line.startsWith('data:')) {
            dataLines.push(line.slice(5).trim())
        }
    }

    if (eventName === 'end') {
        return true
    }

    const rawData = dataLines.join('\n')
    if (!rawData) {
        return false
    }

    let payload: unknown = rawData
    try {
        payload = JSON.parse(rawData)
    } catch {
        payload = rawData
    }

    if (eventName === 'error') {
        throw new Error(toErrorMessage(payload))
    }

    await onChunk(normalizeTranslationStreamChunk(payload))
    return false
}

export function parseTranslationSSEBlock(...args: Parameters<typeof createParseTranslationSSEBlock>): ParseTranslationSSEBlockReturn {
    return createParseTranslationSSEBlock(...args)
}


type ReadTranslationStreamReturn = ReturnType<typeof createReadTranslationStream>

async function createReadTranslationStream(
    payload: {
        content: string
        targetLanguage: string
        sourceLanguage: string
        field: string
    },
    signal: AbortSignal,
    onChunk: (chunk: TranslationStreamChunk) => Promise<void> | void,
    options: {
        fallbackMessage: string
        toErrorMessage: (payload: unknown) => string
    },
) {
    const response = await fetch('/api/ai/translate.stream', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream',
        },
        body: JSON.stringify({
            content: payload.content,
            targetLanguage: payload.targetLanguage,
            sourceLanguage: payload.sourceLanguage,
            field: payload.field,
        }),
        signal,
    })

    if (!response.ok) {
        const failure = await extractTranslationStreamFailure(response, options.fallbackMessage)
        if (failure.fallbackMode) {
            throw new TranslationStreamFallbackError(failure.message, failure.fallbackMode)
        }

        throw new Error(failure.message)
    }

    if (!response.body) {
        throw new Error(options.fallbackMessage)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    for (;;) {
        const { value, done } = await reader.read()
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done })

        const blocks = buffer.split(/\r?\n\r?\n/)
        buffer = blocks.pop() || ''

        for (const block of blocks) {
            const shouldEnd = await parseTranslationSSEBlock(block, onChunk, options.toErrorMessage)
            if (shouldEnd) {
                return
            }
        }

        if (done) {
            break
        }
    }

    if (buffer.trim()) {
        await parseTranslationSSEBlock(buffer, onChunk, options.toErrorMessage)
    }
}

export function readTranslationStream(...args: Parameters<typeof createReadTranslationStream>): ReadTranslationStreamReturn {
    return createReadTranslationStream(...args)
}

