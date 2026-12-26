# ESLint / 类型债与规则收紧治理

## 1. 概述

第三十阶段的“ESLint / 类型债与规则收紧治理 (P1)”沿长期主线推进了两轮窄切片：先完成 `utils/shared` 生产源码范围的 `@typescript-eslint/no-explicit-any`，再继续把同一条规则推进到 `server/utils` 中命中继续集中的底层工具文件组。

当前阶段继续沿用同一口径推进后续窄切片：先把 `@typescript-eslint/no-non-null-assertion` 在 `composables/` 子桶中的真实生产命中重新冻结，再继续只对回滚边界足够窄的单文件链路做收敛；在目录级 ESLint 被既有 `max-lines` 告警阻塞时，只做最小重复代码复用，不把 `composables/**` 一次性扩写成更大的目录级治理。

## 2. 本轮范围与非目标

### 2.1 执行范围

- 规则配置：`eslint.config.js`
- composables 切片：`composables/use-post-editor-io.ts`、`composables/use-asr-direct.ts`、`composables/use-post-editor-voice.ts`、`composables/use-tts-task.ts`、`composables/use-upload.ts`、`composables/use-asr-task.ts`、`composables/use-admin-ai.ts`、`composables/use-admin-i18n.ts`、`composables/use-post-editor-auto-save.ts`、`composables/use-onboarding.ts`、`composables/use-post-editor-page.helpers.ts`、`composables/use-tts-volcengine-direct.ts`、`composables/use-post-editor-ai.ts`
- API 单文件切片：`server/api/categories/index.get.ts`
- 广告配置类型切片：`types/ad.ts`、`server/services/adapters/base.ts`
- `no-non-null-assertion` 单文件 / 双文件切片：`server/services/ad.ts`、`utils/shared/citable-content.ts`
- 既有工具复用点：`utils/web/audio-compression.ts`
- shared Markdown 渲染器：`utils/shared/markdown.ts`
- server 工具组：`server/utils/object.ts`、`server/utils/pagination.ts`
- 文档站导航：`docs/.vitepress/config.ts`
- 当前阶段待办与回归记录：`docs/plan/todo.md`、`docs/reports/regression/current.md`

### 2.2 非目标

- 不把 `@typescript-eslint/no-explicit-any` 外溢到全仓生产源码、测试、脚本或整个 `server/**` / `composables/**`。
- 不把本轮扩写为 `no-unsafe-*`、`prefer-nullish-coalescing`、`no-unused-vars` error 化，或“全仓 any 清零”工程。
- 不重写 Markdown 渲染能力、容器语法或图片占位符行为；本轮只做类型收敛与规则上收。

## 3. 候选规则与准入结论

### 3.1 本轮筛选结果

- `@typescript-eslint/prefer-nullish-coalescing`：历史采样仍是千级命中，不符合本轮“命中有限、回滚清晰”的准入要求。
- `@typescript-eslint/no-non-null-assertion`：当前生产源码命中跨 `server/**`、`composables/**` 与前端表单链路，回滚边界还不够窄，不适合在本轮直接上收。
- `@typescript-eslint/no-explicit-any`（`utils/shared` 生产源码范围）：当前生产命中集中在 `utils/shared/markdown.ts`，显式 `any` 共 `7` 处，均位于 MarkdownIt 渲染器回调与容器插件接线点，是当前最适合一次清零的窄边界热点。

### 3.2 准入结论

- 本轮只上收 `utils/shared/**/*.{ts,tsx,mts,cts}` 的 `@typescript-eslint/no-explicit-any`，并继续排除 `*.test.*`、`*.spec.*`、`tests/**` 与 `scripts/**`。
- 选择该切片的原因：`utils/shared` 属于高复用层；当前命中几乎集中在单文件；替换方式可依赖现有 `MarkdownIt` 实例推导出的参数类型完成，不需要引入新依赖或更大范围的范型重构。

### 3.3 第二轮筛选与最终收口结论

