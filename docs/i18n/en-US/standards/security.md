---
source_branch: master
last_sync: 2027-01-02
translation_tier: summary-sync
---

# Security Development Standards

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../standards/security.md) shall prevail.
:::

## 0. Source & Scope

- `AGENTS.md` remains the project-level security red line source.
- This page is the implementation summary for security development details.
- The permission implementation authority is `server/utils/permission.ts`, especially `requireAuth`, `requireAdmin`, `requireAdminOrAuthor`, `requireRole`, and their WebSocket variants (`requireWsAuth`, `requireWsRole`, `requireWsAdminOrAuthor`).

## 1. Authentication & Authorization

-   **Strict Authentication**: All APIs involving user data must validate the `session` through `auth.global.ts` or specific route middleware.
-   **Principle of Least Privilege**: Strictly differentiate between role permissions. Since a user may have multiple roles (comma-separated), direct equality checks like `role === 'admin'` are forbidden. Use inclusion utility functions like `hasRole(role, 'admin')` or `isAdmin(role)`.
-   **Password Security**: Never store plaintext passwords in the database. Use the secure hashing mechanisms provided by Better-Auth.

### 1.1 Implementation Guardrails

The following constraints are enforced by the implementation; reviews and new endpoints must preserve them:

-   **Install APIs**: `/api/install/*` (except `status`) must pass the install guard; supports `MOMEI_INSTALL_TOKEN`, and when unset only loopback/private sources may install — public installation must explicitly enable `MOMEI_ALLOW_PUBLIC_INSTALL`. Never restore the implicit privilege escalation where "the first registered user becomes admin".
-   **Source IP and rate limiting**: the rate-limit key must only contain the pathname, never the query string; read `X-Forwarded-For` only when `TRUST_PROXY=true`, and the deployer must guarantee the reverse proxy overwrites that header.
-   **Uploads**: upload path prefixes must reject `.` / `..`; dangerous extensions (HTML/SVG/JS/PHP/Shell, etc.) are always rejected; local storage writes must verify the final path stays inside the storage root before writing.
-   **Outbound requests**: friend-links inspection, external feeds, AI image fetching, audio probing, and Web Push must use the outbound request helper with SSRF validation, rejecting private / loopback / link-local / cloud metadata addresses, and re-check every redirect hop.
-   **Scheduled tasks**: in production, `/_scheduled` and `/api/tasks/run-scheduled` must have `CRON_SECRET` / `WEBHOOK_SECRET` / `TASKS_TOKEN` configured and must not be triggerable with spoofable headers alone.
-   **Publish review**: normal authors' `published` / `scheduled` requests must be converted to `pending`; only `admin` may publish directly or set scheduled publishing, and authors must not bypass review through scheduled tasks.
-   **Comments**: comment reads and writes must reuse the post visibility check; guest comments must validate the captcha when one is configured.
-   **Email**: user input must be escaped before being interpolated into email HTML — never concatenate nicknames, bodies, or email addresses directly.
-   **Demo / Test mode**: disabled in production by default, requires `MOMEI_ALLOW_DEMO_IN_PRODUCTION=true`, and production Demo passwords must not use default weak passwords.

## 2. Data Security

-   **Input Validation**: All API inputs must be schema-validated using `zod` or similar tools. Never trust results from `getQuery` or `readBody` directly.
-   **Injection Prevention**: Use Drizzle ORM or similar tools for parameterized queries. Concatenating SQL strings is strictly prohibited.
-   **Sensitive Information Masking**: Mask sensitive data (e.g., partial email masking, removing password fields) before returning API results.
-   **Secrets Management**: Never commit API keys, database passwords, or other secrets to Git. Use `.env` files and declare them in `nuxt.config.ts`.

## 3. Web Protection

-   **XSS Protection**: Rely on Vue's default template escaping. Any use of `v-html` must undergo strict auditing.
-   **CSRF Protection**: Ensure necessary CSRF token validation is enabled or use SameSite cookie policies.
-   **CORS Policy**: Configured `Access-Control-Allow-Origin: *` is strictly prohibited in production environments.

