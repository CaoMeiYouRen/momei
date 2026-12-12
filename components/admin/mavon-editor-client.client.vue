<template>
    <div
        class="admin-markdown-editor"
        :class="containerClass"
        :style="containerStyle"
        @keydown="handleKeydown"
    >
        <CaomeiRichTextEditor
            v-model="model"
            class="admin-markdown-editor__instance"
            :kernel="editorKernel"
            :placeholder="placeholder"
            :disabled="disabled"
            :readonly="readonly"
            :height="height"
            :toolbars="mdToolbars"
            :uploader="uploader"
            :label="label"
            :no-katex="true"
            :code-theme="'github'"
            :preview-component="MarkdownEditorPreview"
            :sanitize="sanitizeRenderedMarkdownHtml"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { config, MdEditor } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'
import type { MarkdownIt } from 'markdown-it'
import { applyMarkdownRendererPlugins, sanitizeRenderedMarkdownHtml, type MarkdownRendererInstance } from '@/utils/shared/markdown'
import { disableLinkShortener } from '@/utils/web/admin-markdown-editor-config'
import { useUpload, UploadType } from '@/composables/use-upload'
import MarkdownEditorPreview from './markdown-editor-preview.vue'

/**
 * 管理端 Markdown 编辑器适配层。
 *
 * 实现已由 `mavon-editor` 切换为 caomei-ui `CaomeiRichTextEditor`（内核 `md-editor-v3`），
 * 组件名与 `v-model` 契约保持不变；回滚需恢复本文件、`utils/web/admin-markdown-editor.ts`（含测试）
 * 与 `mavon-editor` 依赖，或整体 revert 本批提交。
 * `@img-add` 旧契约不再触发（上传由 `uploader` 直接回填 Markdown），`@save` 仍由 Ctrl/Cmd+S 触发。
 *
 * caomei-ui 1.6.0 起编辑器内核改为可选 peer 注入：浏览器构建必须显式传入 `kernel`
 * （`MdEditor` + `config`）并引入 `md-editor-v3/lib/style.css`，否则运行期说明符无法解析，
 * 组件会落到「内核不可用」占位。
 */
const props = withDefaults(defineProps<{
    language?: string
    toolbars?: Record<string, boolean> | null
    toolbarsBackground?: string
    editorBackground?: string
    previewBackground?: string
    boxShadow?: boolean
    externalLink?: boolean | Record<string, (...args: string[]) => string | false>
    codeStyle?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    height?: string
    label?: string
    postId?: string | null
}>(), {
    language: undefined,
    toolbars: null,
    toolbarsBackground: undefined,
    editorBackground: undefined,
    previewBackground: undefined,
    boxShadow: false,
    externalLink: false,
    codeStyle: 'github',
    placeholder: undefined,
    disabled: false,
    readonly: false,
    height: undefined,
    label: undefined,
    postId: null,
})

const model = defineModel<string>({ default: '' })
const attrs = useAttrs()

/*
 * 预览复用站点的 markdown-it 渲染管线：容器块 / GitHub 警报 / emoji / KaTeX /
 * 代码高亮与代码组都与文章正文一致，避免「预览好看、发布走样」。
 * md-editor-v3 自带 md 实例与本站 markdown-it 版本可能不同，运行时只看方法兼容，
 * 类型在边界处收窄。
 */
config({
    markdownItConfig(md) {
        applyMarkdownRendererPlugins(md as unknown as MarkdownRendererInstance, { html: true })
        return md as unknown as MarkdownIt
    },
    /**
     * 过滤 md-editor-v3 内置的 code / katex 插件：两者会覆盖站点 markdown-it 管线的
     * fence / math 渲染器，导致预览代码块样式与正文不一致、数学公式出现额外 `<$>` 标签。
     * 过滤后由站点管线（`applyMarkdownRendererPlugins`）负责渲染。
     */
    markdownItPlugins(plugins) {
        return plugins.filter((plugin) => plugin.type !== 'code' && plugin.type !== 'katex')
    },
    /* 图片 / 长链接默认展示完整地址，避免内置 linkShortener 把 URL 缩略成 `...`。 */
    codeMirrorExtensions(extensions) {
        return disableLinkShortener(extensions)
    },
})

/** caomei-ui 1.6.0 起的可选 peer 内核注入（浏览器构建必需）。 */
const editorKernel = { MdEditor, config }
const { uploadFile } = useUpload({ type: UploadType.IMAGE, postId: () => props.postId })

const TOOLBAR_ALIASES: Record<string, string> = {
    bold: 'bold',
    italic: 'italic',
    header: 'title',
    quote: 'quote',
    unorderedlist: 'unordered-list',
    orderedlist: 'ordered-list',
    link: 'link',
    imagelink: 'image',
    code: 'code',
    table: 'table',
    subfield: 'preview',
    fullscreen: 'fullscreen',
    readmodel: 'previewOnly',
    undo: 'revoke',
    redo: 'next',
}

/** 把旧 mavon toolbar 开关映射为 md-editor-v3 的字符串工具栏；未传时使用编辑器默认。 */
const mdToolbars = computed(() => {
    if (!props.toolbars) {
        return undefined
    }
    const list = Object.entries(props.toolbars)
        .filter(([, enabled]) => enabled)
        .map(([key]) => TOOLBAR_ALIASES[key.toLowerCase()] ?? key)
    return list.length > 0 ? list : undefined
})

const containerClass = computed(() => ({
    'admin-markdown-editor--readonly': props.readonly,
    'admin-markdown-editor--disabled': props.disabled,
}))

const containerStyle = computed(() => ({
    '--momei-md-toolbar-bg': props.toolbarsBackground,
    '--momei-md-editor-bg': props.editorBackground,
    '--momei-md-preview-bg': props.previewBackground,
}))

const uploader = async (files: File[]): Promise<string[]> => {
    const urls = await Promise.all(files.map(async (file) => uploadFile(file)))
    return urls.filter((url): url is string => Boolean(url))
}

const handleKeydown = (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        const onSave = attrs.onSave as (() => void) | undefined
        if (onSave) {
            event.preventDefault()
            onSave()
        }
    }
}
</script>

<style lang="scss" scoped>
.admin-markdown-editor {
    width: 100%;

    :deep(.caomei-rich-text-editor) {
        width: 100%;
        height: 100%;
    }

    /*
     * 长 URL / 图片语法的折行兜底：CodeMirror 默认只给 `overflow-wrap: anywhere`，
     * 遇到无断点的超长链接仍可能横向溢出、被滚动区域截断（看起来像被省略）。
     * 这里显式 pre-wrap + anywhere，保证整条链接完整换行显示。
     */
    :deep(.cm-line) {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: normal;
    }
}
</style>
