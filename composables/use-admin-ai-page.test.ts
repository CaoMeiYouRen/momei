import { defineComponent, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { createLegacyConfirmApi } from '@/tests/helpers/caomei-service-mocks'

const fetchMock = vi.fn()
const showErrorToast = vi.fn()
const showSuccessToast = vi.fn()
const resolveErrorMessage = vi.fn(() => 'resolved-load-error')
const confirmRequire = vi.fn()

vi.mock('caomei-ui', async (importOriginal) => ({
    ...await importOriginal<typeof import('caomei-ui')>(),
    useConfirm: () => createLegacyConfirmApi(confirmRequire),
}))

mockNuxtImport('useI18n', () => () => ({
    t: (key: string) => key,
    locale: ref('zh-CN'),
}))

mockNuxtImport('useAppApi', () => () => ({
    $appFetch: fetchMock,
}))

mockNuxtImport('useRequestFeedback', () => () => ({
    resolveErrorMessage,
    showErrorToast,
    showSuccessToast,
}))

async function flushPromises() {
    await Promise.resolve()
    await Promise.resolve()
    await new Promise((resolve) => setTimeout(resolve, 0))
}

async function mountComposable(options: Record<string, unknown> = {}) {
    let composable: any = null
    const { useAdminAiPage } = await import('./use-admin-ai-page')

    const TestComponent = defineComponent({
        setup() {
            composable = useAdminAiPage(options)
            return () => null
        },
    })

    await mountSuspended(TestComponent)
    await flushPromises()

    if (!composable) {
        throw new Error('useAdminAiPage was not initialized')
    }

    return composable
}

const listItem = {
    id: 'task-1',
    category: 'podcast',
    type: 'podcast',
    status: 'completed',
    provider: 'volcengine',
    model: 'seed-tts-2.0',
    estimatedCost: 1.2,
    actualCost: 1.1,
    estimatedQuotaUnits: 10,
    quotaUnits: 9,
    chargeStatus: 'actual',
    failureStage: null,
    durationMs: 2000,
    createdAt: '2026-03-08T00:00:00.000Z',
    startedAt: '2026-03-08T00:00:01.000Z',
    completedAt: '2026-03-08T00:00:03.000Z',
    userId: 'user-1',
    user_name: 'Author',
    user_email: 'author@example.com',
    user_image: null,
}

const detailItem = {
    ...listItem,
    usageSnapshot: { textChars: 1024 },
    payload: { text: 'hello world' },
    result: { audioUrl: '/audio.mp3' },
    error: null,
    audioDuration: 120,
    audioSize: 2048,
    textLength: 1024,
    language: 'zh-CN',
}

const costDisplay = {
    currencyCode: 'CNY',
    currencySymbol: '¥',
    quotaUnitPrice: 0.1,
}

function createStatsResponse() {
    return {
        overview: {
            totalTasks: 1,
            estimatedCost: 1.2,
            actualCost: 1.1,
            estimatedQuotaUnits: 10,
            quotaUnits: 9,
            avgDurationMs: 2000,
            successRate: 100,
            failureRate: 0,
        },
        statusStats: [],
        typeStats: [],
        categoryStats: [],
        chargeStatusStats: [],
        failureStageStats: [],
        modelStats: [],
        topUsers: [],
        dailyTrend: [],
        alerts: [],
        costDisplay,
    }
}

function createTasksResponse() {
    return {
        items: [listItem],
        total: 1,
        costDisplay,
    }
}

describe('useAdminAiPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        fetchMock.mockReset()
        showErrorToast.mockReset()
        showSuccessToast.mockReset()
        resolveErrorMessage.mockReset()
        resolveErrorMessage.mockReturnValue('resolved-load-error')
    })

    it('should load stats and task list on mount', async () => {
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }

            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }

            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/ai/tasks', {
            query: {
                page: 1,
                pageSize: 10,
                type: null,
                status: null,
                search: '',
            },
        })
        expect(fetchMock).toHaveBeenCalledWith('/api/admin/ai/stats')
        expect(composable.tasks.value).toEqual([listItem])
        expect(composable.stats.value).toEqual(expect.objectContaining({
            overview: expect.objectContaining({
                totalTasks: 1,
            }),
        }))
    })

    it('should fetch task detail lazily when showing details', async () => {
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }

            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }

            if (url === '/api/ai/tasks/task-1') {
                return Promise.resolve({
                    code: 200,
                    data: {
                        item: detailItem,
                        costDisplay,
                    },
                })
            }

            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()
        await composable.showDetails(listItem)
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledWith('/api/ai/tasks/task-1')
        expect(composable.detailsVisible.value).toBe(true)
        expect(composable.loadingTaskDetails.value).toBe(false)
        expect(composable.taskDetailsError.value).toBeNull()
        expect(composable.selectedTask.value).toEqual(detailItem)
    })

    it('should expose inline detail error when lazy detail fetch fails', async () => {
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }

            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }

            if (url === '/api/ai/tasks/task-1') {
                return Promise.reject(new Error('detail_failed'))
            }

            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()
        await composable.showDetails(listItem)
        await flushPromises()

        expect(composable.detailsVisible.value).toBe(true)
        expect(composable.loadingTaskDetails.value).toBe(false)
        expect(composable.selectedTask.value).toBeNull()
        expect(composable.taskDetailsError.value).toBe('resolved-load-error')
        expect(showErrorToast).toHaveBeenCalledWith(expect.any(Error), {
            fallbackKey: 'pages.admin.ai.feedback.load_tasks_failed',
        })
    })

    it('pageIndexBase=1 时按 1 基页码直取（caomei-ui DataTable 语义）', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable({ pageIndexBase: 1 })

        await flushPromises()
        fetchMock.mockClear()

        // caomei `DataTable` 的 `@page` 载荷本身即 1 基（`pageIndex + 1`），故 Composable 不应再 `+1`。
        composable.onPage({ page: 3, rows: 20 })
        await flushPromises()

        expect(fetchMock).toHaveBeenLastCalledWith('/api/admin/ai/tasks', expect.objectContaining({
            query: expect.objectContaining({ page: 3, pageSize: 20 }),
        }))
        expect(composable.page.value).toBe(3)
    })

    it('pageIndexBase 缺省时维持 PrimeVue 的 0 基语义（`+1` 归一）', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable()

        await flushPromises()
        fetchMock.mockClear()

        composable.onPage({ page: 3, rows: 20 })
        await flushPromises()

        expect(fetchMock).toHaveBeenLastCalledWith('/api/admin/ai/tasks', expect.objectContaining({
            query: expect.objectContaining({ page: 4, pageSize: 20 }),
        }))
    })

    it('reports an inline error when the detail payload is empty', async () => {
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }
            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }
            if (url === '/api/ai/tasks/task-1') {
                return Promise.resolve({ code: 200, data: { item: null } })
            }
            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()
        await composable.showDetails(listItem)

        expect(composable.selectedTask.value).toBeNull()
        expect(composable.taskDetailsError.value).toBe('resolved-load-error')
        expect(showErrorToast).toHaveBeenCalledWith(expect.any(Error), {
            fallbackKey: 'pages.admin.ai.feedback.load_tasks_failed',
        })
    })

    it('ignores a stale detail response that resolves after a newer request', async () => {
        let resolveFirst: ((value: unknown) => void) | undefined
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }
            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }
            if (url === '/api/ai/tasks/task-1') {
                return new Promise((resolve) => {
                    resolveFirst = resolve
                })
            }
            if (url === '/api/ai/tasks/task-2') {
                return Promise.resolve({ code: 200, data: { item: { ...detailItem, id: 'task-2' } } })
            }
            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()
        const firstRequest = composable.showDetails(listItem)
        await composable.showDetails({ ...listItem, id: 'task-2' })

        resolveFirst?.({ code: 200, data: { item: detailItem } })
        await firstRequest

        expect(composable.selectedTask.value).toEqual(expect.objectContaining({ id: 'task-2' }))
        expect(composable.loadingTaskDetails.value).toBe(false)
    })

    it('resets detail state when the dialog closes', async () => {
        fetchMock.mockImplementation((url: string) => {
            if (url === '/api/admin/ai/stats') {
                return Promise.resolve(createStatsResponse())
            }
            if (url === '/api/admin/ai/tasks') {
                return Promise.resolve(createTasksResponse())
            }
            if (url === '/api/ai/tasks/task-1') {
                return Promise.resolve({ code: 200, data: { item: detailItem, costDisplay } })
            }
            throw new Error(`Unexpected URL: ${url}`)
        })

        const composable = await mountComposable()
        await composable.showDetails(listItem)
        expect(composable.selectedTask.value).toEqual(detailItem)

        composable.detailsVisible.value = false
        await flushPromises()

        expect(composable.selectedTask.value).toBeNull()
        expect(composable.taskDetailsError.value).toBeNull()
        expect(composable.loadingTaskDetails.value).toBe(false)
    })

    it('deletes a single task only after confirmation', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable()
        await flushPromises()
        fetchMock.mockClear()

        composable.confirmDelete(listItem)
        const prompt = confirmRequire.mock.calls.at(-1)?.[0] as { accept: () => void }

        expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/ai/tasks', expect.objectContaining({ method: 'DELETE' }))

        prompt.accept()
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/ai/tasks', {
            method: 'DELETE',
            query: { ids: 'task-1' },
        })
        expect(showSuccessToast).toHaveBeenCalledWith('pages.admin.ai.feedback.delete_task_success')
    })

    it('keeps the task when deletion is cancelled', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable()
        await flushPromises()
        fetchMock.mockClear()

        composable.confirmDelete(listItem)
        const prompt = confirmRequire.mock.calls.at(-1)?.[0] as { reject: () => void }
        prompt.reject()
        await flushPromises()

        expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/ai/tasks', expect.objectContaining({ method: 'DELETE' }))
    })

    it('reports bulk deletion failures without clearing the selection', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable()
        await flushPromises()
        fetchMock.mockClear()
        fetchMock.mockRejectedValueOnce(new Error('bulk delete failed'))

        composable.selectedTasks.value = [listItem, { ...listItem, id: 'task-2' }]
        composable.confirmBulkDelete()
        const prompt = confirmRequire.mock.calls.at(-1)?.[0] as { accept: () => void }
        prompt.accept()
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledWith('/api/admin/ai/tasks', {
            method: 'DELETE',
            query: { ids: 'task-1,task-2' },
        })
        expect(showErrorToast).toHaveBeenCalledWith(expect.any(Error), {
            fallbackKey: 'pages.admin.ai.feedback.delete_tasks_failed',
        })
        expect(composable.selectedTasks.value).toHaveLength(2)
    })

    it('clears the selection after a successful bulk delete', async () => {
        fetchMock.mockResolvedValue({ items: [], total: 0, costDisplay: null })
        const composable = await mountComposable()
        await flushPromises()

        composable.selectedTasks.value = [listItem, { ...listItem, id: 'task-2' }]
        composable.confirmBulkDelete()
        const prompt = confirmRequire.mock.calls.at(-1)?.[0] as { accept: () => void }
        prompt.accept()
        await flushPromises()

        expect(showSuccessToast).toHaveBeenCalledWith('pages.admin.ai.feedback.delete_tasks_success')
        expect(composable.selectedTasks.value).toEqual([])
    })
})

