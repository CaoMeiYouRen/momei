# 墨梅博客 开发规范文档

## 1. 核心原则 （Core Principles）

- **模块化与组件化**: 遵循高内聚低耦合原则，提升代码的可维护性与复用性。
- **降低耦合度**: 纯函数（纯逻辑）与副作用代码分层，公共逻辑迁移到 `utils/**` 或可复用 hooks；核心模块依赖方向单向、可注入。
- **提升复用率**: 重复逻辑抽象为 composable、指令或 util，删减样板代码（表单、API 包装、校验等）。
- **类型安全**: 全面使用 TypeScript。严禁使用 `any`，在不确定类型时优先使用 `unknown` 配合类型守卫 （Type Guards）。
- **显式假设原则**: 需求、边界、输入契约或运行前提不清晰时，必须先暴露假设并澄清；禁止靠默认猜测直接推进实现。
- **搜索优先原则**: 当需要外部信息、排查未知问题或验证假设时，必须优先使用搜索工具获取一手信息，严禁仅凭模型记忆生成答案。详见 [AI 协作规范 - 搜索优先](./ai-collaboration.md#14-信息获取与搜索优先-search-first)。
- **最小变更原则**: 修改代码时应聚焦于目标本身，尽量减少对无关代码的触动，避免引入不必要的副作用。
- **实用性优先**: 避免过度设计。在引入新功能或重构前，需评估其在生产环境的真实价值与成本（ROI 分析）。
- **简洁实现原则**: 优先选择满足当前验收标准的最小方案；未经明确要求，不预埋一次性抽象、额外配置或未来场景扩展点。
- **决策梯子原则**: 实现功能前，按以下顺序逐步判断，哪一级站住就停：
  1. 这个功能真的需要做吗？→ 不需要就跳过（YAGNI）
  2. 代码库里已经有了？→ 复用，别重写
  3. 项目已安装的依赖能解决？→ 用现有依赖，别加新的
  4. 能用 composable / util 封装？→ 封装复用
  5. 能一行搞定？→ 一行
  6. 实在不行：写最少能工作的代码
  
  注意：梯子跑在理解之后，不是代替理解。必须先读完相关代码、追踪调用链，然后才爬梯子。

## 2. 代码风格与规范 （Code Style & Standards）

### 2.1 命名规范

- **文件命名**: 统一使用 **kebab-case** （小写字母 + 连字符），例如 `article-card.vue`, `date-utils.ts`。
- **工具函数**: 命名应清晰且具有描述性，动词开头，如 `formatDate`, `getUserById`。
- **Schema 与类型命名**: 使用 **PascalCase**，例如 `UserProfile`, `ArticleSchema`；Schema 的字段则应该使用 **camelCase** 风格。

### 2.2 逻辑控制

- **Early Return**: 优先使用 `return` 提前结束函数执行，减少 `if/else` 嵌套层级，保持代码扁平化。
- **复杂度控制**: 定期审查代码复杂度 （Cyclomatic Complexity），避免过长的函数和深层嵌套。
- **规划与评估规范**: 涉及项目路线图、阶段性任务规划及评估，请严格遵循 [项目规划与评估规范](./planning.md)。

### 2.2.1 注释规范 （Comment Standards）

- **注释只解释关键点**: 注释应优先说明“为什么这样写”“边界条件是什么”“有哪些隐含约束/副作用”，而不是把代码表面行为再复述一遍。
- **复杂逻辑必须补注释**: 涉及复杂分支、状态切换、兼容性兜底、协议契约、性能或安全取舍的代码，应添加简洁且可维护的注释，帮助后续维护者快速理解关键意图。
- **函数注释按可读性准入**: 当函数职责、参数约束、返回值语义、副作用或跨层调用契约无法仅从命名直接看出时，应补充函数级注释；`export` 导出的函数默认应有简要用途说明，除非实现非常简单且命名已经足够自解释。
- **函数级注释优先使用 JSDoc**: 对需要保留函数前说明的导出函数、复用工具函数和复杂函数，优先使用简短 JSDoc，便于编辑器悬浮提示、参数提示与后续复用；但内容仍应聚焦用途、边界、返回语义与副作用，不要把类型签名或函数名机械重写一遍。
- **禁止无效或过量注释**: 不得对每一行、每个变量、每个赋值动作机械加注释；也不得使用与类型、函数名、字面代码完全重复的“废话注释”。
- **注释必须随实现同步**: 修改逻辑时，必须同步更新或删除过时注释。若注释已无法准确描述当前实现，应优先删除或重写，避免注释漂移。
- **禁止流程编号残留**: 注释与测试名（含 `it('...')` 描述）不得包含规划 / 任务 / 审计编号（如 `T405`、`P1-1`、`RG-B01`、`Phase 66`、`候选 #14` 等形态，含中文冒号形式）。例外仅两类：代码内真实常量（如 `E401`）与**带文档路径或章节名的导航指针**（如"见 `docs/plan/todo.md`「已知缺口 G2」"）；孤立编号必须清理，保留编号后的解释正文。
- **简化标记约定**: 当主动选择简化实现时，必须使用 `// lean:` 注释标记，包含两个信息：
  - 当前简化的上限
  - 什么时候该升级
  
  示例：
  ```typescript
  // lean: global lock, per-account locks if throughput matters
  // lean: single query, batch if > 1000 items
  // lean: sync validation, async if file upload added
  ```
  
  配套工具：`pnpm governance:audit:lean-markers` 可 grep 全仓库的 `lean:` 注释，生成技术债账本。

### 2.2.2 实现决策准则 （Implementation Decision Rules）

- **先定位直接控制面**: 修改前先锁定真正决定行为的代码路径、一个可证伪的局部假设，以及一条最低成本的区分性验证；不要先做大范围代码考古。
- **先做最小可验证改动**: 第一轮实现应优先选择可快速验证的最小改动，而不是一次性铺开整套重构或抽象。
- **改动与目标一一对应**: 每一处新增、删除或重写都应能直接追溯到当前需求、验收标准或修复目标；顺手清理无关代码不视为默认允许。
- **首次改动后立即验证**: 完成第一处实质改动后，应优先执行与该切片最相关的定向测试、类型检查或等价验证，再决定是否继续扩写。

### 2.3 样式规范 （CSS/SCSS）

- **复用优先**: 优先使用 `assets/styles` 下定义的全局变量 （Variables） 和混合宏 （Mixins）。
- **一致性**: 确保新样式符合 UI 设计文档 (`../design/ui.md`) 的整体风格。
- **禁止使用 `!important`**: 严禁在普通组件和全局样式中使用 `!important` 关键字。
    - 理由：它会破坏 CSS 的层级结构和权重系统，导致维护困难。
    -  Ausnahme （例外）：在某些无法控制的第三方样式覆盖或**邮件模板** （MJML/Email HTML） 等特殊兼容性场景下可以酌情使用。
    - **强制要求**：如果开发者认为在常规开发中**必须**使用该关键字，则必须在代码注释中说明原因，并**事先获得用户或架构师的专门批准**。
    - **已知冲突 （Known Conflict）**：目前全站禁用 `!important` 与“用户自定义主题 CSS”存在潜在权重冲突（用户自定义样式可能无法覆盖默认样式）。该问题将通过增强 CSS 变量系统或引入 CSS `@layer` 的技术手段解决，不应作为恢复滥用 `!important` 的理由。
- **纯 SCSS**: 禁止在样式文件中使用任何 CSS-in-JS 语法或工具（如 `styled-components`、`emotion`、`tailwindcss` 等）。所有样式必须以纯 SCSS 形式编写，确保样式的可维护性和一致性。

### 2.4 目录规划与依赖约束 （Directory Structure & Dependencies）

- **项目目录结构**:
    - `components/`: Vue 组件目录。
    - `pages/`: Nuxt 页面路由目录。
    - `styles/`: 样式文件目录 （SCSS）。
    - `public/`: 公共静态资源目录（如图片、字体等）。
    - `plugins/`: Nuxt 插件目录。
    - `middleware/`: 路由中间件目录。
    - `composables/`：Vue 组合式 API 目录。
    - `layouts/`： 布局目录。
    - `libs/`: 第三方库封装目录。
    - `types`/: TypeScript 类型定义目录。
    - `tests/`: 测试代码目录。
    - `scripts/`: 项目级自动化脚本目录；长期复用的脚本必须按领域分组到 `scripts/<domain>/`，例如 `scripts/ai/`、`scripts/docs/`、`scripts/i18n/`、`scripts/perf/`、`scripts/setup/`。
    - `utils/`: 工具函数目录。
        - `utils/shared/`: 不依赖 Nuxt/Node 的纯函数与常量，可直接被前后端复用。
        - `utils/web/`: 只在客户端使用的逻辑（浏览器 API、窗口状态、组件 helper）。
    - `server/`: 服务器端代码目录。
        - `server/api/`: API 路由目录。
        - `server/middleware/`: 服务器中间件目录。
        - `server/utils/`: 仅服务端可用的工具函数（数据库、文件系统）。
        - `server/database/`: 数据库相关代码目录。
    - `docs`：文档目录

- **依赖约束**:
    - `shared` **不得引用** `web` 或 `server`。
    - `web` 可以引用 `shared`，但 **禁止反向依赖**。
    - `server` 可以引用 `shared`，但 **禁止反向依赖**。
    - **入口管理**: 通过 `barrel` 文件（index.ts）暴露统一入口，避免跨层误引用。
    - **纯函数复用基线**: 新增字符串裁剪、空串转 `null`、ASCII slug 归一化、base URL 拼接、分隔列表解析、去重归一化等无副作用逻辑时，优先收敛到 `utils/shared/` 的窄工具文件（如 `string-list.ts`、`coerce.ts`、`slug.ts`、`url.ts`），禁止在页面、Composable、Service 中重复手写 `value?.trim() || null`、`trim -> lowerCase -> replace(...)`、`endsWith('/') ? ... : ... + '/'`、`split -> trim -> filter -> Set` 等等价流水线。

### 2.5 代码生成准则 （Code Generation Guidelines）

AI 在生成代码时应严格遵守以下约定：

1.  **TypeScript 优先**: 所有新代码必须使用 TypeScript，严禁使用 `any` 类型，必须定义明确的接口或类型。
2.  **Vue 风格**: 统一使用 `<script setup lang="ts">` 语法及组合式 API。
3.  **样式规范**: 使用 SCSS 编写样式，遵循 BEM 命名规范，禁止使用内联样式。优先复用全局变量和 Mixins。
4.  **国际化 （i18n）**: UI 文本必须使用 `nuxt-i18n` 的 `$t()` 函数包裹，禁止硬编码中英文字符串。国际化的字段名称（Key）应该是**小写+下划线 （snake_case）**，但项目中已经使用小写+连字符 （kebab-case） 的现有字段除外。
5.  **文件命名**: 统一使用 kebab-case 格式 （如 `article-card.vue`)。
6.  **SEO 优化**: 每个页面及文章详情页必须配置 `useHead` 或 `definePageMeta` 中的 SEO 信息。
7.  **文件行数预算（改动前必查）**: 修改既有文件前，先核对目标文件的当前行数与 eslint `max-lines` 上限（全局默认 800 行，测试文件放宽至 1000 行，其余豁免见 `eslint.config.js` 的 `lineRuleOverrides`）。预估新增行数（逻辑 + JSDoc + 注释）超出余量时，**在方案阶段**规划压缩（JSDoc 单行化、中间变量内联、数组字面量合并）或拆模块，禁止"改完 → 超限 → 反复压缩 → 反复重验"的循环。行数压缩属于纯格式化改动，应与逻辑改动解耦，最后一次性压缩 + 一次 eslint + 一次定向测试即可。此约束针对**单文件总行数**，区别于 §2.8 提交规模限制（单次 commit diff 新增行数）。
8.  **`.mjs` 脚本函数默认参数类型标注**: 在 `allowJs` 模式下（如 `scripts/**/*.mjs`），函数参数默认值 `= []` 会被 TypeScript 推断为 `never[]`，调用方传入对象数组时测试文件会报 `TS2322`/`TS2353`。给被测试调用的 `.mjs` 函数添加 JSDoc `@param` 类型标注（含可选字段），TS 才能正确推断参数类型。

