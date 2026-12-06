import { defineComponent } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'

const fetchMock = vi.fn()

mockNuxtImport('useAppApi', () => () => ({
    $appFetch: fetchMock,
}))

async function flushPromises() {
    await Promise.resolve()
    await Promise.resolve()
    await new Promise((resolve) => setTimeout(resolve, 0))
}

async function mountComposable() {
    let composable: ReturnType<typeof import('@/composables/use-creator-stats-page')['useCreatorStatsPage']> | null = null
    const { useCreatorStatsPage } = await import('@/composables/use-creator-stats-page')

    const TestComponent = defineComponent({
        setup() {
            composable = useCreatorStatsPage()
            return () => null
        },
    })

    await mountSuspended(TestComponent)
    await flushPromises()

    if (!composable) {
        throw new Error('useCreatorStatsPage was not initialized')
    }

    return composable
}

const sampleResponse = {
    range: 30,
    summaries: [],
    generatedAt: '2026-12-07T00:00:00.000Z',
}

describe('useCreatorStatsPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockReset()
    })

    it('挂载时按默认范围与本地时区加载', async () => {
        fetchMock.mockResolvedValue(sampleResponse)

        const composable = await mountComposable()

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/creator-stats', {
            query: {
                range: '30',
                timezone: expect.any(String),
            },
        })
        expect(composable.stats.value).toEqual(sampleResponse)
        expect(composable.loading.value).toBe(false)
    })

    it('切换范围后重新加载并使用新范围', async () => {
        fetchMock.mockResolvedValue(sampleResponse)

        const composable = await mountComposable()
        fetchMock.mockClear()
        composable.selectedRange.value = 7
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/creator-stats', {
            query: {
                range: '7',
                timezone: expect.any(String),
            },
        })
    })

    it('请求期间 loading 为 true，完成后归位', async () => {
        let resolveRequest!: (value: typeof sampleResponse) => void
        fetchMock.mockReturnValue(new Promise((resolve) => {
            resolveRequest = resolve
        }))

        const composable = await mountComposable()
        expect(composable.loading.value).toBe(true)

        resolveRequest(sampleResponse)
        await flushPromises()

        expect(composable.stats.value).toEqual(sampleResponse)
        expect(composable.loading.value).toBe(false)
    })

    it('请求失败时仍恢复 loading 并向上抛出错误', async () => {
        fetchMock.mockResolvedValueOnce(sampleResponse)
        const composable = await mountComposable()
        const error = new Error('creator stats failed')
        fetchMock.mockRejectedValueOnce(error)

        await expect(composable.refresh()).rejects.toThrow('creator stats failed')
        expect(composable.loading.value).toBe(false)
    })
})
