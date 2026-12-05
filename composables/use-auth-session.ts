import { authClient, getAuthSessionCacheBustVersion, invalidateAuthSessionRequestCache, primeAuthSessionRequestCache } from '@/lib/auth-client'

const ROUTE_SESSION_CACHE_WINDOW_MS = 15_000
const SESSION_VISIBILITY_REFRESH_WINDOW_MS = 60_000
const ROUTE_SESSION_FETCH_KEY = 'auth-route-session'

type AuthSession = typeof authClient.$Infer.Session | null

/**
 * better-auth session atom 的运行时形状：`data` 承载会话，其余为状态位。
 * 之前直接断言成 `AuthSession & { refetch?: unknown }`，与运行时字段不符（读其它字段会编过但为 undefined）。
 */
interface SessionAtomValue {
    data: AuthSession
    error: unknown
    isPending: boolean
    isRefetching: boolean
    refetch?: () => unknown
}
type RouteSessionState = ReturnType<typeof createRouteSessionState>
type AuthSessionValidationState = ReturnType<typeof createAuthSessionValidationState>

let clientRouteSessionPromise: Promise<AuthSession> | null = null
let clientRouteSessionState: RouteSessionState | null = null
let clientAuthSessionValidationState: AuthSessionValidationState | null = null

function createRouteSessionState() {
    const data = useState<AuthSession>('auth:route-session:data', () => null)
    const resolved = useState<boolean>('auth:route-session:resolved', () => false)
    const timestamp = useState<number>('auth:route-session:timestamp', () => 0)
    const version = useState<number>('auth:route-session:version', () => 0)

    return {
        data,
        resolved,
        timestamp,
        version,
    }
}

function createAuthSessionValidationState() {
    return useState<number>('auth:session:last-validated-at', () => 0)
}

function useRouteSessionState() {
    if (import.meta.client && clientRouteSessionState) {
        return clientRouteSessionState
    }

    const state = createRouteSessionState()

    if (import.meta.client) {
        clientRouteSessionState = state
    }

    return state
}

function useAuthSessionValidationState() {
    if (import.meta.client && clientAuthSessionValidationState) {
        return clientAuthSessionValidationState
    }

    const state = createAuthSessionValidationState()

    if (import.meta.client) {
        clientAuthSessionValidationState = state
    }

    return state
}

function setRouteSessionState(session: AuthSession, state = useRouteSessionState(), lastValidatedAt = useAuthSessionValidationState()) {
    const nextTimestamp = Date.now()

    state.data.value = session
    state.resolved.value = true
    state.timestamp.value = nextTimestamp
    state.version.value = getAuthSessionCacheBustVersion()
    lastValidatedAt.value = nextTimestamp
    primeAuthSessionRequestCache(session)

    return session
}

function hasFreshRouteSession(maxAgeMs: number) {
    const state = useRouteSessionState()
    const ageMs = Date.now() - state.timestamp.value

    return state.resolved.value
        && state.version.value === getAuthSessionCacheBustVersion()
        // 客户端时钟偏慢时 ageMs 会为负；此时种子只可能刚由 SSR 写入，按新鲜处理。
        && (ageMs < 0 || ageMs < maxAgeMs)
}

function seedSessionAtom(session: AuthSession) {
    if (!import.meta.client) {
        return
    }

    const atom = authClient.$store.atoms.session as {
        get: () => SessionAtomValue | null
        set: (value: SessionAtomValue) => void
    } | null

    if (!atom) {
        return
    }

    const current = atom.get()

    if (!current) {
        return
    }

    atom.set({
        ...current,
        data: session,
        error: null,
        isPending: false,
        isRefetching: false,
        refetch: current.refetch,
    })
}

async function fetchRouteSession() {
    const routeSessionState = useRouteSessionState()
    const authSessionValidationState = useAuthSessionValidationState()

    if (import.meta.server) {
        try {
            const requestFetch = useRequestFetch()
            const session = await requestFetch<AuthSession>('/api/auth/get-session', {
                headers: {
                    ...useRequestHeaders(['cookie']),
                },
            })

            return setRouteSessionState(session ?? null, routeSessionState, authSessionValidationState)
        } catch {
            return setRouteSessionState(null, routeSessionState, authSessionValidationState)
        }
    }

    const { data, error } = await authClient.useSession((url, options) => useFetch(url, {
        ...options,
        key: ROUTE_SESSION_FETCH_KEY,
        dedupe: 'defer',
        headers: {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
            // eslint-disable-next-line @typescript-eslint/no-misused-spread -- HeadersInit 可能为数组形态，展开仅用于合并请求头
            ...options?.headers,
            ...useRequestHeaders(['cookie']),
        },
    }))

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 运行期 API 响应可能缺省，类型层未声明可空
    if (error.value) {
        return setRouteSessionState(null, routeSessionState, authSessionValidationState)
    }

    return setRouteSessionState(data.value ?? null, routeSessionState, authSessionValidationState)
}

type UseAuthSessionReturn = ReturnType<typeof createUseAuthSession>

function createUseAuthSession() {
    return authClient.useSession()
}

export function useAuthSession(...args: Parameters<typeof createUseAuthSession>): UseAuthSessionReturn {
    return createUseAuthSession(...args)
}


