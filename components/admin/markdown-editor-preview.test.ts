import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import MarkdownEditorPreview from './markdown-editor-preview.vue'

const HTML = [
    '<div class="code-group">',
    '<pre class="hljs" data-title="hello.js"><code class="language-js"><span class="hljs-keyword">console</span>.log(1)</code></pre>',
    '<pre class="hljs" data-title="hello.ts"><code class="language-ts"><span class="hljs-keyword">console</span>.log(2)</code></pre>',
    '</div>',
    '<table><thead><tr><th>标题</th></tr></thead><tbody><tr><td>内容</td></tr></tbody></table>',
    '<div class="katex-display"><span class="katex">x</span></div>',
].join('\n')

const stubs = {
    CaomeiDialog: {
        props: { open: Boolean },
        template: '<div v-if="open" class="dialog"><slot /></div>',
    },
}

describe('MarkdownEditorPreview', () => {
    it('复用正文增强：代码组页签、表格滚动容器与数学公式容器', async () => {
        const wrapper = await mountSuspended(MarkdownEditorPreview, {
            props: { html: HTML },
            global: { stubs },
        })
        await nextTick()
        await nextTick()

        const tabs = wrapper.findAll('.code-group-tabs button')
        expect(tabs).toHaveLength(2)
        expect(tabs[0]?.text()).toBe('hello.js')
        expect(tabs[1]?.text()).toBe('hello.ts')
        expect(wrapper.findAll('.code-group-content pre.active')).toHaveLength(1)

        await tabs[1]!.trigger('click')
        expect(tabs[1]!.classes()).toContain('active')

        expect(wrapper.findAll('.table-scroll')).toHaveLength(1)
        expect(wrapper.find('.markdown-body .katex-display').exists()).toBe(true)
    })
})
