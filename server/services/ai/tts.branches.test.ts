import { beforeEach, describe, expect, it, vi } from 'vitest'
import { buildUploadStoredFilename, uploadFromBuffer } from '../upload'
import { TTSService } from './tts'
import { estimateAICostBreakdown } from './cost-display'
import { applyPostMetadataPatch } from '@/server/utils/post-metadata'
import { sendInAppNotification as notifyInApp } from '@/server/services/notification'
import { dataSource } from '@/server/database'
import { getAIProvider } from '@/server/utils/ai'
import { SettingKey } from '@/types/setting'
import type { AIProvider } from '@/types/ai'

vi.mock('../upload', () => ({
    buildPostUploadPrefix: vi.fn(),
    buildUploadStoredFilename: vi.fn(),
    uploadFromBuffer: vi.fn(),
    UploadType: {},
}))
vi.mock('../setting', () => ({ getSettings: vi.fn() }))
vi.mock('@/server/utils/ai', () => ({ getAIProvider: vi.fn() }))
vi.mock('@/server/database', () => ({ dataSource: { getRepository: vi.fn() } }))
vi.mock('@/server/entities/post', () => ({ Post: class Post {} }))
vi.mock('@/server/entities/ai-task', () => ({ AITask: class AITask {} }))
vi.mock('@/server/utils/logger', () => ({
    default: { error: vi.fn(), info: vi.fn(), debug: vi.fn(), warn: vi.fn() },
}))
vi.mock('@/server/utils/post-metadata', () => ({ applyPostMetadataPatch: vi.fn() }))
vi.mock('@/server/services/notification', () => ({ sendInAppNotification: vi.fn().mockResolvedValue(undefined) }))
vi.mock('@/server/utils/ai/timeout', () => ({ withAITimeout: vi.fn((promise: Promise<unknown>) => promise) }))
vi.mock('./cost-display', () => ({
    estimateAICostBreakdown: vi.fn().mockResolvedValue({
        providerCost: 0,
        providerCurrency: 'USD',
        displayCost: 0,
        costDisplay: { currencyCode: 'CNY', currencySymbol: '¥', quotaUnitPrice: 0 },
    }),
    estimateAIDisplayCost: vi.fn().mockResolvedValue(0),
}))

const { getSettings } = await import('../setting')

describe('TTSService - 语音与成本分支', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('getVoices 不带 providerName 时走默认 provider', async () => {
        const getVoices = vi.fn().mockResolvedValue([{ id: 'v1' }])
        vi.mocked(getAIProvider).mockResolvedValue({ name: 'openai', getVoices } as unknown as AIProvider)

        await expect(TTSService.getVoices()).resolves.toEqual([{ id: 'v1' }])
        expect(getAIProvider).toHaveBeenCalledWith('tts', undefined)
    })

    it('estimateProviderCost 在仅有 estimateCost 时回退', async () => {
        const estimateCost = vi.fn().mockResolvedValue(0.2)
        vi.mocked(getAIProvider).mockResolvedValue({ name: 'legacy', estimateCost } as unknown as AIProvider)

        await expect(TTSService.estimateProviderCost('hi', 'alloy', 'legacy')).resolves.toBe(0.2)
    })

    it('estimateProviderCost 在两种估算都缺失时返回 0', async () => {
        vi.mocked(getAIProvider).mockResolvedValue({ name: 'none' } as unknown as AIProvider)

        await expect(TTSService.estimateProviderCost('hi')).resolves.toBe(0)
    })

    it('estimateCostBreakdown 使用 podcast 模式与显式配额', async () => {
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            estimateTTSCost: vi.fn().mockResolvedValue(0.1),
        } as unknown as AIProvider)

        const result = await TTSService.estimateCostBreakdown('hi', 'alloy', 'openai', { mode: 'podcast', quotaUnits: 7 })

        expect(result.quotaUnits).toBe(7)
        expect(vi.mocked(estimateAICostBreakdown)).toHaveBeenCalledWith(expect.objectContaining({
            category: 'podcast',
            type: 'podcast',
            quotaUnits: 7,
        }))
    })

    it('estimateCost 走 speech 默认模式', async () => {
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            estimateTTSCost: vi.fn().mockResolvedValue(0.1),
        } as unknown as AIProvider)

        await expect(TTSService.estimateCost('hi', 'alloy')).resolves.toBe(0)
        expect(vi.mocked(estimateAICostBreakdown)).toHaveBeenCalledWith(expect.objectContaining({
            payload: expect.objectContaining({ mode: 'speech' }),
        }))
    })

    it('getAvailableProviders 读取环境变量中的 SiliconFlow 与 Volcengine', async () => {
        vi.mocked(getSettings).mockResolvedValue({} as never)
        vi.stubEnv('TTS_PROVIDER', 'siliconflow')
        vi.stubEnv('VOLCENGINE_APP_ID', 'app')

        try {
            const providers = await TTSService.getAvailableProviders()
            expect(providers).toContain('siliconflow')
            expect(providers).toContain('volcengine')
            expect(providers).not.toContain('openai')
        } finally {
            vi.unstubAllEnvs()
        }
    })

    it('generateSpeech 使用自定义声音且不写记录', async () => {
        const generateSpeech = vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>())
        vi.mocked(getAIProvider).mockResolvedValue({ name: 'openai', generateSpeech } as unknown as AIProvider)

        await TTSService.generateSpeech('Hi', 'custom-voice', { skipRecording: true }, 'u1')

        expect(generateSpeech).toHaveBeenCalledWith('Hi', 'custom-voice', { skipRecording: true })
    })
})

