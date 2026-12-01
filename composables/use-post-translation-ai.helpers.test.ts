import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
    cancelActiveTranslation,
    canRetryTranslationField,
    createFieldProgressRecord,
    executeChunkTranslation,
    executeDirectTranslation,
    executeStreamingTranslation,
    finalizeTranslationField,
    initializeTranslationRun,
    isTextScope,
    isTranslationProgressTextField,
    markPendingTranslationFields,
    translateChunkViaStreamHelper,
    TRANSLATION_PIPELINE_SCOPE_ORDER,
    TEXT_TRANSLATION_SCOPE_ORDER,
    type TranslationRunContext,
} from './use-post-translation-ai.helpers'
import { readTranslationStream, resolveTranslationChunkContent } from '@/composables/use-post-translation-ai.stream'
import type { PostEditorData } from '@/types/post-editor'
import type {
    PostTranslationFieldProgress,
    PostTranslationProgress,
} from '@/types/post-translation'

const fetchMock = vi.hoisted(() => vi.fn())

vi.mock('vue-i18n', () => ({}))

vi.mock('@/composables/use-post-translation-ai.stream', () => ({
    readTranslationStream: vi.fn(),
    resolveTranslationChunkContent: vi.fn((previous: string, chunk: { content?: string }) => `${previous}${chunk.content ?? ''}`),
}))

vi.mock('@/utils/shared/content-processor', () => ({
    preserveMarkdownChunkBoundary: (_source: string, content: string) => `[boundary]${content}`,
}))

vi.mock('ofetch', () => ({ $fetch: fetchMock }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))

const t = ((key: string) => key) as never
const toErrorMessage = (error: unknown) => (error instanceof Error ? error.message : 'unknown')

function createRuntime(overrides: Partial<Record<string, unknown>> = {}) {
    return {
        sourceValue: 'source',
        sourceChunks: ['chunk-one', 'chunk-two'],
        translatedChunks: [],
        nextChunkIndex: 0,
        resumeTaskId: null,
        resumeFailedTask: false,
        preferredMode: 'chunk' as const,
        fallbackUsed: false,
        ...overrides,
    } as never
}

describe('translation scope predicates', () => {
    it('separates text scopes from pipeline-only scopes', () => {
        expect(TEXT_TRANSLATION_SCOPE_ORDER).toEqual(['title', 'summary', 'content'])
        expect(TRANSLATION_PIPELINE_SCOPE_ORDER).toEqual(['title', 'summary', 'tags', 'content'])

        expect(isTextScope('title')).toBe(true)
        expect(isTextScope('tags')).toBe(false)
        expect(isTranslationProgressTextField('content')).toBe(true)
        expect(isTranslationProgressTextField('tags')).toBe(false)
    })
})

describe('executeDirectTranslation', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('stores the direct result and reports a completed field', async () => {
        fetchMock.mockResolvedValueOnce({ data: { mode: 'direct', content: '译文' } })
        const runtime = createRuntime()
        const syncFieldContent = vi.fn()

        await executeDirectTranslation({
            field: 'title',
            runtime,
            translateOptions: { sourceLanguage: 'zh-CN', field: 'title' },
            targetLanguage: 'en-US',
            t,
            syncFieldContent,
        })

        expect(fetchMock).toHaveBeenCalledWith('/api/ai/translate', {
            method: 'POST',
            body: {
                content: 'source',
                targetLanguage: 'en-US',
                sourceLanguage: 'zh-CN',
                field: 'title',
            },
        })
        expect((runtime as { translatedChunks: string[] }).translatedChunks).toEqual(['译文'])
        expect((runtime as { nextChunkIndex: number }).nextChunkIndex).toBe(2)
        expect(syncFieldContent).toHaveBeenCalledWith('title', runtime, expect.objectContaining({
            status: 'processing',
            mode: 'direct',
            progress: 100,
            totalChunks: 1,
        }), 1)
    })

    it('rejects task-mode responses that were not translated inline', async () => {
        fetchMock.mockResolvedValueOnce({ data: { mode: 'task', content: 'ignored' } })

        await expect(executeDirectTranslation({
            field: 'content',
            runtime: createRuntime(),
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            targetLanguage: 'en-US',
            t,
            syncFieldContent: vi.fn(),
        })).rejects.toThrow('pages.admin.posts.ai_error')
    })
})