### 2.5.1 SCSS 样式治理规范 （SCSS Style Governance）

#### `@extend` 使用规范

项目 stylelint 规则 `scss/at-extend-no-missing-placeholder`（来自 `stylelint-scss@1.0.0+`）要求 `@extend` 必须使用 placeholder selector（`%placeholder`），不能使用普通类选择器。

**原因**：
1. 使用类选择器（`.class`）配合 `@extend` 通常会生成更多 CSS 代码
2. Sass 专门引入了 placeholder selector（`%placeholder`）就是为了与 `@extend` 配合使用
3. Placeholder selector 不会被编译到最终 CSS 中，只作为模板存在

**正确示例**：
```scss
// 定义共享样式（使用 %placeholder）
%auth-card {
    width: 100%;
    max-width: 400px;
    background: var(--p-surface-card);
    border: 1px solid var(--p-surface-border);
}

// 使用共享样式（@extend %placeholder）
.login-card {
    @extend %auth-card;
}
```

**错误示例**：
```scss
// ❌ 错误：使用普通类选择器
.auth-card {
    width: 100%;
    max-width: 400px;
}

.login-card {
    @extend .auth-card;  // stylelint 会报错
}
```

#### `%placeholder` 嵌套禁止

**禁止将 `%placeholder` 嵌套在另一个 `%placeholder` 内部。**