- `@typescript-eslint/no-explicit-any` 下一候选：`server/utils/object.ts` 与 `server/utils/pagination.ts` 两文件组当前生产命中共 `2` 处，均位于底层工具函数，且各自有同级测试文件，符合“命中继续集中、回滚边界清晰”的准入要求。
- `@typescript-eslint/no-non-null-assertion` 分桶采样：`server` 约 `15` 处，集中在设置、鉴权与服务层上下文；`composables` 约 `8` 处，集中在广告注入与后台 AI 管理；前端表单组约 `25+` 处，集中在设置管理器、编辑器与管理表单链路。
- 分桶结论：`server` 与前端表单组当前都不适合直接上收，前者会触碰数据库 / 鉴权边界，后者会导致大量模板与 ref 判空噪音；`composables` 风险中等，但命中仍跨多个交互链路，不适合作为本待办的最后一刀。
- 最终结论：本轮继续正式上收 `@typescript-eslint/no-explicit-any`，但只作用于 `server/utils/object.ts` 与 `server/utils/pagination.ts`，同时把 `no-non-null-assertion` 的三桶采样结论落盘，作为关闭第三十阶段该待办的收口依据。

### 3.4 `composables` 子桶复核与第三轮切片

- 2026-04-27 重新按生产源码复核 `composables/` 子桶后，`@typescript-eslint/no-non-null-assertion` 的真实命中已不再分散在广告注入与后台 AI 管理链路，而是收敛到 `composables/use-post-editor-io.ts` 单文件的 Markdown frontmatter 导入分支，共 `8` 处。
- 这 `8` 处都位于 `slug`、`summary`、`coverImage`、`copyright`、`language`、`audio url`、`audio size` 与 `audio mimeType` 的别名读取路径，替代策略统一为“先取局部别名，再用显式 truthy 守卫和类型分支收窄”，不需要改动 frontmatter 兼容契约或导入行为。
- 目录级复核时，临时对生产文件逐个启用 `@typescript-eslint/no-non-null-assertion` 后，仅剩 `composables/use-asr-direct.ts` 的既有 `max-lines` warning 阻塞 `pnpm exec eslint composables --max-warnings 0`；进一步复核发现该文件尾部重复实现了 PCM 转换 helper，可通过复用现有 `utils/web/audio-compression.ts` 能力把行数压回阈值内，而无需引入精确豁免。
- 准入结论：第三轮对 `composables/use-post-editor-io.ts` 启用 `@typescript-eslint/no-non-null-assertion` warning，并允许为目录级 ESLint 收口补一刀最小的重复 helper 复用；不把 `use-asr-direct.ts` 扩写成新的 ASR 重构主线。

## 4. 实施策略

### 4.1 规则上收策略

- 在 `eslint.config.js` 中新增 `utils/shared` 生产源码 override，仅对该目录启用 `@typescript-eslint/no-explicit-any` warning。
- 第二轮仅对 `server/utils/object.ts` 与 `server/utils/pagination.ts` 启用同一条规则，避免把 `server/utils` 整体提升成高噪音目录级治理。
- 第三轮仅对 `composables/use-post-editor-io.ts` 启用 `@typescript-eslint/no-non-null-assertion`，继续保持 `composables/**` 其余文件不受该规则影响，确保回滚边界仍然等于“单文件 + 配置一处”。
- 新一轮继续沿用 `@typescript-eslint/no-explicit-any` 的单文件切片策略，对 `composables/use-post-editor-voice.ts` 清掉显式 `any` 后再把该文件并入既有的 `no-explicit-any` override；不为同一条规则继续复制一份新的 `files` / `ignores` 判断。
- 再下一刀继续沿用同一口径，对 `server/api/categories/index.get.ts`、`server/api/tags/index.get.ts` 与 `server/api/posts/index.get.ts` 这类已有同级测试、且只剩单个 `attachTranslations(... as any)` 调用点的入口，用显式泛型替代 cast，并统一纳入 `no-explicit-any` 的 API 子组，而不是再新增散落 override。
- 当前轮按 todo 的回退方案，继续沿用同一条 `@typescript-eslint/no-explicit-any` 的单文件切片策略，对 `composables/use-tts-task.ts` 中的 `$fetch<any>` 与 `catch (e: any)` 收窄为本地任务状态 payload 和 `unknown` 错误解析，并直接并入既有的 `noExplicitAnyFiles` 聚合列表。
- 收口轮继续沿用同一条 `@typescript-eslint/no-explicit-any` 聚合 override，把 `use-upload.ts`、`use-asr-task.ts`、`use-admin-ai.ts`、`use-admin-i18n.ts`、`use-post-editor-auto-save.ts`、`use-onboarding.ts`、`use-post-editor-page.helpers.ts`、`use-tts-volcengine-direct.ts`、`use-post-editor-ai.ts` 与 `use-post-editor-io.ts` 中剩余的单文件显式 `any` 逐个替换为本地接口、`unknown` 错误收窄或更窄的函数签名，不新增第二条规则、不打开目录级提级。
- 新一轮继续沿广告域共享契约收口 `@typescript-eslint/no-explicit-any`，把 `types/ad.ts` 与 `server/services/adapters/base.ts` 中重复的 `AdAdapterConfig = Record<string, any>` 统一收窄为 `Record<string, unknown>`，避免同一事实源在类型层与适配器基类继续分叉。
- 并行补一组 `@typescript-eslint/no-non-null-assertion` 的窄切片，只对 `server/services/ad.ts` 与 `utils/shared/citable-content.ts` 启用 warning，并用局部守卫替代“前置 if 后继续 `!`”的断言写法，不把规则扩散到更宽的 `server/services/**` 或 `utils/shared/**`。
- `eslint.config.js` 中重复出现的 TS `files` / `ignores` 作用域，应优先抽成共享常量与轻量 helper，再在不同规则切片间复用，避免随着治理轮次增加让配置本身成为新的重复代码热点。
- 若目录级 ESLint 仅被受影响目录内的既有 `max-lines` 告警阻塞，优先复用现有工具函数或删除重复实现压回阈值，而不是先加规则豁免。
- 测试文件中的 `as any` 保持豁免，避免为了非法输入断言或 mock 边界而把本轮切片扩写到测试治理。
- 新增治理页进入 `docs/design/governance/index.md` 后，必须同步接入 `docs/.vitepress/config.ts` 的“专项设计与治理”侧边栏分组，避免设计文档事实源与文档站导航漂移。

