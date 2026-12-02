import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SettingKey } from '@/types/setting'

const mocks = vi.hoisted(() => ({
    requireAdmin: vi.fn(),
    setSettings: vi.fn(),
    resolveRequestIp: vi.fn(),
    assertDemoModeRequestAllowed: vi.fn(),
}))

vi.mock('@/server/utils/permission', () => ({
    requireAdmin: mocks.requireAdmin,
}))

vi.mock('@/server/services/setting', () => ({
    setSettings: mocks.setSettings,
}))

vi.mock('@/server/utils/request-ip', () => ({
    resolveRequestIp: mocks.resolveRequestIp,
}))

vi.mock('@/server/utils/demo-security', () => ({
    assertDemoModeRequestAllowed: mocks.assertDemoModeRequestAllowed,
}))

function createEvent(body: Record<string, unknown>, options: { method?: string, userAgent?: string } = {}) {
    return {
        body,
        method: options.method ?? 'PUT',
        node: {
            req: {
                headers: {
                    'user-agent': options.userAgent,
                },
            },
        },
    }
}

/** 取第一次 setSettings 调用的入参；CI 的 noUncheckedIndexedAccess 下 calls[0] 可能为 undefined。 */
function firstSettingsCall() {
    const call = mocks.setSettings.mock.calls[0]
    if (!call) {
        throw new Error('expected setSettings to be called')
    }

    return call
}

