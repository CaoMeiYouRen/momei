import { sha256 } from '@/utils/shared/hash'

function omitDynamicKey<T extends Record<string, unknown>>(source: T, key: string): T {
    return Object.fromEntries(Object.entries(source).filter(([entryKey]) => entryKey !== key)) as T
}

/**
 * 处理作者隐私信息 (计算 Email Hash 并根据权限删除原文)
 * @param author 作者对象 (包含 email, image, name 等)
 * @param isAdmin 是否为管理员 (管理员可以看到原文)
 * @param emailField 邮箱字段名，默认为 'email'
 * @param hashField 哈希存储字段名，默认为 'emailHash'
 */
export async function processAuthorPrivacy<T>(author: T, isAdmin: boolean, emailField = 'email', hashField = 'emailHash'): Promise<T> {
    if (!author) {
        return author
    }

    const record = author as Record<string, unknown>

    if (record[emailField]) {
        // 计算 SHA256 哈希用于 Gravatar
        const nextAuthor = {
            ...record,
            [hashField]: await sha256(typeof record[emailField] === 'string'
                ? record[emailField]
                : JSON.stringify(record[emailField])),
        }

        // 非管理员隐藏 Email 原文
        if (!isAdmin) {
            return omitDynamicKey(nextAuthor, emailField) as T
        }

        return nextAuthor as T
    }

    return author
}

/**
 * 批量处理作者隐私信息
 * @param items 包含作者信息的数组 (如 Post[] 或 Comment[])
 * @param isAdmin 是否为管理员
 * @param authorKey 作者字段名，默认为 'author'
 * @param emailField 邮箱字段名，默认为 'email'
 * @param hashField 哈希存储字段名，默认为 'emailHash'
 */
export async function processAuthorsPrivacy<T>(
    items: T[],
    isAdmin: boolean,
    authorKey = 'author',
    emailField = 'email',
    hashField = 'emailHash',
): Promise<T[]> {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 单元测试覆盖了运行期缺省值，类型层未声明可空，保留防御判断
    if (!items || items.length === 0) {
        return items
    }

    for (const item of items) {
        const record = item as Record<string, unknown>
        const author = record[authorKey]
        if (author) {
            record[authorKey] = await processAuthorPrivacy(author, isAdmin, emailField, hashField)
        }
    }

    return items
}
