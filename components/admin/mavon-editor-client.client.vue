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
        />
    </div>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { config, MdEditor } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'
import { useUpload, UploadType } from '@/composables/use-upload'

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
}
</style>
