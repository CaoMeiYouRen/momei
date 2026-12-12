<template>
    <div
        class="editor-layout"
        :class="{'drag-over': isDragging}"
        :style="{'--editor-top-bar-height': editorTopBarHeight}"
        @dragover.prevent="onDragOver"
        @dragleave.prevent="onDragLeave"
        @drop.prevent="onDrop"
    >
        <PostEditorHeader
            ref="headerRef"
            v-model:post="post"
            :errors="errors"
            :locales="locales"
            :has-translation="hasTranslation"
            :get-status-label="getStatusLabel"
            :get-status-severity="getStatusSeverity"
            :saving="saving"
            :is-new="isNew"
            :has-unsaved-content="isNew && !post.id && hasUnsavedNewDraftContent(post)"
            :ai-loading="aiLoading"
            :title-suggestions="titleSuggestions"
            :review-suggestions="reviewSuggestions"
            :perspective-results="perspectiveResults"
            :perspective-mode="perspectiveMode"
            :consolidated-panel-visible="consolidatedPanelVisible"
            :consolidated-tab="consolidatedTab"
            :consolidated-failed-sections="consolidatedFailedSections"
            @suggest-titles="suggestTitles"
            @select-title="selectTitle"
            @handle-translation="(lang) => handleTranslationClick(lang)"
            @translate-content="(lang) => openTranslationWorkflow(lang)"
            @rewrite-content="(style) => rewriteContent(style)"
            @consolidated-review="consolidatedReview"
            @perspective-check="(mode) => perspectiveCheck(mode, {showPanel: false})"
            @continue-content="continueContent"
            @expand-content="expandContent"
            @condense-content="condenseContent"
            @update:consolidated-panel-visible="consolidatedPanelVisible = $event"
            @update:consolidated-tab="consolidatedTab = $event"
            @preview="handlePreview"
            @save="savePost"
            @open-settings="settingsVisible = true"
            @open-history="historyVisible = true"
        >
            <template #audit>
                <PostAuditBadge
                    v-if="!isNew && post.id"
                    :audit-result="auditResult"
                    :loading="auditing"
                    @run-audit="runAudit"
                    @show-detail="openAuditDialog"
                />
                <AppTooltip v-if="!isNew && post.id" :content="$t('pages.admin.posts.social_post.generate_btn')">
                    <CaomeiButton
                        icon-only
                        variant="ghost"
                        tone="neutral"
                        rounded
                        :label="$t('pages.admin.posts.social_post.generate_btn')"
                        @click="socialPostVisible = true"
                    >
                        <template #icon>
                            <Share2 :size="16" />
                        </template>
                    </CaomeiButton>
                </AppTooltip>
            </template>
        </PostEditorHeader>

        <PostEditorSetupReminder
            v-if="showSetupReminder"
            @open-settings="handleOpenSettingsReminder"
            @open-system-settings="handleOpenSystemSettings"
            @dismiss="dismissSetupReminder"
        />

        <!-- Editor Area -->
        <div
            class="editor-area"
            :class="{
                'editor-area--invalid': errors.content,
                'editor-area--shifted': settingsVisible && !settingsCompact,
                'editor-area--compact': settingsVisible && settingsCompact
            }"
        >
            <ClientOnly>
                <AdminMavonEditorClient
                    ref="md"
                    v-model="post.content"
                    class="mavon-editor"
                    height="100%"
                    :post-id="post.id"
                    :placeholder="$t('pages.admin.posts.content_placeholder')"
                    @img-add="imgAdd"
                />
            </ClientOnly>
            <div v-if="errors.content" class="editor-error-message">
                <small class="form-error">{{ errors.content }}</small>
            </div>
        </div>

        <PostEditorSettings
            v-model:visible="settingsVisible"
            v-model:compact="settingsCompact"
            v-model:post="post"
            :errors="errors"
            :categories="categories"
            :ai-loading="aiLoading"
            :posts-for-translation="postsForTranslation"
            :language-options="languageOptions"
            :license-options="licenseOptions"
            :visibility-options="visibilityOptions"
            :default-license-label="defaultLicenseLabel"
            @search-posts="searchPosts"
            @suggest-slug="suggestSlug"
            @recommend-tags="recommendTags"
            @suggest-summary="suggestSummary"
        />

        <PostTranslationWorkflowDialog
            v-model:visible="translationDialogVisible"
            :locales="locales"
            :source-options="translationSourceOptions"
            :target-statuses="translationTargetStatuses"
            :default-source-post-id="translationWorkflowDefaults.sourcePostId"
            :default-target-language="translationWorkflowDefaults.targetLanguage"
            :default-scopes="translationWorkflowDefaults.scopes"
            :progress="translationProgress.progress"
            :translation-status="translationProgress.status"
            :active-field="translationProgress.activeField"
            :error-text="translationProgress.error"
            :field-progress-map="translationProgress.fields"
            @start="handleStartTranslationWorkflow"
            @cancel-field="cancelFieldTranslation"
            @retry-field="retryFieldTranslation"
        />

        <PublishPushDialog
            ref="publishPushDialog"
            :loading="saving"
            @confirm="handlePublishConfirm"
        />

        <PostHistoryPanel
            v-model:visible="historyVisible"
            :post-id="post.id"
            @restore="handleRestore"
        />

        <PostSocialDialog
            v-model:visible="socialPostVisible"
        />

        <PostEditorRewriteCompare
            :visible="rewriteCompareVisible"
            :data="rewriteCompareData"
            @confirm="confirmRewrite"
            @cancel="cancelRewrite"
        />

        <!-- Drag Mask -->
        <PostEditorDragMask v-if="isDragging" />

        <PostAuditDialog
            :visible="showAuditDialog"
            :result="auditResult"
            :ai-pending="auditing"
            :re-auditing="reAuditing"
            @close="closeAuditDialog"
            @re-audit="handleReAudit"
        />
    </div>
