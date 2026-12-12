<template>
    <CaomeiDrawer
        :open="visible"
        position="right"
        size="sm"
        class="user-management__sessions-drawer"
        @update:open="$emit('update:visible', $event)"
    >
        <template #header>
            <div class="sessions-header">
                <span class="sessions-header__title">{{ $t('pages.admin.users.sessions') }}</span>
                <CaomeiBadge
                    v-if="user"
                    :value="user.name || undefined"
                    tone="primary"
                />
            </div>
        </template>

        <div v-if="loading" class="sessions-loading">
            <CaomeiProgressSpinner />
        </div>

        <div v-else class="sessions-list">
            <div
                v-for="session in sessions"
                :key="session.token"
                class="session-card"
            >
                <div class="session-card__header">
                    <div class="session-card__info">
                        <span class="session-card__device">
                            <component :is="getDeviceIcon(session.userAgent)" :size="16" />
                            {{ parseUserAgent(session.userAgent) }}
                        </span>
                        <span class="session-card__meta">{{ session.ipAddress }}</span>
                    </div>
                    <CaomeiButton
                        icon-only
                        variant="ghost"
                        rounded
                        tone="danger"
                        size="sm"
                        :label="$t('pages.admin.users.revoke_session')"
                        @click="revokeSession(session.token)"
                    >
                        <template #icon>
                            <LogOut :size="16" />
                        </template>
                    </CaomeiButton>
                </div>
                <div class="session-card__footer">
                    <span>{{ $t('pages.admin.users.last_active') }}: {{ d(session.updatedAt) }}</span>
                    <span>{{ $t('pages.admin.users.expires_at') }}: {{ d(session.expiresAt) }}</span>
                </div>
            </div>

            <div v-if="sessions.length === 0" class="sessions-empty">
                {{ $t('pages.admin.users.no_active_sessions') }}
            </div>

            <CaomeiButton
                v-if="sessions.length > 0"
                tone="danger"
                class="sessions-revoke-all"
                :loading="revokingAll"
                @click="revokeAllUserSessions"
            >
                <template #icon>
                    <Power :size="16" />
                </template>
                {{ $t('pages.admin.users.revoke_all') }}
            </CaomeiButton>
        </div>
    </CaomeiDrawer>
</template>

<script setup lang="ts">
import { LogOut, Monitor, Power, Smartphone } from '@lucide/vue'
import { authClient } from '@/lib/auth-client'
import { useConfirm } from 'caomei-ui'
import type { ManagedUser } from '@/types/admin-user-management'

interface UserSessionRecord {
    token: string
    userAgent?: string | null
    ipAddress?: string | null
    updatedAt: string | Date
    expiresAt: string | Date
}

const props = defineProps<{
    visible: boolean
    user: ManagedUser | null
}>()

const emit = defineEmits(['update:visible'])

const { t } = useI18n()
const { d } = useI18nDate()
const confirm = useConfirm()
const { showErrorToast, showSuccessToast } = useRequestFeedback()

const sessions = ref<UserSessionRecord[]>([])
const loading = ref(false)
const revokingAll = ref(false)

const fetchSessions = async () => {
    if (!props.user) return
    loading.value = true
    try {
        const { data, error } = await authClient.admin.listUserSessions({
            userId: props.user.id,
        })
        if (error) throw error
        sessions.value = (data?.sessions || []).map((session) => ({
            ...session,
            userAgent: session.userAgent || '',
        }))
    } catch (error) {
        showErrorToast(error, {
            fallbackKey: 'pages.admin.users.feedback.load_sessions_failed',
        })
    } finally {
        loading.value = false
    }
}

watch(() => props.visible, (val) => {
    if (val) fetchSessions()
})

const revokeSession = async (token: string) => {
    try {
        const { error } = await authClient.admin.revokeUserSession({
            sessionToken: token,
        })
        if (error) throw error
        showSuccessToast('pages.admin.users.feedback.revoke_session_success', {
            severity: 'info',
        })
        await fetchSessions()
    } catch (error) {
        showErrorToast(error, {
            fallbackKey: 'pages.admin.users.feedback.revoke_session_failed',
        })
    }
}

const revokeAllUserSessions = async () => {
    if (!props.user) return
    const currentUserId = props.user.id

    const confirmed = await confirm.confirm({
        title: t('common.danger'),
        description: t('pages.admin.users.confirm_revoke_all'),
        confirmLabel: t('common.confirm'),
        cancelLabel: t('common.cancel'),
        tone: 'danger',
        /* 确认框在 Drawer 内打开，显式抬到父层之上（父 1001 → 子 1003）。 */
        zIndex: 1003,
    })

    if (!confirmed) {
        return
    }

    revokingAll.value = true
    try {
        const { error } = await authClient.admin.revokeUserSessions({
            userId: currentUserId,
        })
        if (error) throw error
        showSuccessToast('pages.admin.users.feedback.revoke_all_sessions_success')
        sessions.value = []
        emit('update:visible', false)
    } catch (error) {
        showErrorToast(error, {
            fallbackKey: 'pages.admin.users.feedback.revoke_all_sessions_failed',
        })
    } finally {
        revokingAll.value = false
    }
}

const parseUserAgent = (ua?: string | null) => {
    if (!ua) return 'Unknown'
    if (ua.includes('iPhone')) return 'iPhone'
    if (ua.includes('Android')) return 'Android'
    if (ua.includes('Macintosh')) return 'Mac'
    if (ua.includes('Windows')) return 'Windows'
    return ua.split(' ')[0] || 'Browser'
}

const getDeviceIcon = (ua?: string | null) => {
    if (ua?.includes('iPhone') || ua?.includes('Android')) return Smartphone
    return Monitor
}
</script>

<style lang="scss" scoped>
.user-management__sessions-drawer {
    width: 100%;

    @media (width >= 768px) {
        width: 400px;
    }
}

.sessions-header {
    display: flex;
    gap: 0.5rem;
    align-items: center;

    &__title {
        font-weight: 700;
        font-size: var(--m-font-size-xl);
    }
}

.sessions-loading {
    display: flex;
    justify-content: center;
    padding: 2rem 0;
}

.sessions-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 0.5rem;
}

.sessions-empty {
    padding: 2rem 0;
    text-align: center;
    color: var(--caomei-color-text-muted);
}

/* caomei-ui 1.4.0：Button 为 fragment root，父级 scoped 选择器需 `:deep()`。 */
:deep(.sessions-revoke-all) {
    margin-top: 1rem;
    width: 100%;
}

.session-card {
    background-color: var(--m-surface-50);
    padding: 1rem;
    border-radius: 0.5rem;

    &__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }

    &__info {
        display: flex;
        flex-direction: column;
    }

    &__device {
        display: flex;
        font-weight: 500;
        gap: 0.5rem;
        align-items: center;
    }

    &__meta {
        color: var(--caomei-color-text-muted);
        font-size: var(--m-font-size-xs);
    }

    &__footer {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        font-size: var(--m-font-size-xs);
    }
}
</style>
