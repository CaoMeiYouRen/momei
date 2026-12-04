/* eslint-disable max-lines, max-lines-per-function */
import { ref, type Ref } from 'vue'
import { useIntervalFn } from '@vueuse/core'
import { useToast } from 'caomei-ui'
import { useI18n } from 'vue-i18n'
import type { PostEditorData } from '@/types/post-editor'
import type { AIReviewSuggestion, ConsolidatedReviewTab, RewriteCompareData, PerspectiveMode, PerspectiveCheckItem } from '@/types/ai'

const MIN_TASK_POLLING_INTERVAL = 10000

interface TranslateDirectResult {
    mode: 'direct'
    content: string
}

interface TranslateTaskResult {
    mode: 'task'
    taskId: string
    status: 'pending' | 'processing' | 'completed' | 'failed'
}

type TranslateApiResult = string | TranslateDirectResult | TranslateTaskResult

interface AITaskStatusPayload {
    status: 'pending' | 'processing' | 'completed' | 'failed'
    progress: number
    result?: string | {
        content?: string
    }
    error?: string | null
}

export interface TitleSuggestionOverlayRef {
    show?: (event: Event, target?: EventTarget | null) => void
    hide?: () => void
}

interface TitleSuggestionTriggerEvent {
    currentTarget?: EventTarget | null
    target?: EventTarget | null
}

interface StringListResponse {
    data: string[]
}

interface StringResponse {
    data: string
}

interface ReviewResponse {
    data: AIReviewSuggestion[]
}

/**
 * 封装文章编辑器里的 AI 辅助动作。
 *
 * 契约：统一暴露标题、摘要、标签、slug 和翻译入口，并把 AI 结果直接回写到当前文章草稿。
 * 副作用：会发起 AI 请求、轮询异步任务状态，并通过 toast 向编辑器反馈成功或失败结果。
 */
type UsePostEditorAIReturn = ReturnType<typeof createUsePostEditorAI>