嵌套时，Sass 会将内部 placeholder 编译为**复合选择器**（如 `%parent %child`），导致组件以 `.component__child` 独立调用 `@extend %child` 时无法匹配，样式**静默不输出**（无构建警告、无运行时错误）。

**错误示例**（本项目中真实出现的 BUG）：
```scss
// ❌ 错误：%auth-card-header 嵌套在 %auth-card 内部
%auth-card {
    width: 100%;
    // ...
    
    %auth-card-header {          // → 编译为 %auth-card %auth-card-header
        display: flex;
        align-items: center;
    }
}

// 页面组件尝试使用：
.login-card__header {
    @extend %auth-card-header;   // ❌ 无法匹配复合选择器，样式静默不生效
}
```

**正确示例**：
```scss
// ✅ 正确：所有 %placeholder 保持顶层平坦
%auth-card {
    width: 100%;
    // ...
}

%auth-card-header {
    display: flex;
    align-items: center;
}

// 页面组件分别 extend：
.login-card {
    @extend %auth-card;
}

.login-card__header {
    @extend %auth-card-header;   // ✅ 正确匹配
}
```

#### 样式重复治理策略

当多个组件共享相同时式时，应按以下优先级选择治理方案：

1. **提取共享 SCSS 文件**（推荐）
   - 创建 `styles/components/_component-name.scss` 或 `styles/pages/_page-name.scss`
   - 使用 `%placeholder` 定义共享样式
   - 在组件中使用 `@use` 导入并 `@extend`

2. **使用 Mixin**（适用于需要参数化的场景）
   ```scss
   @mixin button-base($padding: 0.75rem 1.5rem) {
       padding: $padding;
       border: none;
       border-radius: 0.5rem;
   }
   ```

3. **使用 CSS 自定义属性**（适用于主题变量）
   ```scss
   :root {
       --spacing-sm: 0.5rem;
       --spacing-md: 1rem;
   }
   ```

### 2.5.2 语言标识规范 （Locale Identifier Standard）

为了避免 `better-auth-localization` 与 `primelocale` / `Nuxt i18n` 两套标识并存带来的歧义，项目当前采用以下统一口径：

- **项目内部规范**: 一律以 `i18n/config/locale-registry.ts` 中定义的 `AppLocaleCode` 为准，即 `zh-CN`、`en-US`、`zh-TW`、`ko-KR`、`ja-JP`。
- **适用范围**: 路由 locale、`i18n/locales/<locale>/` 目录名、前端语言切换、页面渲染、SEO、sitemap、feed、数据库中的业务语言字段，均使用 `AppLocaleCode`。
- **认证边界例外**: `better-auth-localization` 仍使用其内置标识（如 `zh-Hans`、`zh-Hant`、`default`），但这些值**只允许存在于认证插件适配层与输入归一化过程**，不能作为项目内部事实源继续扩散。
- **输入归一化**: 外部请求头、Cookie、查询参数或第三方库返回的 locale，可先经过 `server/utils/locale.ts` 与 `i18n/config/locale-registry.ts` 映射后再进入业务逻辑。
- **禁止事项**: 新代码不得把 `zh-Hans`、`zh-Hant` 或 `default` 直接写入 `Locale Registry`、翻译目录、页面路由、SEO 输出或通用业务类型中。

迁移策略说明：

- 当前不主动把全站切换到 `better-auth-localization` 的标识体系。
- 维持现有 `zh-CN` / `en-US` / `zh-TW` / `ko-KR` / `ja-JP` 方案，可最大限度降低 i18n 目录、路由、SEO 与组件库 locale（caomei-ui `registerLocale`）的迁移成本。
- 若未来要统一到另一套标识，必须先完成完整的 route、locale 资源、SEO 与存量数据迁移设计，不得局部替换。

### 2.6 Git 工作流与 Worktree 规范 （Git Workflow & Worktree）

项目采用 Git Worktree 进行多分支并行管理，详情请参阅 [Git 工作流规范](./git.md)。

- **分支职责**: 以 [Git 工作流规范](./git.md) 为单点；不再为 `fix` / `docs` 维护长期专用分支，需要隔离时用短生命周期任务分支。
- **工作树路径**: 统一采用 `../momei-[branch]` 格式，与主目录同级。
- **环境隔离**: 各工作树应保持环境独立，避免跨目录误操作。

### 2.7 提交规范 （Commit Standards）

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范，commit message 使用中文描述变更内容：

-   `feat`: 新功能
-   `fix`: 修复 Bug
-   `docs`: 文档变更
-   `style`: 代码格式调整
-   `refactor`: 代码重构
-   `perf`: 性能优化
-   `test`: 测试相关
-   `ci`: CI 配置变更
-   `build`: 构建相关
-   `chore`: 构建/工具链变动

**破坏性提交人工审查**：消息含 `!` 头部（`<type>(<scope>)!:`）或 `BREAKING CHANGE:` footer 的提交，在进入本地历史前必须完成以下审查（决策背景见 [破坏性提交人工审查决策](../design/governance/2026-11-21-breaking-change-human-review.md)）：

1.  **确认时机与主体**：提交前由项目所有者或其明确授权的人确认最终 diff 与最终提交消息；AI 自检与 `@code-auditor` Review Gate 均不替代该确认。
2.  **记录格式与位置**：在 `BREAKING CHANGE:` **之前**写入 `Breaking-Review: <确认人标识> <YYYY-MM-DD> <approved|approved-with-migration>`。确认人标识为单个 token（不含空格，默认 `owner`，也可使用 GitHub 用户名）；`approved-with-migration` 必须在提交正文或 `docs/design/governance/` 下的专题文档给出迁移路径（含受影响面与替代方案）。
3.  **完整性**：只写 `!` 而不写 `BREAKING CHANGE:` footer 视为不合规；两者同时存在时，`BREAKING CHANGE:` 仍是发布语义的稳定标记。
4.  **重确认**：确认后提交树或消息文本发生变化（含 amend）需重新确认；新增 `Breaking-Review:` 行不计入比较，已有记录行的确认人、日期或结论变更需重新确认。
5.  **合并与回退**：squash 合并由合并者确保记录进入落库消息（见 [Git 工作流规范 §3](./git.md)）；revert 保留原记录，历史提交不回补。
6.  **机检节奏**：当前以人工纪律为准，未接入针对 `Breaking-Review:` 的 `commit-msg` 机检（现有 `commit-msg` 钩子仅运行 commitlint）；本仓累计达到 3 笔破坏性提交或出现漏记时，再评估追加与其它项目同构的钩子检查。

