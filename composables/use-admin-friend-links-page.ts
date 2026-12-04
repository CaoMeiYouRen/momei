import { useConfirm, useToast } from 'caomei-ui'
import { FriendLinkApplicationStatus, FriendLinkHealthStatus, FriendLinkStatus } from '@/types/friend-link'
import { friendLinkSchema } from '@/utils/schemas/friend-link'

export interface FriendLinkCategory {
    id: string
    name: string
    slug: string
    description?: string | null
    sortOrder: number
    isEnabled: boolean
}

export interface FriendLinkItem {
    id: string
    name: string
    url: string
    logo?: string | null
    description?: string | null
    rssUrl?: string | null
    contactEmail: string
    categoryId?: string | null
    category?: FriendLinkCategory | null
    status: FriendLinkStatus
    healthStatus?: FriendLinkHealthStatus | null
    isPinned: boolean
    isFeatured: boolean
    showRssFeed: boolean
    sortOrder: number
    lastCheckedAt?: string | null
}

interface FriendLinkApplicant {
    id: string
    name?: string | null
    email?: string | null
}

export interface FriendLinkApplication {
    id: string
    name: string
    url: string
    reciprocalUrl?: string | null
    contactEmail: string
    submittedIp?: string | null
    createdAt?: string | null
    reviewNote?: string | null
    categoryId?: string | null
    applicant?: FriendLinkApplicant | null
    status: FriendLinkApplicationStatus
}

interface PaginatedResponse<T> {
    data?: {
        items?: T[]
    }
}

interface ListResponse<T> {
    data?: T[]
}

type UseAdminFriendLinksPageReturn = ReturnType<typeof createUseAdminFriendLinksPage>