describe('translateChunkViaStreamHelper', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('assembles chunked deltas by chunkIndex and preserves the markdown boundary', async () => {
        vi.mocked(readTranslationStream).mockImplementationOnce(async (_payload, _signal, onChunk) => {
            await onChunk({ chunkIndex: 1, content: 'second' })
            await onChunk({ chunkIndex: 0, content: 'first' })
        })

        const result = await translateChunkViaStreamHelper({
            content: 'a\n\nb',
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            targetLanguage: 'en-US',
            signal: new AbortController().signal,
            t,
            toErrorMessage,
        })

        expect(result).toBe('[boundary]firstsecond')
        expect(vi.mocked(readTranslationStream)).toHaveBeenCalledWith(
            expect.objectContaining({ content: 'a\n\nb', targetLanguage: 'en-US' }),
            expect.any(AbortSignal),
            expect.any(Function),
            expect.objectContaining({ fallbackMessage: 'pages.admin.posts.ai_error' }),
        )
    })

    it('appends unindexed deltas to the next free slot', async () => {
        vi.mocked(readTranslationStream).mockImplementationOnce(async (_payload, _signal, onChunk) => {
            await onChunk({ content: 'a' })
            await onChunk({ content: 'b' })
        })
        vi.mocked(resolveTranslationChunkContent).mockImplementation(((previous: string, chunk: { content?: string }) => (
            `${previous}${chunk.content ?? ''}`
        )) as never)

        const result = await translateChunkViaStreamHelper({
            content: 'doc',
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            targetLanguage: 'en-US',
            signal: new AbortController().signal,
            t,
            toErrorMessage,
        })

        expect(result).toBe('[boundary]ab')
    })
})

describe('executeChunkTranslation', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('translates every remaining chunk and resets the controller', async () => {
        const runtime = createRuntime()
        const controller = new AbortController()
        const resetActiveController = vi.fn()
        const syncFieldContent = vi.fn()
        const translateChunkViaStream = vi.fn()
            .mockResolvedValueOnce('一')
            .mockResolvedValueOnce('二')

        await executeChunkTranslation({
            field: 'content',
            runtime,
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            createActiveController: () => controller,
            resetActiveController,
            syncFieldContent,
            translateChunkViaStream,
            targetLanguage: 'en-US',
            t,
            toErrorMessage,
        })

        expect(translateChunkViaStream).toHaveBeenCalledTimes(2)
        expect((runtime as { translatedChunks: string[] }).translatedChunks).toEqual(['一', '二'])
        expect((runtime as { nextChunkIndex: number }).nextChunkIndex).toBe(2)
        expect(syncFieldContent).toHaveBeenCalledTimes(2)
        expect(resetActiveController).toHaveBeenCalledTimes(1)
    })

    it('skips holes in the source chunk list instead of translating them', async () => {
        const runtime = createRuntime({ sourceChunks: [undefined, 'only'] })
        const translateChunkViaStream = vi.fn().mockResolvedValue('译文')

        await executeChunkTranslation({
            field: 'content',
            runtime,
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            createActiveController: () => new AbortController(),
            resetActiveController: vi.fn(),
            syncFieldContent: vi.fn(),
            translateChunkViaStream,
            targetLanguage: 'en-US',
            t,
            toErrorMessage,
        })

        // 删掉空洞守卫后，第 0 个空洞会作为 content 传给翻译器（此处为 undefined）
        expect(translateChunkViaStream).toHaveBeenCalledTimes(1)
        expect(translateChunkViaStream).toHaveBeenCalledWith(expect.objectContaining({ content: 'only' }))
    })

    it('resets the controller when a chunk translation fails', async () => {
        const resetActiveController = vi.fn()

        await executeChunkTranslation({
            field: 'content',
            runtime: createRuntime(),
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            createActiveController: () => new AbortController(),
            resetActiveController,
            syncFieldContent: vi.fn(),
            translateChunkViaStream: vi.fn().mockRejectedValue(new Error('stream down')),
            targetLanguage: 'en-US',
            t,
            toErrorMessage,
        }).catch(() => undefined)

        expect(resetActiveController).toHaveBeenCalledTimes(1)
    })
})