function createUsePostEditorAI(
    post: Ref<PostEditorData>,
    allTags: Ref<string[]>,
    selectedTags: Ref<string[]>,
) {
    const { t } = useI18n()
    const toast = useToast()

    const aiLoading = ref({
        title: false,
        summary: false,
        tags: false,
        slug: false,
        translate: false,
        rewrite: false,
        review: false,
        perspective: false,
        continue: false,
        expand: false,
        condense: false,
    })

    const titleSuggestions = ref<string[]>([])
    const titleOp = ref<TitleSuggestionOverlayRef | null>(null)

    // 归一化 task result 载荷，兼容 string 和 object 两种完成态形态。
    const extractTranslatedContent = (result: AITaskStatusPayload['result']) => {
        if (!result) {
            return ''
        }

        if (typeof result === 'string') {
            try {
                const parsed = JSON.parse(result) as { content?: string }
                return parsed.content || ''
            } catch {
                return result
            }
        }

        return result.content || ''
    }

    const toError = (error: unknown) => {
        if (error instanceof Error) {
            return error
        }

        return new Error(t('pages.admin.posts.ai_error'))
    }

    // 轮询链路始终保持单请求在途，并在终态或网络错误后立即停表，避免重复请求与悬挂定时器。
    const waitForTranslationTask = async (taskId: string) => new Promise<string>((resolve, reject) => {
        let settled = false
        let requestInFlight = false
        const pollingController: { stop?: () => void } = {}

        const finalize = (handler: () => void) => {
            if (settled) {
                return
            }

            settled = true
            pollingController.stop?.()
            handler()
        }

        const pollTask = async () => {
            if (settled || requestInFlight) {
                return
            }

            requestInFlight = true
            try {
                const response = await $fetch<{ code: number, data: AITaskStatusPayload }>(
                    `/api/ai/task/status/${taskId}`,
                )
                const task = response.data

                if (task.status === 'completed') {
                    finalize(() => {
                        resolve(extractTranslatedContent(task.result))
                    })
                    return
                }

                if (task.status === 'failed') {
                    finalize(() => {
                        reject(new Error(task.error || t('pages.admin.posts.ai_error')))
                    })
                }
            } catch (error) {
                finalize(() => {
                    reject(toError(error))
                })
            } finally {
                requestInFlight = false
            }
        }

        const { pause, resume } = useIntervalFn(() => {
            void pollTask()
        }, MIN_TASK_POLLING_INTERVAL, { immediate: false })

        pollingController.stop = pause
        void pollTask()
        resume()
    })

    // 翻译接口既可能同步直返结果，也可能下发异步任务，调用方只关心最终文本时统一走这里收敛。
    const requestTranslatedText = async (content: string, targetLanguage: string) => {
        const response = await $fetch<{ code: number, data: TranslateApiResult }>('/api/ai/translate', {
            method: 'POST',
            body: {
                content,
                targetLanguage,
            },
        })

        const result = response.data
        if (typeof result === 'string') {
            return result
        }

        if (result.mode === 'direct') {
            return result.content
        }

        return waitForTranslationTask(result.taskId)
    }

    const suggestTitles = async (event: TitleSuggestionTriggerEvent) => {
        if (!post.value.content || post.value.content.length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        const currentTarget = event.currentTarget || event.target

        aiLoading.value.title = true
        try {
            const { data } = await $fetch<StringListResponse>('/api/ai/suggest-titles', {
                method: 'POST',
                body: {
                    content: post.value.content,
                    language: post.value.language,
                },
            })
            titleSuggestions.value = data
            if (titleSuggestions.value.length > 0) {
                titleOp.value?.show?.(event as Event, currentTarget)
            }
        } catch (error) {
            console.error('AI Title Suggestion error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.title = false
        }
    }

    const selectTitle = (suggestion: string) => {
        post.value.title = suggestion
        titleOp.value?.hide?.()
    }

    const suggestSlug = async () => {
        if (
            !post.value.title
            || !post.value.content
            || post.value.content.length < 10
        ) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.slug = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/suggest-slug', {
                method: 'POST',
                body: {
                    title: post.value.title,
                    content: post.value.content,
                },
            })
            post.value.slug = data
        } catch (error) {
            console.error('AI Slug error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.slug = false
        }
    }

    const suggestSummary = async () => {
        if (!post.value.content || post.value.content.length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.summary = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/summarize', {
                method: 'POST',
                body: {
                    content: post.value.content,
                    language: post.value.language,
                },
            })
            post.value.summary = data
        } catch (error) {
            console.error('AI Summary error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.summary = false
        }
    }

    const recommendTags = async () => {
        if (!post.value.content || post.value.content.length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.tags = true
        try {
            const { data } = await $fetch<StringListResponse>('/api/ai/recommend-tags', {
                method: 'POST',
                body: {
                    content: post.value.content,
                    existingTags: allTags.value,
                    language: post.value.language,
                },
            })
            const recommended = data
            recommended.forEach((tag) => {
                if (!selectedTags.value.includes(tag)) {
                    selectedTags.value.push(tag)
                }
            })
        } catch (error) {
            console.error('AI Tags error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.tags = false
        }
    }

    const translateContent = async (
        targetLang?: string,
        sourceContent?: string,
        sourceTitle?: string,
        sourceSummary?: string,
    ) => {
        const lang = targetLang || post.value.language
        const content = sourceContent || post.value.content
        const titleToTranslate = sourceTitle || post.value.title
        const summaryToTranslate = sourceSummary || post.value.summary

        if (!content || content.length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.translate = true
        try {
            // Translate Title, Summary and Content in parallel where possible
            const translationTasks: Promise<void>[] = []

            // Translate Title if exists
            if (titleToTranslate) {
                translationTasks.push((async () => {
                    const { data: translatedTitle } = await $fetch<StringResponse>(
                        '/api/ai/translate-name',
                        {
                            method: 'POST',
                            body: {
                                name: titleToTranslate,
                                targetLanguage: lang,
                            },
                        },
                    )
                    post.value.title = translatedTitle
                })())
            }

            // Translate Summary if exists
            if (summaryToTranslate) {
                translationTasks.push((async () => {
                    post.value.summary = await requestTranslatedText(
                        summaryToTranslate,
                        lang,
                    )
                })())
            }

            post.value.content = await requestTranslatedText(content, lang)

            // Wait for parallel translation tasks (title, summary) to complete
            await Promise.all(translationTasks)

            toast.show({
                tone: 'success',
                title: t('common.success'),
                description: t('pages.admin.posts.translate_success'),
                duration: 3000,
            })
        } catch (error) {
            console.error('AI Translation error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.translate = false
        }
    }

    /**
     * 获取编辑器 textarea 中选中的文本。
     * 如果没有选中文本，返回 null。
     */
    const getEditorSelectedText = (): { text: string, start: number, end: number } | null => {
        const textarea = document.querySelector('.auto-textarea-input')
        if (!(textarea instanceof HTMLTextAreaElement)) {
            return null
        }

        const { selectionStart, selectionEnd, value } = textarea
        if (selectionStart === selectionEnd) {
            return null
        }

        return {
            text: value.substring(selectionStart, selectionEnd),
            start: selectionStart,
            end: selectionEnd,
        }
    }

    /**
     * 替换编辑器中指定范围的文本。
     */
    const replaceEditorSelection = (start: number, end: number, replacement: string) => {
        const textarea = document.querySelector('.auto-textarea-input')
        if (!(textarea instanceof HTMLTextAreaElement)) {
            return
        }

        const before = post.value.content.substring(0, start)
        const after = post.value.content.substring(end)
        post.value.content = before + replacement + after

        // 恢复焦点并将光标移动到替换文本末尾
        textarea.focus()
        textarea.setSelectionRange(start + replacement.length, start + replacement.length)
    }

    /**
     * 获取编辑器光标位置的上下文（光标前的文本）。
     * 如果存在选中文本，返回选中文本作为上下文。
     * 返回 { context, cursorPosition }。
     */
    const getEditorCursorContext = (): { context: string, cursorPosition: number } | null => {
        const textarea = document.querySelector('.auto-textarea-input')
        if (!(textarea instanceof HTMLTextAreaElement)) {
            return null
        }

        const { selectionStart, selectionEnd, value } = textarea

        // 如果有选中文本，使用选中文本作为上下文，光标在选中末尾
        if (selectionStart !== selectionEnd) {
            return {
                context: value.substring(selectionStart, selectionEnd),
                cursorPosition: selectionEnd,
            }
        }

        // 没有选中文本：取光标前的内容作为上下文（最多 3000 字符）
        const start = Math.max(0, selectionStart - 3000)
        return {
            context: value.substring(start, selectionStart),
            cursorPosition: selectionStart,
        }
    }

    // --- 改写：对比模式 ---
    const rewriteCompareData = ref<RewriteCompareData | null>(null)
    const rewriteCompareVisible = ref(false)

    const rewriteContent = async (style = 'casual') => {
        const selected = getEditorSelectedText()
        if (!selected) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.ai.rewrite_select_first'),
                duration: 3000,
            })
            return
        }

        if (selected.text.trim().length < 2) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.rewrite = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/rewrite', {
                method: 'POST',
                body: {
                    content: selected.text,
                    style,
                    language: post.value.language,
                },
            })

            rewriteCompareData.value = {
                original: selected.text,
                rewritten: data,
                style,
                selectionStart: selected.start,
                selectionEnd: selected.end,
            }
            rewriteCompareVisible.value = true
        } catch (error) {
            console.error('AI Rewrite error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.rewrite = false
        }
    }

    const confirmRewrite = () => {
        if (!rewriteCompareData.value) {
            return
        }

        const { selectionStart, selectionEnd, rewritten } = rewriteCompareData.value
        replaceEditorSelection(selectionStart, selectionEnd, rewritten)
        rewriteCompareVisible.value = false
        rewriteCompareData.value = null

        toast.show({
            tone: 'success',
            title: t('common.success'),
            description: t('pages.admin.posts.ai.rewrite_success'),
            duration: 3000,
        })
    }

    const cancelRewrite = () => {
        rewriteCompareVisible.value = false
        rewriteCompareData.value = null

        toast.show({
            tone: 'primary',
            title: t('common.info'),
            description: t('pages.admin.posts.ai.rewrite_cancelled'),
            duration: 2000,
        })
    }

    // --- 审校合并面板状态（供旧入口清理失败分段，故提前声明） ---
    const consolidatedPanelVisible = ref(false)
    const consolidatedTab = ref<ConsolidatedReviewTab>('review')
    const consolidatedFailedSections = ref<ConsolidatedReviewTab[]>([])

    // --- 审查：缓存 + 去重 ---
    const reviewSuggestions = ref<AIReviewSuggestion[]>([])
    const reviewPanelVisible = ref(false)
    const lastReviewHash = ref('')
    const lastReviewCompleted = ref(false)
    const lastReviewAt = ref<number | null>(null)

    /** 计算内容的简单哈希，用于判断是否变化 */
    const contentHash = (content: string): string => {
        let hash = 0
        for (let i = 0; i < content.length; i++) {
            const char = content.charCodeAt(i)
            hash = ((hash << 5) - hash) + char
            hash |= 0 // Convert to 32bit integer
        }
        return String(hash)
    }

    const reviewContent = async () => {
        if (!post.value.content || post.value.content.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        // 缓存键含 language：切换正文语言后必须重新审查
        const currentHash = contentHash(post.value.content + post.value.language)

        // 内容未变化且已完成过一轮 → 直接打开面板（零结果同样参与缓存）
        if (currentHash === lastReviewHash.value && lastReviewCompleted.value) {
            reviewPanelVisible.value = true
            toast.show({
                tone: 'primary',
                title: t('common.info'),
                description: t('pages.admin.posts.ai.review_cached'),
                duration: 2000,
            })
            return
        }

        // 内容已变化 → 重新审查
        aiLoading.value.review = true
        try {
            const { data } = await $fetch<ReviewResponse>('/api/ai/review', {
                method: 'POST',
                body: {
                    content: post.value.content,
                    language: post.value.language,
                },
            })

            reviewSuggestions.value = data
            lastReviewHash.value = currentHash
            lastReviewCompleted.value = true
            lastReviewAt.value = Date.now()
            consolidatedFailedSections.value = consolidatedFailedSections.value.filter((section) => section !== 'review')
            reviewPanelVisible.value = true

            if (data.length === 0) {
                toast.show({
                    tone: 'success',
                    title: t('pages.admin.posts.ai.review_clean'),
                    description: t('pages.admin.posts.ai.review_clean_desc'),
                    duration: 3000,
                })
            }
        } catch (error) {
            console.error('AI Review error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.review = false
        }
    }

    // --- 视角检查：编辑视角 / 读者视角 ---
    const perspectiveResults = ref<PerspectiveCheckItem[]>([])
    const perspectivePanelVisible = ref(false)
    const perspectiveMode = ref<PerspectiveMode>('editor')
    const lastPerspectiveHash = ref('')
    const lastPerspectiveCompleted = ref(false)

    const perspectiveCheck = async (mode: PerspectiveMode = 'editor', options: { showPanel?: boolean } = {}) => {
        if (!post.value.content || post.value.content.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        // 缓存键含 language 与 mode：任一变化都必须重新检查
        const currentHash = contentHash(`${post.value.content}|${post.value.language}|${mode}`)

        // 视角切换在途时忽略重复点击，避免旧响应覆盖新模式
        if (aiLoading.value.perspective) {
            return
        }

        // 内容未变化且已完成过一轮 → 直接打开面板（零结果同样参与缓存）
        if (currentHash === lastPerspectiveHash.value && lastPerspectiveCompleted.value) {
            perspectiveMode.value = mode
            if (options.showPanel !== false) {
                perspectivePanelVisible.value = true
            }
            toast.show({
                tone: 'primary',
                title: t('common.info'),
                description: t('pages.admin.posts.ai.perspective_cached'),
                duration: 2000,
            })
            return
        }

        aiLoading.value.perspective = true
        perspectiveMode.value = mode
        try {
            const { data } = await $fetch<{ data: PerspectiveCheckItem[] }>('/api/ai/perspective-check', {
                method: 'POST',
                body: {
                    content: post.value.content,
                    mode,
                    language: post.value.language,
                },
            })

            perspectiveResults.value = data
            lastPerspectiveHash.value = currentHash
            lastPerspectiveCompleted.value = true
            consolidatedFailedSections.value = consolidatedFailedSections.value.filter((section) => section !== 'perspective')
            if (options.showPanel !== false) {
                perspectivePanelVisible.value = true
            }

            if (data.length === 0) {
                toast.show({
                    tone: 'success',
                    title: t('pages.admin.posts.ai.perspective_clean'),
                    description: t('pages.admin.posts.ai.perspective_clean_desc'),
                    duration: 3000,
                })
            }
        } catch (error) {
            console.error('AI Perspective Check error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.perspective = false
        }
    }

    // --- AI 审校合并：一次入口并行执行审查 + 编辑视角检查 ---
    /**
     * 合并审校入口：并行调用 /api/ai/review 与 /api/ai/perspective-check（编辑视角），
     * 结果统一交给 `PostEditorConsolidatedReviewPanel`。服务端 API 仍保持关注点分离。
     * 约定：两处缓存命中时直接开面板；部分失败降级为 warning 并在面板内提示；双失败不新开面板。
     */
    const consolidatedReview = async () => {
        if (!post.value.content || post.value.content.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        // 并发抑制：同一轮审校未结束时忽略重复点击
        if (aiLoading.value.review || aiLoading.value.perspective) {
            return
        }

        const reviewHash = contentHash(post.value.content + post.value.language)
        const perspectiveHash = contentHash(`${post.value.content}|${post.value.language}|editor`)
        const needReview = !(reviewHash === lastReviewHash.value && lastReviewCompleted.value)
        const needPerspective = !(perspectiveHash === lastPerspectiveHash.value && lastPerspectiveCompleted.value)

        perspectiveMode.value = 'editor'
        consolidatedTab.value = 'review'
        consolidatedFailedSections.value = []

        if (!needReview && !needPerspective) {
            consolidatedPanelVisible.value = true
            toast.show({
                tone: 'primary',
                title: t('common.info'),
                description: t('pages.admin.posts.ai.review_cached'),
                duration: 2000,
            })
            return
        }

        aiLoading.value.review = needReview
        aiLoading.value.perspective = needPerspective

        const [reviewResult, perspectiveResult] = await Promise.allSettled([
            needReview
                ? $fetch<ReviewResponse>('/api/ai/review', {
                    method: 'POST',
                    body: {
                        content: post.value.content,
                        language: post.value.language,
                    },
                })
                : Promise.resolve(null),
            needPerspective
                ? $fetch<{ data: PerspectiveCheckItem[] }>('/api/ai/perspective-check', {
                    method: 'POST',
                    body: {
                        content: post.value.content,
                        mode: 'editor',
                        language: post.value.language,
                    },
                })
                : Promise.resolve(null),
        ])

        const failed: ConsolidatedReviewTab[] = []

        if (needReview) {
            if (reviewResult.status === 'fulfilled' && reviewResult.value) {
                reviewSuggestions.value = reviewResult.value.data
                lastReviewHash.value = reviewHash
                lastReviewCompleted.value = true
                lastReviewAt.value = Date.now()
            } else {
                console.error('AI consolidated review error:', reviewResult.status === 'rejected' ? reviewResult.reason : reviewResult)
                failed.push('review')
            }
            aiLoading.value.review = false
        }

        if (needPerspective) {
            if (perspectiveResult.status === 'fulfilled' && perspectiveResult.value) {
                perspectiveResults.value = perspectiveResult.value.data
                lastPerspectiveHash.value = perspectiveHash
                lastPerspectiveCompleted.value = true
            } else {
                console.error('AI consolidated perspective error:', perspectiveResult.status === 'rejected' ? perspectiveResult.reason : perspectiveResult)
                failed.push('perspective')
            }
            aiLoading.value.perspective = false
        }

        consolidatedFailedSections.value = failed

        if (failed.length === 2) {
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
            return
        }

        consolidatedPanelVisible.value = true

        if (failed.length === 1) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.ai.consolidated_partial_failure'),
                duration: 3000,
            })
            return
        }

        if (reviewSuggestions.value.length === 0 && perspectiveResults.value.length === 0) {
            toast.show({
                tone: 'success',
                title: t('pages.admin.posts.ai.consolidated_clean'),
                description: t('pages.admin.posts.ai.consolidated_clean_desc'),
                duration: 3000,
            })
        }
    }

    // --- 续写：在光标位置插入 ---
    const continueContent = async (style = 'casual') => {
        const cursorContext = getEditorCursorContext()
        if (!cursorContext) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.ai.continue_no_cursor'),
                duration: 3000,
            })
            return
        }

        if (cursorContext.context.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.continue = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/continue', {
                method: 'POST',
                body: {
                    content: cursorContext.context,
                    style,
                    language: post.value.language,
                },
            })

            if (!data) {
                throw new Error('Empty response from AI')
            }

            // 在光标位置插入续写内容
            const insertPos = cursorContext.cursorPosition
            post.value.content = post.value.content.substring(0, insertPos)
                + data
                + post.value.content.substring(insertPos)

            // 光标移动到续写内容末尾
            const newCursorPos = insertPos + data.length
            const textarea = document.querySelector('.auto-textarea-input')
            if (textarea instanceof HTMLTextAreaElement) {
                textarea.focus()
                textarea.setSelectionRange(newCursorPos, newCursorPos)
            }

            toast.show({
                tone: 'success',
                title: t('common.success'),
                description: t('pages.admin.posts.ai.continue_success'),
                duration: 3000,
            })
        } catch (error) {
            console.error('AI Continue error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.continue = false
        }
    }

    // --- 扩写：选中文本后扩写 ---
    const expandContent = async (style = 'casual') => {
        const selected = getEditorSelectedText()
        if (!selected) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.ai.expand_select_first'),
                duration: 3000,
            })
            return
        }

        if (selected.text.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.expand = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/expand', {
                method: 'POST',
                body: {
                    content: selected.text,
                    style,
                    language: post.value.language,
                },
            })

            if (!data) {
                throw new Error('Empty response from AI')
            }

            replaceEditorSelection(selected.start, selected.end, data)

            toast.show({
                tone: 'success',
                title: t('common.success'),
                description: t('pages.admin.posts.ai.expand_success'),
                duration: 3000,
            })
        } catch (error) {
            console.error('AI Expand error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.expand = false
        }
    }

    // --- 缩写：选中文本后缩写 ---
    const condenseContent = async (style = 'casual') => {
        const selected = getEditorSelectedText()
        if (!selected) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.ai.condense_select_first'),
                duration: 3000,
            })
            return
        }

        if (selected.text.trim().length < 10) {
            toast.show({
                tone: 'warning',
                title: t('common.warn'),
                description: t('pages.admin.posts.content_too_short'),
                duration: 3000,
            })
            return
        }

        aiLoading.value.condense = true
        try {
            const { data } = await $fetch<StringResponse>('/api/ai/condense', {
                method: 'POST',
                body: {
                    content: selected.text,
                    style,
                    language: post.value.language,
                },
            })

            if (!data) {
                throw new Error('Empty response from AI')
            }

            replaceEditorSelection(selected.start, selected.end, data)

            toast.show({
                tone: 'success',
                title: t('common.success'),
                description: t('pages.admin.posts.ai.condense_success'),
                duration: 3000,
            })
        } catch (error) {
            console.error('AI Condense error:', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.ai_error'),
                duration: 3000,
            })
        } finally {
            aiLoading.value.condense = false
        }
    }

    return {
        aiLoading,
        titleSuggestions,
        titleOp,
        suggestTitles,
        selectTitle,
        suggestSlug,
        suggestSummary,
        recommendTags,
        translateContent,
        rewriteContent,
        confirmRewrite,
        cancelRewrite,
        rewriteCompareData,
        rewriteCompareVisible,
        reviewContent,
        reviewSuggestions,
        reviewPanelVisible,
        lastReviewAt,
        perspectiveCheck,
        perspectiveResults,
        perspectivePanelVisible,
        perspectiveMode,
        consolidatedReview,
        consolidatedPanelVisible,
        consolidatedTab,
        consolidatedFailedSections,
        continueContent,
        expandContent,
        condenseContent,
    }
}

export function usePostEditorAI(...args: Parameters<typeof createUsePostEditorAI>): UsePostEditorAIReturn {
    return createUsePostEditorAI(...args)
}

