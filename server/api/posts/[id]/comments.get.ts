import { dataSource } from '@/server/database'
import { Post } from '@/server/entities/post'
import { commentService } from '@/server/services/comment'
import { checkPostAccess, rethrowPostAccessError } from '@/server/utils/post-access'
import { getUnlockedPostIds } from '@/server/utils/post-unlock'
import { verifyCookieValue } from '@/server/utils/security'
import { isSnowflakeId } from '@/utils/shared/validate'
import { isAdmin } from '@/utils/shared/roles'

export default defineEventHandler(async (event) => {
    const postId = getRouterParam(event, 'id')
    if (!postId || !isSnowflakeId(postId)) {
        throw createError({ statusCode: 400, statusMessage: 'Post ID required' })
    }

    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
    const session = event.context?.auth

    const post = await dataSource.getRepository(Post).findOne({
        where: { id: postId },
        select: { id: true, authorId: true, status: true, visibility: true },
    })

    if (!post) {
        throw createError({ statusCode: 404, statusMessage: 'Post not found' })
    }

    let access
    try {
        access = await checkPostAccess(post, session, getUnlockedPostIds(event))
    } catch (error) {
        rethrowPostAccessError(error)
    }

    if (!access.allowed) {
        if (access.shouldNotFound) {
            throw createError({ statusCode: 404, statusMessage: 'Post not found' })
        }

        // 受限文章不回传任何评论内容，避免通过评论侧信道泄露私密正文。
        return {
            code: 200,
            data: [],
        }
    }

    const isUserAdmin = session?.user && isAdmin(session.user.role)

    // 尝试从 Cookie 中获取游客邮箱（用于展示其待审核评论）
    // 校验签名以确保邮箱未被伪造
    const signedGuestEmail = getCookie(event, 'momei_guest_email')
    const guestEmail = verifyCookieValue(signedGuestEmail)

    const comments = await commentService.getCommentsByPostId(postId, {
        isAdmin: isUserAdmin,
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
        viewerEmail: (session?.user?.email || guestEmail) ?? undefined,
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
        viewerId: session?.user?.id,
    })

    return {
        code: 200,
        data: comments,
    }
})
