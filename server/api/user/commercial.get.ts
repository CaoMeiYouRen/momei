import { requireAuth } from '@/server/utils/permission'
import { dataSource } from '@/server/database'
import { User } from '@/server/entities/user'

export default defineEventHandler(async (event) => {
    const session = await requireAuth(event)
    const userRepo = dataSource.getRepository(User)

    const user = await userRepo.findOne({
        where: { id: session.user.id },
        select: { socialLinks: true, donationLinks: true },
    })

    if (!user) {
        throw createError({
            statusCode: 404,
            message: 'User not found',
        })
    }

    return {
        code: 200,
        data: {
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省
            socialLinks: user.socialLinks || [],
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- H3 context 在单元测试与非常规适配器中可能缺省
            donationLinks: user.donationLinks || [],
        },
    }
})