### 4.2 代码收敛策略

- 通过 `MarkdownRendererInstance['renderer']['rules']['image']` 派生参数类型，收敛图片渲染 fallback 回调中的 `any`。
- 为自定义容器渲染建立窄类型别名，去掉 `MarkdownItContainer as any` 与容器 `render(tokens: any, idx: number)` 的显式 `any`。
- 把 `assignDefined()` 内部的赋值桥接改写为 `Record<keyof S & keyof T, unknown>` 视图，去掉目标对象同步时的显式 `any`。
- 将 `parsePagination()` 的输入从 `any` 收紧为 `unknown`，保持 `zod safeParse` 的既有行为不变。
- 将 `use-post-editor-io.ts` 中 frontmatter 多别名读取的非空断言改写为局部变量与显式守卫，保持音频导入、封面导入与基础字段导入行为不变。
- 将 `use-asr-direct.ts` 里的重复 PCM 转换 helper 删除，改为复用 `utils/web/audio-compression.ts` 中现有的 `float32ToPcmInt16()`，以最小变更消除目录级 `max-lines` blocker。
- 将 `server/api/categories/index.get.ts` 中的 `attachTranslations(items as any, ...)` 改为显式 `attachTranslations<Category>(items, ...)`，用实体基线类型替代调用点 cast，不改动 helper 契约。
- 将 `server/api/tags/index.get.ts` 与 `server/api/posts/index.get.ts` 中的 `attachTranslations(items as any, ...)` 分别改为显式 `attachTranslations<Tag>(items, ...)` 与 `attachTranslations<Post>(items, ...)`，保持公开列表 / 管理列表的翻译附着行为不变。
- 将 `use-tts-task.ts` 中的轮询响应收敛为本地 `TTSTaskStatusPayload` / `TTSTaskResultPayload`，复用 `AITaskStatus` 事实源，避免继续依赖 `$fetch<any>` 与 `catch (error: any)`。
- 将 `use-upload.ts`、`use-asr-task.ts` 与 `use-tts-volcengine-direct.ts` 中的错误回退统一改为 `unknown` + 局部 helper 解析消息，不再直接读取 `error.data`。
- 将 `use-admin-ai.ts`、`use-admin-i18n.ts`、`use-onboarding.ts` 与 `use-post-editor-page.helpers.ts` 的松散参数签名改为本地最小接口，保持现有 UI 与导览行为不变。
- 将 `use-post-editor-auto-save.ts` 的本地草稿缓存从 `useLocalStorage<any>` 收窄为显式 `PostEditorLocalDraft`；将 `use-post-editor-ai.ts` 与 `use-post-editor-io.ts` 的编辑器 payload / frontmatter 读取改为局部响应类型与 `unknown` 解析，保持标题建议、翻译轮询与 Markdown 导入行为不变。
- 将 `types/ad.ts` 与 `server/services/adapters/base.ts` 中的 `AdAdapterConfig` 统一收窄为 `Record<string, unknown>`，保持广告适配器工厂、基类与子类配置桥接不变。
- 将 `server/services/ad.ts` 中分类 / 标签定向的数组匹配改写为局部 `categories` / `tags` 守卫，去掉守卫后的 `context.categories!` / `context.tags!`。
- 将 `utils/shared/citable-content.ts` 中正则捕获结果改写为局部 `marker` / `headingMarks` / `headingText` 守卫，去掉 `match[1]!` / `match[2]!` 非空断言，同时保持 Markdown 标题与 FAQ 提取行为不变。
- 保持 Markdown 渲染输出、图片占位符替换、提示块与 code-group 容器结构不变。

