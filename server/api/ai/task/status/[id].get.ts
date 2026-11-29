import { getQuery } from 'h3'
import { toErrorLike } from '~/server/utils/error'
import { TextService } from '@/server/services/ai'
import { requireAdminOrAuthor } from '@/server/utils/permission'
import { isAdmin } from '@/utils/shared/roles'

export default defineEventHandler(async (event) => {
    const session = await requireAdminOrAuthor(event)
    const taskId = getRouterParam(event, 'id')
    const query = getQuery(event)

    if (!taskId) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Task ID is required',
        })
    }

    try {
        const currentUserIsAdmin = isAdmin(session.user.role)
        const task = await TextService.getTaskStatus(taskId, session.user.id, {
            isAdmin: currentUserIsAdmin,
            includeRaw: currentUserIsAdmin,
            resumeFailed: query.resumeFailed === 'true',
        })
        return {
            code: 200,
            data: task,
        }
    } catch (error: unknown) {
        const failure = toErrorLike(error)
        throw createError({
            statusCode: failure.statusCode || 500,
            statusMessage: failure.message || 'Internal Server Error',
        })
    }
})
