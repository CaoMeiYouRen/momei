import { beforeEach, describe, expect, it, vi } from 'vitest'

const { mockFetch, mockToastAdd, mockUploadFile } = vi.hoisted(() => ({
    mockFetch: vi.fn(),
    mockToastAdd: vi.fn(),
    mockUploadFile: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: mockFetch }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: mockFetch }))

class MockWebSocket {
    static OPEN = 1
    static CONNECTING = 0
    static CLOSING = 2
    static CLOSED = 3
    static instances: MockWebSocket[] = []

    url: string
    readyState = 0
    binaryType = 'arraybuffer'
    onopen: ((ev?: unknown) => void) | null = null
    onmessage: ((ev: { data: ArrayBuffer }) => void) | null = null
    onerror: ((ev?: unknown) => void) | null = null
    onclose: ((ev?: unknown) => void) | null = null

    constructor(url: string) {
        this.url = url
        MockWebSocket.instances.push(this)
        setTimeout(() => {
            this.readyState = MockWebSocket.OPEN
            this.onopen?.()
        }, 0)
    }

    send(_data: ArrayBuffer) {
        // 由各用例按需替换
    }

    close() {
        this.readyState = MockWebSocket.CLOSED
    }
}

vi.stubGlobal('WebSocket', MockWebSocket)
vi.stubGlobal('crypto', {
    randomUUID: () => 'uuid-1',
})

vi.mock('vue-i18n', async (importOriginal) => {
    const actual = await importOriginal<typeof import('vue-i18n')>()

    return {
        ...actual,
        useI18n: () => ({
            t: (key: string) => key,
        }),
    }
})

vi.mock('caomei-ui', async (importOriginal) => {
    const actual = await importOriginal<typeof import('caomei-ui')>()

    return {
        ...actual,
        useToast: () => createLegacyToastApi(mockToastAdd),
    }
})

vi.mock('./use-upload', () => ({
    UploadType: {
        AUDIO: 'audio',
    },
    useUpload: () => ({
        uploadFile: mockUploadFile,
    }),
}))

import { useTTSVolcengineDirect } from './use-tts-volcengine-direct'
import { createLegacyToastApi } from '@/tests/helpers/caomei-service-mocks'

/** 构建事件帧（与 composable 的协议解析口径一致）。 */
function buildEventFrame(event: number, payload: Uint8Array, serialization = 0b0010, compression = 0b0000): ArrayBuffer {
    const sessionIdBytes = new TextEncoder().encode('uuid-1')
    const totalSize = 16 + sessionIdBytes.length + payload.length
    const frame = new Uint8Array(totalSize)
    const view = new DataView(frame.buffer)

    view.setUint8(0, 0x11)
    view.setUint8(1, (0b0001 << 4) | 0b0100)
    view.setUint8(2, (serialization << 4) | compression)
    view.setUint8(3, 0)
    view.setInt32(4, event, false)
    view.setUint32(8, sessionIdBytes.length, false)
    frame.set(sessionIdBytes, 12)
    view.setUint32(12 + sessionIdBytes.length, payload.length, false)
    frame.set(payload, 16 + sessionIdBytes.length)

    return frame.buffer
}

function jsonPayload(value: unknown): Uint8Array {
    return new TextEncoder().encode(JSON.stringify(value))
}

interface CustomFrame {
    event: number
    payload?: Uint8Array
    serialization?: number
    compression?: number
}

/**
 * 按给定帧序列回放 speech 通道；`terminal` 为结束时下发的帧（默认 SessionFinished）。
 * 后续 send（如 FinishConnection）只记录不重复回放。
 */
function simulateSpeech(frames: CustomFrame[], terminal: 'session' | 'close' | 'error' = 'session') {
    let emitted = false

    MockWebSocket.prototype.send = function () {
        if (emitted) {
            return
        }
        emitted = true

        setTimeout(() => {
            for (const frame of frames) {
                this.onmessage?.({ data: buildEventFrame(frame.event, frame.payload ?? new Uint8Array(0), frame.serialization ?? 0b0010, frame.compression ?? 0b0000) })
            }

            if (terminal === 'close') {
                this.onclose?.()
                return
            }
            if (terminal === 'error') {
                this.onerror?.()
                return
            }
            this.onmessage?.({ data: buildEventFrame(152, new Uint8Array(0)) })
        }, 0)
    }
}

