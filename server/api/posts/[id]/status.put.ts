import { dataSource } from '@/server/database'
import { Post } from '@/server/entities/post'
import { updatePostStatusSchema } from '@/utils/schemas/post'
import { isAdmin as checkIsAdmin } from '@/utils/shared/roles'
import { POST_STATUS_TRANSITIONS, PostStatus } from '@/types/post'
import { requireAdminOrAuthor } from '@/server/utils/permission'
import { resolveAuthorPostStatus } from '@/server/utils/post-status'

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    const body = await readValidatedBody(event, (b) => updatePostStatusSchema.parse(b))
    const session = await requireAdminOrAuthor(event)
    const { user } = session

    const postRepo = dataSource.getRepository(Post)
    const post = await postRepo.findOne({ where: { id } })

    if (!post) {
        throw createError({ statusCode: 404, statusMessage: 'Post not found' })
    }

    // Permission check
    const isAuthor = user.id === post.authorId
    const isAdmin = checkIsAdmin(user.role)

    if (!isAuthor && !isAdmin) {
        throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
    }

    const currentStatus = post.status
    const targetStatus = body.status

    // 仅在状态发生改变时校验转换逻辑
    if (currentStatus !== targetStatus && !isAdmin) {
        const allowedTransitions = POST_STATUS_TRANSITIONS[currentStatus] || []
        if (!allowedTransitions.includes(targetStatus)) {
            throw createError({
                statusCode: 400,
                statusMessage: `Invalid status transition from ${currentStatus} to ${targetStatus}`,
            })
        }
    }

    // Role-based restrictions
    if (!isAdmin) {
        if (targetStatus === PostStatus.REJECTED) {
            throw createError({ statusCode: 403, statusMessage: 'Only admins can reject posts' })
        }

        // 普通作者的 published / scheduled 统一进入 pending 审核；
        // scheduled 只能由管理员设置，避免作者通过定时任务绕过审核直接发布。
        post.status = resolveAuthorPostStatus(targetStatus, false)
    } else {
        // Admin can do anything allowed by the state machine
        post.status = targetStatus
    }

    // Update publishedAt
    if (post.status === PostStatus.PUBLISHED && !post.publishedAt) {
        post.publishedAt = new Date()
    }

    await postRepo.save(post)

    return {
        code: 200,
        data: post,
    }
})
