import { describe, expect, it, vi } from 'vitest'
import { defineComponent } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import MavonEditorClient from './mavon-editor-client.client.vue'
import MarkdownEditorPreview from './markdown-editor-preview.vue'

const { configCalls } = vi.hoisted(() => ({
    configCalls: [] as Record<string, unknown>[],
}))

vi.mock('md-editor-v3', () => ({
    config: (options: Record<string, unknown>) => {
        configCalls.push(options)
    },
    MdEditor: { name: 'MdEditor' },
}))

vi.mock('@/composables/use-upload', () => ({
    useUpload: () => ({ uploadFile: vi.fn() }),
    UploadType: { IMAGE: 'image' },
}))

const RichTextEditorStub = defineComponent({
    name: 'CaomeiRichTextEditor',
    props: {
        modelValue: { type: String, default: '' },
        kernel: { type: Object, default: undefined },
        placeholder: { type: String, default: undefined },
        disabled: { type: Boolean, default: false },
        readonly: { type: Boolean, default: false },
        height: { type: String, default: undefined },
        toolbars: { type: Array, default: undefined },
        uploader: { type: Function, default: undefined },
        label: { type: String, default: undefined },
        noKatex: { type: Boolean, default: false },
        codeTheme: { type: String, default: undefined },
        previewComponent: { type: [Object, Function], default: undefined },
    },
    template: '<div class="rich-text-editor-stub" />',
})

describe('MavonEditorClient', () => {
    it('预览复用站内管线：过滤内置 code/katex 插件并挂载项目预览组件', async () => {
        const wrapper = await mountSuspended(MavonEditorClient, {
            props: { modelValue: '', postId: 'post-1' },
            global: { stubs: { CaomeiRichTextEditor: RichTextEditorStub } },
        })

        const config = configCalls[0]
        expect(config).toBeDefined()
        const filter = config?.markdownItPlugins as (plugins: { type: string }[]) => { type: string }[]
        expect(filter([{ type: 'code' }, { type: 'image' }, { type: 'katex' }])).toEqual([{ type: 'image' }])

        const editor = wrapper.findComponent(RichTextEditorStub)
        expect(editor.props('noKatex')).toBe(true)
        expect(editor.props('codeTheme')).toBe('github')
        expect(editor.props('previewComponent')).toBe(MarkdownEditorPreview)
    })
})
