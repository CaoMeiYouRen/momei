import { PostStatus } from '@/types/post'

/**
 * 计算普通作者请求状态的实际落地状态。
 *
 * 作者（非管理员）不能直接发布或定时发布：
 * - `published` → `pending`
 * - `scheduled` → `pending`
 *
 * 管理员保持请求状态不变。定时发布只能由管理员设置，或由管理员审核后
 * 通过状态管理入口进入 `scheduled`。
 */
export function resolveAuthorPostStatus(targetStatus: PostStatus, isAdmin: boolean): PostStatus {
    if (!isAdmin && (targetStatus === PostStatus.PUBLISHED || targetStatus === PostStatus.SCHEDULED)) {
        return PostStatus.PENDING
    }

    return targetStatus
}
