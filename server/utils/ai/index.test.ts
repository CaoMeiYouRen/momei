import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SettingKey } from '@/types/setting'

const { getSettingsMock, useRuntimeConfigMock } = vi.hoisted(() => ({
    getSettingsMock: vi.fn(),
    useRuntimeConfigMock: vi.fn(),
}))

vi.mock('./openai-provider', () => ({
    OpenAIProvider: class {
        name = 'openai'
        kind = 'openai'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./anthropic-provider', () => ({
    AnthropicProvider: class {
        name = 'anthropic'
        kind = 'anthropic'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./gemini-provider', () => ({
    GeminiProvider: class {
        name = 'gemini'
        kind = 'gemini'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./stable-diffusion-provider', () => ({
    StableDiffusionProvider: class {
        name = 'stable-diffusion'
        kind = 'stable-diffusion'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./mock-provider', () => ({
    MockAIProvider: class {
        kind = 'mock'
    },
}))

vi.mock('./asr-siliconflow', () => ({
    SiliconFlowASRProvider: class {
        kind = 'asr-siliconflow'
        constructor(public apiKey: string, public endpoint: string, public model: string) {}
    },
}))

vi.mock('./asr-volcengine', () => ({
    VolcengineASRProvider: class {
        kind = 'asr-volcengine'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./tts-openai', () => ({
    OpenAITTSProvider: class {
        kind = 'tts-openai'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./tts-siliconflow', () => ({
    SiliconFlowTTSProvider: class {
        kind = 'tts-siliconflow'
        constructor(public config: unknown) {}
    },
}))

vi.mock('./tts-volcengine', () => ({
    VolcengineTTSProvider: class {
        kind = 'tts-volcengine'
        constructor(public config: unknown) {}
    },
}))

vi.mock('~/server/services/setting', () => ({
    getSettings: getSettingsMock,
}))

vi.stubGlobal('useRuntimeConfig', useRuntimeConfigMock)

// eslint-disable-next-line import-x/order
import { getAIProvider, getAIProviderWithFallback } from './index'

function createSettings(overrides: Record<string, string> = {}) {
    return {
        [SettingKey.AI_ENABLED]: 'true',
        [SettingKey.AI_PROVIDER]: 'openai',
        [SettingKey.AI_API_KEY]: 'root-key',
        [SettingKey.AI_MODEL]: 'gpt-test',
        [SettingKey.AI_ENDPOINT]: 'https://api.example.com',
        ...overrides,
    }
}

describe('getAIProvider', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useRuntimeConfigMock.mockReturnValue({
            public: {
                demoMode: false,
            },
        })
        getSettingsMock.mockResolvedValue(createSettings())
    })

    it('throws when category is disabled', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_ENABLED]: 'false',
        }))

        await expect(getAIProvider('text')).rejects.toMatchObject({
            statusCode: 503,
            message: 'AI service (text) is disabled',
        })
    })

    it('throws when API key is required but missing', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_API_KEY]: '',
        }))

        await expect(getAIProvider('text')).rejects.toMatchObject({
            statusCode: 500,
            message: 'AI API key for text is not configured',
        })
    })

    it('returns anthropic provider for text category', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'anthropic',
        }))

        const provider = await getAIProvider('text')

        expect(provider).toMatchObject({
            kind: 'anthropic',
            config: { provider: 'anthropic' },
        })
    })

    it('falls back to openai when stored provider is unsupported', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'legacy-provider',
        }))

        const provider = await getAIProvider('text')

        expect(provider).toMatchObject({
            kind: 'openai',
            config: { provider: 'openai' },
        })
    })

    it('returns gemini provider for image category with api token', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'gemini',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
            [SettingKey.AI_IMAGE_MODEL]: 'gemini-image',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
        }))

        const provider = await getAIProvider('image')

        expect(provider).toMatchObject({
            kind: 'gemini',
            config: {
                provider: 'gemini',
                apiToken: 'gemini-token',
            },
        })
    })

    it('returns stable diffusion provider for image category', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'stable-diffusion',
            [SettingKey.AI_IMAGE_API_KEY]: 'sd-key',
        }))

        const provider = await getAIProvider('image')

        expect(provider).toMatchObject({ kind: 'stable-diffusion' })
    })

    it('returns siliconflow asr provider', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.ASR_ENABLED]: 'true',
            [SettingKey.ASR_PROVIDER]: 'siliconflow',
            [SettingKey.ASR_API_KEY]: 'asr-key',
            [SettingKey.ASR_MODEL]: 'asr-model',
            [SettingKey.ASR_ENDPOINT]: 'https://asr.example.com',
        }))

        const provider = await getAIProvider('asr')

        expect(provider).toMatchObject({
            kind: 'asr-siliconflow',
            apiKey: 'asr-key',
            endpoint: 'https://asr.example.com',
            model: 'asr-model',
        })
    })

    it('returns volcengine asr provider with resolved resource id', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.ASR_ENABLED]: 'true',
            [SettingKey.ASR_PROVIDER]: 'volcengine',
            [SettingKey.ASR_MODEL]: 'volc.bigasr.sauc.duration',
            [SettingKey.ASR_VOLCENGINE_CLUSTER_ID]: 'cluster-a',
            [SettingKey.VOLCENGINE_APP_ID]: 'app-id',
            [SettingKey.VOLCENGINE_ACCESS_KEY]: 'access-key',
            [SettingKey.ASR_ENDPOINT]: 'wss://asr.example.com',
        }))

        const provider = await getAIProvider('asr')

        expect(provider).toMatchObject({
            kind: 'asr-volcengine',
            config: {
                appId: 'app-id',
                token: 'access-key',
                resourceId: 'volc.bigasr.sauc.duration',
            },
        })
    })

    it('maps doubao and deepseek text providers onto the OpenAI-compatible provider', async () => {
        for (const provider of ['doubao', 'deepseek'] as const) {
            getSettingsMock.mockResolvedValue(createSettings({
                [SettingKey.AI_PROVIDER]: provider,
                [SettingKey.AI_API_KEY]: 'key',
            }))

            const resolved = await getAIProvider('text')

            expect(resolved.name).toBe('openai')
        }
    })

    it('falls back to the OpenAI-compatible text provider for unmatched asr and tts providers', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.ASR_ENABLED]: 'true',
            [SettingKey.ASR_PROVIDER]: 'openai',
            [SettingKey.ASR_API_KEY]: 'asr-key',
        }))
        const asrProvider = await getAIProvider('asr')
        expect(asrProvider.name).toBe('openai')

        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.TTS_ENABLED]: 'true',
            [SettingKey.TTS_PROVIDER]: 'gemini',
            [SettingKey.TTS_API_KEY]: 'tts-key',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
        }))
        const ttsProvider = await getAIProvider('tts')
        expect(ttsProvider.name).toBe('gemini')
    })

    it('falls back to the OpenAI-compatible provider for unknown image and text providers', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'anthropic',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
        }))
        const imageProvider = await getAIProvider('image')
        expect(imageProvider.name).toBe('openai')

        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'stable-diffusion',
            [SettingKey.AI_API_KEY]: 'text-key',
        }))
        const textProvider = await getAIProvider('text')
        expect(textProvider.name).toBe('openai')
    })

    it('inherits main AI settings when a category has no own configuration', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'anthropic',
            [SettingKey.ASR_ENABLED]: '',
            [SettingKey.ASR_PROVIDER]: '',
            [SettingKey.ASR_API_KEY]: '',
            [SettingKey.ASR_MODEL]: '',
            [SettingKey.ASR_ENDPOINT]: '',
        }))

        const provider = await getAIProvider('asr')

        expect(provider.name).toBe('anthropic')
    })

    it('accepts a manual config object and still resolves the text category', async () => {
        const provider = await getAIProvider({ enabled: true, provider: 'anthropic', apiKey: 'manual-key' })

        expect(provider.name).toBe('anthropic')
    })

    it('resolves the volcengine resource id from the cluster setting when the model is not a resource id', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.ASR_ENABLED]: 'true',
            [SettingKey.ASR_PROVIDER]: 'volcengine',
            [SettingKey.ASR_MODEL]: 'whisper-large',
            [SettingKey.ASR_VOLCENGINE_CLUSTER_ID]: 'volc.bigasr.sauc.duration',
        }))

        const provider = await getAIProvider('asr')

        expect(provider).toMatchObject({
            kind: 'asr-volcengine',
            config: { resourceId: 'volc.bigasr.sauc.duration' },
        })
    })

    it('falls back to environment variables for volcengine credentials', async () => {
        const originalAppId = process.env.VOLCENGINE_APP_ID
        const originalAccessKey = process.env.VOLCENGINE_ACCESS_KEY
        process.env.VOLCENGINE_APP_ID = 'env-app-id'
        process.env.VOLCENGINE_ACCESS_KEY = 'env-access-key'

        try {
            getSettingsMock.mockResolvedValue(createSettings({
                [SettingKey.ASR_ENABLED]: 'true',
                [SettingKey.ASR_PROVIDER]: 'volcengine',
                [SettingKey.VOLCENGINE_APP_ID]: '',
                [SettingKey.VOLCENGINE_ACCESS_KEY]: '',
            }))

            const provider = await getAIProvider('asr')

            expect(provider).toMatchObject({
                kind: 'asr-volcengine',
                config: { appId: 'env-app-id', token: 'env-access-key' },
            })
        } finally {
            if (originalAppId === undefined) {
                delete process.env.VOLCENGINE_APP_ID
            } else {
                process.env.VOLCENGINE_APP_ID = originalAppId
            }
            if (originalAccessKey === undefined) {
                delete process.env.VOLCENGINE_ACCESS_KEY
            } else {
                process.env.VOLCENGINE_ACCESS_KEY = originalAccessKey
            }
        }
    })

    it('returns volcengine tts provider without requiring generic api key', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.TTS_ENABLED]: 'true',
            [SettingKey.TTS_PROVIDER]: 'volcengine',
            [SettingKey.TTS_API_KEY]: '',
            [SettingKey.TTS_MODEL]: 'tts-model',
            [SettingKey.VOLCENGINE_APP_ID]: 'app-id',
            [SettingKey.VOLCENGINE_ACCESS_KEY]: 'access-key',
            [SettingKey.VOLCENGINE_SECRET_KEY]: 'secret-key',
        }))

        const provider = await getAIProvider('tts')

        expect(provider).toMatchObject({
            kind: 'tts-volcengine',
            config: {
                appId: 'app-id',
                accessKey: 'access-key',
                secretKey: 'secret-key',
            },
        })
    })
})