describe('executeStreamingTranslation', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('reports per-chunk progress and commits completed chunks', async () => {
        const runtime = createRuntime({ translatedChunks: [], nextChunkIndex: 0 })
        const syncFieldContent = vi.fn()
        const resetActiveController = vi.fn()

        vi.mocked(readTranslationStream).mockImplementationOnce(async (_payload, _signal, onChunk) => {
            await onChunk({ chunkIndex: 0, totalChunks: 2, content: '部分', isChunkComplete: false })
            await onChunk({ chunkIndex: 0, totalChunks: 2, content: '完整', isChunkComplete: true })
        })

        await executeStreamingTranslation({
            field: 'content',
            runtime,
            translateOptions: { sourceLanguage: 'zh-CN', field: 'content' },
            targetLanguage: 'en-US',
            t,
            toErrorMessage,
            createActiveController: () => new AbortController(),
            resetActiveController,
            syncFieldContent,
        })

        const [, , partialPatch] = syncFieldContent.mock.calls[0]!
        expect(partialPatch).toMatchObject({ mode: 'chunk', canCancel: true })
        expect(syncFieldContent.mock.calls[0]![2]!.progress).toBeLessThan(100)

        const completePatch = syncFieldContent.mock.calls.at(-1)?.[2]
        expect(completePatch).toMatchObject({ completedChunks: 1, progress: 50 })
        expect((runtime as { nextChunkIndex: number }).nextChunkIndex).toBe(1)
        expect(resetActiveController).toHaveBeenCalledTimes(1)
    })

    it('uses the stream mode when a single chunk is reported', async () => {
        const syncFieldContent = vi.fn()
        vi.mocked(readTranslationStream).mockImplementationOnce(async (_payload, _signal, onChunk) => {
            await onChunk({ chunkIndex: 0, totalChunks: 1, content: 'done', isChunkComplete: true })
        })

        await executeStreamingTranslation({
            field: 'title',
            runtime: createRuntime({ sourceChunks: ['source'] }),
            translateOptions: { sourceLanguage: 'zh-CN', field: 'title' },
            targetLanguage: 'en-US',
            t,
            toErrorMessage,
            createActiveController: () => new AbortController(),
            resetActiveController: vi.fn(),
            syncFieldContent,
        })

        expect(syncFieldContent.mock.calls.at(-1)?.[2]).toMatchObject({ mode: 'stream', progress: 100 })
    })
})

