import { readBody } from 'h3'
import { runLinkGovernanceDryRun } from '@/server/services/migration-link-governance'
import { success } from '@/server/utils/response'
import { validateApiKeyRequest } from '@/server/utils/validate-api-key'
import { isAdmin } from '@/utils/shared/roles'
import { linkGovernanceRequestSchema } from '@/utils/schemas/migration-link-governance'

export default defineEventHandler(async (event) => {
    const { user } = await validateApiKeyRequest(event)

    if (!isAdmin(user.role)) {
        throw createError({ statusCode: 403, statusMessage: 'Forbidden: Admin access required' })
    }

    const body = linkGovernanceRequestSchema.parse(await readBody<unknown>(event))
    const result = await runLinkGovernanceDryRun(body, user.id)
    return success(result)
})
