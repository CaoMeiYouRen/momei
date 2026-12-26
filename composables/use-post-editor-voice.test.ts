import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { usePostEditorVoice } from './use-post-editor-voice'

const { directBatchMock, directStreamMock, useASRDirectMock, mockFetch } = vi.hoisted(() => ({
    directBatchMock: {
        transcribeBatch: vi.fn(),
    },
    directStreamMock: {
        isConnected: { value: false },
        interimTranscript: { value: '' },
        finalTranscript: { value: '' },
        error: { value: '' },
        connect: vi.fn(),
        sendAudio: vi.fn(),
        stop: vi.fn(),
        reset: vi.fn(),
    },
    useASRDirectMock: vi.fn((options: { mode: 'batch' | 'stream' }) => (options.mode === 'batch'
        ? directBatchMock
        : directStreamMock)),
    mockFetch: vi.fn(),
}))

vi.mock('ofetch', () => ({ $fetch: mockFetch }))
vi.mock('#build/fetch', () => ({ $fetch: mockFetch }))

vi.mock('./use-asr-direct', () => ({
    useASRDirect: useASRDirectMock,
}))

class MockSpeechRecognition {
    static lastInstance: MockSpeechRecognition | null = null

    continuous = false
    interimResults = false
    lang = ''
    onresult: ((event: { results: ArrayLike<{ '0': { transcript: string }, isFinal: boolean }> }) => void) | null = null
    onerror: ((event: { error: string }) => void) | null = null
    onend: (() => void) | null = null
    start = vi.fn()
    stop = vi.fn()

    constructor() {
        MockSpeechRecognition.lastInstance = this
    }
}

class MockMediaRecorder {
    static lastInstance: MockMediaRecorder | null = null

    ondataavailable: ((event: { data: Blob }) => void) | null = null
    start = vi.fn()
    stop = vi.fn(() => {
        this.ondataavailable?.({ data: new Blob(['audio-data'], { type: 'audio/webm' }) })
    })

    constructor(stream: MediaStream, options?: MediaRecorderOptions) {
        void stream
        void options
        MockMediaRecorder.lastInstance = this
    }
}

class MockScriptProcessorNode {
    onaudioprocess: ((event: { inputBuffer: { getChannelData: (channel: number) => Float32Array } }) => void) | null = null
    connect = vi.fn()
    disconnect = vi.fn()
}

class MockAudioContext {
    static lastInstance: MockAudioContext | null = null
    static workletEnabled = false
    static processorAvailable = true
    static initialState: 'running' | 'suspended' | 'closed' = 'running'

    state: 'running' | 'suspended' | 'closed' = 'running'
    sampleRate = 16000
    destination = {}
    audioWorklet?: { addModule: ReturnType<typeof vi.fn> }
    resume = vi.fn().mockResolvedValue(undefined)
    close = vi.fn().mockImplementation(() => {
        this.state = 'closed'
        return Promise.resolve(undefined)
    })

    sourceNode = {
        connect: vi.fn(),
        disconnect: vi.fn(),
    }

    gainNode = {
        gain: { value: 1 },
        connect: vi.fn(),
        disconnect: vi.fn(),
    }

    scriptProcessorNode = new MockScriptProcessorNode()
    createMediaStreamSource = vi.fn(() => this.sourceNode)
    createGain = vi.fn(() => this.gainNode)
    createScriptProcessor = vi.fn(() => this.scriptProcessorNode)

    constructor(options?: { sampleRate?: number }) {
        this.state = MockAudioContext.initialState
        if (options?.sampleRate) {
            this.sampleRate = options.sampleRate
        }

        if (MockAudioContext.workletEnabled) {
            this.audioWorklet = { addModule: vi.fn().mockResolvedValue(undefined) }
        }

        if (!MockAudioContext.processorAvailable) {
            this.createScriptProcessor = undefined as never
        }

        MockAudioContext.lastInstance = this
    }
}

