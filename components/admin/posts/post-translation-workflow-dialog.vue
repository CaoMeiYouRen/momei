<template>
    <CaomeiDialog
        :open="visible"
        modal
        :title="dialogTitle"
        :style="{width: '40rem'}"
        class="translation-workflow-dialog"
        :closable="!isBusy"
        :close-on-overlay="!isBusy"
        @update:open="visible = $event"
    >
        <div class="translation-workflow">
            <p class="translation-workflow__intro">
                {{ introText }}
            </p>

            <CaomeiMessage
                v-if="!hasSourceOptions"
                tone="warning"
            >
                {{ noSourcesText }}
            </CaomeiMessage>

            <div class="translation-workflow__grid">
                <div class="translation-workflow__field">
                    <label for="translation_source" class="translation-workflow__label">
                        {{ sourcePostLabel }}
                    </label>
                    <CaomeiSelect
                        id="translation_source"
                        :model-value="sourcePostId"
                        :options="sourceOptions"
                        option-label="title"
                        option-value="id"
                        :disabled="isBusy || !hasSourceOptions"
                        class="w-full"
                        @update:model-value="onSourceChange"
                    >
                        <template #value="{option}">
                            <span v-if="option && selectedSource">
                                {{ selectedSource.title }}
                                <small class="translation-workflow__value-meta">{{ selectedSource.language }}</small>
                            </span>
                            <span v-else>
                                {{ selectSourceLabel }}
                            </span>
                        </template>
                        <template #option="{option}">
                            <div class="translation-workflow__option">
                                <span class="translation-workflow__option-title">{{ option.title }}</span>
                                <small class="translation-workflow__option-meta">{{ option.language }}</small>
                            </div>
                        </template>
                    </CaomeiSelect>
                </div>

                <div class="translation-workflow__field">
                    <label for="translation_target_language" class="translation-workflow__label">
                        {{ targetLanguageLabelText }}
                    </label>
                    <CaomeiSelect
                        id="translation_target_language"
                        :model-value="targetLanguage"
                        :options="targetLanguageOptions"
                        option-label="label"
                        option-value="value"
                        :disabled="isBusy"
                        class="w-full"
                        @update:model-value="onTargetLanguageChange"
                    />
                </div>
            </div>

            <div class="translation-workflow__meta">
                <CaomeiTag v-if="selectedSource" tone="neutral">
                    {{ sourceLanguageValue }}
                </CaomeiTag>
                <CaomeiTag tone="primary">
                    {{ targetLanguageValue }}
                </CaomeiTag>
            </div>

            <div v-if="selectedTargetStatus" class="translation-workflow__target-summary">
                <div class="translation-workflow__target-summary-row">
                    <span class="translation-workflow__target-summary-label">
                        {{ targetStatusTitle }}
                    </span>
                    <CaomeiTag :tone="targetStateTone">
                        {{ targetStatusValue }}
                    </CaomeiTag>
                </div>
                <div class="translation-workflow__target-summary-row">
                    <span class="translation-workflow__target-summary-label">
                        {{ targetActionTitle }}
                    </span>
                    <CaomeiTag :tone="actionTagTone">
                        {{ startLabel }}
                    </CaomeiTag>
                </div>
                <p class="translation-workflow__target-summary-description">
                    {{ targetActionDescription }}
                </p>
            </div>

            <CaomeiMessage
                v-if="switchTargetHint"
                tone="primary"
            >
                {{ switchTargetHint }}
            </CaomeiMessage>

            <CaomeiMessage
                v-if="sameLanguageWarning"
                tone="warning"
            >
                {{ sameLanguageWarning }}
            </CaomeiMessage>

            <div class="translation-workflow__field">
                <div class="translation-workflow__scope-header">
                    <label class="translation-workflow__label">
                        {{ scopeTitle }}
                    </label>
                    <small class="translation-workflow__hint">
                        {{ scopeHint }}
                    </small>
                </div>
                <div class="translation-workflow__scopes">
                    <label
                        v-for="scope in scopeOptions"
                        :key="scope.value"
                        class="translation-workflow__scope-item"
                    >
                        <CaomeiCheckbox
                            :model-value="selectedScopes.includes(scope.value)"
                            :disabled="isBusy"
                            @update:model-value="toggleScope(scope.value)"
                        />
                        <span>{{ scope.label }}</span>
                    </label>
                </div>
            </div>

            <div
                v-if="isBusy || translationStatus === 'completed' || translationStatus === 'failed' || translationStatus === 'cancelled'"
                class="translation-workflow__progress"
            >
                <div class="translation-workflow__progress-header">
                    <span>{{ progressLabel }}</span>
                    <span>{{ Math.round(progress) }}%</span>
                </div>
                <CaomeiProgressBar :value="progress" class="translation-workflow__progress-bar" />
                <small v-if="activeField" class="translation-workflow__hint">
                    {{ currentFieldText }}
                </small>
                <small v-if="(translationStatus === 'failed' || translationStatus === 'cancelled') && errorText" class="form-error">
                    {{ errorText }}
                </small>
            </div>

            <div v-if="selectedProgressFieldStates.length > 0" class="translation-workflow__field-progress-list">
                <div
                    v-for="item in selectedProgressFieldStates"
                    :key="item.field"
                    class="translation-workflow__field-progress-card"
                >
                    <div class="translation-workflow__field-progress-header">
                        <div class="translation-workflow__field-progress-title-group">
                            <strong>{{ item.label }}</strong>
                            <small class="translation-workflow__hint">{{ item.progressText }}</small>
                        </div>
                        <div class="translation-workflow__field-progress-tags">
                            <CaomeiTag :tone="item.statusTone">
                                {{ item.statusLabel }}
                            </CaomeiTag>
                            <CaomeiTag v-if="item.modeLabel" tone="neutral">
                                {{ item.modeLabel }}
                            </CaomeiTag>
                        </div>
                    </div>

                    <CaomeiProgressBar :value="item.progress" class="translation-workflow__progress-bar" />

                    <div class="translation-workflow__field-progress-body">
                        <small class="translation-workflow__field-progress-caption">
                            {{ appliedContentLabel }}
                        </small>
                        <div class="translation-workflow__field-progress-preview">
                            {{ item.previewText || appliedContentEmptyLabel }}
                        </div>
                    </div>

                    <div class="translation-workflow__field-progress-actions">
                        <CaomeiButton
                            v-if="item.canCancel"
                            variant="secondary"
                            tone="neutral"
                            size="sm"
                            @click="handleCancelField(item.textField)"
                        >
                            {{ cancelFieldLabel }}
                        </CaomeiButton>
                        <CaomeiButton
                            v-if="item.canRetry"
                            tone="warning"
                            size="sm"
                            @click="handleRetryField(item.textField)"
                        >
                            {{ retryFieldLabel }}
                        </CaomeiButton>
                    </div>
                </div>
            </div>
        </div>

        <template #footer>
            <CaomeiButton
                variant="ghost"
                tone="neutral"
                :disabled="isBusy"
                @click="visible = false"
            >
                {{ $t('common.cancel') }}
            </CaomeiButton>
            <CaomeiButton
                :tone="startButtonTone"
                :variant="startButtonTone === 'neutral' ? 'secondary' : 'primary'"
                :loading="isBusy"
                :disabled="!canStart"
                @click="handleStart"
            >
                {{ startLabel }}
            </CaomeiButton>
        </template>
    </CaomeiDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type {
    PostTranslationFieldProgress,
    PostTranslationSourceOption,
    PostTranslationTargetState,
    PostTranslationTargetStatus,
    PostTranslationWorkflowRequest,
    PostTranslationWorkflowAction,
    TranslationProgressField,
    TranslationScopeField,
    TranslationTextField,
} from '@/types/post-translation'

