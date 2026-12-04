import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import { useUpload, type UploadType } from '@/composables/use-upload'

export interface UseAppUploaderFieldOptions {
    /** 上传类型（决定后端存储策略与目录分段）。 */
    type?: UploadType
    /** 关联文章 ID（可选，用于内容级上传目录）。 */
    postId?: MaybeRefOrGetter<string | null | undefined>
    /** 是否禁用；与上传中状态一并阻断拖放交互。 */
    disabled?: MaybeRefOrGetter<boolean | undefined>
    /** 上传成功后的回写回调（写入 `modelValue`）。 */
    onUploaded: (url: string) => void
}

/**
 * `AppUploader` 的字段行为：文件选择 / 拖放 / 上传回写。
 *
 * 行为与模板分离，便于单独测试与后续外壳改造（迁移期曾是两版共用的单一行为源）。
 *
 * 职责边界：只负责字段交互与上传调用，不负责渲染；错误提示由 `useUpload` 内部统一处理。
 */
type UseAppUploaderFieldReturn = ReturnType<typeof createUseAppUploaderField>

function createUseAppUploaderField(options: UseAppUploaderFieldOptions) {
    const fileInput = ref<HTMLInputElement | null>(null)
    const isDragging = ref(false)

    const { uploading, uploadFile } = useUpload({
        type: options.type,
        postId: computed(() => toValue(options.postId) || null),
    })

    /** 上传中或显式禁用时，拖放交互整体阻断。 */
    const isInteractionBlocked = () => Boolean(toValue(options.disabled)) || uploading.value

    async function handleFile(file: File) {
        try {
            const url = await uploadFile(file)
            if (url) {
                options.onUploaded(url)
            }
        } catch {
            // 错误提示由 useUpload 内部统一处理
        }
    }

    function triggerFileSelect() {
        fileInput.value?.click()
    }

    function onFileChange(event: Event) {
        const files = (event.target as HTMLInputElement).files
        if (files?.[0]) {
            void handleFile(files[0])
        }

        // 重置 input，使同一文件可再次选择
        if (fileInput.value) {
            fileInput.value.value = ''
        }
    }

    function onDragOver(event: DragEvent) {
        if (isInteractionBlocked()) {
            return
        }

        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 浏览器能力在类型层被声明为非可选，保留防御判断
        if (event.dataTransfer?.types?.includes('Files')) {
            isDragging.value = true
        }
    }

    function onDragLeave() {
        isDragging.value = false
    }

    function onDrop(event: DragEvent) {
        if (isInteractionBlocked()) {
            return
        }

        isDragging.value = false
        const files = event.dataTransfer?.files
        if (files?.[0]) {
            void handleFile(files[0])
        }
    }

    return {
        fileInput,
        isDragging,
        uploading,
        triggerFileSelect,
        onFileChange,
        onDragOver,
        onDragLeave,
        onDrop,
    }
}

export function useAppUploaderField(...args: Parameters<typeof createUseAppUploaderField>): UseAppUploaderFieldReturn {
    return createUseAppUploaderField(...args)
}