function simulatePodcast(frames: CustomFrame[]) {
    let emitted = false

    MockWebSocket.prototype.send = function () {
        if (emitted) {
            return
        }
        emitted = true

        setTimeout(() => {
            for (const frame of frames) {
                this.onmessage?.({ data: buildEventFrame(frame.event, frame.payload ?? new Uint8Array(0), frame.serialization ?? 0b0000, frame.compression ?? 0b0000) })
            }
            this.onmessage?.({ data: buildEventFrame(152, new Uint8Array(0)) })
        }, 0)
    }
}

function createCredentialResponse(mode: 'speech' | 'podcast' = 'speech') {
    return {
        data: {
            provider: 'volcengine',
            mode,
            authType: 'query',
            issuedAt: 0,
            expiresInMs: 60000,
            expiresAt: Date.now() + 60000,
            endpoint: 'wss://tts.example.com',
            connectId: 'connect-1',
            appId: 'app-1',
            jwtToken: 'jwt',
            authQuery: { api_access_key: 'Jwt; jwt' },
            resourceId: 'resource-1',
            temporaryUserId: 'temp-user',
        },
    }
}

const baseParams = {
    mode: 'speech' as const,
    text: 'A valid sample text.',
    voice: 'zh_female_shuangkuaisisi_moon_bigtts',
    postId: 'post-1',
}

describe('useTTSVolcengineDirect - 协议与用量分支', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockFetch.mockReset()
        mockUploadFile.mockReset()
        MockWebSocket.instances = []
        MockWebSocket.prototype.send = vi.fn()
    })

    it('reads usage from the tokens field', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 352, payload: new Uint8Array([1, 2]) },
            { event: 154, payload: jsonPayload({ tokens: 5 }), serialization: 0b0001 },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })

        expect(mockFetch).toHaveBeenNthCalledWith(2, '/api/posts/post-1/tts-metadata', expect.objectContaining({
            body: expect.objectContaining({ providerUsage: { totalTokens: 5 } }),
        }))
    })

    it('drops array-shaped and zero-token usage payloads', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 352, payload: new Uint8Array([1, 2]) },
            { event: 154, payload: jsonPayload([1, 2]), serialization: 0b0001 },
            { event: 154, payload: jsonPayload({ tokens: 0 }), serialization: 0b0001 },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })

        expect(mockFetch).toHaveBeenNthCalledWith(2, '/api/posts/post-1/tts-metadata', expect.objectContaining({
            body: expect.objectContaining({ providerUsage: undefined }),
        }))
    })

    it('ignores progress notifications and duplicate handshake frames', async () => {
        simulateSpeech([
            { event: 50 },
            { event: 50 },
            { event: 150 },
            { event: 150 },
            { event: 350 },
            { event: 351 },
            { event: 352, payload: new Uint8Array([1, 2, 3]) },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        const result = await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })

        expect(result.audioUrl).toBe('https://cdn.example.com/a.mp3')
        expect(mockUploadFile.mock.calls[0]?.[0]).toBeInstanceOf(File)
        expect((mockUploadFile.mock.calls[0]?.[0] as File).size).toBe(3)
    })

    it('skips usage decoding when the usage frame is compressed or not an object', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 352, payload: new Uint8Array([1]) },
            { event: 154, payload: new Uint8Array([1, 2]), compression: 0b0001 },
            { event: 154, payload: new TextEncoder().encode('plain-text'), serialization: 0b0010 },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })

        expect(mockFetch).toHaveBeenNthCalledWith(2, '/api/posts/post-1/tts-metadata', expect.objectContaining({
            body: expect.objectContaining({ providerUsage: undefined }),
        }))
    })

    it('uses a plain message field from a non-Error rejection', async () => {
        mockFetch.mockRejectedValueOnce({ message: 'plain failure' })

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' }))
            .rejects.toMatchObject({ message: 'plain failure' })

        expect(mockToastAdd).toHaveBeenCalledWith(expect.objectContaining({ detail: 'plain failure' }))
    })

    it('uses the generic message when the rejection object has no usable message', async () => {
        mockFetch.mockRejectedValueOnce({ message: 42 })

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' }))
            .rejects.toBeDefined()

        expect(mockToastAdd).toHaveBeenCalledWith(expect.objectContaining({ detail: 'common.error' }))
    })
})

