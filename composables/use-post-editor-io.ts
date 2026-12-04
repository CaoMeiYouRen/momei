import { computed, ref, type Ref } from 'vue'
import { useToast } from 'caomei-ui'
import { useI18n } from 'vue-i18n'
import { CORE_SCHEMA, binaryTag, load as loadYaml, mergeTag, omapTag, pairsTag, setTag, timestampTag } from 'js-yaml'
import { useUpload, UploadType } from '@/composables/use-upload'
import type { PostFrontMatter, PostEditorData, CategoryOption } from '@/types/post-editor'
import { durationToSeconds } from '@/utils/shared/date'

interface MarkdownEditorRef {
    $img2Url?: (position: number, url: string) => void
}

/**
 * 统一处理编辑器内的导入、拖拽和图片上传链路。
 *
 * 副作用：会直接回写文章内容、标签、分类和音频元数据，并在各类失败回退上给出 toast。
 * 回退约束：front matter 解析失败时仍保留正文导入，避免单个坏 YAML 阻断整篇内容恢复。
 */
type UsePostEditorIOReturn = ReturnType<typeof createUsePostEditorIO>

function createUsePostEditorIO(
    post: Ref<PostEditorData>,
    selectedTags: Ref<string[]>,
    categories: Ref<CategoryOption[]>,
    md: Ref<MarkdownEditorRef | null>,
) {
    const { t } = useI18n()
    const toast = useToast()
    const isDragging = ref(false)
    const { uploadFile } = useUpload({
        type: UploadType.IMAGE,
        postId: computed(() => post.value.id || null),
        showErrorToast: false,
    })

    // Front matter 里的音频字段可能分散出现，按 patch 合并可避免后续字段覆盖先前已解析出的元数据。
    const mergeAudioMetadata = (patch: {
        url?: string | null
        duration?: number | null
        size?: number | null
        mimeType?: string | null
    }) => {
        const nextAudio = {
            ...(post.value.metadata?.audio || {}),
            ...patch,
        }
        post.value.metadata = {
            ...(post.value.metadata || {}),
            audio: nextAudio,
        }
    }

    const imgAdd = async (pos: number, $file: File) => {
        try {
            const url = await uploadFile($file)
            if (url) {
                md.value?.$img2Url?.(pos, url)
            }
        } catch (error) {
            console.error('Upload failed', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.upload_failed'),
                duration: 3000,
            })
        }
    }

    const handleMarkdownImport = (file: File) => {
        const reader = new FileReader()
        reader.readAsText(file, 'utf-8')
        reader.onload = () => {
            const markdown = reader.result as string
            if (!markdown) {
                toast.show({
                    tone: 'warning',
                    title: t('common.warn'),
                    description: t('pages.admin.posts.file_empty'),
                    duration: 3000,
                })
                return
            }

            try {
                let data: unknown = {}
                let content = markdown

                const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(markdown)
                if (match) {
                    try {
                        data = match[1]?.trim()
                            ? loadYaml(match[1], { schema: CORE_SCHEMA.withTags(timestampTag, mergeTag, binaryTag, setTag, omapTag, pairsTag) }) || {}
                            : {}
                        content = match[2] || ''
                    } catch (e) {
                        // front matter 语法损坏时退回纯 Markdown 导入，避免正文因为头部格式错误被整段丢弃。
                        console.warn(
                            'YAML parse failed, importing as plain content',
                            e,
                        )
                    }
                }

                const frontMatter = (typeof data === 'object' && data !== null ? data : {}) as PostFrontMatter

                post.value.content = content.trim()
                if (frontMatter.title) {
                    post.value.title = frontMatter.title
                }
                const slug = frontMatter.slug || frontMatter.abbrlink
                if (slug) {
                    post.value.slug = slug
                }
                const summary = frontMatter.description || frontMatter.desc
                if (summary) {
                    post.value.summary = summary
                }
                const coverImage = frontMatter.image
                    || frontMatter.cover
                    || frontMatter.thumb
                if (coverImage) {
                    post.value.coverImage = coverImage
                }
                const copyright = frontMatter.copyright || frontMatter.license
                if (copyright) {
                    post.value.copyright = copyright
                }
                const language = frontMatter.language || frontMatter.lang
                if (language) {
                    post.value.language = language
                }

                const audioUrl = frontMatter.audio || frontMatter.audio_url || frontMatter.media
                if (audioUrl) {
                    mergeAudioMetadata({
                        url: audioUrl,
                    })
                }
                const rawDuration = frontMatter.audio_duration || frontMatter.duration
                if (rawDuration) {
                    if (typeof rawDuration === 'string') {
                        // Support HH:mm:ss conversion
                        mergeAudioMetadata({
                            duration: durationToSeconds(rawDuration),
                        })
                    } else {
                        mergeAudioMetadata({
                            duration: rawDuration,
                        })
                    }
                }
                if (frontMatter.audio_size || frontMatter.medialength || frontMatter.mediaLength) {
                    const size = (frontMatter.audio_size || frontMatter.medialength || frontMatter.mediaLength)
                    mergeAudioMetadata({
                        size: typeof size === 'string' ? parseInt(size, 10) : size,
                    })
                }
                const mimeType = frontMatter.audio_mime_type || frontMatter.mediatype || frontMatter.mediaType
                if (mimeType) {
                    mergeAudioMetadata({
                        mimeType,
                    })
                }

                if (frontMatter.tags) {
                    if (Array.isArray(frontMatter.tags)) {
                        selectedTags.value = frontMatter.tags
                    } else if (typeof frontMatter.tags === 'string') {
                        selectedTags.value = [frontMatter.tags]
                    }
                }

                if (frontMatter.categories || frontMatter.category) {
                    const rawCat =
                        frontMatter.categories || frontMatter.category
                    const catName = Array.isArray(rawCat) ? rawCat[0] : rawCat

                    if (catName && typeof catName === 'string') {
                        const foundCat = categories.value.find(
                            (category) => category.name.toLowerCase() === catName.toLowerCase(),
                        )
                        if (foundCat) {
                            post.value.categoryId = foundCat.id
                        } else {
                            toast.show({
                                tone: 'primary',
                                title: t('common.info'),
                                description: t(
                                    'pages.admin.posts.category_not_found',
                                    { name: catName },
                                ),
                                duration: 3000,
                            })
                        }
                    }
                }

                toast.show({
                    tone: 'success',
                    title: t('common.success'),
                    description: t('pages.admin.posts.import_success'),
                    duration: 3000,
                })
            } catch (e) {
                console.error('Failed to parse markdown file', e)
                toast.show({
                    tone: 'danger',
                    title: t('common.error'),
                    description: t('pages.admin.posts.parse_failed'),
                    duration: 3000,
                })
            }
        }
    }

    const handleImageUpload = async (file: File) => {
        try {
            const url = await uploadFile(file)
            if (url) {
                post.value.content += `\n![${file.name}](${url})\n`
                toast.show({
                    tone: 'success',
                    title: t('common.success'),
                    description: t('pages.admin.posts.image_upload_success'),
                    duration: 3000,
                })
            }
        } catch (error) {
            console.error('Upload failed', error)
            toast.show({
                tone: 'danger',
                title: t('common.error'),
                description: t('pages.admin.posts.upload_failed'),
                duration: 3000,
            })
        }
    }

    const onDragOver = (e: DragEvent) => {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- 浏览器能力在类型层被声明为非可选，保留防御判断
        if (e.dataTransfer?.types?.includes('Files')) {
            isDragging.value = true
        }
    }

    const onDragLeave = (e: DragEvent) => {
        if (
            e.currentTarget
            && (e.relatedTarget === null
                || !(e.currentTarget as HTMLElement).contains(
                    e.relatedTarget as Node,
                ))
        ) {
            isDragging.value = false
        }
    }

    const onDrop = async (e: DragEvent) => {
        isDragging.value = false
        const files = e.dataTransfer?.files
        if (!files || files.length === 0) {
            return
        }

        for (let i = 0; i < files.length; i++) {
            const file = files.item(i)
            if (!file) {
                continue
            }

            if (file.name.endsWith('.md') || file.name.endsWith('.markdown')) {
                handleMarkdownImport(file)
            } else if (file.type.startsWith('image/')) {
                await handleImageUpload(file)
            } else {
                toast.show({
                    tone: 'warning',
                    title: t('common.warn'),
                    description: t('pages.admin.posts.unsupported_file_type', {
                        name: file.name,
                    }),
                    duration: 3000,
                })
            }
        }
    }

    return {
        isDragging,
        onDragOver,
        onDragLeave,
        onDrop,
        imgAdd,
        uploadFile,
    }
}

export function usePostEditorIO(...args: Parameters<typeof createUsePostEditorIO>): UsePostEditorIOReturn {
    return createUsePostEditorIO(...args)
}

