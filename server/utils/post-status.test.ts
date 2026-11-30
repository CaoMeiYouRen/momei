import { describe, expect, it } from 'vitest'
import { resolveAuthorPostStatus } from './post-status'
import { PostStatus } from '@/types/post'

describe('resolveAuthorPostStatus', () => {
    it('moves author published requests to pending review', () => {
        expect(resolveAuthorPostStatus(PostStatus.PUBLISHED, false)).toBe(PostStatus.PENDING)
    })

    it('moves author scheduled requests to pending review', () => {
        expect(resolveAuthorPostStatus(PostStatus.SCHEDULED, false)).toBe(PostStatus.PENDING)
    })

    it('keeps non-publish author requests unchanged', () => {
        expect(resolveAuthorPostStatus(PostStatus.DRAFT, false)).toBe(PostStatus.DRAFT)
        expect(resolveAuthorPostStatus(PostStatus.PENDING, false)).toBe(PostStatus.PENDING)
        expect(resolveAuthorPostStatus(PostStatus.HIDDEN, false)).toBe(PostStatus.HIDDEN)
    })

    it('keeps admin requests unchanged', () => {
        expect(resolveAuthorPostStatus(PostStatus.PUBLISHED, true)).toBe(PostStatus.PUBLISHED)
        expect(resolveAuthorPostStatus(PostStatus.SCHEDULED, true)).toBe(PostStatus.SCHEDULED)
    })
})
