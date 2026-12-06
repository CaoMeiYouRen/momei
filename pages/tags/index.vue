<template>
    <div class="tags-index">
        <header class="tags-index__header">
            <h1 class="tags-index__title">
                {{ $t('common.tags') }}
            </h1>
            <p class="tags-index__subtitle">
                {{ $t('pages.posts.total_tags', {count: total}) }}
            </p>
        </header>

        <div v-if="pending" class="tags-index__list">
            <CaomeiSkeleton
                v-for="i in 20"
                :key="i"
                width="6rem"
                height="2rem"
                class="tags-index__skeleton"
            />
        </div>

        <div v-else-if="error" class="tags-index__error">
            <CaomeiMessage tone="danger">
                {{ error.message }}
            </CaomeiMessage>
        </div>

        <div v-else class="tags-index__cloud">
            <NuxtLink
                v-for="tag in tags"
                :key="tag.id"
                :to="localePath(`/tags/${tag.slug}`)"
                class="tag-cloud-item"
                :style="{fontSize: getTagWeight(tag.postCount)}"
            >
                <div class="tag-cloud-item__inner">
                    #{{ tag.name }}
                    <span class="tag-cloud-item__count">{{ tag.postCount || 0 }}</span>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { ApiResponse } from '@/types/api'
import type { Tag } from '@/types/tag'

interface TagListData {
    items: Tag[]
    total: number
}

const { t } = useI18n()
const localePath = useLocalePath()

const { data, pending, error } = await useAppFetch<ApiResponse<TagListData>>('/api/tags', {
    query: {
        limit: 200, // Fetch top 200 popular tags
        orderBy: 'postCount',
        order: 'DESC',
    },
})

const tags = computed(() => {
    // Keep the order from backend (popular first)
    return data.value?.data?.items || []
})
const total = computed(() => data.value?.data?.total || 0)

const maxCount = computed(() => {
    if (!tags.value.length) return 1
    return Math.max(...tags.value.map((tag) => tag.postCount || 0))
})

const getTagWeight = (count = 0) => {
    const min = 0.875
    const max = 2.5
    if (maxCount.value <= 1) return `${min}rem`
    const size = min + (count / maxCount.value) * (max - min)
    return `${size}rem`
}

usePageSeo({
    type: 'collection',
    title: () => t('common.tags'),
    description: () => t('pages.tags_index.meta.description', { count: total.value }),
})
</script>

<style lang="scss" scoped>
.tags-index {
    max-width: 72rem;
    margin: 0 auto;
    padding: 3rem 1rem;

    &__header {
        margin-bottom: 4rem;
        text-align: center;
    }

    &__title {
        font-size: var(--m-font-size-4xl);
        font-weight: 800;
        margin-bottom: 0.5rem;
    }

    &__subtitle {
        color: var(--caomei-color-text-muted);
    }

    &__cloud {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        gap: 1.5rem 2rem;
    }

    &__list {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        justify-content: center;
    }

    &__skeleton {
        border-radius: 0.5rem;
    }
}

.tag-cloud-item {
    text-decoration: none;
    color: var(--caomei-color-text);
    transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0.85;

    &:hover {
        opacity: 1;
        color: var(--caomei-color-primary);
        transform: scale(1.1);

        .tag-cloud-item__count {
            background-color: var(--caomei-color-primary);
            color: white;
        }
    }

    &__inner {
        display: flex;
        align-items: flex-start;
        gap: 0.25rem;
    }

    &__count {
        font-size: var(--m-font-size-xs);
        padding: 0.125rem 0.375rem;
        background-color: var(--m-surface-200);
        border-radius: 1rem;
        color: var(--caomei-color-text-muted);
        font-weight: 500;
        transition: inherit;
        line-height: 1;
        vertical-align: super;
    }
}
</style>
