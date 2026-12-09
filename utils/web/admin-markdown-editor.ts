import type { CodeMirrorExtension } from 'md-editor-v3'

/**
 * 移除 md-editor-v3 内置的 `linkShortener` 扩展。
 *
 * 该扩展默认把超过 30 字符的 URL 替换为 `...`，点击后才展开；在编辑器里
 * 无法直接核对图片地址等长 URL。项目要求默认展开，故从 CodeMirror 扩展
 * 列表中移除，而不是把它调成更大的 `maxLength`（避免保留无意义的扫描开销）。
 */
export function disableLinkShortener(extensions: CodeMirrorExtension[]): CodeMirrorExtension[] {
    return extensions.filter((extension) => extension.type !== 'linkShortener')
}