describe('TTSService processTask - 载荷与读取边界', () => {
    function mockRepos(task: Record<string, unknown>, post: Record<string, unknown> | null = null) {
        const taskRepo = {
            findOneBy: vi.fn().mockResolvedValue(task),
            save: vi.fn((value) => Promise.resolve(value)),
        }
        const postRepo = { findOneBy: vi.fn().mockResolvedValue(post), save: vi.fn() }
        vi.mocked(dataSource.getRepository).mockImplementation((entity) => (
            (entity as { name?: string })?.name === 'Post' ? postRepo as never : taskRepo as never
        ))
        return taskRepo
    }

    it('task 无 model 时按 provider 补全', async () => {
        const taskRepo = mockRepos({
            id: 't1',
            userId: 'u1',
            provider: 'openai',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>({
                start(controller) {
                    controller.enqueue(new Uint8Array([1]))
                    controller.close()
                },
            })),
        } as unknown as AIProvider)
        vi.mocked(buildUploadStoredFilename).mockReturnValue('a.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({ url: '/a.mp3', filename: 'a.mp3' } as never)

        await TTSService.processTask('t1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ model: 'tts-1' }))
    })

    it('payload 无 text 时回退到文章内容并上传到文章前缀', async () => {
        const taskRepo = mockRepos({
            id: 't2',
            userId: 'u1',
            provider: 'openai',
            model: 'tts-1',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ postId: 'p1', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        }, { id: 'p1', content: 'Post content', language: 'en-US', translationId: 'tr-1' })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>({
                start(controller) {
                    controller.enqueue(new Uint8Array([1]))
                    controller.close()
                },
            })),
        } as unknown as AIProvider)
        vi.mocked(buildUploadStoredFilename).mockReturnValue('a.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({ url: '/a.mp3', filename: 'a.mp3' } as never)

        await TTSService.processTask('t2')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'completed' }))
    })

    it('空数据块被跳过并在后续数据完成后收尾', async () => {
        const taskRepo = mockRepos({
            id: 't3',
            userId: 'u1',
            provider: 'openai',
            model: 'tts-1',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>({
                start(controller) {
                    controller.enqueue(new Uint8Array(0))
                    controller.enqueue(new Uint8Array([1, 2]))
                    controller.close()
                },
            })),
        } as unknown as AIProvider)
        vi.mocked(buildUploadStoredFilename).mockReturnValue('a.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({ url: '/a.mp3', filename: 'a.mp3' } as never)

        await TTSService.processTask('t3')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'completed' }))
    })

    it('空错误消息使用未知错误兜底', async () => {
        const taskRepo = mockRepos({
            id: 't4',
            userId: 'u1',
            provider: 'openai',
            model: 'tts-1',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockRejectedValue(new Error('')),
        } as unknown as AIProvider)
        const { sendInAppNotification } = await import('@/server/services/notification')

        await TTSService.processTask('t4')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'failed', error: '' }))
        expect(vi.mocked(sendInAppNotification)).toHaveBeenCalledWith(expect.objectContaining({
            content: expect.stringContaining('未知错误'),
        }))
    })
})

