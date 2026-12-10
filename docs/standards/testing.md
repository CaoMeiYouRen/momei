# 墨梅博客 测试规范文档

## 1. 概述 (Overview)

本文档旨在规范墨梅博客的测试流程，确保代码质量和系统的稳定性。本项目采用 **Vitest** 作为主要的测试框架，结合严格的 CI/CD 流程，保证每次提交的代码都经过充分验证。

### 1.1 测试设计原则 (Test Design Principles)

-   **目标驱动**: 测试先回答“本次要证明或否证什么风险”，禁止为了凑覆盖率、补截图或制造形式上的安全感而写低价值用例。
-   **失败路径优先**: 修复 Bug、补守卫或收紧契约时，优先补会在缺陷存在时失败的断言，再补成功路径回归，而不是只测当前实现已经能通过的分支。
-   **最小充分验证**: 优先运行与改动直接相关、最能区分风险的定向用例；只有当风险外溢到跨模块链路时，才升级为更大范围测试。
-   **单用例单风险**: 每个测试块应尽量围绕一个行为风险、边界条件或回退契约命名，避免把多个不相关断言堆在同一用例里导致失败归因模糊。

## 2. 测试工具 (Test Tools)

-   **单元测试 & 集成测试**: [Vitest](https://vitest.dev/)
    -   选择理由: 速度快，与 Vite/Nuxt 生态完美集成，API 兼容 Jest。
-   **端对端测试 (E2E)**: Playwright (推荐) 或 Cypress (视具体配置而定)。
-   **测试运行器**: `pnpm test`

### 2.1 Nuxt 环境测试运行约束 (Nuxt Environment Test Runtime Constraints)

-   **内存与 Worker 配置**: Nuxt 环境（`@nuxt/test-utils`）下单 worker 跑大测试文件可能触发 `JavaScript heap out of memory`（表现为 `Worker exited unexpectedly` 且 `tests 0ms`）。稳定配置为 `NODE_OPTIONS=--max-old-space-size=10240` + `--pool=forks --maxWorkers=1`；多个测试文件合跑比单跑更稳（环境初始化成本分摊）。
-   **覆盖率报告目录**: coverage 报告必须显式 `--coverage.reportsDirectory` 到 `artifacts/` 下；默认 `coverage/` 目录可能残留旧报告，解析 `coverage-final.json` 前先核对 `LastWriteTime`。
-   **全量 coverage 执行节奏**: 全仓 `vitest run --coverage` 在 Nuxt 环境下约 8-10 分钟（本地 `--maxWorkers=4` 实测 7.0-8.8 分钟，610+ 测试文件），本地验证用定向 subset（3-5 文件）+ `--coverage.include` 限定目标文件，最终以 CI 为准。CI 侧自 2026-12-09 起将 `Coverage` 拆为 2 个 `--shard` 并行 job，再由 `coverage-report` 合并 blob 并执行阈值校验（`--mergeReports` 的 `generateReports` 会在合并后的覆盖率上判定 thresholds）；分片内以 `--coverage.thresholds.*=0` 关闭局部阈值。

### 2.2 Mock 与断言实践 (Mock & Assertion Practices)

-   **once 队列跨测试累积陷阱**: `vi.clearAllMocks()` 只清调用记录与 instances，**不清** `mockResolvedValueOnce`/`mockImplementationOnce` 队列，也**不清默认实现**（`mockResolvedValue` / `mockImplementation`）。多个测试各自 `mockResolvedValueOnce` 而未被消费会污染后续断言；前序用例留下的 `mockImplementation` 则会让单例运行与整文件运行结果不同（新文件必在 `beforeEach` 对关键 mock 先 `mockReset()` 再重建默认值，如 `mockRepo.findOne.mockReset()`）。
-   **类型安全 mock**: `vi.mocked(x).mockResolvedValue({...} as never)` 会绕过联合类型完整性检查（如 `AIProvider`），接口签名漂移时测试会静默失配。改用 `as unknown as AIProvider` 或与签名对齐的显式类型（如 `as Record<string, string | null>`），并 `import type` 生产类型。
-   **服务端 handler 的 `useRuntimeConfig` 无法在单测内改写**：nitro 的 `useRuntimeConfig()` 在无 event 时返回模块级深冻结配置，auto-import 在测试装配期已绑定，`vi.stubGlobal` / `vi.mock('#imports')` / mock nitro config 模块均不生效。要覆盖「demoMode 分支」这类依赖运行时配置的守卫，应改为①断言 helper 语义（显式传入配置对象）、②在中间件层（如 `0-demo-guard`）做同路由同方法的拦截断言，或③让被测函数显式接收配置参数，而不是在测试里伪造全局配置。
-   **守卫的「出现过」断言要钉调用形态**: `toContain('函数名')` 会被注释 / 说明文字命中，必须剥离注释后按调用形态（如 `函数名\(md\)`）匹配；接线类守卫还要做「删单处必红」与「注释诱饵仍绿」的双向判别力自检（判别力口径见 §7.3「守卫的『覆盖声明』与实现脱节」）。
-   **阈值 / 计数守卫要成对锁定**: 只断言「不等于旧值」挡不住回退为新字面量（尤其当新字面量恰好等于当前配置值时），应同时锁定派生关系与「源码不得出现该字面量」。
-   **HEAD 对照必须排除缓存污染**: 用 `git stash` / `git checkout HEAD -- <file>` 做回归证伪时，`node_modules/.vitest-cache` 可能仍复用旧模块的转换结果，得到「HEAD 同样失败」的错误结论；对照前先移走缓存，或改用独立 worktree 复跑，再把结论写进证据。
-   **`Array.prototype.entries` 会遮蔽对象字段**: `allowlist.entries ?? allowlist` 这类写法对数组取到的是 `entries` 函数（恒真），显式传入数组 allowlist 会静默失效；判定数组 / 对象双形态时用 `Array.isArray` 分支，不用 `??` 猜。
-   **外部解析器行为先探测再断言**: 编写依赖第三方解析器行为的测试前（如 fast-xml-parser），先写探测脚本确认实际行为。已确认：`parseTagValue: false` 下数字字符引用（`&#x41;`）保留原样不解码、命名实体（`&amp;`）解码；stopNodes 列表内节点全文保留（含 CDATA 标记）；malformed XML（未闭合标签）被宽容解析不抛错。

### 2.3 覆盖率补测节奏 (Coverage Batch Pacing)

-   小模块先行（category → parser → aggregator），大模块殿后（tts → text）；每模块写完立即定向跑 + 定向 coverage 验证数字，避免最后一次性排错。
-   用 `it.each` 批量覆盖同构降级分支（如"provider 无 chat"），降低审计对"低价值铺量"的疑虑。
-   覆盖率基线以 `pnpm test:coverage` 输出或 `coverage/coverage-final.json` 为准，禁止拿可能滞后的报告做 ROI 规划（详见 §5.1）。
-   **立项先算候选池上限**：单批「全仓 +1pp」需候选池语句数接近全仓的 1% 且几近全闭合；池体量不足时按模块级验收（各 `+15pp` 或 `≥85%`）立项，全仓差值必须显式记录结构性原因并转长期主线，禁止用不可达的数字当验收线。
-   **按绝对未覆盖语句数选模**，不按覆盖率百分比排序：百分比低但体量小的模块（几十条语句）对全仓贡献可忽略。
-   **分支覆盖率一律用分支路径级计数**（逐 `d.b` 元素计一次），不要用「任一分支命中」口径——后者实测可高估 10pp 以上，数字类审计会逐项复算。
-   **基线产物先落盘留档**：`vitest --coverage.reportsDirectory=artifacts/x`（以及定向的 `--coverage.include=...`）仍会清理默认 `coverage/`；跑新批前把 `coverage-final.json` 复制到 `artifacts/coverage/<batch>/` 并记录数值，复算与审计一律读副本。
-   **新增 suite 另开文件**：向既有大文件追加用例前先看 `max-lines` 预算（>1000 行即 warning），按关注点新开文件，不硬塞；追加到既有 `describe` 时还要看 `max-lines-per-function`（默认 800），超限按「一个模块一个测试文件」拆分，不靠压缩断言凑行数。
-   **3 模块粒度的容量上限**：全仓 `+0.3pp` 需闭合 `总语句数 × 0.3%` 条语句；实测 36,340 条语句对应 109 条，而 `server/services/` 前三模块合计仅 92 条（上限 +0.25pp），即使 100% 闭合也不可达。立项时先算「需求条数 vs 候选池」，不足就按模块级验收立项，并在摘要写明是**选模粒度**而非闭合率不足。
-   **断言必须具备判别力**：新增用例要能「删掉被测守卫就变红」；只断言 `outcome` / 最终状态、而该状态在守卫被删后仍成立，等于零覆盖。应钉住守卫决定的可观测产物（如持久化的 `result.phase`、`signal.aborted`、调用参数）。
-   **本地 vitest 缓存噪声**：`node_modules/.vitest-cache` 热命中会让 i18n / `@id/virtual:*` 相关用例报 `Cannot find module`（CI 不复现）；`test` 跑前移走 `.vitest-cache`、`test:coverage` 跑前移走 `.vitest-cache-coverage`（两者独立），避免把环境噪声当回归；`regression:phase-close` 的首个 required 步骤也会受缓存污染影响。
-   **新增守卫后必须重采全量数字**: 守卫测试计入文件数与用例数；只有守卫同时新增源码文件时才改变覆盖率分母。批次摘要若沿用加守卫前的树，会与证据产物不同源。
-   **新增用例的环境兜底**：涉及模块级连接 Map / `process.env` / fake timers 的用例必须补 `afterEach` 注销与 `useRealTimers` / `unstubAllGlobals`；即使当前 `isolate: true` 掩盖了污染，审计仍会以「前置断言失败会连锁误报」为由记 warning。
-   **分母或文件集合变化时按同源比较**：新增源码会改变 statements 分母，新增测试只改变分子；当分母或文件集合与上一批不同时，跨批次 delta 必须在同一文件集合上复算，并给出覆盖数 / 总数 / 文件数，不得用两次运行的全仓百分比直接相减。
-   **本批增量与阶段累计分列**：`本批增量 = 终值 − 本批前基线`、`阶段累计 = 终值 − 上一阶段收口值`；阶段累计的分母取上一阶段收口干净全量跑的 statements 总数，并在其文件集合上复算、给出该集合文件数，不用含新增源码的新分母回算旧阶段。两者是「基线不同」，不可用累计值冒充本批成果。
-   **覆盖率展示口径**：全仓百分比常按 vitest 文本报告的截断显示（`81.1759 → 81.17`），模块表用四舍五入；同一文档要注明口径，增量列按「覆盖数 / 总数」复算，与两个展示值相减可能差 0.01pp。
-   **干净全量跑才可作为基线**：默认并发下 `virtual:intlify-i18n` 会让约 25 个套件收集失败（0-test），覆盖率分子分母同时失真；基线统一用「运行前 `rm -rf node_modules/.vitest-cache node_modules/.vitest-cache-coverage` + `--maxWorkers=4`」，并在文档记录该口径。
-   **单文件验证优先带 `--coverage`**：单文件跑 Nuxt 测试时 `virtual:intlify-i18n` 解析会随机失败，`--coverage` 模式下更稳定；失败时先清缓存重试，不要当成代码回归。
-   **并发覆盖率运行会互相锁目录**: 两个 `vitest run --coverage` 同时执行会锁 `coverage/` 并报「already in use」；覆盖率批次必须串行，或为每个并发任务指定独立 `--coverage.reportsDirectory`。
-   **识别天然 flaky 的覆盖率**：随机序列（如 snowflake 的 `Math.random` 初始化）、lazy-load 组件（`Lazy*`）、异步编辑器会在 ±20 条内波动；能补确定性用例就补（mock 时间 / 直接挂载），不能补的在归因中显式扣除并说明。
-   **`not.toThrow()` 不是断言**：它对「删除守卫」没有判别力（字符串属性访问、可选链本就不抛错）；防御分支要断言可观察副作用——未写入字段、未调用依赖、未产生持久化记录。

## 3. 目录结构与命名规范 (Directory Structure & Naming)

### 3.1 单元测试 (Unit Tests)

所有纯逻辑、工具函数、组件的单元测试文件必须**与源代码文件同级存放** (Co-location)。

**示例结构**:

```plain
utils/
  ├── date-formatter.ts
  └── date-formatter.test.ts  <-- 单元测试
components/
  ├── article-card.vue
  └── article-card.test.ts     <-- 组件测试
```

-   **命名规则**: `[filename].test.ts`
-   **适用范围**:
    -   工具函数 (`utils/`)
    -   Vue 组件 (`components/`, `pages/`) - 侧重组件逻辑与渲染
    -   TypeORM Entity 逻辑
    -   Store 状态管理 (`stores/`)

### 3.2 服务端集成/API 测试 (API & Integration Tests)

涉及数据库交互、API 接口调用、完整业务流程的测试，统一存放在 `tests/` 目录下。

-   **目录位置**: `tests/server/`
-   **命名规则**: `[feature].test.ts` 或 `[api-path].test.ts`
-   **适用范围**:
    -   API Handler 测试 (`tests/server/api/`) — 含鉴权、数据库查询、HTTP 请求/响应周期
    -   数据库连接与查询测试 (`tests/server/database/`)
    -   中间件测试 (`tests/server/middleware/`)
    -   复杂业务流程集成测试
-   **禁止事项**: API Handler 测试文件**不得**与 handler 源文件同级存放（即禁止 `server/api/**/*.test.ts`）。所有 API 集成测试必须统一落在 `tests/server/api/`，目录结构与 `server/api/` 镜像对应。
-   **导入约定**: 迁移到 `tests/server/api/` 后，handler 导入使用绝对路径 `import handler from '@/server/api/path/to/handler'`。
-   **分层细则**: 完整的分层决策树与迁移规则见 [API 测试分层规则](../design/governance/api-test-layering.md)。

### 3.3 端对端测试 (E2E Tests)

所有 E2E 测试文件统一存放在项目根目录下的 `tests/e2e/` 目录中。本项目使用 **Playwright** 作为 E2E 测试框架。

-   **目录位置**: `/tests/e2e/`
-   **命名规则**: `[feature].e2e.test.ts`
-   **配置文件**: `playwright.config.ts`
-   **适用范围**:
    -   关键业务流程 (如：登录 -> 发布文章 -> 查看文章)
    -   跨页面交互 (语言切换、主题切换)
    -   真实浏览器环境验证 (Chromium, Firefox, Webkit)
-   **运行命令**:
    -   `pnpm test:e2e`: 在命令行界面运行所有 E2E 测试。
    -   `pnpm test:e2e:critical`: 运行当前阶段定义的最小关键路径浏览器基线（认证会话治理 + 移动端编辑器 smoke）。
    -   `pnpm test:e2e:ui`: 启动 Playwright UI 界面，方便调试。

### 3.4 浏览器基线口径 (Browser Baseline)

-   **最小关键路径基线**: 默认使用 `pnpm test:e2e:critical`，覆盖 `tests/e2e/auth-session-governance.e2e.test.ts` 的 Chromium / Firefox / WebKit，以及 `tests/e2e/mobile-critical.e2e.test.ts` 的 `mobile-chrome-critical` / `mobile-safari-critical`。
-   **Review Gate 正式入口**: 需要把浏览器层结果纳入 Review Gate 时，使用 `pnpm test:e2e:review-gate --scope=<change>`；该命令会复用同一条 critical 基线，并把日志、HTML 报告、失败附件与 `evidence.md` 统一落到 `artifacts/testing/ui-regression/<timestamp>-<scope>/`。
-   **登录态复用口径**: `pnpm test:e2e:review-gate` 会在运行前清理过期的 `tests/e2e/.auth/admin.json`，随后由 `tests/e2e/global-setup.ts` 基于 `TEST_MODE` 重新生成本次运行使用的管理员认证态，并在同一 run 内供两个 critical 场景共享。
-   **证据产物命名口径**: 每次 `review-gate` run 的标准产物固定为 `evidence.md`、`manifest.json`、`playwright.log`、`playwright-report/` 与 `test-results/`；目录名统一使用 `<timestamp>-<scope>`，避免不同回归记录复用同一目录。
-   **失败命名与归因口径**: 浏览器失败的首要证据路径是本次 run 目录下的 `manifest.json`、`playwright.log`、`test-results/` 与 `playwright-report/`；归因顺序统一为“服务启动 / 构建产物 -> 认证态 / 种子数据 -> 具体场景断言”，避免只报一个模糊的“Playwright 失败”。
-   **环境准备边界**: 测试数据前置依赖 `TEST_MODE=true` 与 `tests/e2e/global-setup.ts` 的安装种子检查；脚本默认只清理过期认证态，不做额外破坏性数据清理，确保 Review Gate 证据可复现且副作用边界明确。
-   **适用改动**: 认证会话、后台受保护页访问、文章编辑器基础输入链路、语言切换与移动端后台入口。
-   **升级条件**: 只有当改动涉及注册/找回密码、后台 CRUD、投稿、导航或公共页面行为时，才从 `test:e2e:critical` 升级到更大范围的 Playwright 定向集或全量 `pnpm test:e2e`。
-   **执行前置**: `pnpm test:e2e` 与 `pnpm test:e2e:critical` 必须先检查 `.output` 是否陈旧；若源文件晚于构建产物，应先触发重建，避免把旧服务误当成当前结果。
-   **E2E 环境模式约束**:
    -   `TEST_MODE` 和 `DEMO_MODE` **不得同时启用**。两者定位不同：`TEST_MODE` 用于 E2E 测试（创建 `test@momei.test` 测试用户），`DEMO_MODE` 用于演示环境（创建 `admin@example.com` 演示用户）。同时启用会导致 `seed-demo` 和 `seed-test` 两个 Nitro 插件并发争抢 SQLite 事务锁。
    -   E2E 配置（`playwright.config.ts`）只设置 `TEST_MODE=true`，不设置 `DEMO_MODE`。
    -   `server/plugins/seed-demo.ts` 有兜底保护：`if (DEMO_MODE && !TEST_MODE)`，即使两个模式被误同时启用也会跳过 demo seed。
    -   `server/database/index.ts` 的 `synchronize` 包含 `TEST_MODE`，确保测试环境下自动建表。
-   **排查"插件未执行"的方法**:
    -   检查构建产物：`grep -n "关键字" .output/server/chunks/nitro/nitro.mjs` 确认插件代码是否存在。
    -   检查运行时日志：`[Test Seed]` 前缀表示 seed-test 插件执行，`[Demo Seed]` 前缀表示 seed-demo 插件执行。
    -   如果日志中完全没有这些输出，说明插件未被加载（tree-shake）或 `TEST_MODE`/`DEMO_MODE` 未正确设置。

### 3.5 UI 真实环境验证分层 (UI Real Environment Validation Layers)

-   **回归基线优先**: 面向合并前回归、Review Gate 与阶段收口的浏览器验证，必须优先使用可复跑脚本入口（`pnpm test:e2e:critical`、`pnpm test:e2e:review-gate`），而不是把技能驱动的临时浏览器操作当成唯一证据。
-   **探索性验证补位**: `ui-validator` 或其他浏览器技能仅用于探索性排查、交互补充确认与视觉比对；它们可以辅助定位问题，但不能替代可重复执行的脚本基线。
-   **升级策略**: 若 critical 基线不足以覆盖当前改动，先补定向 Playwright 命令；只有在定向集仍无法覆盖风险时，才升级到全量 `pnpm test:e2e`。
-   **证据落点统一**: 需要 Review Gate 证据时，优先保留 `pnpm test:e2e:review-gate` 生成的运行目录，并在 `docs/reports/regression/current.md` 或专项记录中引用该目录，而不是重复粘贴整段终端输出。
-   **结构化证据优先**: 回归记录或审计结论优先引用 `manifest.json` 中的状态、artifact 路径和失败分类，再辅以 `evidence.md` 的文字摘要，避免每次手写不同格式的失败说明。

## 4. 测试内容要求 (Testing Requirements)

### 4.1 前端组件与页面

-   **组件测试**:
    -   验证 Props 传递是否正确。
    -   验证 Events 是否正确触发。
    -   验证关键的 UI 状态变化 (如 Loading, Error)。
    -   使用 `@vue/test-utils` 进行挂载和交互模拟。
-   **页面测试**:
    -   验证页面能否正常渲染。
    -   验证路由参数 (`route.params`, `route.query`) 的处理。
    -   验证 SEO Meta 信息 (`useHead`) 是否正确设置。

### 4.2 后端接口

-   验证 API 的输入参数校验 (Zod Schema)。
-   验证正常情况下的响应格式 (`code: 200`)。
-   验证异常情况下的错误处理 (如 401, 403, 404)。
-   Mock 数据库调用和外部服务 (如邮件发送)，避免测试污染真实环境。

## 5. 覆盖率要求 (Coverage)

-   **阈值单点**: 覆盖率门禁（lines / functions / statements / branches）以 `vitest.shared.ts` 的 `coverage.thresholds` 为唯一事实源；本文档不复述数字，改阈值即改该配置。
-   **回归任务附加要求**: 回归型治理任务必须补充或修正测试用例，覆盖率不得低于门禁；若当前基线已高于门槛，不得因回归任务继续下滑。
-   **阶段目标**: 由当阶段 roadmap / todo 写明（相对上一轮基线的提升量），并在回归记录中复算同源数字。

阶段性覆盖率治理补充口径:

1.  覆盖率治理主线必须先锁定一组核心路径或低覆盖模块，记录当前基线、优先补齐路径与下一阶段继续补齐顺序，不以“无限期全仓补测”代替阶段目标。
2.  阶段提升目标默认按“相对上一轮基线约 +5%”管理；若全仓提升成本过高，可先以目录或模块组为单位建立子基线，但必须在回归记录中同时说明全仓基线与子基线的关系。
3.  单个目录或模块组稳定达到 80% 后，后续阶段应转为守线与缺口治理，优先防止新增改动造成回退，而不是继续机械堆高同一组测试。
4.  覆盖率治理的命令、timeout budget、证据落点、未覆盖边界与下一阶段计划，统一沉淀到 [docs/reports/regression/current.md](../reports/regression/current.md)。

### 5.1 coverage 冲刺执行方法论

1.  开始补测试前，必须先做一次 fresh 基线分析：以当前 `pnpm test:coverage` 输出或 `coverage/coverage-final.json` 为准，禁止拿可能滞后的 `coverage-report/coverage-summary.json` 直接做 ROI 规划。
2.  在真正编辑测试前，必须先估算“离目标还差多少覆盖行数”，至少记录当前 lines、目标 lines、粗略缺口和预期先打的高 ROI 切片；若任务目标只是阶段收口线，也要明确写出该收口线，而不是笼统写“继续补 coverage”。
3.  估算缺口后，优先选择高 ROI 切片：大体量低覆盖文件、已有测试基础的模块、能稳定命中失败路径的 composable / service / 简单表单，优先级高于没有把握的大型编辑器或需要重搭环境的复杂页面。
4.  覆盖率补测必须坚持“小步快跑”：每次只改当前切片的测试文件，改完立即运行该测试文件或同级最小定向命令，先证明当前新增断言能稳定通过，再继续下一个切片。
5.  全量 `pnpm test:coverage` 只在两种情况下执行：一是累计的预期增益已经接近阶段目标，二是需要刷新全仓基线并决定下一批 ROI；禁止每补完一个小文件就立刻重跑全量 coverage。
6.  覆盖率冲刺过程中，必须持续把基线、估算缺口、已补切片、最近一次全量 checkpoint、剩余高 ROI 候选与未覆盖边界写入 [docs/reports/regression/current.md](../reports/regression/current.md)，避免方法、进度和证据只停留在对话里。

补充说明：2026-05 第三十四阶段从全仓 lines `75.28%` 推进到 `78.06%` 的实践表明，先估算缺口、逐个定向验证、累计后再做全量 checkpoint，比“边补边全量跑”的成本更低，也更容易定位高 ROI 切片。

运行覆盖率检查:

```bash
pnpm run test:coverage
```

## 6. 高效测试策略 (Efficient Testing Strategy)

由于全量测试（尤其是涉及数据库的集成测试）耗时较长，为了在保证质量的同时提升开发效率，需遵循以下分级测试准则：

1.  **按需定向测试 (Targeted Testing)**: 
    -   在日常开发和修复 Bug 过程中，**应当优先**仅运行与本次改动直接相关的测试文件。
    -   **理由**: 全量测试极其缓慢，频繁运行会严重阻塞开发流程。
    -   **价值排序**: 优先选择能直接命中当前风险、失败路径或契约边界的测试，而不是为了“多跑一点”扩大到低相关文件。
    -   **命令示例**: `pnpm test [filename_keyword]`。
    -   **命中不稳定时的回退**: 若关键字方式无法稳定命中同级 `*.test.ts`，优先使用 `pnpm exec vitest run path/to/file.test.ts`。
    -   **coverage 冲刺追加约束**: 即使目标是补 coverage，也要把“当前新改的测试文件能单独跑通”作为每一步的必过门槛，不能跳过定向验证直接堆到下一批改动。
    -   **UI 真实环境回归例外**: 若目标是“给 Review Gate 一条可复跑的浏览器证据”，优先使用 `pnpm test:e2e:review-gate --scope=<change>`，不要用技能式手工点点点替代。

2.  **全量测试准入条件 (Full Test Triggers)**: 
    -   **除非涉及以下情况，否则严禁在普通任务中执行全量测试**:
        -   **大规模重构**: 涉及多个核心模块或基础工具函数变更。
        -   **关键逻辑变更**: 涉及认证、授权、核心数据库 Schema 调整。
        -   **安全敏感改动**: 涉及权限控制系统的修改。
        -   **专门的测试补强任务**: 即 [AI 协作规范](./ai-collaboration.md) 中 PDTFC+ 循环的 `T (Test)` 阶段或独立回归治理任务。
        -   **周期性回归任务**: 涉及代码优化、ESLint warning / 类型债治理、`database/*/init.sql` 同步、文档同步、测试同步或性能基线核对等易漂移治理事项。

3.  **全量测试超时预算**:
    -   在周期性回归任务中，允许执行全量 `pnpm test`、`pnpm test:coverage` 与 `pnpm verify`，但必须设置显式 timeout budget，严禁无限等待。
    -   建议预算：定向测试 10 分钟，全量 `pnpm test` 30 分钟，全量 `pnpm test:coverage` 30 分钟，全量 `pnpm verify` 60 分钟；若 CI 资源较低可上调，但必须在任务记录中说明。
    -   若执行超时，必须记录中止位置、已完成验证项与后续补跑计划，不得仅以“本地太慢”替代结果说明。
    -   若当前事项属于 coverage 冲刺，应先在回归记录中写明“预计何时触发下一次全量 checkpoint”，再执行高成本命令，避免全量 coverage 被滥用为逐文件 smoke test。

4.  **测试规模评估**:
    -   在执行测试前，必须评估本次改动的风险与规模。
    -   如果改动规模较小且逻辑独立，仅执行定向测试。
    -   如果改动规模较大、比较关键或存在安全风险，则必须执行全量测试以确保回归安全。
    -   若当前任务仍无法明确“哪条断言会在缺陷存在时失败”，说明测试目标尚未收敛，应先回到风险定义或需求澄清，而不是机械补测。

### 6.1 命令预算与升级条件

| 命令类别 | 典型命令 | 默认 timeout budget | 默认适用场景 | 升级条件 |
| :--- | :--- | :--- | :--- | :--- |
| 定向测试 | `pnpm test app-header` / `pnpm exec vitest run path/to/file.test.ts` | 10 分钟 | 单模块逻辑、组件、小范围修复 | 发现跨模块回归、接口契约变化或关键链路异常时升级到全量测试或 `verify` |
| 全量测试 | `pnpm test` | 30 分钟 | 周期性回归、大规模重构、关键逻辑变更 | 核心链路、权限、发布前收口或多类检查需要串联时升级到 `verify` |
| Coverage | `pnpm test:coverage` | 30 分钟 | 覆盖率治理、回归任务、核心模块补测 | 若覆盖率下滑或存在核心链路改动，应补充定向 / 全量测试结果一起提交 |
| Verify | `pnpm verify` | 60 分钟 | 发布前、跨模块流程、Hotfix 收口、需要含 E2E 的完整证据链 | 仅在需要串联 `lint + typecheck + test + e2e` 时使用，不作为普通小改动默认命令 |

周期性回归固定入口补充：

| 回归节奏 | 推荐命令 | 默认 timeout budget | 说明 |
| :--- | :--- | :--- | :--- |
| 周级治理 | `pnpm regression:weekly` | 60 分钟以内 | 固定覆盖 coverage、依赖安全、文档事实源 / i18n 检查、文档长度守线、缺词 parity 审计、重复代码基线与脚本治理体检 |
| 发版前 | `pnpm regression:pre-release` | 90 分钟以内 | 固定覆盖 `release:check:full`（内含 `i18n:audit:missing`）、文档 i18n 检查、文档长度守线、性能预算与重复代码复核 |
| 阶段收口前 | `pnpm regression:phase-close` | 120 分钟以内 | 在发版前入口基础上补强 coverage、文档长度守线、strict 重复代码检查与 Review Gate 证据；`release:check:full` 内部继续阻断 i18n 缺词；日志窗口超限时直接阻断归档 |

补充约束：

1.  周期性回归任务可以执行上述 4 类命令，但必须在任务记录中写明预算、结果和未覆盖边界。
2.  `verify` 属于高成本命令，不得在普通文档改动或局部小修中默认执行。
3.  若命令超时，必须记录停止位置、已完成项与后续补跑计划。
4.  周期性回归在 CI 中只产出 `artifacts/review-gate/` 证据，**不回填** `docs/reports/regression/current.md`（`CI=true` 时自动跳过）：CI 工作区不会提交，回填只会让同一次运行内的 `docs:check:archive-index` 与已提交的自述数字必然冲突。窗口记录由本地执行后人工核对提交。

## 7. 高效运行技巧 (Running Tips)

1.  **单独运行特定测试文件**:
    ```bash
    # 仅运行 Header 组件测试
    pnpm test app-header

    # 仅运行 API Key 相关测试
    pnpm test api-key
    ```

2.  **临时跳过测试**:
    如果需要全量运行但也想避开特定的慢速测试（如 API/Database），可以使用 `describe.skip` 或 `it.skip` 临时跳过。

    ```typescript
    // tests/server/api/slow-test.test.ts
    describe.skip("Complex Database Operation", () => {
        // ...
    });
    ```

3.  **排查慢速测试**:
    若发现测试异常缓慢，请检查是否在每个 `test` 中重复进行了昂贵的数据库连接/销毁操作，应尽量利用 `beforeAll` 和 `afterAll`。

### 7.1 视觉回归与测试环境陷阱

迁移期视觉回归工程（`playwright.visual.config.ts` + `tests/visual/`）沉淀的硬约束：

| 陷阱 | 结论 |
|:---|:---|
| `maxDiffPixels` 与 `maxDiffPixelRatio` 同时配置 | Playwright 取 `Math.min(absolute, ratio*w*h)`，有效阈值为两者取小；典型配置下绝对值更小即生效，比例项沦为误导性旋钮。细粒度灵敏度只用绝对像素上限。 |
| 失败产物位置 | `-actual.png` / `-diff.png` 落在 `outputDir`（默认 `test-results/`），**不在** `snapshotPathTemplate` 指定的快照目录；针对快照目录写 `*-actual.png` 的 gitignore 规则是死规则。 |
| 仓库全局 `*.png` 忽略 | 会连基线快照一起挡掉；新增基线前用 `git check-ignore -q <png>` 验证（看 exit code，不能只看 `-v` 输出）。本仓库 `.gitignore` 已放行 `tests/visual/__screenshots__/**/*.png` 与 `tests/visual/mobile/__screenshots__/**/*.png`。 |
| Playwright `devices[...]` 自带 `defaultBrowserType` | `devices['iPhone 13']` 等移动设备描述自带 `defaultBrowserType: 'webkit'`，展开进 project 后会让用例在 WebKit 运行；CI 只安装 chromium 时表现为「本地通过、CI 缺浏览器失败」。移动视口项目必须显式设置 `browserName: 'chromium'`。 |
| 移动视口外部资源挂起 | 移动 UA 下第三方字体 / 统计资源可能长期不结束，`document.fonts.ready` 与截图前的字体等待都会卡死。移动视觉层显式 `page.route` 阻断非 loopback 请求，使本地与 CI 渲染条件一致；代价是外部字体不参与基线。 |
| Vitest 收集面 | `include: ['./**/*.spec.ts', './**/*.test.ts']` 会收集任何新增目录下的 spec / test；新增 Playwright 专用目录必须同步加入 `vitest.shared.ts` 的 `exclude`，否则 `pnpm test` 会尝试用 Vitest 跑 Playwright spec。 |
| `data-visual-mask` | 加遮蔽会改变基线像素（Playwright 用实心色块覆盖），必须重新生成该页基线；不要以为遮蔽零成本。 |
| 运行期种子 | 种子用 `new Date()` 时，页面上任何时间展示都随运行漂移，必须整体遮蔽该单元格而非只遮蔽相对时间；判断「某动态值是否进入捕获区」要看遮蔽前后基线是否变化，不能只看 DOM 存在性。 |
| 计算后 CSS 变量可作守卫 | 视觉工程可兼作「级联契约守卫」：用 `page.evaluate` 读 `getComputedStyle(document.documentElement)` 的 `--x`，断言其等于来源 token 且不等于库默认值；比较的是**计算后字符串**（不归一化单位 / hex，如 `#fff ≠ #ffffff`、`0.5rem ≠ 8px`）。 |
| 差异逐项归因（无图像库） | 可用浏览器 canvas（`Image` + `drawImage` + `getImageData`）算差异像素的 y 带与每带 x 跨度，再与 `getBoundingClientRect` 对齐，把像素差异映射到元素；`node_modules` 通常没有 `sharp` / `pngjs`。 |
| 组件 stub | Vue 手写 stub 必须在 **render 函数内**读取 `props`；在 `setup` 阶段捕获会拿到挂载时初值并永不更新，表现为「用例假红」（父组件 `setupState` 里数据已就位而 stub 收到的仍为空）。 |
| `onMounted` 内发起请求 | `@vue/test-utils` 的 `flushPromises` 需**连调两次**（第一次触发 mounted、第二次等 promise 续延写回状态）。 |
| 「数据写坏」类假设的快速证伪 | 对同字段发一个过滤查询（如 `?isPinned=true`）；若 `total` 与 UI 现象矛盾，即可判定是读取 / 序列化层问题而非数据问题，省去翻迁移脚本。 |
| 证伪 E2E flaky | 回到 HEAD 复现：`git stash push` → `pnpm build` → 跑同一 spec（可按浏览器单独跑）→ `git stash pop`；仅「清理环境后重跑通过」不足以排除自身改动。 |
| 采集迁移前基线 | 改动 `git stash`（不带 `-u`，保留未跟踪的视觉 spec 与基线文件）→ 构建 → `--update-snapshots` → `pop`；恢复后基线文件仍在，即可与迁移后逐项对照。 |
| 参考态齐备后全量采集 | `capture-visual-reference.mjs` 的保护口径会排除**全部**已存在参考态的用例，HEAD 全量采集因此以 Playwright `No tests found` / exit 1 硬失败；就地采集块须补 `--pass-with-no-tests`（「无待采目标 = 成功」）并用静态守卫钉在函数边界内。 |
| `Visual Regression` job 的绿灯 | 该 job 为汇总门禁：基线层（`Visual Screenshots`）、桌面 parity（`Visual Parity` 分片）与 `Visual Mobile` 三层全部 success 才 success，其绿灯即视觉一致证据。本地环境（chromium 版本 / 平台）与 CI 不同时，不得以本地比对结果否定 CI 判定；判断升级是否改变渲染以 CI 结果为准。 |

### 7.2 视觉一致性门禁 (Visual Parity Gate)

逐路由校验「当前渲染 vs CI 复采参考态」的门禁层，与基线层（§7.1）职责分离、产物隔离；参考态由 ubuntu runner 的刷新工作流生成，CI 产物为唯一判定依据。

**命令**

| 命令 | 用途 |
|:---|:---|
| `pnpm test:visual:parity` | 比对「当前渲染 ↔ CI 复采参考态」，按分级预算 + 允许清单判定（CI / Review Gate 用，阻断） |
| `pnpm test:visual:parity -- --grep=<testName>` | 定向运行单个 / 一组用例。脚本会剔除 pnpm 透传的 `--` 分隔符后再转发（不带 `--` 的 `pnpm test:visual:parity --grep=<testName>` 亦可）；等价直连命令为 `pnpm exec playwright test --config=playwright.visual-parity.config.ts --grep=<testName>` |
| `pnpm test:visual:reference -- --force-all` | 忽略已有参考态保护，按当前 HEAD 全量重采 82 张参考态（CI 刷新工作流使用） |
| `pnpm test:visual:reference -- --revert=<迁移提交> --only=<route-name>` | 采集指定历史迁移提交的「迁移前」参考态（`git worktree` 检出 + 回退该提交源码到父提交 + 构建），用于历史取证 |
| `pnpm prune:parity-allowlist -- --dry-run` | 列出重采后待清零的 `allowlist` 条目；去掉 `--dry-run` 落盘（追加 note 历史，不改预算） |

> 定向运行注意：若直接对 Playwright 传入 `-- --grep=...`（即 `pnpm exec playwright test --config=playwright.visual-parity.config.ts -- --grep=...`），Playwright 会把 `--` 当作选项终止符，忽略其后的 `--grep` 并运行全部用例；应省略 `--` 或走上面的脚本入口。

**分层与分级口径**

- 基线层：`tests/visual/*.visual.test.ts` + `playwright.visual.config.ts`，对比仓库自提交的 `<name>.png`。
- 移动基线层：`tests/visual/mobile/*.mobile-visual.test.ts` + `playwright.visual-mobile.config.ts`，`390×844`（DPR 3，`scale: 'css'` 按 1× CSS 像素比对）、chromium、覆盖 12 条 reader 路由 × 明暗两主题；命令 `pnpm test:visual:mobile` / `pnpm test:visual:mobile:update`，产物隔离到 `tests/visual/mobile/__screenshots__/<project>/` 与 `test-results/visual-mobile/`。
    - 预算按路由分档于 `tests/visual/mobile/parity-budget.json`（reader 档 200px 绝对上限；未登记路由直接失败，不回退到更宽阈值）；比例阈值在 390×844 下恒不先触发，不入表；
    - 每个用例落 `test-results/visual-mobile/report/<name>.json`（覆盖导航 / 就绪 / 截图断言全阶段）并打印 `[mobile-visual] 路由 | 主题 | 档位 | 预算 | 结果` 行；失败时同目录下的 `*-diff.png` / `*-actual.png` 即区域归因依据；
    - CI 将视觉三层拆成并行 job：`Visual Screenshots`（基线层）、`Visual Parity (1/2)`~`(2/2)`（桌面 parity 分片）、`Visual Mobile`（移动门禁），三者均为阻断步骤，产物分别随 `visual-screenshots-artifacts` / `visual-parity-artifacts-*` / `visual-mobile-artifacts` 上传；汇总 job 保留 `Visual Regression` 名称供分支保护与 Mergify 断言；移动基线随仓库提交，CI 回执用于确认 runner 渲染与基线一致。
- 门禁层：`tests/visual/parity/*.visual-parity.test.ts` + `playwright.visual-parity.config.ts`，对比 `<name>.reference.png`。
- 分级：`reader`（面向读者 / 公开页）布局必须基本不变、极小容差；`admin`（面向管理员）容许一定偏差但需「看起来差不多」。口径声明于 `tests/visual/parity-budget.json` 的 `tiers`，逐 testName 覆盖于 `entries`。

**预算与允许清单（`tests/visual/parity-budget.json`）**

- `entries[<testName>] = { tier, maxDiffPixels, maxDiffPixelRatio, allowlist, note }`；两者同时生效时**任一超限即失败**（与 Playwright 取严语义一致）。
- `allowlist[] = { region, pixels, reason, owner }`：按区域扣减差异像素，扣减上限为条目 `pixels`；**超出声明值即视为偏差增长并触发失败**。每一处已接受的偏差都必须登记区域 + 像素量 + 归因 + 责任人。
- 预算不得为了让门禁变绿而放宽；调整须附实测依据（`note` 注明校准时点与样值），并同步 `docs/design/governance/visual-parity-deviation-register.md`。
- 偏差解决通道优先级：① `--caomei-*` token 覆盖（`styles/main.scss` 桥接）→ ② caomei 具名预设（`theme` 选项）→ ③ 组件外层包装 + 选择器级覆盖（迁移方案 §5.7 约束 2，须逐条留理由）→ ④ 上游反馈（issue 草稿：现象 / 最小复现 / 期望 token / 影响面）。

**参考态采集与更新流程**

1. 当前基线刷新：运行 `Refresh Visual Reference` 工作流（`gh workflow run visual-reference-refresh.yml --ref master`），在 ubuntu runner 构建后以 `--force-all` 重采全部参考态，下载 artifact 覆盖 `tests/visual/parity/reference/` 与 `reference-manifest.json`，并把 `parity-budget.json` 的 allowlist 按实测归零或重取；CI 产物是门禁唯一判定依据。
2. 允许清单清零：重采落地后运行 `pnpm prune:parity-allowlist --dry-run` 核对，再去掉 `--dry-run` 落盘（按 testName 清零 `allowlist`，只在 `note` 追加清零记录）；随后复跑 `pnpm test:visual:parity`。**「重采后的绿」**指参考态与当前态同源、`allowlist` 为 0 且未归因差异在预算内；**「预算内吸收的绿」**指仍有 `allowlist` 扣减或 tier 预算吞下差异，后者必须登记到 [视觉一致性偏差处置表](../design/governance/visual-parity-deviation-register.md)，不得以「门禁通过」代替归因。清零失败时回退方式：`git checkout -- tests/visual/parity-budget.json` 后用 `--test-name` 逐条重试，禁止手改 note 历史。
3. 历史取证：已迁移路由如需复现「迁移前」原貌，用 `--revert=<迁移提交> --only=<route-name>`（脚本以 `git worktree` 检出 HEAD、按当前锁文件安装依赖、把该迁移提交的源码改动回退到父提交、构建后采集）；`--ref=<历史 ref>` 直接检出模式仍保留，但部分历史 ref 会因依赖子路径导出缺失而构建崩溃。
4. 参考态与基线层 `<name>.png` 并存、互不覆盖；参考快照随仓库提交（`.gitignore` 已放行 `tests/visual/parity/reference/**/*.png`）。
5. 环境元数据（浏览器版本、playwright 版本、node、平台、视口、locale、时区、DSF、动画 / 光标、pixel threshold）记录于 `tests/visual/parity/reference-manifest.json`；跨环境渲染差异以 CI 产物为准。

**报告**

- 每个用例无论通过与否都打印一行：`testName / tier / 预算 / 实测差异 / 允许清单命中 / 未归因差异 / 超差区域 / 结果`。
- 机器可读行落盘 `test-results/visual-parity/report/<name>.json`，供 CI 工件与人工归因。
- 差异算法内联实现（像素级 YIQ 距离，对齐 pixelmatch 口径），**不引入第三方图像依赖**。

溯源与偏差处置表见 [视觉一致性门禁与偏差处置](../design/governance/2026-10-13-visual-parity-gate.md) 与 [偏差处置表](../design/governance/visual-parity-deviation-register.md)。

### 7.3 迁移与守卫测试陷阱

组件库 / 路由批量迁移期沉淀的断言与守卫口径：

| 陷阱 | 结论 |
|:---|:---|
| 动态遍历常量的守卫「静默降覆盖」 | 守卫按 `CAOMEI_UI_ROUTE_PREFIXES` 之类常量循环时，删掉某条登记只会**少跑用例**而非变红；迁移批次必须对新增登记项显式加钉（`toContain` + 走默认清单解析）。映射表同理：只断言部分分支时改错其余分支全绿，须按全部枚举值逐档锁定。 |
| 守卫的「覆盖声明」与实现脱节 | 判定「引用了某函数」直接匹配原始源码时，把导入/调用改成**注释**即可通过（须先 `stripComments`）；枚举只扫 `*-v2.vue` 会静默漏掉 `*-v3.vue` / `pages/**`。每加一层判定都要做一次**注入式负向验证**（把条件取反 → 用例应变红 → 还原）。 |
| 断言只钉形态 | 契约用例只断言 `tone` / `variant` / `label` 属性会漏掉写路径（发送 / 取消 / 删除 + `confirm.require` 回调）与处理中态（`:loading` + `:disabled`）——这两类才是迁移中最容易静默丢失的部分。 |
| stub 自造契约 | 测试桩声明库中不存在的 prop（如给无 `value` 的组件加 `value`）会掩盖真实回归；桩必须镜像真实契约，且断言**可见文案**而非仅 data-* 属性。 |
| 门槛用例不逐条件隔离 | 断言「按钮 disabled」时须先构造「仅满足条件 A」的中间态并断言仍禁用，否则删掉条件 B 的检查用例仍会通过；stub 也要镜像真实组件的 disabled / loading 抑制与 v-model 回写。 |
| 调用点无断言 | 被调方（composable 的归一逻辑）有测试，不代表页面真的把参数传下去了（如漏传 `pageIndexBase: 1`，而 parity 只截第 1 页、E2E 不翻页 → 全绿）；同批路由应各有一份 `index.test.ts` 钉调用参数。 |
| 两版并存的等价性 | 用 `describe.each` 把**同一套行为断言**跑 V1 与 V2，比各写一套更能证明可替换性；复刻正文的 V2 再加「内容快照逐项一致」断言，数组字段须加非空锚（否则 `[] == []` 恒等通过）。 |
| Nuxt 自动导入的 mock | `vi.stubGlobal('useToast' / 'useAdminList' / '$fetch', …)` 对自动导入**无效**（组件解析到真实模块）：composable 用 `vi.mock('@/composables/xxx')`，`useToast` 用 `mockNuxtImport`；`mountSuspended` 的 `global.stubs` 只按组件名生效。 |
| 组件实例 expose 被选项覆盖 | `defineComponent({ expose: ['focus'], setup(_, { expose }) { expose({ focus }) } })` 中**选项 `expose` 会覆盖运行时 `expose()`**，`:ref` 上方法为 undefined 且无报错；测试桩要暴露方法时只保留 `setup` 内的 `expose(...)`。 |
| E2E 串行矩阵超时 | 「多路由串行」用例随迁移逐批增长并贴默认 30s 预算，应显式 `test.setTimeout` 把「新增路由」与超时瓶颈解耦；隔离调用下的超时与并行负载下的超时**不同型**，未证伪前按观察项登记并补 HEAD 对照。 |
| parity 门禁无业务种子 | 门禁环境只播种 settings + posts，列表页多为空态；「未归因 0px」只对空态成立，数据行渲染（Tag / Avatar / 行内按钮）需另补断言。 |
| 本机全量 E2E | 无外网 / 高负载下公开页 `networkidle` 与 firefox 项目会大面积超时；批次验证统一隔离管理端用例：`pnpm test:e2e --project=chromium tests/e2e/admin.e2e.test.ts`（位置参数直接透传）。 |
| caomei 浮层组件的 jsdom 行为 | `CaomeiDialog` / `CaomeiDrawer` / `CaomeiPopover` 依赖 Reka Portal + Presence，jsdom 下内容不挂载（teleport stub 内是 `v-if` 注释）；单测必须桩掉浮层内容组件，不能用真实组件断言 DOM。 |
| caomei-ui mock 的展开方式 | `vi.mock('caomei-ui')` 必须 `importOriginal` 展开后再覆盖 `useToast` / `useConfirm`；整模块替换会丢掉 `CaomeiDialog` / `CaomeiButton` 等导出，使挂载根组件的用例连锁失败。 |
| Dialog 打开后的可访问性树 | caomei `CaomeiDialog` 按 Reka 契约给外部内容加 `aria-hidden`；「页面就绪」类 `getByRole('heading')` 断言必须在打开弹窗之前，否则等待超时。 |
| 失败路径断言的引用陷阱 | `recordTask` 这类原地 `Object.assign` 同一对象的路径，`save.mock.calls[i][0]` 读到的是最终状态（引用），必须记录 `{...value}` 快照再断言 `status` / `error`。 |
| 测试环境变量的隔离 | `process.env = { ...originalEnv }` 只是复制、不是隔离：shell 里恰好导出的被测键（含 legacy alias）会让「默认值 / 写入」用例必挂或空断言；基线副本要显式删除被测键。CI 自带 `GITHUB_TOKEN` / `GH_TOKEN` 时，安全告警 fallback 用例必须同时清空三者，否则永远走不到 `pnpm audit` 降级分支。 |
| 未安装态第二实例 | 安装向导的视觉 / E2E 必须用第二 webServer（`MOMEI_INSTALLED=false` + `TEST_MODE=false` + `DATABASE_PATH=:memory:` + `DATABASE_SYNCHRONIZE=true`）；`MOMEI_INSTALLED=false` 单独不够（仍按 DB 探测），且已安装态服务端对 `/installation` 直接 302，前端 `page.route` mock 拦不住。 |
| 登录态页面的 SSE | `/api/notifications/stream` 会让 `networkidle` 永不达成；parity 路由须标 `stable: 'lenient'`，E2E 改用 `domcontentloaded` 或业务锚点。 |
| 参考态同批采集 | 新增待迁移 parity 路由必须在同一批登记并采集参考态，否则门禁因缺快照直接失败；采集中途失败时已落盘的 PNG 不会写入 manifest，需 `--only` 重采补齐来源。 |
| 第二实例配置单一来源 | 多个 Playwright 配置共用同一第二实例时，env / command / baseURL 必须抽到单一模块；副本漏一个 `DATABASE_SYNCHRONIZE` 就会让另一层复用实例时失败。 |
| 交互后立即断言 | 管理端点击 / 输入后只等一次 `nextTick()`，async 处理器的 `await` 链与 `onMounted` 拉取可能尚未落地，表现为「mock 0 次调用」或读到首帧空态；统一用 `tests/helpers/ui-interaction.ts` 的 `settleUi()`（排空微任务 + 渲染 flush）、`clickWhenReady()`（目标缺失即抛错）与 `expectEventually()`（有界等待终态），禁止 `?.trigger` 静默跳过与 `waitForTimeout`；口径见 [等待口径治理](../design/governance/2026-11-18-test-flake-waiting-and-networkidle.md)。 |
| 管理端列表点击偶发丢失 | 全量 coverage 并发下 `pages/admin/posts/index.test.ts` 的 `onPageMock` 与 `pages/admin/users/index.test.ts` 的 `confirmRequireMock` 各出现过一次「点击后 0 次调用」，孤立运行 100% 通过。已按上一条统一等待口径并消除可选链静默跳过；再次复现时按「交互目标是否存在 → 处理器 await 链 → 渲染 flush」三段排查，不再默认归为环境抖动。 |
| 本机 E2E 端口被占用 | E2E 与视觉层共用 `E2E_HOST` / `E2E_PORT` / `E2E_INSTALLATION_PORT`（默认 `127.0.0.1` / 3001 / 3002）；非 loopback 主机、非法端口或两端口相同会直接抛错，CI 未设置这些变量时保持默认值。 |
| WSL 端口被宿主占用 | WSL2 下 Windows 侧常驻进程可能占用 3001（WSL 内 `ss` 看不到、`curl` 返回 404），Playwright webServer 会 `EADDRINUSE`；本机改用 `E2E_PORT` / `E2E_INSTALLATION_PORT` 覆盖，CI 保持默认。 |
| `.mjs` 脚本覆盖率口径 | 子进程式 CLI 测试不计入 v8 覆盖；脚本内部逻辑必须 `export`（或加带默认值的依赖注入参数）并由同进程测试直接调用，否则「CLI 全绿」不等于有覆盖率。测试文件 / 用例总数可用 `pnpm exec vitest list` / `--filesOnly` 取得，无需为计数重跑全量。 |
| 设置页 E2E 的交互前提 | 设置页需等 `#__nuxt.__vue_app__` 水合后再点击 `CaomeiSwitch`，否则点击被静默丢弃（`aria-checked` 不变）；API key 保存后按 `key` 掩码回显（前 4 后 4），断言应匹配掩码形态而非明文。 |
| firefox 导航级 flake | `page.goto: <unknown error>` 且服务端无 5xx 属导航层抖动（`/admin/ad/placements` 已复现）；先 `gh run rerun --failed` 复验，不得据此回退业务代码；同一路由连续 2 次复现即升级排查。 |
| E2E 并行冷启动 | 4 worker 并行冷启动会被默认布局 SSE 与外部头像请求卡住 `networkidle`；CI 单 worker 正常，并行抖动不得判为迁移回归。 |

## 8. 提交前检查 (Pre-commit Checks)

在提交代码 (Git Commit) 之前，开发者**必须**确保本地环境通过质量校验。详细流程请参阅 [开发规范 - 提交前检查](./development.md#6-提交前检查-pre-commit-checks)。

测试相关的检查策略：
- 默认执行与当前改动直接相关的**定向测试**。
- 仅当命中”6. 高效测试策略”中的全量测试准入条件时，才要求执行全量 `pnpm run test`。
- 若当前改动属于跨模块流程、发布前收口、高风险或跨模块 Hotfix，或需要 E2E 证据链的场景，则升级执行 `pnpm run verify`。

**注意**: 任何未通过上述检查的提交将被视为不合规，CI 流水线将会拦截此类合并请求。

## 9. Nuxt Auto-Import Mock 变更

Nuxt 大版本升级可能导致 auto-import 机制变化（如 `$fetch` 从全局变量改为编译时模块注入），使 `vi.stubGlobal` 等传统 mock 方式失效。排查方法与修复方案详见 [Nuxt 4.5.0 \$fetch 修复报告](../design/governance/2026-07-23-nuxt-450-fetch-mock.md)。

## 10. 修复工作流

修复类任务遵循"最小复现测试 → 定向 subset → 批量修复 → CI 裁决"的工作流，详见 [修复工作流补充](../design/governance/2026-07-23-nuxt-450-fetch-mock.md#修复工作流)。

## 11. 相关文档

-   [AI 代理配置](../../AGENTS.md)
-   [项目计划](../plan/roadmap.md)
-   [开发规范](./development.md)
-   [UI 设计](../design/ui.md)
-   [API 设计](../design/api.md)
