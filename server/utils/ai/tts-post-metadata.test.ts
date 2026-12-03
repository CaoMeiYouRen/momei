import { describe, expect, it } from 'vitest'
import { buildTTSPostMetadata } from './tts-post-metadata'
import type { Post } from '@/server/entities/post'

function createPost(metadata?: Post['metadata']): Post {
    return {
        id: 'post-1',
        metadata,
    } as Post
}

describe('buildTTSPostMetadata', () => {
    it('builds defaults when no metadata is present', () => {
        const metadata = buildTTSPostMetadata({
            post: createPost(),
            audioUrl: '/uploads/audio.mp3',
        })

        expect(metadata.audio).toMatchObject({
            url: '/uploads/audio.mp3',
            size: null,
            duration: null,
            mimeType: null,
            language: null,
            translationId: null,
            postId: 'post-1',
            mode: null,
        })
        expect(metadata.tts).toMatchObject({
            provider: null,
            voice: null,
            duration: null,
            language: null,
            translationId: null,
            postId: 'post-1',
            mode: null,
        })
        expect(metadata.tts?.generatedAt).toBeInstanceOf(Date)
    })

    it('preserves existing metadata when options are absent', () => {
        const metadata = buildTTSPostMetadata({
            post: createPost({
                audio: {
                    url: '/old.mp3',
                    size: 100,
                    duration: 2,
                    mimeType: 'audio/mpeg',
                    language: 'en-US',
                    translationId: 'tr-1',
                    mode: 'speech',
                },
                tts: {
                    provider: 'openai',
                    voice: 'alloy',
                    duration: 2,
                    language: 'en-US',
                    translationId: 'tr-1',
                    mode: 'speech',
                },
            }),
            audioUrl: '/new.mp3',
            generatedAt: '2026-12-01T00:00:00.000Z',
        })

        expect(metadata.audio?.size).toBe(100)
        expect(metadata.audio?.mimeType).toBe('audio/mpeg')
        expect(metadata.tts?.provider).toBe('openai')
        expect(metadata.tts?.voice).toBe('alloy')
        expect(metadata.tts?.generatedAt).toBe('2026-12-01T00:00:00.000Z')
    })

    it('prefers explicit options and supports podcast mode', () => {
        const generatedAt = new Date('2026-12-03T00:00:00.000Z')
        const metadata = buildTTSPostMetadata({
            post: createPost({
                audio: { mode: 'speech', language: 'en-US', translationId: 'old' },
                tts: { mode: 'speech' },
            }),
            audioUrl: '/new.mp3',
            audioSize: 42,
            duration: 7,
            mimeType: 'audio/ogg',
            provider: 'siliconflow',
            voice: 'zh',
            generatedAt,
            language: 'zh-CN',
            translationId: 'new',
            mode: 'podcast',
        })

        expect(metadata.audio).toMatchObject({ size: 42, duration: 7, mimeType: 'audio/ogg', mode: 'podcast' })
        expect(metadata.tts).toMatchObject({ provider: 'siliconflow', voice: 'zh', duration: 7, mode: 'podcast' })
        expect(metadata.audio?.language).toBe('zh-CN')
        expect(metadata.audio?.translationId).toBe('new')
        expect(metadata.tts?.generatedAt).toBe(generatedAt)
    })

    it('falls back to existing mode when the explicit mode is unknown', () => {
        const metadata = buildTTSPostMetadata({
            post: createPost({
                audio: { mode: 'podcast' },
            }),
            audioUrl: '/new.mp3',
            mode: null,
        })

        expect(metadata.audio?.mode).toBe('podcast')
    })
})
