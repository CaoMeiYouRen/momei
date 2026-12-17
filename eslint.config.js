import cmyrConfig from 'eslint-config-cmyr/nuxt'
import { globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'
import vueI18n from '@intlify/eslint-plugin-vue-i18n'
import tseslint from 'typescript-eslint'
import { __WARN__, createLanguageOptions } from 'eslint-config-cmyr/utils'
import withNuxt from './.nuxt/eslint.config.mjs'
import { vueI18nNoUnusedKeyIgnores } from './scripts/i18n/dynamic-key-allowlist.mjs'
import {
    NO_EXPLICIT_ANY_FILES,
    NO_INFERRABLE_TYPES_FILES,
    NO_NON_NULL_ASSERTION_FILES,
    PRODUCTION_TS_IGNORES,
    PRODUCTION_TYPED_TS_IGNORES,
    RUNTIME_TS_IGNORES,
} from './scripts/governance/eslint-debt-targets.mjs'

const enableI18nLint = process.env.ESLINT_I18N === 'true'
const testFiles = ['**/**/*.test.*', '**/**/*.spec.*']
const tsFiles = ['**/*.{ts,tsx,mts,cts}']
const serverTsFiles = ['server/**/*.{ts,tsx,mts,cts}']

const lineRuleOverrides = [
    createRuleOverride({
        files: testFiles,
        rules: {
            'max-lines': [1, { max: 1000 }], // 测试文件的行数限制放宽一些
            'max-lines-per-function': [1, { max: 800 }], // 测试文件的函数行数限制放宽一些
        },
    }),
    createRuleOverride({
        files: ['composables/use-post-editor-page.ts'],
        rules: {
            'max-lines-per-function': [1, { max: 600 }], // 帖子编辑器页面函数行数较多，适当放宽
        },
    }),
]

const strictTsRuleOverrides = [
    createRuleOverride({
        // ESLint 严格规则第十五批（98.1.2）：无余量三条规则在适用面升 error。
        // typed 规则不适用 .vue；no-dynamic-delete 是非 typed 规则，TS + .vue 一并覆盖。
        // unbound-method 面外测试余量 365 命中 / 72 文件超过 kill-switch（>60），保留生产 TS [1]。
        files: ['**/*.{ts,tsx,mts,cts}'],
        ignores: ['nuxt.config.ts'],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-misused-spread': 'error',
            '@typescript-eslint/no-unnecessary-type-arguments': 'error',
        },
    }),
    createRuleOverride({
        files: ['**/*.{ts,tsx,mts,cts,vue}'],
        ignores: ['nuxt.config.ts'],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-dynamic-delete': 'error',
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第十五批：生产 TS 的 no-unsafe-call 复算 0 命中后升 error（断言见 governance:check:unsafe-call）。
        // typed 规则只覆盖 .ts 文件；测试 / 脚本 / 迁移 API / nuxt.config.ts 维持既有豁免。
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-unsafe-call': 'error',
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第七批：生产 TS 的 no-unsafe-argument 50 处 / 21 文件清零后升 error。
        // typed 规则只覆盖 .ts 文件；nuxt.config.ts 无类型信息，测试 / 脚本 / 迁移 API 维持既有豁免。
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-unsafe-argument': 'error',
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第五批：生产 TS 非空断言 24 处 / 14 文件清零后直接升 error；
        // 第六批把 .vue 脚本块 10 处清零并把规则面扩到 .vue（与 inventory 计数面同源），
        // 测试 / 脚本 / 迁移文件维持既有豁免边界。
        files: NO_NON_NULL_ASSERTION_FILES,
        ignores: [...PRODUCTION_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-non-null-assertion': 'error',
        },
    }),
    createRuleOverride({
        // 仅针对生产环境的 TS 代码启用更严格的规则，测试与脚本范围继续维持部分豁免，以便逐步提升代码质量，同时避免一次性修复过多问题。
        files: tsFiles,
        ignores: [...PRODUCTION_TS_IGNORES, 'nuxt.config.ts'],
        rules: {
            '@typescript-eslint/unbound-method': [1], // 首批扩展到全量生产 TS，继续排除测试与脚本范围
            '@typescript-eslint/no-dynamic-delete': [1], // 仅对生产 TS 收紧，测试与脚本维持显式豁免边界
            '@typescript-eslint/no-unnecessary-type-assertion': [1], // 仅对生产 TS 收紧，先清理低命中冗余断言
        },
    }),
    createRuleOverride({
        // 第二批仅对 server 目录收紧低风险的冗余类型参数，继续维持 tests / scripts / migrations 豁免。
        files: serverTsFiles,
        ignores: PRODUCTION_TS_IGNORES,
        rules: {
            '@typescript-eslint/no-unnecessary-type-arguments': [1],
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第八批：生产 TS 的 no-unnecessary-type-conversion 42 处 / 27 文件清零并升 error；
        // typed 规则只覆盖 .ts，测试 / 脚本 / 迁移 API 维持豁免。
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        rules: {
            '@typescript-eslint/no-unnecessary-type-conversion': [2],
        },
    }),
    createRuleOverride({
        // 继续沿用 no-explicit-any 的窄切片策略，并把工具层 / API 单文件切片收敛到同一条 override。
        files: NO_EXPLICIT_ANY_FILES,
        ignores: RUNTIME_TS_IGNORES,
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-explicit-any': [1],
        },
    }),
    createRuleOverride({
        // ESLint 严格规则首批：生产 TS / Vue 实测 @ts-<directive> 命中为 0，先升 warning 锁定回归，
        // 测试与脚本继续维持显式豁免边界（若扩面须单列条目）。
        files: ['**/*.{ts,tsx,mts,cts,vue}'],
        ignores: [...PRODUCTION_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/ban-ts-comment': [1, { minimumDescriptionLength: 10 }],
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第二批：生产 TS 实测 prefer-reduce 2 / no-extraneous-class 3 /
        // restrict-plus-operands 6 / non-nullable-type-assertion-style 11（22 命中 / 17 文件）已清零，
        // 升 warning 锁定回归；测试与脚本继续维持显式豁免边界。
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/prefer-reduce-type-parameter': [1],
            '@typescript-eslint/no-extraneous-class': [1],
            '@typescript-eslint/restrict-plus-operands': [1],
            '@typescript-eslint/non-nullable-type-assertion-style': [1],
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第三批：no-inferrable-types（非 typed 规则，覆盖 .vue 脚本块）与
        // use-unknown-in-catch-callback-variable（typed 规则，.vue 无类型信息故只收 TS）
        // 逐条清零后直接升 error 锁定回归；测试 / 脚本 / 迁移文件维持既有豁免边界。
        files: NO_INFERRABLE_TYPES_FILES,
        ignores: [...PRODUCTION_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-inferrable-types': 'error',
        },
    }),
    createRuleOverride({
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
        },
    }),
    createRuleOverride({
        // ESLint 严格规则第四批：void 表达式上下文清零后直接升 error；
        // typed 规则在 .vue 无类型信息，故只收 TS，测试 / 脚本 / 迁移文件维持既有豁免边界。
        files: tsFiles,
        ignores: [...PRODUCTION_TYPED_TS_IGNORES],
        plugins: {
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            '@typescript-eslint/no-confusing-void-expression': 'error',
        },
    }),
    createRuleOverride({
        // AIBaseService 是静态方法基类：子类通过 `this.xxx` 继承静态助手，属 no-extraneous-class
        // 的 allowStaticOnly 场景，不能对象化（会断掉 extends 链）；其余静态类已改为对象字面量。
        files: ['server/services/ai/base.ts'],
        rules: {
            '@typescript-eslint/no-extraneous-class': [1, { allowStaticOnly: true }],
        },
    }),
]