describe('field progress helpers', () => {
    function createProgress(): PostTranslationProgress {
        return {
            status: 'pending',
            progress: 0,
            activeField: null,
            taskId: null,
            error: null,
            fields: createFieldProgressRecord(),
        }
    }

    it('finalizes a failed field with retry allowed and keeps the current progress', () => {
        const translationProgress = ref<PostTranslationProgress>(createProgress())
        translationProgress.value.fields.title.progress = 40
        const setFieldProgress = vi.fn()

        finalizeTranslationField({
            field: 'title',
            status: 'failed',
            error: 'boom',
            translationProgress,
            setFieldProgress,
        })

        expect(setFieldProgress).toHaveBeenCalledWith('title', {
            status: 'failed',
            error: 'boom',
            canRetry: true,
            canCancel: false,
            progress: 40,
        })
    })

    it('forces 100% progress on completed fields and clears retry', () => {
        const translationProgress = ref<PostTranslationProgress>(createProgress())
        const setFieldProgress = vi.fn()

        finalizeTranslationField({
            field: 'content',
            status: 'completed',
            translationProgress,
            setFieldProgress,
        })

        expect(setFieldProgress).toHaveBeenCalledWith('content', expect.objectContaining({
            status: 'completed',
            progress: 100,
            canRetry: false,
            error: null,
        }))
    })

    it('marks only unfinished trailing fields as pending', () => {
        const translationProgress = ref<PostTranslationProgress>(createProgress())
        translationProgress.value.fields.title.status = 'completed'
        translationProgress.value.fields.summary.status = 'completed'
        const setFieldProgress = vi.fn()

        markPendingTranslationFields({
            fields: ['title', 'summary', 'tags', 'content'],
            startIndex: 1,
            translationProgress,
            setFieldProgress,
        })

        expect(setFieldProgress).toHaveBeenCalledTimes(2)
        expect(setFieldProgress).toHaveBeenCalledWith('tags', expect.objectContaining({ status: 'pending' }))
        expect(setFieldProgress).toHaveBeenCalledWith('content', expect.objectContaining({ status: 'pending' }))
    })

    it('only aborts the controller for the active field', () => {
        const controller = new AbortController()
        const abort = vi.spyOn(controller, 'abort')

        expect(cancelActiveTranslation({
            field: 'title',
            activeField: 'content',
            activeAbortController: controller,
        })).toBe(false)
        expect(abort).not.toHaveBeenCalled()

        expect(cancelActiveTranslation({
            field: undefined,
            activeField: 'content',
            activeAbortController: null,
        })).toBe(false)

        expect(cancelActiveTranslation({
            field: 'content',
            activeField: 'content',
            activeAbortController: controller,
        })).toBe(true)
        expect(abort).toHaveBeenCalledTimes(1)
    })

    it('exposes a retry index only for failed or cancelled fields in the active run', () => {
        const translationProgress = ref<PostTranslationProgress>(createProgress())
        const runContext = ref<TranslationRunContext | null>({
            source: {} as TranslationRunContext['source'],
            sourceLanguage: 'zh-CN',
            targetLanguage: 'en-US',
            fields: ['title', 'content'],
            progressFields: ['title', 'content'],
        })

        translationProgress.value.fields.content.status = 'failed'
        expect(canRetryTranslationField({
            field: 'content',
            isTranslating: false,
            runContext,
            translationProgress,
        })).toBe(1)

        expect(canRetryTranslationField({
            field: 'content',
            isTranslating: true,
            runContext,
            translationProgress,
        })).toBeNull()

        translationProgress.value.fields.content.status = 'processing'
        expect(canRetryTranslationField({
            field: 'content',
            isTranslating: false,
            runContext,
            translationProgress,
        })).toBeNull()

        expect(canRetryTranslationField({
            field: 'summary',
            isTranslating: false,
            runContext,
            translationProgress,
        })).toBeNull()

        runContext.value = null as never
        expect(canRetryTranslationField({
            field: 'content',
            isTranslating: false,
            runContext,
            translationProgress,
        })).toBeNull()
    })

    it('initializes run context and seeds each scoped field from the post draft', () => {
        const post = ref<PostEditorData>({
            title: '标题',
            content: '正文',
            summary: '',
            tags: ['a', 'b'],
        } as unknown as PostEditorData)
        const runContext = ref(null)
        const translationProgress = ref<PostTranslationProgress>(createProgress())
        const setFieldProgress = vi.fn()
        const resetTranslationProgress = vi.fn()

        const ok = initializeTranslationRun({
            runOptions: {
                source: {} as never,
                sourceLanguage: 'zh-CN',
                targetLanguage: 'en-US',
                scopes: ['title', 'summary', 'tags', 'content'],
            },
            post,
            runContext,
            translationProgress,
            setFieldProgress,
            resetTranslationProgress,
        })

        expect(ok).toBe(true)
        expect(resetTranslationProgress).not.toHaveBeenCalled()
        expect(runContext.value).toMatchObject({ fields: TRANSLATION_PIPELINE_SCOPE_ORDER })
        expect(setFieldProgress).toHaveBeenCalledWith('title', expect.objectContaining({ content: '标题' }))
        expect(setFieldProgress).toHaveBeenCalledWith('summary', expect.objectContaining({ content: '' }))
        expect(setFieldProgress).toHaveBeenCalledWith('tags', expect.objectContaining({ content: 'a, b' }))
        expect(setFieldProgress).toHaveBeenCalledWith('content', expect.objectContaining({ content: '正文' }))
    })

    it('resets progress and bails out when no pipeline scope is requested', () => {
        const runContext = ref(null)
        const resetTranslationProgress = vi.fn()
        const setFieldProgress = vi.fn()

        const ok = initializeTranslationRun({
            runOptions: {
                source: {} as never,
                sourceLanguage: 'zh-CN',
                targetLanguage: 'en-US',
                scopes: [],
            },
            post: ref({ title: '', content: '', summary: '', tags: [] } as unknown as PostEditorData),
            runContext,
            translationProgress: ref<PostTranslationProgress>(createProgress()),
            setFieldProgress,
            resetTranslationProgress,
        })

        expect(ok).toBe(false)
        expect(resetTranslationProgress).toHaveBeenCalledTimes(1)
        expect(setFieldProgress).not.toHaveBeenCalled()
        expect(runContext.value).toBeNull()
    })
})

describe('createFieldProgressRecord', () => {
    it('returns an independent idle record for every pipeline field', () => {
        const record = createFieldProgressRecord() as Record<string, PostTranslationFieldProgress>

        expect(Object.keys(record).sort()).toEqual(['content', 'summary', 'tags', 'title'])
        Object.values(record).forEach((field) => {
            expect(field).toMatchObject({ status: 'idle', progress: 0, canCancel: false, canRetry: false })
        })
        expect(record.title).not.toBe(record.content)
    })
})