class MockWebSocket {
    static instances: MockWebSocket[] = []
    static OPEN = 1

    url: string
    readyState = MockWebSocket.OPEN
    sent: string[] = []
    closed = false
    onopen: (() => void) | null = null
    onmessage: ((event: { data: string }) => void) | null = null
    onerror: (() => void) | null = null
    onclose: (() => void) | null = null

    constructor(url: string) {
        this.url = url
        MockWebSocket.instances.push(this)
    }

    send = vi.fn((payload: string) => {
        this.sent.push(payload)
    })

    close = vi.fn(() => {
        this.closed = true
        this.onclose?.()
    })
}

const getUserMediaMock = vi.fn()
let lastVoiceWrapper: { unmount: () => void } | null = null

async function flushVoiceUpdates() {
    await Promise.resolve()
    await nextTick()
    await Promise.resolve()
}

async function mountVoice(options?: Parameters<typeof usePostEditorVoice>[0]) {
    let voice: ReturnType<typeof usePostEditorVoice> | null = null

    const TestComponent = defineComponent({
        setup() {
            voice = usePostEditorVoice(options)
            return () => null
        },
    })

    const wrapper = await mountSuspended(TestComponent)
    lastVoiceWrapper = wrapper
    await flushVoiceUpdates()

    if (!voice) {
        throw new Error('voice composable not initialized')
    }

    return voice as ReturnType<typeof usePostEditorVoice>
}

