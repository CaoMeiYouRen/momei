<template>
    <div class="layout-default">
        <AppHeader />
        <main class="layout-default__main">
            <slot />
        </main>
        <AppFooter />
        <FeedbackEntryButton />
        <LazyAppSearch v-if="isSearchReady" />
        <ClientOnly>
            <template v-if="shouldMountEffects">
                <LazyCanvasNestEffect />
                <LazyLive2dWidget />
            </template>
        </ClientOnly>
    </div>
</template>

<script setup lang="ts">
const { isSearchReady } = useSearch()
const { runWhenIdle } = useClientEffectGuard()
const shouldMountEffects = ref(import.meta.test || import.meta.env.MODE === 'test')

onMounted(() => {
    if (shouldMountEffects.value) {
        return
    }

    runWhenIdle(() => {
        shouldMountEffects.value = true
    }, {
        timeout: 6000,
        fallbackDelay: 1800,
    })
})
</script>

<style lang="scss" scoped>
@use "@/styles/variables" as *;
@use "@/styles/mixins" as *;

.layout-default {
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    background-color: var(--m-surface-ground);

    &__main {
        @include page-container(1440px);

        flex: 1;
        padding-top: $spacing-md;
        padding-bottom: $spacing-xl;
        display: flex;
        flex-direction: column;

        /*
          整页容器是 flex 列，子页根节点普遍用 `margin: 0 auto` + `max-width` 居中；
          flex 项的自动外边距会吞掉剩余空间、退化为「按内容收缩」，列表页因此塌成一列。
          这里统一让页面根节点先占满列宽，再由自身 max-width / margin 居中。
        */
        > :deep(*) {
            width: 100%;
            min-width: 0;
        }
    }
}
</style>
