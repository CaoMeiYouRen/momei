import sanitizeHtml from 'sanitize-html'
import { getPublicSettings, resolvePublicLocalizedSettingsFromValues } from '~/server/services/public-settings'
import { resolveAppLocaleCode } from '~/i18n/config/locale-registry'
import { resolveGoogleAdSenseAccount } from '~/server/utils/ad-network-config'
import { detectRequestAuthLocale, mapAuthLocaleToAppLocale } from '~/server/utils/locale'
import { getLocalizedFallbackChain, serializeLocalizedStringList } from '~/utils/shared/localized-settings'
import { PUBLIC_SETTING_KEYS, SettingKey, type ResolvedLocalizedSetting, type SettingValue } from '~/types/setting'
import { buildRuntimeApiCacheKey, withRuntimeApiCache } from '@/server/utils/api-runtime-cache'

const FOOTER_CODE_SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
    allowedTags: ['a', 'span', 'div', 'p', 'br', 'strong', 'em', 'small', 'ul', 'ol', 'li', 'img'],
    allowedAttributes: {
        a: ['href', 'title', 'target', 'rel'],
        img: ['src', 'alt', 'width', 'height', 'loading'],
        span: ['class'],
        div: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
}

function sanitizeFooterCode(value: unknown) {
    if (typeof value !== 'string' || !value) {
        return value ?? null
    }

    return sanitizeHtml(value, FOOTER_CODE_SANITIZE_OPTIONS)
}

const PUBLIC_SETTINGS_CACHE_TTL_SECONDS = 60
const PUBLIC_SETTINGS_CACHE_NAMESPACE = 'settings:public'

function isEnabledSetting(value: string | null | undefined, fallback = false): boolean {
    return (value ?? (fallback ? 'true' : 'false')) === 'true'
}

function resolveOptionalBooleanSetting(value: string | null | undefined): boolean | null {
    return value === null || value === undefined ? null : value === 'true'
}

function asStringSetting(value: SettingValue | undefined): string | null | undefined {
    return typeof value === 'string' ? value : undefined
}

/**
 * 获取公开站点配置
 * GET /api/settings/public
 */
