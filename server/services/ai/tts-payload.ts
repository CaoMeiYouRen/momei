import type { TTSOptions } from '@/types/ai'

/** TTS 任务 payload 的持久化形态（可能来自历史任务，字段全部可选）。 */
export interface TTSTaskPayload {
    [key: string]: unknown
    postId?: string
    options?: TTSOptions
    mode?: 'speech' | 'podcast'
    voice?: string
    language?: string
    translationId?: string | null
    text?: string
    script?: string
}

/**
 * TTS 任务模式解析（历史优先级：payload.mode → task.mode → payload.options.mode → 'speech'）。
 *
 * 归一化只发生在最后一步：非 `'podcast'` 的历史脏值（如 `'podcast-v2'`、`'tts'`）一律按 `'speech'` 处理；
 * 旧实现会把任意字符串透传给 provider。该归一化已登记为行为变更。
 */
export function resolveTtsTaskMode(
    payload: Pick<TTSTaskPayload, 'options'> & { mode?: string | null },
    taskMode?: string | null,
): 'speech' | 'podcast' {
    const requestedMode = payload.mode || taskMode || payload.options?.mode || 'speech'

    return requestedMode === 'podcast' ? 'podcast' : 'speech'
}
