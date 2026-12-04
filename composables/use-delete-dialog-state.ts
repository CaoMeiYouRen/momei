import { ref } from 'vue'

type UseDeleteDialogStateReturn<T> = ReturnType<typeof createUseDeleteDialogState<T>>

function createUseDeleteDialogState<T>() {
    const visible = ref(false)
    const item = ref<T | null>(null)

    const openDeleteDialog = (nextItem: T) => {
        item.value = nextItem
        visible.value = true
    }

    const closeDeleteDialog = () => {
        visible.value = false
    }

    const resetDeleteDialog = () => {
        item.value = null
        closeDeleteDialog()
    }

    return {
        visible,
        item,
        openDeleteDialog,
        closeDeleteDialog,
        resetDeleteDialog,
    }
}

export function useDeleteDialogState<T>(...args: Parameters<typeof createUseDeleteDialogState<T>>): UseDeleteDialogStateReturn<T> {
    return createUseDeleteDialogState<T>(...args)
}