## 5. 回滚边界

- 配置回滚：只需回退 `eslint.config.js` 中新增的 `utils/shared` override。
- 第二轮配置回滚：只需回退 `eslint.config.js` 中针对 `server/utils/object.ts` 与 `server/utils/pagination.ts` 的窄 override。
- 第三轮配置回滚：只需回退 `eslint.config.js` 中针对 `composables/use-post-editor-io.ts` 的窄 override。
- 新一轮 `no-explicit-any` 配置回滚：只需从聚合后的 `no-explicit-any` override 中移除 `composables/use-post-editor-voice.ts`，不影响其它既有窄切片。
- API 单文件 `no-explicit-any` 配置回滚：只需从 `noExplicitAnyApiFiles` 中移除 `server/api/categories/index.get.ts`，不影响工具层与 composable 切片。
- API 子组 `no-explicit-any` 配置回滚：只需从 `noExplicitAnyApiFiles` 中移除 `server/api/categories/index.get.ts`、`server/api/tags/index.get.ts` 与 `server/api/posts/index.get.ts` 中对应条目，不影响工具层与 composable 切片。
- 当前回退切片配置回滚：只需从聚合后的 `no-explicit-any` override 中移除 `composables/use-tts-task.ts`，不影响其它既有窄切片。
- 收口轮配置回滚：只需从聚合后的 `no-explicit-any` override 中移除新增的 composable 文件列表，不影响 shared / server / API 既有切片。
- 广告配置类型组配置回滚：只需从 `noExplicitAnyFiles` 中移除 `types/ad.ts` 与 `server/services/adapters/base.ts`。
- 文本 / 广告目标断言组配置回滚：只需从 `no-non-null-assertion` 切片列表中移除 `server/services/ad.ts` 与 `utils/shared/citable-content.ts`。
- 代码回滚：只需回退 `utils/shared/markdown.ts` 的类型收敛改动。
- 第二轮代码回滚：只需回退 `server/utils/object.ts` 与 `server/utils/pagination.ts` 的类型收敛改动。
- 第三轮代码回滚：只需回退 `composables/use-post-editor-io.ts` 中 frontmatter 别名读取的局部变量与守卫改动。
- 新一轮代码回滚：只需回退 `composables/use-post-editor-voice.ts` 中本地 Web Speech / 错误对象类型与配置响应归一化收窄。
- API 单文件代码回滚：只需回退 `server/api/categories/index.get.ts` 中 `attachTranslations<Category>(...)` 的显式泛型调用。
- API 子组代码回滚：只需分别回退 `server/api/categories/index.get.ts`、`server/api/tags/index.get.ts` 与 `server/api/posts/index.get.ts` 中 `attachTranslations<...>(...)` 的显式泛型调用。
- 当前回退切片代码回滚：只需回退 `composables/use-tts-task.ts` 中本地任务状态 payload、音频结果提取与错误消息解析收窄。
- 收口轮代码回滚：只需分别回退对应 composable 中新增的本地接口、payload 类型与 `unknown` 错误解析 helper；不需要回退跨文件公共契约或新增抽象层。
- 广告配置类型组代码回滚：只需回退 `types/ad.ts` 与 `server/services/adapters/base.ts` 中 `AdAdapterConfig` 的收窄。
- 文本 / 广告目标断言组代码回滚：只需回退 `server/services/ad.ts` 的局部数组守卫与 `utils/shared/citable-content.ts` 的正则捕获守卫。
- 目录级 ESLint 收口补刀回滚：只需回退 `composables/use-asr-direct.ts` 对 `float32ToPcmInt16()` 的复用接线。
- 文档站回滚：若撤回本轮治理页，需同步回退 `docs/.vitepress/config.ts` 中新增的侧边栏入口。
- 文档回滚：只需回退本设计文档、`todo.md` 与 `docs/reports/regression/current.md` 的本轮记录。

