import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { fetchMock } = vi.hoisted(() => ({
    fetchMock: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: fetchMock }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: fetchMock }))
vi.mock('vue', async () => {
    const actual = await vi.importActual<typeof import('vue')>('vue')

    return {
        ...actual,
        onUnmounted: vi.fn(),
    }
})

import {
    extractVolcengineTranscript,
    hasDefiniteUtterance,
    parseVolcengineServerPacket,
    toError,
    useASRDirect,
} from './use-asr-direct'
import type { ASRCredentials } from '@/types/asr'

class MockWebSocket {
    static readonly CONNECTING = 0
    static readonly OPEN = 1
    static readonly CLOSING = 2
    static readonly CLOSED = 3
    static instances: MockWebSocket[] = []

    readonly url: string
    binaryType = 'blob'
    readyState = MockWebSocket.CONNECTING
    sent: unknown[] = []
    onopen: (() => void) | null = null
    onmessage: ((event: { data: Blob | ArrayBuffer | string }) => void) | null = null
    onerror: (() => void) | null = null
    onclose: (() => void) | null = null

    constructor(url: string) {
        this.url = url
        MockWebSocket.instances.push(this)
    }

    send(payload: unknown) {
        this.sent.push(payload)
    }

    open() {
        this.readyState = MockWebSocket.OPEN
        this.onopen?.()
    }

    close() {
        if (this.readyState === MockWebSocket.CLOSED) {
            return
        }
        this.readyState = MockWebSocket.CLOSED
        this.onclose?.()
    }

    emitClose() {
        this.close()
    }
}

function createStreamCredentials(connectId: string, patch: Partial<ASRCredentials> = {}): ASRCredentials {
    const now = Date.now()

    return {
        provider: 'volcengine',
        mode: 'stream',
        authType: 'query',
        issuedAt: now,
        expiresInMs: 600_000,
        expiresAt: now + 600_000,
        endpoint: 'wss://example.com/asr',
        connectId,
        appId: 'app-id',
        jwtToken: 'jwt-token',
        authQuery: {
            api_resource_id: 'cluster',
            api_app_key: 'app-id',
            api_access_key: 'Jwt; jwt-token',
        },
        resourceId: 'cluster',
        temporaryUserId: `user-${connectId}`,
        ...patch,
    }
}

function createBatchCredentials(connectId: string, apiKey: string): ASRCredentials {
    const now = Date.now()

    return {
        provider: 'siliconflow',
        mode: 'batch',
        authType: 'bearer',
        issuedAt: now,
        expiresInMs: 600_000,
        expiresAt: now + 600_000,
        endpoint: 'https://api.siliconflow.example/v1',
        connectId,
        apiKey,
        model: 'FunAudioLLM/SenseVoiceSmall',
    }
}