## 4. Logging & Monitoring

-   **Audit Logging**: Important operations (login, deletions, permission changes) must be recorded in audit logs.
-   **No Sensitive Data in Logs**: Logs must not contain passwords, tokens, or detailed identification credentials.

## 5. Dependency & Supply Chain Security

### 5.1 Dependency Auditing

-   **Regular Updates**: Track dependency security advisories (Dependabot / `pnpm audit`) and prioritise high-severity findings.
-   **Minimal Dependencies**: Assess the necessity of new packages before adding them; prefer official or community-recognised secure libraries.
-   **CI Integration**: Dependency auditing must live in CI or a recurring regression job; local spot-checks are not a substitute for pipeline checks.

### 5.2 Supply Chain Trust Boundary

Before adopting a new dependency, MCP server, external skill/agent, or AI-recommended package, perform source verification. Do not assume trust:

1.  **AI-recommended package verification**: A non-trivial fraction of AI-recommended packages do not exist in the official registry (package hallucinations: at least 5.2% of commercial models and 21.7% of open-source models in *We Have a Package for You! A Comprehensive Analysis of Package Hallucinations in Code-Generating LLMs*, Spracklen et al., arXiv:2406.10279, USENIX Security 2025). Verify the package actually exists in the registry, check spelling for typosquatting (e.g. `lodahs` vs `lodash`), and never install by name alone.
2.  **Pin versions + lockfile**: Dependencies must be pinned and committed with a lockfile (`pnpm-lock.yaml`). Tooling versions in CI / Dockerfile / automation scripts must use immutable versions (git tag / SHA), never floating tags.
3.  **External skill / agent / MCP source verification**: Before pulling in an external skill, agent, or MCP server, verify the source repository URL and the maintaining organisation are trustworthy subjects. Be alert to vectors that disguise themselves as "helpful docs / skills" (TrustFall lessons); full pre-source checks live in [AI Asset Governance §2.2](../../../standards/ai-governance.md#22-外部同步或平台提供资产).
4.  **Dependency direction constraints**: When adding internal packages or dependencies, follow the one-way dependency constraints in [Development Standards §2.4 Directory Structure & Dependencies](./development.md#24-directory-structure--dependencies). Circular dependencies and cross-layer application dependencies are forbidden.

### 5.3 Release Security Alert Gate

Run `pnpm security:alerts` (Dependabot / Code Scanning) and `pnpm security:audit-deps` (pnpm audit) before every release. The release workflow already runs `security:alerts` as a dedicated `Run security alert gate` step, and both are wired into `release:check:full`. Severity rules:

-   **critical**: must be fixed; no exemption of any kind. Neither `.github/security/security-alert-exceptions.json` nor `.github/security/dependency-risk-allowlist.json` applies to critical alerts, and an unfixed critical alert blocks the release.
-   **high**: fix first; exempt only when no patched version exists or the fix is disproportionately hard, and record the reason plus a `temporaryException` deadline in the exceptions file (deferred) or the dependency-risk allowlist (unavailable patch / path-level), keeping the item tracked for a prompt fix.
-   **Weekly / Release Dependabot token**: `GITHUB_TOKEN` with `permissions.security-events` only covers Code Scanning; reading Dependabot alerts returns 403. Weekly and Release must inject `SECURITY_ALERTS_TOKEN` (workflow expression `secrets.GH_TOKEN || secrets.GITHUB_TOKEN`). When unset, fall back to `pnpm audit` per the fail-closed rule and mark it degraded; when configured but returning 401 / 403, fail the gate and never downgrade the source to a warning.
-   **moderate / medium and below**: may be deferred to regular dependency upgrades and do not block a release.
-   **Code Scanning**: same severity rules; alerts under `tests/` or classified as test-only are observe-only (out of scope, not an exemption).
-   **CodeQL stripping-logic alerts**: `js/incomplete-multi-character-sanitization` / `js/bad-tag-filter` flag single-pass `replace`-based stripping of `<script>` / `<!--`. Prefer a hand-written scanner (case-insensitive, nested pairs, tag-name boundaries) and **keep the remainder when a tag is unterminated**, otherwise the guard silently drops later content; never dismiss silently.
-   **Dismissed / fail-closed**: both `open` and `dismissed` alerts are read. Dismissed high+ alerts block unless registered as `false-positive` in the exceptions ledger; a data-source gap (permission, network, malformed response) fails closed and blocks. `security:alerts` does not use `--transition-mode`. See the [dismissed / fail-closed alignment record](../../../design/governance/2026-11-03-release-security-gate-dismissed-fail-closed.md) for the rationale and per-item handling.
-   **Data source prerequisites**: Code Scanning requires `security-events: read` or `SECURITY_ALERTS_TOKEN`; when the official Dependabot API is unavailable the gate falls back to `pnpm audit --registry=https://registry.npmjs.org/`. Missing sources (no token, insufficient permission, unavailable API) must be recorded in the gate evidence and noted in the release record; never skip them silently.
-   **Exemptions expire**: re-check and remove entries once the deadline passes or an upstream patch ships.
-   **Dependency ledger review date**: every entry in `dependency-risk-allowlist.json` must carry `reviewBy` (`YYYY-MM-DD`, UTC calendar day). `security:audit-deps` prints the remaining days per entry and fails in `--mode=error` when `reviewBy` has passed **or is missing**; entries due within 30 days are reported as reminders, and `--mode=warn` only reports without failing.
-   **dependfix v0.2 repo-v1 migration pilot (2026-12-30, momei; aligned 2026-12-31)**: adds the machine-readable source `.github/dependfix-waivers.json` (`schemaVersion: 2`) covering 3 active High waivers (domutils `#319/#320` aligned on 2026-12-31 to `version_requirement: 3.2.2` and changed to `mitigated`, re-aligned on 2027-01-02 to the current GitHub alert `version_requirement: 2.8.0` — fix 4.1.0 exists but is incompatible with cheerio@1.2.0; compensating controls and expiry 2027-03-31 retained; Code Scanning `#43` `false-positive` unchanged; `owner/approvedBy: CaoMeiYouRen`, `approvedAt: 2026-12-30`). **The legacy dual ledgers (`dependency-risk-allowlist.json` / `security-alert-exceptions.json`) and legacy gate remain the release authority**; legacy gate scripts are unchanged and `release` is not switched to repo-v1 — read-only dependfix CLI validation passed: repo-v1 gate Pass (3 waived / 0 unfixed), #39–#42 test-only observe equivalence. Retiring the legacy ledgers and switching `release` to repo-v1 require separate authorization (equivalence double-run + approval/audit record + one release cycle or maintainer confirmation); see the [repo-v1 migration record](../../../design/governance/2026-12-30-dependfix-v02-repo-v1-migration.md) §5.

### 5.4 Alert Pagination (2026-11-05)

The GitHub Dependabot alerts API does not accept a `page` parameter (HTTP 400); page through the response `Link` header's `rel="next"`. Code Scanning supports `page`, but the `Link` header is the stable path for both.

## 6. CLI & Automation Security

When executing any automated scripts or terminal operations, follow these security guidelines:

-   **Environment Check**: Before executing shell commands, check the current OS (Windows, Linux, macOS) and environment (CMD, PowerShell, Bash) to ensure syntax compatibility.
-   **Path Verification**: Explicitly verify the existence and validity of target paths before executing deletion commands (e.g., `rm`, `dir /s`, `rd`).
-   **Empty Path Avoidance**: Never pass empty strings, undefined variables, or high-risk wildcards (e.g., `/*`) as path arguments to deletion commands. High-risk operations similar to `rm -rf /` are strictly prohibited.

Practical additions from the current Chinese source:

- Treat platform/runtime detection as mandatory before running destructive CLI automation.
- Prefer safe path validation over assumed working-directory context.
- Do not treat infrastructure-only concerns such as WAF/CDN configuration as if they were application-code security rules.