## 6. 验证矩阵

- V0：记录候选规则、命中范围、收益与回滚边界。
- V1：执行受影响文件定向 ESLint、编辑器诊断与 Nuxt typecheck。
- V2：执行 `utils/shared/markdown.test.ts`，确认 Markdown 图片占位符、容器渲染与锚点行为未回归。
- V2：执行 `server/utils/object.test.ts` 与 `server/utils/pagination.test.ts`，确认对象同步与分页参数解析行为未回归。
- V2：执行 `composables/use-post-editor-io.test.ts`，确认 frontmatter 导入、音频元数据映射与拖拽导入行为未回归。
- V2：执行 `composables/use-asr-direct.test.ts`，确认 ASR 直连重连、停止与音频发送行为未回归。
- V2：执行 `composables/use-post-editor-voice.test.ts`，确认 Web Speech、云端批量与流式回退行为未回归。
- V2：执行 `composables/use-tts-task.test.ts`，确认 TTS 任务轮询、结果解析与错误回退行为未回归。
- V2：执行 `composables/use-upload.test.ts`、`composables/use-asr-task.test.ts`、`composables/use-admin-ai.test.ts`、`composables/use-admin-i18n.test.ts`、`composables/use-post-editor-auto-save.test.ts`、`composables/use-onboarding.test.ts`、`composables/use-post-editor-page.helpers.test.ts` 与 `composables/use-post-editor-io.test.ts`，确认错误回退、导览启动、自动保存、frontmatter 导入与后台 AI 辅助行为未回归。
- V2：执行 `tests/server/api/categories/index.get.test.ts`，确认分类公开列表分页、翻译回退、聚合与缓存行为未回归。
- V2：执行 `tests/server/api/categories/index.get.test.ts`、`tests/server/api/tags/index.get.test.ts` 与 `tests/server/api/posts/index.get.test.ts`，确认分类 / 标签 / 文章列表入口的翻译附着、分页、聚合与缓存行为未回归。
- V2：执行 `server/services/adapters/base.test.ts` 与 `server/services/adapters/index.test.ts`，确认广告适配器配置桥接、工厂初始化与实例隔离行为未回归。
- V2：执行 `server/services/ad.test.ts` 与 `utils/shared/citable-content.test.ts`，确认广告目标匹配与 Markdown FAQ / 摘要提取行为未回归。
- 文档验证：执行 `pnpm docs:build`，确认新增治理页与侧边栏配置已被文档站正确接入。
- RG：在 `docs/reports/regression/current.md` 中沉淀 Review Gate 结论、未覆盖边界与下一轮候选。

## 7. 残余债务与下一轮候选

### 7.1 当前仍保留的债务

- `no-explicit-any` 仍未扩展到 `server/**`、`composables/**`、前端组件层与测试层。
- `use-post-editor-voice.ts` 本轮已完成 `@typescript-eslint/no-explicit-any` 清零，但这不等同于 `composables/**` 整体已具备提级条件；后续仍需继续维持单文件 / 双文件节奏。
- 公开列表 API 子组中的 `attachTranslations(... as any)` 已在 `categories / tags / posts` 三个入口完成收敛，但这不等于 `server/api/**` 已具备目录级提级条件；后续仍应维持单文件 / 双文件节奏选择下一刀。
- 广告域的 `AdAdapterConfig` 重复 `Record<string, any>` 已在共享类型与适配器基类处完成收敛，但 `server/services/adapters/**` 其它子类里的显式类型断言仍保留为后续候选，不在本轮继续扩写为适配器体系重构。
- 第三十四阶段这条 `composables` 子桶回退主线已完成当前所有高 ROI 生产源码 `no-explicit-any` 单文件 / 双文件切片；当前 `composables/*.ts` 的残余显式 `any` 已收敛为测试文件与有意保留的非生产输入断言，不再阻塞本轮待办关闭。
- `no-non-null-assertion` 已于第八十二阶段生产面全量清零并升 `error`（见 §7.6），原「三文件低风险切片」口径作废；剩余仅 `.vue` 10 处与 `**/migration-*.ts` 豁免面。
- `use-post-editor-ai.ts` 与 `use-post-editor-io.ts` 这类编辑器链路文件虽然本轮已完成 `no-explicit-any` 清零，但并不意味着下一阶段适合继续把 `no-unsafe-*` 或更宽的 editor 规则直接上收到整条编辑器链路；后续仍应保持单规则、单文件或双文件策略。
- `prefer-nullish-coalescing`、`no-unsafe-*` 仍属于更宽的规则族，本轮不触碰。