async function flushPromises() {
    await Promise.resolve()
    await Promise.resolve()
    await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('useASRDirect - 连接守卫与凭据回退', () => {
    beforeEach(() => {
        MockWebSocket.instances = []
        fetchMock.mockReset()
        vi.stubGlobal('WebSocket', MockWebSocket)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        vi.restoreAllMocks()
    })

    it('connect 在已连接时直接返回', async () => {
        fetchMock.mockResolvedValue({ code: 200, data: createStreamCredentials('once') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const first = asr.connect()
        await flushPromises()
        MockWebSocket.instances[0]!.open()
        await first

        await asr.connect()

        expect(MockWebSocket.instances).toHaveLength(1)
        expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it('batch 模式连接不建立 WebSocket', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createBatchCredentials('batch', 'key') })

        const asr = useASRDirect({ provider: 'siliconflow', mode: 'batch' })
        await asr.connect()

        expect(MockWebSocket.instances).toHaveLength(0)
        expect(asr.isConnected.value).toBe(true)
    })

    it('batch 模式 stop 与 sendAudio 不触碰 WebSocket', () => {
        const asr = useASRDirect({ provider: 'siliconflow', mode: 'batch' })

        expect(() => asr.stop()).not.toThrow()
        expect(() => asr.sendAudio(new Float32Array([0.1]))).not.toThrow()
        expect(MockWebSocket.instances).toHaveLength(0)
    })

    it('socket 尚未 open 时 stop 会立即 reject 悬挂的 connect 且不重连', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('connecting') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()

        const socket = MockWebSocket.instances[0]!
        asr.stop()

        await expect(connectPromise).rejects.toThrow('WebSocket connection cancelled')
        expect(socket.readyState).toBe(MockWebSocket.CLOSED)
        expect(asr.isConnected.value).toBe(false)
        expect(asr.isConnecting.value).toBe(false)

        // 迟到事件已被取消：不再取新凭据、不再建立第二个 socket
        socket.onopen?.()
        socket.onclose?.()
        await flushPromises()
        expect(fetchMock).toHaveBeenCalledTimes(1)
        expect(MockWebSocket.instances).toHaveLength(1)
        expect(asr.error.value).toBe('WebSocket connection cancelled')
    })

    it('socket 在初始化前关闭时 connect 拒绝', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('early-close') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()

        MockWebSocket.instances[0]!.emitClose()

        await expect(connectPromise).rejects.toThrow('WebSocket closed before initialization')
        expect(asr.error.value).toBeTruthy()
    })

    it('旧 socket 迟到的 open 事件不会复活连接', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('first') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()
        const firstSocket = MockWebSocket.instances[0]!
        firstSocket.open()
        await connectPromise

        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('second') })
        firstSocket.emitClose()
        await flushPromises()

        const secondSocket = MockWebSocket.instances[1]!
        secondSocket.open()
        await flushPromises()

        // 旧 socket 的 onopen 应在 ws !== socket 时关闭自身
        firstSocket.readyState = MockWebSocket.CONNECTING
        firstSocket.onopen?.()

        expect(firstSocket.readyState).toBe(MockWebSocket.CLOSED)
        expect(MockWebSocket.instances).toHaveLength(2)
    })

    it('手动断开后 socket 关闭不会触发重连', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('manual') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()
        const socket = MockWebSocket.instances[0]!
        socket.open()
        await connectPromise

        asr.disconnect()
        socket.emitClose()
        await flushPromises()

        expect(MockWebSocket.instances).toHaveLength(1)
        expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    it('凭据临近过期且刷新失败时回退到缓存凭据重连', async () => {
        fetchMock.mockResolvedValueOnce({
            code: 200,
            data: { ...createStreamCredentials('cached'), expiresInMs: 45_000, expiresAt: Date.now() + 45_000 },
        })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()
        const firstSocket = MockWebSocket.instances[0]!
        firstSocket.open()
        await connectPromise

        fetchMock.mockRejectedValueOnce(new Error('refresh failed'))
        firstSocket.emitClose()
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledTimes(2)
        expect(MockWebSocket.instances).toHaveLength(2)
        expect(MockWebSocket.instances[1]!.url).toBe(MockWebSocket.instances[0]!.url)
    })
})

describe('useASRDirect - 载荷与解压边界', () => {
    it('parseVolcengineServerPacket 在缺少 DecompressionStream 时抛错', async () => {
        const payload = new Uint8Array([1, 2, 3])
        const header = new Uint8Array([0x11, (0b1001 << 4) | 0b0010, (0b0001 << 4) | 0b0001, 0])
        const size = new Uint8Array(8)
        new DataView(size.buffer).setUint32(0, 0, false)
        new DataView(size.buffer).setUint32(4, payload.length, false)

        const frame = new Uint8Array([...header, ...size, ...payload])
        const original = Object.getOwnPropertyDescriptor(globalThis, 'DecompressionStream')
        Object.defineProperty(globalThis, 'DecompressionStream', { value: undefined, configurable: true })

        try {
            await expect(parseVolcengineServerPacket(frame.buffer)).rejects.toThrow('gzip_response_not_supported')
        } finally {
            if (original) {
                Object.defineProperty(globalThis, 'DecompressionStream', original)
            } else {
                delete (globalThis as { DecompressionStream?: unknown }).DecompressionStream
            }
        }
    })

    it('extractVolcengineTranscript 回退到 payload.text', () => {
        expect(extractVolcengineTranscript({ text: 'fallback text' })).toBe('fallback text')
        expect(extractVolcengineTranscript({ text: 42 })).toBe('')
        expect(extractVolcengineTranscript({ result: [{ text: 'a' }, { noop: true }] })).toBe('a')
    })

    it('hasDefiniteUtterance 对空 utterances 与非对象返回 false', () => {
        expect(hasDefiniteUtterance({ result: { utterances: [] } })).toBe(false)
        expect(hasDefiniteUtterance({ result: { utterances: [{ definite: false }] } })).toBe(false)
        expect(hasDefiniteUtterance({ result: 'text' })).toBe(false)
        expect(hasDefiniteUtterance(null)).toBe(false)
    })

    it('toError 对非 Error 与字符串分别归一', () => {
        expect(toError(42).message).toBe('unknown_error')
        expect(toError('boom').message).toBe('boom')
        expect(toError(new Error('keep')).message).toBe('keep')
    })
})

