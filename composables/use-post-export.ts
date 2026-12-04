import { useToast } from 'caomei-ui'
import { useI18n } from 'vue-i18n'

type UsePostExportReturn = ReturnType<typeof createUsePostExport>

function createUsePostExport() {
    const { t } = useI18n()
    const toast = useToast()
    const exporting = ref(false)

    const exportPost = async (id: string, options: { slug?: string, all?: boolean } = {}) => {
        try {
            exporting.value = true
            const urlObj = new URL(`/api/posts/${id}/export`, window.location.origin)
            if (options.all) {
                urlObj.searchParams.set('all', 'true')
            }
            const response = await fetch(urlObj.toString())
            if (!response.ok) {
                throw new Error('Export failed')
            }
            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url

            // 尝试从响应头获取文件名
            const contentDisposition = response.headers.get('Content-Disposition')
            let filename = `${options.slug || id}.md`
            if (contentDisposition) {
                const filenameMatch = /filename\*?=['"]?(?:UTF-8'')?([^'"]+)['"]?/.exec(contentDisposition)
                if (filenameMatch?.[1]) {
                    filename = decodeURIComponent(filenameMatch[1])
                }
            } else if (options.all) {
                filename = `momei-translations-${options.slug || id}.zip`
            }

            a.download = filename
            document.body.appendChild(a)
            a.click()
            a.remove()
            window.URL.revokeObjectURL(url)
            toast.show({ tone: 'success', title: t('pages.admin.posts.export_success'), duration: 3000 })
        } catch (error) {
            console.error(error)
            toast.show({ tone: 'danger', title: t('pages.admin.posts.export_error'), duration: 3000 })
        } finally {
            exporting.value = false
        }
    }

    const exportBatch = async (ids: string[]) => {
        if (ids.length === 0) {
            return
        }
        try {
            exporting.value = true
            const response = await fetch('/api/posts/export', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ids }),
            })
            if (!response.ok) {
                throw new Error('Batch export failed')
            }
            const blob = await response.blob()
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `momei-export-${String(new Date().toISOString().split('T')[0])}.zip`
            document.body.appendChild(a)
            a.click()
            a.remove()
            window.URL.revokeObjectURL(url)
            toast.show({ tone: 'success', title: t('pages.admin.posts.export_success'), duration: 3000 })
        } catch (error) {
            console.error(error)
            toast.show({ tone: 'danger', title: t('pages.admin.posts.export_error'), duration: 3000 })
        } finally {
            exporting.value = false
        }
    }

    return {
        exporting,
        exportPost,
        exportBatch,
    }
}

export function usePostExport(...args: Parameters<typeof createUsePostExport>): UsePostExportReturn {
    return createUsePostExport(...args)
}

