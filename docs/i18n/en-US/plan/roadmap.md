---
source_branch: master
last_sync: 2026-12-10
translation_tier: summary-sync
---

# Momei - Project Roadmap

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../plan/roadmap.md) shall prevail.
:::

This document outlines the development blueprint for the project. For specific task execution status, please refer to the [Todo List](../../../plan/todo.md) (Chinese Only). The long-term backlog now lives in the Chinese-only [backlog document](../../../plan/backlog.md).

## Latest Status Snapshot

- **Stage 95 has been audited and archived (2026-12-10)**: Rule-debt assertion-surface closeout (`explicit-module-boundary-types` remaining 3 hits cleared, assertion surface 11 → **13 directories**; `no-unsafe-*` residuals cleared 6, 3 registered), governance-index strict gate promoted to weekly / PR blocking with the 5 unregistered docs cleared, branch coverage **81.26%** (+63 branches; target ≥81.4% deferred by the user), non-scale `font-size` **90 → 85** with token **376 / 463 (81.21%)** and CI visual parity green, and an i18n duplicate-group third round (**48 → 40 groups / 90 keys / 17 cross-module**). 4 of 5 items closed; 95.3 deferred.

- **Stage 94 has been audited and archived (2026-12-09)**: First-screen performance closure (CLS **0.204 → 0.014**, desktop Performance **61 → 81**, LCP **2.41s → 1.67s**, mobile LCP **2.41s → 1.68s**) via SSR latest posts, cover preload, stabilized placeholders and `nitro.compressPublicAssets`; `no-unsafe-return` zeroed in the typed five directories with a new weekly assertion, and an in-face `no-unsafe-assignment` regression (19 → 0) fixed; `explicit-module-boundary-types` cleared in the server five directories plus `utils/web` and `lib`, with the assertion surface extended to 11 directories; branch coverage **80.81% → 81.03%** (22,816 / 28,154), statements **90.83%**, 707 files / 6,777 tests clean.