const DEFAULT_SCOPES: TranslationScopeField[] = ['title', 'content', 'summary', 'category', 'tags', 'coverImage']

const visible = defineModel<boolean>('visible', { default: false })

const props = withDefaults(defineProps<{
    locales: Array<{ code: string, name?: string }>
    sourceOptions: PostTranslationSourceOption[]
    targetStatuses: PostTranslationTargetStatus[]
    defaultSourcePostId?: string | null
    defaultTargetLanguage: string
    defaultScopes?: TranslationScopeField[]
    progress?: number
    translationStatus?: 'idle' | 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'
    activeField?: TranslationProgressField | null
    errorText?: string | null
    fieldProgressMap?: Record<TranslationProgressField, PostTranslationFieldProgress>
}>(), {
    defaultSourcePostId: null,
    defaultScopes: () => ['title', 'content', 'summary', 'category', 'tags', 'coverImage'],
    progress: 0,
    translationStatus: 'idle',
    activeField: null,
    errorText: null,
    fieldProgressMap: () => ({
        title: {
            status: 'idle',
            progress: 0,
            mode: null,
            content: '',
            completedChunks: 0,
            totalChunks: 0,
            error: null,
            canRetry: false,
            canCancel: false,
        },
        summary: {
            status: 'idle',
            progress: 0,
            mode: null,
            content: '',
            completedChunks: 0,
            totalChunks: 0,
            error: null,
            canRetry: false,
            canCancel: false,
        },
        content: {
            status: 'idle',
            progress: 0,
            mode: null,
            content: '',
            completedChunks: 0,
            totalChunks: 0,
            error: null,
            canRetry: false,
            canCancel: false,
        },
        tags: {
            status: 'idle',
            progress: 0,
            mode: null,
            content: '',
            completedChunks: 0,
            totalChunks: 0,
            error: null,
            canRetry: false,
            canCancel: false,
        },
    }),
})

