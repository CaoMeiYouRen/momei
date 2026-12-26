import { defineComponent, ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { NOTIFICATION_MAX_AGE_DAYS, NOTIFICATION_PANEL_LIMIT, selectPanelNotifications } from '@/composables/use-notifications'

const { fetchMock, sessionRef } = vi.hoisted(() => ({
    fetchMock: vi.fn(),
    sessionRef: { value: { data: { user: { id: 'u1' } } } as any },
}))

mockNuxtImport('useAppApi', () => () => ({ $appFetch: fetchMock }))
mockNuxtImport('useMomeiConfig', () => () => ({
    siteConfig: ref({ webPushEnabled: true, webPushPublicKey: 'AQID' }),
}))

vi.mock('@/lib/auth-client', () => ({
    authClient: {
        useSession: () => sessionRef,
    },
}))

class EventSourceMock {
    static instances: EventSourceMock[] = []
    onopen: (() => void) | null = null
    onmessage: ((event: { data: string }) => void) | null = null
    onerror: (() => void) | null = null
    close = vi.fn()
    constructor(public url: string) {
        EventSourceMock.instances.push(this)
    }
}

function flushPromises() {
    return new Promise((resolve) => setTimeout(resolve, 0))
}

async function mountComposable() {
    let composable: any = null
    const { useNotifications } = await import('@/composables/use-notifications')
    const TestComponent = defineComponent({
        setup() {
            composable = useNotifications() as Record<string, any>
            return () => null
        },
    })
    await mountSuspended(TestComponent)
    await flushPromises()
    if (!composable) {
        throw new Error('useNotifications was not initialized')
    }
    return composable
}

describe('useNotifications 浏览器推送与轮询', () => {
    let permissionStatus: { state: string, onchange: (() => void) | null }
    let subscription: any
    let registration: any
    let requestPermissionMock: ReturnType<typeof vi.fn>

    beforeEach(() => {
        vi.useRealTimers()
        vi.clearAllMocks()
        fetchMock.mockReset()
        fetchMock.mockResolvedValue({ items: [], unreadCount: 0 })
        sessionRef.value = { data: { user: { id: 'u1' } } }

        permissionStatus = { state: 'granted', onchange: null }
        subscription = {
            endpoint: 'https://push.example/1',
            unsubscribe: vi.fn().mockResolvedValue(undefined),
            toJSON: () => ({
                endpoint: 'https://push.example/1',
                expirationTime: null,
                keys: { p256dh: 'p', auth: 'a' },
            }),
        }
        registration = {
            pushManager: {
                getSubscription: vi.fn().mockResolvedValue(subscription),
                subscribe: vi.fn().mockResolvedValue(subscription),
            },
        }

        vi.stubGlobal('EventSource', EventSourceMock)
        vi.stubGlobal('PushManager', class PushManager {})
        requestPermissionMock = vi.fn().mockResolvedValue('granted')
        class NotificationMock {
            static permission: NotificationPermission = 'granted'
            static requestPermission = requestPermissionMock
        }
        vi.stubGlobal('Notification', NotificationMock)
        Object.defineProperty(navigator, 'serviceWorker', {
            configurable: true,
            value: {
                getRegistration: vi.fn().mockResolvedValue(registration),
                register: vi.fn().mockResolvedValue(registration),
            },
        })
        Object.defineProperty(navigator, 'permissions', {
            configurable: true,
            value: {
                query: vi.fn().mockResolvedValue(permissionStatus),
            },
        })
    })

    it('启用浏览器推送时请求权限并同步订阅', async () => {
        const w = await mountComposable()

        await expect(w.enableBrowserPush()).resolves.toBe(true)

        expect(requestPermissionMock).toHaveBeenCalled()
        expect(fetchMock).toHaveBeenCalledWith('/api/user/notifications/push-subscription', expect.objectContaining({ method: 'PUT' }))
    })

    it('权限未授予时取消已有订阅并删除服务端订阅', async () => {
        ;(Notification as any).permission = 'denied'
        ;(Notification as any).requestPermission.mockResolvedValue('denied')
        subscription.unsubscribe.mockRejectedValueOnce(new Error('unsubscribe failed'))
        const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined)

        const w = await mountComposable()
        await expect(w.enableBrowserPush()).resolves.toBe(false)

        expect(subscription.unsubscribe).toHaveBeenCalled()
        expect(fetchMock).toHaveBeenCalledWith('/api/user/notifications/push-subscription', expect.objectContaining({ method: 'DELETE' }))
        expect(errorSpy).toHaveBeenCalled()
        errorSpy.mockRestore()
    })

    it('监听权限变化并同步订阅状态', async () => {
        const w = await mountComposable()
        expect(w.isBrowserPushSupported.value).toBe(true)
        expect(permissionStatus.onchange).toBeTypeOf('function')

        permissionStatus.onchange?.()
        await flushPromises()
    })

    it('未登录时不请求通知列表', async () => {
        sessionRef.value = { data: null }
        const w = await mountComposable()

        await w.fetchNotifications()
        expect(fetchMock).not.toHaveBeenCalled()
    })
})

describe('selectPanelNotifications', () => {
    const now = Date.parse('2026-12-09T12:00:00.000Z')
    const make = (id: string, createdAt: string, isRead = false) => ({
        id,
        type: 'SYSTEM',
        title: `t-${id}`,
        content: '',
        link: null,
        isRead,
        createdAt,
    })

    it('只保留保留期内的通知，并按时间倒序', () => {
        const items = [
            make('old', '2026-01-01T00:00:00.000Z'),
            make('recent', '2026-12-08T00:00:00.000Z'),
            make('newest', '2026-12-09T11:00:00.000Z'),
        ]

        const result = selectPanelNotifications(items as never, now)

        expect(result.map((item) => item.id)).toEqual(['newest', 'recent'])
        expect(Date.parse('2026-12-09T12:00:00.000Z') - Date.parse(items[1]!.createdAt)).toBeLessThanOrEqual(NOTIFICATION_MAX_AGE_DAYS * 24 * 60 * 60 * 1000)
    })

    it('最多展示 10 条', () => {
        const items = Array.from({ length: 15 }, (_, index) => make(String(index), new Date(now - index * 60_000).toISOString()))

        expect(selectPanelNotifications(items as never, now)).toHaveLength(NOTIFICATION_PANEL_LIMIT)
    })
})
