import type { Ref } from 'vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import type { Composer } from 'vue-i18n'
import type { ConfirmApi } from 'caomei-ui'
import type { ApiResponse } from '@/types/api'
import { PostStatus, PostVisibility, type PublishIntent } from '@/types/post'
import type { PostEditorData } from '@/types/post-editor'
import type {
    PostTagBindingInput,
    PostTranslationSourceDetail,
} from '@/types/post-translation'
import { resolveTranslationClusterId } from '@/utils/shared/translation-cluster'
import { isFutureDate } from '@/utils/shared/date'

export interface TranslationWorkflowState {
    sourcePostId: string | null
    targetLanguage: string
    scopes: string[]
}

export interface PublishPushDialogExpose {
    visible?: boolean
    open?: (options: {
        publishedAt?: string | Date | null
        criteria?: { categoryIds?: string[], tagIds?: string[] }
    }) => void
}

type ComparablePostEditorState = Pick<
    PostEditorData,
    | 'title'
    | 'content'
    | 'slug'
    | 'status'
    | 'visibility'
    | 'password'
    | 'summary'
    | 'coverImage'
    | 'metadata'
    | 'categoryId'
    | 'copyright'
    | 'tags'
    | 'isPinned'
    | 'language'
    | 'translationId'
    | 'publishedAt'
    | 'metaVersion'
>

export function buildComparablePostEditorState(post: PostEditorData): ComparablePostEditorState {
    return {
        title: post.title,
        content: post.content,
        slug: post.slug,
        status: post.status,
        visibility: post.visibility,
        password: post.password,
        summary: post.summary,
        coverImage: post.coverImage,
        metadata: post.metadata,
        categoryId: post.categoryId,
        copyright: post.copyright,
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        tags: [...(post.tags || [])],
        isPinned: post.isPinned,
        language: post.language,
        translationId: post.translationId,
        publishedAt: post.publishedAt,
        metaVersion: post.metaVersion,
    }
}

interface SuccessToastOptions {
    severity?: 'success' | 'info' | 'warn'
    summaryKey?: string
    life?: number
}

interface LoadPostOptions {
    route: RouteLocationNormalizedLoaded
    post: Ref<PostEditorData>
    sourcePostSnapshot: Ref<PostTranslationSourceDetail | null>
    translationWorkflowDefaults: Ref<TranslationWorkflowState>
    translationDialogVisible: Ref<boolean>
    loadCategories: (language?: string) => Promise<void>
    loadTags: (language?: string) => Promise<void>
    fetchTranslations: (translationId: string) => Promise<void>
    parseTranslationScopes: (value: string | string[] | undefined) => string[]
    resolveTranslatedTagBindings: (sourceTags: PostTranslationSourceDetail['tags'], sourceLanguage: string, targetLanguage: string) => Promise<PostTagBindingInput[]>
    resolveMatchedCategoryId: (sourceCategory: PostTranslationSourceDetail['category'], sourceLanguage: string) => string | null
    applyTagBindings: (bindings: PostTagBindingInput[]) => void
    hasRecoverableDraft: () => boolean
    recoverDraft: () => void
    clearLocalDraft: () => void
    confirm: ConfirmApi
    t: Composer['t']
    showSuccessToast: (key: string, options?: SuccessToastOptions) => void
}

interface SavePostOptions {
    post: Ref<PostEditorData>
    isNew: boolean
    route: RouteLocationNormalizedLoaded
    localePath: (path: string) => string
    clearLocalDraft: () => void
    showSuccessToast: (key: string) => void
}

export function setTranslationWorkflowState(options: {
    route: RouteLocationNormalizedLoaded
    post: Ref<PostEditorData>
    sourcePostSnapshot: Ref<PostTranslationSourceDetail | null>
    translationWorkflowDefaults: Ref<TranslationWorkflowState>
    translationDialogVisible: Ref<boolean>
    parseTranslationScopes: (value: string | string[] | undefined) => string[]
}): void {
    if (options.route.query.autoTranslate !== 'true') {
        return
    }

    options.translationWorkflowDefaults.value = {
        sourcePostId: (options.route.query.sourceId as string) || options.sourcePostSnapshot.value?.id || null,
        targetLanguage: options.post.value.language,
        scopes: options.parseTranslationScopes(options.route.query.translationScopes as string | string[] | undefined),
    }
    options.translationDialogVisible.value = true
}