const emit = defineEmits<{
    (e: 'start', payload: PostTranslationWorkflowRequest): void
    (e: 'cancel-field', field: TranslationTextField): void
    (e: 'retry-field', field: TranslationTextField): void
}>()

const { t } = useI18n()
const tt = (key: string, params?: Record<string, string>) => t(key as never, params as never)

const sourcePostId = ref('')
const targetLanguage = ref(props.defaultTargetLanguage)

const onSourceChange = (value: string | number | null | undefined) => {
    sourcePostId.value = typeof value === 'string' ? value : ''
}

const onTargetLanguageChange = (value: string | number | null | undefined) => {
    if (typeof value === 'string') {
        targetLanguage.value = value
    }
}
const selectedScopes = ref<TranslationScopeField[]>([...(props.defaultScopes || DEFAULT_SCOPES)])

const hasSourceOptions = computed(() => props.sourceOptions.length > 0)
const isBusy = computed(() => props.translationStatus === 'pending' || props.translationStatus === 'processing')
const selectedSource = computed(() => props.sourceOptions.find((item) => item.id === sourcePostId.value) || null)
const selectedTargetStatus = computed(() => props.targetStatuses.find((item) => item.language === targetLanguage.value) || null)
const sameLanguageSelection = computed(() => Boolean(selectedSource.value && selectedSource.value.language === targetLanguage.value))

const dialogTitle = computed(() => tt('pages.admin.posts.translation_workflow.title'))
const introText = computed(() => tt('pages.admin.posts.translation_workflow.intro'))
const noSourcesText = computed(() => tt('pages.admin.posts.translation_workflow.no_sources'))
const sourcePostLabel = computed(() => tt('pages.admin.posts.translation_workflow.source_post'))
const selectSourceLabel = computed(() => tt('pages.admin.posts.translation_workflow.select_source'))
const targetLanguageLabelText = computed(() => tt('pages.admin.posts.translation_workflow.target_language'))
const targetStatusTitle = computed(() => tt('pages.admin.posts.translation_workflow.target_status_title'))
const targetActionTitle = computed(() => tt('pages.admin.posts.translation_workflow.action_title'))
const scopeTitle = computed(() => tt('pages.admin.posts.translation_workflow.scope_title'))
const scopeHint = computed(() => tt('pages.admin.posts.translation_workflow.scope_hint'))
const sameLanguageWarning = computed(() => sameLanguageSelection.value
    ? tt('pages.admin.posts.translation_workflow.same_language_warning')
    : '')
const appliedContentLabel = computed(() => tt('pages.admin.posts.translation_workflow.applied_content'))
const appliedContentEmptyLabel = computed(() => tt('pages.admin.posts.translation_workflow.applied_content_empty'))
const retryFieldLabel = computed(() => tt('pages.admin.posts.translation_workflow.retry_field'))
const cancelFieldLabel = computed(() => tt('pages.admin.posts.translation_workflow.cancel_field'))

const getActionLabel = (action: PostTranslationWorkflowAction) => tt(`pages.admin.posts.translation_workflow.actions.${action}`)
const getTargetStateLabel = (state: PostTranslationTargetState) => tt(`pages.admin.posts.translation_workflow.target_states.${state}`)
const fieldStatusLabelKeyMap: Record<PostTranslationFieldProgress['status'], string> = {
    idle: 'pages.admin.posts.translation_workflow.field_statuses.idle',
    pending: 'pages.admin.posts.translation_workflow.field_statuses.pending',
    processing: 'pages.admin.posts.translation_workflow.field_statuses.processing',
    completed: 'common.status.completed',
    failed: 'common.status.failed',
    cancelled: 'pages.admin.posts.translation_workflow.field_statuses.cancelled',
}