describe('getAIProviderWithFallback', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useRuntimeConfigMock.mockReturnValue({
            public: {
                demoMode: false,
            },
        })
    })

    it('wraps image provider when AI image fallback keys are configured', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'gemini',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
            [SettingKey.AI_IMAGE_FALLBACK_PROVIDER]: 'openai',
            [SettingKey.AI_IMAGE_FALLBACK_API_KEY]: 'image-fallback-key',
            [SettingKey.AI_IMAGE_FALLBACK_MODEL]: 'dall-e-3',
            [SettingKey.AI_IMAGE_FALLBACK_ENDPOINT]: 'https://api.fallback.example.com/image',
        }))

        const provider = await getAIProviderWithFallback('image')

        expect(provider.name).toBe('gemini+fallback:openai')
    })

    it('builds a stable-diffusion fallback provider for the image category', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'gemini',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
            [SettingKey.AI_IMAGE_FALLBACK_PROVIDER]: 'stable-diffusion',
            [SettingKey.AI_IMAGE_FALLBACK_API_KEY]: 'sd-key',
        }))

        const provider = await getAIProviderWithFallback('image')

        expect(provider.name).toBe('gemini+fallback:stable-diffusion')
    })

    it('wraps text provider with independently configured fallback credentials', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'openai',
            [SettingKey.AI_FALLBACK_PROVIDER]: 'anthropic',
            [SettingKey.AI_FALLBACK_API_KEY]: 'fallback-key',
            [SettingKey.AI_FALLBACK_MODEL]: 'claude-test',
            [SettingKey.AI_FALLBACK_ENDPOINT]: 'https://fallback.example.com',
        }))

        const provider = await getAIProviderWithFallback('text')

        expect(provider.name).toBe('openai+fallback:anthropic')
        const fallbackConfig = (provider as unknown as { fallback: { config: Record<string, unknown> } }).fallback.config
        expect(fallbackConfig).toMatchObject({
            apiKey: 'fallback-key',
            model: 'claude-test',
            endpoint: 'https://fallback.example.com',
        })
    })

    it('inherits the main fallback credentials when image fallback keys are empty', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'gemini',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
            [SettingKey.AI_IMAGE_FALLBACK_PROVIDER]: 'openai',
            [SettingKey.AI_IMAGE_FALLBACK_API_KEY]: '',
            [SettingKey.AI_FALLBACK_API_KEY]: 'main-fallback-key',
            [SettingKey.AI_FALLBACK_MODEL]: 'gpt-4o-mini',
        }))

        const provider = await getAIProviderWithFallback('image')

        expect(provider.name).toBe('gemini+fallback:openai')
        const fallbackConfig = (provider as unknown as { fallback: { config: Record<string, unknown> } }).fallback.config
        expect(fallbackConfig).toMatchObject({
            apiKey: 'main-fallback-key',
            model: 'gpt-4o-mini',
        })
    })

    it('keeps the primary provider when fallback resolves to the same provider', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_PROVIDER]: 'openai',
            [SettingKey.AI_FALLBACK_PROVIDER]: 'openai',
        }))

        const provider = await getAIProviderWithFallback('text')

        expect(provider.name).toBe('openai')
    })

    it('keeps primary image provider when AI image fallback provider is not configured', async () => {
        getSettingsMock.mockResolvedValue(createSettings({
            [SettingKey.AI_IMAGE_ENABLED]: 'true',
            [SettingKey.AI_IMAGE_PROVIDER]: 'gemini',
            [SettingKey.AI_IMAGE_API_KEY]: 'image-key',
            [SettingKey.GEMINI_API_TOKEN]: 'gemini-token',
            [SettingKey.AI_IMAGE_FALLBACK_PROVIDER]: '',
            [SettingKey.AI_FALLBACK_PROVIDER]: '',
        }))

        const provider = await getAIProviderWithFallback('image')

        expect(provider.name).toBe('gemini')
    })
})
