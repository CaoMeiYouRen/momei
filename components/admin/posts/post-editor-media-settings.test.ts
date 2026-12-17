/* eslint-disable @typescript-eslint/no-deprecated -- 兼容性测试需断言旧 audio 字段 */
import { flushPromises } from '@vue/test-utils'
import { defineComponent, nextTick, reactive } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PostEditorMediaSettings from './post-editor-media-settings.vue'
import { PostStatus, PostVisibility } from '@/types/post'
import type { PostEditorData } from '@/types/post-editor'

const { mockFetch, mockShowErrorToast, mockShowSuccessToast } = vi.hoisted(() => ({
    mockFetch: vi.fn(),
    mockShowErrorToast: vi.fn(),
    mockShowSuccessToast: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: mockFetch }))
vi.mock('#build/fetch', () => ({ $fetch: mockFetch }))

const AppUploaderStub = defineComponent({
    name: 'AppUploader',
    props: {
        id: {
            type: String,
            default: '',
        },
        modelValue: {
            type: String,
            default: null,
        },
    },
    emits: ['update:modelValue'],
    template: '<div :data-uploader="id"></div>',
})

const AiImageGeneratorStub = defineComponent({
    name: 'AdminPostsAiImageGenerator',
    props: {
        articleTitle: {
            type: String,
            default: '',
        },
        articleSummary: {
            type: String,
            default: '',
        },
        articleContent: {
            type: String,
            default: '',
        },
        language: {
            type: String,
            default: '',
        },
        postId: {
            type: String,
            default: '',
        },
        translationId: {
            type: String,
            default: null,
        },
        assetUsage: {
            type: String,
            default: 'post-cover',
        },
        applyMode: {
            type: String,
            default: 'manual-confirm',
        },
    },
    emits: ['generated'],
    template: '<div class="ai-image-generator-stub"></div>',
})

const PostTtsDialogStub = defineComponent({
    name: 'AdminPostsPostTtsDialog',
    props: {
        postId: {
            type: String,
            default: '',
        },
        content: {
            type: String,
            default: '',
        },
        language: {
            type: String,
            default: '',
        },
        translationId: {
            type: String,
            default: null,
        },
    },
    emits: ['completed'],
    template: '<div class="post-tts-dialog-stub"></div>',
})

vi.stubGlobal('useRequestFeedback', () => ({
    showErrorToast: mockShowErrorToast,
    showSuccessToast: mockShowSuccessToast,
}))

function createPost(overrides: Partial<PostEditorData> = {}): PostEditorData {
    return {
        title: 'Target Title',
        content: 'Translated content',
        summary: 'Translated summary',
        slug: 'target-title',
        status: PostStatus.DRAFT,
        visibility: PostVisibility.PUBLIC,
        views: 0,
        language: 'en-US',
        translationId: 'cluster-1',
        tags: [],
        id: 'post-1',
        coverImage: '/covers/current.png',
        metadata: {},
        ...overrides,
    }
}

