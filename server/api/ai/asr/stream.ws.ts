import { randomUUID } from 'node:crypto'
import { defineWebSocketHandler } from 'h3'
import WebSocket from 'ws'
import { getSettings } from '~/server/services/setting'
import { SettingKey } from '~/types/setting'
import logger from '~/server/utils/logger'
import { requireWsAdminOrAuthor } from '~/server/utils/permission'
import {
    DEFAULT_VOLCENGINE_RESOURCE_ID,
    DEFAULT_VOLCENGINE_STREAM_ENDPOINT,
    buildVolcengineAudioRequestFrame,
    buildVolcengineFullClientRequestFrame,
    extractVolcengineTranscript,
    parseVolcengineServerPacket,
    resolveVolcengineAudioConfig,
    type VolcengineFullClientRequestPayload,
} from '~/server/utils/ai/asr-volcengine'
import { createVolcengineAuthHeaders } from '~/server/utils/ai/volcengine-protocol'

interface ClientAsrMessage {
    type?: string
    language?: unknown
    mimeType?: unknown
    sampleRate?: unknown
    payload?: unknown
}

interface StreamErrorLike {
    message?: string
}

interface PeerWithVolcState {
    id: string
    send: (data: string) => void
    close: (code?: number, reason?: string) => void
    request?: Request
    volcClient?: WebSocket
    initialized?: boolean
    initializing?: boolean
    userId?: string
    authorized?: boolean
    authReady?: boolean
    audioChunkCount?: number
    streamUnavailableNotified?: boolean
    streamErrored?: boolean
    requestSequence?: number
}

export default defineWebSocketHandler({
    async open(peer) {
        const currentPeer = peer as PeerWithVolcState
        currentPeer.authReady = false
        try {
            const session = await requireWsAdminOrAuthor(currentPeer.request)

            currentPeer.userId = session.user.id
            currentPeer.authorized = true
            currentPeer.authReady = true
            logger.info(`[ASR-WS] Peer connected: ${currentPeer.id}`)
        } catch (error) {
            logger.error(`[ASR-WS] Unauthorized WS connection attempt: ${currentPeer.id}`, error)
            currentPeer.authorized = false
            currentPeer.authReady = true
            currentPeer.close(4001, 'Unauthorized')
        }
    },

    async message(peer, message) {
        const currentPeer = peer as PeerWithVolcState

        if (currentPeer.authReady !== true) {
            return
        }

        if (currentPeer.authorized !== true) {
            currentPeer.send(JSON.stringify({ type: 'error', message: 'Unauthorized' }))
            currentPeer.close(4001, 'Unauthorized')
            return
        }

        const rawText = message.text()
        if (rawText === 'ping') {
            currentPeer.send('pong')
            return
        }

        try {
            const data = JSON.parse(rawText) as ClientAsrMessage

            if (data.type === 'start') {
                if (currentPeer.initialized) {
                    currentPeer.send(JSON.stringify({ type: 'started' }))
                    return
                }

                if (currentPeer.initializing) {
                    return
                }

                logger.info(`[ASR-WS] Received start from peer=${currentPeer.id}, lang=${typeof data.language === 'string' ? data.language : 'zh-CN'}, mime=${typeof data.mimeType === 'string' ? data.mimeType : 'unknown'}`)

                currentPeer.initializing = true
                await startVolcengineSession(currentPeer, {
                    language: typeof data.language === 'string' ? data.language : 'zh-CN',
                    mimeType: typeof data.mimeType === 'string' ? data.mimeType : 'audio/ogg;codecs=opus',
                    sampleRate: Number.isFinite(data.sampleRate) ? Number(data.sampleRate) : 16000,
                })
                return
            }

            if (data.type === 'audio') {
                if (currentPeer.streamErrored) {
                    return
                }

                if (!currentPeer.initialized || currentPeer.volcClient?.readyState !== WebSocket.OPEN) {
                    if (!currentPeer.streamUnavailableNotified) {
                        currentPeer.streamUnavailableNotified = true
                    }
                    return
                }

                currentPeer.streamUnavailableNotified = false
                const audioBuffer = Buffer.from(data.payload as string, 'base64')
                currentPeer.audioChunkCount = (currentPeer.audioChunkCount || 0) + 1
                const sequence = currentPeer.requestSequence || 1
                currentPeer.volcClient.send(buildVolcengineAudioRequestFrame(audioBuffer, sequence, false))
                currentPeer.requestSequence = sequence + 1
                return
            }

            if (data.type === 'stop') {
                if (!currentPeer.initialized || currentPeer.volcClient?.readyState !== WebSocket.OPEN) {
                    return
                }

                const sequence = currentPeer.requestSequence || 1
                currentPeer.volcClient.send(buildVolcengineAudioRequestFrame(Buffer.alloc(0), sequence, true))
                logger.info(`[ASR-WS] Stop received peer=${currentPeer.id}, sent final frame`)
                setTimeout(() => {
                    try {
                        currentPeer.volcClient?.close()
                    } catch {
                        // ignore
                    }
                }, 1500)
            }
        } catch (error: unknown) {
            logger.warn('[ASR-WS] Message processing error', error)
            currentPeer.send(JSON.stringify({
                type: 'error',
                message: (error as StreamErrorLike | null)?.message || 'Invalid message',
            }))
        }
    },

    close(peer) {
        const currentPeer = peer as PeerWithVolcState
        currentPeer.initializing = false
        if (currentPeer.volcClient) {
            currentPeer.volcClient.close()
        }
        logger.info(`[ASR-WS] Peer disconnected: ${currentPeer.id}`)
    },
})

