import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatDate as _formatDate, formatDateTime as _formatDateTime, getRelativeTime, isFutureDate } from '@/utils/shared/date'
import { authClient } from '@/lib/auth-client'

/**
 * 将 i18n 的 locale 转换为日期库（如 dayjs）识别的 locale
 */
export const dateLocaleMap: Record<string, string> = {
    'zh-CN': 'zh-cn',
    'en-US': 'en',
    'zh-TW': 'zh-tw',
    'ko-KR': 'ko',
    'ja-JP': 'ja',
}

type UseI18nDateReturn = ReturnType<typeof createUseI18nDate>

function createUseI18nDate() {
    const { locale } = useI18n()
    const session = authClient.useSession()

    const userTimezone = computed(() => {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        const user = session.value?.data?.user
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
        if (typeof user === 'object' && user !== null && 'timezone' in user && typeof user.timezone === 'string') {
            return user.timezone
        }

        return undefined
    })
    const currentLocale = computed(() => dateLocaleMap[locale.value] || locale.value.toLowerCase())

    const formatDate = (date: string | number | Date | null | undefined, format?: string) => {
        if (!date) {
            return '-'
        }
        return _formatDate(date, format, currentLocale.value, userTimezone.value)
    }

    const formatDateTime = (date: string | number | Date | null | undefined, format?: string) => {
        if (!date) {
            return '-'
        }
        return _formatDateTime(date, format, currentLocale.value, userTimezone.value)
    }

    const relativeTime = (date: string | number | Date | null | undefined) => {
        if (!date) {
            return '-'
        }
        return getRelativeTime(date, {
            locale: currentLocale.value,
            tz: userTimezone.value,
        })
    }

    const isFuture = (date: string | number | Date | null | undefined) => {
        if (!date) {
            return false
        }

        return isFutureDate(date, new Date(), userTimezone.value)
    }

    return {
        formatDate,
        formatDateTime,
        relativeTime,
        isFuture,
        d: formatDateTime, // Alias for template usage
    }
}

export function useI18nDate(...args: Parameters<typeof createUseI18nDate>): UseI18nDateReturn {
    return createUseI18nDate(...args)
}

