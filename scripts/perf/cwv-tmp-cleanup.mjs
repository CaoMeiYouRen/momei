import { readdirSync, rmSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** 预载模块：把 chrome-launcher 的 WSL 误判强制为 false，避免 Windows 风格临时目录落在 cwd。 */
function resolvePosixTmpPreload() {
    try {
        return fileURLToPath(new URL('./lhci-posix-tmp.cjs', import.meta.url))
    } catch {
        // vitest 的虚拟模块 URL 不是 file: 协议，测试内退回仓库根（测试均以仓库根为 cwd）
        return path.resolve(process.cwd(), 'scripts/perf/lhci-posix-tmp.cjs')
    }
}

export const POSIX_TMP_PRELOAD = resolvePosixTmpPreload()

/**
 * 清理历史遗留：`C:\Users\...\lighthouse.*` 这类目录是 chrome-launcher 在
 * 「WSL 内核 + 非容器」环境把 Windows tmpdir 当相对路径创建的产物。
 * 只删除匹配该前缀的顶层目录，避免误伤仓库文件。
 */
export function cleanupWindowsTempArtifacts(root = process.cwd()) {
    let removed = 0
    for (const name of readdirSync(root)) {
        // 只处理 chrome-launcher 在 WSL 误判下创建的形态：`C:\Users\<user>\AppData\Local\lighthouse.*`
        if (!/^[A-Za-z]:\\Users\\/u.test(name)) {
            continue
        }
        const absolutePath = path.join(root, name)
        if (!statSync(absolutePath).isDirectory()) {
            continue
        }
        rmSync(absolutePath, { force: true, recursive: true })
        removed += 1
    }
    return removed
}

