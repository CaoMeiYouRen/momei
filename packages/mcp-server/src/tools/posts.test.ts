import { describe, it, expect, vi, beforeEach } from 'vitest'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { registerPostTools } from './posts'

const apiMocks = vi.hoisted(() => ({
    createPost: vi.fn(),
    createPostVersion: vi.fn(),
    deletePost: vi.fn(),
    getPost: vi.fn(),
    listPostVersions: vi.fn(),
    listPosts: vi.fn(),
    publishPost: vi.fn(),
    syncViews: vi.fn(),
    updatePost: vi.fn(),
}))

// Mock MomeiApi
vi.mock('../lib/api', () => ({
    MomeiApi: class {
        listPosts = apiMocks.listPosts
        getPost = apiMocks.getPost
        createPost = apiMocks.createPost
        updatePost = apiMocks.updatePost
        publishPost = apiMocks.publishPost
        deletePost = apiMocks.deletePost
        listPostVersions = apiMocks.listPostVersions
        createPostVersion = apiMocks.createPostVersion
        syncViews = apiMocks.syncViews
    },
}))

type ToolHandler = (params: Record<string, unknown>) => Promise<{
    content: Array<{ type: string, text: string }>
    isError?: boolean
}>

function collectHandlers(server: McpServer, enableDangerousTools = false) {
    const registerSpy = vi.spyOn(server, 'registerTool')
    registerPostTools(server, { apiUrl: 'http://localhost:3000', apiKey: 'test', enableDangerousTools })
    return new Map(
        registerSpy.mock.calls.map((call) => [call[0] as string, call[2] as unknown as ToolHandler]),
    )
}

describe('Post Tools Registration', () => {
    let server: McpServer

    beforeEach(() => {
        server = new McpServer({ name: 'test', version: '1.0.0' })
        vi.clearAllMocks()
    })

    it('should register all post tools', () => {
        const handlers = collectHandlers(server)

        expect([...handlers.keys()]).toEqual(expect.arrayContaining([
            'list_posts',
            'get_post',
            'create_post',
            'update_post',
            'publish_post',
            'list_post_versions',
            'create_post_version',
            'sync_views',
        ]))
        expect(handlers.has('delete_post')).toBe(false)
    })

    it('should register delete_post when enabled', () => {
        const handlers = collectHandlers(server, true)
        expect(handlers.has('delete_post')).toBe(true)
    })

    it('returns serialized data for read and write tools', async () => {
        const handlers = collectHandlers(server, true)
        apiMocks.listPosts.mockResolvedValue({ data: [{ id: 'p1' }] })
        apiMocks.getPost.mockResolvedValue({ data: { id: 'p1' } })
        apiMocks.createPost.mockResolvedValue({ data: { id: 'p2' } })
        apiMocks.updatePost.mockResolvedValue({ data: { id: 'p2' } })
        apiMocks.publishPost.mockResolvedValue({ data: { id: 'p2' } })
        apiMocks.listPostVersions.mockResolvedValue({ data: [{ id: 'v1' }] })
        apiMocks.createPostVersion.mockResolvedValue({ data: { id: 'v2' } })
        apiMocks.syncViews.mockResolvedValue({ data: { updated: 3 } })

        await expect(handlers.get('list_posts')?.({ page: 1, limit: 10 })).resolves.toEqual({
            content: [{ type: 'text', text: JSON.stringify([{ id: 'p1' }], null, 2) }],
        })
        await expect(handlers.get('get_post')?.({ id: 'p1' })).resolves.toEqual({
            content: [{ type: 'text', text: JSON.stringify({ id: 'p1' }, null, 2) }],
        })
        await expect(handlers.get('create_post')?.({ title: 'T', content: 'C', language: 'zh-CN' })).resolves.toEqual({
            content: [{ type: 'text', text: 'Post created successfully! ID: p2' }],
        })
        await expect(handlers.get('update_post')?.({ id: 'p2', title: 'T2' })).resolves.toEqual({
            content: [{ type: 'text', text: 'Post p2 updated successfully.' }],
        })
        await expect(handlers.get('publish_post')?.({ id: 'p2' })).resolves.toEqual({
            content: [{ type: 'text', text: 'Post p2 has been published.' }],
        })
        await expect(handlers.get('list_post_versions')?.({ postId: 'p2' })).resolves.toEqual({
            content: [{ type: 'text', text: JSON.stringify([{ id: 'v1' }], null, 2) }],
        })
        await expect(handlers.get('create_post_version')?.({ postId: 'p2' })).resolves.toEqual({
            content: [{ type: 'text', text: JSON.stringify({ id: 'v2' }, null, 2) }],
        })
        await expect(handlers.get('sync_views')?.({ entries: [{ url: '/a', views: 1 }] })).resolves.toEqual({
            content: [{ type: 'text', text: JSON.stringify({ updated: 3 }, null, 2) }],
        })
        await expect(handlers.get('delete_post')?.({ id: 'p2' })).resolves.toEqual({
            content: [{ type: 'text', text: 'Post p2 deleted successfully.' }],
        })

        expect(apiMocks.createPost).toHaveBeenCalledWith(expect.objectContaining({ status: 'draft' }))
        expect(apiMocks.syncViews).toHaveBeenCalledWith([{ url: '/a', views: 1 }], undefined)
    })

    it('returns isError with the error message when the API rejects', async () => {
        const handlers = collectHandlers(server)
        apiMocks.getPost.mockRejectedValue(new Error('post not found'))

        const result = await handlers.get('get_post')?.({ id: 'missing' })

        expect(result?.isError).toBe(true)
        expect(result?.content[0]?.text).toBe('post not found')
    })

    it('returns isError for every tool when the API rejects', async () => {
        const handlers = collectHandlers(server, true)
        const cases: Array<[string, keyof typeof apiMocks, Record<string, unknown>]> = [
            ['list_posts', 'listPosts', { page: 1, limit: 10 }],
            ['get_post', 'getPost', { id: 'p1' }],
            ['create_post', 'createPost', { title: 'T', content: 'C', language: 'zh-CN' }],
            ['update_post', 'updatePost', { id: 'p1' }],
            ['publish_post', 'publishPost', { id: 'p1' }],
            ['list_post_versions', 'listPostVersions', { postId: 'p1' }],
            ['create_post_version', 'createPostVersion', { postId: 'p1' }],
            ['sync_views', 'syncViews', { entries: [{ url: '/a', views: 1 }] }],
            ['delete_post', 'deletePost', { id: 'p1' }],
        ]

        for (const [toolName, method, params] of cases) {
            apiMocks[method].mockRejectedValueOnce(new Error(`${toolName} failed`))
            const result = await handlers.get(toolName)?.(params)
            expect(result?.isError).toBe(true)
            expect(result?.content[0]?.text).toBe(`${toolName} failed`)
        }
    })
})
