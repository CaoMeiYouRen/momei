import { beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, ref } from 'vue'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import SettingsProfile from './settings-profile.vue'
import { createLegacyToastApi } from '@/tests/helpers/caomei-service-mocks'

const mockSession = ref({
    data: {
        user: {
            name: 'Tester',
            image: '',
            email: 'tester@momei.dev',
            language: 'zh-CN',
            timezone: 'UTC',
        },
    },
})

const { mockInvalidateAuthSessionState, mockRefreshAuthSession, mockUpdateUser, mockToastAdd, mockSetLocale } = vi.hoisted(() => ({
    mockInvalidateAuthSessionState: vi.fn(),
    mockRefreshAuthSession: vi.fn().mockResolvedValue(undefined),
    mockUpdateUser: vi.fn().mockResolvedValue({ error: null }),
    mockToastAdd: vi.fn(),
    mockSetLocale: vi.fn().mockResolvedValue(undefined),
}))

vi.mock('@/composables/use-auth-session', () => ({
    invalidateAuthSessionState: mockInvalidateAuthSessionState,
    refreshAuthSession: mockRefreshAuthSession,
    // 会话 SSR 同源快照：测试内与 atom 会话共用同一个 mock 数据源。
    useAuthRouteSession: () => computed(() => ({ data: mockSession.value?.data ?? null, isPending: false })),
}))

vi.mock('@/lib/auth-client', () => ({
    authClient: {
        useSession: vi.fn(() => mockSession),
        updateUser: mockUpdateUser,
    },
}))

mockNuxtImport('useI18n', () => () => ({
    t: (key: string) => key,
    locales: ref(['zh-CN', 'en-US']),
    setLocale: mockSetLocale,
}))

vi.mock('caomei-ui', async (importOriginal) => ({ ...await importOriginal<any>(), useToast: () => createLegacyToastApi(mockToastAdd) }))

const { mockFetch } = vi.hoisted(() => ({
    mockFetch: vi.fn().mockResolvedValue({
        code: 200,
        data: { url: 'https://cdn.momei.dev/avatar.png' },
    }),
}))

vi.mock('ofetch', () => ({ $fetch: mockFetch }))
vi.mock('#build/fetch.mjs', () => ({ $fetch: mockFetch }))

const stubs = {
    AppAvatar: { template: '<div class="avatar-preview" />' },
    CaomeiInput: {
        template: '<input :id="id" :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" />',
        props: ['id', 'modelValue'],
    },
    CaomeiSelect: {
        template: '<select :id="id" @change="$emit(\'update:modelValue\', $event.target.value)"><option v-for="option in options" :key="option[optionValue]" :value="option[optionValue]">{{ option[optionLabel] }}</option></select>',
        props: ['id', 'modelValue', 'options', 'optionLabel', 'optionValue'],
    },
    CaomeiFileUpload: {
        name: 'CaomeiFileUpload',
        emits: ['uploader'],
        template: '<div class="avatar-upload-trigger" />',
    },
    CaomeiButton: {
        template: '<button :type="type" @click="$emit(\'click\')">{{ label }}</button>',
        props: ['type', 'label', 'loading'],
    },
    CaomeiDialog: {
        props: ['open', 'title', 'modal'],
        emits: ['update:open'],
        template: '<div v-if="open" class="avatar-preview-dialog"><slot /></div>',
    },
    CaomeiMessage: {
        props: ['tone', 'closable'],
        template: '<div class="message"><slot /></div>',
    },
}

describe('SettingsProfile', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockSession.value = {
            data: {
                user: {
                    name: 'Tester',
                    image: '',
                    email: 'tester@momei.dev',
                    language: 'zh-CN',
                    timezone: 'UTC',
                },
            },
        }
    })

    it('should invalidate and refresh session after avatar upload', async () => {
        const wrapper = await mountSuspended(SettingsProfile, {
            global: { stubs },
        })

        wrapper.findComponent({ name: 'CaomeiFileUpload' }).vm.$emit('uploader', {
            files: [new Blob(['avatar'], { type: 'image/png' })],
        })
        await wrapper.vm.$nextTick()

        expect(mockInvalidateAuthSessionState).toHaveBeenCalledTimes(1)
        expect(mockRefreshAuthSession).toHaveBeenCalledTimes(1)
    })

    it('enables avatar preview from the Gravatar fallback when no custom image exists', async () => {
        const wrapper = await mountSuspended(SettingsProfile, {
            global: { stubs },
        })

        const button = wrapper.find('.avatar-preview-button')
        expect(button.attributes('disabled')).toBeDefined()

        await vi.waitFor(() => {
            expect(button.attributes('disabled')).toBeUndefined()
        })

        await button.trigger('click')

        const src = wrapper.find('.avatar-preview-dialog img').attributes('src')
        expect(src).toContain('https://0.gravatar.com/avatar/')
        expect(src).toContain('s=120')
    })

    it('opens the avatar preview dialog when the avatar is clicked', async () => {
        mockSession.value.data.user.image = 'https://cdn.momei.dev/avatar.png'

        const wrapper = await mountSuspended(SettingsProfile, {
            global: { stubs },
        })

        await wrapper.vm.$nextTick()
        const button = wrapper.find('.avatar-preview-button')
        expect(button.attributes('aria-haspopup')).toBe('dialog')
        expect(button.attributes('aria-expanded')).toBe('false')
        expect(button.attributes('disabled')).toBeUndefined()

        await button.trigger('click')
        expect(button.attributes('aria-expanded')).toBe('true')
        expect(wrapper.find('.avatar-preview-dialog').exists()).toBe(true)
        expect(wrapper.find('.avatar-preview-dialog img').attributes('src')).toBe('https://cdn.momei.dev/avatar.png')

        await wrapper.find('.avatar-preview-dialog img').trigger('error')
        expect(wrapper.find('.avatar-preview-dialog').text()).toContain('头像预览加载失败')
    })

    it('should invalidate and refresh session after profile update', async () => {
        const wrapper = await mountSuspended(SettingsProfile, {
            global: { stubs },
        })

        await wrapper.find('input#name').setValue('Updated User')
        await wrapper.find('form').trigger('submit.prevent')

        expect(mockInvalidateAuthSessionState).toHaveBeenCalledTimes(1)
        expect(mockUpdateUser).toHaveBeenCalledWith(expect.objectContaining({
            name: 'Updated User',
        }), {
            disableSignal: true,
        })
        expect(mockRefreshAuthSession).toHaveBeenCalledTimes(1)
    })

    it('should restore session state when profile update fails', async () => {
        mockUpdateUser.mockResolvedValueOnce({
            error: {
                message: 'Update failed',
                statusText: 'Bad Request',
            },
        })

        const wrapper = await mountSuspended(SettingsProfile, {
            global: { stubs },
        })

        await wrapper.find('input#name').setValue('Broken User')
        await wrapper.find('form').trigger('submit.prevent')

        expect(mockInvalidateAuthSessionState).toHaveBeenCalledTimes(1)
        expect(mockRefreshAuthSession).toHaveBeenCalledTimes(1)
        expect(mockToastAdd).toHaveBeenCalledWith(expect.objectContaining({
            severity: 'error',
        }))
    })
})
