/**
 * 诊断 WSL 误判导致的 Chrome 临时目录污染。
 *
 * chrome-launcher 通过 `is-wsl` 判断运行环境；在「WSL 内核 + 非容器」的 Linux 里，
 * `is-wsl` 会返回 true，于是它把 tmpdir 转成 `C:\Users\<user>\AppData\Local\...`，
 * 而 Linux 下反斜杠是合法文件名字符，Chrome profile 就被建在 cwd 里（形如
 * `C:\Users\...\lighthouse.xxxxxx/`）。
 *
 * 本预载模块把 `is-wsl` 强制为 false，让 chrome-launcher 走 Linux 分支（`mktemp -d`）。
 * 只通过 `NODE_OPTIONS=--require` 注入到 lhci 子进程，不影响其它进程。
 */
const Module = require('node:module')

const originalLoad = Module._load

Module._load = function patchedLoad(request, parent, isMain) {
    if (request === 'is-wsl') {
        return false
    }

    return originalLoad.call(this, request, parent, isMain)
}
