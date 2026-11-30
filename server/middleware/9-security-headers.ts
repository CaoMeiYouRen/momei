import { defineEventHandler, getRequestProtocol, setHeader } from 'h3'

/**
 * 统一安全响应头。
 *
 * CSP 只设置不会破坏现有 Nuxt/内联脚本的指令，避免为了安全头引入白屏；
 * 需要更严格脚本策略时，应在反向代理或后续独立变更中按 nonce/hash 推进。
 */
export default defineEventHandler((event) => {
    setHeader(event, 'X-Content-Type-Options', 'nosniff')
    setHeader(event, 'X-Frame-Options', 'SAMEORIGIN')
    setHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
    setHeader(event, 'Permissions-Policy', 'camera=(), microphone=(self), geolocation=()')
    setHeader(event, 'Content-Security-Policy', 'frame-ancestors \'self\'; object-src \'none\'; base-uri \'self\'')

    const protocol = getRequestProtocol(event, { xForwardedProto: true })
    if (protocol === 'https') {
        setHeader(event, 'Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
    }
})
