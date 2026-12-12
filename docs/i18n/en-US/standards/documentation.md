---
source_branch: master
last_sync: 2026-12-13
translation_tier: summary-sync
source_origin: docs/standards/documentation.md
---

# Documentation Standards

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../standards/documentation.md) shall prevail.
:::

## 1. Overview

These standards define how Momei documentation is written, organized, translated, and maintained so that both human contributors and AI agents can rely on the same documentation contract.

## 2. Directory Structure

All documentation must live under `docs/` and follow these buckets:

- `docs/design/`: Technical architecture, UI/UX, API design, and deep module analysis.
  - `docs/design/modules/`: Stable high-level entry docs for core modules (auth, posts, comments).
  - `docs/design/governance/`: Governance topics, migration plans, execution matrices, and phase reviews.
- `docs/guide/`: User manual, Quick Start, deployment, development, and AI collaboration guides.
- `docs/plan/`: Roadmap, backlog, TODO, and planning-side summaries and migration notes.
- `docs/reports/regression/`: Regression record management, the active regression window, and module/date archives.
- `docs/reports/audit/`: Security/UI audit summaries, status file, and index; raw screenshots and large JSON stay in the gitignored `artifacts/`.
- `docs/standards/`: Development, testing, security, planning, and documentation standards.
- `docs/i18n/<locale>/`: Physical storage for translated docs (e.g. `docs/i18n/en-US/`).

Additional rules:

- Public site URLs must remain `/<locale>/...`; the physical `i18n/` segment must never leak into public routes.
- After the migration, legacy `docs/<locale>/` directories must stay removed and must not be recreated; create or update translated pages only under `docs/i18n/<locale>/`, otherwise VitePress will generate duplicate routes.

## 3. Writing Standards

> 2026-12-10 sync: translation tier thresholds, the locale × tier matrix and the freshness decision matrix are now single-sourced in `scripts/docs/check-source-of-truth.mjs` (`TRANSLATION_TIER_RULES`, `inferTier`). This page keeps the semantics and the `§6.3` anchor, not the numeric copies.

### 3.1 Headings & Hierarchy

- Each document must have exactly one H1.
- Use `##`, `###` sequentially; skipping levels is forbidden.
- Use numeric numbering (`1.`, `2.`) for major sections and unordered lists for sub-items.

### 3.2 Style & Tone

- Professional, concise technical language. Reference-type pages (mapping tables, standards, indexes) prefer lists and tables; task-type pages (tutorials / how-tos, troubleshooting) keep step causality, verification points, and failure back-links — do not replace operational narrative with checklists.
- Keep terminology consistent across the site (e.g. Slug, i18n, Nitro, Auth).

### 3.3 Links & References

- Use relative paths for internal links and `#` anchors for sections.
- Use full HTTPS links for external references.

### 3.4 Enhanced Content

- Code blocks must declare a language.
- Prefer Mermaid for complex logic/architecture diagrams; bitmap screenshots are forbidden for architecture.
- Use VitePress containers (`::: info`, `::: tip`, `::: warning`, `::: danger`).

### 3.5 No Historical Narrative

Standard files **only describe the current rule** — never present rules through historical narrative anchors. The goal: as the standard evolves over time, the document does not accumulate anchors like "since YYYY-MM", "widened from X", "as of YYYY-MM", "soft ceiling raised from X to Y", etc.

Concrete constraints:

1. **No time anchors**: Forbidden in `docs/standards/**/*.md`, `docs/guide/**/*.md`, `docs/design/modules/**/*.md`, and the planning documents (`docs/plan/*.md` and `docs/plan/archive/*.md` excluding `todo.md` / `todo-archive.md` / `backlog.md` / `roadmap.md` and the shard archives `todo-archive-phases-*.md` / `roadmap-phases-*.md` / `archive/index.md`):
    - English: `as of <date>`, `widened from X`, `since YYYY-MM`, `<legacy YYYY> previously X`, `soft ceiling raised from X to Y`, `prior tier was X, now Y`, `we previously required X, now Z`, `new signal (effective <N-MM-DD>)`.
    - Chinese equivalents: `"自 YYYY-MM 起"`, `"由 X 放宽到 Y"`, `"由 X 调整为 Y"`, `"自 N 年 M 月由 X 放宽"`, `"前版本 Y 现改为 Z"`, `"新策略（<N-MM-DD> 落地）"`.
    - Translations: i18n mirrors must also drop the time anchor expression; summary-sync only renders the current rule.
