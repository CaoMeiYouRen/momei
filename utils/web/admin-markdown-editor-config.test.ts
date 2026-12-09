import { describe, expect, it } from 'vitest'
import type { CodeMirrorExtension } from 'md-editor-v3'
import { disableLinkShortener } from './admin-markdown-editor-config'

describe('disableLinkShortener', () => {
    it('移除 linkShortener 并保留其他 CodeMirror 扩展', () => {
        const extensions = [
            { type: 'lineWrapping', extension: [] },
            { type: 'linkShortener', extension: [], options: { maxLength: 30 } },
            { type: 'markdown', extension: [] },
        ] as CodeMirrorExtension[]

        expect(disableLinkShortener(extensions).map((extension) => extension.type)).toEqual([
            'lineWrapping',
            'markdown',
        ])
    })
})
