import { describe, expect, it, vi } from 'vitest'
import { createS3Client, resolveS3Env, S3Storage, shouldUseS3PathStyle } from '@/server/utils/storage/s3'

describe('resolveS3Env', () => {
    it('优先使用新字段名，并派生默认 region / endpoint / baseUrl', () => {
        const resolved = resolveS3Env({
            S3_BUCKET_NAME: 'media',
            S3_REGION: 'us-east-1',
            S3_ACCESS_KEY_ID: 'new-key',
            S3_SECRET_ACCESS_KEY: 'new-secret',
        })

        expect(resolved).toEqual({
            S3_BASE_URL: 'https://media.s3.us-east-1.amazonaws.com',
            S3_REGION: 'us-east-1',
            S3_BUCKET_NAME: 'media',
            S3_ACCESS_KEY_ID: 'new-key',
            S3_SECRET_ACCESS_KEY: 'new-secret',
            S3_ENDPOINT: 'https://media.s3.us-east-1.amazonaws.com',
        })
    })

    it('兼容旧字段名并在缺省时回落 auto region', () => {
        const resolved = resolveS3Env({
            S3_BUCKET: 'legacy-media',
            S3_ACCESS_KEY: 'legacy-key',
            S3_SECRET_KEY: 'legacy-secret',
        })

        expect(resolved.S3_REGION).toBe('auto')
        expect(resolved.S3_BUCKET_NAME).toBe('legacy-media')
        expect(resolved.S3_ACCESS_KEY_ID).toBe('legacy-key')
        expect(resolved.S3_SECRET_ACCESS_KEY).toBe('legacy-secret')
        expect(resolved.S3_ENDPOINT).toBe('https://legacy-media.s3.auto.amazonaws.com')
    })

    it('显式 endpoint 与 baseUrl 时不派生', () => {
        const resolved = resolveS3Env({
            S3_ENDPOINT: 'https://r2.example.com',
            S3_BASE_URL: 'https://cdn.example.com',
            S3_BUCKET_NAME: 'media',
        })

        expect(resolved.S3_ENDPOINT).toBe('https://r2.example.com')
        expect(resolved.S3_BASE_URL).toBe('https://cdn.example.com')
    })
})

describe('shouldUseS3PathStyle', () => {
    it('AWS 官方域名不启用 path style', () => {
        expect(shouldUseS3PathStyle(resolveS3Env({
            S3_ENDPOINT: 'https://media.s3.us-east-1.amazonaws.com',
        }))).toBe(false)
    })

    it('自建 / 兼容端点启用 path style', () => {
        expect(shouldUseS3PathStyle(resolveS3Env({
            S3_ENDPOINT: 'https://r2.example.com',
        }))).toBe(true)
    })

    it('非法端点回落 false', () => {
        expect(shouldUseS3PathStyle(resolveS3Env({
            S3_ENDPOINT: 'not-a-url',
        }))).toBe(false)
    })
})

describe('createS3Client', () => {
    it('把解析后的 region / endpoint / 凭据与 path style 传给客户端', async () => {
        const client = createS3Client({
            S3_ENDPOINT: 'https://r2.example.com',
            S3_REGION: 'auto',
            S3_BUCKET_NAME: 'media',
            S3_ACCESS_KEY_ID: 'key',
            S3_SECRET_ACCESS_KEY: 'secret',
        })

        const region = client.config.region
        const resolvedRegion = typeof region === 'function' ? await region() : region
        expect(resolvedRegion).toBe('auto')
        expect(client.config.forcePathStyle).toBe(true)
        expect(client.config.endpoint).toBeDefined()
    })
})

describe('S3Storage', () => {
    it('上传后按 baseUrl 拼接可访问地址', async () => {
        const storage = new S3Storage({
            S3_ENDPOINT: 'https://r2.example.com',
            S3_BASE_URL: 'https://cdn.example.com/assets/',
            S3_BUCKET_NAME: 'media',
            S3_ACCESS_KEY_ID: 'key',
            S3_SECRET_ACCESS_KEY: 'secret',
        })
        const send = vi.fn().mockResolvedValue({})
        ;(storage as unknown as { s3Client: { send: typeof send } }).s3Client.send = send

        const result = await storage.upload(Buffer.from('data'), '2026/11/a.png', 'image/png')

        expect(send).toHaveBeenCalledTimes(1)
        expect(result.url).toBe('https://cdn.example.com/assets/2026/11/a.png')
    })
})