### 7.2 下一轮候选规则建议

- 继续按目录切片推进 `@typescript-eslint/no-explicit-any`，优先选择 shared / server 中命中继续集中的单文件或单模块组，而不是直接全仓提级。
- 若要继续推进 `@typescript-eslint/no-non-null-assertion`，优先保持“单一 composable / 单一链路”切片策略，而不是直接把规则外溢到整个 `composables/**`。
- 若要处理 warning 债，优先评估生产源码范围的 `@typescript-eslint/no-unused-vars` 是否适合从 warning 升为 error，但必须先确认当前命中已足够窄。

### 7.3 第五十六阶段（2026-07-14）：新增 3 组 `no-explicit-any` 窄切片

第五十六阶段沿 No-Explicit-Any 单规则继续推进 3 组独立窄切片，分别覆盖 schema、component 与 page 三类文件：

| # | 文件 | 原始代码 | 替换后 | 架构分组 |
|:---|:---|:---|:---|:---|
| 1 | `utils/schemas/submission.ts` | `z.enum(SubmissionStatus as any)` | `z.enum(SubmissionStatus)`（Zod 原生 enum 支持） | `NO_EXPLICIT_ANY_SCHEMA_FILES` |
| 2 | `components/commercial-link-manager.vue` | `(currentSocialLink.value as any).image` | `currentSocialLink.value.image`（SocialLink.image 已定义） | `NO_EXPLICIT_ANY_COMPONENT_FILES` |
| 3 | `pages/settings.vue` | `(session.value as any)?.data?.user?.role` | `session.value?.data?.user?.role`（类型可选链） | `NO_EXPLICIT_ANY_PAGE_FILES` |

**配置变更**: `eslint-debt-targets.mjs` 新增 `NO_EXPLICIT_ANY_SCHEMA_FILES`、`NO_EXPLICIT_ANY_PAGE_FILES`、`NO_EXPLICIT_ANY_COMPONENT_FILES` 三个分组常量，均汇入 `NO_EXPLICIT_ANY_FILES` 聚合列表。

**验证结果**: 三条新切片 lint warning=0；`pnpm governance:audit:eslint-debt` 确认全部清零；`pnpm typecheck` 通过。

**回滚边界**: 只需从对应分组常量中移除文件条目 + 回退单文件改动。

### 7.4 第五十七阶段（2026-07-19）：新增 3 组 `no-explicit-any` 窄切片

第五十七阶段主线 4 延续同一规则的单文件窄切片策略，覆盖鉴权工具、翻译聚合工具与 AI 类型契约三类高复用文件：

| # | 文件 | 原始代码 | 替换后 | 架构分组 |
|:---|:---|:---|:---|:---|
| 1 | `server/utils/validate-api-key.ts` | `potentialKeys.find((k: any) => verifyApiKey(token, k.key))` | `potentialKeys.find((keyCandidate) => verifyApiKey(token, keyCandidate.key))` | `NO_EXPLICIT_ANY_SERVER_AUTH_FILES` |
| 2 | `server/utils/translation.ts` | `const trans: any = { ... }` | `const trans: Record<string, unknown> = { ... }` | `NO_EXPLICIT_ANY_TRANSLATION_FILES` |
| 3 | `types/ai.ts` | `raw?: any`（AIChatResponse / AIImageResponse） | `raw?: unknown` | `NO_EXPLICIT_ANY_AI_TYPE_FILES` |

**配置变更**: `eslint-debt-targets.mjs` 新增 `NO_EXPLICIT_ANY_SERVER_AUTH_FILES`、`NO_EXPLICIT_ANY_TRANSLATION_FILES`、`NO_EXPLICIT_ANY_AI_TYPE_FILES` 三个分组常量，并统一并入 `NO_EXPLICIT_ANY_FILES` 聚合列表。

