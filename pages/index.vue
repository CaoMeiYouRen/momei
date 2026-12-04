<template>
    <div class="home-page">
        <!-- Hero Section -->
        <!-- <section class="hero">
            <div class="container">
                <div class="hero__content">
                    <h1 class="hero__title">
                        {{ $t('home.hero.title') }}
                    </h1>
                    <p class="hero__subtitle">
                        {{ $t('home.hero.subtitle') }}
                    </p>
                    <div class="hero__actions">
                        <NuxtLink :to="localePath('/posts')" class="btn btn--primary">
                            {{ $t('home.hero.cta') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/about')" class="btn btn--outline">
                            {{ $t('common.about') }}
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </section> -->

        <!-- Latest Posts Section -->
        <section class="latest-posts section">
            <div class="container">
                <div class="section__header">
                    <h2 class="section__title">
                        {{ $t('home.latest_posts.title') }}
                    </h2>
                    <NuxtLink :to="localePath('/posts')" class="link-more">
                        {{ $t('common.view_all') }} &rarr;
                    </NuxtLink>
                </div>

                <div
                    v-if="!isHydrated"
                    class="posts-grid"
                    aria-hidden="true"
                />

                <div v-else-if="latestPending" class="posts-grid">
                    <div
                        v-for="i in 3"
                        :key="i"
                        class="post-card-skeleton"
                    >
                        <CaomeiSkeleton height="200px" class="mb-4" />
                        <CaomeiSkeleton
                            width="60%"
                            height="1.5rem"
                            class="mb-2"
                        />
                        <CaomeiSkeleton width="40%" height="1rem" />
                    </div>
                </div>

                <div v-else-if="latestError" class="error-state">
                    <p>{{ $t('common.error_loading') }}</p>
                </div>

                <div v-else class="posts-grid">
                    <ArticleCard
                        v-for="(post, index) in latestPosts"
                        :key="post.id"
                        :post="post"
                        :priority="index < 2"
                    />
                </div>
            </div>
        </section>

        <div
            ref="secondarySectionsTrigger"
            class="home-page__deferred-trigger"
            aria-hidden="true"
        />

        <section v-if="shouldHydrateSecondarySections && (recentHotPending || recentHotError || recentHotPosts.length > 0)" class="recent-hot-posts section">
            <div class="container">
                <div class="section__header">
                    <h2 class="section__title">
                        {{ $t('home.recent_hot_posts.title') }}
                    </h2>
                    <NuxtLink :to="localePath('/posts')" class="link-more">
                        {{ $t('common.view_all') }} &rarr;
                    </NuxtLink>
                </div>

                <div v-if="recentHotPending" class="posts-grid">
                    <div
                        v-for="i in 3"
                        :key="`recent-hot-${i}`"
                        class="post-card-skeleton"
                    >
                        <CaomeiSkeleton height="200px" class="mb-4" />
                        <CaomeiSkeleton
                            width="60%"
                            height="1.5rem"
                            class="mb-2"
                        />
                        <CaomeiSkeleton width="40%" height="1rem" />
                    </div>
                </div>

                <div v-else-if="recentHotError" class="error-state">
                    <p>{{ $t('common.error_loading') }}</p>
                </div>

                <div v-else class="posts-grid">
                    <ArticleCard
                        v-for="(post, index) in recentHotPosts"
                        :key="post.id"
                        :post="post"
                        :priority="index === 0"
                    />
                </div>
            </div>
        </section>

        <section v-if="shouldHydrateSecondarySections && (popularPending || popularError || popularPosts.length > 0)" class="popular-posts section">
            <div class="container">
                <div class="section__header">
                    <h2 class="section__title">
                        {{ $t('home.popular_posts.title') }}
                    </h2>
                    <NuxtLink :to="localePath('/posts')" class="link-more">
                        {{ $t('common.view_all') }} &rarr;
                    </NuxtLink>
                </div>

                <div v-if="popularPending" class="posts-grid">
                    <div
                        v-for="i in 3"
                        :key="`popular-${i}`"
                        class="post-card-skeleton"
                    >
                        <CaomeiSkeleton height="200px" class="mb-4" />
                        <CaomeiSkeleton
                            width="60%"
                            height="1.5rem"
                            class="mb-2"
                        />
                        <CaomeiSkeleton width="40%" height="1rem" />
                    </div>
                </div>

                <div v-else-if="popularError" class="error-state">
                    <p>{{ $t('common.error_loading') }}</p>
                </div>

                <div v-else class="posts-grid">
                    <ArticleCard
                        v-for="(post, index) in popularPosts"
                        :key="post.id"
                        :post="post"
                        :priority="index === 0"
                    />
                </div>
            </div>
        </section>

        <section v-if="shouldHydrateSecondarySections && (externalFeedPending || externalFeedError || externalFeedItems.length > 0)" class="external-feed section">
            <div class="container">
                <LazyHomeExternalFeedPanel
                    :items="externalFeedItems"
                    :pending="externalFeedPending"
                    :has-error="Boolean(externalFeedError)"
                    :stale="externalFeedStale"
                    :degraded="externalFeedDegraded"
                />
            </div>
        </section>

        <!-- Newsletter Section -->
        <section class="newsletter section">
            <div class="container flex justify-center">
                <LazySubscriberForm
                    v-if="shouldHydrateSecondarySections"
                    class="max-w-4xl w-full"
                />
                <div
                    v-else
                    class="newsletter__placeholder"
                    aria-hidden="true"
                />
            </div>
        </section>

        <!-- About Preview Section -->
        <section class="about-preview section">
            <div class="container">
                <div class="about-content">
                    <div class="about-text">
                        <h2 class="section__title">
                            {{ $t('common.about') }} {{ $t('app.name') }}
                        </h2>
                        <p>{{ $t('home.about.description') }}</p>
                        <NuxtLink :to="localePath('/about')" class="btn btn--text">
                            {{ $t('common.about') }} &rarr;
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import type { ApiResponse } from '@/types/api'
import type { ExternalFeedHomePayload } from '@/types/external-feed'
import type { PostListData } from '@/types/post'

const localePath = useLocalePath()
const { t } = useI18n()
const config = useRuntimeConfig()
const { runWhenIdle } = useClientEffectGuard()
const secondarySectionsTrigger = useTemplateRef<HTMLElement>('secondarySectionsTrigger')
const shouldHydrateSecondarySections = ref(import.meta.test || import.meta.env.MODE === 'test')
const isHydrated = ref(false)
let secondarySectionsObserver: IntersectionObserver | null = null

const revealSecondarySections = () => {
    shouldHydrateSecondarySections.value = true
}

usePageSeo({
    type: 'website',
    title: () => t('home.meta.title'),
    description: () => t('home.meta.description'),
})

/**
 * 首页聚合端点 /api/posts/home 返回：
 * - items: 最新文章（CSR 渲染，避免 SSR 阻塞；
 *   见 wisdom.md 2026-09-03 与 docs/plan/todo.md 待排期）
 * - popular: 全站热门（延迟渲染）
 * - hot: 近期热门（延迟渲染）
 */
interface HomePostsPayload {
    items: PostListData['items']
    popular: PostListData['items']
    hot: PostListData['items']
}

// 首页 latest 区段改为客户端渲染（lazy + server:false）：
// 1) 跳过 SSR 顶层 await，避免 Vercel 函数冷启动 / 跨实例缓存失效导致 4-10s 阻塞；
// 2) 失败兜底：homeData.value undefined 时由现有骨架屏块渲染，
//    `homeData.value?.data?.items || []` 链保护；
// 3) SEO 影响：搜索引擎首屏 HTML 不含文章列表，靠 ISR/sitemap/详情页承载，
//    已在 wisdom.md 2026-09-03 记录并排到下一阶段重新评估 SSR 可行性。
const {
    data: homeData,
    pending: latestPending,
    error: latestError,
} = useAppFetch<ApiResponse<HomePostsPayload>>('/api/posts/home', {
    lazy: true,
    server: false,
})

const latestPosts = computed(() => homeData.value?.data?.items || [])
const popularPosts = computed(() => homeData.value?.data?.popular || [])
const recentHotPosts = computed(() => homeData.value?.data?.hot || [])

const popularPending = ref(true)
const popularError = ref<unknown>(null)
const recentHotPending = ref(true)
const recentHotError = ref<unknown>(null)

const {
    data: externalFeedData,
    pending: externalFeedPending,
    error: externalFeedError,
    execute: loadExternalFeed,
} = useAppFetch<ApiResponse<ExternalFeedHomePayload>>('/api/external-feed/home', {
    server: false,
    lazy: true,
    immediate: false,
})

watch(shouldHydrateSecondarySections, (ready) => {
    if (!ready) {
        return
    }

    // 数据已在 SSR 阶段通过 /api/posts/home 获取，标记为就绪
    popularPending.value = false
    recentHotPending.value = false
    void loadExternalFeed?.()
}, { immediate: true })

onMounted(() => {
    isHydrated.value = true

    if (shouldHydrateSecondarySections.value) {
        return
    }

    runWhenIdle(revealSecondarySections, {
        timeout: 5000,
        fallbackDelay: 2200,
    })

    if (!('IntersectionObserver' in window) || !secondarySectionsTrigger.value) {
        return
    }

    secondarySectionsObserver = new window.IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
            revealSecondarySections()
            secondarySectionsObserver?.disconnect()
            secondarySectionsObserver = null
        }
    }, {
        rootMargin: '240px 0px',
    })

    secondarySectionsObserver.observe(secondarySectionsTrigger.value)
})

