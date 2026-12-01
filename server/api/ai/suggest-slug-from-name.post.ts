import { z } from 'zod'
import { toErrorLike } from '~/server/utils/error'
import { TextService } from '@/server/services/ai'
import { requireAdminOrAuthor } from '@/server/utils/permission'

const suggestSlugFromNameSchema = z.object({
    name: z.string().min(1).max(100),
})

export default defineEventHandler(async (event) => {
    const session = await requireAdminOrAuthor(event)

    const body: unknown = await readBody(event)
    const result = suggestSlugFromNameSchema.safeParse(body)

    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid parameters',
            data: z.treeifyError(result.error),
        })
    }

    const { name } = result.data

    try {
        const slug = await TextService.suggestSlugFromName(name, session.user.id)
        return {
            code: 200,
            data: slug,
        }
    } catch (error: unknown) {
        const failure = toErrorLike(error)
        if (failure.statusCode) {
            throw error
        }

        throw createError({
            statusCode: 500,
            statusMessage: failure.message || 'Internal Server Error',
        })
    }
})