### 2.8 提交规模与原子化改动 （Commit Scale & Atomic Changes）

为了确保代码的可追溯性与审核效率，必须严格控制每次代码改动的规模：

1.  **原子化逻辑**: 确保每一次改动都是一个**小规模**的改动。具体而言，一次提交应对应 [待办事项 （Todo）](../plan/todo.md) 中的**一个**原子条目。
2.  **规模控制**: 每一次的代码改动应该控制文件数量和**改动的行数**。建议一次提交一个 commit。单次 commit 涉及的改动文件数量**原则上不要超过 10 个**，新增行数原则上不超过 **800 行**。
3.  **超限退回拆分**: 单次审计的 diff 规模超过上述阈值时（10 个文件或 800 行新增），审计方（`@code-auditor`）必须要求调用方说明批次拆分依据；未拆分且无正当理由 → `Reject`，退回拆分后分批提交（并发分区审计时按各分区规模之和合并判定）。
4.  **单一功能点**: 每一次提交的代码都应该是与**一个特定功能点**相关的内容。如果同时修改了多个功能点，必须拆分为多次提交。
5.  **大任务拆分**: 在执行大规模改动（重构或复杂功能实现）时，应当将其拆分为多个步骤的小规模改动，并分别进行提交。
6.  **质量关卡**: 在执行 git commit 之前，必须确保代码通过了本地的质量校验（Lint + Typecheck + Test）。

### 2.9 文档编写规范 （Documentation Standards）

所有项目文档的编写必须遵循 [文档规范文档](./documentation.md)。

- 每个文件必须且只能有一个 H1 标题。
- 复杂流程优先使用 Mermaid 流程图或时序图。
- 修改代码逻辑后，必须同步更新对应的设计文档 (`../design/`)。

## 3. 技术栈与库使用指南 （Tech Stack & Libraries）

为保持项目一致性，请严格遵循以下库的使用规范，避免引入重复功能的第三方库。

| 功能领域       | 推荐库/方法             | 说明                                                                |
| :------------- | :---------------------- | :------------------------------------------------------------------ |
| **页面导航**   | `navigateTo`            | 符合 Nuxt 规范，禁止直接使用 `router.push`。                        |
| **API 请求**   | `useFetch` / `$fetch`   | SSR 场景必用 `useFetch` 以利用缓存与预取；客户端逻辑可用 `$fetch`。 |
| **日期时间**   | `useI18nDate` / `dayjs` | 模板中优先使用 `useI18nDate` 的 `d` 函数；逻辑中使用 `dayjs`。      |
| **工具函数**   | `lodash-es`             | 处理数组、对象深拷贝、防抖节流等。                                  |
| **Admin 列表** | `useAdminList`          | 所有的后台管理表格必须使用此 Composable 管理状态。                  |
| **文件操作**   | `fs-extra`              | 替代原生 `fs`，提供更友好的 Promise 支持和错误处理。                |
| **日志记录**   | `server/utils/logger`   | 统一日志格式，服务端必须使用此模块记录敏感操作。                    |

## 4. 开发流程与最佳实践 （Workflow & Best Practices）

### 4.1 新增功能

1.  **查重**: 编写新代码前，必须检查 `utils/` 或现有组件中是否已有类似实现。
2.  **复用**: 优先复用或扩展现有逻辑，避免重复造轮子。
3.  **依赖**: 仅使用 `package.json` 中已声明的依赖。如需引入新库，需经过团队讨论。

### 4.2 代码变更 （Refactoring & Changes）

1.  **影响评估**: 修改核心组件或公共方法前，必须评估对现有功能的影响。如果改动可能破坏现有逻辑，应重新设计方案。
2.  **复杂度审查**: 提交前自查代码复杂度，利用 ESLint 等工具辅助检查。

### 4.3 常用开发命令 （Common Development Commands）

本地运行时以仓库根的 `.nvmrc` 为单点事实源（`nvm use` 即可对齐），`engines`、CI 与 Docker 基础镜像同源该版本；升级口径与回退路径见 [2026-11-14 Node 26 运行时基线评估](../design/governance/2026-11-14-node-26-runtime-baseline.md)。

日常开发、构建、测试与文档站的常用入口如下（完整脚本清单见 `package.json`；新增 / 改名脚本时同步本节，不再逐条抄写实现细节）：

| 场景 | 命令 | 说明 |
| :--- | :--- | :--- |
| 开发 | `pnpm dev` | 启动开发服务器（自动打开浏览器） |
| 构建 | `pnpm build` | 生产构建（Nitro 产物在 `.output/`） |
| 静态生成 | `pnpm generate` | 生成静态站点 |
| 预览 | `pnpm preview` | 预览构建产物 |
| 单元测试 | `pnpm test` | Vitest 全量；定向用 `pnpm test <keyword>` |
| 覆盖率 | `pnpm test:coverage` | 干净全量约 8–10 分钟，CI 为最终裁决 |
| E2E | `pnpm test:e2e` / `pnpm test:e2e:critical` | Playwright；会自动重建过期产物 |
| 完整验证 | `pnpm verify` | lint + typecheck + unit + E2E，收口前执行 |
| 类型检查 | `pnpm typecheck` | `tsc --noEmit` 等 |
| 代码检查 | `pnpm lint` | ESLint；涉及 i18n 时补 `pnpm lint:i18n` |
| 样式检查 | `pnpm lint:css` | Stylelint（改 SCSS / Vue 样式时） |
| 文档检查 | `pnpm lint:md` | Markdown 检查（改文档时） |
| 文档站 | `pnpm docs:dev` / `docs:build` / `docs:preview` | VitePress；build 前会跑文档机检 |
| 治理 / 门禁 | `pnpm governance:audit:*`、`pnpm docs:check:*`、`pnpm security:alerts` | 按改动面选择，清单见 `package.json` |

阈值与检查项本身不在本文档复述：覆盖率以 `vitest.shared.ts`、行数与文档结构以 `scripts/docs/*.mjs`、包体与 CWV 以 `scripts/perf/*.mjs` 为单点。

### 4.4 脚本治理 （Script Governance）

项目允许通过 `scripts/` 目录沉淀可复用的自动化能力，但必须区分“长期脚本”与“短期脚本”，避免仓库积累只服务于一次任务的历史残留。

