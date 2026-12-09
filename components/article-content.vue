<!-- eslint-disable vue/no-v-html -->
<template>
    <div
        ref="articleRef"
        class="markdown-body"
        @click="handleContentClick"
        v-html="renderedContent"
    />

    <!-- 预览大图 Lightbox -->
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
import { copyRenderedMarkdownCode, enhanceRenderedMarkdownTables, initRenderedMarkdownCodeGroups } from '@/utils/web/rendered-markdown'

const props = defineProps<{
    content: string
}>()

const { t } = useI18n()

const articleRef = ref<HTMLElement | null>(null)
const lightboxVisible = ref(false)
const lightboxImage = ref('')

defineExpose({
    lightboxVisible,
    lightboxImage,
})

const { createMarkdownRenderer, sanitizeRenderedMarkdownHtml } = await import('@/utils/shared/markdown')

/**
 * 处理正文区域的点击事件（代理模式）
 */
const handleContentClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement

    // 1. 处理图片点击（Lightbox）
    if (target.tagName === 'IMG' && target.closest('.markdown-body')) {
        lightboxImage.value = (target as HTMLImageElement).src
        lightboxVisible.value = true
        return
    }

    // 2. 处理代码复制
    const copyButton = target.closest('.copy-code-button')
    if (copyButton instanceof HTMLElement) {
        void copyRenderedMarkdownCode(copyButton)
    }
}

const md = createMarkdownRenderer({
    html: true,
    withAnchor: true,
})

const renderedContent = computed(() => sanitizeRenderedMarkdownHtml(md.render(props.content || '')))

onMounted(() => {
    initRenderedMarkdownCodeGroups(articleRef.value)
    enhanceRenderedMarkdownTables(articleRef.value, { label: t('common.table_region') })
})

watch(() => props.content, () => {
    nextTick(() => {
        initRenderedMarkdownCodeGroups(articleRef.value)
        enhanceRenderedMarkdownTables(articleRef.value, { label: t('common.table_region') })
    })
})
</script>
