import { existsSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { readdir, stat } from 'node:fs/promises'
import { getCliArgs, isDirectExecution } from '../shared/cli.mjs'

const repoRoot = process.cwd()
const outputEntry = path.join(repoRoot, '.output', 'server', 'index.mjs')
export const defaultIgnoredEntries = new Set([
    '.git',
    '.github',
    '.nuxt',
    '.output',
    'coverage',
    'dist',
    'docs',
    'logs',
    'node_modules',
    'playwright-report',
    'test-results',
    'tests',
])
const requiredPlaywrightBrowsers = [
    {
        dirPrefix: 'chromium-',
        name: 'chromium',
    },
    {
        dirPrefix: 'chromium_headless_shell-',
        name: 'chromium-headless-shell',
    },
    {
        dirPrefix: 'firefox-',
        name: 'firefox',
    },
    {
        dirPrefix: 'webkit-',
        name: 'webkit',
    },
]

export function getPlaywrightInstallAttempts({ env = process.env, platform = process.platform } = {}) {
    const installDeps = env.PLAYWRIGHT_INSTALL_DEPS

    if (installDeps === 'false') {
        return [['install']]
    }

    if (platform !== 'linux') {
        return [['install']]
    }

    if (installDeps === 'true') {
        return [['install', '--with-deps']]
    }

    return [
        ['install', '--with-deps'],
        ['install'],
    ]
}

export function isRecoverablePlaywrightDepsInstallError(message) {
    if (!message) {
        return false
    }

    return [
        'NO_PUBKEY',
        'The repository',
        'is not signed',
        'Failed to install browsers',
        'apt-get',
        'apt ',
    ].some((fragment) => message.includes(fragment))
}

function getPlaywrightCacheDir() {
    if (process.env.PLAYWRIGHT_BROWSERS_PATH) {
        return process.env.PLAYWRIGHT_BROWSERS_PATH
    }
    const platform = process.platform
    if (platform === 'win32') {
        return path.join(os.homedir(), 'AppData', 'Local', 'ms-playwright')
    }
    if (platform === 'darwin') {
        return path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright')
    }
    return path.join(os.homedir(), '.cache', 'ms-playwright')
}

async function getInstalledBrowserDirs() {
    const cacheDir = getPlaywrightCacheDir()
    if (!existsSync(cacheDir)) {
        return []
    }
    try {
        const entries = await readdir(cacheDir, { withFileTypes: true })
        return entries
            .filter((e) => e.isDirectory())
            .map((e) => e.name)
    } catch {
        return []
    }
}

export function quoteWindowsArg(arg) {
    if (/^[a-zA-Z0-9_./:=+-]+$/.test(arg)) {
        return arg
    }

    return `"${arg.replaceAll('"', '\\"')}"`
}

export function run(command, args, env = process.env) {
    return new Promise((resolve, reject) => {
        const spawnCommand = process.platform === 'win32' ? 'cmd.exe' : command
        const spawnArgs = process.platform === 'win32'
            ? ['/d', '/s', '/c', [command, ...args].map(quoteWindowsArg).join(' ')]
            : args

        const child = spawn(spawnCommand, spawnArgs, {
            cwd: repoRoot,
            env,
            stdio: 'inherit',
        })

        child.on('error', reject)
        child.on('exit', (code, signal) => {
            if (code === 0) {
                resolve()
                return
            }

            reject(new Error(`Command failed: ${command} ${args.join(' ')} (code: ${code ?? 'null'}, signal: ${signal ?? 'none'})`))
        })
    })
}

export function runAndCapture(command, args, env = process.env) {
    return new Promise((resolve, reject) => {
        const spawnCommand = process.platform === 'win32' ? 'cmd.exe' : command
        const spawnArgs = process.platform === 'win32'
            ? ['/d', '/s', '/c', [command, ...args].map(quoteWindowsArg).join(' ')]
            : args

        const child = spawn(spawnCommand, spawnArgs, {
            cwd: repoRoot,
            env,
            stdio: ['ignore', 'pipe', 'pipe'],
        })

        let stdout = ''
        let stderr = ''

        child.stdout.on('data', (chunk) => {
            stdout += chunk.toString()
        })

        child.stderr.on('data', (chunk) => {
            stderr += chunk.toString()
        })

        child.on('error', reject)
        child.on('exit', (code, signal) => {
            if (code === 0) {
                resolve({ stderr, stdout })
                return
            }

            reject(new Error(`Command failed: ${command} ${args.join(' ')} (code: ${code ?? 'null'}, signal: ${signal ?? 'none'})\n${stderr || stdout}`))
        })
    })
}

export function getMissingPlaywrightBrowsers(installedDirs) {
    return requiredPlaywrightBrowsers
        .filter(({ dirPrefix }) => !installedDirs.some((dir) => dir.startsWith(dirPrefix)))
        .map(({ name }) => name)
}

export async function ensurePlaywrightBrowsers(options = {}) {
    const getInstalledBrowserDirsFn = options.getInstalledBrowserDirsFn ?? getInstalledBrowserDirs
    const runFn = options.runFn ?? run
    const runAndCaptureFn = options.runAndCaptureFn ?? runAndCapture
    const getPlaywrightInstallAttemptsFn = options.getPlaywrightInstallAttemptsFn ?? getPlaywrightInstallAttempts
    const isRecoverablePlaywrightDepsInstallErrorFn = options.isRecoverablePlaywrightDepsInstallErrorFn ?? isRecoverablePlaywrightDepsInstallError
    const logger = options.logger ?? console

    let installedDirs

    try {
        installedDirs = await getInstalledBrowserDirsFn()
    } catch (error) {
        logger.warn('[run-e2e] Failed to inspect Playwright browser cache, installing browsers before test run')
        await runFn('pnpm', ['exec', 'playwright', 'install', '--with-deps'])
        return
    }

    const missingBrowsers = getMissingPlaywrightBrowsers(installedDirs)
    if (missingBrowsers.length === 0) {
        logger.info('[run-e2e] Reusing existing Playwright browsers')
        return
    }

    logger.info(`[run-e2e] Installing Playwright browsers: missing ${missingBrowsers.join(', ')}`)

    const attempts = getPlaywrightInstallAttemptsFn()
    let lastError = null

    for (const installArgs of attempts) {
        try {
            logger.info(`[run-e2e] playwright ${installArgs.join(' ')}`)
            await runAndCaptureFn('pnpm', ['exec', 'playwright', ...installArgs])
            return
        } catch (error) {
            lastError = error
            const shouldRetryWithoutDeps = installArgs.includes('--with-deps')
                && attempts.length > 1
                && isRecoverablePlaywrightDepsInstallErrorFn(error.message)

            if (shouldRetryWithoutDeps) {
                logger.warn('[run-e2e] playwright install --with-deps failed due to system package setup, retrying without --with-deps')
                continue
            }

            throw error
        }
    }

    if (lastError) {
        throw lastError
    }
}

export async function getLatestMtimeMs(targetPath, options = {}) {
    const ignoredEntries = options.ignoredEntries ?? defaultIgnoredEntries
    /* 顶层目录自身的 mtime 只反映「目录项增删」。Playwright 在仓库根新建
     * test-results/、playwright-report/ 等被忽略目录时会刷新根 mtime，若把它
     * 计入，`shouldRebuildOutput` 会在只跑过浏览器测试后误判「源文件已变更」。
     * 该开关只排除传入目录自身的 mtime，子目录 mtime 仍参与，用于捕获删除 /
     * 重命名这类只改变目录项的变更。残留边界：仓库根一级文件的纯删除不再被
     * 检测（如 nuxt.config.ts），必要时用 FORCE_E2E_BUILD=true 强制重建。 */
    const ignoreSelfMtime = options.ignoreSelfMtime ?? false

    if (!existsSync(targetPath)) {
        return 0
    }

    const targetStat = await stat(targetPath)
    if (targetStat.isFile()) {
        return targetStat.mtimeMs
    }

    let latestMtimeMs = ignoreSelfMtime ? 0 : targetStat.mtimeMs
    const entries = await readdir(targetPath, { withFileTypes: true })

    for (const entry of entries) {
        if (ignoredEntries.has(entry.name)) {
            continue
        }

        const entryPath = path.join(targetPath, entry.name)
        const entryMtimeMs = await getLatestMtimeMs(entryPath, { ignoredEntries })
        latestMtimeMs = Math.max(latestMtimeMs, entryMtimeMs)
    }

    return latestMtimeMs
}

export async function shouldRebuildOutput(options = {}) {
    const currentRepoRoot = options.repoRoot ?? repoRoot
    const currentOutputEntry = options.outputEntry
        ?? path.join(currentRepoRoot, '.output', 'server', 'index.mjs')
    const forceE2EBuild = options.forceE2EBuild ?? process.env.FORCE_E2E_BUILD

    if (!existsSync(currentOutputEntry)) {
        return {
            needsBuild: true,
            reason: 'missing build output',
        }
    }

    if (forceE2EBuild === 'true') {
        return {
            needsBuild: true,
            reason: 'FORCE_E2E_BUILD=true',
        }
    }

    const outputMtimeMs = (await stat(currentOutputEntry)).mtimeMs
    const latestInputMtimeMs = await getLatestMtimeMs(currentRepoRoot, { ignoreSelfMtime: true })

    if (latestInputMtimeMs > outputMtimeMs) {
        return {
            needsBuild: true,
            reason: 'source files changed after the last build',
        }
    }

    return {
        needsBuild: false,
        reason: 'build output is fresh',
    }
}

export async function ensureBuildOutput(options = {}) {
    const shouldRebuildOutputFn = options.shouldRebuildOutputFn ?? shouldRebuildOutput
    const runFn = options.runFn ?? run
    const logger = options.logger ?? console

    const { needsBuild, reason } = await shouldRebuildOutputFn()

    if (!needsBuild) {
        logger.info(`[run-e2e] Reusing existing build: ${reason}`)
        return
    }

    logger.info(`[run-e2e] Building app before Playwright: ${reason}`)
    await runFn('pnpm', ['run', 'build'])
}

export async function main(options = {}) {
    const getCliArgsFn = options.getCliArgsFn ?? getCliArgs
    const ensureBuildOutputFn = options.ensureBuildOutputFn ?? ensureBuildOutput
    const ensurePlaywrightBrowsersFn = options.ensurePlaywrightBrowsersFn ?? ensurePlaywrightBrowsers
    const runFn = options.runFn ?? run
    const runtimeEnv = options.runtimeEnv ?? process.env

    const playwrightArgs = getCliArgsFn()

    await ensureBuildOutputFn()
    await ensurePlaywrightBrowsersFn()
    await runFn(
        'pnpm',
        ['exec', 'playwright', 'test', ...playwrightArgs],
        {
            ...runtimeEnv,
            TEST_MODE: 'true',
        },
    )
}

if (isDirectExecution(import.meta.url)) {
    await main()
}
