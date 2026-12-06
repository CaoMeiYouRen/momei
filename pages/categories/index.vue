<template>
    <div class="categories-index">
        <header class="categories-index__header">
            <h1 class="categories-index__title">
                {{ $t('common.category') }}
            </h1>
            <p class="categories-index__subtitle">
                {{ $t('pages.posts.total_categories', {count: total}) }}
            </p>
        </header>

        <div v-if="pending" class="categories-index__grid">
            <CaomeiSkeleton
                v-for="i in 6"
                :key="i"
                height="8rem"
                class="categories-index__skeleton"
            />
        </div>

        <div v-else-if="error" class="categories-index__error">
            <CaomeiMessage tone="danger">
                {{ error.message }}
            </CaomeiMessage>
        </div>

        <div v-else class="categories-index__grid">
            <NuxtLink
                v-for="category in categories"
                :key="category.id"
                :to="localePath(`/categories/${category.slug}`)"
                class="category-card"
            >
                <div class="category-card__content">
                    <h2 class="category-card__name">
                        {{ category.name }}
                    </h2>
                    <p v-if="category.description" class="category-card__description">
                        {{ category.description }}
                    </p>
                </div>
                <div class="category-card__footer">
                    <File :size="14" />
                    <span>{{ $t('pages.posts.article_count', {count: category.postCount || 0}) }}</span>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
import { File } from '@lucide/vue'
import type { ApiResponse } from '@/types/api'
import type { Category } from '@/types/category'

interface CategoryListData {
    items: Category[]
    total: number
}

const { t } = useI18n()
const localePath = useLocalePath()

const { data, pending, error } = await useAppFetch<ApiResponse<CategoryListData>>('/api/categories', {
    query: {
        limit: 100, // Show all
        orderBy: 'postCount',
        order: 'DESC',
    },
})

const categories = computed(() => data.value?.data?.items || [])
const total = computed(() => data.value?.data?.total || 0)

usePageSeo({
    type: 'collection',
    title: () => t('common.category'),
    description: () => t('pages.categories_index.meta.description', { count: total.value }),
})
</script>

<style lang="scss" scoped>
.categories-index {
    max-width: 72rem;
    margin: 0 auto;
    padding: 3rem 1rem;

    &__header {
        margin-bottom: 3rem;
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

    &__grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
        gap: 1.5rem;
    }

    &__skeleton {
        border-radius: 1rem;
    }
}

.category-card {
    display: flex;
    flex-direction: column;
    background-color: var(--caomei-color-bg);
    border-radius: 1rem;
    padding: 1.5rem;
    text-decoration: none;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    height: 100%;

    &:hover {
        transform: translateY(-4px);
        border-color: var(--caomei-color-primary);
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);

        .category-card__name {
            color: var(--caomei-color-primary);
        }
    }

    &__content {
        flex: 1;
        margin-bottom: 1rem;
    }

    &__name {
        font-size: var(--m-font-size-xl);
        font-weight: 700;
        color: var(--caomei-color-text);
        margin-bottom: 0.5rem;
        transition: color 0.2s;
    }

    &__description {
        font-size: var(--m-font-size-sm);
        color: var(--caomei-color-text-muted);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    &__footer {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: var(--m-font-size-xs);
        color: var(--caomei-color-text-muted);
    }
}
</style>