export default defineEventHandler(async (event) => {
    try {
        if (process.env.NODE_ENV !== 'production') {
            console.info('[momei-perf] scope=settings-public stage=entered durationMs=0')
        }
        // 先把认证边界 locale 映射回 AppLocaleCode，再进入 settings 读取，
        // 确保前后台 locale 口径一致且可命中同一缓存 key。
        const requestedLocale = resolveAppLocaleCode(mapAuthLocaleToAppLocale(detectRequestAuthLocale(event)))
        const cacheKey = buildRuntimeApiCacheKey(PUBLIC_SETTINGS_CACHE_NAMESPACE, requestedLocale)
        // 公共配置属于高频低实时性读场景，60 秒短 TTL 用于削峰，
        // 配置变更后的短暂陈旧窗口可接受。
        return await withRuntimeApiCache({
            event,
            key: cacheKey,
            namespace: PUBLIC_SETTINGS_CACHE_NAMESPACE,
            ttlSeconds: PUBLIC_SETTINGS_CACHE_TTL_SECONDS,
            isSharedPublicResponse: true,
            loader: async () => {
                const settings = await getPublicSettings([...PUBLIC_SETTING_KEYS, SettingKey.COMMERCIAL_SPONSORSHIP])

                if (!settings) {
                    throw createError({
                        statusCode: 503,
                        statusMessage: 'Database unavailable',
                    })
                }

                const fallbackChain = getLocalizedFallbackChain(requestedLocale)
                const localizedSettings = resolvePublicLocalizedSettingsFromValues(settings, [
                    SettingKey.SITE_TITLE,
                    SettingKey.SITE_DESCRIPTION,
                    SettingKey.SITE_KEYWORDS,
                    SettingKey.SITE_OPERATOR,
                    SettingKey.SITE_COPYRIGHT_OWNER,
                ], requestedLocale)
                const commercialRaw = settings[SettingKey.COMMERCIAL_SPONSORSHIP]

                const createEmptyLocalizedResolved = (key: SettingKey): ResolvedLocalizedSetting => ({
                    key,
                    value: null,
                    requestedLocale,
                    resolvedLocale: null,
                    fallbackChain,
                    usedFallback: false,
                    usedLegacyValue: false,
                })

                // 以下字段统一补“空的 resolved 结构”，避免响应层出现 null/undefined 结构分叉。
                const localizedTitle: ResolvedLocalizedSetting = localizedSettings[SettingKey.SITE_TITLE] ?? createEmptyLocalizedResolved(SettingKey.SITE_TITLE)
                const localizedDescription: ResolvedLocalizedSetting = localizedSettings[SettingKey.SITE_DESCRIPTION] ?? createEmptyLocalizedResolved(SettingKey.SITE_DESCRIPTION)
                const localizedKeywords: ResolvedLocalizedSetting = localizedSettings[SettingKey.SITE_KEYWORDS] ?? createEmptyLocalizedResolved(SettingKey.SITE_KEYWORDS)
                const localizedOperator: ResolvedLocalizedSetting = localizedSettings[SettingKey.SITE_OPERATOR] ?? createEmptyLocalizedResolved(SettingKey.SITE_OPERATOR)
                const localizedCopyrightOwner: ResolvedLocalizedSetting = localizedSettings[SettingKey.SITE_COPYRIGHT_OWNER] ?? createEmptyLocalizedResolved(SettingKey.SITE_COPYRIGHT_OWNER)

                const siteName = settings[SettingKey.SITE_NAME] || ''
                const siteTitle = typeof localizedTitle?.value === 'string' ? localizedTitle.value : ''
                const siteDescription = typeof localizedDescription?.value === 'string' ? localizedDescription.value : ''
                let siteKeywords = ''
                if (Array.isArray(localizedKeywords?.value)) {
                    siteKeywords = serializeLocalizedStringList(localizedKeywords.value)
                } else if (typeof localizedKeywords?.value === 'string') {
                    siteKeywords = localizedKeywords.value
                }
                const siteOperator = typeof localizedOperator?.value === 'string' ? localizedOperator.value : ''
                const localizedCopyrightText = typeof localizedCopyrightOwner?.value === 'string'
                    ? localizedCopyrightOwner.value
                    : ''
                const resolvedSiteTitle = siteTitle || siteName
                const resolvedCopyrightOwner = localizedCopyrightText || siteOperator || resolvedSiteTitle
                let resolvedCopyrightOwnerLocale = localizedTitle.resolvedLocale

                if (localizedCopyrightText) {
                    resolvedCopyrightOwnerLocale = localizedCopyrightOwner.resolvedLocale
                } else if (siteOperator) {
                    resolvedCopyrightOwnerLocale = localizedOperator.resolvedLocale
                }

                return {
                    code: 200,
                    data: {
                        siteName: siteName || resolvedSiteTitle,
                        siteTitle: resolvedSiteTitle,
                        siteDescription,
                        siteKeywords,
                        postCopyright: settings[SettingKey.POST_COPYRIGHT],
                        siteCopyrightOwner: resolvedCopyrightOwner,
                        siteCopyrightStartYear: settings[SettingKey.SITE_COPYRIGHT_START_YEAR],
                        defaultLanguage: settings[SettingKey.DEFAULT_LANGUAGE],
                        baiduAnalytics: settings[SettingKey.BAIDU_ANALYTICS],
                        googleAnalytics: settings[SettingKey.GOOGLE_ANALYTICS],
                        clarityAnalytics: settings[SettingKey.CLARITY_ANALYTICS],
                        umamiAnalytics: settings[SettingKey.UMAMI_ANALYTICS],
                        siteLogo: settings[SettingKey.SITE_LOGO],
                        siteFavicon: settings[SettingKey.SITE_FAVICON],
                        siteOperator,
                        contactEmail: settings[SettingKey.CONTACT_EMAIL],
                        feedbackUrl: settings[SettingKey.FEEDBACK_URL],
                        googleAdsenseAccount: resolveGoogleAdSenseAccount(typeof commercialRaw === 'string' ? commercialRaw : null),
                        showComplianceInfo: isEnabledSetting(asStringSetting(settings[SettingKey.SHOW_COMPLIANCE_INFO])),
                        icpLicenseNumber: settings[SettingKey.ICP_LICENSE_NUMBER],
                        publicSecurityNumber: settings[SettingKey.PUBLIC_SECURITY_NUMBER],
                        footerCode: sanitizeFooterCode(settings[SettingKey.FOOTER_CODE]),
                        travellingsEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.TRAVELLINGS_ENABLED]), true),
                        travellingsHeaderEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.TRAVELLINGS_HEADER_ENABLED]), true),
                        travellingsFooterEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.TRAVELLINGS_FOOTER_ENABLED]), true),
                        travellingsSidebarEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.TRAVELLINGS_SIDEBAR_ENABLED]), true),
                        live2dEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.LIVE2D_ENABLED])),
                        live2dScriptUrl: settings[SettingKey.LIVE2D_SCRIPT_URL] || '',
                        live2dModelUrl: settings[SettingKey.LIVE2D_MODEL_URL] || '',
                        live2dOptionsJson: settings[SettingKey.LIVE2D_OPTIONS_JSON] || '',
                        live2dMobileEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.LIVE2D_MOBILE_ENABLED])),
                        live2dMinWidth: Number(settings[SettingKey.LIVE2D_MIN_WIDTH] || 1024),
                        live2dDataSaverBlock: settings[SettingKey.LIVE2D_DATA_SAVER_BLOCK] !== 'false',
                        canvasNestEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.CANVAS_NEST_ENABLED])),
                        canvasNestOptionsJson: settings[SettingKey.CANVAS_NEST_OPTIONS_JSON] || '',
                        canvasNestMobileEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.CANVAS_NEST_MOBILE_ENABLED])),
                        canvasNestMinWidth: Number(settings[SettingKey.CANVAS_NEST_MIN_WIDTH] || 1024),
                        canvasNestDataSaverBlock: settings[SettingKey.CANVAS_NEST_DATA_SAVER_BLOCK] !== 'false',
                        effectsMobileEnabled: resolveOptionalBooleanSetting(asStringSetting(settings[SettingKey.EFFECTS_MOBILE_ENABLED])),
                        effectsMinWidth: settings[SettingKey.EFFECTS_MIN_WIDTH] === null || settings[SettingKey.EFFECTS_MIN_WIDTH] === undefined ? null : Number(settings[SettingKey.EFFECTS_MIN_WIDTH]),
                        effectsDataSaverBlock: settings[SettingKey.EFFECTS_DATA_SAVER_BLOCK] === null || settings[SettingKey.EFFECTS_DATA_SAVER_BLOCK] === undefined ? null : settings[SettingKey.EFFECTS_DATA_SAVER_BLOCK] !== 'false',
                        aiEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.AI_ENABLED])),
                        asrEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.ASR_ENABLED])) || ((
                            !!process.env.ASR_API_KEY
                            || !!settings[SettingKey.VOLCENGINE_APP_ID]
                        ) && asStringSetting(settings[SettingKey.ASR_ENABLED]) !== 'false'),
                        ttsEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.TTS_ENABLED])) || (!!process.env.TTS_API_KEY && asStringSetting(settings[SettingKey.TTS_ENABLED]) !== 'false'),
                        externalFeedEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.EXTERNAL_FEED_ENABLED])),
                        externalFeedHomeEnabled: isEnabledSetting(asStringSetting(settings[SettingKey.EXTERNAL_FEED_HOME_ENABLED])),
                        externalFeedHomeLimit: Number(settings[SettingKey.EXTERNAL_FEED_HOME_LIMIT] || 6),
                        webPushEnabled: Boolean(settings[SettingKey.WEB_PUSH_VAPID_PUBLIC_KEY]),
                        webPushPublicKey: settings[SettingKey.WEB_PUSH_VAPID_PUBLIC_KEY] || '',
                        i18n: {
                            locale: localizedTitle.requestedLocale,
                            fallbackChain,
                            resolvedLocales: {
                                siteTitle: localizedTitle.resolvedLocale,
                                siteDescription: localizedDescription.resolvedLocale,
                                siteKeywords: localizedKeywords.resolvedLocale,
                                siteOperator: localizedOperator.resolvedLocale,
                                siteCopyrightOwner: resolvedCopyrightOwnerLocale,
                            },
                        },
                    },
                }
            },
        })
    } catch (error: unknown) {
        if (typeof error === 'object' && error !== null && 'statusCode' in error) {
            throw error
        }

        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch public settings',
        })
    }
})