2. **Single-point governance for history**: Why the rule changed, what changed, and downstream impact **must** be captured in a single-point doc at `docs/design/governance/[YYYY-MM-DD]-*.md`, then linked back from the standard via a single inline link. A standards file carrying historical anchors with no matching governance doc is **non-compliant**.
3. **Execution rhythm**: Edit the governance doc **first** (commit message points to the affected standards section), then ship the standards edit in a follow-up commit that single-point-links the doc. Never leave a standards change with no matching governance entry, and vice versa.
4. **Same-PR closure**: Spec edit + governance doc must land in the same PR or in adjacent commits — no "spec now, governance doc later" deferral.
5. **Review Gate hook**: This clause is wired into `code-quality-auditor`'s reference checklist (see `.github/skills/code-quality-auditor/references/review-checklist.md`); audits touching `docs/standards/**/*.md`, `docs/guide/**/*.md`, `docs/design/modules/**/*.md` must scan for time anchors and reject violations.

#### 3.5.1 Planning-doc Exception (Why planning files are carve-out)

The four planning files at the repo root (`todo.md` / `todo-archive.md` / `backlog.md` / `roadmap.md`) and the shard archives under `docs/plan/archive/` (`todo-archive-phases-*.md`, `roadmap-phases-*.md`, `archive/index.md`) inherently **carry historical record and status-transition narrative** by design — e.g. "completed on `<date>`", "phase X has been collected and audited", "slice Y was promoted to phase Z". Forbidding time anchors in those files would defeat their purpose. They are explicitly carved out from §3.5 Item 1. **Translation mirrors of these files must use the same semantic scope** (i.e. only `docs/i18n/<locale>/plan/roadmap.md` deserves a translation; `todo.md` / `backlog.md` / `todo-archive.md` stay Chinese, see §4.3).

Effective-date / change history: when a standards file does need a historical change, the rationale lives in the matching `docs/design/governance/` date-named governance doc. Active example: [`docs/design/governance/2026-08-29-docs-source-of-truth-freshness-redesign.md`](../../../design/governance/2026-08-29-docs-source-of-truth-freshness-redesign.md) (translation freshness judgement refactor).

## 4. Internationalization

The project follows a "multilingual divide and conquer" strategy: prioritize syncing core documents, and keep fast-moving module docs in Chinese unless stable.

### 4.1 Core Principles

1. **Tiered translation**: Not every document needs translation; prioritize docs that matter to external users and new bloggers.
2. **Tiered freshness**: Translated pages follow `must-sync`, `summary-sync`, and `source-only` tiers; not all pages share one time window.
3. **Source parity**: Translated docs live under `docs/i18n/<locale>/` and must mirror the directory structure and filenames of `docs/`; VitePress rewrites keep repository paths decoupled from public URLs.
4. **Freshness declaration**: Every translated page must declare a "translation version notice" pointing back to the Chinese original (Source of Truth).
5. **Human + AI collaboration**: LLMs may produce the first translation draft, but terminology must be reviewed by a human or the `documentation-specialist` agent.

### 4.2 Supported Translation Locales

| Locale | Status | Directory | Notes |
| :-- | :-- | :-- | :-- |
| `en-US` | Supported | `docs/i18n/en-US/` | Default external collaboration language. Home and core public guides stay `must-sync`; development / standards entries are mostly `summary-sync`. |
| `zh-TW` | Supported | `docs/i18n/zh-TW/` | Traditional Chinese reading experience; progressive "public entry summary sync + deep pages fall back to Chinese source". |
| `ko-KR` | Supported | `docs/i18n/ko-KR/` | Public entry summary sync first; deep pages default back to the Chinese source. |
| `ja-JP` | Supported | `docs/i18n/ja-JP/` | README, home, quick start, deploy, translation governance, and roadmap summaries synced, with mail/SEO/sitemap and regression verification completed. |