function createRuleOverride({ files, rules, ignores = [], ...rest }) {
    return ignores.length > 0
        ? { files, ignores, rules, ...rest }
        : { files, rules, ...rest }
}

function promoteRuleLevel(ruleConfig) {
    if (Array.isArray(ruleConfig)) {
        return ['error', ...ruleConfig.slice(1)]
    }

    return 'error'
}

function promoteVueI18nRuleLevels(config) {
    if (!enableI18nLint || !config.rules) {
        return config
    }

    return {
        ...config,
        rules: Object.fromEntries(
            Object.entries(config.rules).map(([ruleName, ruleConfig]) => {
                if (!ruleName.startsWith('@intlify/vue-i18n/')) {
                    return [ruleName, ruleConfig]
                }

                return [ruleName, promoteRuleLevel(ruleConfig)]
            }),
        ),
    }
}

const i18nLintConfigs = enableI18nLint
    ? [
        ...vueI18n.configs.recommended.map(promoteVueI18nRuleLevels),
        {
            rules: {
                '@intlify/vue-i18n/no-raw-text': 0,
                '@intlify/vue-i18n/no-dynamic-keys': 0,
                '@intlify/vue-i18n/no-unused-keys': [
                    'error',
                    {
                        extensions: ['.js', '.ts', '.vue'],
                        // 由于某些翻译项是动态生成的，或者在代码中以动态方式访问，因此无法静态分析到它们的使用情况，所以需要忽略这些特定的路径模式。
                        ignores: vueI18nNoUnusedKeyIgnores,
                    },
                ],
            },
            settings: {
                'vue-i18n': {
                    localeDir: [
                        './i18n/locales/*.json',
                        './i18n/locales/**/*.json',
                    ],
                    messageSyntaxVersion: '^10.0.0',
                },
            },
        },
        {
            files: ['i18n/locales/*.json', 'i18n/locales/**/*.json'],
            rules: {
                '@intlify/vue-i18n/no-unused-keys': 0,
                '@intlify/vue-i18n/no-html-messages': 0, // 允许在 JSON 文件中使用 HTML 标签
            },
        },
    ]
    : []