/**
 * 会话的 SSR/CSR 同源快照。
 *
 * 服务端由 `plugins/auth-session.server.ts` 从中间件解析结果种入，客户端由
 * `primeHydratedAuthSession()` 与 `setupAuthSessionLifecycle()` 持续同步；相比直接读
 * Better-Auth 客户端 atom，这里的取值在 SSR 首帧就可用，页面组件因此不需要 `ClientOnly` 兜底。
 * 需要「会话变更后立即重渲染」的最小粒度页面优先使用本入口；仍依赖原子 pending 语义的分支
 * （例如页头加载占位）继续使用 `useAuthSession()`。
 */
type UseAuthRouteSessionReturn = ReturnType<typeof createUseAuthRouteSession>

function createUseAuthRouteSession() {
    const state = useRouteSessionState()

    return computed(() => ({
        data: state.data.value,
        isPending: !state.resolved.value,
    }))
}

export function useAuthRouteSession(...args: Parameters<typeof createUseAuthRouteSession>): UseAuthRouteSessionReturn {
    return createUseAuthRouteSession(...args)
}


type PrimeHydratedAuthSessionReturn = ReturnType<typeof createPrimeHydratedAuthSession>

function createPrimeHydratedAuthSession() {
    if (!import.meta.client) {
        return
    }

    const state = useRouteSessionState()

    if (!state.resolved.value) {
        return
    }

    useAuthSession()

    primeAuthSessionRequestCache(state.data.value)
    seedSessionAtom(state.data.value)
}

export function primeHydratedAuthSession(...args: Parameters<typeof createPrimeHydratedAuthSession>): PrimeHydratedAuthSessionReturn {
    createPrimeHydratedAuthSession(...args)
}


type InvalidateAuthSessionStateReturn = ReturnType<typeof createInvalidateAuthSessionState>

function createInvalidateAuthSessionState(options?: { broadcast?: boolean }) {
    const state = useRouteSessionState()
    const lastValidatedAt = useAuthSessionValidationState()

    state.data.value = null
    state.resolved.value = false
    state.timestamp.value = 0
    state.version.value = 0
    lastValidatedAt.value = 0
    invalidateAuthSessionRequestCache(options)
}

export function invalidateAuthSessionState(...args: Parameters<typeof createInvalidateAuthSessionState>): InvalidateAuthSessionStateReturn {
    createInvalidateAuthSessionState(...args)
}


type RefreshAuthSessionReturn = ReturnType<typeof createRefreshAuthSession>

async function createRefreshAuthSession() {
    const session = useAuthSession()

    invalidateAuthSessionRequestCache({ broadcast: false })
    await session.value.refetch()

    return setRouteSessionState(session.value.data ?? null)
}

export function refreshAuthSession(...args: Parameters<typeof createRefreshAuthSession>): RefreshAuthSessionReturn {
    return createRefreshAuthSession(...args)
}


type ResolveRouteAuthSessionReturn = ReturnType<typeof createResolveRouteAuthSession>

async function createResolveRouteAuthSession(options?: { force?: boolean, maxAgeMs?: number }) {
    const maxAgeMs = options?.maxAgeMs ?? ROUTE_SESSION_CACHE_WINDOW_MS

    if (!options?.force && hasFreshRouteSession(maxAgeMs)) {
        return useRouteSessionState().data.value
    }

    if (!import.meta.client) {
        return fetchRouteSession()
    }

    if (!clientRouteSessionPromise) {
        clientRouteSessionPromise = fetchRouteSession()
            .finally(() => {
                clientRouteSessionPromise = null
            })
    }

    return clientRouteSessionPromise
}

export function resolveRouteAuthSession(...args: Parameters<typeof createResolveRouteAuthSession>): ResolveRouteAuthSessionReturn {
    return createResolveRouteAuthSession(...args)
}


type SetupAuthSessionLifecycleReturn = ReturnType<typeof createSetupAuthSessionLifecycle>

function createSetupAuthSessionLifecycle(session = useAuthSession()) {
    watch(() => [session.value.data, session.value.isPending] as const, ([data, isPending]) => {
        if (isPending) {
            return
        }

        setRouteSessionState(data ?? null)
    }, { immediate: true })

    const refreshIfStale = () => {
        const lastValidatedAt = useAuthSessionValidationState()

        if (document.visibilityState !== 'visible') {
            return
        }

        if ((Date.now() - lastValidatedAt.value) < SESSION_VISIBILITY_REFRESH_WINDOW_MS) {
            return
        }

        void refreshAuthSession().catch((error: unknown) => {
            console.warn('Failed to refresh auth session on visibility change', error)
        })
    }

    onMounted(() => {
        if (session.value.isPending && !useRouteSessionState().resolved.value) {
            void refreshAuthSession().catch((error: unknown) => {
                console.warn('Failed to hydrate auth session on mount', error)
            })
        }

        window.addEventListener('focus', refreshIfStale)
        document.addEventListener('visibilitychange', refreshIfStale)
    })

    onBeforeUnmount(() => {
        window.removeEventListener('focus', refreshIfStale)
        document.removeEventListener('visibilitychange', refreshIfStale)
    })
}

export function setupAuthSessionLifecycle(...args: Parameters<typeof createSetupAuthSessionLifecycle>): SetupAuthSessionLifecycleReturn {
    createSetupAuthSessionLifecycle(...args)
}