const getFieldStatusLabel = (status: PostTranslationFieldProgress['status']) => tt(fieldStatusLabelKeyMap[status])
const getFieldModeLabel = (mode: NonNullable<PostTranslationFieldProgress['mode']>) => tt(`pages.admin.posts.translation_workflow.modes.${mode}`)
const isRetryableTextField = (field: TranslationProgressField): field is TranslationTextField => ['title', 'summary', 'content'].includes(field)

const startLabel = computed(() => {
    if (!selectedTargetStatus.value) {
        return tt('pages.admin.posts.translation_workflow.start')
    }

    return getActionLabel(selectedTargetStatus.value.action)
})

const targetLanguageOptions = computed(() => props.locales.map((locale) => ({
    label: locale.name || locale.code,
    value: locale.code,
})))

const targetLanguageLabel = computed(() => {
    return targetLanguageOptions.value.find((item) => item.value === targetLanguage.value)?.label || targetLanguage.value
})

const sourceLanguageValue = computed(() => {
    if (!selectedSource.value) {
        return ''
    }

    return tt('pages.admin.posts.translation_workflow.source_language_value', { language: selectedSource.value.language })
})

const targetLanguageValue = computed(() => tt('pages.admin.posts.translation_workflow.target_language_value', { language: targetLanguageLabel.value }))
const targetStatusValue = computed(() => {
    if (!selectedTargetStatus.value) {
        return ''
    }

    return getTargetStateLabel(selectedTargetStatus.value.state)
})
const targetActionDescription = computed(() => {
    if (!selectedTargetStatus.value) {
        return ''
    }

    return tt(`pages.admin.posts.translation_workflow.action_descriptions.${selectedTargetStatus.value.action}`)
})
const switchTargetHint = computed(() => {
    if (!selectedTargetStatus.value || selectedTargetStatus.value.isCurrentEditor) {
        return ''
    }

    return tt('pages.admin.posts.translation_workflow.switch_target_hint')
})
const targetStateTone = computed<'neutral' | 'danger' | 'warning' | 'primary'>(() => {
    if (!selectedTargetStatus.value) {
        return 'neutral'
    }

    if (selectedTargetStatus.value.state === 'published') {
        return 'danger'
    }

    if (selectedTargetStatus.value.state === 'draft') {
        return 'warning'
    }

    return 'primary'
})
const actionTagTone = computed<'neutral' | 'danger' | 'warning' | 'primary'>(() => {
    if (!selectedTargetStatus.value) {
        return 'neutral'
    }

    if (selectedTargetStatus.value.action === 'overwrite') {
        return 'danger'
    }

    if (selectedTargetStatus.value.action === 'continue') {
        return 'warning'
    }

    return 'primary'
})
const startButtonTone = computed<'neutral' | 'danger' | 'warning' | 'primary'>(() => {
    if (!selectedTargetStatus.value) {
        return 'neutral'
    }

    if (selectedTargetStatus.value.action === 'overwrite') {
        return 'danger'
    }

    if (selectedTargetStatus.value.action === 'continue') {
        return 'warning'
    }

    return 'primary'
})

const scopeOptions = computed(() => ([
    { value: 'title' as const, label: tt('pages.admin.posts.translation_workflow.fields.title') },
    { value: 'content' as const, label: tt('pages.admin.posts.translation_workflow.fields.content') },
    { value: 'summary' as const, label: tt('pages.admin.posts.translation_workflow.fields.summary') },
    { value: 'category' as const, label: tt('pages.admin.posts.translation_workflow.fields.category') },
    { value: 'tags' as const, label: tt('pages.admin.posts.translation_workflow.fields.tags') },
    { value: 'coverImage' as const, label: tt('pages.admin.posts.translation_workflow.fields.coverImage') },
    { value: 'audio' as const, label: tt('pages.admin.posts.translation_workflow.fields.audio') },
]))

const activeFieldLabel = computed(() => {
    if (!props.activeField) {
        return ''
    }

    return tt(`pages.admin.posts.translation_workflow.fields.${props.activeField}`)
})

