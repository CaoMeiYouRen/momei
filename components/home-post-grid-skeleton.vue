<template>
    <div class="posts-grid" aria-hidden="true">
        <div
            v-for="i in count"
            :key="i"
            class="post-card-skeleton"
        >
            <div class="post-card-skeleton__cover" />
            <div class="post-card-skeleton__content">
                <CaomeiSkeleton
                    width="85%"
                    height="1.5rem"
                    class="mb-2"
                />
                <CaomeiSkeleton
                    width="60%"
                    height="1rem"
                    class="mb-2"
                />
                <CaomeiSkeleton width="40%" height="1rem" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ count?: number }>(), {
    count: 3,
})
</script>

<style scoped lang="scss">
.post-card-skeleton {
    overflow: hidden;
    border: 1px solid var(--m-surface-200);
    border-radius: $border-radius-lg;
    background: var(--m-surface-0);

    &__cover {
        aspect-ratio: 16 / 9;
        background: var(--m-surface-100);
    }

    &__content {
        padding: $spacing-md;
    }
}
</style>