The Chinese originals (`docs/`) remain the single source of truth; `ja-JP` and `ko-KR` use progressive sync and do not promise full module translation by default.

### 4.3 Scope Assessment

| Directory / File | Translation requirement | Strategy |
| :-- | :-- | :-- |
| `README.md` (root) | **Full, mandatory** | At least generate `README.en-US.md`; other approved locales may add `README.<locale>.md` phase by phase. |
| `docs/guide/` | **User entry pages: must-sync** | Entry pages such as Quick Start, deploy, and features stay in sync per the script tier table; new task how-tos may start in Chinese and are mirrored in governance batches. |
| `docs/standards/` | **Highly recommended** | Relatively stable; translate to guide global contributors. |
| `docs/design/` | **High-level only** | Translate global designs (UI, database, API), not module internals. |
| `docs/design/modules/` | **Not translated** | Module designs change frequently; keep Chinese. |
| `docs/design/governance/` | **Not translated** | Governance and phase reviews iterate faster; Chinese source only. |
| `docs/plan/` | **Partial** | Only translate completed phases of `roadmap.md`; `backlog.md` and `todo.md` stay Chinese. |
| `docs/plan/todo.md` | **Not translated** | Task management file; Chinese only. |

Package READMEs under `packages/` are provided in Chinese and English only, and the two versions must stay consistent.

### 4.3.1 Freshness Tiers & Locale Scope

| Tier | Soft freshness ceiling (warning-only) | Allowed content form | Current typical scope |
| :-- | :-- | :-- | :-- |
| `must-sync` | `60` days | Operationally equivalent translation covering the real current entry and flows | `en-US` home, Quick Start, deploy, translation governance |
| `summary-sync` | `120` days | Summary sync keeping the Chinese source link | `en-US` roadmap / development guide / core high-frequency standards; `zh-TW` / `ko-KR` / `ja-JP` public entries and high-frequency guides |
| `source-only` | No day SLA; must declare "Chinese source first" | Locale URL kept, no ongoing translation promise | Low-frequency design pages, low-frequency guides, deprecated deep standards |

Current locale scope matrix:

| Locale | `must-sync` | `summary-sync` | `source-only` |
| :-- | :-- | :-- | :-- |
| `en-US` | `index`, `guide/quick-start`, `guide/deploy`, `guide/translation-governance` | `plan/roadmap`, `guide/development`, `guide/features`, `guide/variables`, `standards/planning`, `standards/documentation`, `standards/security`, `standards/testing`, `standards/development`, `standards/ai-collaboration` | `design/*`, `guide/ai-development`, `guide/comparison`, `standards/api` |
| `zh-TW` | None | `index`, `guide/quick-start`, `guide/deploy`, `guide/translation-governance`, `guide/features`, `guide/variables`, `plan/roadmap` | `design/*`, `guide/development`, `guide/ai-development`, `guide/comparison`, `standards/*` |
| `ko-KR` | None | Same as `zh-TW` | Same as `zh-TW` |
| `ja-JP` | None | `index`, `guide/quick-start`, `guide/deploy`, `guide/translation-governance`, `guide/features`, `guide/variables`, `plan/roadmap` | Same as `ko-KR` |

### 4.4 Standard for Translated Docs

1. **Header notice**: use a VitePress `::: warning` container pointing to the Chinese original.
2. **Frontmatter**: every translated doc must carry sync metadata for freshness auditing:

   ```yaml
   ---
   source_branch: master
   last_sync: 2026-08-07  # ISO date
   translation_tier: summary-sync # must-sync | summary-sync | source-only
   # source_origin: ../../../guide/ai-development.md # required for source-only pages
   # optional: source_hash: <git_commit_hash>
   ---
   ```