describe('PUT /api/admin/settings', () => {
    let handler: (event: unknown) => Promise<unknown>
    // 迁移到 tests/ 后 handler 保留原签名（EventHandler），调用侧统一走 unknown 入参
    type Handler = Awaited<typeof import('@/server/api/admin/settings/index.put')>['default']
    let assertDemoSettingsWriteAllowed: (
        method?: string,
        runtimeConfig?: { public: { demoMode?: boolean } },
    ) => void

    beforeEach(async () => {
        const module = await import('@/server/api/admin/settings/index.put')
        handler = module.default as Handler as unknown as typeof handler
        assertDemoSettingsWriteAllowed = module.assertDemoSettingsWriteAllowed as typeof assertDemoSettingsWriteAllowed
        vi.clearAllMocks()
        mocks.requireAdmin.mockResolvedValue({ user: { id: 'admin-1' } })
        mocks.setSettings.mockResolvedValue(undefined)
        mocks.resolveRequestIp.mockReturnValue('203.0.113.9')
        vi.stubGlobal('readValidatedBody', (event: { body: unknown }, parser: (payload: unknown) => unknown) => (
            Promise.resolve(parser(event.body))
        ))
        vi.stubGlobal('getRequestHeader', (event: { node?: { req?: { headers?: Record<string, string> } } }, name: string) => (
            name.toLowerCase() === 'user-agent' ? event.node?.req?.headers?.['user-agent'] ?? null : null
        ))
    })

    it('strips reserved audit keys and excluded setting keys from a flat payload', async () => {
        await handler(createEvent({
            reason: 'manual update',
            source: 'api',
            [SettingKey.SITE_NAME]: '墨梅',
            [SettingKey.HEXO_SYNC_ACCESS_TOKEN]: 'should-be-filtered',
        }))

        expect(mocks.setSettings).toHaveBeenCalledTimes(1)
        const [payload, meta] = firstSettingsCall()
        expect(payload).toEqual({ [SettingKey.SITE_NAME]: '墨梅' })
        expect(meta).toEqual({
            operatorId: 'admin-1',
            ipAddress: '203.0.113.9',
            userAgent: null,
            reason: 'manual update',
            source: 'api',
        })
    })

    it('applies default audit metadata when reason and source are absent', async () => {
        await handler(createEvent({}, { userAgent: 'vitest-agent' }))

        const [, meta] = firstSettingsCall()
        expect(meta).toEqual({
            operatorId: 'admin-1',
            ipAddress: '203.0.113.9',
            userAgent: 'vitest-agent',
            reason: 'system_settings_update',
            source: 'admin_ui',
        })
    })

    it('normalizes AI quota policies provided as a JSON string', async () => {
        await handler(createEvent({
            settings: {
                [SettingKey.AI_QUOTA_POLICIES]: JSON.stringify([
                    { subjectType: 'global', subjectValue: 'all', scope: 'all', period: 'day', maxRequests: 10 },
                ]),
            },
        }))

        const [payload] = firstSettingsCall()
        expect(typeof payload[SettingKey.AI_QUOTA_POLICIES]).toBe('string')
        expect(JSON.parse(payload[SettingKey.AI_QUOTA_POLICIES])).toEqual([
            {
                subjectType: 'global',
                subjectValue: 'all',
                scope: 'all',
                period: 'day',
                maxRequests: 10,
                isExempt: false,
                enabled: true,
            },
        ])
    })

    it('accepts AI quota policies already parsed as an array', async () => {
        await handler(createEvent({
            settings: {
                [SettingKey.AI_QUOTA_POLICIES]: [
                    { subjectType: 'role', subjectValue: 'author', scope: 'text', period: 'month' },
                ],
            },
        }))

        const [payload] = firstSettingsCall()
        expect(JSON.parse(payload[SettingKey.AI_QUOTA_POLICIES])[0].subjectValue).toBe('author')
    })

    it('rejects invalid AI quota policies with a 400 before persisting', async () => {
        const promise = handler(createEvent({
            settings: { [SettingKey.AI_QUOTA_POLICIES]: '[{"subjectType":"unknown"}]' },
        }))

        await expect(promise).rejects.toMatchObject({ statusCode: 400, statusMessage: 'Invalid AI quota policies JSON' })
        expect(mocks.setSettings).not.toHaveBeenCalled()
    })

    it('validates and pretty-prints AI alert thresholds objects', async () => {
        await handler(createEvent({
            settings: {
                [SettingKey.AI_ALERT_THRESHOLDS]: { enabled: false, quotaUsageRatios: [0.9] },
            },
        }))

        const [payload] = firstSettingsCall()
        const parsed = JSON.parse(payload[SettingKey.AI_ALERT_THRESHOLDS])
        expect(payload[SettingKey.AI_ALERT_THRESHOLDS]).toContain('\n  ')
        expect(parsed.enabled).toBe(false)
        expect(parsed.quotaUsageRatios).toEqual([0.9])
        expect(parsed.failureBurst.maxFailures).toBe(3)
    })

    it('rejects out-of-range AI alert ratios', async () => {
        await expect(handler(createEvent({
            settings: { [SettingKey.AI_ALERT_THRESHOLDS]: { quotaUsageRatios: [1.5] } },
        }))).rejects.toMatchObject({
            statusCode: 400,
            statusMessage: 'Invalid AI alert thresholds JSON',
        })
        expect(mocks.setSettings).not.toHaveBeenCalled()
    })

    it('normalizes AI cost factors and keeps the formatted JSON', async () => {
        await handler(createEvent({
            settings: {
                [SettingKey.AI_COST_FACTORS]: { currencyCode: 'USD', quotaUnitPrice: 2 },
            },
        }))

        const [payload] = firstSettingsCall()
        const parsed = JSON.parse(payload[SettingKey.AI_COST_FACTORS])
        expect(parsed.currencyCode).toBe('USD')
        expect(parsed.quotaUnitPrice).toBe(2)
        expect(payload[SettingKey.AI_COST_FACTORS]).toContain('\n  ')
    })

    it('rejects AI cost factors with non-positive exchange rates', async () => {
        await expect(handler(createEvent({
            settings: { [SettingKey.AI_COST_FACTORS]: { exchangeRates: { USD: 0 } } },
        }))).rejects.toMatchObject({
            statusCode: 400,
            statusMessage: 'Invalid AI cost factors JSON',
        })
        expect(mocks.setSettings).not.toHaveBeenCalled()
    })

    it('normalizes external feed sources and validates their shape', async () => {
        await handler(createEvent({
            settings: {
                [SettingKey.EXTERNAL_FEED_SOURCES]: [{
                    id: 'feed-1',
                    provider: 'rss',
                    title: 'Example',
                    sourceUrl: 'https://example.com/feed.xml',
                }],
            },
        }))

        const [payload] = firstSettingsCall()
        const parsed = JSON.parse(payload[SettingKey.EXTERNAL_FEED_SOURCES])
        expect(parsed[0]).toMatchObject({ id: 'feed-1', provider: 'rss', includeInHome: true, priority: 0 })
    })

    it('rejects external feed sources with an invalid url', async () => {
        await expect(handler(createEvent({
            settings: {
                [SettingKey.EXTERNAL_FEED_SOURCES]: [{ id: 'feed-1', provider: 'rss', title: 'x', sourceUrl: 'not-a-url' }],
            },
        }))).rejects.toMatchObject({
            statusCode: 400,
            statusMessage: 'Invalid external feed sources JSON',
        })
        expect(mocks.setSettings).not.toHaveBeenCalled()
    })

    /**
     * 守卫的接线（`demoMode` → `assertDemoModeRequestAllowed`）在 vitest 环境无法经 handler 强制：
     * auto-import 的 `useRuntimeConfig` 在测试装配期已绑定，per-file 的 `stubGlobal` / `#imports` mock
     * 均不影响已绑定的引用（本轮已实测两条路径）。本用例只锁 helper 的默认参数回退（`undefined → 'PUT'`）
     * 与 demoMode=false 跳过；handler 内的 `event.method || 'PUT'` 回退分支未覆盖，属同一残余风险，
     * 行为面由 `tests/server/middleware/demo-guard.test.ts`（同路由同方法）与
     * `tests/server/api/admin/settings/demo-mode-security.test.ts`（helper 语义）共同兜底。
     */
    it('defaults the guarded method to PUT and skips the guard outside demo mode', () => {
        assertDemoSettingsWriteAllowed(undefined, { public: { demoMode: true } } as never)

        expect(mocks.assertDemoModeRequestAllowed).toHaveBeenCalledWith('/api/admin/settings', 'PUT')

        mocks.assertDemoModeRequestAllowed.mockClear()
        assertDemoSettingsWriteAllowed('DELETE', { public: { demoMode: false } } as never)

        expect(mocks.assertDemoModeRequestAllowed).not.toHaveBeenCalled()
    })
})
