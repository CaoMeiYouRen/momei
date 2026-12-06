import type { H3Event } from 'h3'
import { hasRole, UserRole } from '@/utils/shared/roles'

type PermissionSession = NonNullable<Awaited<ReturnType<typeof getPermissionSession>>>

async function ensurePermissionDatabaseReady() {
    const { ensureDatabaseReady } = await import('@/server/database')
    return ensureDatabaseReady()
}

async function getPermissionSession(headers: Headers) {
    const { auth } = await import('@/lib/auth')
    return auth.api.getSession({ headers })
}

function normalizeRequestHeaders(request: Request) {
    const headers = new Headers()

    request.headers.forEach((value, key) => {
        headers.set(key, value)
    })

    return headers
}

/**
 * 校验用户是否已登录
 * @param event H3Event
 */
export async function requireAuth(event: H3Event): Promise<PermissionSession> {
    let session = event.context.auth

    if (!session) {
        const databaseReady = await ensurePermissionDatabaseReady()
        if (!databaseReady) {
            throw createError({
                statusCode: 503,
                statusMessage: 'Database unavailable',
            })
        }

        session = await getPermissionSession(event.headers)
    }

    if (!session?.user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    event.context.auth = session
    event.context.user = session.user

    return session
}

/**
 * 校验用户是否具有指定角色之一
 * @param event H3Event
 * @param roles 允许的角色列表
 */
export async function requireRole(event: H3Event, roles: UserRole[] | string[]): Promise<PermissionSession> {
    const session = await requireAuth(event)

    if (!hasRole(session.user.role, roles)) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Forbidden',
        })
    }

    return session
}

/**
 * 校验用户是否为 Admin
 * @param event H3Event
 */
export async function requireAdmin(event: H3Event): Promise<PermissionSession> {
    return requireRole(event, [UserRole.ADMIN])
}

/**
 * 校验用户是否为 Admin 或 Author
 * @param event H3Event
 */
export async function requireAdminOrAuthor(event: H3Event): Promise<PermissionSession> {
    return requireRole(event, [UserRole.ADMIN, UserRole.AUTHOR])
}

/**
 * 校验 WebSocket 请求是否已登录
 * @param request WebSocket Upgrade Request
 */
export async function requireWsAuth(request: Request | undefined): Promise<PermissionSession> {
    if (!request) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    const databaseReady = await ensurePermissionDatabaseReady()
    if (!databaseReady) {
        throw createError({
            statusCode: 503,
            statusMessage: 'Database unavailable',
        })
    }

    const session = await getPermissionSession(normalizeRequestHeaders(request))

    if (!session?.user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    return session
}

/**
 * 校验 WebSocket 请求是否具有指定角色之一
 * @param request WebSocket Upgrade Request
 * @param roles 允许的角色列表
 */
export async function requireWsRole(request: Request | undefined, roles: UserRole[] | string[]): Promise<PermissionSession> {
    const session = await requireWsAuth(request)

    if (!hasRole(session.user.role, roles)) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Forbidden',
        })
    }

    return session
}

/**
 * 校验 WebSocket 请求是否为 Admin 或 Author
 * @param request WebSocket Upgrade Request
 */
export async function requireWsAdminOrAuthor(request: Request | undefined): Promise<PermissionSession> {
    return requireWsRole(request, [UserRole.ADMIN, UserRole.AUTHOR])
}