1.  **新增前先查重**: 在编写新脚本前，必须先检查 `scripts/**`、`package.json` 与相关规范文档中是否已经存在可复用的脚本、命令或校验流程。能复用现有脚本时，不应重复创建近似副本。
2.  **长期脚本准入**: 只有满足以下任一条件的脚本，才允许作为长期脚本进入仓库并保留在 `scripts/<domain>/`：
    -   会被 `package.json`、CI / Workflow、README、开发规范或治理文档反复引用。
    -   属于周期性回归、质量门禁、配置体检、初始化或发布流程的一部分。
    -   已经从一次性任务沉淀为跨阶段、跨成员可复用的维护能力。
3.  **长期脚本写法**: 长期脚本默认使用 Node ESM 脚本（优先 `.mjs`），并遵循以下约束：
    -   目录按领域分组，文件名使用动作导向命名，如 `check-*`、`audit-*`、`generate-*`、`split-*`。
    -   路径解析以仓库根目录为基准，禁止硬编码机器相关的绝对路径。
    -   必须提供清晰的终端输出、显式的成功 / 失败退出语义，并在必要时写明输入、输出与副作用范围。
    -   一旦进入长期维护范围，应至少在 `package.json`、工作流配置或规范文档中有一个稳定入口，避免“入库后无人调用”。
    -   若脚本服务于 ESLint / 类型债、结构复用、注释治理、文档 freshness 等长期治理主线，输出不应只停留在 pass / fail；至少应能给出可比较的计数、分桶或 delta 结果，便于跨阶段量化进度。
4.  **短期脚本策略**: 仅服务于当前任务、在任务结束后没有复用价值的脚本，默认不应作为长期资产保留在仓库中。
    -   优先使用一次性终端命令、编辑器任务或临时本地草稿，而不是直接新增受版本控制的脚本文件。
    -   如果确实需要落盘调试，临时脚本应放入 `scripts/temp/` 或等效临时目录，并明确视为任务内资产；这类脚本不得接入 `package.json`、CI、README 或规范文档。
    -   任务结束前必须删除短期脚本；未删除的短期脚本应视为治理残留，而不是默认升级为长期脚本。
5.  **回归治理**: 脚本目录属于周期性治理范围，至少要定期检查以下问题：
    -   是否存在已无入口引用、无人使用的长期脚本。
    -   是否存在临时脚本未清理、路径失效、输出失真或与当前工作流不再匹配的脚本。
    -   是否存在新增长期脚本但未同步 `package.json`、工作流或规范文档入口的情况。
    -   是否存在已经被长期主线依赖、但仍未接入固定回归入口或没有稳定 baseline 输出的治理脚本。
6.  **接入门槛**: 一旦某条治理脚本成为长期主线的正式事实源，应在同一轮把 `package.json` 入口、相应规范文档和回归接入口径同步落齐；不得长期保持“脚本文件已存在，但团队流程仍不可发现”的状态。
7.  **文档同步**: 当脚本改变团队日常开发、验证、发布或治理流程时，必须同步更新对应的规范文档与使用入口，而不是只把脚本文件留在 `scripts/` 中等待别人自行发现。

### 4.5 包命名规范 （Package Naming Convention）

本规范适用于 `packages/*` 下的 npm 包命名，以建立一致的项目标识体系。

#### 4.5.1 现有包一览

| 包路径 | npm 包名 | 类型 | 说明 |
|--------|----------|------|------|
| `packages/cli/` | `momei-cli` | CLI 工具 | 用户通过 `npx momei-cli` 或 `momei` 命令调用 |
| `packages/mcp-server/` | `momei-mcp-server` | MCP 服务 | 通过 stdio 协议供 AI 助手调用 |
| `packages/api-client/` | `@momei-blog/api-client` | 库包 | 内部共享 HTTP 客户端，供 CLI/MCP 等消费 |

#### 4.5.2 命名规则

- **CLI / 可执行工具**：使用 **unscoped** `momei-*` 前缀。理由：CLI 工具的包名会被用户直接引用（`npx momei-cli`），unscoped 更简洁，且社区惯例如此（`vue`、`nuxt`、`create-vite` 均 unscoped）。
- **库 / 内部依赖包**：使用 **scoped** `@momei-blog/*` 前缀。理由：库包作为模块被其他包导入，scope 标识项目归属，避免与社区同名包冲突，且 `@momei-blog` 是已注册的 npm 组织。
- **测试 / 内部工具包**：遵循同上规则，按实质用途判定归属 CLI 还是库包。

#### 4.5.3 决策依据

| 维度 | CLI 工具 (`momei-*`) | 库包 (`@momei-blog/*`) |
|------|----------------------|------------------------|
| 示例 | `momei-cli`, `momei-export` | `@momei-blog/api-client` |
| 用户可见性 | 用户直接调用 | 作为依赖被其他代码引用 |
| npm 命名空间 | 全局 unrestricted | 受 org scope 保护 |
| `npx` 体验 | `npx momei-cli`（短） | `npx @momei-blog/cli`（长） |
| 迁移成本 | 已有发布，不宜变更 | 新包直接从 scope 开始 |

#### 4.5.4 执行约束

- **新增包时**：根据上述规则选择命名，并在本规范中更新「现有包一览」表。
- **已有包不追溯**：`momei-cli`、`momei-mcp-server` 保持现有名称不变，不因规范变更而强行重命名。
- **例外申请**：若新增包无法按规则命名（如需要与第三方生态对齐），应在 PR 中说明理由并在本规范中注明例外。

### 4.6 构建与样式陷阱（Nuxt / Vite / Nitro / CSS）

