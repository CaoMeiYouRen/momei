---
source_branch: master
last_sync: 2026-12-16
translation_tier: summary-sync
---

# Testing Standards

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../standards/testing.md) shall prevail.
:::

## 1. Overview

This document outlines the testing process for the Momei blog to ensure code quality and system stability. The project uses **Vitest** as the primary testing framework, integrated with a strict CI/CD process to ensure every commit is validated.

## 2. Test Tools

-   **Unit & Integration Testing**: [Vitest](https://vitest.dev/)
    -   Chosen for its speed, seamless integration with the Vite/Nuxt ecosystem, and Jest-compatible API.
-   **End-to-End (E2E) Testing**: Playwright (Recommended).
-   **Test Runner**: `pnpm test`

### 2.1 Nuxt Environment Test Runtime Constraints

-   **Memory & Worker Configuration**: Running a Nuxt test file (`@nuxt/test-utils`) in a single worker can trigger `JavaScript heap out of memory` (symptom: `Worker exited unexpectedly` plus `tests 0ms`). A stable configuration is `NODE_OPTIONS=--max-old-space-size=10240` plus `--pool=forks --maxWorkers=1`; batching multiple test files together is more stable than running them one-by-one (environment-startup cost amortises).
-   **Coverage Report Directory**: Coverage output must explicitly point `--coverage.reportsDirectory` to `artifacts/`; the default `coverage/` directory may carry stale reports, so verify `LastWriteTime` before parsing `coverage-final.json`.
-   **Full Coverage Cadence**: A full `vitest run --coverage` in the Nuxt environment takes about 8–10 minutes (`--maxWorkers=4`: 7.0–8.8 minutes locally, 610+ test files). Local validation should use a targeted subset (3–5 files) with `--coverage.include` restricted to the files under review; trust CI for the final numbers. Since 2026-12-09, CI splits `Coverage` into 2 parallel `--shard` jobs and a `coverage-report` job merges the blobs and enforces thresholds (`--mergeReports` runs `generateReports` on the merged coverage); each shard disables local thresholds with `--coverage.thresholds.*=0`.

### 2.2 Mock & Assertion Practices

-   **`once`-queue accumulation between tests**: `vi.clearAllMocks()` only clears call records and instances, **not** the `mockResolvedValueOnce` / `mockImplementationOnce` queues. Calling `mockResolvedValueOnce` in multiple tests without consuming the queue pollutes later assertions. Fix: add `mockReset()` to the affected mocks in `beforeEach` (e.g. `mockRepo.findOne.mockReset()`), or guarantee each call site consumes its queue exactly once.
-   **Type-safe mocks**: `vi.mocked(x).mockResolvedValue({...} as never)` bypasses union-type integrity checks (such as `AIProvider`); signature drift then silently mismatches. Prefer `as unknown as AIProvider` (or alignment with the production signature, e.g. `as Record<string, string | null>`) plus `import type` of the production type.
-   **HEAD comparisons must exclude cache pollution**: when using `git stash` / `git checkout HEAD -- <file>` to prove a regression, `node_modules/.vitest-cache` may still serve transformed modules and make HEAD appear to fail identically; move the cache aside or use a separate worktree before drawing the conclusion.
-   **`Array.prototype.entries` shadows object fields**: `allowlist.entries ?? allowlist` resolves to the array's `entries` function (always truthy) for arrays, silently disabling an explicit array allowlist; branch with `Array.isArray` instead of guessing with `??`.
-   **Test-environment isolation with CI tokens**: clearing only `SECURITY_ALERTS_TOKEN` is not enough when CI injects `GITHUB_TOKEN` / `GH_TOKEN`; the security-alert fallback tests must clear all three or they never reach the `pnpm audit` degradation branch.
-   **Server handlers cannot have `useRuntimeConfig` rewritten in unit tests**: nitro's `useRuntimeConfig()` returns a module-level deep-frozen config when called without an event, and the auto-import is bound during test setup, so `vi.stubGlobal` / `vi.mock('#imports')` / mocking the nitro config module all have no effect. Cover runtime-config-dependent guards (`demoMode` and friends) by asserting the helper with an explicit config object, by asserting the same route+method at the middleware layer (e.g. `0-demo-guard`), or by letting the function take the config as a parameter — not by faking the global config in a test.
-   **Probe before you assert external parser behaviour**: When writing tests that depend on third-party parser behaviour (e.g. fast-xml-parser), start with a probe script to confirm the actual behaviour. Known facts: with `parseTagValue: false`, numeric character references (`&#x41;`) are left intact, while named entities (`&amp;`) are decoded; nodes listed in `stopNodes` keep their full text (including the CDATA markers); malformed XML (unclosed tags) is parsed leniently without throwing.

### 2.3 Coverage Batch Pacing

-   Tackle small modules first (category → parser → aggregator) and large modules last (tts → text); after each module, immediately run a targeted subset plus a targeted coverage check rather than waiting to debug everything at the end.
-   Use `it.each` to cover isomorphic fallback branches (e.g. "provider without chat") so audit reviews don't mistake them for "low-value bulk coverage".
-   The coverage baseline comes from `pnpm test:coverage` output or `coverage/coverage-final.json`; never plan ROI against a possibly-stale report (see §5.1).
-   Estimate the **candidate-pool ceiling** before planning a batch: a workspace-wide "+1pp" target requires the pool\'s uncovered statements to be close to 1% of the workspace; otherwise set module-level acceptance and record the structural reason.
-   When the denominator or file set changes, compare on the same file set: new source changes the statement denominator while new tests only change the numerator. Compute cross-batch deltas on an identical file set and report covered count, total, and file count instead of subtracting two whole-repo percentages from separate runs.
-   Pick modules by **absolute uncovered statements**, not by low coverage percentage; count branch coverage per branch path (never "any branch hit", which overstates by 10pp+); persist the baseline `coverage-final.json` (targeted runs still wipe the default `coverage/`).
-   Prefer a new file over appending to a test file already near the `max-lines` warning; move `node_modules/.vitest-cache` aside before local runs (hot cache causes `@id/virtual:*` module errors that CI never sees).
-   Tests touching module-level connection maps, `process.env` or fake timers need `afterEach` teardown plus `useRealTimers` / `unstubAllGlobals`; `isolate: true` only masks the pollution.
-   **Concurrent coverage runs lock the directory**: two simultaneous `vitest run --coverage` processes lock `coverage/` and fail with "already in use"; run coverage batches serially or give each concurrent task its own `--coverage.reportsDirectory`.
-   **A clean full run is the only valid baseline**: default concurrency makes `virtual:intlify-i18n` fail collection in about 25 suites (0 tests), distorting both numerator and denominator; use `rm -rf node_modules/.vitest-cache` + `--maxWorkers=4` for baselines and record the convention.
-   **Prefer `--coverage` for single-file checks**: running one Nuxt test file can randomly fail to resolve `virtual:intlify-i18n`; `--coverage` is more stable. Clear the cache and retry before treating it as a regression.
-   **Phase-close denominator**: use the statements total from that phase's clean full run as the denominator; when the next phase changes it, recompute cumulative deltas on the previous phase's file set and report the file count instead of rescaling the old phase with the new denominator.
-   **Coverage is naturally flaky**: random sequences (for example snowflake `Math.random` seeding), lazy-loaded components (`Lazy*`) and async editors move ±20 statements. Add deterministic cases where possible; otherwise deduct and document the variance in the attribution.
-   **`not.toThrow()` is not an assertion**: it has no discriminating power for removed guards (property access and optional chaining do not throw). Assert observable side effects instead — no field written, no dependency called, no persisted record.

## 3. Directory Structure & Naming

### 3.1 Unit Tests

Unit tests for pure logic, utility functions, and components must be **co-located** with their source files.

**Example structure**:

```plain
utils/
  ├── date-formatter.ts
  └── date-formatter.test.ts  <-- Unit Test
components/
  ├── article-card.vue
  └── article-card.test.ts     <-- Component Test
```

-   **Naming Convention**: `[filename].test.ts`
-   **Scope**:
    -   Utility functions (`utils/`)
    -   Vue components (`components/`, `pages/`) - focusing on logic and rendering
    -   TypeORM entity logic
    -   Store state management (`stores/`)

### 3.2 Server-side Integration / API Tests

Tests involving database interaction, API calls, and complete business workflows are stored in the `tests/` directory.

-   **Location**: `tests/server/`
-   **Naming Convention**: `[feature].test.ts` or `[api-path].test.ts`
-   **Scope**:
    -   API interface tests (`server/api/`)
    -   Database connection and query tests (`server/database/`)
    -   Complex business logic integration

### 3.3 End-to-End (E2E) Tests

E2E test files are stored in the `tests/e2e/` directory at the project root.

-   **Location**: `/tests/e2e/`
-   **Naming Convention**: `[feature].e2e.test.ts`
-   **Scope**:
    -   Critical business workflows (e.g., Login -> Publish Article -> View Article)
    -   Cross-page interactions
    -   Validation in a real browser environment

### 3.4 Browser Critical Baseline

- `pnpm test:e2e:critical` is the default browser baseline for review and regression.
- `pnpm test:e2e:review-gate --scope=<change>` is the structured evidence entry used by review-gate and regression records.
- Review-gate evidence converges on one run directory containing `manifest.json`, `evidence.md`, `playwright.log`, `playwright-report/`, and `test-results/`.
- **Execution prerequisite**: `pnpm test:e2e` / `pnpm test:e2e:critical` must first check whether `.output` is stale; rebuild before testing if sources are newer than the build output.
- **E2E environment mode constraints**:
  - `TEST_MODE` and `DEMO_MODE` **must not be enabled simultaneously**. `TEST_MODE` is for E2E tests (creates the `test@momei.test` test user), `DEMO_MODE` is for demo environments (creates the `admin@example.com` demo user). Enabling both makes the `seed-demo` and `seed-test` Nitro plugins race on the SQLite transaction lock.
  - E2E config (`playwright.config.ts`) only sets `TEST_MODE=true`, never `DEMO_MODE`.
  - `server/plugins/seed-demo.ts` has a guard: `if (DEMO_MODE && !TEST_MODE)`, so demo seeding is skipped even if both modes are misconfigured.
  - The `synchronize` option in `server/database/index.ts` includes `TEST_MODE` to ensure automatic table creation in test environments.
- **Troubleshooting "plugin did not run"**:
  - Inspect the build output: `grep -n "keyword" .output/server/chunks/nitro/nitro.mjs` to confirm the plugin code exists.
  - Check runtime logs: `[Test Seed]` prefix means seed-test ran, `[Demo Seed]` prefix means seed-demo ran.
  - If neither prefix appears, the plugin was tree-shaken or `TEST_MODE`/`DEMO_MODE` was not set correctly.

## 4. Testing Requirements

### 4.1 Frontend Components & Pages

-   **Component Tests**:
    -   Verify that Props are passed correctly.
    -   Verify that Events are emitted correctly.
    -   Verify critical UI state changes (e.g., Loading, Error).
    -   Use `@vue/test-utils` for mounting and interaction simulation.
-   **Page Tests**:
    -   Verify that the page renders correctly.
    -   Verify handling of route parameters (`route.params`, `route.query`).
    -   Verify that SEO metadata (`useHead`) is set correctly.

### 4.2 Backend Interfaces

-   Verify input parameter validation (Zod Schema).
-   Verify successful response format (`code: 200`).
-   Verify error handling for edge cases (e.g., 401, 403, 404).
-   Mock database calls and external services (like email sending) to avoid polluting the development environment.

## 5. Coverage Requirements

-   **Single source of truth**: the coverage gate (lines / functions / statements / branches) is defined by `coverage.thresholds` in `vitest.shared.ts`; this document no longer restates the numbers — change the config, not the prose.
-   Coverage-governance work should preserve or raise the current floor instead of allowing regressions in the name of cleanup.
-   Per-stage targets are stated in the stage roadmap / todo and recomputed in the regression record.

### 5.1 Coverage Sprint Playbook

1.  Start from a fresh baseline taken from the current `pnpm test:coverage` run or `coverage/coverage-final.json`; do not plan ROI from a stale `coverage-report/coverage-summary.json` artifact.
2.  Before editing tests, estimate the line-gap to the current target and record the baseline, the target line threshold, and the first high-ROI slices to attack.
3.  Prefer high-ROI slices such as large low-coverage modules with existing test scaffolding, stable composables or services, and simple forms before jumping into very large editor surfaces.
4.  After every test edit, rerun the touched test file first. A coverage sprint does not waive targeted validation.
5.  Rerun full `pnpm test:coverage` only when the accumulated expected gain is close to the stage gate or when a new whole-repo checkpoint is needed.
6.  Keep the baseline, gap estimate, targeted checkpoints, and next candidates in [docs/reports/regression/current.md](../../../reports/regression/current.md) so the evidence chain stays reviewable.

Run coverage check:

```bash
pnpm run test:coverage
```

## 6. Efficient Testing Strategy

To balance quality and development speed, especially since full test suites (specifically integration tests) can be slow, follow these tiered guidelines:

1.  **Targeted Testing**:
    -   During local development and bug fixing, **prefer running only tests directly related to the current change**.
    -   **Reason**: Full test suites are slow and frequent runs can block the development flow.
    -   **Command**: `pnpm test [filename_keyword]`.
    -   **Coverage sprint rule**: every newly touched test file must pass in isolation before moving on to the next slice.
2.  **Pre-Commit Check**:
    -   Run relevant tests before pushing to ensure no regressions.
3.  **CI/CD Validation**:
    -   Full test execution is handled by the CI server.

### 6.1 Command Budgets

| Command type | Typical entry | Default timeout budget |
| :--- | :--- | :--- |
| Targeted tests | `pnpm test keyword` / `pnpm exec vitest run path/to/file.test.ts` | 10 minutes |
| Full tests | `pnpm test` | 30 minutes |
| Coverage | `pnpm test:coverage` | 30 minutes |
| Verify | `pnpm verify` | 60 minutes |

Periodic regression should prefer the fixed entries `pnpm regression:weekly`, `pnpm regression:pre-release`, and `pnpm regression:phase-close` instead of mixing ad-hoc bundles of commands.

In CI, periodic regression only produces evidence under `artifacts/review-gate/` and never backfills `docs/reports/regression/current.md` (`CI=true` skips it): a CI workspace is never committed, so backfilling would make `docs:check:archive-index` in the same run conflict with the committed self-report. The window record is written by a local run and committed after human review.

## 7. Nuxt Auto-Import Mock Changes

Nuxt major upgrades may change the auto-import mechanism (e.g., `$fetch` moved from a global variable to compile-time module injection), breaking traditional mocks such as `vi.stubGlobal`. Troubleshooting steps and the fix are documented in the [Nuxt 4.5.0 $fetch fix report](../../../design/governance/2026-07-23-nuxt-450-fetch-mock.md).

## 8. Visual Regression & Test-Env Pitfalls

Summary of the pitfalls distilled from the migration-period visual regression project (`playwright.visual.config.ts` + `tests/visual/`):

- `maxDiffPixels` and `maxDiffPixelRatio` are combined with `Math.min`; when an absolute cap is smaller it wins and the ratio option becomes a misleading knob.
- Failure artifacts (`-actual.png` / `-diff.png`) land in `outputDir` (`test-results/`), not in the snapshot directory.
- A repo-wide `*.png` ignore rule also blocks baseline snapshots; verify with `git check-ignore -q` (check the exit code). This repo whitelists `tests/visual/__screenshots__/**/*.png`.
- Vitest `include` collects `./**/*.spec.ts` and `./**/*.test.ts`; Playwright-only dirs must be added to `vitest.shared.ts` `exclude`.
- `data-visual-mask` changes baseline pixels; runtime-seeded values (`new Date()`) must mask the whole cell.
- Computed custom properties can act as a cascade-contract guard (`getComputedStyle(...).getPropertyValue('--x')` compares computed strings such as `#fff` vs `#ffffff`).
- Pixel diffs can be attributed per region via a browser canvas (`Image` + `drawImage` + `getImageData`) aligned to element boxes.
- Vue test stubs must read `props` inside the render function; `flushPromises` from `@vue/test-utils` needs two calls when the request starts in `onMounted`.
- Falsify E2E flakiness by reproducing on the HEAD build (`git stash` → build → run → `git stash pop`); capture pre-migration baselines the same way.

## 8.1 Coverage & Migration-Test Additions (2026-11-05)

- **Three-module capacity ceiling**: a workspace `+0.3pp` needs `total statements × 0.3%` closures (109 of 36,340); the top three `server/services/` modules held only 92 uncovered statements (ceiling `+0.25pp`), so the target was structurally unreachable. Compute the pool before approving a batch and record whether the gap is module granularity or closure rate.
- **Targeted coverage also wipes `coverage/`**: `vitest run --coverage.include=...` rewrites the default report directory; copy `coverage-final.json` to `artifacts/coverage/<batch>/` before the run and recompute from that copy.
- **Assertions must discriminate**: a new case must fail when the guard under test is deleted; pin the guard's observable product (persisted `result.phase`, `signal.aborted`, call arguments), not only the final `outcome`.
- **`vi.clearAllMocks()` does not clear implementations or the once queue**: reset key mocks in `beforeEach`, otherwise single-test and whole-file runs diverge.
- **Split oversized suites**: appending to an existing `describe` is also bounded by `max-lines-per-function` (800); split by module/concern instead of compressing assertions. Four-worker E2E cold starts can still stall on `networkidle` (SSE + external avatars); CI runs with a single worker.
- **Uninstalled-state second web server**: `/installation` visual/E2E needs `MOMEI_INSTALLED=false` + `TEST_MODE=false` + `:memory:` + `DATABASE_SYNCHRONIZE=true`; `page.route` cannot bypass the server-side 302. Mark logged-in parity routes `stable: 'lenient'` (SSE keeps `networkidle` pending), capture reference snapshots in the same batch as route registration, and keep second-instance env in one shared module.

## 9. Fix Workflow

Fix tasks follow the "minimal reproduction test → targeted subset → batch fix → CI verdict" workflow, see [Fix workflow supplement](../../../design/governance/2026-07-23-nuxt-450-fetch-mock.md#修复工作流).

---

> Sync note (2026-10-14): the Chinese source of truth added **§7.2 Visual Parity Gate** (tiered parity budget, allowlist maintenance, reference-capture flow, CI flip conditions) and fixed a malformed fenced block in §7.1/§7.2 area. Full text remains Chinese-only.
>
> Sync note (2026-10-24): the Chinese source of truth added **§7.3 Migration & Guard Test Pitfalls** (silent coverage loss in constant-driven guards, guard claims vs. implementation, stub contracts, per-condition isolation of gate cases, call-site assertions, V1/V2 contract equivalence, auto-import mocking, `expose` overridden by component options, E2E matrix timeouts, parity seed data, isolated admin E2E runs) and added the `--pass-with-no-tests` / `continue-on-error` notes to §7.1; §7.3 also covers asserting shapes only (tone / variant / label) instead of write paths and loading states. Full text remains Chinese-only.
> Sync note (2026-11-13): §7.2 now judges against a CI-recaptured reference baseline and both visual layers are blocking (the job-level `continue-on-error` was removed); `pnpm test:visual:reference -- --force-all` is the refresh entry.

> Sync note (2026-11-15): §2.2 adds guard assertions that pin the call form after stripping comments (with a cross-reference to §7.3 discrimination checks); §2.3 clarifies that guard tests add files/tests but only new source files change the coverage denominator, and that `.vitest-cache` / `.vitest-cache-coverage` are separate caches; §7.3 adds the local E2E port override (`E2E_HOST` / `E2E_PORT` / `E2E_INSTALLATION_PORT`), the firefox navigation flake rule, and the admin-list click flake registration with its revocation condition.

> Sync note (2026-11-26): §7.1 adds the mobile-visual pitfalls (`devices[...]` carries `defaultBrowserType: 'webkit'`, so projects must set `browserName: 'chromium'`; external fonts can hang `document.fonts.ready`, so the mobile layer blocks non-loopback requests) and extends the `*.png` whitelist to `tests/visual/mobile/__screenshots__`. §7.2 adds the mobile layer: 390×844 / DPR 3 / CSS-pixel scale, 12 reader routes × 2 themes, per-route budget in `tests/visual/mobile/parity-budget.json` (unregistered route fails rather than falling back), one report JSON plus an attribution line per case, and a blocking mobile gate in the CI visual job. Full text remains Chinese-only.

> Sync note (2026-11-18): §7.3 replaces the "admin list click flake" registration with a binding waiting rule: `tests/helpers/ui-interaction.ts` provides `settleUi()` (drain microtasks + render flush), `clickWhenReady()` (fail loudly when the target is missing) and `expectEventually()` (bounded wait for the final state); optional-chained triggers and `waitForTimeout` are forbidden. Conclusion and evidence live in `docs/design/governance/2026-11-18-test-flake-waiting-and-networkidle.md`.

> Sync note (2026-11-18): §7.2 adds the `pnpm prune:parity-allowlist -- --dry-run` entry and a clearing step in the reference refresh flow; it distinguishes "green after recapture" from "green absorbed within budget" and requires the latter to be registered in the visual-parity deviation register.

> Sync note (2026-12-15): §7.2 compresses the visual parity command/reference/report details into five points and links to the governance docs; thresholds of `testing.md` (380/460) joined the default line-count gate.

> Sync note (2026-12-16): §2.1 updates the full coverage timing estimate to 8–14 minutes as test files grow.