describe('PostEditorMediaSettings', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockFetch.mockResolvedValue({
            code: 200,
            data: {
                size: 2048,
                mimeType: 'audio/mpeg',
                duration: 120,
            },
        })
    })

    it('passes locale-aware cover generator props from the editor state', async () => {
        const post = reactive(createPost())
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: {
                post,
            },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })

        const generator = wrapper.findComponent(AiImageGeneratorStub)
        const ttsDialog = wrapper.findComponent(PostTtsDialogStub)

        expect(generator.props()).toMatchObject({
            articleTitle: 'Target Title',
            articleSummary: 'Translated summary',
            articleContent: 'Translated content',
            language: 'en-US',
            postId: 'post-1',
            translationId: 'cluster-1',
            assetUsage: 'post-cover',
            applyMode: 'manual-confirm',
        })
        expect(ttsDialog.props()).toMatchObject({
            postId: 'post-1',
            content: 'Translated content',
            language: 'en-US',
            translationId: 'cluster-1',
        })
    })

    it('binds regenerated audio to the current locale and probes metadata', async () => {
        const post = reactive(createPost({
            metadata: {
                audio: {
                    url: '/audio/old.mp3',
                    language: 'en-US',
                    translationId: 'cluster-1',
                    postId: 'post-1',
                    mode: 'speech',
                },
            },
            audioUrl: '/audio/old.mp3',
        }))
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: {
                post,
            },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })

        wrapper.findComponent(PostTtsDialogStub).vm.$emit('completed', {
            audioUrl: '/audio/generated.mp3',
            provider: 'openai',
            voice: 'alloy',
            mode: 'podcast',
        })
        await flushPromises()

        const legacyAudio = post as unknown as {
            audioUrl?: string | null
            audioDuration?: number | null
            audioSize?: number | null
            audioMimeType?: string | null
        }

        expect(legacyAudio.audioUrl).toBe('/audio/generated.mp3')
        expect(legacyAudio.audioDuration).toBe(120)
        expect(legacyAudio.audioSize).toBe(2048)
        expect(legacyAudio.audioMimeType).toBe('audio/mpeg')
        expect(post.metadata?.audio).toMatchObject({
            url: '/audio/generated.mp3',
            language: 'en-US',
            translationId: 'cluster-1',
            postId: 'post-1',
            mode: 'podcast',
            duration: 120,
            size: 2048,
            mimeType: 'audio/mpeg',
        })
        expect(post.metadata?.tts).toMatchObject({
            provider: 'openai',
            voice: 'alloy',
            language: 'en-US',
            translationId: 'cluster-1',
            postId: 'post-1',
            mode: 'podcast',
        })
        expect(mockFetch).toHaveBeenCalledWith('/api/admin/audio/probe', {
            query: { url: '/audio/generated.mp3' },
        })
    })

    it('unbinds stale audio and cover bindings when the editor clears assets manually', async () => {
        const post = reactive(createPost({
            coverImage: '/covers/current.png',
            metadata: {
                cover: {
                    url: '/covers/current.png',
                    source: 'ai',
                    language: 'en-US',
                    translationId: 'cluster-1',
                    postId: 'post-1',
                },
                audio: {
                    url: '/audio/current.mp3',
                    duration: 66,
                    size: 512,
                    mimeType: 'audio/mpeg',
                    language: 'en-US',
                    translationId: 'cluster-1',
                    postId: 'post-1',
                    mode: 'speech',
                },
                tts: {
                    provider: 'openai',
                    voice: 'alloy',
                    language: 'en-US',
                    translationId: 'cluster-1',
                    postId: 'post-1',
                    mode: 'speech',
                },
            },
            audioUrl: '/audio/current.mp3',
            audioDuration: 66,
            audioSize: 512,
            audioMimeType: 'audio/mpeg',
        }))
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: {
                post,
            },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })

        const uploaders = wrapper.findAllComponents(AppUploaderStub)
        uploaders[1]!.vm.$emit('update:modelValue', null)
        uploaders[0]!.vm.$emit('update:modelValue', null)
        await nextTick()

        const legacyAudio = post as unknown as {
            audioUrl?: string | null
            audioDuration?: number | null
            audioSize?: number | null
            audioMimeType?: string | null
        }

        expect(legacyAudio.audioUrl).toBeNull()
        expect(legacyAudio.audioDuration).toBeNull()
        expect(legacyAudio.audioSize).toBeNull()
        expect(legacyAudio.audioMimeType).toBeNull()
        expect(post.metadata?.audio).toBeUndefined()
        expect(post.metadata?.tts).toBeUndefined()
        expect(post.metadata?.cover).toBeUndefined()
    })

    it('inserts generated illustration into markdown and records visual asset metadata', async () => {
        const post = reactive(createPost({
            content: 'Body content',
            metadata: {},
        }))
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: {
                post,
            },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })

        wrapper.findComponent(AiImageGeneratorStub).vm.$emit('generated', {
            url: '/assets/illustration.png',
            prompt: 'illustration prompt',
            promptDimensions: {
                type: 'diagrammatic explanation',
                palette: 'graphite and coral',
                rendering: 'clean editorial illustration',
                text: 'no text',
                mood: 'clear and focused',
            },
            assetUsage: 'post-illustration',
            applyMode: 'manual-confirm',
        })
        await flushPromises()

        expect(post.content).toContain('![Target Title](/assets/illustration.png)')
        expect(post.metadata?.visualAssets).toEqual(expect.arrayContaining([
            expect.objectContaining({
                usage: 'post-illustration',
                url: '/assets/illustration.png',
                prompt: 'illustration prompt',
                applyMode: 'manual-confirm',
            }),
        ]))
    })

    it('records generated cover metadata when a candidate image is confirmed', async () => {
        const post = reactive(createPost({
            coverImage: null,
            metadata: {},
        }))
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: {
                post,
            },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })

        wrapper.findComponent(AiImageGeneratorStub).vm.$emit('generated', {
            url: '/assets/cover.png',
            prompt: 'cover prompt',
            promptDimensions: {
                type: 'editorial focal subject',
                palette: 'ink and ivory',
                rendering: 'clean editorial illustration',
                text: 'visible cover headline: "Predictable Covers"; typography: extra-large display type; max 1 lines',
                mood: 'calm and focused',
            },
            assetUsage: 'post-cover',
            applyMode: 'manual-confirm',
        })
        await flushPromises()

        expect(post.coverImage).toBe('/assets/cover.png')
        expect(post.metadata?.cover).toMatchObject({
            url: '/assets/cover.png',
            source: 'ai',
            prompt: 'cover prompt',
            applyMode: 'manual-confirm',
            language: 'en-US',
            translationId: 'cluster-1',
            postId: 'post-1',
        })
        expect(post.metadata?.visualAssets).toEqual(expect.arrayContaining([
            expect.objectContaining({
                usage: 'post-cover',
                url: '/assets/cover.png',
                source: 'ai',
                applyMode: 'manual-confirm',
            }),
        ]))
    })

    it('音频大小输入关闭步进并独占一行，避免大字节数被按钮遮挡', async () => {
        const post = reactive(createPost({
            metadata: {
                audio: {
                    url: '/audio/test.mp3',
                    size: 2_332_170,
                },
            },
            audioUrl: '/audio/test.mp3',
        }))
        const wrapper = await mountSuspended(PostEditorMediaSettings, {
            props: { post },
            global: {
                mocks: {
                    $t: (key: string) => key,
                },
                stubs: {
                    Divider: true,
                    Button: true,
                    Image: true,
                    InputText: true,
                    InputNumber: true,
                    AppUploader: AppUploaderStub,
                    AdminPostsAiImageGenerator: AiImageGeneratorStub,
                    AdminPostsPostTtsDialog: PostTtsDialogStub,
                },
            },
        })
        await flushPromises()

        const sizeField = wrapper.find('.audio-metadata-row__size')
        expect(sizeField.exists()).toBe(true)
        const sizeInput = sizeField.findComponent({ name: 'CaomeiInputNumber' })
        expect(sizeInput.exists()).toBe(true)
        expect(sizeInput.props('controls')).toBe(false)
    })
})
