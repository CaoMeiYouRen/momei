import { z } from 'zod'
import { dataSource } from '@/server/database'
import { Post } from '@/server/entities/post'
import { commentService } from '@/server/services/comment'
import { verifyCaptcha } from '@/server/utils/captcha'
import { checkPostAccess, rethrowPostAccessError } from '@/server/utils/post-access'
import { getUnlockedPostIds } from '@/server/utils/post-unlock'
import { resolveRequestIp } from '@/server/utils/request-ip'
import { signCookieValue } from '@/server/utils/security'
import { commentBodySchema } from '@/utils/schemas/comment'
import { isSnowflakeId } from '@/utils/shared/validate'
import { PostStatus } from '@/types/post'

const postIdParamSchema = z.object({
    postId: z.string().trim().refine((value) => isSnowflakeId(value), {
        message: 'Post ID required',
    }),
})

export default defineEventHandler(async (event) => {
    const { postId } = postIdParamSchema.parse({ postId: getRouterParam(event, 'id') })
    const body = await readValidatedBody(event, (value) => commentBodySchema.parse(value))
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省，保留可选链
    const session = event.context?.auth

    const post = await dataSource.getRepository(Post).findOne({
        where: { id: postId },
        select: { id: true, authorId: true, status: true, visibility: true },
    })

    if (!post) {
        throw createError({ statusCode: 404, statusMessage: 'Post not found' })
    }

    // 只有已发布文章允许评论；私密/未发布文章按 404 隐藏。
    if (post.status !== PostStatus.PUBLISHED) {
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

        throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
    }

    // 游客评论必须通过验证码（未配置验证码服务时 verifyCaptcha 会直接放行）。
    if (!session?.user) {
        const isValidCaptcha = await verifyCaptcha(body.captchaToken, resolveRequestIp(event) || undefined)
        if (!isValidCaptcha) {
            throw createError({ statusCode: 400, statusMessage: 'Captcha verification failed' })
        }
    }

    const commonCommentData = {
        postId,
        parentId: body.parentId ?? null,
        content: body.content,
        ip: getRequestIP(event),
        userAgent: getRequestHeader(event, 'user-agent'),
    }

    let comment: Awaited<ReturnType<typeof commentService.createComment>>

    if (session?.user) {
        comment = await commentService.createComment({
            ...commonCommentData,
            authorId: session.user.id,
            authorName: session.user.name,
            authorEmail: session.user.email,
            authorUrl: null, // 待从 User 实体扩展
        })
    } else {
        // 游客评论
        if (!body.authorName || !body.authorEmail) {
            throw createError({ statusCode: 400, statusMessage: 'Name and Email are required for guests' })
        }
        const guestCommentData = {
            ...commonCommentData,
            authorName: body.authorName,
            authorEmail: body.authorEmail,
            authorUrl: body.authorUrl ?? null,
        }
        comment = await commentService.createComment(guestCommentData)

        // 如果是游客评论，设置一个本地 Cookie 作为身份凭证（有效期 30 天）
        // 使用签名增强安全性，防止伪造邮箱查看他人待审核评论
        const signedEmail = signCookieValue(guestCommentData.authorEmail)
        setCookie(event, 'momei_guest_email', signedEmail, {
            httpOnly: false, // 前端可能需要读取展示，采用 value.signature 格式
            maxAge: 30 * 24 * 3600,
            path: '/',
        })
    }

    return {
        code: 201,
        data: comment,
    }
})
