import { describe, expect, it } from 'vitest'
import { resolveTtsTaskMode } from '@/server/services/ai/tts-payload'

describe('resolveTtsTaskMode', () => {
    it('payload.mode 优先于 task.mode 与 options.mode', () => {
        expect(resolveTtsTaskMode({ mode: 'podcast', options: { mode: 'speech' } }, 'speech')).toBe('podcast')
    })

    it('payload 缺失时 task.mode 优先于 options.mode', () => {
        expect(resolveTtsTaskMode({ options: { mode: 'speech' } }, 'podcast')).toBe('podcast')
        expect(resolveTtsTaskMode({ options: { mode: 'podcast' } }, 'speech')).toBe('speech')
    })

    it('全部缺失时回落 speech，历史脏值归一为 speech', () => {
        expect(resolveTtsTaskMode({})).toBe('speech')
        expect(resolveTtsTaskMode({}, 'legacy-podcast-v1')).toBe('speech')
        // 历史 JSON payload 可能携带不在类型内的脏值，用 JSON.parse 复现
        const legacy = JSON.parse('{"mode":"podcast-v2"}') as { mode?: string }
        expect(resolveTtsTaskMode(legacy)).toBe('speech')
    })
})