3. **`source-only` requirements**: declare `translation_tier: source-only` and `source_origin` in frontmatter; state at the top of the body that the page is no longer continuously maintained; and stop occupying locale navigation / sidebar main entries.

### 4.5 Roadmap Sync

`roadmap.md` follows progressive translation:

1. **Completed phases**: must provide complete, high-quality equivalent translations.
2. **Planning / backlog phases**: translate the second/third level headings to show the blueprint, keep body content untranslated with a placeholder note (`> [!NOTE] Content in progress...`), and avoid stale English descriptions caused by frequent roadmap tweaks.

## 5. Special File Maintenance

### 5.0 Module vs Governance Layering

`docs/design/modules/` and `docs/design/governance/` serve different roles and must not mix:

1. Keep one stable high-level entry per topic in `docs/design/modules/` (e.g. `system.md`, `i18n.md`, `migration.md`).
2. `docs/design/governance/` hosts `*-governance.md`, `*-unification.md`, `*-optimization.md`, `*-report.md`, execution matrices, and cross-module evaluations.
3. Governance docs must explicitly link back to their main design doc or unique source of truth.
4. Design docs must not carry TODO-list content pointing at `todo.md`; not-yet-implemented work belongs in `roadmap.md` or "future enhancement directions".
5. New design docs must first be classified as "stable module total design" vs "governance / incremental design / phase review" before choosing a directory.
6. Severely drifted governance docs should be rewritten as delta docs or archived/deleted.
7. Medium-to-large changes touching new modules, cross-module boundary rewrites, or contract changes must land a design doc before large-scale implementation.

### 5.1 Regression Record Governance

Regression records are managed under `docs/reports/regression/` instead of `docs/plan/`:

