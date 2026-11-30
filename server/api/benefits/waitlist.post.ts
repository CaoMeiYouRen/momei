import { resolveRequestIp } from '@/server/utils/request-ip'
import { benefitWaitlistService } from '@/server/services/benefit-waitlist'
import { toErrorLike } from '@/server/utils/error'
import { benefitWaitlistSchema } from '@/utils/schemas/benefit-waitlist'
import { rateLimit } from '@/server/utils/rate-limit'

export default defineEventHandler(async (event) => {
    await rateLimit(event, { window: 86400, max: 20 })

    const result = await readValidatedBody(event, (body) => benefitWaitlistSchema.safeParse(body))

    if (!result.success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Bad Request',
            data: result.error.issues,
        })
    }

    const ip = resolveRequestIp(event)
    const userAgent = getRequestHeader(event, 'user-agent')

    try {
        const entry = await benefitWaitlistService.addToWaitlist({
            ...result.data,
            purpose: result.data.purpose || 'benefit',
            ip: ip || null,
            userAgent: userAgent || null,
        })

        return {
            code: 200,
            message: 'Successfully joined the waitlist',
            data: { id: entry.id },
        }
    } catch (error: unknown) {
        const failure = toErrorLike(error)
        throw createError({
            statusCode: 500,
            statusMessage: failure.message || 'Internal Server Error',
        })
    }
})
