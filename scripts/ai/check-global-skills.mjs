#!/usr/bin/env node
import { access } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { isDirectExecution } from '../shared/cli.mjs'

export const DEFAULT_SKILLS = ['security-guardian', 'ui-validator']

export const GLOBAL_SKILL_DIR_CANDIDATES = [
    { label: 'copilot', relativePath: path.join('.copilot', 'skills') },
    { label: 'claude', relativePath: path.join('.claude', 'skills') },
    { label: 'opencode', relativePath: path.join('.config', 'opencode', 'skills') },
]

export function getGlobalSkillDirs(home = homedir()) {
    return GLOBAL_SKILL_DIR_CANDIDATES.map((candidate) => ({
        label: candidate.label,
        path: path.join(home, candidate.relativePath),
    }))
}

async function pathExists(targetPath) {
    try {
        await access(targetPath)
        return true
    } catch {
        return false
    }
}

/**
 * 检查全局 canonical 技能是否存在；只读，不安装。
 * @param {{ home?: string, skills?: string[], targets?: Array<{ label?: string, path: string }> }} [options]
 */
export async function checkGlobalSkills(options = {}) {
    const skills = options.skills?.length ? options.skills : DEFAULT_SKILLS
    const targets = options.targets?.length ? options.targets : getGlobalSkillDirs(options.home)
    const existingTargets = []
    const results = []

    for (const target of targets) {
        if (!await pathExists(target.path)) {
            results.push({
                label: target.label ?? 'manual',
                targetPath: target.path,
                exists: false,
                skills: [],
            })
            continue
        }

        existingTargets.push(target)

        for (const skill of skills) {
            const skillFile = path.join(target.path, skill, 'SKILL.md')
            const exists = await pathExists(skillFile)
            results.push({
                label: target.label ?? 'manual',
                targetPath: target.path,
                skill,
                skillFile,
                exists,
            })
        }
    }

    const missing = results.filter((result) => result.skill && !result.exists)
    const found = results.filter((result) => result.skill && result.exists)

    return {
        ok: existingTargets.length > 0 && missing.length === 0,
        targets: existingTargets,
        results,
        found,
        missing,
    }
}

export function formatCheckResult(result) {
    const lines = [`全局技能检查（${DEFAULT_SKILLS.join(', ')}）`]

    if (result.targets.length === 0) {
        lines.push('  未发现任何全局技能目录。')
    }

    for (const target of result.targets) {
        lines.push(`  目录: ${target.path}`)
        const skillResults = result.results.filter((item) => item.targetPath === target.path && item.skill)

        for (const item of skillResults) {
            lines.push(`    ${item.exists ? '✓' : '✗'} ${item.skill}${item.exists ? '' : '（缺失）'}`)
        }
    }

    if (result.missing.length > 0 || result.targets.length === 0) {
        lines.push('')
        lines.push('提示：在 CaoMeiYouRen/cmyr-skills-agents 仓库的 scripts 目录执行 node check-global-skills.mjs --install（该仓库内脚本路径）')
        lines.push('安装/覆盖全局技能需要用户明确授权；本项目不自动安装。')
    }

    return lines.join('\n')
}

function parseArgs(argv) {
    const options = {
        skills: [],
        targets: [],
        json: false,
        strict: false,
    }

    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index]

        if (arg === '--json') {
            options.json = true
            continue
        }

        if (arg === '--strict') {
            options.strict = true
            continue
        }

        if (arg === '--skill' || arg === '--target') {
            const value = argv[index + 1]
            index += 1

            if (!value) {
                throw new Error(`${arg} 缺少参数值`)
            }

            const values = value.split(',').map((item) => item.trim()).filter(Boolean)

            if (arg === '--skill') {
                options.skills.push(...values)
            } else {
                options.targets.push(...values.map((targetPath) => ({ label: 'manual', path: targetPath })))
            }
            continue
        }

        throw new Error(`Unsupported argument: ${arg}`)
    }

    return options
}

export async function main(argv = process.argv.slice(2)) {
    const options = parseArgs(argv)
    const result = await checkGlobalSkills({
        skills: options.skills,
        targets: options.targets,
    })

    if (options.json) {
        console.info(JSON.stringify(result, null, 4))
    } else {
        console.info(formatCheckResult(result))
    }

    if (options.strict && !result.ok) {
        process.exitCode = 1
    }

    return result
}

if (isDirectExecution(import.meta.url)) {
    await main()
}
