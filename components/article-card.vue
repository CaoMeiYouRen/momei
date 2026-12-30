<template>
    <article
        class="article-card"
        :class="{'article-card--horizontal': layout === 'horizontal'}"
    >
        <NuxtLink
            v-if="post.coverImage"
            :to="postPath"
            class="article-card__cover"
            :aria-label="post.title"
        >
            <img
                :src="post.coverImage"
                :alt="post.title"
                width="640"
                height="360"
                :loading="priority ? 'eager' : 'lazy'"
                :fetchpriority="priority ? 'high' : 'low'"
                decoding="async"
            >
        </NuxtLink>
        <div class="article-card__content">
            <NuxtLink :to="postPath" class="article-card__main-link">
                <div v-if="post.isPinned" class="article-card__status-row">
                    <span class="article-card__badge">
                        <Pin :size="12" />
                        {{ $t('common.pinned') }}
                    </span>
                </div>

                <h2 class="article-card__title">
                    {{ post.title }}
                </h2>

                <div class="article-card__meta">
                    <span v-if="post.author" class="article-card__meta-item">
                        <User :size="14" />
                        {{ post.author.name }}
                    </span>
                    <span v-if="post.publishedAt" class="article-card__meta-item">
                        <CalendarIcon :size="14" />
                        {{ formatDate(post.publishedAt) }}
                    </span>
                    <span class="article-card__meta-item">
                        <Eye :size="14" />
                        {{ post.views }}
                    </span>
                    <span v-if="post.metadata?.audio?.url" class="article-card__meta-item article-card__meta-item--podcast">
                        <Headphones :size="14" />
                        {{ $t('common.podcast') }}
                    </span>
                </div>

                <p class="article-card__summary" :title="post.summary || ''">
                    {{ formattedSummary }}
                </p>
            </NuxtLink>

            <div class="article-card__footer">
                <div class="article-card__taxonomy" @click.stop>
                    <NuxtLink
                        v-if="post.category"
                        :to="localePath(`/categories/${post.category.slug}`)"
                        class="article-card__category"
                    >
                        <span class="article-card__category-pill">
                            {{ post.category.name }}
                        </span>
                    </NuxtLink>
                    <div v-if="post.tags && post.tags.length > 0" class="article-card__tags">
                        <NuxtLink
                            v-for="tag in post.tags.slice(0, 2)"
                            :key="tag.id"
                            :to="localePath(`/tags/${tag.slug}`)"
                            class="article-card__tag"
                        >
                            #{{ tag.name }}
                        </NuxtLink>
                    </div>
                </div>
                <NuxtLink
                    :to="postPath"
                    class="article-card__read-more"
                >
                    {{ $t('common.read_more') }}<span class="article-card__read-more-context">: {{ post.title }}</span>
                    <ArrowRight :size="14" />
                </NuxtLink>
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import { ArrowRight, Calendar as CalendarIcon, Eye, Headphones, Pin, User } from '@lucide/vue'
import type { Post } from '@/types/post'
import { formatDate } from '@/utils/shared/date'

const props = withDefaults(defineProps<{
    post: Post
    layout?: 'vertical' | 'horizontal'
    priority?: boolean
}>(), {
    layout: 'vertical',
    priority: false,
})

const localePath = useLocalePath()

const formattedSummary = computed(() => {
    const summary = props.post.summary || ''
    return summary.length > 200 ? summary.substring(0, 200) + '...' : summary
})

const postPath = computed(() => localePath(`/posts/${props.post.slug || props.post.id}`))
</script>

<style lang="scss" scoped>
@use "@/styles/variables" as *;
@use "@/styles/mixins" as *;

.article-card {
    @include card-base(0);
    @include hover-lift;

    overflow: hidden;

    &__cover {
        display: block;
        aspect-ratio: 16 / 9;
        overflow: hidden;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform $transition-base;
        }
    }

    &:hover {
        .article-card__cover img {
            transform: scale(1.05);
        }
    }

    &__content {
        padding: $spacing-md;
    }

    &__main-link {
        display: block;
        color: inherit;
        text-decoration: none;

        &:hover,
        &:focus-visible {
            .article-card__title {
                color: var(--m-accent-text);
            }
        }
    }

    &__title {
        font-size: var(--m-font-size-xl);
        font-weight: 700;
        color: var(--caomei-color-text);
        margin-bottom: $spacing-sm;
        transition: color $transition-fast;

        @include text-ellipsis-multiline(2);
    }

    &__status-row {
        display: flex;
        align-items: center;
        margin-bottom: $spacing-sm;
    }

    &__badge {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.25rem 0.625rem;
        border-radius: 999px;
        background: var(--m-primary-50);
        border: 1px solid var(--m-primary-200);
        color: var(--m-primary-700);
        font-size: var(--m-font-size-xs);
        font-weight: 700;
        line-height: 1;

        :global(.dark) & {
            background: color-mix(in srgb, var(--m-primary-500) 16%, transparent);
            border-color: color-mix(in srgb, var(--m-primary-300) 30%, transparent);
            color: var(--m-primary-100);
        }
    }

    &__meta {
        display: flex;
        flex-wrap: wrap;
        gap: $spacing-sm 1.25rem;
        align-items: center;
        font-size: var(--m-font-size-sm);
        color: var(--caomei-color-text-muted);
        margin-bottom: 0.75rem;

        &-item {
            display: flex;
            align-items: center;
            gap: $spacing-xs;
            white-space: nowrap;
        }
    }

    &__summary {
        color: var(--caomei-color-text-muted);
        margin-bottom: $spacing-md;

        @include text-ellipsis-multiline(5);
    }

    &__footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
    }

    &__taxonomy {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-wrap: wrap;
    }

    &__category {
        display: inline-flex;
        text-decoration: none;
        transition: transform $transition-fast;
        white-space: nowrap;

        &:hover {
            transform: translateY(-1px);
        }
    }

    &__category-pill {
        display: inline-flex;
        align-items: center;
        padding: 0.25rem 0.625rem;
        border-radius: 999px;
        background: var(--m-surface-100);
        color: var(--caomei-color-text);
        font-size: var(--m-font-size-xs);
        font-weight: 600;
        line-height: 1.2;

        :global(.dark) & {
            background: color-mix(in srgb, var(--m-surface-700) 78%, transparent);
        }
    }

    &__tags {
        display: flex;
        gap: $spacing-sm;
    }

    &__tag {
        font-size: var(--m-font-size-xs);
        color: var(--caomei-color-text-muted);
        text-decoration: none;
        transition: color $transition-fast;

        &:hover {
            color: var(--m-accent-text);
        }
    }

    &__read-more {
        display: inline-flex;
        align-items: center;
        gap: $spacing-xs;
        color: var(--m-accent-text);
        font-size: var(--m-font-size-sm);
        font-weight: 600;
        text-decoration: none;

        &:hover,
        &:focus-visible {
            text-decoration: underline;
        }
    }

    &__read-more-context {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
    }

    // Horizontal layout modifier
    &--horizontal {
        display: flex;
        flex-direction: row;

        .article-card__cover {
            width: 300px;
            flex-shrink: 0;
            aspect-ratio: auto; // Reset aspect ratio
            height: auto;
        }

        .article-card__content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        // Responsive adjustments for mobile
        @include respond-to("md") {
            // Keep horizontal
        }

        @media (width <= 768px) {
            flex-direction: column;

            .article-card__cover {
                width: 100%;
                aspect-ratio: 16 / 9;
            }
        }
    }
}
</style>
