import { ref } from 'vue'
import type { LocaleOption } from '@/types/utils'

const contentLanguage = ref<string | null>(null)

function isLocaleOption(value: unknown): value is LocaleOption {
    return typeof value === 'object' && value !== null
        && 'code' in value
        && typeof (value as LocaleOption).code === 'string'
}

type UseAdminI18nReturn = ReturnType<typeof createUseAdminI18n>

function createUseAdminI18n() {
    const { locales, t } = useI18n()

    const setContentLanguage = (lang: string | null) => {
        contentLanguage.value = lang
    }

    const availableLocales = computed(() => [
        { label: t('common.all_languages'), value: null },
        ...(Array.isArray(locales.value) ? locales.value : []).filter(isLocaleOption).map((locale) => ({
            label: t(`common.languages.${locale.code}`),
            value: locale.code,
        })),
    ])

    return {
        contentLanguage,
        setContentLanguage,
        availableLocales,
    }
}

export function useAdminI18n(...args: Parameters<typeof createUseAdminI18n>): UseAdminI18nReturn {
    return createUseAdminI18n(...args)
}