const currentFieldText = computed(() => {
    if (!props.activeField) {
        return ''
    }

    return tt('pages.admin.posts.translation_workflow.current_field', { field: activeFieldLabel.value })
})

const progressLabel = computed(() => {
    if (props.translationStatus === 'completed') {
        return tt('pages.admin.posts.translation_workflow.progress_completed')
    }

    if (props.translationStatus === 'failed') {
        return tt('pages.admin.posts.translation_workflow.progress_failed')
    }

    if (props.translationStatus === 'cancelled') {
        return tt('pages.admin.posts.translation_workflow.field_statuses.cancelled')
    }

    return tt('pages.admin.posts.translation_workflow.progress_running')
})

const selectedProgressFieldStates = computed(() => selectedScopes.value
    .filter((scope): scope is TranslationProgressField => ['title', 'summary', 'content', 'tags'].includes(scope))
    .map((field) => {
        const state = props.fieldProgressMap[field]
        const previewText = state.content.trim()
        const progressText = state.totalChunks > 0
            ? tt('pages.admin.posts.translation_workflow.progress_detail', {
                    completed: String(state.completedChunks),
                    total: String(state.totalChunks),
                })
            : `${Math.round(state.progress)}%`

        const statusTone: 'success' | 'danger' | 'warning' | 'primary' | 'neutral' = state.status === 'completed'
            ? 'success'
            : state.status === 'failed'
                ? 'danger'
                : state.status === 'cancelled'
                    ? 'warning'
                    : state.status === 'processing'
                        ? 'primary'
                        : 'neutral'

        return {
            field,
            textField: isRetryableTextField(field) ? field : null,
            label: tt(`pages.admin.posts.translation_workflow.fields.${field}`),
            statusLabel: getFieldStatusLabel(state.status),
            statusTone,
            modeLabel: state.mode ? getFieldModeLabel(state.mode) : '',
            progress: state.progress,
            progressText,
            previewText,
            canCancel: state.canCancel && isRetryableTextField(field),
            canRetry: state.canRetry && isRetryableTextField(field),
        }
    }))

const canStart = computed(() => {
    return hasSourceOptions.value
        && Boolean(sourcePostId.value)
        && Boolean(targetLanguage.value)
        && selectedScopes.value.length > 0
        && !sameLanguageSelection.value
        && !isBusy.value
})

const resetForm = () => {
    sourcePostId.value = props.defaultSourcePostId || props.sourceOptions[0]?.id || ''
    targetLanguage.value = props.defaultTargetLanguage
    selectedScopes.value = [...(props.defaultScopes?.length ? props.defaultScopes : DEFAULT_SCOPES)]
}

watch(() => visible.value, (isVisible) => {
    if (isVisible) {
        resetForm()
    }
}, { immediate: true })

watch(() => props.defaultTargetLanguage, (value) => {
    if (!visible.value) {
        targetLanguage.value = value
    }
})

watch(() => props.defaultSourcePostId, (value) => {
    if (!visible.value) {
        sourcePostId.value = value || props.sourceOptions[0]?.id || ''
    }
})

watch(() => props.defaultScopes, (value) => {
    if (!visible.value) {
        selectedScopes.value = [...(value?.length ? value : DEFAULT_SCOPES)]
    }
})

const toggleScope = (scope: TranslationScopeField) => {
    if (selectedScopes.value.includes(scope)) {
        selectedScopes.value = selectedScopes.value.filter((item) => item !== scope)
        return
    }

    selectedScopes.value = [...selectedScopes.value, scope]
}

const handleCancelField = (field: TranslationTextField | null) => {
    if (!field) {
        return
    }

    emit('cancel-field', field)
}

const handleRetryField = (field: TranslationTextField | null) => {
    if (!field) {
        return
    }

    emit('retry-field', field)
}

const handleStart = () => {
    if (!selectedSource.value || !canStart.value || sameLanguageSelection.value) {
        return
    }

    emit('start', {
        sourcePostId: selectedSource.value.id,
        sourceLanguage: selectedSource.value.language,
        targetLanguage: targetLanguage.value,
        scopes: [...selectedScopes.value],
        action: selectedTargetStatus.value?.action || 'create',
        targetState: selectedTargetStatus.value?.state || 'missing',
        targetPostId: selectedTargetStatus.value?.postId || null,
    })
}
</script>

<style lang="scss" scoped src="./post-translation-workflow-dialog.scss"></style>