describe('TTSService - 成本与任务补充分支', () => {
    it('estimateCostBreakdown 默认模式且不带显式配额', async () => {
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            estimateTTSCost: vi.fn().mockResolvedValue(0.1),
        } as unknown as AIProvider)

        const result = await TTSService.estimateCostBreakdown('hi')

        expect(result.quotaUnits).toBeGreaterThan(0)
        expect(vi.mocked(estimateAICostBreakdown)).toHaveBeenCalledWith(expect.objectContaining({
            payload: expect.objectContaining({ mode: 'speech' }),
        }))
    })

    it('getAvailableProviders 通过通用 API Key 同时启用 openai 与 siliconflow', async () => {
        vi.mocked(getSettings).mockResolvedValue({ [SettingKey.AI_API_KEY]: 'key' } as never)

        try {
            const providers = await TTSService.getAvailableProviders()
            expect(providers).toEqual(expect.arrayContaining(['openai', 'siliconflow']))
        } finally {
            vi.unstubAllEnvs()
        }
    })

    function mockRepos(task: Record<string, unknown>, post: Record<string, unknown> | null = null) {
        const taskRepo = {
            findOneBy: vi.fn().mockResolvedValue(task),
            save: vi.fn((value) => Promise.resolve(value)),
        }
        const postRepo = { findOneBy: vi.fn().mockResolvedValue(post), save: vi.fn() }
        vi.mocked(dataSource.getRepository).mockImplementation((entity) => (
            (entity as { name?: string })?.name === 'Post' ? postRepo as never : taskRepo as never
        ))
        return taskRepo
    }

    function streamOf(chunks: number[][]) {
        return new ReadableStream<Uint8Array>({
            start(controller) {
                for (const chunk of chunks) {
                    controller.enqueue(new Uint8Array(chunk))
                }
                controller.close()
            },
        })
    }

    it('无 postId 时上传到默认前缀', async () => {
        const taskRepo = mockRepos({
            id: 't5',
            userId: 'u1',
            provider: 'openai',
            model: 'tts-1',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockResolvedValue(streamOf([[1, 2]])),
        } as unknown as AIProvider)
        vi.mocked(buildUploadStoredFilename).mockReturnValue('a.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({ url: '/a.mp3', filename: 'a.mp3' } as never)

        await TTSService.processTask('t5')

        expect(uploadFromBuffer).toHaveBeenCalledWith(expect.anything(), 'audio/tts/', 'a.mp3', 'audio/mpeg', 'u1')
        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'completed' }))
    })

    it('postId 存在但文章缺失时回退到 payload.text', async () => {
        const taskRepo = mockRepos({
            id: 't7',
            userId: 'u1',
            provider: 'openai',
            model: 'tts-1',
            category: 'tts',
            type: 'tts',
            payload: JSON.stringify({ postId: 'p9', text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            model: 'tts-1',
            generateSpeech: vi.fn().mockResolvedValue(streamOf([[1]])),
        } as unknown as AIProvider)
        vi.mocked(buildUploadStoredFilename).mockReturnValue('a.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({ url: '/a.mp3', filename: 'a.mp3' } as never)

        await TTSService.processTask('t7')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'completed' }))
    })
})

function createSpeechStream(chunks: number[]): ReadableStream<Uint8Array> {
    return new ReadableStream<Uint8Array>({
        start(controller) {
            if (chunks.length > 0) {
                controller.enqueue(new Uint8Array(chunks))
            }
            controller.close()
        },
    })
}

