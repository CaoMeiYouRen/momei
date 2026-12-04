import { useConfirm } from 'caomei-ui'
import { onBeforeUnmount, onMounted, toValue, type MaybeRefOrGetter } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'

interface UseUnsavedChangesGuardOptions {
    isDirty: MaybeRefOrGetter<boolean>
    message: MaybeRefOrGetter<string>
    enabled?: MaybeRefOrGetter<boolean>
}

type UseUnsavedChangesGuardReturn = ReturnType<typeof createUseUnsavedChangesGuard>

function createUseUnsavedChangesGuard(options: UseUnsavedChangesGuardOptions) {
    const confirm = useConfirm()

    const isGuardActive = () => {
        const enabled = options.enabled === undefined
            ? true
            : toValue(options.enabled)

        return enabled && toValue(options.isDirty)
    }

    const confirmIfDirty = async () => {
        if (!import.meta.client || !isGuardActive()) {
            return true
        }

        return confirm.confirm({
            title: toValue(options.message),
            tone: 'danger',
        })
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
        if (!isGuardActive()) {
            return
        }

        event.preventDefault()
    }

    onMounted(() => {
        if (!import.meta.client) {
            return
        }

        window.addEventListener('beforeunload', handleBeforeUnload)
    })

    onBeforeUnmount(() => {
        if (!import.meta.client) {
            return
        }

        window.removeEventListener('beforeunload', handleBeforeUnload)
    })

    onBeforeRouteLeave(async () => confirmIfDirty())

    return {
        confirmIfDirty,
    }
}

export function useUnsavedChangesGuard(...args: Parameters<typeof createUseUnsavedChangesGuard>): UseUnsavedChangesGuardReturn {
    return createUseUnsavedChangesGuard(...args)
}

