import { isAdmin } from '@/utils/shared/roles'
import { resolveRequestIp } from '@/server/utils/request-ip'
import { updatePostSchema } from '@/utils/schemas/post'
import { updatePostService } from '@/server/services/post'
import { validateApiKeyRequest } from '@/server/utils/validate-api-key'

export default defineEventHandler(async (event) => {
    const { user } = await validateApiKeyRequest(event)
    const id = getRouterParam(event, 'id')

    if (!id) {
        throw createError({ statusCode: 400, statusMessage: 'Post ID is required' })
    }

    const body = await readValidatedBody(event, (b) => updatePostSchema.parse(b))

    const post = await updatePostService(id, body, {
        isAdmin: isAdmin(user.role),
        currentUserId: user.id,
        auditContext: {
            ipAddress: resolveRequestIp(event) || null,
            userAgent: getRequestHeader(event, 'user-agent') || null,
        },
    })

    return {
        code: 200,
        data: post,
    }
})
