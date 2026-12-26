<template>
    <div v-if="shouldShowFeedbackEntry" class="feedback-entry-button">
        <CaomeiButton
            variant="secondary"
            rounded
            class="feedback-entry-button__action"
            :aria-label="$t('common.feedback')"
            @click="openFeedbackEntry"
        >
            <template #icon>
                <CircleHelp :size="16" />
            </template>
            {{ $t('common.feedback') }}
        </CaomeiButton>
    </div>
</template>

<script setup lang="ts">
import { CircleHelp } from '@lucide/vue'

const { openFeedbackEntry, shouldShowFeedbackEntry } = useFeedbackEntry()
</script>

<style lang="scss" scoped>
.feedback-entry-button {
    position: fixed;
    left: calc(1rem + env(safe-area-inset-left));
    bottom: calc(1rem + env(safe-area-inset-bottom));
    z-index: 90;
    pointer-events: none;

    /* caomei-ui 1.4.0：Button 为 fragment root，父级 scoped 选择器需 `:deep()`。 */
    :deep(.feedback-entry-button__action) {
        pointer-events: auto;
        box-shadow: 0 18px 36px rgb(15 23 42 / 0.12);
        backdrop-filter: blur(12px);
        border-width: 1px;
        min-width: 2.75rem;
        min-height: 2.75rem;
    }
}

@media (width <= 768px) {
    .feedback-entry-button {
        left: calc(0.75rem + env(safe-area-inset-left));
        bottom: calc(0.75rem + env(safe-area-inset-bottom));

        &__action {
            :deep(.caomei-button__content) {
                display: none;
            }
        }
    }
}
</style>