</template>

<script setup lang="ts">
import { Share2 } from '@lucide/vue'
import { nextTick, onBeforeUnmount } from 'vue'
import PostEditorHeader from '@/components/admin/posts/post-editor-header.vue'
import PostEditorSettings from '@/components/admin/posts/post-editor-settings.vue'
import PostEditorSetupReminder from '@/components/admin/posts/post-editor-setup-reminder.vue'
import PostTranslationWorkflowDialog from '@/components/admin/posts/post-translation-workflow-dialog.vue'
import PublishPushDialog from '@/components/admin/posts/publish-push-dialog.vue'
import PostHistoryPanel from '@/components/admin/posts/post-history-panel.vue'
import PostEditorDragMask from '@/components/admin/posts/post-editor-drag-mask.vue'
import PostAuditBadge from '@/components/admin/posts/post-audit-badge.vue'
import PostAuditDialog from '@/components/admin/posts/post-audit-dialog.vue'
import PostSocialDialog from '@/components/admin/posts/post-social-dialog.vue'
import PostEditorRewriteCompare from '@/components/admin/posts/post-editor-rewrite-compare.vue'
import { usePostEditorPage } from '@/composables/use-post-editor-page'
import { clearQueuedSetupJourneyStage, getQueuedSetupJourneyStage } from '@/utils/web/setup-journey'
import type { PostAuditResult } from '@/types/post'
import { ensureLocaleMessageModules } from '@/i18n/config/locale-runtime-loader'
import { computeQuickAuditResult } from '@/utils/shared/post-audit-quick'
import type { PostAuditQuickInput } from '@/utils/shared/post-audit-quick'

definePageMeta({
    middleware: 'author',
    layout: false,
})

const localePath = useLocalePath()
const { locale } = useI18n()
const route = useRoute()
const showSetupReminder = ref(false)
const lastAutoOpenedDistributionPostId = ref<string | null>(null)
const autoOpeningDistributionPostId = ref<string | null>(null)
/** 顶栏在窄桌面会换行，固定定位的编辑器面板以此为起点。 */
const editorTopBarHeight = ref('4rem')
let editorTopBarResizeObserver: ResizeObserver | null = null

const {
    md,
    headerRef,
    locales,
    languageOptions,
    licenseOptions,
    visibilityOptions,
    defaultLicenseLabel,
    post,
    translationDialogVisible,
    translationWorkflowDefaults,
    isNew,
    settingsVisible,
    settingsCompact,
    historyVisible,
    publishPushDialog,
    aiLoading,
    titleSuggestions,
    suggestTitles,
    selectTitle,
    suggestSlug,
    suggestSummary,
    recommendTags,
    rewriteContent,
    confirmRewrite,
    cancelRewrite,
    rewriteCompareData,
    rewriteCompareVisible,
    reviewSuggestions,
    perspectiveCheck,
    perspectiveResults,
    perspectiveMode,
    consolidatedReview,
    consolidatedPanelVisible,
    consolidatedTab,
    consolidatedFailedSections,
    continueContent,
    expandContent,
    condenseContent,
    cancelFieldTranslation,
    retryFieldTranslation,
    translationProgress,
    categories,
    errors,
    isDragging,
    onDragOver,
    onDragLeave,
    onDrop,
    imgAdd,
    saving,
    postsForTranslation,
    translationSourceOptions,
    translationTargetStatuses,
    hasTranslation,
    handleTranslationClick,
    hasUnsavedNewDraftContent,
    searchPosts,
    openTranslationWorkflow,
    handleStartTranslationWorkflow,
    handlePreview,
    handleRestore,
    handlePublishConfirm,
    savePost,
    getStatusLabel,
    getStatusSeverity,
} = usePostEditorPage()

// Ensure admin-posts locale module is loaded (needed for audit i18n keys)
const nuxtApp = useNuxtApp()
await ensureLocaleMessageModules({
    i18n: nuxtApp.$i18n as object,
    locale: locale.value,
    modules: ['admin-posts'],
})

// --- Content Audit ---
const auditResult = ref<PostAuditResult | null>(null)
const auditing = ref(false)
const reAuditing = ref(false)
const showAuditDialog = ref(false)

const socialPostVisible = ref(false)