export function promptDraftRecovery(options: Pick<LoadPostOptions, 'hasRecoverableDraft' | 'confirm' | 't' | 'recoverDraft' | 'showSuccessToast'>): void {
    if (!options.hasRecoverableDraft()) {
        return
    }

    void options.confirm.confirm({
        title: options.t('common.confirmation'),
        description: options.t('pages.admin.posts.recover_draft_confirm'),
        confirmLabel: options.t('common.confirm'),
        cancelLabel: options.t('common.cancel'),
        tone: 'neutral',
    }).then((confirmed) => {
        if (!confirmed) {
            // 非确认分支保持非破坏性：caomei 的 `confirm` 会用 `false` 了结被**后续请求取代**的待决确认
            // （典型：编辑器加载时弹出草稿恢复确认，用户立即点路由离开又触发未保存确认），
            // 此时无法区分「用户主动取消」与「被顶掉」。清理本地草稿属不可逆操作，只应在确认恢复后才发生；
            // 取消时保留草稿，下次进入仍可再次恢复。
            return
        }

        options.recoverDraft()
        options.showSuccessToast('pages.admin.posts.draft_recovered')
    })
}

export async function preloadSourcePost(options: LoadPostOptions): Promise<void> {
    const sourceId = options.route.query.sourceId as string
    const shouldPrefillFromSource = options.route.query.autoTranslate !== 'true'

    if (!sourceId) {
        if (options.route.query.translationId) {
            await options.fetchTranslations(options.route.query.translationId as string)
        }

        setTranslationWorkflowState(options)
        return
    }

    try {
        const { data } = await $fetch<ApiResponse<PostTranslationSourceDetail>>(`/api/posts/${sourceId}`)
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        if (!data) {
            return
        }

        options.sourcePostSnapshot.value = data
        options.post.value.translationId = resolveTranslationClusterId(data.translationId, data.slug, data.id)
        options.post.value.slug = data.slug || ''

        if (shouldPrefillFromSource) {
            await Promise.all([
                options.loadCategories(options.post.value.language),
                options.loadTags(options.post.value.language),
            ])

            options.post.value.title = data.title
            options.post.value.summary = data.summary
            options.post.value.content = data.content
            options.post.value.coverImage = data.coverImage
            options.applyTagBindings(await options.resolveTranslatedTagBindings(data.tags || [], data.language, options.post.value.language))
            options.post.value.copyright = data.copyright
            options.post.value.categoryId = options.resolveMatchedCategoryId(data.category, data.language)
        }
    } catch (error) {
        console.error('Failed to pre-fill from source post', error)
    }

    if (options.route.query.translationId) {
        await options.fetchTranslations(options.route.query.translationId as string)
    }

    setTranslationWorkflowState(options)
}

/**
 * 加载现有文章详情并回填编辑器状态：合并 API 字段默认值、同步分类/标签绑定与翻译集群，
 * 按 sourceId 预取原文快照；结束后统一刷新翻译工作流状态并触发草稿恢复确认。
 */
export async function loadExistingPostDetail(options: LoadPostOptions): Promise<void> {
    try {
        const { data } = await $fetch<ApiResponse<PostTranslationSourceDetail>>(`/api/posts/${String(options.route.params.id)}`)
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        if (!data) {
            return
        }

        const detailedPost = data as PostTranslationSourceDetail & {
            visibility?: PostVisibility
            views?: number
        }

        options.post.value = {
            ...options.post.value,
            ...detailedPost,
            slug: detailedPost.slug || '',
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
            status: (detailedPost.status as PostStatus) || PostStatus.DRAFT,
            visibility: detailedPost.visibility || PostVisibility.PUBLIC,
            views: detailedPost.views || 0,
            categoryId: detailedPost.category?.id || null,
            tags: detailedPost.tags?.map((tag) => tag.name) || [],
            language: detailedPost.language || 'zh-CN',
            translationId: detailedPost.translationId || null,
        }

        options.applyTagBindings((detailedPost.tags || []).map((tag) => ({
            name: tag.name,
            translationId: resolveTranslationClusterId(tag.translationId, tag.slug, tag.id),
            sourceTagSlug: tag.slug ?? null,
            sourceTagId: tag.id,
        })))

        if (options.post.value.translationId) {
            await options.fetchTranslations(options.post.value.translationId)
        }

        const requestedSourceId = options.route.query.sourceId as string | undefined
        if (requestedSourceId && requestedSourceId !== detailedPost.id) {
            try {
                options.sourcePostSnapshot.value = await $fetch<ApiResponse<PostTranslationSourceDetail>>(`/api/posts/${requestedSourceId}`)
                    .then((response) => response.data)
            } catch (sourceError) {
                console.error('Failed to load translation source snapshot', sourceError)
            }
        }
    } catch (error) {
        console.error('Failed to load post', error)
    }

    setTranslationWorkflowState(options)
    promptDraftRecovery(options)
}