1. `docs/reports/regression/index.md` is the management and index entry explaining the current window, archive layering, and migration state.
2. New regression bodies go to `docs/reports/regression/current.md`; the window record and line thresholds are single-sourced in `LOG_WINDOW_LIMITS` / `check-line-count.mjs`.
3. Historical records are split into `docs/reports/regression/archive/` module/date shards; split further by year or half-year when they grow.
4. Planning docs only keep summaries and migration notes, not full regression bodies.
5. When the active window exceeds the machine-check threshold referenced by [Planning Standards §4.4](./planning.md#44-archive-management), rotate archives before appending new records.
6. Standards and audit docs reference `docs/reports/regression/index.md` as the single entry.

Portal summary thresholds for the root `README.md` / `README.<locale>.md`, the docs home, and quick-start are single-sourced in `scripts/docs/check-line-count.mjs`; the front-door page contract (line counts, first code block, navigation, and in-page cards) is defined in the [Documentation Front Door & Layering design](../../../design/governance/2026-12-13-docs-front-door.md). Line thresholds for the remaining planning documents (`roadmap.md` / `backlog.md` / `todo-archive.md` / `regression/current.md`) follow [Planning Standards §4.4 Archive Management](./planning.md#44-archive-management) (see also [Deep Archive Governance §3](../../../plan/archive/index.md) for `roadmap.md` / `todo-archive.md`); the machine check is always `scripts/docs/check-line-count.mjs`.

The check covers the root README, `docs/index.md`, `docs/project/index.md`, the main `docs/plan/` documents, `docs/design/` overviews and indexes, all `docs/standards/` and `docs/guide/` documents, and the active regression window; the list and thresholds are single-sourced in `scripts/docs/check-line-count.mjs`. `pnpm docs:check:line-count` runs the check: values in the warning band print governance hints, while exceeding the error line blocks `docs:build`, pre-release regression, pre-archive regression, and documentation Review Gates — do not rely on manual eyeballing. Planning document structure consistency is checked separately by `pnpm docs:check:planning-docs`, defined in [Planning Document Model v1](../../../standards/planning-docs.md).

### 5.2 Root README Multi-language Mirrors

Each `README.<locale>.md` mirror of `README.md` must include the project intro and core value proposition, core features, quick-start and deployment entries, and language cross-links consistent with the root README (at least Chinese and English, plus other published locales); the tech stack keeps only a one-line pointer, with details linking back to the [Development Standards](./development.md). READMEs keep only portal-style summaries, core selling points, and navigation entries; implementation details, governance rules, and long phase records must link back to the source-of-truth pages under `docs/`. Mirror structure, line counts, and front-door rules such as "quick start and deployment commands within the first 80 lines" are single-sourced in the [Documentation Front Door & Layering design](../../../design/governance/2026-12-13-docs-front-door.md) and `scripts/docs/check-line-count.mjs`.

### 5.3 Plan Docs

- `roadmap.md`, `backlog.md`, and `todo.md` maintenance must follow the [Planning & Evaluation Standards](./planning.md).
- Document shapes (granularity, progress table, archive index, archive block fields) follow the [Planning Document Model v1](../../../standards/planning-docs.md). New archive blocks require the 6 fields; existing blocks stay frozen.
- `pnpm docs:check:planning-docs` verifies progress-table row counts, archive-index coverage / order / naming, and v1 archive-block fields.
- Phase archiving and next-phase planning must follow the Phase Archive Workflow in the planning standards; do not skip the fixed order "admission check -> evidence chain -> doc sync -> Review Gate -> next-phase gate".
- When a current-phase item hits the Design-First Gate, `roadmap.md` / `todo.md` must explicitly state "complete the design doc first, then implement".
- All planning/standards/Markdown changes need at least one review round before commit; "docs only" is not an excuse to skip review.
- Regression records migrate to `docs/reports/regression/`; planning docs keep only phase-related summaries and links.

### 5.4 Plan & Governance Maintenance Pitfalls

Summary of the pitfalls distilled from the phase-67 archiving work:

- `regression-window` markers in `docs/reports/regression/current.md` must be paired (`start` + `## title` + body + `end`, marker date matching the title).
- Editing `roadmap.md` invalidates the four `docs/i18n/*/plan/roadmap.md` mirrors; update their summaries and bump `last_sync` to the source commit date in the same change (a same-day commit does not count as stale). A pre-commit `docs:check:*` pass is not post-commit evidence.
- Never mix measured values with gate quotas in planning docs.
- Bundle-budget threshold changes must sync three places: the script `BUDGETS`, the baseline JSON, and `docs/standards/performance.md`.
- Scope for "what remains in the current phase" comes only from `todo.md` / `roadmap.md`; batch tables in design docs span phases and are not phase todos.
- Before compressing archived phase text, create the archive shard first (recover from git HEAD if needed).
- Replacing text with a truncated `oldString` can splice duplicated sentences that lint tools cannot detect; re-read the line afterwards.
- Before creating a "new" file, check `git log --oneline -- <path>` / `git status` to confirm the path is untracked; when rewriting existing tests, recover the original with `git show HEAD:<path>` and verify coverage item by item.
- Archive shards moved one directory deeper must shift their relative links by one level (`../design/` -> `../../design/`); `archive` is part of the `docs:check:links` scan, so stale pointers fail the gate, while `pnpm docs:scan:archive-links` only reproduces a commit snapshot and class deltas.
- VitePress compiles Markdown as a Vue SFC: only a **block-level** `<!--` that runs to EOF breaks the build, so the comment predicate must be calibrated with `markdown-it` + `@vue/compiler-dom` instead of intuition.
- Wire a new doc gate by tier and declare the tier in `scripts/README.md`: a **build-time gate** needs script + `pnpm` entry + pre-build interception (`docs:build` / `docs:dev` or the matching build workflow) + PR coverage (`test.yml` or the docs build workflow); a **release / periodic gate** may instead be wired through `release:check:full` / `regression:weekly`, whose budgets and triggers differ. Either form must declare its tier and trigger in `scripts/README.md`, so a gate never exists as a script nobody runs.
- When a figure (test count, component count, snapshot count) changes, grep the same noun across the whole repo and update every occurrence; fixing only one section leaves stale values that audits will reject.
- Tables broken by a leading blank line render as literal pipe paragraphs that `lint-md` does not catch; verify with `markdown-it` that no `<p>|` paragraphs appear.
- Numbers must be recomputable: gate ratios, branch percentages and rounding are checked item by item, and line counts always use the `docs:check:line-count` basis (`wc -l` + 1) in a single consistent wording.
- New regression windows must be inserted before the first `## YYYY-MM-DD` heading (newest-first); a `re.sub(..., count=1)` over a long file hits the first match, so slice by window/section before replacing.
- Phase summaries must not reuse figures captured at an earlier item's close-out; re-derive from the source of truth, and re-run line-count after the final content edit (merging sections changes totals).

## 6. Source of Truth Convergence

### 6.1 Authority Layers

| Layer | Document | Constraint |
|------|------|------|
| L0 | `AGENTS.md` | Project-level AI behavior rules, role boundaries, security red lines, PDTFC+ workflow |
| L1 | `docs/standards/*.md` | Specialized development standards (development, API, testing, security, docs) |
| L2 | `docs/design/*.md` | Architecture and module design |
| L3 | `CLAUDE.md` / platform adaptation files | Tool differences and fallback strategies |

### 6.2 Convergence Rules

1. **No duplicate definitions**: lower-layer docs must not re-define rules already defined at higher layers.
2. **Reference first**: when the same content appears in multiple places, reference the unique source of truth instead of repeating it.
3. **Version traceability**: translated docs must carry `last_sync`. The exact freshness semantics live in [§ 6.3](#63-translation-freshness-judgement).

### 6.3 Translation Freshness Judgement

Enforced by `scripts/docs/check-source-of-truth.mjs` (see the script-level docblock plus `tests/scripts/check-source-of-truth.test.ts`). Why this judgement is used is recorded in [`docs/design/governance/2026-08-29-docs-source-of-truth-freshness-redesign.md`](../../../design/governance/2026-08-29-docs-source-of-truth-freshness-redesign.md).

| Condition | Behaviour |
|:---|:---|
| Source has any git commit after `last_sync` | **error** (translation must catch up) |
| Source has no git commit after `last_sync`, and `last_sync` within the tier ceiling | pass |
| Source has no git commit after `last_sync`, but `last_sync` exceeds the tier ceiling | **warning** (soft signal, no block) |
| Translated doc has no `last_sync` | error |
| Source cannot be located / missing | error |

**Gate split**: the `test` job in `test.yml` runs `docs:check:planning-docs`, `docs:check:archive-index`, `docs:check:line-count` and `docs:check:source-of-truth` on pull requests and pushes (checkout must use `fetch-depth: 0`, otherwise `source-of-truth` degrades to a warning under a shallow clone); `release:check` lists the same four as required; `regression:weekly` keeps the full regression as the second line. All three surfaces reuse the same scripts and thresholds.

**Tier soft ceilings** (warning-only):

| Tier | Soft `maxAge` |
|:---|:---|
| `must-sync` | 60 days |
| `summary-sync` | 120 days |
| `source-only` | `null` |

**Source-path resolution** (three-layer fallback; on miss the next layer is tried):

1. `frontmatter.source_origin` (explicit declaration, repo-relative)
2. The first relative path after an anchor such as `original Chinese version` / `Chinese version` / `原始中文` / `中文原文` inside the document body
3. The directory convention `docs/i18n/<locale>/<path>` ⇄ `docs/<path>`

**`source-only` pages** must declare `translation_tier: source-only` and `source_origin` in their frontmatter, and their freshness is not checked by days.

**Entry points**:

| Command | Behaviour | Blocking? |
|:---|:---|:---|
| `pnpm docs:check:source-of-truth` (default profile, error mode) | Used by weekly regression. error blocks. | **Yes**, and only when the source actually changed in git |
| `pnpm docs:check:source-of-truth --mode=warn` | Demotes every error to a warning for display; exit code is unchanged | Display only |
| `pnpm docs:check:source-of-truth:candidate` (candidate profile, warn mode) | Keeps the legacy 21/30-day thresholds as a tightening baseline | Display only |

Agents citing a doc should still check the `last_sync` timestamp in its frontmatter, and cross-check `git blame` on the corresponding source path to see whether the source moved after `last_sync`. Run `pnpm i18n:audit` periodically for unsynced translation keys.

### 6.4 Maintenance Ownership

| File | Owner | Update trigger |
|------|-----------|-------------|
| `AGENTS.md` | Project owner | Agent system, PDTFC+ workflow, security red line changes |
| `CLAUDE.md` | `@documentation-specialist` | Re-check after major `AGENTS.md` changes |
| `docs/standards/*.md` | Standards owners | Standards content changes |
| `docs/design/*.md` | Architecture owners | Architecture or module design changes |

## 7. Site Configuration

Docs are built with VitePress; config lives in `docs/.vitepress/config.ts`.

- **Nav / Sidebar**: add new `.md` files to the matching sidebar group; update nav for major directory or external link changes.
- **Search & SEO**: keep new page titles clear enough for local search.
- **Rewrites**: after moving translated pages to `docs/i18n/<locale>/`, maintain rewrites so external URLs stay `/<locale>/...`.
- **Edit link**: `editLink` must point to the real source file so "Edit this page" never falls back to old directories.
- **Duplicate-page blocking**: run `pnpm docs:check:i18n` before every docs build; clean up any legacy `docs/<locale>/` recurrence or dual translation sources before continuing.
- **Marker integrity blocking check**: run `pnpm docs:check:markers` before every docs build; an unclosed block-level `<!--` (including the blockquote / list-prefixed form) is read by VitePress as a Vue SFC syntax error and aborts the build with `Unexpected EOF in comment`, while `lint-md`, link checks, and line-count checks do not cover this surface.

## 8. AI Synergy

1. **Auto-sync**: after implementing a feature (Do), check whether related design or guide docs need updates.
2. **Path awareness**: confirm the current directory before touching docs so links stay correct.
3. **Review awareness**: doc, planning, and archive changes need review with a clear conclusion or issue list.
4. **Archive awareness**: regularly move completed `todo.md` entries to `todo-archive.md`.
5. **CHANGELOG**: never edit `CHANGELOG.md` manually unless explicitly instructed; it is maintained by the pipeline.

## 8.1 Regression Window Ordering (2026-11-05)

A `regression-window` marker pair can still be malformed as "start at the top, body at the bottom" (LIFO); the marker check will not fail. When archiving, move the whole block together and keep newest-first order.

## 9. Related Documents

- [Development Standards](./development.md)
- [Planning & Evaluation Standards](./planning.md)
- [AI Collaboration Standards](./ai-collaboration.md)

> Sync note (2026-11-15): §5.4 adds the rule that threshold clauses must single-source both line and record counts (lines → `check-line-count`, records → `LOG_WINDOW_LIMITS.maxEntries`), that index checks must match both `./x.md` and extension-less `./x` links, and that historical CRLF markdown must be checked before scripted rewrites.

> Sync note (2026-11-23): §5.4 adds three rules — `docs:check:links` / `markers` scan `git ls-files` (untracked docs stay invisible until staged; re-run after commit) while `line-count` uses a fixed target list; `artifacts/` paths must be written as inline code because the directory is gitignored and links break on CI and fresh clones; the regression-window upsert inserts at the earlier of the first managed `start` marker and the first dated heading (`Math.min`), and using only the dated heading creates nesting.

> Sync note: §5.4 links the [pitfall checklist](../../../design/governance/documentation-maintenance-traps) rather than inlining it; §5.1 thresholds, §6.3 freshness tiers / source-path fallback / run entries, §4.3.1 locale matrix, §3.5 forbidden expressions, §4.4 frontmatter template and §5.0 layering rules state the same rules in single-sentence form. Rationale and per-section mapping live in [Docs & Standards Compression](../../../design/governance/2026-11-23-docs-standards-compression).