function toAuditQuickInput(postInput: {
    title: string
    content?: string | null
    summary?: string | null
    coverImage?: string | null
    tags?: string[]
    categoryId?: string | null
}): PostAuditQuickInput {
    return {
        title: postInput.title,
        content: postInput.content,
        summary: postInput.summary,
        coverImage: postInput.coverImage,
        tags: (postInput.tags || []).map((id) => ({ id })),
        categoryId: postInput.categoryId,
    }
}

async function runAudit() {
    if (!post.value.id) return
    showAuditDialog.value = true
    auditResult.value = computeQuickAuditResult(toAuditQuickInput(post.value))
    auditing.value = true
    try {
        const result = await $fetch<{ code: number, data: PostAuditResult }>(`/api/admin/posts/${post.value.id}/audit`, {
            method: 'POST',
            body: { locale: locale.value },
        })
        auditResult.value = result.data
    } catch (e) {
        const { showErrorToast } = useRequestFeedback()
        showErrorToast(e, { fallbackKey: 'pages.admin.posts.audit.run_failed' })
    } finally {
        auditing.value = false
    }
}

function openAuditDialog(_result: PostAuditResult) {
    showAuditDialog.value = true
}

function closeAuditDialog() {
    showAuditDialog.value = false
    reAuditing.value = false
}

async function handleReAudit() {
    if (!post.value.id) return
    reAuditing.value = true
    try {
        const result = await $fetch<{ code: number, data: PostAuditResult }>(`/api/admin/posts/${post.value.id}/audit`, {
            method: 'POST',
            body: { force: true, locale: locale.value },
        })
        auditResult.value = result.data
    } catch (e) {
        const { showErrorToast } = useRequestFeedback()
        showErrorToast(e, { fallbackKey: 'pages.admin.posts.audit.run_failed' })
    } finally {
        reAuditing.value = false
    }
}
// --- End Content Audit ---

const dismissSetupReminder = () => {
    clearQueuedSetupJourneyStage()
    showSetupReminder.value = false
}

const handleOpenSettingsReminder = () => {
    settingsVisible.value = true
    dismissSetupReminder()
}

const handleOpenSystemSettings = async () => {
    dismissSetupReminder()
    await navigateTo(localePath({
        path: '/admin/settings',
        query: { tab: 'ai' },
    }))
}

watch(
    () => ({
        openDistribution: route.query.openDistribution,
        postId: post.value.id || null,
    }),
    ({ openDistribution, postId }) => {
        if (
            openDistribution !== 'true'
            || !postId
            || lastAutoOpenedDistributionPostId.value === postId
            || autoOpeningDistributionPostId.value === postId
        ) {
            return
        }

        autoOpeningDistributionPostId.value = postId
        nextTick(async () => {
            try {
                const currentRoutePostId = typeof route.params.id === 'string' ? route.params.id : null
                if (route.query.openDistribution !== 'true' || currentRoutePostId !== postId || post.value.id !== postId) {
                    return
                }

                await headerRef.value?.openDistribution?.()
                lastAutoOpenedDistributionPostId.value = postId

                if (route.query.openDistribution !== 'true') {
                    return
                }

                const { openDistribution: _openDistribution, ...restQuery } = route.query
                await navigateTo({
                    path: route.path,
                    query: restQuery,
                }, { replace: true })
            } catch (error) {
                console.error('Failed to auto open distribution dialog', error)
            } finally {
                if (autoOpeningDistributionPostId.value === postId) {
                    autoOpeningDistributionPostId.value = null
                }
            }
        })
    },
    { immediate: true },
)

onMounted(() => {
    if (getQueuedSetupJourneyStage() === 'editor') {
        showSetupReminder.value = true
    }

    const topBarElement = headerRef.value?.topBarRef ?? null
    if (topBarElement && typeof ResizeObserver !== 'undefined') {
        editorTopBarResizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0]
            const height = entry?.borderBoxSize?.[0]?.blockSize
                ?? entry?.contentRect.height
                ?? topBarElement.getBoundingClientRect().height
            if (height > 0) {
                editorTopBarHeight.value = `${Math.ceil(height)}px`
            }
        })
        editorTopBarResizeObserver.observe(topBarElement)
    }
})

onBeforeUnmount(() => {
    editorTopBarResizeObserver?.disconnect()
    editorTopBarResizeObserver = null
})
</script>

<style lang="scss" scoped>
/* 预览与固定面板共用的顶栏高度；挂载后由 ResizeObserver 更新。 */
.editor-layout {
    --editor-top-bar-height: 4rem;

    height: 100vh;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background-color: var(--m-surface-ground);
    position: relative;
}

.editor-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    transition: margin-right 0.3s ease;

    .mavon-editor {
        width: 100%;
        height: 100%;
        z-index: 1;
    }

    &--invalid {
        border: 1px solid var(--caomei-color-danger);
    }

    &--shifted {
        margin-right: 20rem;
    }

    &--compact {
        margin-right: 14rem;
    }
}

.editor-error-message {
    position: absolute;
    bottom: 1rem;
    left: 1rem;
    z-index: 10;
    background-color: var(--caomei-color-bg);
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    box-shadow: 0 2px 4px rgb(0 0 0 / 0.1);
}
</style>