describe('useTTSVolcengineDirect - podcast 载荷分支', () => {
    const podcastParams = { ...baseParams, mode: 'podcast' as const }

    beforeEach(() => {
        vi.clearAllMocks()
        mockFetch.mockReset()
        mockUploadFile.mockReset()
        MockWebSocket.instances = []
        MockWebSocket.prototype.send = vi.fn()
    })

    it('continues after a non-error podcast round message', async () => {
        simulatePodcast([
            { event: 361, payload: new Uint8Array([1, 2]) },
            { event: 362, payload: jsonPayload({ is_error: false }), serialization: 0b0001 },
            { event: 154, payload: jsonPayload({ usage: { tokens: 9 } }), serialization: 0b0001 },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse('podcast'))
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/p.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...podcastParams, taskId: 't-2' })

        expect(mockFetch).toHaveBeenNthCalledWith(2, '/api/posts/post-1/tts-metadata', expect.objectContaining({
            body: expect.objectContaining({ providerUsage: { totalTokens: 9 } }),
        }))
    })

    it('falls back to the generic message when a podcast round error has no string message', async () => {
        simulatePodcast([
            { event: 362, payload: jsonPayload({ is_error: true, error_msg: 42 }), serialization: 0b0001 },
        ])

        mockFetch.mockResolvedValueOnce(createCredentialResponse('podcast'))

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...podcastParams, taskId: 't-2' }))
            .rejects.toThrow('Volcengine Podcast round error')
    })
})

describe('useTTSVolcengineDirect - 关闭竞态与不可解析帧', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockFetch.mockReset()
        mockUploadFile.mockReset()
        MockWebSocket.instances = []
        MockWebSocket.prototype.send = vi.fn()
    })

    it('ignores frames that arrive after the socket settled and cannot be parsed', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 352, payload: new Uint8Array([1, 2]) },
        ], 'close')

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValue({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })

        const socket = MockWebSocket.instances[0]!
        // 关闭后迟到的消息 / 错误不再影响已 settle 的 Promise
        expect(() => socket.onmessage?.({ data: new Uint8Array(12).buffer })).not.toThrow()
        expect(() => socket.onerror?.()).not.toThrow()
    })

    it('ignores unparsable frames before the session finishes', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 999, payload: new Uint8Array([1]), serialization: 0b0000 },
            { event: 352, payload: new Uint8Array([1, 2]) },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse())
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/a.mp3')

        const result = await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' })
        expect(result.audioUrl).toBe('https://cdn.example.com/a.mp3')
    })

    it('rejects when an empty compressed payload leaves no audio', async () => {
        simulateSpeech([
            { event: 150 },
            { event: 352, payload: new Uint8Array(0), compression: 0b0001 },
        ])

        mockFetch.mockResolvedValueOnce(createCredentialResponse())

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' }))
            .rejects.toThrow('No audio data received from Volcengine TTS API')
    })

    it('uses the generic toast when a primitive rejection is thrown', async () => {
        mockFetch.mockRejectedValueOnce('primitive failure')

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...baseParams, taskId: 't-1' }))
            .rejects.toBe('primitive failure')

        expect(mockToastAdd).toHaveBeenCalledWith(expect.objectContaining({ detail: 'common.error' }))
    })

    it('rejects podcast without audio when only a compressed empty frame arrives', async () => {
        simulatePodcast([
            { event: 361, payload: new Uint8Array(0), compression: 0b0001 },
        ])

        mockFetch.mockResolvedValueOnce(createCredentialResponse('podcast'))

        await expect(useTTSVolcengineDirect().generateAndUpload({ ...baseParams, mode: 'podcast', taskId: 't-2' }))
            .rejects.toThrow('No audio data received from Volcengine TTS API')
    })

    it('ignores podcast usage payloads that are not objects', async () => {
        simulatePodcast([
            { event: 361, payload: new Uint8Array([1, 2]) },
            { event: 154, payload: new TextEncoder().encode('not-json'), serialization: 0b0010 },
        ])

        mockFetch
            .mockResolvedValueOnce(createCredentialResponse('podcast'))
            .mockResolvedValueOnce({ success: true })
        mockUploadFile.mockResolvedValueOnce('https://cdn.example.com/p.mp3')

        await useTTSVolcengineDirect().generateAndUpload({ ...baseParams, mode: 'podcast', taskId: 't-2' })

        expect(mockFetch).toHaveBeenNthCalledWith(2, '/api/posts/post-1/tts-metadata', expect.objectContaining({
            body: expect.objectContaining({ providerUsage: undefined }),
        }))
    })
})