| 陷阱 | 结论 |
|:---|:---|
| `modules/` 自动加载 | Nuxt 会自动加载 `modules/*.{ext}` 与 `modules/*/index.{ext}`；若同时在 `nuxt.config.modules` 显式登记同一文件会**重复安装**（显式项是相对路径、自动发现项是绝对路径，去重不命中）。 |
| `@nuxt/kit` `addImports()` 顺序 | 其注册的是 `imports:extend` 钩子，而 `nuxt.config` 的 `hooks` **先注册先执行**；「必须在某模块之后执行」的导入过滤写在 `nuxt.config` 的 hooks 里无效，须由排在目标模块之后的 Nuxt 模块注册。 |
| 同名自动导入冲突 | 多库并存时冲突是**静默**的（仅打印 duplicated imports，后注册者胜出）；隔离必须配「否则直接失败」的构建期护栏，不能只靠注释约定顺序。 |
| CSS 未分层优先 | 未分层样式优先于任何具名层，且该比较**先于特异性**；要覆盖未分层的第三方样式，只能用未分层 + 不低于其特异性的选择器（写在 `@layer` 内必然失效）。 |
| scoped `:global(.dark)` 编译形态 | 在 `.vue` 的 `<style scoped>` 中写 `:global(.dark) .x`（或块内 `:global(.dark) &`）时，作用域编译器可能只保留全局片段，产物变成**裸 `.dark`** 选择器，块内声明（含嵌套块）整体落到 `<html>`；自定义属性会随继承污染全站组件（实测暗色下所有 caomei 次级按钮文字色被改成 `--p-surface-100`）。暗色覆盖应改用非 scoped 样式块或 `html:root.dark` 等显式全局选择器，并以构建产物核对选择器形态。 |
| `@layer` 层序声明位置 | 层序由**文档中首次出现的 `@layer` 声明**建立，后续声明只能新增层、不能重排。`useHead` 注入的内联样式可能早于外链样式表到达文档；若由内联样式先声明自己的层，第三方库的层会被排到其后并反向胜出（表现为该库的浅色 token 压过本项目的暗色覆盖）。层序声明必须同时写入**内联样式串首行**与主样式入口，保证两种注入顺序下结果一致。 |
| Nitro treeshake | `treeshake.moduleSideEffects` 白名单会摇掉未列入包的顶层副作用（如 `pg-types` 的 `textParsers.init`），使 pg 类型解析整体退化为字符串；定位方式是产物 grep 关键字为 0 次。 |
| TypeORM 布尔列 | `type: Boolean`（构造函数）由驱动层先行 `value ? true : false`（`'f'` → `true`，transformer 无法挽救）；`type: 'boolean'`（字符串）不强转、原样透传驱动值，必须由 `CustomColumn` 的归一化 transformer 兜底——仓库统一用后者。 |
| Sass 插值 | `#{$scss-value}` 会剥掉字体名引号；需保留引号时用 `@use "sass:meta"` + `#{meta.inspect($value)}`。 |
| 不要用 `.output` 产物做验证 | Nitro 静态资源会缓存 `Content-Length`，改动产物后响应头与响应体不一致会让浏览器判定传输截断（整张样式表 `cssRules.length === 0`），制造「CSS 失效」假象；验证类实验一律改**源**后重建。 |
| `pnpm install` churn | 会重解析 specifier 为 `latest` 的传递依赖，造成无关 lockfile 变更；保持提交原子性时手工回退该处，并跑 `--frozen-lockfile` 验证一致性。 |
| 治理脚本引用传递依赖 | pnpm 严格 `node_modules` 下不可直接 `import` 传递依赖（如 `@primevue/metadata`）；回退解析 `node_modules/.pnpm/<pkg>@*/...` 并把结果落成仓库内 JSON（运行期零传递依赖）。 |
| 校验注入点与加载顺序 | 用 `nuxt/kit` 的 `loadNuxt({ cwd, dev: false, ready: false })` + `nuxt.ready()` 读 `nuxt.options.css` 与 `_installedModules`，比看产物更直接；临时脚本必须放在项目目录内（`/tmp` 下解析不到 `node_modules`），用完即删。 |
| Dockerfile 的 `COPY` 顺序 | 根 `postinstall` 是 `nuxt prepare`；若 `COPY . /app` 排在 `RUN pnpm i` 之后，安装时没有 `nuxt.config.ts` → Nuxt 回落默认启用 devtools → 加载 `@nuxt/devtools` 的 `simple-git` 默认导出 → `does not provide an export named 'default'`。修法为**双规避点**：常规路径靠 `nuxt.config.ts` 的 `devtools: { enabled: false }`，Docker 路径在 `RUN pnpm i` 前写入占位 `nuxt.config.ts`，并加静态守卫（`tests/modules/devtools-simple-git-override-guard.test.ts`）。 |
| Nitro node-file-trace 漏收子路径导出 | 经**子路径导出**访问的包（如 `@primeuix/utils/object`）只被收集到 `package.json`、漏收 `dist/**`，构建成功但产物启动即 `ERR_MODULE_NOT_FOUND`（E2E / 视觉 / Lighthouse 才整片红）；对症手段是 `nitro.externals.inline` 交 bundler 处理，修复前确认无其他消费者依赖被漏收的副本。 |
| Sentry v11 sourcemaps 迁移 | v11 移除 `sourceMapsUploadOptions`；v10 的 `enabled: false` 等价迁移是 `sourcemaps: { disable: true }`，**不要**改成 `'disable-upload'`（会重新开启 hidden sourcemap 生成与 debug id 注入，属行为变更）。 |
| `useI18n()` 在 setup 外抛错 | `vue-i18n@11` 在 `getCurrentInstance() === null` 时抛 `MUST_BE_CALL_SETUP_TOP`；在事件处理器 / 异步函数内内联调用会静默失效（表现为点击后无反应）；须使用 setup 顶层解构的 `t` / `locale`。 |
| Nuxt 构建锁残留 | `pnpm test:visual` 的构建进程被 kill 后会留下 `node_modules/.cache/nuxt/output-*.lock`，下一次 build 报 "Another Nuxt build is already running"；按提示清理 PID 或删除锁文件即可。 |
| 探针服务未清理 | 手工启动 `.output/server/index.mjs` 做探针后必须显式 kill 并 `ps` 复核，否则后续 parity / E2E 会连到错误环境，表现为 `networkidle` 超时或 401 循环。 |
| `pkill -f` 匹配自身 | `pkill -f "PORT=3011"` 会匹配到执行该命令的 shell 自身（命令行含同样字符串）并把自己杀掉；停服务应改用更精确的模式（如 `node .output/server/index.mjs`）或按 PID。 |
| Nuxt 组件目录前缀 | `components/admin/settings/setting-input.vue` 的组件名是 `AdminSettingsSettingInput`；模板里写短名会**静默**解析为未知元素，页面少渲染控件且 typecheck / 单测都不报错，必须显式 import 或写全名（迁移期细则见迁移方案 §6.2 执行提示 5）。 |
| BEM 提权打死子元素 | 给块级选择器提特异性（`.a.a`）会把同块 `&__x` 编译成 `.a.a__x`，子元素样式全部失效；提权只改块级，`&__x` 留在单类块内。 |
| `--p-*` token 新增 | `--p-*` 已清零（第七十二阶段条目 3）；新增样式一律引用 `--caomei-*`（语义角色）或 `--m-*`（项目调色板），`pnpm governance:check:token-map -- --fail-on-residual` 对任何残留判红；映射与派生口径见 [PrimeVue token 映射表](../design/governance/2026-11-08-primevue-token-mapping.md)。 |
| Node 大版本切换后的原生模块 | 改完 `.nvmrc` / `engines` / CI / Docker 后必须 `pnpm rebuild better-sqlite3`，并确认预编译包与当前运行时 ABI 匹配（细节与证据见 [Node 26 基线治理](../design/governance/2026-11-14-node-26-runtime-baseline.md)）。 |
| 容器内 `apk add` 挂死 | 构建环境 DNS 只回 AAAA 且无 IPv6 路由时，`apk add` 会长时间无响应；`docker build --add-host dl-cdn.alpinelinux.org:<IPv4>` 可绕行，Dockerfile 不必改。属构建机网络问题，CI 与官方镜像不受影响。 |
| 归一化被 assignDefined 覆盖 | `assignDefined(entity, input, keys)` 会用原始 input 覆盖此前对同名字段的清洗（如先 `trim()` 的 `name` / `url`）；「先归一化再 assign」的写法必须把归一化下沉到 assign 之后或只保留一处。 |

