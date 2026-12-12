<!-- eslint-disable vue/no-v-html -->
<template>
    <div
        :id="id"
        ref="previewRef"
        class="markdown-body markdown-editor-preview"
        @click="handleClick"
        v-html="renderedHtml"
    />

    <!-- 预览大图 Lightbox；与正文保持同一交互 -->
    <CaomeiDialog
        :open="lightboxVisible"
        modal
        :show-header="false"
        :style="{background: 'transparent', border: 'none', boxShadow: 'none', padding: 0, width: 'auto', maxWidth: '90vw', maxHeight: '90vh', overflow: 'hidden'}"
        @update:open="lightboxVisible = $event"
    >
        <div class="lightbox-wrapper" @click="lightboxVisible = false">
            <img :src="lightboxImage" class="lightbox-image">
        </div>
    </CaomeiDialog>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { copyRenderedMarkdownCode, enhanceRenderedMarkdownTables, initRenderedMarkdownCodeGroups } from '@/utils/web/rendered-markdown'
import { sanitizeRenderedMarkdownHtml } from '@/utils/shared/markdown'

/**
 * md-editor-v3 自定义预览组件。
 *
 * 编辑器内置预览的 code / katex 插件会覆盖站点 markdown-it 管线；本组件接收编辑器
 * 已由站点管线生成的 HTML，用正文同款 `.markdown-body` 排版，并补跑代码组 / 表格增强，
 * 避免「预览好看、发布走样」。
 */
defineOptions({ inheritAttrs: false })

const props = defineProps<{
    html?: string
    id?: string
}>()

const { t } = useI18n()
const previewRef = ref<HTMLElement | null>(null)
const lightboxVisible = ref(false)
const lightboxImage = ref('')

const renderedHtml = computed(() => sanitizeRenderedMarkdownHtml(props.html || ''))

function enhancePreview() {
    initRenderedMarkdownCodeGroups(previewRef.value)
    enhanceRenderedMarkdownTables(previewRef.value, { label: t('common.table_region') })
}

onMounted(() => {
    void nextTick(enhancePreview)
})

watch(() => props.html, () => {
    void nextTick(enhancePreview)
})

function handleClick(event: MouseEvent) {
    const target = event.target as HTMLElement

    if (target.tagName === 'IMG' && target.closest('.markdown-body')) {
        lightboxImage.value = (target as HTMLImageElement).src
        lightboxVisible.value = true
        return
    }

    const copyButton = target.closest('.copy-code-button')
    if (copyButton instanceof HTMLElement) {
        void copyRenderedMarkdownCode(copyButton)
    }
}
</script>

<style lang="scss" scoped>
.lightbox-wrapper {
    cursor: zoom-out;
}

.lightbox-image {
    display: block;
    max-width: 90vw;
    max-height: 90vh;
    object-fit: contain;
}

.markdown-editor-preview {
    min-height: 100%;
    padding: 1rem 1.25rem;
    overflow-wrap: anywhere;
}
</style>
