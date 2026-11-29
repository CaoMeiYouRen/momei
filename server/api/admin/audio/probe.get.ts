import { requireAdmin } from '@/server/utils/permission'
import { toErrorLike } from '@/server/utils/error'
import { probeRemoteAudio } from '@/server/utils/audio'
import { audioProbeQuerySchema } from '@/utils/schemas/audio'

export default defineEventHandler(async (event) => {
    // 权限校验：仅管理员可调用
    await requireAdmin(event)

    // 参数校验
    const { url } = await getValidatedQuery(event, (q) => audioProbeQuerySchema.parse(q))

    try {
        const metadata = await probeRemoteAudio(url)

        return {
            code: 200,
            data: metadata,
        }
    } catch (error: unknown) {
        const failure = toErrorLike(error)
        throw createError({
            statusCode: 400,
            statusMessage: failure.message || 'Failed to probe audio metadata',
        })
    }
})