### 4.7 依赖与锁文件陷阱（Dependabot / pnpm / CI）

| 陷阱 | 结论 |
|:---|:---|
| 精确锁定 ≠ 升级拦截 | Dependabot 仍会对精确值开抬版 PR（本仓实证见 [迁移方案 §3.8](../design/governance/2026-09-18-primevue-to-caomei-ui-migration-plan.md)；此类 PR 只改 `package.json` 与锁文件），绕过「读 `BREAKING CHANGES` + 重跑回归」的纪律；在飞依赖须配 `.github/dependabot.yml` 的 `ignore` 或改走人工升级。 |
| 区间 override 不收敛 | `"pkg": "~4.6.0"` 之类区间 override 不会把已并存的多个补丁位收敛成一个，`pnpm install --lockfile-only` 复用陈旧解析、产物逐字节不变；lockstep 类 override 一律写精确值。 |
| CONFLICTING PR 不跑 CI | 有冲突的 PR 无法生成 merge ref，`pull_request` 工作流完全不触发（表现为「CI 没跑」）；且 `pull_request` 校验的是 merge commit，master 的坏状态会污染所有 PR——排查先确认 master 自身是否绿。 |
| base 锁文件损坏 | master 锁文件不可解析会让 Dependabot 整体停摆（评论 `can't parse your pnpm-lock.yaml`），修好即恢复；「依赖 PR 全部冲突且不更新」优先怀疑此项。 |
| 镜像源解析不到新版本 | 本地源为 npmmirror 时重解析刚发布的版本会 `ERR_PNPM_NO_MATCHING_VERSION`；锁文件重解析类操作统一加 `--registry=https://registry.npmjs.org/`。 |
| 误用 `--ignore-scripts` | 它会连 `pnpm-workspace.yaml` 的 `allowBuilds`（`better-sqlite3` / `sharp` / `esbuild` 等）一并禁用，造成原生模块缺失且隐藏根因；用显式占位配置替代。 |
| 多段提交信息的换行 | 统一口径见 [Git 规范 §5](./git.md)（`git commit -F <file>` 或 heredoc，勿用双引号内联 `\n`）。 |
| lockfile 重复 mapping key | Dependabot 基于旧基线生成的锁文件被 rebase 合并后会残留重复 mapping key（同一包在 `packages` / `snapshots` 各一份），pnpm 报 `ERR_PNPM_BROKEN_LOCKFILE duplicated mapping key`；PR 阶段不暴露，scheduled 工作流首跑才炸。最小修复：逐字节确认重复块等价后删掉多余块（纯删除、零依赖漂移），**禁止 REGENERATE**（会把 `^` 范围整体抬版）。 |
| typecheck 失败是否源于锁文件漂移 | 先看报错包是否被抬版：lockfile 损坏触发的重新解析可能把某依赖抬到移除了导出符号的版本（如 `genericOAuthClient`），表现为 `TS2305`；`--frozen-lockfile` 下 typecheck 通过即可证明是漂移而非代码问题。 |
| 精确版本升级的最小锁文件改法 | 复原 HEAD 的 `pnpm-lock.yaml` 后只手改三处（importer 的 specifier / version、`packages:` 键 + integrity、`snapshots:` 键），再以 `pnpm install --frozen-lockfile` 验证；可避免 `pnpm add` 重解析无关包（`electron-to-chromium` / `node-releases` / `rollup` 等）。 |
| 裸名 override 跨主版本 | 会把声明安全旧主版本的消费者（如 eslint 的 minimatch `^3`）一并抬到新主版本，掩盖上游兼容问题；应改按父级 scoped override，只动落在受影响区间的消费者。 |
| `brace-expansion` 补丁按主版本分流 | 各主版本需独立补丁位；裸名 override 会把 1.x 依赖拽到 5.x，minimatch 3/5 直接报 `expand is not a function`。补丁位清单以实现文件与地板守卫为准（`pnpm-workspace.yaml`、`tests/scripts/dependency-vulnerability-floor.test.ts`）。 |
| minimatch 11 移除 `makeRe` | `eslint-plugin-import-x` 4.17.1 的 `no-internal-modules` 具名导入会 ESM 链接失败，需同批升到 4.18.1（改用 `Minimatch`）。 |
| glob 7 不参与抬版 | glob 7 与 minimatch 11 不兼容（`set` 行内 Matcher 对象），commitizen 对 glob 14 的 ESM interop 也会失效（`_glob.default.sync` 为 undefined）；glob 7 链保留在安全区。 |
| bundled 依赖无锁文件依赖边 | 包内自带的 `npm/node_modules/*` 不建锁文件依赖边，Dependabot / pnpm audit 均不计入，也无法用 override 修复；只能升级上游或登记边界。 |
| scoped override 的校验盲区 | `security:validate-overrides` 按 advisory 比对，不覆盖父级 scoped override；需直接对锁文件断言「受影响版本区间为空集」，并做注入式判别力自检。 |
| 升级前先比产物差异面 | 手工改锁文件前用 `npm pack` + `diff -rq` 对比新旧版本；若 `.js` / `.mjs` / `.css` / `.vue` 运行时产物逐字节一致，升级可只做版本 / 证据 / 门禁复跑，不必重采视觉基线。 |

## 5. 安全规范 （Security）

- **XSS 防护**:
    - 严格检查所有涉及用户输入并渲染到页面的环节。
    - 使用适当的清理库 （Sanitizer） 处理 HTML 内容。
    - Vue 模板中默认自动转义，但在使用 `v-html` 时必须格外小心。

## 6. 提交前检查 （Pre-commit Checks）

在提交代码 （Git Commit） 之前，开发者**必须**确保本地环境通过以下所有检查。建议配置 `husky` 的 `pre-commit` 钩子自动执行。

