import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import duration from 'dayjs/plugin/duration'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'
import 'dayjs/locale/zh-tw'
import 'dayjs/locale/ko'
import 'dayjs/locale/ja'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(duration)
dayjs.extend(relativeTime)

/**
 * 格式化日期
 * @param date 日期
 * @param format 格式，默认为 'YYYY-MM-DD'
 * @param locale 语言，默认为 'zh-cn'
 * @param tz 时区
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: string | Date | number, format = 'YYYY-MM-DD', locale = 'zh-cn', tz?: string): string => {
    if (!date) {
        return ''
    }
    let d = dayjs(date).locale(locale)
    if (tz) {
        d = d.tz(tz)
    }
    return d.format(format)
}

/**
 * 格式化日期时间
 * @param date 日期
 * @param format 格式，默认为 'YYYY-MM-DD HH:mm:ss'
 * @param locale 语言，默认为 'zh-cn'
 * @param tz 时区
 * @returns 格式化后的日期时间字符串
 */
export const formatDateTime = (date: string | Date | number, format = 'YYYY-MM-DD HH:mm:ss', locale = 'zh-cn', tz?: string): string => {
    if (!date) {
        return ''
    }
    let d = dayjs(date).locale(locale)
    if (tz) {
        d = d.tz(tz)
    }
    return d.format(format)
}

export const getRelativeTime = (
    date: string | Date | number,
    options: {
        locale?: string
        tz?: string
        baseDate?: string | Date | number
        maxDays?: number
        fallbackFormat?: string
    } = {},
): string => {
    if (!date) {
        return ''
    }

    const locale = options.locale || 'zh-cn'
    let target = dayjs(date).locale(locale)
    let base = dayjs(options.baseDate || new Date()).locale(locale)

    if (options.tz) {
        target = target.tz(options.tz)
        base = base.tz(options.tz)
    }

    if (Math.abs(target.diff(base, 'day', true)) > (options.maxDays || 30)) {
        return formatDate(date, options.fallbackFormat || 'YYYY-MM-DD', locale, options.tz)
    }

    return target.from(base)
}

export const isFutureDate = (
    date: string | Date | number,
    baseDate: string | Date | number = new Date(),
    tz?: string,
): boolean => {
    if (!date) {
        return false
    }

    let target = dayjs(date)
    let base = dayjs(baseDate)

    if (tz) {
        target = target.tz(tz)
        base = base.tz(tz)
    }

    return target.valueOf() > base.valueOf()
}

export const getDateTimestamp = (
    date: string | Date | number | null | undefined,
    fallback = 0,
    tz?: string,
): number => {
    if (!date) {
        return fallback
    }

    let parsed = dayjs(date)

    if (tz) {
        parsed = parsed.tz(tz)
    }

    return parsed.isValid() ? parsed.valueOf() : fallback
}

export const addSecondsToDate = (date: string | Date | number, seconds: number): Date => dayjs(date).add(seconds, 'second').toDate()

export const addMillisecondsToDate = (date: string | Date | number, milliseconds: number): Date => dayjs(date).add(milliseconds, 'millisecond').toDate()

export const getUtcDateParts = (date: string | Date | number | null | undefined): { year: string; month: string; day: string } | null => {
    if (!date) {
        return null
    }

    const parsed = dayjs(date)
    if (!parsed.isValid()) {
        return null
    }

    const utcDate = parsed.utc()

    return {
        year: utcDate.format('YYYY'),
        month: utcDate.format('MM'),
        day: utcDate.format('DD'),
    }
}

/**
 * 将秒数转换为 HH:mm:ss 格式
 * @param seconds 秒数
 * @returns HH:mm:ss 格式的字符串
 */
export const secondsToDuration = (seconds?: number | null): string => {
    if (!seconds || Number.isNaN(seconds)) {
        return '00:00:00'
    }
    const dur = dayjs.duration(seconds, 'seconds')
    const hours = Math.floor(dur.asHours())
    const mins = dur.minutes()
    const secs = dur.seconds()
    return [
        hours.toString().padStart(2, '0'),
        mins.toString().padStart(2, '0'),
        secs.toString().padStart(2, '0'),
    ].join(':')
}

/**
 * 将 HH:mm:ss 格式转换为秒数
 * @param durationStr HH:mm:ss 格式的字符串
 * @returns 秒数
 */
export const durationToSeconds = (durationStr?: string | null): number => {
    if (!durationStr) {
        return 0
    }
    const parts = durationStr.split(':').map(Number)
    let totalSeconds = 0
    if (parts.length === 3) {
        // HH:mm:ss
        totalSeconds = (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0)
    } else if (parts.length === 2) {
        // mm:ss
        totalSeconds = (parts[0] || 0) * 60 + (parts[1] || 0)
    } else if (parts.length === 1) {
        // ss
        totalSeconds = (parts[0] || 0)
    }
    return isNaN(totalSeconds) ? 0 : totalSeconds
}