describe('useASRDirect - 重连并发与发送失败', () => {
    beforeEach(() => {
        MockWebSocket.instances = []
        fetchMock.mockReset()
        vi.stubGlobal('WebSocket', MockWebSocket)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        vi.restoreAllMocks()
    })

    async function connectStream(connectId = 'base', patch: Partial<ASRCredentials> = {}) {
        fetchMock.mockResolvedValueOnce({ code: 200, data: { ...createStreamCredentials(connectId), ...patch } })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()
        const socket = MockWebSocket.instances[0]!
        socket.open()
        await connectPromise
        return { asr, socket }
    }

    it('过期凭据在重连时重新获取', async () => {
        const { socket } = await connectStream('expired', { expiresInMs: 1_000, expiresAt: Date.now() + 1_000 })

        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('fresh') })
        socket.emitClose()
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledTimes(2)
        expect(MockWebSocket.instances).toHaveLength(2)
    })

    it('并发重连复用同一个进行中的 Promise', async () => {
        const { asr, socket } = await connectStream('concurrent')

        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('second') })
        socket.emitClose()
        // 在重连进行中再次触发
        asr.sendAudio(new Float32Array([0.1]))
        asr.sendAudio(new Float32Array([0.2]))
        await flushPromises()

        // 凭据仍有效时复用缓存，不发第二次请求；并发触发复用同一个重连 Promise
        expect(fetchMock).toHaveBeenCalledTimes(1)
        expect(MockWebSocket.instances).toHaveLength(2)
    })

    it('重连期间凭据刷新失败时不再建连', async () => {
        const { socket } = await connectStream('failing', { expiresInMs: 1_000, expiresAt: Date.now() + 1_000 })

        fetchMock.mockRejectedValueOnce(new Error('refresh exploded'))
        socket.emitClose()
        await flushPromises()

        expect(fetchMock).toHaveBeenCalledTimes(2)
        expect(MockWebSocket.instances).toHaveLength(1)
    })

    it('首次连接失败时记录错误并抛出', async () => {
        fetchMock.mockRejectedValueOnce(new Error('credential fetch failed'))

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })

        await expect(asr.connect()).rejects.toThrow('credential fetch failed')
        expect(asr.error.value).toBe('credential fetch failed')
        expect(asr.isConnecting.value).toBe(false)
    })

    it('重复的 open / error 事件不会二次 settle', async () => {
        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('double') })

        const asr = useASRDirect({ provider: 'volcengine', mode: 'stream' })
        const connectPromise = asr.connect()
        await flushPromises()
        const socket = MockWebSocket.instances[0]!

        socket.open()
        socket.open()
        await connectPromise

        // resolveOnce 已 settle，重复事件不会再抛错
        expect(socket.sent.length).toBeGreaterThan(0)
        expect(() => socket.onerror?.()).not.toThrow()
        expect(asr.isConnected.value).toBe(true)
    })

    it('旧 socket 迟到的消息与错误被忽略', async () => {
        const { socket } = await connectStream('old')

        fetchMock.mockResolvedValueOnce({ code: 200, data: createStreamCredentials('new') })
        socket.emitClose()
        await flushPromises()
        const second = MockWebSocket.instances[1]!
        second.open()
        await flushPromises()

        expect(() => socket.onmessage?.({ data: new ArrayBuffer(0) })).not.toThrow()
        expect(() => socket.onerror?.()).not.toThrow()
    })

    it('sendAudio 抛出时记录底层错误消息', async () => {
        const { asr, socket } = await connectStream('send-throw')

        socket.send = () => {
            throw new Error('send failed')
        }

        asr.sendAudio(new Float32Array([0.1]))
        expect(asr.error.value).toBe('send failed')
    })

    it('stop 发送结束帧失败时记录底层错误消息', async () => {
        const { asr, socket } = await connectStream('stop-throw')

        socket.send = () => {
            throw new Error('stop send failed')
        }

        asr.stop()
        expect(asr.error.value).toBe('stop send failed')
    })

    it('batch 转录在语言标签为空时回退到 zh', async () => {
        fetchMock
            .mockResolvedValueOnce({ code: 200, data: createBatchCredentials('batch', 'key') })
            .mockResolvedValueOnce({ text: 'ok' })

        const asr = useASRDirect({ provider: 'siliconflow', mode: 'batch', language: '-' })

        await expect(asr.transcribeBatch(new Blob(['x']))).resolves.toBe('ok')
        const call = fetchMock.mock.calls[1]![1] as { body: FormData }
        expect(call.body.get('language')).toBe('zh')
    })
})
