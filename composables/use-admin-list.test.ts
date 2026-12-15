import { defineComponent, nextTick, reactive, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'

const { fetchMock } = vi.hoisted(() => ({
    fetchMock: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: fetchMock }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))

const mockLocale = ref('zh-CN')
const mockContentLanguage = ref<string | null>('en-US')

mockNuxtImport('useI18n', () => () => ({
    locale: mockLocale,
}))

vi.mock('./use-admin-i18n', () => ({
    useAdminI18n: () => ({
        contentLanguage: mockContentLanguage,
    }),
}))

import { useAdminList } from './use-admin-list'

async function flushPromises() {
    await Promise.resolve()
    await Promise.resolve()
    await new Promise((resolve) => setTimeout(resolve, 0))
}

async function mountAdminList<T>(options: Parameters<typeof useAdminList<T>>[0]) {
    let composable: ReturnType<typeof useAdminList<T>> | null = null

    const TestComponent = defineComponent({
        setup() {
            composable = useAdminList<T>(options)
            return () => null
        },
    })

    await mountSuspended(TestComponent)
    await flushPromises()

    if (!composable) {
        throw new Error('useAdminList was not initialized')
    }

    return composable as ReturnType<typeof useAdminList<T>>
}

describe('useAdminList', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockReset()
        mockLocale.value = 'zh-CN'
        mockContentLanguage.value = 'en-US'
    })

    it('应在 mounted 时通过 fetchFn 加载并清理空过滤条件', async () => {
        const fetchFn = vi.fn().mockResolvedValue({
            data: [{ id: 'item-1' }],
            total: 1,
        })

        const list = await mountAdminList<{ id: string }>({
            fetchFn,
            initialLimit: 20,
            initialFilters: {
                status: 'draft',
                keyword: '',
                aggregate: true,
            },
        })

        expect(fetchFn).toHaveBeenCalledWith({
            page: 1,
            offset: 0,
            limit: 20,
            orderBy: 'createdAt',
            order: 'DESC',
            sortBy: 'createdAt',
            sortDirection: 'desc',
            status: 'draft',
            aggregate: true,
            language: 'en-US',
            scope: 'manage',
        })
        expect(list.items.value).toEqual([{ id: 'item-1' }])
        expect(list.pagination.value).toEqual({
            page: 1,
            limit: 20,
            total: 1,
        })
        expect(list.error.value).toBeNull()
    })

    it('向 caomei DataTable 暴露 manualSorting 固定值（服务端排序不本地重排）', async () => {
        const fetchFn = vi.fn().mockResolvedValue({ data: [], total: 0 })
        const list = await mountAdminList({ fetchFn })

        expect(list.manualSorting).toBe(true)
    })

    it('当内容语言为空且开启 aggregate 时应回退到当前 locale', async () => {
        mockLocale.value = 'ja-JP'
        mockContentLanguage.value = null
        fetchMock.mockResolvedValueOnce({
            code: 200,
            data: {
                list: [{ id: 'item-2' }],
                total: 2,
            },
        })

        const list = await mountAdminList<{ id: string }>({
            url: '/api/admin/posts',
            initialFilters: {
                aggregate: true,
            },
        })

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/posts', {
            params: expect.objectContaining({
                language: 'ja-JP',
                aggregate: true,
            }),
        })
        expect(list.items.value).toEqual([{ id: 'item-2' }])
        expect(list.pagination.value.total).toBe(2)
    })

    it('分页、排序和语言变化时应重新加载列表', async () => {
        const fetchFn = vi.fn().mockResolvedValue({
            data: [],
            total: 0,
        })

        const list = await mountAdminList({
            fetchFn,
            initialFilters: {
                aggregate: true,
            },
        })

        fetchFn.mockClear()

        list.onPage({ page: 2, rows: 30 })
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            page: 3,
            offset: 60,
            limit: 30,
        }))

        list.onSort({ sortField: 'title', sortOrder: 1 })
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            orderBy: 'title',
            order: 'ASC',
            sortBy: 'title',
            sortDirection: 'asc',
        }))

        const callsBeforeInvalidSort = fetchFn.mock.calls.length
        list.onSort({ sortField: (item) => String(item), sortOrder: -1 })
        await flushPromises()
        expect(fetchFn).toHaveBeenCalledTimes(callsBeforeInvalidSort)

        mockContentLanguage.value = 'zh-CN'
        await nextTick()
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            language: 'zh-CN',
        }))
    })

    it('应归一化 caomei-ui 的字符串排序载荷（迁移期双语义）', async () => {
        const fetchFn = vi.fn().mockResolvedValue({
            data: [],
            total: 0,
        })

        const list = await mountAdminList({ fetchFn })
        fetchFn.mockClear()

        // caomei `@sort` 的 `sortOrder` 为 `'asc' | 'desc' | ''`（PrimeVue 为数值 `1 | -1 | 0`）；
        // 两套语义必须在共享 composable 内归一，页面侧不得各写一份包装。
        list.onSort({ sortField: 'name', sortOrder: 'asc' })
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            orderBy: 'name',
            order: 'ASC',
            sortDirection: 'asc',
        }))

        list.onSort({ sortField: 'name', sortOrder: 'desc' })
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            orderBy: 'name',
            order: 'DESC',
            sortDirection: 'desc',
        }))

        // 清除排序：caomei 抛空 `sortField` → 不触发重新加载（与 PrimeVue 清除态一致）。
        const callsBeforeClear = fetchFn.mock.calls.length
        list.onSort({ sortField: '', sortOrder: '' })
        await flushPromises()
        expect(fetchFn).toHaveBeenCalledTimes(callsBeforeClear)
    })

    it('应使用外部 filters 的最新值重新加载列表', async () => {
        const initialFilters = reactive({
            keyword: 'draft',
        })
        const fetchFn = vi.fn().mockResolvedValue({
            data: [],
            total: 0,
        })

        const list = await mountAdminList({
            fetchFn,
            initialFilters,
        })

        fetchFn.mockClear()
        initialFilters.keyword = 'published'

        list.onFilterChange()
        await flushPromises()

        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            keyword: 'published',
        }))
    })

    it('应处理非 200 响应与异常细节', async () => {
        fetchMock.mockResolvedValueOnce({
            code: 500,
            message: 'server_failed',
            data: {
                total: 0,
            },
        })

        const responseList = await mountAdminList({
            url: '/api/admin/posts',
        })
        expect(responseList.error.value).toBe('server_failed')

        const fetchFn = vi.fn().mockRejectedValue({
            data: {
                message: 'request_failed',
            },
        })
        const thrownList = await mountAdminList({
            fetchFn,
        })

        expect(thrownList.error.value).toBe('request_failed')
    })

    it('pageIndexBase=1 时按 1 基页码直取（caomei-ui DataTable 语义）', async () => {
        const fetchFn = vi.fn().mockResolvedValue({
            data: [],
            total: 0,
        })

        const list = await mountAdminList({
            fetchFn,
            pageIndexBase: 1,
        })

        fetchFn.mockClear()

        // caomei-ui `DataTable` 的 `@page` 载荷本身即 1 基（`pageIndex + 1`），
        // 故 Composable 不应再 `+1`；offset 仍由 1 基页码换算。
        list.onPage({ page: 3, rows: 20 })
        await flushPromises()
        expect(fetchFn).toHaveBeenLastCalledWith(expect.objectContaining({
            page: 3,
            offset: 40,
            limit: 20,
        }))
    })
})