async function startVolcengineSession(peer: PeerWithVolcState, options: { language: string, mimeType: string, sampleRate: number }) {
    const settings = await getSettings([
        SettingKey.ASR_VOLCENGINE_CLUSTER_ID,
        SettingKey.ASR_MODEL,
        SettingKey.ASR_ENDPOINT,
        SettingKey.VOLCENGINE_APP_ID,
        SettingKey.VOLCENGINE_ACCESS_KEY,
    ])

    const appId = settings[SettingKey.VOLCENGINE_APP_ID] || ''
    const accessKey = settings[SettingKey.VOLCENGINE_ACCESS_KEY] || ''
    const endpoint = settings[SettingKey.ASR_ENDPOINT] || DEFAULT_VOLCENGINE_STREAM_ENDPOINT
    const configuredModelOrResourceId = settings[SettingKey.ASR_MODEL] || ''
    const configuredVolcResourceId = settings[SettingKey.ASR_VOLCENGINE_CLUSTER_ID] || ''
    let resourceId = DEFAULT_VOLCENGINE_RESOURCE_ID
    if (configuredModelOrResourceId.startsWith('volc.')) {
        resourceId = configuredModelOrResourceId
    } else if (configuredVolcResourceId.startsWith('volc.')) {
        resourceId = configuredVolcResourceId
    }

    if (!appId || !accessKey) {
        peer.initializing = false
        peer.send(JSON.stringify({
            type: 'error',
            message: 'ASR configuration missing: appId/accessKey',
        }))
        return
    }

    const connectId = randomUUID()
    const { format, codec } = resolveVolcengineAudioConfig(options.mimeType)
    const rate = Number.isFinite(options.sampleRate) && options.sampleRate > 0 ? options.sampleRate : 16000
    peer.audioChunkCount = 0
    peer.streamErrored = false
    peer.streamUnavailableNotified = false
    peer.requestSequence = 1
    peer.initialized = false

    logger.info(`[ASR-WS] Starting Volcengine session peer=${peer.id}, endpoint=${endpoint}, resourceId=${resourceId}, format=${format}, codec=${codec}, rate=${rate}`)

    const fullRequestPayload: VolcengineFullClientRequestPayload = {
        user: {
            uid: peer.userId || randomUUID(),
        },
        audio: {
            format,
            codec,
            rate,
            bits: 16,
            channel: 1,
        },
        request: {
            model_name: 'bigmodel',
            enable_itn: true,
            enable_punc: true,
            show_utterances: true,
            result_type: 'single',
        },
    }

    if (options.language && endpoint.includes('bigmodel_nostream')) {
        fullRequestPayload.audio.language = options.language
    }

    try {
        const volcClient = new WebSocket(endpoint, {
            headers: createVolcengineAuthHeaders({
                appId,
                accessKey,
                resourceId,
                connectId,
            }),
        })

        peer.volcClient = volcClient

        volcClient.on('upgrade', (res) => {
            const logId = res.headers['x-tt-logid']
            if (logId) {
                logger.info(`[ASR-WS] Connected to Volcengine, X-Tt-Logid=${String(logId)}`)
            }
        })

        volcClient.on('open', () => {
            const sequence = peer.requestSequence || 1
            volcClient.send(buildVolcengineFullClientRequestFrame(fullRequestPayload, sequence))
            peer.requestSequence = sequence + 1
            peer.initialized = true
            peer.initializing = false
            logger.info(`[ASR-WS] Volcengine socket open peer=${peer.id}`)
            peer.send(JSON.stringify({ type: 'started' }))
        })

        volcClient.on('message', (rawData: WebSocket.RawData) => {
            const dataBuffer = Buffer.isBuffer(rawData) ? rawData : Buffer.from(rawData as ArrayBuffer)
            const packet = parseVolcengineServerPacket(dataBuffer)

            if (packet.type === 'error') {
                logger.warn(`[ASR-WS] Volcengine server error peer=${peer.id} code=${packet.code} msg=${packet.message}`)
                peer.streamErrored = true
                peer.initialized = false
                peer.initializing = false
                peer.send(JSON.stringify({
                    type: 'error',
                    message: `Volcengine ASR Error(${packet.code}): ${packet.message}`,
                }))
                try {
                    peer.volcClient?.close()
                } catch {
                    // ignore
                }
                try {
                    peer.close(1011, 'ASR upstream error')
                } catch {
                    // ignore
                }
                return
            }

            if (packet.type !== 'response') {
                return
            }

            const text = extractVolcengineTranscript(packet.data)
            if (!text) {
                return
            }

            const hasDefiniteUtterance = Array.isArray(packet.data?.result)
                ? packet.data.result.some((item) => item?.definite === true)
                : Boolean(packet.data?.result?.utterances?.some((item) => item?.definite === true))

            peer.send(JSON.stringify({
                type: 'transcript',
                text,
                isFinal: packet.isFinal || hasDefiniteUtterance,
            }))
        })

        volcClient.on('error', (error) => {
            logger.error('[ASR-WS] Volcengine socket error', error)
            peer.streamErrored = true
            peer.initialized = false
            peer.initializing = false
            peer.send(JSON.stringify({
                type: 'error',
                message: error.message || 'Volcengine websocket error',
            }))
            try {
                peer.close(1011, 'ASR upstream socket error')
            } catch {
                // ignore
            }
        })

        volcClient.on('close', () => {
            peer.volcClient = undefined
            peer.initialized = false
            peer.initializing = false
            logger.info('[ASR-WS] Volcengine connection closed')
        })
    } catch (error: unknown) {
        logger.error('[ASR-WS] Failed to start Volcengine session', error)
        peer.initializing = false
        peer.send(JSON.stringify({
            type: 'error',
            message: (error as StreamErrorLike | null)?.message || 'Failed to start Volcengine ASR stream',
        }))
    }
}