- **Stage 21 has been audited and archived**: The validation entry workflow, script entry consolidation, taxonomy translation decoupling, and default cover typography cleanup have been fully closed in the Chinese source of truth.
- **Stage 22 has now been audited and archived**: Test effectiveness, operationalized periodic regression, batch translation orchestration assessment, phased ESLint tightening, time and date source-of-truth consolidation, and the top-bar admin post-management entry have all been closed in the Chinese source of truth.
- **Stage 23 has now been audited and archived**: Multilingual social and sponsorship platform expansion, Vercel-side AI media timeout compensation, daily dependency-risk automation, longer-lived realtime ASR credentials, and related-post discovery on article detail pages have all been closed in the Chinese source of truth.
- **Stage 24 has now been audited and archived**: The four governance tracks promoted in the Chinese source of truth have completed their first execution slice and phase-close evidence capture, and the official closure is now recorded in the canonical roadmap and archive docs.
- **Stage 25 has now been audited and archived**: Deployment and initialization experience consolidation, the second closure pass for the editor and article rendering chain, deeper build and bundle performance work, Cloudflare runtime boundary research, and the AI-assisted initialization / configuration helper evaluation have all been closed in the Chinese source of truth and archive docs.
- **Stage 26 has now been audited and archived**: The governance slice is fully closed across all five tracks. Workspace-wide coverage has reached the phase target (about `72%`), and recent production monitoring confirms PostgreSQL query and connection pressure has been significantly reduced after the query-shaping and caching hardening work.
- **Stage 27 has now been audited and archived**: Channel distribution regression hardening, article sharing and icon system cleanup, cache reuse expansion, first-round performance baseline work, and the first E2E coverage matrix have all been closed in the Chinese source of truth and archive docs.
- **Stage 28 has now been audited and archived**: The admin content insights dashboard, PostgreSQL CPU / connection-lifecycle balancing, coverage uplift beyond `76%`, i18n runtime-loading governance, and editor Markdown / visual consistency work have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 29 has now been audited and archived**: Comment translation, GEO / SEO / AI-crawler visibility hardening, phased ESLint / type-debt tightening, duplicate-code and pure-function reuse convergence, second-round i18n governance, and documentation / regression / archive governance have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 30 has now been audited and archived**: The Hexo-style article repository sync candidate has been closed as the phase's only new feature, while documentation translation freshness remediation, i18n field governance, duplicate-code and pure-function reuse, existing code comment governance, and another narrow ESLint / type-debt tightening slice have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 31 has now been audited and archived**: The `caomei-auth` third-party login evaluation, roadmap / todo deep-archive governance, i18n runtime-loading and message-reuse governance, the `composables` ESLint / type-debt slice, coverage and test-effectiveness closure at `76%+`, and the commercialization reassessment have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 32 has now been audited and archived**: The unified intake page for the multilingual content-assetization enhancement package, duplicate-code / pure-function reuse convergence, the narrow ESLint / type-debt slice, the PostgreSQL hot-read governance slice, and the derived AITask stale-compensation tightening have all been closed in the Chinese source of truth and archive docs.
- **Stage 33 has now been audited and archived**: Creator statistics, the renewed `80%+` coverage sprint setup, the composables ESLint fallback slice, duplicate-code convergence, and the candidate-B code-comment governance slice have all been closed in the Chinese source of truth and archive docs.
- **Stage 34 has now been audited and archived**: The Volcengine-first frontend-direct TTS + OSS-upload prototype, the workspace-wide `80.05%` lines coverage checkpoint, the real `pnpm regression:phase-close` run, the next ESLint tightening slice, i18n runtime expansion, and document-translation freshness remediation have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 35 has now been audited and archived**: AI task metering calibration and frontend-direct TTS regression hardening, PostgreSQL hot-read / connection-wakeup governance, the next narrow ESLint / type-debt slice, structural reuse convergence, and the candidate-A existing-code comment-governance slice have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 36 has now been audited and archived**: The `initializeDB()` concurrency-window fix and Redis timeout hardening, TTS frontend-direct / direct-upload backlog cleanup, the latest ESLint and type-debt slice, TTS-task and locale-option structural reuse convergence, and the candidate-C public-read API comment-governance slice have all been closed in the Chinese source of truth and archive docs.
- **Stage 37 has now been audited and archived**: Windows local `nuxt dev` / `nuxt build` performance hardening, high-risk test-effectiveness work, the next narrow ESLint / type-debt slice, at least three structural-reuse hotspots, and the PostgreSQL long-window review slice have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 38 has now been audited and archived**: Third-party distribution tag-tailnote consistency for Bilibili / Memos, the second high-risk test-effectiveness slice, one PostgreSQL hot public-read slimming and root-cause-narrowing slice, another structural-reuse round, and the next narrow ESLint / type-debt slice have all been closed in the Chinese source of truth, regression evidence, and archive docs.
- **Stage 39 has now been audited and archived**: The WeChat Official Account formatting preview / copy-assist feature and four governance slices (structural reuse, comment governance, docs + script governance, and i18n runtime message reuse) have all been closed in the Chinese source of truth, with archive and roadmap status synchronized.
- **Stage 40 has now been audited and archived**: The release guardrail pre-check gate has been unified across release/test/docker workflows, the TypeORM `1.0.0` assessment probe has been closed with `NO-GO (direct upgrade)` and `GO (assessment closeout)`, and closeout evidence has been consolidated into the Chinese regression window and archive docs.
- **Stage 45 has now been audited and archived**: Umami privacy self-hosted analytics Phase 1, Digital Garden go/no-go evaluation, document-governance closeout, ESLint/type-debt slices, and structural-reuse convergence have all been closed and archived in the Chinese source of truth.
- **Stage 46 has now been audited and archived**: Umami privacy self-hosted analytics Phase 2 deployment closure, ESLint/type-debt narrow slices, structural-reuse hotspots, coverage-governance hardening, periodic-regression closeout, and database-init/document synchronization have all been closed in the Chinese source of truth, with the latest weekly regression recorded as `Pass` (warning only: `duplicate-code:check`).
- **Stages 47-49 have now been audited and archived**: Stage 47 closed ESLint/type-debt, structural reuse, API path normalization, unused-API inventory, and Schema coverage (6 governance tracks). Stage 48 expanded narrow ESLint slices, deepened structural reuse, pushed API Schema coverage to ~85%, and safely deleted unused endpoints. Stage 49 completed Postgres traffic governance (89% network budget alert), formatDate consolidation, deferred test backfill, and cleanup closeout.
- **Stage 50 has now been audited and archived**: PWA enablement (`@vite-pwa/nuxt`, 607 entries precached), API test layering convergence (4 sample migrations + governance doc), i18n first-screen translation stability (17-route hit matrix + 3 raw-key fixes), backlog deep cleanup (Phase 32-41 roadmap archive compression, 772→409 lines), and friend-link ring navigation evaluation (Go conclusion, ~4h effort).
- **Stage 51 has now been audited and archived**: types/utils boundary convergence (conflict inventory + governance doc + 3 sample migrations), cross-package reuse evaluation (No-Go for full extraction / conditional Go for lightweight approach + evaluation doc), ESLint/type-debt ≥5 narrow slices (11 `as any` eliminated, zero typecheck errors), structural reuse ≥5 hotspot slices (commercial-link-manager parameterization + UploadType/ApiResponse single-source unification + use-voice-input deletion + formatDate consolidation, type/interface candidates 11→10), and backlog long-term mainline status sync (10 mainlines updated to ≥Phase 48).
- **Stage 52 has now been audited and archived**: Script governance warning cleanup and escalation evaluation (audit-comment-drift false positive cleanup, line-count threshold adjustment, source-of-truth sync, audit-comment-drift→regression:weekly escalation), document governance archive audit and threshold tightening evaluation (5 evaluation docs archived, must-sync 30→21 days, summary-sync 45→30 days), mobile CWV performance baseline collection and evaluation (LCP 1.6s-2.2s, all below 2.5s), i18n runtime verification expansion (homepage + article detail pages added), test effectiveness second-round slice (9 failure-path assertions covering 4 modules).
- **Stage 53 has now been audited and archived**: Vercel CDN cache Tier 2 architecture governance (routeRules ISR/SWR + Upstash Redis), document governance threshold tightening (must-sync 21 days, summary-sync 30 days), ESLint/type-debt zeroing (last 3 `as any` in benefits.vue), structural reuse 5 hotspot slices (dashboard styles, metric card styles, auth pages, settings pages, TypeScript utility functions, duplicate-code 0.39%→0.24%), and AI editing enhancement evaluation (conditional Go with ROI 1.50).
- **Stage 54 has now been audited and archived**: CLI/MCP API client reuse optimization Stage 1 (CLI +3, MCP +4 methods), structural reuse deep water (single-function file consolidation + logical duplicate detection script detecting 467 functions/40 candidates), ESLint/type-debt governance (rule debt inventory script + 3 narrow slices), test effectiveness second-round slice (6 new failure-path assertions across 3 modules), and script governance (eslint-debt escalation to regression:weekly + comment-drift false positive fix).
- **Stage 55 has now been audited and archived**: CLI/MCP Stage 2 external API expansion (4 REST groups + snippet convert + post versions, CLI +15, MCP +16), AI fallback provider chain with transparent degradation switching, structural reuse logical duplicate convergence (2 abstraction slices, duplicate-code 0.33% < baseline 1.22%), ESLint/type-debt 3 narrow slices (social-post-platforms non-null-assertion, nuxt.config.ts explicit-any, admin-taxonomy-page explicit-any, 22 issues eliminated), and test effectiveness round 3 (7 new failure-path assertions across 3 modules).
- **Stage 56 has now been audited and archived**: Shared API client library extraction (`packages/api-client` with `MomeiHttpClient` + 7 domain modules + 29 tests, CLI/MCP axios removal), CLI export command (`momei export` with Hexo-compatible Front-matter + filter params + JSON output), ESLint/type-debt 3 narrow slices (`submission.ts`, `settings.vue`, `commercial-link-manager.vue` no-explicit-any eliminated), structural reuse 2 hotspot slices (`prepareSplitContent` + `parseTranslateBody` shared functions, duplicate-code 0.30%), and test effectiveness round 4 (6 new error-path assertions across 2 modules: translate + tts-task-get).
- **Stage 57 has now been audited and archived**: Migration UX enhancement (local image auto-upload + `updatedAt` metadata expansion), test effectiveness round 5 (13+ failure-path assertions covering 4 modules), ESLint/type-debt 3 narrow slices (validate-api-key, translation, types/ai). Structural reuse deferred to Stage 58.
- **Stage 58 has now been audited and archived**: MCP HTTP transport and mount (`server/plugins/mcp-http.ts` + `server/api/mcp/index.ts`), RSS feed beautification (`feed-style.css` + `injectRssStylesheet`), structural reuse 2 api-client type convergence slices (enum derivation + interface rename, duplicate-code 0.31%), ESLint/type-debt governance cycle closure (NO_EXPLICIT_ANY_FILES exhausted, TypeScript rule baseline report), test effectiveness round 6 (12 failure-path assertions covering 3 modules: feed utils, feed-taxonomy-route, MCP endpoint).
- **Stage 59 has now been audited and archived**: AI editing enhancement (rewrite + review with 6 style options and review caching), hot articles list (based on `post_view_hourly` aggregation, with `/api/posts/home` consolidation), Demo Banner dark mode fix (transparency `rgba→solid`), E2E CI rate-limit fix + GHA sharding (shared build job + 4-matrix sharding, code committed in `b6b567a7`), test coverage 90%+ first batch (gap analysis report + 2 rounds of 8 files, ~252 lines ≈+1.09% estimated). All mainlines closed in code, tests, and docs. `pnpm typecheck` + `pnpm lint` + `pnpm test` (503/504 files, 3958/3959 tests) passed.
- **Stage 60 has now been audited and archived**: AI editing Continue feature (`server/api/ai/continue.post.ts` + editor toolbar button + Ctrl+Z undo + AI billing for continue type), reactive→ref Step 1 migration (5 files: login/register/benefits/profile/security settings), Zod Schema reuse for Ad Campaign + Ad Placement (`utils/schemas/ad.ts` shared base + `.partial()` derivation), test coverage 90%+ second batch (69 new tests across 3 AI Provider modules: openai/fallback/stable-diffusion), Hugo format multi-platform migration adapter (`ContentParser` interface + `HugoParser` with TOML/YAML/JSON + `--format hugo` CLI flag + 17 unit tests). All mainlines closed with Code Auditor Review Gate passed.
- **Stage 61 has now been audited and archived**: AI editing Expand + Condense features (`/api/ai/expand` + `/api/ai/condense` endpoints, editor toolbar buttons, `AI_PROMPTS.EXPAND` + `CONDENSE` templates, AI billing for expand/condense types), structural reuse governance (CLI package type convergence with enum derivation + `@deprecated` type aliases, `toDateOrNull`/`toDateOrUndefined` extraction to `server/utils/date.ts`), reactive→ref Step 2 migration (9 reactive object migrations in admin list pages: `use-admin-friend-links-page.ts`, `use-admin-list.ts`, `pages/admin/users/index.vue`), test coverage 90%+ third batch (4 high-value modules: installation.ts 86.84% lines, comment.ts 86.82%, admin-drafts.ts 92.45%, post-automation-helpers.ts full coverage), Zod Schema reuse governance second batch (Category/Tag redundant `.extend({slug})` removal, Post 4 field sharing, Marketing Campaign updateSchema). All mainlines closed with Code Auditor Review Gate passed.
- **Stage 62 has now been audited and archived**: Multi-platform migration adapter WordPress Parser (`602326cb`, WXR parsing + `--format wordpress` CLI flag + 17 tests, Hexo/Hugo no regression), test coverage 90%+ fourth batch (`98d5268c`, 26 tests covering 4 utility functions to 100%), AI editor/reader perspective check (`f48f39b3`, `/api/ai/perspective-check` endpoint with `mode: 'editor' | 'reader'` + editor toolbar button + `PostEditorPerspectivePanel` + AI billing), reactive→ref Step 3 migration (`405825cb`, 3 files with 18 deep-nested reactive replacements: settings-notifications/comments/submissions + 11 targeted tests passing), script governance warning cleanup (`ab87cd32`, audit-comment-drift TODO zero + restatement false positives 15→6 -60% + docs candidate warnings cleared). All mainlines passed lint/typecheck/test/docs:build gates (4198 tests passed).
- **Stage 63 has now been audited and archived**: Settings UI Phase 1 inventory with 5 SettingKey+SETTING_ENV_MAP mappings; reactive→ref Step 4 (5 file migrations); structural reuse 2 slices (`getErrorDetail` extraction + editor SCSS sharing, duplicate-code 0.39%→0.35%); test coverage 90%+ fifth batch (22 new tests across 3 modules); i18n quality audit ko-KR/ja-JP (10 issues fixed). All mainlines passed typecheck+lint+test.
- **Stage 64 has now been audited and archived**: Settings UI Phase 2 first UI components (5 fields: EMAIL_SECURE/EMAIL_EXPIRES_IN/TEMP_EMAIL_DOMAIN_NAME/AI_MAX_TOKENS/TTS_DEFAULT_VOICE, 5-locale translations); reactive→ref Step 5 (3 file closures: admin-taxonomy-page/marketing-campaign-form/comment-form); structural reuse 2 slices (`safeDeleteCategory` + `handleExternalLinkError`, duplicate-code baseline 0.35%); test coverage 90%+ sixth batch (7 privacy.ts edge cases); ko-KR/ja-JP docs governance (freshness audit, 13 ko-KR date fixes, ja-JP promoted to fully supported, features/variables translations). All mainlines passed typecheck+lint+test.
- **Stage 65 has now been audited and archived**: Editor toolbar consolidation Phase A (10→5 buttons folded with elastic title input width, `e936ec1e`); Settings UI Phase 3 (AI_TEMPERATURE/AI_CHUNK_SIZE/AI_FALLBACK_PROVIDER/TTS_CREDENTIAL_TTL_SECONDS + ExternalFeedSourcesEditor, `01ce9670`); structural reuse governance (Categories/Tags shared query layer, -226 duplicate lines, duplicate-code baseline 0.34%→0.30%); script governance promotion evaluation (simple-duplicates promoted to regression:weekly warning tier); test coverage 90%+ seventh batch (3 new test files, global coverage 79.48%, did not meet ≥1% target, carried over to long-term governance). vitest.shared.ts switched to forks pool fixing the `<repo-root>/tmp` race; new regression-weekly.yml CI workflow. All delivered mainlines passed typecheck+lint+test.
- **Stage 66 has now been audited and archived**: Editor toolbar consolidation Phase B (`style` parameter for Continue/Expand/Condense reusing 6 style definitions); Settings UI Phase 4 (AI_FALLBACK_API_KEY/MODEL/ENDPOINT form controls + 5-locale translations, AI Image Fallback 4 items deferred to Phase 5); structural reuse (`use-theme-color-models.ts` composable extraction, duplicate-code baseline 0.31%→0.30%, `8fb91ecd`); test coverage 90%+ eighth batch (`85d69d7d`, 58 new tests across 5 high-value modules: text.ts 94.82% / tts.ts 88.63% / parser.ts 92.00% / aggregator.ts 97.56% / category.ts 98.63%, global Statements 79.55%→80.63% meeting ≥80.48% target); script governance comment-drift promotion review (`1fc73e54`, GO conclusion maintaining Phase 52 promoted state, 7 documentation drift items corrected). All mainlines passed typecheck+lint with Code Auditor Review Gate closed.
- **Stage 67 has now been audited and archived**: First stage of the PrimeVue → caomei-ui migration closed all four mainlines — the integration baseline was re-anchored to `caomei-ui@0.2.0` (`theme.css` single injection point, `keyCss` budget lowered back to 70KB with a refreshed baseline); a three-layer visual verification regression baseline was landed as an independent screenshot project (6 baselines, false-positive/false-negative validation, CI `visual` job initially `continue-on-error`); the global token semantic-layer bridge landed as an unlayered `html:root` bridge with a cascade-contract guard; and the B2 pilot page `/admin/comments` was migrated as a whole route (zero-residual guard for the in-scope component families, three-layer regression, per-item visual diff attribution). The stage also produced the shared-shell transitional-component inventory and the upstream caomei-ui feedback list. Follow-up batch direction is documented in the [migration plan §7](../../../design/governance/2026-09-18-primevue-to-caomei-ui-migration-plan.md). `caomei-ui@0.3.0` was released on 2026-09-24 with no breaking changes and is the target baseline; the upgrade and baseline re-measurement are registered as a pending entry on that long-term backlog mainline.
- **Stage 68 has been audited and archived**: The second stage of the PrimeVue → caomei-ui migration is closed — the `caomei-ui` 0.3.0 upgrade and baseline re-measurement completed (the version baseline was aligned to 0.6.0 on 2026-10-13, with the `BREAKING CHANGES` review, component inventory re-count of 81 items, three-layer visual regression 10/10 with zero pixel diff, and bundle re-measurement `keyCss` 61,311 B / 70KB within budget); the remaining 10 `pages/admin` data-list routes plus 3 component-type targets with their host routes are fully migrated (5 shared-shell transitional components, `CAOMEI_UI_ROUTE_PREFIXES` at 15 entries in its final state); all four modules of the ninth coverage batch met their targets, with workspace Statements 80.45% → 81.04% (the workspace-wide +1pp target was structurally unreachable given the candidate pool size; the reason is recorded and the remainder moved to the long-running coverage line). B3 forms/settings together with the floating-layer families are deferred to stage 69, with B4 closeout and the PrimeVue removal in stage 70. (Previous trajectory; re-cut into stages 69–71 on 2026-11-01 — see the next bullet.)
- **Stage 69 has been audited and archived (2026-11-03)**: `caomei-ui@1.0.0-rc.1` is pinned with the six new token roles wired (visual 18/18, parity 34/34, `keyCss` 62,382 B / 70KB, soft-8% contrast ≥4.5 in both themes); the overlay families (Dialog / Drawer / Popover / Menu / ConfirmDialog + Toast/Confirm services + 84 `v-tooltip` call sites bridged through `AppTooltip`) are fully migrated with a workspace-wide zero-residual guard, and critical E2E passed on three browsers; built-in copy now follows the app locale (five locales verified on paginator labels, no hydration mismatch; `coreEntryJs` 357.41KB / 360KB); coverage batch 10 closed 68 uncovered statements across `setting` / `text-translation-task` / `post-automation` (module statements 90.31% / 95.27% / 93.18%; workspace 80.98% → 81.17%, +0.19pp for this batch). Scope and acceptance criteria live in the Chinese roadmap.
- **Stage 70 has been audited and archived (2026-11-05)**: the `caomei-ui@1.0.0` GA upgrade is pinned, parity now includes an uninstalled-state second web server, and the `reader` tier is enabled for the first time; B3 forms and settings shipped in batches 2a/2b/2c/3/4 — admin settings & notifications (341 + 42 usages), the installation wizard (87) and user settings plus auth & submit pages (16 files / 119 usages), with the first production use of `Stepper` / `Accordion` / `ColorPicker` / `DatePicker` / `FileUpload`; coverage batch 11 closed 95 statements (module statements 100% / 98.87% / 100%; workspace 80.40% → 80.66%, +0.26pp for this batch). The remaining surface (482 component usages / 40 names, 411 icons, 1,442 tokens) is left to Stage 71. Scope and acceptance criteria live in the Chinese roadmap. The stage-close conclusion is **Pass (CI as final arbiter)**: Code Scanning #45 closed after the fix was pushed and rescanned, and CI E2E passed 4/4; the bundle and duplicate-code baselines were recalibrated from the 2026-11-05 measurements (365KB, 0.5% / 48 clones).
- **Stage 71 has been audited and archived (2026-11-08)**: the B4 closeout is complete — the remaining admin routes (editor, dashboard, calendar, snippets, AI task detail) and the public pages / layout shell were migrated as whole routes; `pi pi-*` dropped from 136 usages to **zero** (non-brand icons → `@lucide/vue`, 8 brand sets → `mdi mdi-*`, tiktok / discord / paypal → inline Simple Icons because `@mdi/font` omits them); transitional components collapsed to a single implementation (V1 files deleted, 6 `-v2` suffixes removed); E2E `p-*` assertions cleared and the route guard extended to 35 routes (including `/` and the `/goto` dynamic page); coverage batch 12 added 154 statements (+0.42pp); i18n key defects and the `friend-link` normalization overwrite were fixed. Closeout re-count: components 188 → **46 usages / 14 names**, icons **0**, tokens 1,420 (deferred to Stage 72); parity 83/83 (41 migrated, 0 pending), `test:visual` 24/24, CI `Test` green across 15 jobs, local `release:check` 10/10, and **v1.30.0** released through a manually dispatched Release workflow. The `--p-*` token switch (1,420) and PrimeVue removal remain deferred to Stage 72 (candidate, not yet planned); scope and acceptance criteria live in the Chinese roadmap and todo.
- **Stage 72 has been planned (2026-11-08, preparing)**: closing the last stretch of the dual-library period — the remaining 46 usages / 14 PrimeVue component names are replaced with caomei equivalents, and the 1,420 `--p-*` token usages (120 unique / 136 files) are switched to `--caomei-*` semantic roles plus a new project palette layer `--m-*` derived via `color-mix`; the same batch removes `primeicons`, `primelocale`, the Aura preset, the `primevue-i18n` plugin and the route-picking machinery, then re-measures and tightens the `keyCss` / `coreEntryJs` budgets; coverage batch 13 is included as P2. Scope and acceptance criteria live in the Chinese roadmap and todo.
- **Stage 71 has entered planning (2026-11-06)**: B4 remaining routes and full icon replacement — while both UI libraries coexist, migrate the remaining admin routes (post editor, dashboard, calendar, snippets, AI task detail) plus the public pages and the layout shell as whole routes (already-migrated friend-link management / link governance / submission admin are only re-checked together with icons and the layout shell); of the 411 icon usages, 22 brand icons (11 kinds) move to `mdi mdi-*` and keep `@mdi/font`, while the other 389 move to `@lucide/vue`. The same stage takes in test/E2E assertion rewrites, coverage batch 12 (four modules, at least one large-base module) and three small correctness fixes. The 1,442 `--p-*` token switch and the PrimeVue removal move to Stage 72 (candidate, not yet planned). Scope and acceptance criteria live in the Chinese roadmap and todo list.
- **Stage 72 has been audited and archived (2026-11-09)**: the PrimeVue → caomei-ui migration is complete — all 1,420 `--p-*` token usages were switched to caomei semantic roles (`--caomei-*`) or the project palette layer (`--m-*`); the remaining 46 PrimeVue component usages dropped to zero; and PrimeVue itself (with `@primevue/*`, `@primeuix/*`, `primeicons`, `primelocale`, the Aura preset, the i18n plugin and the route-level library-selection mechanism) was removed. `p-*` classes went 151 → 0 and `.p-*` selectors 83 → 0, guarded by a repository-wide residual guard; the two runtime-injected global baselines (`box-sizing` / `color-scheme`) were restored after the uninstall. Bundle budgets tightened: `coreEntryJs` 375,543 → **329,891 B** (335KB) and `keyCss` 64,103 → **60,482 B** (62KB). Coverage batch 13 added 140 statements (+0.38pp; workspace 81.83%); visual 32/32, parity 83/83, E2E critical 17/1 + mobile 2 + installation 2, typecheck/lint clean. Stage-close `regression:phase-close`: Pass（`regression:phase-close` 12 步中 11 步通过；补齐 Playwright 浏览器后 E2E 复跑 227 passed / 1 flaky / 58 skipped；CI 为最终裁决）.
- **Stage 73 has been audited and archived (2026-11-11)**: the post-migration quality closeout shipped a shared `AppEmptyState` (icon / description / primary action) across 7 files, empty tables no longer render pagination (`total > 0`), and three layer-order defects were fixed; the release security gate is back to full blocking after Code Scanning #43 was reclassified as a false positive and `--transition-mode` was removed; i18n gained an object-stack raw-duplicate scan plus PR-side missing-key blocking; coverage batch 14 closed 171/74/59/22 uncovered statements down to 6/3/6/1 (workspace 81.79% → 82.63%, +311 statements / +0.84pp); markdown-it **15.0.3** landed with a shared linkify compatibility layer wired into all five renderers (PR #745 closed); nuxt **4.6.4** plus 14 visual baselines were attributed item by item (PR #1004 unblocked). Scope and acceptance criteria live in the Chinese roadmap archive; stage-close `regression:phase-close`: Pass.
- **Stage 73 has been planned (2026-11-10)**: post-migration quality closeout and gate hardening — UI S1 empty states / empty-table pagination / three cascade-layer regressions (plus the `docs/design/ui.md` §3.1+ rewrite), release security gate hardening (Code Scanning #43, expired exceptions, removing `--transition-mode`), i18n raw-level duplicate-key scan and a PR-side missing-key gate, coverage batch 14 (+0.3pp), the markdown-it 15 migration (with a kill-switch), and the nuxt 4.6.4 security upgrade with visual baseline attribution (unblocking PR #1004).
- **Stage 74 has been planned (2026-11-12)**: toolchain modernization, gate hardening and existing-defect closeout — js-yaml 5 (override + 8 named imports + dropping `@types/js-yaml`) and the first batch of ESLint strict rules (#262); a paired stylelint 18 + `stylelint-config-cmyr` 1.1.0 upgrade (stylelint 18 removed `declaration-block-single-line-max-declarations`, and the config package must be bumped explicitly because `^1.0.0` already satisfies 1.1.0, so Dependabot never opens it); the visual parity gate flips to blocking only after CI-side reference re-capture, plus entry-bundle headroom work; three backlogged defects are fixed (PostgreSQL-only `DATE_TRUNC` breaking SQLite `range=30/90`, `respond-to` vs `respond-below` dashboard grid, TypeORM `_id` overwrite); i18n duplicate-key convergence (99 groups → ≤74), a UI font-scale pilot, and coverage batch 15 (+0.3pp). Six entries, no new features.
- **Stage 75 has been audited and archived (2026-11-14)**: dependency and static-rule closeout, Node 26 runtime baseline single-sourcing and governance convergence — minimatch / glob were resolved with parent-scoped overrides (quill removed, deepmerge recorded), ESLint strict-rule batch 2 was promoted and cleared (4 rules / 22 hits / 17 files), the 64 i18n duplicate groups were re-reviewed with reasons and review dates plus a five-case guard, coverage batch 16 added 386 statements (+1.02pp; workspace 83.28%), the regression-window thresholds became single-sourced (lines → `docs:check:line-count`, records → `LOG_WINDOW_LIMITS`), `todo-archive.md` was split to 292 lines at entry close (234 after this phase archive), two >180-day governance reports were archived, and Node 26.13.1 is declared once in `.nvmrc` with `engines`, 22 CI spots and the Docker base image aligned. Stage-close `regression:phase-close`: Pass (coverage 83.2% / 615 files / 5,523 tests; release:check:full 12/12; E2E 226 passed / 2 flaky / 58 skipped).
- **Stage 76 has been audited and archived (2026-11-15)**: content and editor-experience closeout — the last four AI image fallback settings (env map + form + five locales; browser probe 2/2), a `JekyllParser` adapter behind `--format=jekyll` (CLI 140 tests), a consolidated AI review panel (one entry, two parallel APIs, two tabs; browser probe 6/6), the homepage SWR / i18n cookie decision (option ① keep as-is; ②/③ moved to backlog “homepage cache and language detection decoupling”), coverage batch 17 (**82.98% → 85.25%**, +887 statements / +2.27pp across four script modules), and the overlay residual guard rewritten as a case-insensitive hand-written scanner (four Code Scanning warnings fixed). All Review Gates passed.
- **Stage 77 has been audited and archived (2026-11-16)**: experience and debt closeout — font-scale normalization over `components/admin/posts` and `components/admin/settings` (41 equal-value swaps, visual 32/32, parity 83/83, plus a 150-entry off-scale evaluation report), a single SSR/CSR source for the auth session (server-seeded `auth:route-session:*`, `settings-profile` `ClientOnly` removed behind a no-spread guard), removal of the two zero-reference AI review panels (469 lines) plus a report-mode unused-component scan, archived-link governance (45 shards / 739 links repaired, `archive` brought into `docs:check:links`, scan surface 260 → 354 markdown files, new `docs:scan:archive-links` snapshot script), coverage batch 18 (+420 statements / +0.37pp), and devcontainer alignment to Node 26 with `corepack` retired from the bootstrap. All Review Gates passed.
- **Stage 78 has been audited and archived (2026-11-18)**: quality gates and debt closeout — static-rule batch 3 (`no-inferrable-types` and `use-unknown-in-catch-callback-variable` cleared across 77 hits and promoted straight to `error`, inventory/debt both at 0), dependency-ledger `reviewBy` dates with expiry failure (issue #262 updated), governance index completion (69 docs classified, 0 unregistered) plus a new `governance:check:index`, font-size batch 2 (51 equal-value swaps across 9 non-admin files, zero visual diff), coverage batch 19 (`import-command.ts` 5.5% → 95.86%, repo statements 85.99%), the `AppAvatar` production-build size defect fixed through a self-owned wrapper (64/48/32px measured in the build output), and the two governance entries wired into `regression:weekly` as warnings. All Review Gates passed.
- **Stage 79 has been audited and archived (2026-11-18)**: quality stability and gate trustworthiness — the six admin interaction cases now share `settleUi` / `clickWhenReady` / `expectEventually`, passed 20/20 reruns, three consecutive coverage runs and a local `regression:phase-close` Pass; the build-artifact geometry probe lives in weekly as `required: false` (64 / 48 / 32px); `reviewBy` is surfaced in daily JSON/Markdown and alert output without changing exit codes; coverage batch 20 lifted `check-script-governance` from 74.90% to 95.69%; `@vite-pwa/nuxt` 2.0.1 was retained after the retrospective evaluation; and `prune:parity-allowlist` scripts the post-recapture cleanup.
- **Stage 80 has been audited and archived (2026-11-19)**: feature and experience closeout — CLI import resume with a local state file (`--resume` / `--state-file` / `--clean-state`, damaged-state degradation, 24 new unit tests); homepage cache and language-detection decoupling (`/` no longer sets `i18n_redirected` and now returns `s-maxage`, preference written only on explicit switch, 7 E2E cases plus `probe:i18n-cache`; root cause recorded: calling `useI18n()` in plugin setup breaks rendering); font-size normalization batch 3 (15 files / 37 replacements, `135 → 98` pending, zero per-element computed-style diff, tour screenshot); coverage batch 21 (`check-line-count` 55/56, `probe-build-geometry` 193/208, workspace **86.35%**, +0.38pp); `@vite-pwa/nuxt` 2.0.2 with `workbox` → `generateSW` (byte-identical artifacts); parity reference recapture from CI and allowlist cleared.
- **Stage 81 has been audited and archived (2026-11-21)**: quality baseline and debt closeout — the Weekly Regression security gate is green again (`dependabot source: ok (github-api)`, run 44847021795); coverage batch 22 lifted same-source statements 86.35% → 86.69% (+0.34pp); ESLint debt batch 4 cleared `no-confusing-void-expression` (80 hits / 29 files) and raised it to `error`; font-size batch 4 replaced 30 equal literals (98 → 68 remaining, token 176 → 206); the first full phase under Planning Document Model v1 delivered a 5-row progress table, 17 small items and regression-window insertion fixes. CI Test runs 44867691632 / 44869703295 all green (Visual 32/32, parity 83/83).
- **Stage 82 has been audited and archived (2026-11-23)**: rolling quality governance — coverage batch 23 lifted same-source statements 87.27% at close (34,642/39,694, +0.54pp over the 86.74% baseline) with 6,125 tests passing; font-size batch 5 replaced 37 equal literals across 24 files (65 → 28 remaining, token coverage 53.32%) with 2,984 elements showing zero computed-style diff; static-rule batch 5 cleared all 26 production TypeScript `no-non-null-assertion` hits and promoted the rule to `error`; the structural-reuse slice cut duplication from 0.38% to 0.32%. Phase close: coverage green, `release:check:full` 12/13 (only the i18n roadmap mirror freshness, fixed by this archival commit), visual 32/32, parity 82/83 locally (avatar data-state difference, CI adjudicates).
- **Stage 83 has been audited and archived (2026-11-24)**: rule-surface and documentation/coverage closeout — `.vue` `no-non-null-assertion` (10 hits / 3 files) cleared with the rule face extended to `.vue` via a shared `NO_NON_NULL_ASSERTION_FILES` constant (inventory 0 hits / 0 exemptions); `documentation.md` 362 → **284** and `planning.md` 395 → **363** lines with the 25-item pitfall table moved to a governance checklist; coverage batch 24 lifted `check-duplicate-code` 71.20% → 96.74%, `audit-comment-drift` 76.89% → 88.00%, `audit-field-copy` 78.48% → 99.16% (same-source statements **87.58%**, +0.305pp); font-size batch 6A replaced 14 equal literals across 8 files (`28 → 16` pending, token 55.97%) with 3,338 elements showing zero computed-style diff.
- **Stage 84 has been audited and archived (2026-11-25)**: governance closeout and rule-surface/runtime defect convergence. Font-size batch 6B cleared the remaining equal literals to **0** (token 253 → **274 / 59.96%**) after fixing the `stripComments` blind spot (token +4 / scale +1 reconciled first); `docs/guide/deploy.md` shrank to **243** script-counted lines with the candidate profile at 0 warnings and four mirrors re-synced; structural reuse converged duplicate-code **0.34% → 0.31%** (37 / 545) through the shared writing-task skeleton and an admin page-intro mixin; coverage batch 25 lifted `wordpress-parser` / `use-tts-volcengine-direct` / `count-primevue-usage` to **93.10% / 87.10% / 98.10%** and same-source statements **87.58% → 87.92%** (+0.34pp) with a clean full run at 6,177 tests; `no-unsafe-argument` went from 50 hits to **0** and is now `error` on production TS, with the misleading `**/migration-*.ts` ignore removed; the i18n ALS defect was evaluated across three options and, under its kill-switch, only the misleading injection was removed (real fix tracked in backlog #5).
- **Scope note**: Full acceptance criteria and task decomposition remain Chinese-only in the canonical [roadmap](../../../plan/roadmap.md) and [todo](../../../plan/todo.md).

## 1. Project Overview

**Project Name**: Momei

**Goal**: Build an **AI-driven, native i18n** developer blog platform to empower "AI-assisted, Global Creation."

**Core Value Propositions**:

-   **Tech Stack**: Nuxt + TypeScript (Modern, SSG/SSR Hybrid).
-   **Differentiation**: Native internationalization (i18n), AI-assisted translation/content generation, Desktop application (Tauri), Smooth migration support (Path aliases).
-   **Target Audience**: Developers, technical authors, cross-border creators.
-   **Privacy First**: Login only required for comments and subscriptions, prioritize anonymous access to minimize user friction.

## 2. Development Roadmap

### Stage 1: MVP (Minimum Viable Product) (Completed)

**Timeline**: ~1.5 months

**Goal**: Validate the core content creation-display-basic i18n loop and migration capabilities.

#### Core Modules (P0)

1.  **Content Management (Lite)**
    -   **Editor**: Markdown support (Syntax highlighting, drag-and-drop image upload).
    -   **Lifecycle**: Create, Edit, Delete, Draft (Auto-save).
    -   **Migration Support**: **Path Aliases (Custom URL Slug)** - Critical for preserving SEO during migration.
    -   **Media**: Single image upload.
    -   **Taxonomy**: Basic category management.
2.  **User System (Lite)**
    -   **Auth**: Email/Password and OAuth (via `Better-Auth`, supporting GitHub, Google, etc.).
    -   **Logout**: Added logout button for secure session termination.
    -   **Anonymous Access**: Default support for anonymous browsing without login.
    -   **Anonymous Management**: Defined permissions and behavior rules for anonymous users.
    -   **Roles**: Creator (Admin) vs. Guest.
    -   **User Management**: Admin can view user lists, adjust roles, and disable accounts.
    -   **Personal Center**: Article management and profile editing.
3.  **Content Display**
    -   **Pages**: Home (Pagination), Article Detail (TOC), Archive.
    -   **Search**: Basic keyword search (Local filtering or simple DB query).
    -   **Responsive**: PC and Mobile support with a focus on mobile navigation (Hamburger menu).
    -   **Themes**: Light/Dark mode with persistence.
    -   **SSR**: Ensure core pages (Home, Article) are server-side rendered for SEO.
    -   **PV Stats**: Basic page view tracking with anti-spam logic.
4.  **Internationalization (Basic)**
    -   **UI**: Lang switcher (ZH/EN).
    -   **Routing**: Prefix strategy via `nuxt-i18n` (default is root, en is `/en/...`).
    -   **Content**: Manual translation support.
5.  **Security & Config**
    -   **Security**: XSS/CSRF protection, JWT for APIs.
    -   **Config**: Site name, Logo, Basic SEO Meta.

### Stage 2: Optimization & Monetization (Post-MVP) (Completed)

**Timeline**: +1 month

**Goal**: Enhance experience, introduce monetization, and expand differentiation.

1.  **AI Integration**:
    -   AI Title/Summary/Tag generation.
    -   AI URL Slug generation and Content translation (LLM-based).
    -   **Abuse Protection**: Rate limiting and usage monitoring for AI tasks.
2.  **Subscription System**:
    -   Global and **multi-dimensional (Category/Tag) RSS feeds**.
    -   Basic Email newsletter integration.
3.  **Enhanced Taxonomy**:
    -   Tag management and Translation for Tags/Categories.
4.  **Deep i18n Optimization**:
    -   **Admin I18n Labels**: Lang indicators in admin lists.
    -   **Unified Translation Management**: Grouping multi-language entities in the admin UI.
5.  **Experience Optimization**:
    -   Word count, Reading time, and Automated Copyright notices (CC BY-NC-SA 4.0).
    -   **Advanced Search**: Multi-dimensional filtering and Ctrl+K shortcut.
6.  **SEO & Integration**:
    -   Sitemap generation and Webmaster Tools verification.
    -   **External Posting API**: API-key-based article submission.
7.  **Compliance**:
    -   Terms of Service, Privacy Policy, and ICP registration support.
8.  **Demo Mode**:
    -   In-memory SQLite support for instant admin trial.

### Stage 3: Innovation & Expansion (Completed)

**Goal**: Build competitive barriers and transition from a "Blog Engine" to a "Developer Digital Asset Center."

1.  **Theme System**:
    -   Engine refactoring (Decoupled UI) and Online CSS variable editing.
    -   Sensory Experience: Mourning mode support.
2.  **Interactions & Privacy**:
    -   **Fine-grained Access**: Public, Private, Password, Subscriber-only, etc.
    -   **Native Comments**: High-performance system with likes and moderation.
    -   **Anti-spam**: Cloudflare Turnstile integration.
3.  **Rendering & Quality**:
    -   **Lighthouse Optimization**: Achieving high scores via preloading and compression.
    -   **Markdown Enhancement**: Code groups, Admonitions, GitHub alerts, Lightbox.
4.  **Geek Experience**:
    -   Zero-config startup via env-based feature detection.
5.  **Architecture Hardening**:
    -   Simplified Docker/Vercel deployment.
    -   Storage Evolution: Local Storage adapter with Serverless guards.
6.  **DevEx & AI Support**:
    -   Customizable `createdAt` and `views` for migration.
    -   **AI Dev Manual**: Modern docs for AI-assisted project expansion.
    -   **Copilot Hooks**: Security/Style intercepts and session summaries.

### Stage 4: Professionalization & Creative Empowerment (Completed)

**Goal**: Strengthen professional content presentation and build high-efficiency AI creative flows.

1.  **Professional Rendering**:
    -   Native $LaTeX$ support (KaTeX).
    -   Lighthouse Score (>= 90) across all 4 metrics.
2.  **Strategic AI Creative Flow**:
    -   Inspiration capture and AI-guided scaffolding (Outlining rather than just ghostwriting).
3.  **Ecosystem & Access**:
    -   **Momei CLI**: Fast migration tool for Hexo and other platforms.
    -   **Installation Wizard**: Web-based guided setup.
    -   Guest contribution workflow.
4.  **API & Core**:
    -   Removal of redundant logic via `assignDefined` and Zod schema-driven handlers.
5.  **Podcast Native Support**:
    -   Audio attachment management, automated metadata (via HEAD requests), and dedicated Podcast RSS feeds.

### Stage 5: Ecosystem Deepening (Completed)

**Goal**: Multimedia integration, commercialization, and full AI creative loop.

1.  **Advanced Subscription (P1)**:
    -   **Protocol Expansion**: Native support for Atom 1.0 and JSON Feed 1.1, optimized for Enclosures.
    -   **Subscription Hub**: Admin/User interface for granular subscription management.
2.  **Notification & Preference System (P1)**:
    -   **Channel Management**: Centralized UI for email/push notification preferences.
    -   **Marketing Admin**: Targeted campaign delivery based on user preferences.
3.  **Monetization & Growth (P2)**:
    -   **Multilingual Sponsorship**: Dynamic display of PayPal/Sponsors/Alipay links based on locale.
    -   **Private Traffic**: Integration of Wechat Official Account following guides.
4.  **AI Voice Creative Enhancement (P1)**:
    -   **Dual-mode ASR**: Web Speech API and Cloud ASR (SiliconFlow) integration.
    -   **Voice-to-Post**: Workflow for voice input to polished blog posts.
5.  **Advanced AI Creative Flow**:
    -   **Multimodal Tasks**: AI Cover generation (DALL-E 3, Stable Diffusion).
6.  **Hardening**:
    -   Complete English translation of deployment and development guides.
7.  **Third-party Integration**:
    -   One-click sync with Memos and Wechatsync.
8. **AI Agent & Automation Ecosystem**:
    - **MCP Server**: Native Anthropic MCP implementation.
    - **Scheduled Tasks**: Timed post publishing and email delivery.

### Stage 6: Global Experience & Creative Refinement (Completed)

**Timeline**: Jan 2026 - Feb 2026
**Goal**: Enhance creative security, multimedia productivity, and geek reading experience.

1. **Creative Security & Resilience**:
   - Local Auto-save: Editor snapshotting via LocalStorage.
   - Versioning: DB-level post history with rollbacks (3-5 versions).
   - Full Export: Batch Markdown export with Front-matter.
2. **Advanced Multimedia & AI**:
   - Audiofication (TTS): OpenAI/Azure TTS integration.
   - Cloud ASR: Unified SiliconFlow batch transcription controller.
   - AI Image Support: Gemini 3 Pro Vision and Stable Diffusion drivers.
3. **Geek UX Optimization**:
   - Reading Mode: Distraction-free panel with customizable typography.
   - Deep Mobile Adaption: Optimized layouts for nested components.
4. **Architecture & Ecosystem**:
   - Backend i18n: Nitro hooks for global error/email/RSS localization.
   - Notification Matrix: Hierarchical delivery based on AdminConfig x UserPreference.
   - MCP Validation: Verification against modern AI editors.

### Stage 7: System Hardening & Multimedia Evolution (Completed)

**Timeline**: ~1.5 months
**Goal**: Elevate security, metadata depth, and sensory experience.

1. **Podcast & Multimedia Evolution**:
    - **Text-to-Podcast**: LLM-driven dialog generation with distributed TTS tasks.
    - **Real-time ASR**: Low-latency streaming ASR controller.
2. **System Hardening & Security**:
    - **Permissions Audit**: Deep sanitization of API roles and tenant isolation.
    - **Metadata Management**: Fine-grained ENV/DB config unification.
3. **Sensory Experience Enhancement**:
    - **Live2D System**: Optional virtual companion for creation/reading.
    - **Visual Effects**: Optional particle backgrounds and smooth transitions.
4. **Performance & Optimization**:
    - **Lighthouse Redline**: CI gatekeeping for Lighthouse scores (>= 90).
    - **Extreme Loading**: Bundle size optimization and critical path rendering.

### Stage 8: Ecosystem Convergence & Protocol Delivery (Completed)

**Timeline**: ~1.5 months
**Goal**: Converge existing capabilities within Web architecture, focusing on setting unification and open protocols.

1. **System Config Unification**:
    - **Convergence**: Solidified `ENV -> DB -> Default` hierarchy with source labels.
    - **Auth Boundary**: Better-Auth ENV locking for security.
2. **Monetization & Ad Networks**:
    - **Ad Integration**: Native Google AdSense/Baidu Ads slots.
    - **Commercial Link Management**: Centralized management of referral/ad links.
3. **Open Federation**:
    - **ActivityPub Core**: Actor skeleton and WebFinger discovery for Fediverse.
4. **Extreme ASR Performance**:
    - **Speedup**: Direct-to-provider signing and Wasm-based compression.
5. **Serverless Ecosystem Integration**:
    - **Scheduled Triggers**: Native Vercel/Cloudflare Cron/Scheduled event triggers.

### Stage 9: Globalization Governance & Delivery Infrastructure (Completed)

**Timeline**: ~1.5 - 2 months
**Goal**: Scalable i18n, AI cost governance, and cloud delivery infrastructure.

1. **System Config UX Enhancements**:
    - **Source Indicators**: Background UI with source badges and lock reason tooltips.
2. **AI Cost Governance & Multi-user Quotas**:
    - **Governance Model**: Unified `AITask` usage auditing for AI/ASR/TTS.
    - **Quota Policies**: Role-based and user-level limits with threshold alerts.
3. **I18n Expansion & Modularization**:
    - **Locale Registry**: Solidified fallback strategies and modular translation loading.
4. **Multilingual SEO**:
    - **Deep Meta**: Unified `hreflang`, canonical, and JSON-LD output.
    - **Sitemap Alternates**: Multi-language support in sitemap.xml.
5. **Cloud Storage & Assets**:
    - **Browser Direct-upload**: Backend signing with direct-to-S3/Vercel Blob support.
    - **Asset Prefixes**: Unified CDN and storage path prefixes.


### Stage 10: Notification Closure & Global Experience Enhancement (Audited & Archived)

**Timeline**: ~1 - 1.5 months
**Goal**: Close the loop on notifications, language reach, and onboarding experience.

**Audit Conclusion**: Stage 10 has been fully closed in both code and documentation. Browser push delivery, engineering hardening, language expansion, and onboarding improvements are all live, and no stage-specific leftovers remain outside the backlog.

1. **Browser Push Reinforcement (P0)**:
    - **Full Loop**: Web Push now complements SSE for admin events and high-value async task completion.
    - **History & Audit**: Notification history, delivery logs, and channel-level tracking are now available in the app and admin UI.
2. **Code Quality & Engineering (P0)**:
   - **Type Sanitization**: Critical notification, settings, editor, and AI paths have been tightened with shared types and fewer implicit `any` boundaries.
   - **Decoupling**: Reused admin composables, utilities, and style fragments now back major CRUD and editor flows.
3. **I18n & L10n Enhancements (P1)**:
    - **Extensions**: Traditional Chinese and Korean have been integrated through readiness tiers, locale fallback rules, and translation governance.
    - **Regression Coverage**: Route, SEO, email, and key UI fallback paths were covered by targeted validation.
4. **User Experience Optimization (P1)**:
    - **Demo Enhancement**: Demo content, onboarding flow, and preview paths now better reflect real-world usage.
    - **Feedback Loop**: Lightweight public/admin feedback entry points and issue-routing guidance are now in place.

### Stage 11: Migration Governance & Automation Delivery Deepening (Audited & Archived)

**Timeline**: ~1.5 - 2 months
**Goal**: Strengthen migration controllability, version traceability, agreement governance, decoupled third-party distribution, and CLI / MCP automation so Momei can move from “feature complete inside the app” to “portable, auditable, and automation-friendly across tools.”

**Audit Conclusion**: Stage 11 has been fully delivered in code, admin workflows, and external tooling. The only remaining mismatch was documentation drift: the distribution-governance item had already shipped but was still unchecked in the plan docs. No Stage 11-specific leftovers remain outside the backlog.

1. **Linear Version Tracking & Rollback (P0)**:
    - **Git-style Linear History**: Posts now have a single-line version model with readable commit summaries, operator context, and recovery source metadata.
    - **History & Diff Review**: Admin users can inspect version history and compare adjacent or selected revisions through a consistent diff contract.
    - **Rollback Safety**: Recovery creates a new version instead of overwriting history, with explicit rollback boundaries and idempotent guards.
2. **Migration Link Governance & Cloud Asset Rewrite (P0)**:
    - **Asset URL Rewrite**: Historical asset URLs now support dry runs, domain filtering, bulk rewrite, and governance reporting.
    - **Legacy Link Mapping**: The migration stack now supports old-to-new mapping seeds across posts, taxonomy, archives, and static pages.
    - **Validation & Retry**: Static validation, optional online checks, retry handling, and admin-side report review are all part of the closure.
3. **Content Distribution Decoupling (P1)**:
    - **Manual Dispatch Control**: Publishing is no longer tightly coupled with Memos or WechatSync distribution, and admin users can dispatch manually from a dedicated panel.
    - **Clear Delivery Modes**: Update-existing, republish-new, retry, and terminate flows now share one state model with explicit user choice.
    - **Auditability**: Distribution timelines, failure reasons, retry state, and result write-back are now tracked consistently.
4. **CLI / MCP Automation Surface Expansion (P1)**:
    - **Translation Workflow**: CLI and MCP now support full-post translation with source-language overrides, preview confirmation, target-post updates, and translation-cluster backfill.
    - **Media Backfill**: Cover image generation and TTS / podcast audio generation can be triggered externally and auto-attach results back to posts.
    - **Automation Contract**: Task lookup, category/tag suggestions, and publish orchestration now share a stable external automation surface.
5. **Agreement Governance & Compliance Delivery (P1)**:
    - **Effective-Version Semantics**: Agreement governance now distinguishes authoritative language, effective version, and reference translations with one consistent runtime contract.
    - **Admin Constraints**: Environment-locked, user-accepted, and already-effective agreements now have clear edit restrictions and operator guidance.
    - **Public Presentation**: Public agreement pages now expose version number, effective date, updated date, and translation disclaimers consistently.

### Stage 12: Content Orchestration & Authoring Input Consolidation (Audited & Archived)

**Timeline**: ~1 - 1.5 months
**Goal**: Close the usability gap around homepage orchestration, reusable voice input, editor stability, and footer-branding semantics so the product can evolve without duplicating logic across multiple entry points.

**Audit Conclusion**: Stage 12 is complete in code, tests, and configuration flow. The homepage now ships with deduplicated latest/popular sections and pinning semantics, reusable voice input has been extracted into shared composables/components, footer copyright now consumes explicit site settings, and the admin-translation/Memos permalink/WechatSync/default-language regressions have all been fixed. The editor decision is also closed for this stage: keep the current `mavon-editor` async wrapper, and only revisit replacement work behind a no-regression gate.

1. **Homepage Orchestration & Post Pinning (P0)**:
    - Latest and popular homepage slots now run as separate sections with cross-slot deduplication and refill behavior.
    - `isPinned` is now part of the post model, admin editing flow, public queries, and card rendering.
    - Homepage and post-list ordering regressions are covered by targeted page/API tests.
2. **Reusable Textarea Voice Input (P1)**:
    - The shared `useVoiceInput`, trigger, and overlay layers now unify Web Speech and cloud ASR entry points.
    - Multi-line text areas no longer need page-specific voice-state duplication.
    - Composable tests cover mode switching, transcript reset, and baseline recording flow.
3. **Editor Compatibility Hardening & Incremental Replacement Plan (P1)**:
    - The current Markdown editor remains wrapped behind an async client-only adapter to avoid Nuxt 4 SSR/style-injection breakage.
    - Existing upload, preview, and fullscreen behavior stays in place.
    - Replacement work remains gated behind an explicit no-regression compatibility matrix.
4. **Footer Branding & Copyright Configuration (P1)**:
    - Footer copyright owner/year now flow through installation, admin settings, public settings, and frontend rendering.
    - Legacy keys and ENV aliases stay readable for upgrade compatibility.
    - Public-settings tests now verify the separation between footer copyright text and post default license.
5. **Multilingual Authoring & Distribution Hotfix (Hotfix)**:
    - The missing `translate_name_batch` i18n key is now present across admin locales.
    - Memos link write-back now normalizes instance URLs to public permalinks.
    - WechatSync completion, failure classification, operator feedback, and default-language option syncing are all back under test.

### Stage 13: Multilingual Creative Asset & Channel Distribution Deepening

**Timeline**: ~1 - 1.5 months
**Goal**: Build on the Stage 12 authoring/distribution baseline and close the next gap between localized content, localized assets, and multi-channel delivery.

**ROI Review**: Locale-specific cover/audio assets 1.80; channel-specific export templates and hashtag normalization 1.67; listmonk/newsletter external delivery 1.60; progressive long-text translation write-back 1.75; post-detail reading flow and SEO branding 1.67. All five items meet the next-stage entry threshold.

1. **Locale-specific Cover & Audio Assets (P0)**:
    - Generate cover prompts from the target-language title/summary instead of reusing the source-language asset blindly.
    - Bind TTS/podcast assets per locale with explicit `translationId` and language-aware backfill rules.
    - Add fallback and regression coverage for missing or mismatched media assets.
2. **Channel-specific Export Templates & Hashtag Adaptation (P0)**:
    - Split body, excerpt, cover, hashtags, and copyright footer rendering by channel instead of relying on one shared Markdown/HTML output.
    - Normalize hashtag cleanup, deduplication, length caps, and invalid-character stripping.
    - Provide a minimal preview/debug contract for the main distribution channels.
3. **External Newsletter Delivery Expansion (P1)**:
    - Add listmonk-oriented article/campaign delivery with audience mapping, idempotent updates, and failure write-back.
    - Sync the settings/ENV/docs contract so the integration is operable, not just coded.
    - Preserve auditability and regression coverage across the expanded delivery surface.
4. **Progressive Long-text Translation Write-back (P1)**:
    - Reuse the existing `/api/ai/translate.stream` capability in the post editor, and auto-switch between field-level live streaming and chunk-by-chunk write-back based on content length.
    - Expose field-level progress, partial translated content, and cancel/retry controls so long translations do not lose all intermediate output on failure.
    - Add regression coverage for SSE parsing, chunk merging, failure recovery, and threshold-based mode switching.
5. **Post Detail Reading Flow & SEO Branding (P1)**:
    - Add previous/next navigation on post detail pages using only same-locale, published, publicly accessible posts ordered by `publishedAt`.
    - Keep related-post recommendations as an optional enhancement so they do not block the first delivery of previous/next navigation.
    - Unify the default post-detail SEO template around the “Momei Blog” branding and AI-blog messaging while preserving custom `siteTitle` overrides.

### Stages 14-15: Configuration Governance & AI Collaboration Hardening (Audited & Archived)

- **Stage 14** closed multilingual settings governance, legal-text review flow, import-path guards, Cloudflare deployment wording, and admin settings UX alignment.
- **Stage 15** closed AI governance authority order, validation matrices, periodic regression templates, docs i18n directory migration, and the first `ja-JP` `ui-ready` rollout.
- During the Stage 15 audit, the repository also removed a stale `.claude/skills/git-flow-manager` mirror directory and extended `pnpm ai:check` to detect extra mirror files or directories.

### Stage 16: Governance Fact-Source Consolidation & Focused Regression Hardening (Audited & Archived)

**Timeline**: ~1 - 1.5 months
**Goal**: Close the remaining governance gaps around duplicated standards, loose Review Gate evidence, manual mirror maintenance, and narrow first-round regression coverage so the project can move from “rules written down” to “rules executable and reusable.”

**Audit Conclusion**: Stage 16 fully closed standards fact-source convergence, Review Gate evidence hardening, skills / agents mirror governance, and three dedicated regression tracks across code quality, docs-config-database sync, and clean smoke-performance-security baselines. No Stage 16-specific leftovers remain outside the backlog.

1. **Standards Fact-Source Convergence (P0)**:
    - Reduced duplicated gates across standards and linked back to one authoritative source wherever possible.
    - Rewrote stale API, security, and performance guidance to match the current request layer, auth boundaries, dependency governance, and performance-budget contracts.
2. **Review Gate Closure & Evidence Automation (P0)**:
    - Standardized review outputs around explicit failure reasons, pass conditions, severity levels, and recheck baselines.
    - Unified command-selection rules for code, styles, Markdown, scripts, and governance changes.
3. **Skills / Agents Governance (P0)**:
    - Clarified internal vs external skill ownership, lifecycle, mirroring, and cleanup rules.
    - Fixed `full-stack-master` PDTFC+ workflow ambiguities and kept `.github/` and `.claude/` mirrors aligned.
4. **Code Quality & Structure Regression (P0)**:
    - Ran a dedicated ESLint / type-debt / `max-lines` regression track instead of folding those issues into unrelated work.
    - Cleaned script entry drift and documented long-lived script responsibilities.
5. **Docs / Config / Database Baseline Sync (P0)**:
    - Re-synced README, deployment docs, translation governance, environment-variable semantics, and database initialization contracts.
    - Captured structured drift records between code, init scripts, and design docs.
6. **Testing / Performance / Dependency-Security Baseline (P0)**:
    - Rebuilt a cleaner smoke baseline, reran targeted coverage / browser / performance checks, and documented the remaining dependency-security boundary.

### Stage 17: Configuration Fact-Source Reuse & Creative/Distribution Efficiency Consolidation (Audited & Archived)

**Timeline**: ~1 - 1.5 months
**Goal**: Reuse configuration fact sources across installation and admin settings, reduce auth-session request churn, close the admin email-template loop, harden long-text translation on Serverless platforms, and finish two expansion tracks around AI visual assets and historical asset-link migration.

**Audit Conclusion**: Stage 17 fully closed configuration fact-source reuse, auth-session governance, admin email-template configuration, Serverless long-text translation continuation, and the two expansion tracks for AI visual assets and asset-link migration. Two late stage-closure fixes were also completed and documented: the release dependency-risk gate and the admin new-post blank-draft language-switch regression. No Stage 17-specific leftovers remain outside the backlog.

1. **Installation / Admin Settings Locale-aware Convergence (P0)**:
    - The installation wizard and admin settings now share one locale-aware settings model, fallback resolver, and metadata contract.
    - Installation edits only the current locale while multilingual expansion continues in admin settings.
2. **Auth Session Request Governance (P0)**:
    - `/api/auth/get-session` call paths were audited across SSR, hydration, navigation, refocus, and remount scenarios.
    - Short-lived caching, request coalescing, and invalidation/broadcast rules now reduce duplicate reads without weakening auth semantics.
3. **Admin Email Template Configuration (P1)**:
    - Admin now has a minimum viable email-template management loop with template selection, variable guidance, enable/disable controls, and preview.
    - Template subject/body text stays inside the existing i18n system instead of spawning a second locale fact source.
4. **Serverless Long-text Translation Continuation (P1)**:
    - Long translations now converge on one rule: SSE in non-cloud-function environments, background task + polling in cloud-function environments.
    - Partial chunk completion survives timeout/interruption and can continue without restarting from the beginning.
5. **AI Visual Asset Convergence (P1)**:
    - Cover prompting now converges on a five-dimension model: type, palette, rendering, text, and atmosphere.
    - AI image generation expanded from covers to article illustrations and related visual scenarios under one shared contract.
6. **Historical Asset-link Rewrite & Migration (P1)**:
    - Historical resource links now support batch rewrite, domain filtering, dry-run previews, diff export, and guarded apply flow.
    - The migration tool stays aligned with the existing storage, base-URL, prefix, and permission model.
7. **Stage-closure Fixes (P0)**:
    - Release now runs a reproducible dependency-risk gate with an allowlist-based temporary exception baseline for known unresolved high risks.
    - The admin post editor now allows switching an untouched blank new draft to another language while still protecting drafts that already contain real input.

### Stage 18: Validation Baseline Deepening & I18n Maintenance Consolidation (Audited & Archived)

> [!NOTE]
> This stage has been completed and archived. The Chinese roadmap remains the authoritative source for detailed scope, acceptance criteria, and backlog triage.

1. Browser and performance baselines were deepened by extending key admin and authoring flows from Chromium-only coverage to Firefox / WebKit and minimum mobile viewport validation, while closing the tracked async chunk budget overrun.
2. Release-time dependency risk was reduced by replacing the `mjml` / `mjml-cli` -> `html-minifier` high-risk chain with a verifiable compatibility alias strategy instead of relying on a long-lived allowlist alone.
3. Oversized `admin.json` locale resources were split into stable domain modules, and the admin locale loading registry now converges on one shared fact source.
4. `ja-JP` was promoted from the earlier `ui-ready` tier to `seo-ready`, with locale parity, mail, SEO, sitemap, and audit gates aligned to the same maintenance standard as the other public locales.
5. Additional stage-closure work completed WechatSync Weibo compatibility plus preflight/preview checks and tag-progress visibility in the admin translation workflow; the deferred repeated pure-function / shared-type governance item remains in the Chinese-only [backlog](../../../plan/backlog.md) for a later intake review.


### Stage 19: Governance Observability & Reuse Baseline Establishment (Audited & Archived)

> [!NOTE]
> This stage has been completed and archived. The Chinese roadmap remains the authoritative source for detailed scope, acceptance criteria, and backlog triage.

1. Internal-vs-external skill visibility is now governed through explicit `metadata.internal` markers, a structured external-skill intake registry, and automated checks for frontmatter drift plus naming mismatches.
2. Active and archived regression logs now share one indexed lookup path, making recent baselines and older comparison evidence easier to retrieve without full-text hunting.
3. A first bounded reuse pass landed in shared helpers for normalized string lists, optional string coercion, ASCII slug normalization, and base-URL/path composition, all backed by focused verification.
4. PostgreSQL traffic analysis was narrowed to result-set size and high-frequency query payloads; the public-settings path and scheduled-task scan were reduced with minimal-scope fixes, while the serverless direct-write fallback remains an observation item rather than a blocking in-scope refactor.

### Stage 20: Quality Gates, Release Automation & Security Governance Closure (Audited & Archived)

> [!NOTE]
> This stage has been completed and archived. The Chinese roadmap remains the authoritative source for detailed scope, acceptance criteria, and backlog triage.

1. Browser / E2E stability was closed through reusable critical-path scripts, stale-build detection, protected-route navigation hardening, and a stable multi-engine baseline for auth and editor smoke flows.
2. Release and Review Gate automation were consolidated around reusable pre-release and evidence-generation scripts, so release-time validation no longer depends on scattered human-run command sequences.
3. Dependabot and Code Scanning alerts were moved into a formal closure loop with official-source preference, local fallback handling, and at least one real high-risk dependency fix fully traced through validation evidence.
4. Duplicate-code detection now has a bounded scriptable baseline, stable artifact output, and an initial classification of “fix next / defer / keep local,” without expanding into an uncontrolled repository-wide cleanup.

### Stage 21: Validation Entry Points & Authoring Workflow Experience Consolidation (Audited & Archived)

> [!NOTE]
> This stage has been completed and archived in the Chinese planning source. Later stages have continued to close in the canonical Chinese roadmap; use the latest status snapshot above for the current archived-stage boundary.

1. UI real-environment testing now becomes the first planning line, with emphasis on script-first regression flows, environment setup convergence, and reusable evidence output for Review Gate.
2. Script governance and entrypoint cleanup are being promoted into an explicit stage objective: document high-frequency scripts, reduce duplicated helpers, and close out dead or overlapping script surfaces.
3. Tag translation is planned to move earlier in long-form translation workflows so metadata becomes visible sooner, while editor, CLI, and MCP entry points keep one shared orchestration contract.
4. Default cover generation will focus on shorter copy selection and larger, more readable typography so auto-filled covers stop inheriting overlong raw titles by default.

## 3. Backlog & Long-term Roadmap

> [!NOTE]
> Long-term backlog items are now maintained separately in the Chinese-only [backlog document](../../../plan/backlog.md). For the latest backlog priorities, promoted items, and deferred governance work, please follow that file together with the [Chinese roadmap](../../../plan/roadmap.md).
- **Stage 85 has been audited and archived (2026-11-26)**: mobile access experience for public pages (admin excluded) — a 390×844 mobile baseline for 24 reader snapshots wired into CI with per-route budgets; reading-page fixes (markdown table scrolling, touch-visible code copy, mobile TOC drawer); shell and touch targets (drawer aria/focus/scroll-lock, safe-area, `vh`+`dvh`, ≥44px targets with hover fallbacks); form experience (16px inputs, inputmode/autocomplete/enterkeyhint, reachable submit, first-error focus); and list density at 360px plus pagination validated with 12 temporary posts. The skeleton visual baseline moved to backlog candidate #6 because TEST_MODE cannot hold a stable pending state. Visual 26/26 mobile, 32/32 desktop, parity 82/83 (known avatar data-state), mobile E2E 42 passed across three browsers.
- **Stage 86 has been audited and archived (2026-11-27)**: quality, dependency, mobile and performance closeout. Coverage batch 26 lifted the three target groups to 100% / 98.98% / 97.38% and same-source statements to **88.59%**; static-rule batch 7 cleared 42 `no-unnecessary-type-conversion` hits across 27 files and promoted the rule to `error`; three high-frequency non-scale font sizes became equal-value tokens (+50, coverage 59.57% → **70.43%**); a Dependabot major guard (check + `semver-major` label + grouped `update-types: [minor, patch]`) was added; the dependency allowlist and both security gates were re-verified; mobile work added a 28-case baseline (skeleton mount page), 16px/attribute/44px public forms and a 7-route touch audit with two hover-only fallbacks; CWV collected 5 routes twice (LCP variance ≤0.14%) and joined the weekly warning face; MDI CSS was subsetted to 10 icons, cutting `keyCss` from 60.49 to **10.92KiB** gzip without relaxing budgets. 10 of 12 items completed; auth-page shell reuse was cancelled after desktop parity exceeded budget (duplicate remains 0.30%) and merge-queue verification was deferred to Dependabot observation, both by user decision.
- **Stage 87 has been audited and archived (2026-11-28, scope C)**: performance CWV and bundle budgets plus documentation governance, taken from backlog mainlines #8 and #6 only. Planned: recalibrate the three bundle quotas against measurements (`coreEntryJs` 335→310KB, `maxAsyncChunkJs` 130→100KB, `keyCss` 62→16KB) with three-way sync; add a dedicated shared-chunk budget plus async-chunk attribution; turn `test:perf:cwv` into an `--assert` gate (absolute ceilings + 25% regression against a registered baseline) and add a mobile form-factor baseline; wire the pre-admission `git fetch` / open-PR / major check into the review and admission checklists; remove three always-`unset` `--surface-ground` dead declarations; and evaluate tightening the i18n mirror sync windows. Delivered: the three quotas were tightened to 310KB / 100KB / 16KB with a new 192KB shared-chunk budget, `test:perf:cwv:gate` passes on 5 routes with desktop and mobile baselines registered, the admission pre-check is wired into the review and product-manager checklists, three dead `--surface-ground` declarations were removed, and the i18n sync-window review kept 60/120. No new features, no threshold or budget relaxation.
- **Stage 88 has been audited and archived (2026-11-29)**: quality rolling governance VIII. Coverage batch 27 lifted `server/utils/storage/s3.ts`, `server/database/post-version-repair.ts` and `server/services/public-settings.ts` to 100% / 100% / 93.62% and same-source statements to **88.80%** (35,640 / 40,132, +334); static-rule batch 8 cleared **234** `no-unsafe-member-access` hits across five slices and added `governance:check:unsafe-member-access` as a required weekly assertion while the rule stays `[0]`; the reuse batch took the evaluation path (duplicate **37 clones / 545 lines / 0.31%**) with per-candidate verdicts and next-batch candidates; the regression window rolled its oldest record and gained an order-invariant test. Independent review: R1 Reject → R2 Reject → **R3 Pass** (0 blockers).
- **Stage 89 has been audited and archived (2026-12-02)**: quality, gates and performance. Wave 1 lifted same-source statements to **89.57%** (36,203 / 40,420, +326) and cleared all 74 `no-unsafe-assignment` hits on the typed surface, with a new weekly `governance:check:unsafe-assignment` assertion; the gate-recurrence channel is closed — `docs:check:source-of-truth` is now a required PR and release check (`fetch-depth: 0`, negative verification recorded) and a new `docs:check:archive-index` machine-checks the archive index numbers. Wave 2 registered an environment exemption for the home page and moved its real constraint to the Lighthouse `performance` score (floor 40 / home 35), with the weekly job now asserting both desktop and mobile; `keyCss` was tightened to **14KB** while `coreEntryJs` stays at 310KB. Wave 3 converged duplicate code to **0.31%** through the evaluation path and cleared RG-S01/S02/S03/S08/S09.
- **Stage 90 has been audited and archived (2026-12-03)**: quality, dependency window and editor upgrade (4 of 5 items closed, the dependency window blocked). Coverage batch 29 took same-source statements from **89.53%** to **90.33%** (+322, 36,701 / 40,629) and 11 modules were backfilled; `no-unnecessary-condition` was cleared from **328 to 0** on the typed surface across 19 batches with a new weekly `governance:check:unnecessary-condition` assertion, and issue #262 was updated. The `nuxt` 4.7 upgrade was rolled back after a 14.3GB build-memory regression (PRs #1118 / #1136 remain open). `mavon-editor` was replaced by `CaomeiRichTextEditor` (`md-editor-v3@7`) behind the unchanged wrapper, with 11 CI-captured editor baselines and refreshed parity references. `pnpm lint` / `typecheck` clean, 690 test files / 6,605 tests pass, CI `Test` 47053013019 green.
- **Stage 91 has been audited and archived (2026-12-04)**: dependency red clearance and quality effectiveness (4/4 items closed). The glob overrides were raised to `^14.0.6` with `@lint-md/cli>glob`, removing `glob 14.0.4`; #1136 was superseded and #1118 closed with the 14.3GB build-memory evidence and a reopen condition. `restrict-template-expressions` now explicitly disables allowAny/allowNullish, with 63 nullish/any cases fixed and 0 hits across the typed production TS surface (server/composables/utils/middleware/plugins/lib/types) plus a weekly assertion. Branches moved **79.96% → 80.31%** (22,453 / 27,956), functions 87.80%, statements 90.34%; full coverage is 696 files / 6,648 tests (+1 skipped), CI `Test` 47144786258 green. i18n duplicate groups fell from 64/149/33 to **56/131/25**. No new features, no nuxt 4.7 upgrade, no threshold relaxation.

- **Stage 92 has been audited and archived (2026-12-05)**: reading performance and quality continuation (5 big items / 14 sub-items closed). Article-detail hydration was evaluated first, then `CommentList` / `ArticleShare` / `ArticleSponsor` moved to `Lazy` + `hydrate-on-visible` (route chunk 56,690 → 36,613 B, `coreEntryJs` 287.39KB, +0.08%); `explicit-module-boundary-types` cleared ~223 hits in `server/services` + `composables` (composables 108 → 0, 59 files) with a scoped weekly assertion and issue #262 updated; branches **80.31% → 80.68%** (22,622 / 28,036), functions 87.97%, statements 90.54%, full coverage 700 files / 6,695 tests (+1 skipped); i18n duplicate groups 56/131/25 → **48/107/17** through 8 static status maps and 8 dynamic-key rewrites; and the 2026-12-04 UI audit's 2 blockers + 8 warnings were closed (dark hero 18.41:1, eyebrow 8.91:1, accent text 6.17:1, reading width 636px, homepage hydration clean). CI `Test` 47482954275 green including Visual Regression and E2E ×4. No threshold relaxation.

- **Stage 93 has been audited and archived (2026-12-07)**: component-library maintenance, rule debt and UI closeout (A+C+B+D). `caomei-ui` `^1.4.0 → ^1.6.0` (reka-ui 2.12, explicit editor kernel injection, DatePicker full width, tooltip workaround removed; terser / node-forge patched, glob 7 controlled, #1139 closed, PR #1142 kept as draft); `explicit-module-boundary-types` `utils/shared` 84 and `server/utils` 109 → 0 (`server/services/ai` already 0) with the assertion extended to four directories, negative fixture 1 → EXIT 1 → 0, #262 written back; `transition: all` 22 → 0, font-size token 325 → **370 / 462 (80.09%)** via 45 exact-value replacements plus `--m-font-size-xs-wide`, email preview canvas decision recorded; functions **87.94% → 88.31%**, statements 90.71%, branches 80.77% with a clean 703-file / 6,706-test run. All three PRs and master CI are green; phase archived.