**验证结果**: `node scripts/governance/audit-eslint-debt.mjs --output=artifacts/governance/eslint-debt-latest.json` 输出 `warning=0`、`显式豁免=0`；定向 ESLint 与 Nuxt typecheck 通过。

**回滚边界**: 只需从三组分组常量中移除新增文件条目，并回退对应单文件改动。

### 7.5 第七十五阶段（2026-11-14）：第二批升档与实现陷阱

第二轮升档 `prefer-reduce-type-parameter` / `no-extraneous-class` / `restrict-plus-operands` / `non-nullable-type-assertion-style` 共 22 命中 / 17 文件时的口径沉淀：

| 陷阱 | 结论 |
|:---|:---|
| typed 规则与 `allowDefaultProject` | 启用 typed 规则后必须 `ignores: ['nuxt.config.ts']`：该文件在 `allowDefaultProject` 下无类型信息，规则会抛 `requires type information` 而不是给告警。 |
| 可 `--fix` 规则静默回归 | `prefer-reduce-type-parameter` / `non-nullable-type-assertion-style` 可自动修复，CI 的 `pnpm lint` 会把新回归直接改掉；需要拦截时以不可修复规则或单独的 no-fix probe 为准。 |
| 纯静态类改造边界 | 改对象字面量前先确认无 `new` / `instanceof` / `this` 依赖；继承静态助手的基类（`this.xxx` + `extends`）用 `allowStaticOnly` 单文件切片，而不是强行对象化。 |

### 7.6 第八十二阶段（2026-11-22）：`no-non-null-assertion` 生产面升 error（承接第八十一阶段第四批）

第五批把生产 TS 的 26 处 / 15 文件非空断言清零并升 `error`（inventory 计数面 24 / 14）。沉淀：

| 陷阱 | 结论 |
|:---|:---|
| legacy 装饰器的属性形态 | 属性装饰器在 legacy 发射下是 `(target, key, undefined)`，`descriptor === undefined` 是正常形态而非异常；按「descriptor 缺失就跳过」处理会让全部 `@CustomColumn` 静默失效，实体元数据构建才在 `dataSource.initialize()` 时暴露。装饰器分派必须三分支（class / property / method），并补直接单测。 |
| 只 `throw` 的同步函数推断为 `void` | 同步函数仅抛错时 TS 推断返回 `void` 而非 `never`；`return fail(...)` 会命中 `no-confusing-void-expression`，显式标注 `: never`（异步 `Promise<never>`）可保留控制流收窄。 |
| 豁免面按文件名前缀会误伤 | `PRODUCTION_TS_IGNORES` 的 `**/migration-*.ts` 会命中 `migration-link-governance` 等生产模块，使其不进入 error 面；收窄 ignore 前须评估共享该常量的其余规则新增命中。 |
| 生产面升档与计数面口径 | inventory 的 hitCount 只统计生产扫描面（测试 / scripts 维持 `[0]`），与全量 `eslint .` 命中数不同；结论必须写明口径，避免把 24/14 与 26/15 混用。 |


### 7.7 第九十八阶段（2026-12-15）：规则债第十五批（98.1 升档与面外余量）