export default withNuxt(
    {
        // `no-unnecessary-condition` 在主配置保持 [0]，由 governance 断言脚本临时提级；
        // 仅在 typed 生产面保留对应 disable 指令，避免 `eslint --fix` 将「当前未启用规则」的指令删除。
        files: ['server/**/*.{ts,tsx,mts,cts}', 'composables/**/*.{ts,tsx,mts,cts}', 'utils/**/*.{ts,tsx,mts,cts}', 'middleware/**/*.{ts,tsx,mts,cts}', 'plugins/**/*.{ts,tsx,mts,cts}'],
        linterOptions: { reportUnusedDisableDirectives: 'off' },
    },
    globalIgnores([
        'node_modules',
        '.husky',
        '.git',
        '.session',
        '.nuxt',
        '.output',
        '.vercel',
        '.vitepress',
        'docs',
        'dist',
        'public',
        'static',
        'coverage',
        'logs',
        'jscpd-report',
        'packages',
        'playwright-report',
        'test-results',
        'pnpm-lock.yaml',
        'artifacts',
    ]),
    {
        plugins: {
            vue: pluginVue,
        },
    },
    ...i18nLintConfigs,
    cmyrConfig,
    {
        rules: {
            'max-lines': [1, { max: 800 }], // 强制文件的最大行数
            'max-lines-per-function': [1, { max: 500 }], // 强制函数最大行数
        },
    },
    ...lineRuleOverrides,
    {
        // CLI/构建脚本允许使用 console，这些不是浏览器前端代码
        files: ['scripts/**/*.{js,mjs,ts}'],
        rules: {
            'no-console': 0,
        },
    },
    {
        files: tsFiles,
        ignores: ['nuxt.config.ts'],
        extends: [
            tseslint.configs.recommendedTypeChecked,
            tseslint.configs.strictTypeChecked,
            tseslint.configs.stylisticTypeChecked,
        ],
        plugins: {
            tseslint,
        },
        languageOptions: createLanguageOptions({}, {
            projectService: {
                defaultProject: 'tsconfig.json',
                allowDefaultProject: ['nuxt.config.ts'],
            },
            tsconfigRootDir: process.cwd(),
        }),
        rules: {

            '@typescript-eslint/no-deprecated': [1], // 禁止使用已废弃的 API
            '@typescript-eslint/no-floating-promises': [1], // 禁止忽略 Promise 返回值
            '@typescript-eslint/no-misused-promises': [1], // 禁止将 Promise 误用为条件表达式
            '@typescript-eslint/await-thenable': [1], // 禁止等待非 Promise 类型的值
            '@typescript-eslint/no-base-to-string': [1], // 禁止将对象直接转换为字符串
            '@typescript-eslint/no-unnecessary-type-assertion': [0], // 禁止不必要的类型断言
            '@typescript-eslint/no-unsafe-enum-comparison': [1], // 禁止将枚举与非枚举类型进行比较
            '@typescript-eslint/no-redundant-type-constituents': [1], // 禁止联合类型中包含冗余的成员
            '@typescript-eslint/only-throw-error': [1], // 禁止不做任何处理就再次向上抛出相同的 error
            '@typescript-eslint/prefer-optional-chain': [1], // 建议使用可选链 (?.) 替代逻辑与 (&&) 来访问深层嵌套的属性
            '@typescript-eslint/require-await': [1], // 禁止在 async 函数中不使用 await 表达式
            '@typescript-eslint/no-empty-function': [__WARN__], // 禁止空函数
            '@typescript-eslint/non-nullable-type-assertion-style': [0], // 建议使用非空断言 (postfix !) 替代类型断言来消除 null 和 undefined
            '@typescript-eslint/no-inferrable-types': [0], // 对于初始化为数字、字符串或布尔值的变量或参数，不允许显式类型声明
            '@typescript-eslint/explicit-function-return-type': [0], // 要求函数和类方法的显式返回类型
            '@typescript-eslint/prefer-nullish-coalescing': [0], // 建议使用空值合并运算符 (??) 替代逻辑或 (||) 来处理 null 或 undefined

            '@typescript-eslint/no-unnecessary-boolean-literal-compare': [1], // 禁止与 boolean 字面量进行不必要的比较
            '@typescript-eslint/return-await': [1], // 禁止在返回语句中使用 await，除非在 try/catch 块中
            '@typescript-eslint/no-invalid-void-type': [1], // 禁止在泛型或返回类型之外使用 void 类型
            '@typescript-eslint/no-unnecessary-type-parameters': [1], // 禁止在类型参数未被使用时将其添加到泛型函数中
            '@typescript-eslint/no-unused-vars': [1, { argsIgnorePattern: '^_' }], // 禁止未使用的变量，参数名以 _ 开头的除外
            '@typescript-eslint/no-misused-spread': [1], // 禁止在非数组类型上使用扩展运算符

            '@typescript-eslint/no-extraneous-class': [0], // 允许存在没有成员的类，或者只有静态成员的类
            '@typescript-eslint/no-confusing-void-expression': [0], // 要求类型为 void 的表达式出现在语句位置
            '@typescript-eslint/use-unknown-in-catch-callback-variable': [0], // 允许在 catch 子句中使用 any 类型的错误变量
            '@typescript-eslint/restrict-template-expressions': [0, {
                allowAny: false,
                allowBoolean: true,
                allowNever: false,
                allowNullish: false,
                allowNumber: true,
                allowRegExp: true,
            }], // 允许 number / boolean / RegExp；any 与 nullish 仍由批次治理
            '@typescript-eslint/no-non-null-assertion': [0], // 允许使用非空断言操作符 (!)
            '@typescript-eslint/no-unnecessary-condition': [0], // 允许在条件表达式中包含不必要的条件
            '@typescript-eslint/restrict-plus-operands': [0], // 允许在加法操作中使用不同类型的操作数
            '@typescript-eslint/ban-ts-comment': [0], // 禁止 @ts-<directive> 注释或要求指令后必须有描述
            '@typescript-eslint/no-unnecessary-type-arguments': [0], // 禁止在类型参数可以被推断时显式指定类型参数
            '@typescript-eslint/prefer-reduce-type-parameter': [0], // 建议使用 Array.prototype.reduce() 的类型参数来代替显式的类型参数

            // TODO eslint 规则更加严格。下方的规则将按批次进行启用，以便逐步改进代码质量，同时避免一次性修复过多问题。

            '@typescript-eslint/explicit-module-boundary-types': [0, {
                allowArgumentsExplicitlyTypedAsAny: true,
            }], // 要求导出函数和类的公共类方法的显式返回和参数类型
            '@typescript-eslint/no-explicit-any': [0], // 不允许使用any类型
            '@typescript-eslint/no-unsafe-argument': [0], // 不允许传递 any 类型的值作为参数
            '@typescript-eslint/no-unsafe-assignment': [0], // 不允许将 any 类型的值分配给其他类型
            '@typescript-eslint/no-unsafe-member-access': [0], // 不允许对 any 类型的值进行成员访问
            '@typescript-eslint/no-unsafe-return': [0], // 不允许从函数返回 any 类型的值
            '@typescript-eslint/no-unsafe-call': [0], // 不允许对 any 类型的值进行调用
            '@typescript-eslint/unbound-method': [0], // 不允许不绑定上下文的类方法引用

            '@typescript-eslint/no-dynamic-delete': [0], // 允许使用 delete 操作符删除对象的属性，即使该对象的类型不包含索引签名
            '@typescript-eslint/no-unnecessary-type-conversion': [0], // 禁止在表达式类型或值未发生变化时使用转换惯用法
            // typescript-eslint 新版本在 strictTypeChecked 中自动启用的规则，按批次治理策略先保持关闭
            '@typescript-eslint/no-meaningless-void-operator': [0], // 允许对 void 返回值使用 void 运算符
            '@typescript-eslint/no-unsafe-enum-assignment': [0], // 允许将非枚举值赋给枚举类型
            '@typescript-eslint/no-unsafe-class-instance-assignment': [0], // 允许将非构造函数实例赋给类实例类型
        },
    },
    ...strictTsRuleOverrides,
    // 以下 override 必须在 TS strict 规则之后，才能生效覆盖
    createRuleOverride({
        files: testFiles,
        rules: {
            '@typescript-eslint/require-await': 0, // 测试辅助函数常使用 async 但不直接 await
        },
    }),
    createRuleOverride({
        // composables 中使用 better-auth 类型触发的误报
        files: ['composables/use-auth-session.ts'],
        rules: {
            '@typescript-eslint/no-redundant-type-constituents': 0,
        },
    }),
    createRuleOverride({
        // lib 中使用 better-auth 类型触发的误报
        files: ['lib/auth-client.ts'],
        rules: {
            '@typescript-eslint/no-redundant-type-constituents': 0,
        },
    }),
    createRuleOverride({
        // h3 类型扩展使用 better-auth 类型触发的误报
        files: ['server/types/h3.d.ts'],
        rules: {
            '@typescript-eslint/no-redundant-type-constituents': 0,
        },
    }),
    createRuleOverride({
        // TypeORM 和 better-auth 的类型定义中含有 error 类型（内部使用 any），
        // 导致联合/交叉类型中本应合法的成员被误报为冗余。
        files: [
            'server/database/**/*.ts',
            'server/decorators/**/*.ts',
            'server/utils/locale.ts',
            'server/utils/translation.ts',
            'server/utils/post-access.test.ts',
            'utils/shared/locale.ts',
        ],
        rules: {
            '@typescript-eslint/no-redundant-type-constituents': 0,
        },
    }),
    createRuleOverride({
        // composables 中使用第三方 API 类型导致的误报
        files: ['composables/use-app-fetch.ts'],
        rules: {
            '@typescript-eslint/no-unnecessary-type-parameters': 0,
        },
    }),
    createRuleOverride({
        files: ['lib/auth.test.ts'],
        rules: {
            '@typescript-eslint/no-unnecessary-type-parameters': 0,
        },
    }),
)