describe('TTSService processTask - 回落字段与失败结算', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    function mockRepos(task: Record<string, unknown>, post: Record<string, unknown> | null = null) {
        const taskRepo = {
            findOneBy: vi.fn().mockResolvedValue(task),
            save: vi.fn((value) => Promise.resolve(value)),
        }
        const postRepo = {
            findOneBy: vi.fn().mockResolvedValue(post),
            save: vi.fn(),
        }

        vi.mocked(dataSource.getRepository).mockImplementation((entity) => {
            if ((entity as { name?: string })?.name === 'Post') {
                return postRepo as any
            }

            return taskRepo as any
        })

        return { taskRepo, postRepo }
    }

    it('对象载荷、无文章与缺省分类时按回落字段完成上传', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            type: 'tts',
            payload: { text: 'Hello', voice: 'alloy', options: { outputFormat: 'wav' } },
            status: 'pending',
            estimatedQuotaUnits: 2,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(createSpeechStream([1, 2, 3])),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('generated.wav')
        vi.mocked(uploadFromBuffer).mockResolvedValue({
            url: '/uploads/audio/generated.wav',
            filename: 'generated.wav',
        } as any)

        await TTSService.processTask('task-1')

        expect(uploadFromBuffer).toHaveBeenCalledWith(
            expect.any(Buffer),
            'audio/tts/',
            'generated.wav',
            'audio/wav',
            'user-1',
        )
        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'completed',
            model: 'unknown',
            progress: 100,
            textLength: 5,
            audioSize: 3,
        }))
    })

    it('载荷为空对象时按无内容失败结算', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            type: 'tts',
            payload: null,
            status: 'processing',
            progress: 10,
        })

        await TTSService.processTask('task-1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'failed',
            error: 'No content to generate speech from',
            failureStage: 'provider_processing',
        }))
    })

    it('服务商拒绝时按 waived 结算且不扣配额与成本', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            provider: 'openai',
            model: 'tts-model',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 20,
            estimatedQuotaUnits: 4,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockRejectedValue(Object.assign(new Error('invalid voice'), { statusCode: 400 })),
        })

        await TTSService.processTask('task-1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'failed',
            failureStage: 'provider_rejected',
            chargeStatus: 'waived',
            quotaUnits: 0,
            actualCost: 0,
        }))
    })

    it('音频流以非 Error 值中断时按字符串记录失败', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            provider: 'openai',
            model: 'tts-model',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 10,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>({
                start(controller) {
                    controller.error('stream exploded')
                },
            })),
        })

        await TTSService.processTask('task-1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'failed',
            error: 'stream exploded',
        }))
    })

    it('完成通知发送失败不影响任务完成状态', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            provider: 'openai',
            model: 'tts-model',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 10,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(createSpeechStream([1])),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('notify.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({
            url: '/uploads/audio/notify.mp3',
            filename: 'notify.mp3',
        } as any)
        vi.mocked(notifyInApp).mockRejectedValueOnce(new Error('notification down'))

        await TTSService.processTask('task-1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'completed',
        }))
    })

    it('绑定文章且任务缺少服务商时元数据回落为空', async () => {
        const { taskRepo, postRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            type: 'tts',
            payload: JSON.stringify({ postId: 'post-1', text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 10,
        }, {
            id: 'post-1',
            language: 'en-US',
            translationId: null,
            content: 'Hello',
            metadata: null,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(createSpeechStream([1])),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('post.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({
            url: '/uploads/audio/post.mp3',
            filename: 'post.mp3',
        } as any)

        await TTSService.processTask('task-1')
        expect(applyPostMetadataPatch).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
            metadata: expect.objectContaining({
                tts: expect.objectContaining({
                    provider: null,
                }),
            }),
        }))
        expect(postRepo.save).toHaveBeenCalled()
        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({ status: 'completed' }))
    })

    it('空音频分片被跳过且上传失败按任务配额回退结算', async () => {
        const { taskRepo } = mockRepos({
            id: 'task-1',
            userId: 'user-1',
            provider: 'openai',
            model: 'tts-model',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            status: 'processing',
            progress: 0,
            quotaUnits: 3,
            estimatedQuotaUnits: 0,
        })
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(new ReadableStream<Uint8Array>({
                start(controller) {
                    controller.enqueue(new Uint8Array(0))
                    controller.enqueue(new Uint8Array([1, 2]))
                    controller.close()
                },
            })),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('partial.mp3')
        vi.mocked(uploadFromBuffer).mockRejectedValue(new Error('upload exploded'))

        await TTSService.processTask('task-1')

        expect(taskRepo.save).toHaveBeenCalledWith(expect.objectContaining({
            status: 'failed',
            failureStage: 'post_process',
            chargeStatus: 'estimated',
            quotaUnits: 3,
        }))
    })

    it('复算最新任务缺失时回退到已处理任务判定完成', async () => {
        const task = {
            id: 'task-1',
            userId: 'user-1',
            provider: 'openai',
            model: 'tts-model',
            type: 'tts',
            payload: JSON.stringify({ text: 'Hello', voice: 'alloy', mode: 'speech', options: {} }),
            result: JSON.stringify({ resumeAttempts: 0 }),
            status: 'processing',
            progress: 10,
            startedAt: new Date('2026-03-16T00:00:00.000Z'),
        }
        const { taskRepo } = mockRepos(task)
        taskRepo.findOneBy
            .mockResolvedValueOnce(task)
            .mockResolvedValueOnce(null)
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(createSpeechStream([4, 5])),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('resumed.mp3')
        vi.mocked(uploadFromBuffer).mockResolvedValue({
            url: '/uploads/audio/resumed.mp3',
            filename: 'resumed.mp3',
        } as any)

        const outcome = await TTSService.compensateStaleTask('task-1')

        expect(outcome).toBe('completed')
        expect(taskRepo.findOneBy).toHaveBeenCalledTimes(2)
    })
})

describe('TTSService generateAndUploadSpeech - 输出格式', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('后台上传按指定输出格式推导 mime 类型', async () => {
        vi.mocked(getAIProvider).mockResolvedValue({
            name: 'openai',
            generateSpeech: vi.fn().mockResolvedValue(createSpeechStream([7, 7])),
        })
        vi.mocked(buildUploadStoredFilename).mockReturnValue('bg.wav')
        vi.mocked(uploadFromBuffer).mockResolvedValue({
            url: '/uploads/audio/bg.wav',
            filename: 'bg.wav',
        } as any)

        const stream = await TTSService.generateAndUploadSpeech('Hello', 'alloy', { outputFormat: 'wav' }, 'user-1', 'tts/')

        expect(stream).toBeInstanceOf(ReadableStream)
        await vi.waitFor(() => {
            expect(uploadFromBuffer).toHaveBeenCalledWith(
                expect.any(Buffer),
                'tts/',
                'bg.wav',
                'audio/wav',
                'user-1',
            )
        })
    })
})