function createUseAdminFriendLinksPage() {
    const { t } = useI18n()
    const { formatDateTime } = useI18nDate()
    const { showErrorToast, showSuccessToast } = useRequestFeedback()
    const toast = useToast()
    const confirm = useConfirm()
    const tt = (key: string) => t(key as never)

    const loading = ref({
        links: false,
        categories: false,
        applications: false,
    })
    const saving = ref(false)

    const links = ref<FriendLinkItem[]>([])
    const categories = ref<FriendLinkCategory[]>([])
    const applications = ref<FriendLinkApplication[]>([])

    const linkDialogVisible = ref(false)
    const categoryDialogVisible = ref(false)
    const reviewDialogVisible = ref(false)

    const editingLink = ref<FriendLinkItem | null>(null)
    const editingCategory = ref<FriendLinkCategory | null>(null)
    const selectedApplication = ref<FriendLinkApplication | null>(null)

    const linkForm = ref({
        name: '',
        url: '',
        logo: '',
        description: '',
        rssUrl: '',
        contactEmail: '',
        categoryId: '',
        status: FriendLinkStatus.ACTIVE,
        isPinned: false,
        isFeatured: false,
        showRssFeed: false,
        sortOrder: 0,
    })

    const categoryForm = ref({
        name: '',
        slug: '',
        description: '',
        sortOrder: 0,
        isEnabled: true,
    })

    const reviewForm = ref({
        reviewNote: '',
        linkData: {
            categoryId: '',
            sortOrder: 0,
            isPinned: false,
            isFeatured: false,
        },
    })

    const linkStatusOptions = computed(() => [
        { label: tt('common.status.draft'), value: FriendLinkStatus.DRAFT },
        { label: tt('common.status.active'), value: FriendLinkStatus.ACTIVE },
        { label: tt('pages.admin.friend_links.statuses.inactive'), value: FriendLinkStatus.INACTIVE },
    ])

    const resetLinkForm = () => {
        Object.assign(linkForm.value, {
            name: '',
            url: '',
            logo: '',
            description: '',
            rssUrl: '',
            contactEmail: '',
            categoryId: '',
            status: FriendLinkStatus.ACTIVE,
            isPinned: false,
            isFeatured: false,
            showRssFeed: false,
            sortOrder: 0,
        })
    }

    const resetCategoryForm = () => {
        Object.assign(categoryForm.value, {
            name: '',
            slug: '',
            description: '',
            sortOrder: 0,
            isEnabled: true,
        })
    }

    // 语义色统一返回 caomei-ui 的 `tone` 词表（迁移方案 §6.2：`success→success`、`warning→warning`、
    // `error/danger→danger`、`secondary/contrast→neutral`、`info→primary`），供本页 `CaomeiTag` 直接消费；
    // 迁移前返回的是 PrimeVue `severity` 词表（`info` / `secondary` 两档为有损近似）。
    const getLinkStatusTone = (status: FriendLinkStatus) => {
        switch (status) {
            case FriendLinkStatus.ACTIVE:
                return 'success'
            case FriendLinkStatus.DRAFT:
                return 'primary'
            default:
                return 'neutral'
        }
    }

    const getHealthStatusTone = (status?: FriendLinkHealthStatus | null) => {
        switch (status) {
            case FriendLinkHealthStatus.HEALTHY:
                return 'success'
            case FriendLinkHealthStatus.UNREACHABLE:
                return 'danger'
            case FriendLinkHealthStatus.CHECKING:
                return 'warning'
            default:
                return 'neutral'
        }
    }

    const getApplicationStatusTone = (status: FriendLinkApplicationStatus) => {
        switch (status) {
            case FriendLinkApplicationStatus.APPROVED:
                return 'success'
            case FriendLinkApplicationStatus.REJECTED:
                return 'danger'
            case FriendLinkApplicationStatus.ARCHIVED:
                return 'neutral'
            default:
                return 'primary'
        }
    }

    const shouldSuggestReviewOrDisable = (item: FriendLinkItem) => item.status === FriendLinkStatus.ACTIVE && item.healthStatus === FriendLinkHealthStatus.UNREACHABLE

    const loadLinks = async () => {
        loading.value.links = true
        try {
            const response = await $fetch<PaginatedResponse<FriendLinkItem>>('/api/admin/friend-links', { query: { limit: 100 } })
            links.value = response.data?.items || []
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.load_links_failed' })
        } finally {
            loading.value.links = false
        }
    }

    const loadCategories = async () => {
        loading.value.categories = true
        try {
            const response = await $fetch<ListResponse<FriendLinkCategory>>('/api/admin/friend-link-categories')
            categories.value = response.data || []
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.load_categories_failed' })
        } finally {
            loading.value.categories = false
        }
    }

    const loadApplications = async () => {
        loading.value.applications = true
        try {
            const response = await $fetch<PaginatedResponse<FriendLinkApplication>>('/api/admin/friend-link-applications', { query: { limit: 100 } })
            applications.value = response.data?.items || []
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.load_applications_failed' })
        } finally {
            loading.value.applications = false
        }
    }

    const openLinkDialog = (item?: FriendLinkItem) => {
        editingLink.value = item || null
        resetLinkForm()

        if (item) {
            Object.assign(linkForm.value, {
                name: item.name,
                url: item.url,
                logo: item.logo || '',
                description: item.description || '',
                rssUrl: item.rssUrl || '',
                contactEmail: item.contactEmail || '',
                categoryId: item.categoryId || '',
                status: item.status,
                isPinned: item.isPinned,
                isFeatured: item.isFeatured,
                showRssFeed: item.showRssFeed,
                sortOrder: item.sortOrder,
            })
        }

        linkDialogVisible.value = true
    }

    const openCategoryDialog = (item?: FriendLinkCategory) => {
        editingCategory.value = item || null
        resetCategoryForm()

        if (item) {
            Object.assign(categoryForm.value, {
                name: item.name,
                slug: item.slug,
                description: item.description || '',
                sortOrder: item.sortOrder,
                isEnabled: item.isEnabled,
            })
        }

        categoryDialogVisible.value = true
    }

    const openReviewDialog = (item: FriendLinkApplication) => {
        selectedApplication.value = item
        Object.assign(reviewForm.value, {
            reviewNote: item.reviewNote || '',
            linkData: {
                categoryId: item.categoryId || '',
                sortOrder: 0,
                isPinned: false,
                isFeatured: false,
            },
        })
        reviewDialogVisible.value = true
    }

    const saveLink = async () => {
        const validation = friendLinkSchema.safeParse(linkForm.value)

        if (!validation.success) {
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: validation.error.issues[0]?.message || tt('pages.admin.friend_links.messages.save_failed'),
                duration: 3000,
            })
            return
        }

        saving.value = true
        try {
            const url = editingLink.value ? `/api/admin/friend-links/${editingLink.value.id}` : '/api/admin/friend-links'
            const method = editingLink.value ? 'PUT' : 'POST'
            await $fetch(url, { method, body: validation.data })

            showSuccessToast(editingLink.value ? 'pages.admin.friend_links.messages.update_success' : 'pages.admin.friend_links.messages.create_success')

            linkDialogVisible.value = false
            await loadLinks()
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.save_failed' })
        } finally {
            saving.value = false
        }
    }

    const saveCategory = async () => {
        saving.value = true
        try {
            const url = editingCategory.value ? `/api/admin/friend-link-categories/${editingCategory.value.id}` : '/api/admin/friend-link-categories'
            const method = editingCategory.value ? 'PUT' : 'POST'
            await $fetch(url, { method, body: categoryForm.value })

            showSuccessToast(editingCategory.value ? 'pages.admin.friend_links.messages.update_category_success' : 'pages.admin.friend_links.messages.create_category_success')

            categoryDialogVisible.value = false
            await Promise.all([loadCategories(), loadLinks()])
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.save_category_failed' })
        } finally {
            saving.value = false
        }
    }

    const submitReview = async (status: 'approved' | 'rejected') => {
        if (!selectedApplication.value) {
            return
        }

        saving.value = true
        try {
            await $fetch(`/api/admin/friend-link-applications/${selectedApplication.value.id}/review`, {
                method: 'PUT',
                body: {
                    status,
                    reviewNote: reviewForm.value.reviewNote,
                    linkData: reviewForm.value.linkData,
                },
            })

            showSuccessToast('pages.admin.friend_links.messages.review_success')
            reviewDialogVisible.value = false
            await Promise.all([loadApplications(), loadLinks()])
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.review_failed' })
        } finally {
            saving.value = false
        }
    }

    const disableLink = async (item: FriendLinkItem) => {
        try {
            await $fetch(`/api/admin/friend-links/${item.id}`, {
                method: 'PUT',
                body: {
                    status: FriendLinkStatus.INACTIVE,
                },
            })

            showSuccessToast('pages.admin.friend_links.messages.disable_link_success')
            await loadLinks()
        } catch (error) {
            showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.disable_link_failed' })
        }
    }

    const confirmReviewOrDisable = (item: FriendLinkItem) => {
        void confirm.confirm({
            title: tt('pages.admin.friend_links.review_or_disable_title'),
            description: tt('pages.admin.friend_links.messages.review_or_disable_confirm'),
            confirmLabel: tt('pages.admin.friend_links.disable_now'),
            cancelLabel: tt('pages.admin.friend_links.open_site_recheck'),
            tone: 'neutral',
        }).then((confirmed) => {
            if (confirmed) {
                void disableLink(item)
                return
            }

            window.open(item.url, '_blank', 'noopener,noreferrer')
        })
    }

    const confirmDeleteLink = (item: FriendLinkItem) => {
        void confirm.confirm({
            title: t('common.confirm_delete'),
            description: tt('pages.admin.friend_links.messages.delete_link_confirm'),
            confirmLabel: t('common.delete'),
            cancelLabel: t('common.cancel'),
            tone: 'danger',
        }).then((confirmed) => {
            if (!confirmed) {
                return
            }

            void (async () => {
                try {
                    await $fetch(`/api/admin/friend-links/${item.id}`, { method: 'DELETE' })
                    showSuccessToast('pages.admin.friend_links.messages.delete_link_success')
                    await loadLinks()
                } catch (error) {
                    showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.delete_link_failed' })
                }
            })()
        })
    }

    const confirmDeleteCategory = (item: FriendLinkCategory) => {
        void confirm.confirm({
            title: t('common.confirm_delete'),
            description: tt('pages.admin.friend_links.messages.delete_category_confirm'),
            confirmLabel: t('common.delete'),
            cancelLabel: t('common.cancel'),
            tone: 'danger',
        }).then((confirmed) => {
            if (!confirmed) {
                return
            }

            void (async () => {
                try {
                    await $fetch(`/api/admin/friend-link-categories/${item.id}`, { method: 'DELETE' })
                    showSuccessToast('pages.admin.friend_links.messages.delete_category_success')
                    await Promise.all([loadCategories(), loadLinks()])
                } catch (error) {
                    showErrorToast(error, { fallbackKey: 'pages.admin.friend_links.messages.delete_category_failed' })
                }
            })()
        })
    }

    onMounted(async () => {
        await Promise.all([loadLinks(), loadCategories(), loadApplications()])
    })

    return {
        tt,
        loading,
        saving,
        links,
        categories,
        applications,
        linkDialogVisible,
        categoryDialogVisible,
        reviewDialogVisible,
        editingLink,
        editingCategory,
        selectedApplication,
        linkForm,
        categoryForm,
        reviewForm,
        linkStatusOptions,
        getLinkStatusTone,
        getHealthStatusTone,
        getApplicationStatusTone,
        formatDateTime,
        shouldSuggestReviewOrDisable,
        loadLinks,
        openLinkDialog,
        saveLink,
        confirmDeleteLink,
        openCategoryDialog,
        saveCategory,
        confirmDeleteCategory,
        openReviewDialog,
        submitReview,
        confirmReviewOrDisable,
    }
}

export function useAdminFriendLinksPage(...args: Parameters<typeof createUseAdminFriendLinksPage>): UseAdminFriendLinksPageReturn {
    return createUseAdminFriendLinksPage(...args)
}

