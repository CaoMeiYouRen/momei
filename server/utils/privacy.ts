/**
 * 服务器端隐私保护工具函数
 * 用于在日志输出中对敏感信息进行脱敏处理
 */

import {
    maskEmail as baseMaskEmail,
    maskPhone as baseMaskPhone,
    maskUserId as baseMaskUserId,
    maskIP as baseMaskIP,
    maskString as baseMaskString,
} from '@/utils/shared/privacy'

/**
 * 判断是否为开发环境
 */
const isDevelopment = () => process.env.NODE_ENV === 'development'

/**
 * 脱敏邮箱地址
 * 开发环境显示完整邮箱，生产环境对用户名部分进行脱敏
 * 例如：test@example.com -> t***t@example.com
 */
export function maskEmail(email: string): string {
    if (!email || typeof email !== 'string') {
        return email
    }

    // 开发环境显示完整邮箱
    if (isDevelopment()) {
        return email
    }

    return baseMaskEmail(email)
}

/**
 * 脱敏手机号码
 * 开发环境显示完整手机号，生产环境对中间部分进行脱敏
 * 支持E164格式（+86138****5678）和普通格式（138****5678）
 */
export function maskPhone(phone: string): string {
    if (!phone || typeof phone !== 'string') {
        return phone
    }

    // 开发环境显示完整手机号
    if (isDevelopment()) {
        return phone
    }

    return baseMaskPhone(phone)
}/**
 * 脱敏用户ID
 * 开发环境显示完整ID，生产环境只显示前4位和后4位
 * 例如：1234567890abcdef -> 1234****cdef
 */
export function maskUserId(userId: string): string {
    if (!userId || typeof userId !== 'string') {
        return userId
    }

    // 开发环境显示完整ID
    if (isDevelopment()) {
        return userId
    }

    return baseMaskUserId(userId)
}

/**
 * 脱敏IP地址
 * 开发环境显示完整IP，生产环境对最后一段进行脱敏
 * 例如：192.168.1.100 -> 192.168.1.***
 */
export function maskIP(ip: string): string {
    if (!ip || typeof ip !== 'string') {
        return ip
    }

    // 开发环境显示完整IP
    if (isDevelopment()) {
        return ip
    }

    return baseMaskIP(ip)
}

/**
 * 脱敏通用字符串
 * 开发环境显示完整字符串，生产环境对中间部分进行脱敏
 */
export function maskString(str: string, showStart = 2, showEnd = 2): string {
    if (!str || typeof str !== 'string') {
        return str
    }

    // 开发环境显示完整字符串
    if (isDevelopment()) {
        return str
    }

    return baseMaskString(str, showStart, showEnd)
}

/** 日志安全对象的取值面：脱敏后只保留可安全序列化的标量。 */
export type SafeLogValue = string | number | boolean | null | undefined

function isSafeLogValue(value: unknown): value is SafeLogValue {
    return value === null
        || value === undefined
        || typeof value === 'string'
        || typeof value === 'number'
        || typeof value === 'boolean'
}

/**
 * 创建安全的日志对象，自动脱敏敏感字段。
 *
 * 返回值按入参键收窄；非敏感字段保留原标量，对象 / 函数等非标量统一字符串化，
 * 避免把未脱敏的结构体直接写进日志。
 */
/** 把任意值转成日志可用的字符串：标量直转，对象走 JSON，避免出现 `[object Object]`。 */
function stringifyLogValue(value: unknown): string {
    if (typeof value === 'string') {
        return value
    }
    if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
        return String(value)
    }
    try {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
        return JSON.stringify(value) ?? ''
    } catch {
        return ''
    }
}

/** 敏感字段的掩码入参：只接受标量，结构化值直接按 [REDACTED] 处理，避免部分泄漏。 */
function toSensitiveScalar(value: unknown): string | null {
    if (typeof value === 'string') {
        return value
    }
    if (typeof value === 'number' || typeof value === 'bigint' || typeof value === 'boolean') {
        return String(value)
    }
    return null
}

export function createSafeLogData<T extends Record<string, unknown>>(data: T): Record<keyof T, SafeLogValue> {
    const safeData: Record<string, SafeLogValue> = {}

    for (const [key, value] of Object.entries(data)) {
        if (value === null || value === undefined) {
            safeData[key] = value
            continue
        }

        const lowerKey = key.toLowerCase()
        const sensitiveScalar = toSensitiveScalar(value)

        // 邮箱字段
        if (lowerKey.includes('email') || lowerKey === 'mail') {
            safeData[key] = sensitiveScalar === null ? '[REDACTED]' : maskEmail(sensitiveScalar)
        } else if (lowerKey.includes('phone') || lowerKey.includes('mobile') || lowerKey.includes('tel')) {
            // 手机号字段
            safeData[key] = sensitiveScalar === null ? '[REDACTED]' : maskPhone(sensitiveScalar)
        } else if (lowerKey.includes('userid') || lowerKey === 'uid' || lowerKey === 'id') {
            // 用户ID字段
            safeData[key] = sensitiveScalar === null ? '[REDACTED]' : maskUserId(sensitiveScalar)
        } else if (lowerKey.includes('ip') || lowerKey.includes('addr')) {
            // IP地址字段
            safeData[key] = sensitiveScalar === null ? '[REDACTED]' : maskIP(sensitiveScalar)
        } else if (lowerKey.includes('password') || lowerKey.includes('token') || lowerKey.includes('secret') || lowerKey.includes('key')) {
            // 密码、token等敏感字段完全隐藏
            safeData[key] = '[REDACTED]'
        } else {
            // 其他字段保留原值；非标量降级为字符串
            safeData[key] = isSafeLogValue(value) ? value : stringifyLogValue(value)
        }
    }

    return safeData as Record<keyof T, SafeLogValue>
}
