import { describe, expect, it, vi } from 'vitest'
import type { DataSource } from 'typeorm'
import { Post } from '@/server/entities/post'
import { PostVersion } from '@/server/entities/post-version'
import { normalizePostVersionChain, repairLegacyPostVersionRecords } from '@/server/database/post-version-repair'
import { createSnapshotHash } from '@/server/utils/post-version-snapshot'
import { PostVisibility } from '@/types/post'
import { PostVersionSource, type PostVersionSnapshot } from '@/types/post-version'

function at<T>(items: readonly T[], index: number): T {
    const item = items[index]
    if (!item) {
        throw new Error(`missing item at index ${index}`)
    }
    return item
}

vi.mock('@/server/utils/logger', () => ({
    default: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}))

function buildVersion(overrides: Partial<PostVersion> & { id: string }) {
    return {
        postId: 'post-1',
        title: '',
        content: '',
        summary: null,
        createdAt: new Date('2026-11-01T00:00:00.000Z'),
        source: undefined,
        ...overrides,
    } as unknown as PostVersion
}

describe('normalizePostVersionChain', () => {
    it('按创建时间排序并回填 sequence / parentVersionId / 提交摘要 / 快照哈希', () => {
        const early = buildVersion({
            id: 'v1',
            title: '标题 A',
            content: '内容 A',
            createdAt: new Date('2026-11-01T00:00:00.000Z'),
        })
        const late = buildVersion({
            id: 'v2',
            title: '标题 B',
            content: '内容 B',
            createdAt: new Date('2026-11-02T00:00:00.000Z'),
        })

        const normalized = normalizePostVersionChain([late, early], { coverImage: 'cover.png' })

        const first = at(normalized, 0)
        const second = at(normalized, 1)

        expect(normalized.map((version) => version.id)).toEqual(['v1', 'v2'])
        expect(first).toMatchObject({ sequence: 1, parentVersionId: null, source: PostVersionSource.EDIT })
        expect(second).toMatchObject({ sequence: 2, parentVersionId: 'v1' })
        expect(first.commitSummary).toContain('edit:')
        expect(first.changedFields?.length).toBeGreaterThan(0)
        expect(first.snapshot?.coverImage).toBe('cover.png')
        expect(first.snapshotHash).toBe(createSnapshotHash(first.snapshot as PostVersionSnapshot))
        expect(first.snapshotHash).toHaveLength(64)
    })

    it('同创建时间按 id 稳定排序', () => {
        const sameTime = new Date('2026-11-01T00:00:00.000Z')
        const normalized = normalizePostVersionChain([
            buildVersion({ id: 'b', title: 'B', content: 'B', createdAt: sameTime }),
            buildVersion({ id: 'a', title: 'A', content: 'A', createdAt: sameTime }),
        ])

        expect(normalized.map((version) => version.id)).toEqual(['a', 'b'])
        expect(at(normalized, 1).parentVersionId).toBe('a')
    })

    it('已有快照与来源时不重建', () => {
        const snapshot: PostVersionSnapshot = {
            title: 'T',
            content: 'C',
            summary: null,
            coverImage: null,
            categoryId: null,
            tagIds: [],
            visibility: PostVisibility.PUBLIC,
            copyright: null,
            metaVersion: 1,
            metadata: null,
            language: 'zh-CN',
            translationId: null,
        }
        const version = buildVersion({
            id: 'v1',
            title: '旧标题',
            content: '旧内容',
            createdAt: new Date('2026-11-01T00:00:00.000Z'),
        })
        Object.assign(version, { snapshot, source: PostVersionSource.RESTORE })

        const normalized = at(normalizePostVersionChain([version]), 0)

        expect(normalized.source).toBe(PostVersionSource.RESTORE)
        expect(normalized.snapshot).toEqual(snapshot)
        expect(normalized.snapshotHash).toBe(createSnapshotHash(snapshot))
    })
})

describe('repairLegacyPostVersionRecords', () => {
    function createDataSource(options: {
        rows: { postId: string }[]
        versions?: PostVersion[]
        posts?: Partial<Post>[]
    }) {
        const save = vi.fn().mockResolvedValue(undefined)
        const versionRepo = {
            createQueryBuilder: vi.fn(() => {
                const builder = {
                    select: vi.fn(() => builder),
                    where: vi.fn(() => builder),
                    orWhere: vi.fn(() => builder),
                    getRawMany: vi.fn().mockResolvedValue(options.rows),
                }
                return builder
            }),
            find: vi.fn().mockResolvedValue(options.versions ?? []),
            save,
        }
        const postRepo = {
            find: vi.fn().mockResolvedValue(options.posts ?? []),
        }
        const dataSource = {
            getRepository: vi.fn((entity: unknown) => entity === Post ? postRepo : versionRepo),
        } as unknown as DataSource

        return { dataSource, save, versionRepo, postRepo }
    }

    it('没有遗留记录时提前返回且不写入', async () => {
        const { dataSource, save } = createDataSource({ rows: [] })

        await repairLegacyPostVersionRecords(dataSource)

        expect(save).not.toHaveBeenCalled()
    })

    it('按文章分组归一化并保存，存在文章时使用文章字段兜底', async () => {
        const { dataSource, save, postRepo } = createDataSource({
            rows: [{ postId: 'post-1' }],
            posts: [{ id: 'post-1', coverImage: 'cover.png' }],
            versions: [
                buildVersion({
                    id: 'v1',
                    postId: 'post-1',
                    title: '标题',
                    content: '内容',
                    createdAt: new Date('2026-11-01T00:00:00.000Z'),
                }),
            ],
        })

        await repairLegacyPostVersionRecords(dataSource)

        expect(postRepo.find).toHaveBeenCalledTimes(1)
        expect(save).toHaveBeenCalledTimes(1)
        const saved = at(save.mock.calls, 0)[0] as PostVersion[]
        expect(saved).toHaveLength(1)
        const savedVersion = at(saved, 0)
        expect(savedVersion).toMatchObject({ id: 'v1', sequence: 1, parentVersionId: null })
        expect(savedVersion.snapshot?.coverImage).toBe('cover.png')
    })

    it('文章缺失时 snapshot 字段回退为 null，不沿用其它文章的字段', async () => {
        const { dataSource, save } = createDataSource({
            rows: [{ postId: 'post-1' }, { postId: 'post-2' }],
            posts: [{ id: 'post-2', coverImage: 'other.png' }],
            versions: [
                buildVersion({
                    id: 'v1',
                    postId: 'post-1',
                    title: '孤儿标题',
                    content: '孤儿内容',
                    createdAt: new Date('2026-11-01T00:00:00.000Z'),
                }),
            ],
        })

        await repairLegacyPostVersionRecords(dataSource)

        const saved = at(save.mock.calls, 0)[0] as PostVersion[]
        const savedVersion = at(saved, 0)
        expect(savedVersion).toMatchObject({ id: 'v1', postId: 'post-1' })
        expect(savedVersion.snapshot?.coverImage).toBeNull()
        expect(savedVersion.snapshot?.categoryId).toBeNull()
    })
})
