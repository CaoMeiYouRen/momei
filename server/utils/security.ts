import crypto from 'node:crypto'
import { createError } from 'h3'
import { isValidCustomUrl } from '~/utils/shared/validate'
import { AUTH_SECRET } from '~/utils/shared/env'

export { isValidCustomUrl }

const IS_PRODUCTION = process.env.NODE_ENV === 'production'

function resolveSigningSecret() {
    if (AUTH_SECRET) {
        return AUTH_SECRET
    }

    // 生产环境缺少密钥时必须 fail-closed，禁止把未签名 Cookie 当作可信值。
    if (IS_PRODUCTION) {
        throw createError({
            statusCode: 500,
            statusMessage: 'AUTH_SECRET is not configured',
        })
    }

    return null
}

function safeEqual(left: string, right: string) {
    const leftBuffer = Buffer.from(left)
    const rightBuffer = Buffer.from(right)

    if (leftBuffer.length !== rightBuffer.length) {
        return false
    }

    return crypto.timingSafeEqual(leftBuffer, rightBuffer)
}

/**
 * 为值生成签名
 * @param value 要签名的值
 * @returns 签名后的值 (format: value.signature)
 */
export const signCookieValue = (value: string): string => {
    const secret = resolveSigningSecret()
    if (!secret) {
        return value
    }
    const signature = crypto
        .createHmac('sha256', secret)
        .update(value)
        .digest('base64url')
    return `${value}.${signature}`
}

/**
 * 验证并提取签名后的值
 * @param signedValue 签名后的值 (format: value.signature)
 * @returns 原始值，如果校验失败则返回 null
 */
export const verifyCookieValue = (signedValue: string | undefined): string | null => {
    if (!signedValue) {
        return null
    }

    const secret = resolveSigningSecret()
    if (!secret) {
        return signedValue
    }

    const separatorIndex = signedValue.lastIndexOf('.')
    if (separatorIndex === -1) {
        return null
    }

    const value = signedValue.slice(0, separatorIndex)
    const signature = signedValue.slice(separatorIndex + 1)
    if (!value || !signature) {
        return null
    }

    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(value)
        .digest('base64url')

    if (safeEqual(signature, expectedSignature)) {
        return value
    }

    return null
}
