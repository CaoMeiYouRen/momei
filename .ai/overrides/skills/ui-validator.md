# ui-validator 项目覆盖（momei）

> 本文件覆盖全局 `ui-validator` 的默认规则；冲突时以本文件为准。技能正文与 references 由全局 canonical 版本（`cmyr-skills-agents/skills/ui-validator`）维护，本文件只写项目差异。
> 权威事实源：[UI 设计](../../../docs/design/ui.md)（设计系统）、[界面自检清单](../../../docs/design/ui-review-checklist.md)（U1–U6 放行清单）与 [审计执行规范](../../../docs/standards/audit.md)。

## 1. 审查上下文（本项目固定）

- **组件库**：`caomei-ui`（唯一基础库，PrimeVue 已卸载）。组件定制只走两条通道：语义 token（`--caomei-*` / `--m-*`）或未分层覆盖；写在 `@layer momei-base` 的同名声明会被压制。
- **已知组件陷阱**（1.4.0 起）：
  - `CaomeiButton` 根为 fragment，父级 scoped class 不会落到 `<button>`；定制按钮自身必须用 `:deep()`。
  - `CaomeiTooltipText` 默认 `inline-block` 基线对齐会抬高行盒；`styles/main.scss` 已统一 `vertical-align: top`。
  - 纯图标按钮用 `icon-only` 且必须有 `:label`（映射 `aria-label`）。
- **字号**：只取 `--m-font-size-{xs,sm,sm-tight,sm-relaxed,md,md-wide,lg,xl,2xl,3xl,4xl}`；新样式不写 `rem` 字面量。核心 T7 的「8–10 档」由本节替代：8 个主档 + 3 个已文档化补充 token（同屏 ≤ 11 种），不再按 8–10 档判红。
- **断点**：`480 / 640 / 768 / 1024 / 1280 / 1536px`（`styles/_variables.scss`）；移动优先，使用 `respond-to` / `respond-below` mixin。
- **视口**：U5 证据用 `375 / 768 / 1440`；`standard` 加 `390`，`deep` 加 `320 / 1024 / 1920`。
- **语言**：`zh-CN`（默认，无前缀）、`en-US`、`zh-TW`、`ko-KR`、`ja-JP`（`prefix_and_default`）；无 RTL。长文案基线用 `en-US`，必要时补 `ja-JP` / `ko-KR`。
- **主题**：`class="dark"` on `<html>`，`useDark` 的 `storageKey = 'theme'`；token 由 `useTheme` 注入 `#momei-theme-custom`（见 `composables/use-theme.ts`）。

## 2. 放行清单（优先于技能默认 U 项）

- 逐项回答 [界面自检清单](../../../docs/design/ui-review-checklist.md) 的 U1–U6，每项只能填「是 / 否 / 不适用」；「不适用」必须写理由，留空视为未检查。
- 存在任一「否」且未登记例外时，V 阶段不得给 `Pass`。
- 除 U1–U6 外，技能 `references/design-standards.md` 的 10 域作为补充查漏，不另立第二套清单。

## 3. 证据与环境

- **真实渲染是硬门槛**：没有截图 / `getComputedStyle` / a11y 快照 / 控制台证据，不能给 `Pass`。视觉回归（Playwright `toHaveScreenshot`）只证明「没漂移」，不证明「设计合格」。
- **复用项目基座**：优先用 `tests/visual` / `tests/visual/parity` 的固定环境（TEST_MODE、种子数据、固定 locale/时区、`animations: 'disabled'`）。
- **临时审计服务**：仅在本地 `TEST_MODE` 使用；`HOST` 必须保持 `127.0.0.1`，禁止改为 `0.0.0.0` / 公网或用于生产，测试管理员只存在于内存库。复现样例（审计产物不提交）：
  ```bash
  TEST_MODE=true MOMEI_ALLOW_DEMO_IN_PRODUCTION=true NUXT_PUBLIC_TEST_MODE=true \
  MOMEI_INSTALLED=true DISABLE_CRON_JOB=true HOST=127.0.0.1 PORT=3001 \
  AUTH_SECRET=lhci-test-secret-0123456789abcdef BETTER_AUTH_SECRET=lhci-test-secret-0123456789abcdef \
  NUXT_PUBLIC_SITE_URL=http://127.0.0.1:3001 NUXT_PUBLIC_AUTH_BASE_URL=http://127.0.0.1:3001 \
  node .output/server/index.mjs
  ```
  管理员：`test@momei.test` / `Password123`（TEST_MODE 种子）。
- **产物**：临时截图与 `report.json` 放 `artifacts/ui-audit/`（已 gitignore）；基线放 `tests/visual/__screenshots__`，不混用。

## 4. 范围

- 只审本轮 diff 影响面；全站设计审计仅在用户显式要求时执行，并声明覆盖矩阵。
- UI 验证档位（`quick` / `standard` / `deep`）仅用于 V 阶段；Review Gate 的 `audit-depth` 以 [AI 协作规范](../../../docs/standards/ai-collaboration.md) 为唯一权威，不沿用本技能的 5/15/30 分钟时间盒。
- 登录态页面用 `tests/e2e/.auth/admin.json` 或现登；未登录态不得当作缺陷。
- 已知历史样式债（字号字面量、`transition: all`）默认登记 follow-up，不因「存量本来就有」阻断与本次改动无关的页面。