onBeforeUnmount(() => {
    secondarySectionsObserver?.disconnect()
    secondarySectionsObserver = null
})

const externalFeedItems = computed(() => externalFeedData.value?.data?.items || [])
const externalFeedStale = computed(() => Boolean(externalFeedData.value?.data?.stale))
const externalFeedDegraded = computed(() => Boolean(externalFeedData.value?.data?.degraded))
</script>

<style lang="scss" scoped>
@use "@/styles/variables" as *;
@use "@/styles/mixins" as *;

.home-page {
  display: flex;
  flex-direction: column;
  gap: $spacing-xl;
  padding-bottom: $spacing-xl;

  &__deferred-trigger {
    height: 1px;
    margin-top: -1px;
  }
}

.hero {
  background: linear-gradient(135deg, var(--m-primary-50) 0%, var(--m-surface-0) 100%);
  padding: $spacing-xl * 1.5 0;
  text-align: center;

  :global(.dark) & {
    background: linear-gradient(135deg, var(--m-primary-900) 0%, var(--m-surface-900) 100%);
  }

  &__title {
    font-size: 3.5rem;
    font-weight: 800;
    margin-bottom: $spacing-lg;
    background: linear-gradient(to right, var(--m-primary-600), var(--m-primary-400));
    background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1.2;

    @include respond-below("md") {
      font-size: 2.5rem;
    }
  }

  &__subtitle {
    font-size: var(--m-font-size-xl);
    color: var(--caomei-color-text-muted);
    margin-bottom: $spacing-lg;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }

  &__actions {
    display: flex;
    gap: $spacing-md;
    justify-content: center;
  }
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: $spacing-xl;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: $spacing-sm $spacing-lg;
  border-radius: $border-radius-md;
  font-weight: 600;
  transition: $transition-base;
  text-decoration: none;

  &--primary {
    background-color: var(--m-primary-600);
    color: white;

    &:hover {
      background-color: var(--m-primary-700);
    }
  }

  &--outline {
    border: 2px solid var(--m-primary-600);
    color: var(--m-primary-600);

    &:hover {
      background-color: var(--m-primary-50);
    }

    :global(.dark) &:hover {
      background-color: var(--m-primary-900);
    }
  }

  &--text {
    padding: 0;
    color: var(--m-primary-600);

    &:hover {
      text-decoration: underline;
    }
  }
}

.link-more {
  color: var(--m-primary-600);
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.newsletter {
  &__placeholder {
    width: min(100%, 56rem);
    min-height: 13rem;
    border-radius: $border-radius-lg;
    background: linear-gradient(135deg, var(--m-surface-100) 0%, var(--m-surface-0) 100%);
  }
}

.about-preview {
  background-color: var(--m-surface-50);
  padding: $spacing-xl * 2 0;
  border-radius: $border-radius-lg;

  :global(.dark) & {
    background-color: var(--m-surface-800);
  }

  .about-text {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;

    p {
      font-size: var(--m-font-size-lg);
      color: var(--caomei-color-text-muted);
      margin-bottom: $spacing-lg;
      line-height: 1.7;
    }
  }
}
</style>
