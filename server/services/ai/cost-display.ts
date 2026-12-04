import { getSetting } from '@/server/services/setting'
import {
    calculateDisplayCost,
    DEFAULT_AI_COST_FACTORS,
    normalizeAICostFactors,
    resolveProviderCostCurrency,
} from '@/server/utils/ai/cost-governance'
import { parseMaybeJson } from '@/utils/shared/coerce'
import { aiCostFactorsSchema } from '@/utils/schemas/ai'
import { SettingKey } from '@/types/setting'
import type { AICostFactors, AIUsageSnapshot } from '@/types/ai'

export async function getAICostFactors(): Promise<AICostFactors> {
    const rawValue = await getSetting(SettingKey.AI_COST_FACTORS, JSON.stringify(DEFAULT_AI_COST_FACTORS))
    const parsedValue = parseMaybeJson<Record<string, unknown> | null>(rawValue || '', null)
    const validation = aiCostFactorsSchema.safeParse(parsedValue)

    if (!validation.success) {
        return DEFAULT_AI_COST_FACTORS
    }

    return normalizeAICostFactors(validation.data)
}

export async function getAICostDisplayConfig(): Promise<{ currencyCode: string, currencySymbol: string, quotaUnitPrice: number }> {
    const factors = await getAICostFactors()

    return {
        currencyCode: factors.currencyCode,
        currencySymbol: factors.currencySymbol,
        quotaUnitPrice: factors.quotaUnitPrice,
    }
}

export async function estimateAICostBreakdown(options: {
    category?: string | null
    type?: string | null
    usageSnapshot?: AIUsageSnapshot | null
    payload?: unknown
    quotaUnits?: number | null
    provider?: string | null
    providerCost?: number | null
    providerCurrency?: string | null
}): Promise<{ providerCost: number, providerCurrency: string, displayCost: number, costDisplay: { currencyCode: string, currencySymbol: string, quotaUnitPrice: number } }> {
    const factors = await getAICostFactors()
    const providerCurrency = options.providerCurrency || resolveProviderCostCurrency(options.provider, factors)
    const displayCost = calculateDisplayCost({
        ...options,
        providerCurrency,
        factors,
    })

    return {
        providerCost: options.providerCost || 0,
        providerCurrency,
        displayCost,
        costDisplay: {
            currencyCode: factors.currencyCode,
            currencySymbol: factors.currencySymbol,
            quotaUnitPrice: factors.quotaUnitPrice,
        },
    }
}

export async function estimateAIDisplayCost(options: {
    category?: string | null
    type?: string | null
    usageSnapshot?: AIUsageSnapshot | null
    payload?: unknown
    quotaUnits?: number | null
    provider?: string | null
    providerCost?: number | null
    providerCurrency?: string | null
}): Promise<number> {
    const estimate = await estimateAICostBreakdown(options)
    return estimate.displayCost
}
