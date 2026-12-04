import { useDark } from '@vueuse/core'

export const THEME_STORAGE_KEY = 'theme'

type UseThemeModeReturn = ReturnType<typeof createUseThemeMode>

function createUseThemeMode() {
    return useDark({
        selector: 'html',
        attribute: 'class',
        valueDark: 'dark',
        valueLight: '',
        storageKey: THEME_STORAGE_KEY,
    })
}

export function useThemeMode(...args: Parameters<typeof createUseThemeMode>): UseThemeModeReturn {
    return createUseThemeMode(...args)
}