| 项 | 复算 / 处理 | 结论 |
|:---|:---|:---|
| `no-unsafe-call` | typed 五目录 0 命中 / 0 豁免；新增 `governance:check:unsafe-call` 断言并接入 weekly 必过步，生产 TS override 升 `error`；负向夹具 1 → EXIT 1、移除后 EXIT 0 | 已收口（98.1.1） |
| `no-dynamic-delete` | 面外 21 命中（`.vue` 5：`email-template-settings-panel.vue` 1 / `localized-setting-editor.vue` 2 / `external-links/index.vue` 2；测试 16：`tests/` 12 + 同目录 `.test.ts` 4）清零，统一改 `Reflect.deleteProperty`；TS + `.vue` 升 `error` | 已收口（98.1.2） |
| `no-misused-spread` | TS 全适用面 0 命中；清除 `composables/use-auth-session.ts` 唯一显式 disable（改用 `new Headers(...)` 合并 cookie 请求头）；TS 升 `error` | 已收口（98.1.2） |
| `no-unnecessary-type-arguments` | 复算补出 1 处生产命中（`composables/use-app-fetch.ts` 的 `NuxtError<unknown>` → `NuxtError`），清零后 TS 全适用面 0 命中；升 `error` | 已收口（98.1.2） |
| `unbound-method` | 面外测试余量 **365 命中 / 72 文件**（`tests/` 与同目录 `.test.ts` 的 `vi.mocked(obj.method)` / `expect(obj.method)` 方法引用），超 kill-switch（>60） | 保留生产 TS `[1]`，余量登记为未覆盖边界；未升 error / 未纳入断言 |
| 断言 | 新增 `governance:check:strict-rule-faces`（TS + `.vue` 适用面强制 error，命中或显式豁免即失败），接入 `regression:weekly` 必过步；负向夹具 1 → EXIT 1、移除后 EXIT 0 | 已收口（98.1.2） |
| `no-unnecessary-condition` | 评估配置层固化：根生产 TS 面复算仍有 6 命中（`lib/auth.ts` 3、`lib/auth-client.ts` 1、`lib/nuxt-dev-performance.ts` 1、`i18n/config/locale-registry.ts` 1，均在五目录断言面外），且 `.vue` / `packages/*` 不适用 typed 规则 | 维持主配置 `[0]` + `governance:check:unnecessary-condition` 五目录 weekly 断言；面外 6 命中与 `.vue` / `packages/*` 登记为未覆盖边界，本批不固化到配置层 |

- **执行耗时与环境抖动**：全量 `governance:audit:eslint-debt` 本机约 30–40 分钟，放后台跑并记录复跑时间；首跑偶发 ELIFECYCLE（无输出）重跑即恢复，按环境瞬时抖动处理。`governance:check:strict-rule-faces` 全适用面约 4m46s；ESLint `concurrency: 'auto'` 与 `overrideConfig` 内不可序列化的 plugin 对象不兼容（cannot be cloned），不要直接开启。
- **规则是否开工的判定**：不能只看 issue 正文的 `[0]` 或主配置块，`eslint.config.js` 的 override 面（如生产 TS `[1]` / `[2]`）才是实际生效口径；候选切片按 override 面计数。
- **断言覆盖边界**：`no-unsafe-call` 与三条严格规则的生产面已由 `governance:check:unsafe-call` / `governance:check:strict-rule-faces` 接入 weekly；99.3.2 起 `governance:check:strict-rule-faces` 额外对 `tests/**` 面强制 `unbound-method` error 断言（`TEST_RULE_IDS`，仅 `tests/` 路径计入）；`unbound-method` 同位 `.test.ts` 320 命中 / 59 文件仍登记为未覆盖边界，生产 TS `[1]` 维持既有口径。

**回滚边界**：`no-dynamic-delete` / `no-misused-spread` / `no-unnecessary-type-arguments` 的 error override 与 `governance:check:strict-rule-faces` weekly 步可独立撤下；`unbound-method` 生产 TS `[1]` 维持既有口径不动；`tests/**` 面的 `unbound-method` 断言块可独立撤下（与生产面互不依赖）。

### 7.8 第九十九阶段（2026-12-26）：99.3 `unbound-method` tests 切片与断言扩面

| 项 | 复算 / 处理 | 结论 |
|:---|:---|:---|
| `unbound-method`（`tests/**`） | 2026-12-21 基线 50 命中 / 16 文件 → 2026-12-26 清零至 **0 命中 / 0 豁免**（36 处 `vi.mocked(obj.method)` → `vi.mocked(obj).method`，含 1 处邻接同类改写；15 处 `expect(obj.method)` 改走本地 spy 变量 / `mock.calls`）；未删 / 未弱化用例，无 `eslint-disable` | 已收口（99.3.1） |
| `strict-rule-faces` 扩面 | 新增 `tests/**` 面 `unbound-method` error 断言（`TEST_RULE_IDS` 仅按 `tests/` 路径计入）；负向夹具 1 → EXIT 1、移除后 EXIT 0；同位 `.test.ts` 320 命中 / 59 文件维持不纳入并登记边界 | 已收口（99.3.2） |

- `unbound-method` 生产 TS 维持 `[1]`；同位 `.test.ts` 320 命中 / 59 文件继续登记为未覆盖边界。

## 8. 证据落点

- 实施结果与验证记录：`docs/reports/regression/current.md`
- 当前阶段执行状态：`docs/plan/todo.md`