interface BuildSavePayloadResult {
    isFuture: boolean
    payload: Record<string, unknown>
    publishIntent: PublishIntent
}

export function buildSavePayload(options: {
    post: PostEditorData
    tagBindings: PostTagBindingInput[]
    publish: boolean
    pushOption: 'none' | 'draft' | 'now'
    pushCriteria?: { categoryIds?: string[], tagIds?: string[] }
}): BuildSavePayloadResult {
    const publishedAt = options.post.publishedAt
    const isFuture = typeof publishedAt === 'string' || publishedAt instanceof Date
        ? isFutureDate(publishedAt)
        : false
    const payload = { ...options.post } as Record<string, unknown>
    delete payload.category
    delete payload.author
    payload.tagBindings = options.tagBindings

    const publishIntent = {
        ...(options.post.metadata?.publish?.intent || {}),
        pushOption: options.pushOption,
        pushCriteria: options.pushCriteria,
    }

    payload.metadata = {
        ...(payload.metadata || {}),
        publish: {
            ...((payload.metadata as { publish?: Record<string, unknown> } | undefined)?.publish || {}),
            intent: publishIntent,
        },
    }

    if (options.publish) {
        payload.status = isFuture ? 'scheduled' : 'published'
    }

    return { isFuture, payload, publishIntent }
}

export async function persistPost(options: SavePostOptions, publish: boolean, payload: Record<string, unknown>, isFuture: boolean): Promise<void> {
    if (options.isNew) {
        const response = await $fetch<{ code: number, data: { id?: string, status?: PostStatus } }>('/api/posts', {
            method: 'POST',
            body: payload,
        })

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        if (response.code === 200 && response.data?.id) {
            options.post.value.id = response.data.id
            options.post.value.status = response.data.status || PostStatus.DRAFT
            options.clearLocalDraft()
            options.showSuccessToast('common.save_success')
            await navigateTo(options.localePath(`/admin/posts/${response.data.id}`), { replace: true })
        }
        return
    }

    const response = await $fetch<{ code: number, data?: { status?: PostStatus } }>(`/api/posts/${String(options.route.params.id)}`, {
        method: 'PUT',
        body: payload,
    })

    // 以服务端返回状态为准：普通作者的 published / scheduled 会被转为 pending。
    if (response.data?.status) {
        options.post.value.status = response.data.status
    } else if (publish) {
        options.post.value.status = isFuture ? PostStatus.SCHEDULED : PostStatus.PUBLISHED
    }

    options.clearLocalDraft()
    options.showSuccessToast('common.save_success')
}

export function handlePreviewOpen(isNew: boolean, post: Ref<PostEditorData>, localePath: (path: string) => string): void {
    if (isNew && !post.value.id) {
        return
    }

    if (import.meta.client) {
        window.open(localePath(`/posts/${String(post.value.slug || post.value.id)}`), '_blank')
    }
}

export function restorePostFromHistory(post: Ref<PostEditorData>, clearLocalDraft: () => void, data: {
    title: string
    content: string
    summary: string | null
    coverImage: string | null
    categoryId: string | null
    visibility: PostVisibility
    copyright: string | null
    metaVersion: number
    metadata: PostEditorData['metadata']
    tags: string[]
}): void {
    post.value.title = data.title
    post.value.content = data.content
    post.value.summary = data.summary
    post.value.coverImage = data.coverImage
    post.value.categoryId = data.categoryId
    post.value.visibility = data.visibility
    post.value.copyright = data.copyright
    post.value.metaVersion = data.metaVersion
    post.value.metadata = data.metadata
    post.value.tags = data.tags
    clearLocalDraft()
}

export function getPostStatusLabel(t: Composer['t'], status: string): string {
    const map: Record<string, string> = {
        published: t('common.status.published'),
        scheduled: t('common.status.scheduled'),
        draft: t('common.status.draft'),
        pending: t('common.status.pending'),
        rejected: t('common.status.rejected'),
        hidden: t('common.status.hidden'),
    }
    return map[status] || status
}

export function getPostStatusSeverity(status: string): string {
    const map: Record<string, string | undefined> = {
        published: 'success',
        scheduled: 'info',
        draft: 'secondary',
        pending: 'warn',
        rejected: 'danger',
        hidden: 'info',
    }
    return map[status] || 'info'
}