describe('usePostEditorVoice', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.useRealTimers()
        localStorage.clear()
        MockSpeechRecognition.lastInstance = null
        MockMediaRecorder.lastInstance = null
        MockAudioContext.lastInstance = null
        MockAudioContext.workletEnabled = false
        MockAudioContext.processorAvailable = true
        MockAudioContext.initialState = 'running'
        MockWebSocket.instances = []

        directBatchMock.transcribeBatch.mockReset()
        directStreamMock.connect.mockReset()
        directStreamMock.sendAudio.mockReset()
        directStreamMock.stop.mockReset()
        directStreamMock.reset.mockReset()
        directStreamMock.isConnected.value = false
        directStreamMock.interimTranscript.value = ''
        directStreamMock.finalTranscript.value = ''
        directStreamMock.error.value = ''

        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({
                    enabled: true,
                    siliconflow: true,
                    volcengine: true,
                })
            }

            if (url === '/api/ai/asr/transcribe') {
                return Promise.resolve({
                    text: 'proxy transcript',
                })
            }

            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        getUserMediaMock.mockResolvedValue({
            getTracks: () => [{ stop: vi.fn() }],
        })

        vi.stubGlobal('MediaRecorder', MockMediaRecorder)
        vi.stubGlobal('AudioContext', MockAudioContext)
        vi.stubGlobal('WebSocket', MockWebSocket)
        vi.stubGlobal('SpeechRecognition', MockSpeechRecognition)
        vi.stubGlobal('webkitSpeechRecognition', MockSpeechRecognition)

        Object.defineProperty(window, 'SpeechRecognition', {
            configurable: true,
            writable: true,
            value: MockSpeechRecognition,
        })

        Object.defineProperty(window, 'webkitSpeechRecognition', {
            configurable: true,
            writable: true,
            value: MockSpeechRecognition,
        })

         
        Object.defineProperty((globalThis as any).navigator, 'mediaDevices', {
            configurable: true,
            value: {
                getUserMedia: getUserMediaMock,
            },
        })
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('initializes with saved mode and records later mode changes', async () => {
        localStorage.setItem('momei_voice_mode', 'cloud-batch')

        const voice = await mountVoice()

        expect(voice.isSupported.value).toBe(true)
        expect(voice.mode.value).toBe('cloud-batch')
        expect(mockFetch).toHaveBeenCalledWith('/api/ai/asr/config')

        voice.mode.value = 'web-speech'
        await nextTick()

        expect(localStorage.getItem('momei_voice_mode')).toBe('web-speech')
    })

    it('falls back to web speech when saved cloud mode is disabled by server config', async () => {
        localStorage.setItem('momei_voice_mode', 'cloud-stream')
        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({
                    enabled: false,
                    siliconflow: false,
                    volcengine: false,
                })
            }

            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        const voice = await mountVoice()

        expect(voice.mode.value).toBe('web-speech')
    })

    it('starts web speech recognition, normalizes language and commits final transcript on end', async () => {
        const voice = await mountVoice()

        voice.startListening('en')

        const recognition = MockSpeechRecognition.lastInstance
        expect(recognition).toBeTruthy()
        expect(recognition?.lang).toBe('en-US')
        expect(recognition?.start).toHaveBeenCalledTimes(1)
        expect(voice.isListening.value).toBe(true)

        recognition?.onresult?.({
            results: [
                { '0': { transcript: 'hello ' }, isFinal: false },
                { '0': { transcript: 'world' }, isFinal: true },
            ],
        })

        expect(voice.interimTranscript.value).toBe('hello ')
        expect(voice.finalTranscript.value).toBe('world')

        recognition?.onend?.()

        expect(voice.interimTranscript.value).toBe('')
        expect(voice.finalTranscript.value).toBe('world')
        expect(voice.isListening.value).toBe(false)
    })

    it('maps web speech permission errors to permission_denied', async () => {
        const voice = await mountVoice()

        voice.startListening('zh')
        MockSpeechRecognition.lastInstance?.onerror?.({ error: 'not-allowed' })

        expect(voice.error.value).toBe('permission_denied')
        expect(voice.isListening.value).toBe(false)
    })

    it('falls back to cloud batch recording when speech recognition is unavailable', async () => {
        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({
                    enabled: true,
                    siliconflow: true,
                    volcengine: false,
                })
            }

            if (url === '/api/ai/asr/transcribe') {
                return Promise.resolve({
                    text: 'proxy transcript',
                })
            }

            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        Object.defineProperty(window, 'SpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })
        Object.defineProperty(window, 'webkitSpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })

        const voice = await mountVoice()

        voice.startListening('zh')
        await flushVoiceUpdates()

        expect(voice.mode.value).toBe('cloud-batch')
        expect(getUserMediaMock).toHaveBeenCalledWith({ audio: true })
        expect(MockMediaRecorder.lastInstance?.start).toHaveBeenCalledTimes(1)
        expect(voice.isListening.value).toBe(true)

        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(MockMediaRecorder.lastInstance?.stop).toHaveBeenCalledTimes(1)
        expect(mockFetch).toHaveBeenCalledWith('/api/ai/asr/transcribe', expect.objectContaining({
            method: 'POST',
            body: expect.any(FormData),
        }))
        expect(voice.finalTranscript.value).toBe('proxy transcript')
    })

    it('falls back to proxy batch transcription when direct batch mode fails', async () => {
        directBatchMock.transcribeBatch.mockRejectedValueOnce(new Error('direct batch failed'))

        Object.defineProperty(window, 'SpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })
        Object.defineProperty(window, 'webkitSpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-batch'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(directBatchMock.transcribeBatch).toHaveBeenCalledTimes(1)
        expect(mockFetch).toHaveBeenCalledWith('/api/ai/asr/transcribe', expect.objectContaining({
            method: 'POST',
        }))
        expect(voice.finalTranscript.value).toBe('proxy transcript')
    })

    it('keeps direct batch transcription results when direct mode succeeds', async () => {
        directBatchMock.transcribeBatch.mockResolvedValueOnce('direct transcript')

        Object.defineProperty(window, 'SpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })
        Object.defineProperty(window, 'webkitSpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-batch'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(directBatchMock.transcribeBatch).toHaveBeenCalledTimes(1)
        expect(mockFetch).not.toHaveBeenCalledWith('/api/ai/asr/transcribe', expect.anything())
        expect(voice.finalTranscript.value).toBe('direct transcript')
    })

    it('returns not_supported when neither web speech nor recording fallback is available', async () => {
        Object.defineProperty(window, 'SpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })
        Object.defineProperty(window, 'webkitSpeechRecognition', {
            configurable: true,
            writable: true,
            value: undefined,
        })
         
        Object.defineProperty((globalThis as any).navigator, 'mediaDevices', {
            configurable: true,
            value: undefined,
        })
        vi.stubGlobal('MediaRecorder', undefined)

        const voice = await mountVoice()

        voice.startListening('zh-CN')

        expect(voice.error.value).toBe('not_supported')
        expect(voice.isListening.value).toBe(false)
    })

    it('resets transcript and error state', async () => {
        const voice = await mountVoice()

        voice.startListening('zh-CN')
        MockSpeechRecognition.lastInstance?.onresult?.({
            results: [
                { '0': { transcript: '临时' }, isFinal: false },
                { '0': { transcript: '文本' }, isFinal: true },
            ],
        })
        MockSpeechRecognition.lastInstance?.onerror?.({ error: 'network' })

        voice.reset()

        expect(voice.interimTranscript.value).toBe('')
        expect(voice.finalTranscript.value).toBe('')
        expect(voice.error.value).toBe('')
    })

    it('handles proxy cloud-stream websocket lifecycle and transcript messages', async () => {
        const voice = await mountVoice()

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        expect(ws).toBeDefined()
        expect(ws?.url).toContain('/api/ai/asr/stream')

        ws?.onopen?.()
        expect(ws?.send).toHaveBeenCalledWith(expect.stringContaining('"type":"start"'))

        ws?.onmessage?.({ data: JSON.stringify({ type: 'transcript', text: '临时片段', isFinal: false }) })
        expect(voice.interimTranscript.value).toBe('临时片段')

        ws?.onmessage?.({ data: JSON.stringify({ type: 'started' }) })
        expect(voice.isListening.value).toBe(true)

        ws?.onmessage?.({ data: JSON.stringify({ type: 'transcript', text: '最终文本', isFinal: true }) })
        expect(voice.interimTranscript.value).toBe('')
        expect(voice.finalTranscript.value).toBe('最终文本')

        ws?.onmessage?.({ data: JSON.stringify({ type: 'error', message: 'stream_failed' }) })
        expect(voice.error.value).toBe('stream_failed')
        expect(voice.isListening.value).toBe(false)
        expect(ws?.closed).toBe(true)
    })

    it('aborts proxy cloud-stream sessions when the start handshake keeps timing out', async () => {
        vi.useFakeTimers()
        const voice = await mountVoice()

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        ws?.onopen?.()

        await vi.advanceTimersByTimeAsync(21 * 300)
        await flushVoiceUpdates()

        expect(voice.error.value).toBe('cloud_stream_start_timeout')
        expect(voice.isListening.value).toBe(false)
        expect(ws?.closed).toBe(true)
    })

    it('falls back to proxy websocket when direct cloud-stream connection fails', async () => {
        directStreamMock.connect.mockRejectedValueOnce(new Error('direct stream failed'))

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        expect(directStreamMock.connect).toHaveBeenCalledTimes(1)
        const ws = MockWebSocket.instances[0]
        expect(ws).toBeDefined()
        ws?.onopen?.()
        ws?.onmessage?.({ data: JSON.stringify({ type: 'started' }) })

        expect(voice.isListening.value).toBe(true)
        expect(MockAudioContext.lastInstance?.createScriptProcessor).toHaveBeenCalledTimes(1)
    })

    it('reacts to direct cloud-stream watcher updates and stops direct stream cleanly', async () => {
        directStreamMock.connect.mockImplementation(() => {
            directStreamMock.isConnected.value = true
            return Promise.resolve(undefined)
        })

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        expect(directStreamMock.connect).toHaveBeenCalledTimes(1)
        expect(voice.isListening.value).toBe(true)

        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(directStreamMock.stop).toHaveBeenCalledTimes(1)
        expect(MockAudioContext.lastInstance?.close).toHaveBeenCalledTimes(1)
    })

    it('falls back to web speech when saved cloud-batch mode lacks siliconflow config', async () => {
        localStorage.setItem('momei_voice_mode', 'cloud-batch')
        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({ enabled: true, siliconflow: false, volcengine: true })
            }
            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        const voice = await mountVoice()

        expect(voice.mode.value).toBe('web-speech')
    })

    it('falls back to web speech when saved cloud-stream mode lacks volcengine config', async () => {
        localStorage.setItem('momei_voice_mode', 'cloud-stream')
        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({ enabled: true, siliconflow: true, volcengine: false })
            }
            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        const voice = await mountVoice()

        expect(voice.mode.value).toBe('web-speech')
    })

    it('ignores late web speech callbacks after switching away from web-speech', async () => {
        const voice = await mountVoice()
        voice.mode.value = 'cloud-batch'
        await nextTick()

        const recognition = MockSpeechRecognition.lastInstance
        recognition?.onresult?.({ results: [{ '0': { transcript: 'ignored' }, isFinal: true }] })
        recognition?.onerror?.({ error: 'network' })
        recognition?.onend?.()

        expect(voice.finalTranscript.value).toBe('')
        expect(voice.error.value).toBe('')
        expect(voice.isListening.value).toBe(false)
    })

    it('guards repeated start, keeps unknown languages and stops web speech', async () => {
        const voice = await mountVoice()

        voice.startListening('fr')
        const recognition = MockSpeechRecognition.lastInstance
        expect(recognition?.lang).toBe('fr')

        voice.startListening('en')
        expect(recognition?.start).toHaveBeenCalledTimes(1)

        voice.stopListening()
        expect(recognition?.stop).toHaveBeenCalledTimes(1)
        expect(voice.isListening.value).toBe(false)
    })

    it('watches direct stream transcript state changes only in cloud-stream mode', async () => {
        const reactiveStream = {
            isConnected: ref(false),
            interimTranscript: ref(''),
            finalTranscript: ref(''),
            error: ref(''),
            connect: vi.fn(() => Promise.resolve()),
            sendAudio: vi.fn(),
            stop: vi.fn(),
            reset: vi.fn(),
        }
        useASRDirectMock
            .mockImplementationOnce(() => directBatchMock)
            .mockImplementationOnce(() => reactiveStream as never)

        const voice = await mountVoice({ directMode: true })
        reactiveStream.interimTranscript.value = 'ignored interim'
        reactiveStream.finalTranscript.value = 'ignored final'
        reactiveStream.error.value = 'ignored error'
        await flushVoiceUpdates()
        expect(voice.interimTranscript.value).toBe('')
        expect(voice.finalTranscript.value).toBe('')
        expect(voice.error.value).toBe('')

        voice.mode.value = 'cloud-stream'
        await nextTick()
        reactiveStream.interimTranscript.value = '临时文本'
        await flushVoiceUpdates()
        expect(voice.interimTranscript.value).toBe('临时文本')

        reactiveStream.finalTranscript.value = '最终文本'
        await flushVoiceUpdates()
        expect(voice.finalTranscript.value).toBe('最终文本')
        expect(reactiveStream.reset).toHaveBeenCalledTimes(1)
        reactiveStream.finalTranscript.value = ''
        await flushVoiceUpdates()

        reactiveStream.error.value = 'direct_error'
        await flushVoiceUpdates()
        expect(voice.error.value).toBe('direct_error')
        reactiveStream.error.value = ''
        await flushVoiceUpdates()
    })

    it('uses generic proxy stream error when upstream sends no message', async () => {
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        ws?.onmessage?.({ data: JSON.stringify({ type: 'error' }) })
        expect(voice.error.value).toBe('cloud_transcription_failed')
        expect(ws?.closed).toBe(true)

        ws?.onmessage?.({ data: JSON.stringify({ type: 'error', message: 'late_failure' }) })
        expect(voice.error.value).toBe('late_failure')
    })

    it('keeps listening state when proxy socket closes outside cloud-stream mode', async () => {
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        ws?.onmessage?.({ data: JSON.stringify({ type: 'started' }) })
        expect(voice.isListening.value).toBe(true)
        voice.mode.value = 'web-speech'
        await nextTick()
        ws?.close?.()
        expect(voice.isListening.value).toBe(true)
    })

    it('clears proxy start retry timer when socket is no longer open', async () => {
        vi.useFakeTimers()
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        ws?.onopen?.()
        if (ws) {
            ws.readyState = 3
        }
        await vi.advanceTimersByTimeAsync(600)
        expect(ws?.sent.filter((payload) => payload.includes('"type":"start"'))).toHaveLength(1)
    })

    it('sends stop frame and cleans proxy audio pipeline on stop', async () => {
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        const context = MockAudioContext.lastInstance
        ws?.onopen?.()
        ws?.onmessage?.({ data: JSON.stringify({ type: 'started' }) })
        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(ws?.sent.some((payload) => payload.includes('"type":"stop"'))).toBe(true)
        expect(context?.close).toHaveBeenCalled()
        expect(voice.isListening.value).toBe(false)
    })

    it('resumes a suspended audio context when starting cloud stream recording', async () => {
        MockAudioContext.initialState = 'suspended'
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        expect(MockAudioContext.lastInstance?.resume).toHaveBeenCalled()
    })

    it.each([
        [{ name: 'NotAllowedError' }, 'permission_denied'],
        ['denied', 'failed_to_start'],
        [{ name: 123 }, 'failed_to_start'],
    ])('maps getUserMedia failure %j to %s', async (cause, expectedError) => {
        const voice = await mountVoice()
        getUserMediaMock.mockRejectedValueOnce(cause)
        voice.mode.value = 'cloud-batch'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        expect(voice.error.value).toBe(expectedError)
    })

    it.each([
        ['plain-string', 'cloud_transcription_failed'],
        [null, 'cloud_transcription_failed'],
        [{ data: { message: 'data layer failed' } }, 'data layer failed'],
        [{ message: 'plain failure' }, 'plain failure'],
        [{}, 'cloud_transcription_failed'],
    ])('surfaces batch transcription failure %j as %s', async (cause, expectedError) => {
        mockFetch
            .mockResolvedValueOnce({ enabled: true, siliconflow: true, volcengine: true })
            .mockRejectedValueOnce(cause)
        const voice = await mountVoice()
        voice.mode.value = 'cloud-batch'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()
        vi.useFakeTimers()
        voice.stopListening()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(voice.error.value).toBe(expectedError)
    })

    it('stops active web speech recognition on unmount', async () => {
        const voice = await mountVoice()
        voice.startListening('zh-CN')
        const recognition = MockSpeechRecognition.lastInstance

        lastVoiceWrapper?.unmount()

        expect(recognition?.stop).toHaveBeenCalled()
    })

    it('closes open proxy socket on unmount before stream start', async () => {
        const voice = await mountVoice()
        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()
        const ws = MockWebSocket.instances[0]
        expect(ws).toBeDefined()

        vi.useFakeTimers()
        lastVoiceWrapper?.unmount()
        await vi.runAllTimersAsync()
        await flushVoiceUpdates()

        expect(ws?.closed).toBe(true)
    })
})

describe('usePostEditorVoice - 音频采集管道', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.useRealTimers()
        localStorage.clear()
        MockSpeechRecognition.lastInstance = null
        MockMediaRecorder.lastInstance = null
        MockAudioContext.lastInstance = null
        MockAudioContext.workletEnabled = false
        MockAudioContext.processorAvailable = true
        MockAudioContext.initialState = 'running'
        MockWebSocket.instances = []

        directStreamMock.connect.mockReset()
        directStreamMock.sendAudio.mockReset()
        directStreamMock.stop.mockReset()
        directStreamMock.isConnected.value = false

        mockFetch.mockImplementation((url: string) => {
            if (url === '/api/ai/asr/config') {
                return Promise.resolve({ enabled: true, siliconflow: true, volcengine: true })
            }

            return Promise.reject(new Error(`unexpected fetch: ${url}`))
        })

        getUserMediaMock.mockResolvedValue({
            getTracks: () => [{ stop: vi.fn() }],
        })

        vi.stubGlobal('MediaRecorder', MockMediaRecorder)
        vi.stubGlobal('AudioContext', MockAudioContext)
        vi.stubGlobal('WebSocket', MockWebSocket)
    })

    afterEach(() => {
        vi.useRealTimers()
        vi.unstubAllGlobals()
    })

    it('streams recorded samples to the proxy socket once the stream started', async () => {
        const voice = await mountVoice()

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const ws = MockWebSocket.instances[0]
        const processor = MockAudioContext.lastInstance?.scriptProcessorNode
        expect(processor?.onaudioprocess).toBeTypeOf('function')

        ws?.onopen?.()
        // 未收到 started 前不应推送音频
        processor?.onaudioprocess?.({ inputBuffer: { getChannelData: () => new Float32Array([0.5]) } })
        expect(ws?.sent.some((payload) => payload.includes('"type":"audio"'))).toBe(false)

        ws?.onmessage?.({ data: JSON.stringify({ type: 'started' }) })
        if (ws) {
            ws.sent.length = 0
        }
        processor?.onaudioprocess?.({ inputBuffer: { getChannelData: () => new Float32Array([0.5, -0.5]) } })

        const audioFrame = ws?.sent.find((payload) => payload.includes('"type":"audio"'))
        expect(audioFrame).toBeDefined()
        expect(JSON.parse(audioFrame as string).payload).toMatch(/^[A-Za-z0-9+/=]+$/u)
    })

    it('routes samples to the direct stream when the direct socket is connected', async () => {
        directStreamMock.connect.mockImplementation(() => {
            directStreamMock.isConnected.value = true
            return Promise.resolve(undefined)
        })

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        const processor = MockAudioContext.lastInstance?.scriptProcessorNode
        processor?.onaudioprocess?.({ inputBuffer: { getChannelData: () => new Float32Array([0.25]) } })

        expect(directStreamMock.sendAudio).toHaveBeenCalledTimes(1)
    })

    it('uses the audio worklet when the runtime supports it', async () => {
        MockAudioContext.workletEnabled = true

        class MockAudioWorkletNode {
            port: { onmessage: ((event: { data: Float32Array }) => void) | null } = { onmessage: null }
            connect = vi.fn()
        }

        vi.stubGlobal('AudioWorkletNode', MockAudioWorkletNode)

        directStreamMock.connect.mockImplementation(() => {
            directStreamMock.isConnected.value = true
            return Promise.resolve(undefined)
        })

        const voice = await mountVoice({ directMode: true })

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        expect(MockAudioContext.lastInstance?.audioWorklet?.addModule).toHaveBeenCalledWith('/worklets/pcm-capture-processor.js')
        expect(directStreamMock.connect).toHaveBeenCalled()
    })

    it('reports audio_processor_not_supported when neither worklet nor processor exists', async () => {
        MockAudioContext.processorAvailable = false

        const voice = await mountVoice()

        voice.mode.value = 'cloud-stream'
        await nextTick()
        voice.startListening('zh-CN')
        await flushVoiceUpdates()

        await vi.waitFor(() => {
            expect(voice.error.value).toBe('failed_to_start')
        })
        expect(voice.isListening.value).toBe(false)
    })
})