1.  **Review Gate 检查**:

    - 任何改动在提交前都必须至少经过一轮 review；代码、配置、脚本、规划文档、规范文档与其他 Markdown 文档均不例外。
    - review 结论必须明确记录“通过条件 / 阻塞原因 / 问题列表”之一；若问题列表尚未闭环，不得继续提交。
    - 若改动涉及代码，review 必须同时检查注释是否充分、准确且不过量，重点确认复杂逻辑和导出函数的说明是否合理，以及是否存在注释漂移。

2.  **代码风格检查**:

    ```bash
    pnpm run lint
    ```

    - 确保无 ESLint/Stylelint 报错。
    - `pnpm run lint` 默认只承担常规 TS / Vue / JS 检查；若改动涉及 `i18n/locales/**`、locale 模块注册、翻译 key 治理，需额外执行 `pnpm run lint:i18n`。
    - 若改动涉及 `i18n/locales/**`、locale 模块装配、后台页面新增翻译 key 或共享组件命名空间调整，还需执行 `pnpm run i18n:audit:missing`；若是定向补某个语种 / 模块，补充执行 `pnpm run i18n:check-sync -- --locale=<locale> --module=<module> --fail-on-diff`。

3.  **类型检查**:

    ```bash
    pnpm run typecheck
    ```

    - 确保无 TypeScript 类型错误。

4.  **按改动类型补充验证**:

    - 若改动涉及 Vue / SCSS、全局样式或样式治理，需额外执行 `pnpm run lint:css`。
    - 若改动涉及 Markdown、规划、规范、README 或其他文档，需额外执行 `pnpm run lint:md`。
    - **注意**: `lint-md` 的 `no-half-width-punctuation` 规则已禁用（会将 `()` 全局替换为 `（）`）。详见 `.lintmdrc` 配置。

5.  **测试检查**:

    - 默认执行与当前改动直接相关的定向测试。
    - 命中 [测试规范](./testing.md#6-高效测试策略-efficient-testing-strategy) 中的全量测试准入条件时，再执行 `pnpm run test`。
    - 命中跨模块流程、发布前收口、高风险或跨模块 Hotfix，或需要 E2E 证据链的场景时，升级执行 `pnpm run verify`。

    ```bash
    # 默认：定向测试
    pnpm test app-header

    # 命中全量测试准入条件时
    pnpm run test

    # 命中完整收口条件时
    pnpm run verify
    ```

    - 确保本次改动所需的最低验证要求全部通过。

**注意**: 任何未通过上述检查的提交将被视为不合规，CI 流水线将会拦截此类合并请求。

## 7. 配置读取规范 （Configuration Access Standards）

为了实现“零配置”和“热生效”，项目中严禁直接在业务逻辑中使用 `process.env`（基础设施配置与**仅服务端可见的私有密钥**除外，如 `DATABASE_URL`；后者的读取时机见 §7.1）。

- **后端 （Server）**: 
    - 统一使用 `server/services/setting.ts` 中的 `getSetting(key)` 或 `getSettings([keys])` 方法。
    - 优先考虑从 `event.context.settings` （待实现） 中读取已注入的配置以提升性能。
- **前端 （Frontend）**:
    - 统一使用 `useMomeiConfig()` Composable。
    - 避免强依赖 `useRuntimeConfig()`，除非是真正的构建时静态变量。

### 7.1 构建期与运行期的注入口径 （Build-time vs Runtime）

`nuxt.config.ts` **只在构建期执行**；Nuxt 的运行期环境变量注入只认 `NUXT_*` 前缀（映射到 `runtimeConfig` 的对应 key）。两者混用会造成「本地正常、生产静默失效」——2026-11 的社交登录可用性缺陷即属此类。

- **私有 `runtimeConfig` 不得用 `process.env` 初始化**：非 `NUXT_` 前缀的密钥在构建机上通常为空，会把空值烘焙进产物；若构建机恰好有值，密钥则被固化进镜像。私有配置只声明 key 与字面量默认值（如 `''`），服务端在**运行期**读取环境变量（或使用 `NUXT_` 前缀运行期覆盖）。
- **依赖私有变量的派生值不得写入 `public` 配置**：例如「某 OAuth 提供方是否可用」依赖 clientSecret，若在 `nuxt.config` 里算成布尔值，生产环境会永久为 `false`。此类能力应由服务端**按请求**注入（`.server.ts` 插件写 `useState`，见 `plugins/social-providers.server.ts`），页面读取该状态。
- **不要为「读一个配置」新增 API 路由**：本仓的 Nitro 类型化 `$fetch` 已接近 TS 递归上限，新增任意路由会触发既有多处 `$fetch<T>` 的 `TS2589`（2026-11 实测）。需要按请求下发配置时优先 `useState`（payload 自带序列化）。
- **构建期专属配置要显式标注**：如 `nitro.storage` 的驱动选择（`KV_REST_API_URL`）、`i18n.baseUrl` / sitemap 站点地址等，只在构建期生效；文档与注释须写清，避免被误当成运行期开关。
- **回归守卫**：`tests/modules/runtime-config-env-injection.test.ts` 静态校验上述口径，改动 `nuxt.config` 的 `runtimeConfig` 结构时应先看该用例。

## 8. 文档规范 （Documentation Standards）

为了保证文档的可维护性和清晰度，所有文档编写应遵循本项目的 [文档规范](./documentation.md)。

-   **核心原则**: 结构化、模块化、国际化同步。
-   **存储要求**: 按照功能分类存放于 `docs/` 各子目录；模块总设计放在 `design/modules/`，专项治理 / 增量设计 / 阶段复盘放在 `design/governance/`。
-   **门户同步**: 核心变更需同步更新根目录 `README.md`。

## 9. 相关文档

- [AI 代理配置](../../AGENTS.md)
- [项目计划](../plan/roadmap.md)
- [UI 设计](../design/ui.md)
- [API 设计](../design/api.md)
- [测试规范](./testing.md)

## 10. 代码示例 （Code Examples）

### 10.1 Vue 组件模板 （SCSS + i18n + BEM）

```vue
<template>
    <div class="article-card">
        <h2 class="article-card__title">{{ $t("components.title") }}</h2>
        <slot />
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n();
defineProps<{ title?: string }>();
</script>

<style lang="scss" scoped>
.article-card {
    padding: 1rem;
    border-radius: 0.5rem;
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);

    &__title {
        font-size: 1.25rem;
        font-weight: 700;
        color: #111827;
    }
}

:global(.dark) .article-card {
    background-color: #1f2937;
    &__title { color: #fff; }
}
</style>
```

### 10.2 API 路由模板

```typescript
// server/api/posts.get.ts
export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    return { code: 200, data: [] };
});
```
