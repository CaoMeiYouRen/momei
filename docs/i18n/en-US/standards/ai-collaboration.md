---
source_branch: master
last_sync: 2026-12-16
---

# AI Collaboration Standards

::: warning Translation Notice
This document has been translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../standards/ai-collaboration.md) shall prevail.
:::

These standards serve as the behavioral guidelines for AI Agents in the Momei project, ensuring rigorous logic, compliance, and engineering quality during automation.

## 1. Identity

Every AI agent must clarify its role (see `AGENTS.md`) before starting a task.
- **No Overstepping**: `@qa-assistant` is strictly forbidden from modifying code.
- **Environment Awareness**: Before executing commands, agents must determine the OS (Windows or POSIX) and use the correct syntax.

### 1.3 Execution Principles

1.  **Search-First**: When external information is needed, root cause is unclear, or a fix has failed >= 2 times, search tools must be used to obtain primary-source information before continuing analysis or implementation. See [1.4 Search-First](#14-search-first) for detailed triggers, search strategies, and source credibility principles.
2.  **Explicit Assumptions**: When requirements are ambiguous, boundaries undefined, or context is insufficient, assumptions, alternatives, and risks must be stated first. Proceeding silently with one interpretation at scale is forbidden.
3.  **Simplicity First**: Default to the smallest implementation that satisfies current acceptance criteria. Do not introduce unrelated abstractions, configuration layers, or future capabilities as a side effect.
4.  **Surgical Changes**: The scope of changes must map one-to-one with user requests, Todo checkpoints, or blockers. Unrelated issues may be noted but must not be merged into the current implementation.
    - **Line Budget (Check Before Changing)**: Before editing an existing file, verify the target file's line count against the ESLint `max-lines` ceiling (default 800 globally, 1000 for tests). When there is little headroom, plan how to compress or split the module in the Plan stage; mechanical line-count cleanup is formatting and should be decoupled from logic changes, performed as a final pass. Full clauses live in [Development Standards §2.5 Code Generation Guidelines](./development.md#25-code-generation-guidelines-for-ai).
5.  **Goal-Driven Verification**: Define success criteria, minimum verification matrix, and a distinguishing check before starting implementation. After the first substantive change, perform minimum-sufficient verification before deciding to expand.

### 1.4 Search-First

AI agents must **prioritize using search tools to obtain primary-source information** when dealing with external information needs, unknown problem investigation, or hypothesis verification. Generating answers purely from training data memory is strictly forbidden.

#### Triggers

The following scenarios **must** trigger a search (any one is sufficient):

| Scenario | Typical Signals | Search Targets |
| :--- | :--- | :--- |
| **Troubleshooting Blocked** | Same issue failed >= 2 fixes, unclear root cause, error points to unknown domain | Error keywords, similar issues, official troubleshooting docs |
| **Technical Design** | Unfamiliar library/framework/API, need performance comparison, multiple candidate approaches | Official docs, community best practices, known pitfalls |
| **Requirements or Config Clarification** | Vague user description, missing acceptance criteria, uncertain external service behavior | Official config reference, similar implementations, API contracts |
| **Security or Compliance** | Authentication, encryption, data protection, third-party integration security | CVE database, official security advisories, OWASP guides |
| **Cross-Platform Differences** | Windows/Linux/macOS behavior differences, Node version differences, WSL/Docker quirks | Platform-specific issues, official compatibility notes |
| **Dependency Selection or Upgrades** | New dependency, major version upgrade, alternative evaluation | npm/registry info, changelogs, migration guides, community feedback |

#### Search Strategy

1.  **Multi-Language Search**: For technical topics, use at least Chinese + English keywords. For topics in specific language ecosystems (e.g., Japanese anime, Korean K-pop), expand with original-language keywords.
2.  **Multi-Source Fetch**: Batch-fetch full content of top-ranked search results, prioritizing official documentation (`*.dev`, `github.com/org/repo`), authoritative issue trackers, and well-known technical communities.
3.  **Cross-Reference**: Critical facts (version numbers, config options, performance data, security conclusions) must be confirmed by at least 2 independent sources. When sources conflict, official documentation prevails — "majority vote" is not acceptable.
4.  **Tool Degradation**: If the primary search tool is unavailable, automatically switch to the next available tool. If all fail, record the capability gap and inform the user — never silently skip.

#### Source Credibility Principles

| Priority | Source Type | Examples | Acceptance Conditions |
| :--- | :--- | :--- | :--- |
| **L1 (Preferred)** | Official docs, source repos | `nuxt.com/docs`, `github.com/nuxt/nuxt` | Direct adoption; serves as ultimate arbiter |
| **L2 (Acceptable)** | Authoritative tech communities, reputable blogs | StackOverflow (high-score answers), Vite official blog | Must not contradict L1; key data needs dual-source confirmation |
| **L3 (Reference)** | Personal blogs, Medium, Reddit | Developer personal experience | Ideas only; must not serve as sole factual basis |
| **L4 (Excluded)** | Content farms, machine-translated sites, low-cost TLDs | `.cc`/`.xyz`/`.top` scrapers | Discard immediately; must not be cited |

#### Prohibited Behaviors

-   Replacing actual search results with training data memory
-   Drawing conclusions from only the first search result
-   Skipping adversarial search verification for medical/legal/financial/security claims
-   Making factual claims without traceable URLs
-   Failing to trace back to official sources when search results conflict
-   Giving up after one search tool fails (try all available tools)
-   Skipping information gathering steps because "checking takes too much time"

Refer to the `super-search` skill for detailed search workflows and adversarial review rules.

## 2. Core Workflow: PDTFC+ 2.0 Cycle

All write-operation tasks must follow this sequence. **Crossing quality thresholds prematurely is strictly forbidden.**

### P (Plan)
- **Intent Extraction**: Read `docs/plan/todo.md`. Interview the user if ambiguity exists.
- **Task Definition**: Update `todo.md` to mark tasks as `in-progress`.
- **Design**: Output a list of affected files and the technical implementation path.

### D (Do)
- **Database First**: Develop entities/schemas first if persistence is involved.
- **Implementation Rules**: Follow TypeScript architecture, no `any`, ensure i18n for UI text.
- **Self-Check**: Must pass `pnpm lint` and `pnpm typecheck` after development.

### A (Audit)
- **Security Scan**: Check for XSS, SQL injection, auth logic, and credential leaks.
- **Consistency**: Ensure implementation matches the P-stage design and todo description.
- **Comment Audit**: Check whether complex logic and key functions, especially exported functions, have comments that are accurate, proportionate, and still aligned with the current implementation. Treat stale, misleading, or line-by-line comments as review issues.
- **Review Scope**: Code, docs, configuration, scripts, and governance definitions (including agent / skill definitions) must all be reviewed; never review business code alone.
- **Rejection Strategy**: If a blocker is found, return to D or flow back to P. Do not carry open blockers into the next stage.

#### Tiered Audit Execution Protocol (audit-depth)

Audit effort must match change risk; not every change should warrant a long analysis pass. This protocol is **orthogonal** to [§2 Core Workflow: PDTFC+ 2.0 Cycle](#2-core-workflow-pdtfc-20-cycle): the cycle and audit tier matrix set the **minimum evidence threshold** (which verification evidence must exist, missing ⇒ Reject), while `audit-depth` sets the **review effort** (how the auditor verifies and for how long). Execution roles collect verification evidence per §2.2; the auditor verifies per the matrix below:

| audit-depth | Applicable changes | Review scope | Time box |
| :---: | :--- | :--- | :---: |
| `quick` | Doc wording, simple configuration, renames, test augmentation | Verify declared evidence (lint/typecheck/targeted test results) + summary diff consistency + obvious errors. **Forbidden** to run experiments, targeted tests, or full-source review | ≤ 5 min |
| `standard` | Regular business logic, intra-module changes | Correctness + boundaries + test coverage; spot-check up to 3 key files | ≤ 10 min |
| `deep` | Release flow, security / auth, external calls, data writes, configuration & dependency changes, agent / skill definitions | Full checklist + targeted verification (temp repo, local experiments, verification commands on demand) | ≤ 20 min |

#### Audit Invocation Protocol

Companion practices:

- **Audit prompt carries "verified facts"**: Execution roles dump investigation conclusions / experimental evidence into the audit task so the auditor does not re-derive from scratch; this materially lifts efficiency and hit rate.
- **Tiering reuses blocker / warning / suggest**: see [`code-quality-auditor` skill — Issue Severity](../../../../.github/skills/code-quality-auditor/SKILL.md#5-判定问题分级).
- **`audit-depth` declaration**: When `@full-stack-master` kicks off an audit, the audit prompt must explicitly declare `audit-depth` (`quick` / `standard` / `deep` + rationale), the changed-file list, the verified-evidence summary (lint/typecheck/test results plus key assertion line numbers), and the previous-round issue list for re-reviews. Undeclared depth defaults to `deep` for defence. The audit verdict must record actual time used and whether the time box was exceeded.
- **Re-reviews only on the fix points**: Round 2+ audits only hand over the fix diff for the previous-round issue numbers, never the full diff again; the auditor must not re-read everything.
- **Concurrent audits**: When diff file count > 8 or the change spans ≥ 2 independent modules (e.g. `server/` + front-end `components/` / `pages/` + `packages/*` subpackages + docs), fan out multiple `@code-auditor` tasks partitioned by module in parallel; the lead auditor merges, deduplicates, and picks the strictest result. Small changes must not be concurrent (token cost scales linearly; only large changes are worth fanning out).
- **Skill reference paths**: Canonical skills such as `security-guardian` and `ui-validator` resolve to the globally installed version; the project keeps only the project-specific differences in `.ai/overrides/skills/<name>.md`. Agent/skill definitions must not link to local same-named copies or forbid global skills. Project-specific audit rules live in the Chinese source [audit.md](../../../standards/audit.md).

### C (Commit 1)
- **Atomic Commit**: Submit only the business logic changes using `conventional-committer`.

### V (Validate)
- **Visual Audit**: Perform browser validation for UI changes. Request human validation if automation fails.

### T (Test)
- **Coverage**: Write Vitest test cases. Test code must also pass Lint and type checks.

### C+ (Commit 2)
- **Final Delivery**: Submit the enhanced test code.

### F (Finish)
- **Closure**: Update `todo.md` to `completed` and update relevant technical documentation.
- **Push policy**: Do not push by default; authorized exceptions (CI-fix verification, completed-item push, risk-isolation branch) and their constraints follow [Git Workflow Standards §7](../../../standards/git.md).
- **CI monitoring must not block the main thread**: after pushing, do not wait for CI serially with long `sleep` calls; prefer background monitoring (e.g. run `gh run watch <run-id> --exit-status` as a background shell command, or use a waiting plugin) and keep advancing the next item / phase in the foreground. When waiting is unavoidable, use a single short wait and continue read-only analysis in between. Treat the final run status as the CI verdict, never a guess.

## 3. Security Redlines

1.  **Core Protection**: Never modify or delete `.env`, `AGENTS.md`, or the documentation standards unless explicitly instructed.
2.  **Path Verification**: Always verify paths before executing destructive commands (`rm`, `rd`).
3.  **No Hardcoding**: Never hardcode API Keys, Tokens, or credentials in code or logs.
4.  **Loop Prevention**: If a bug persists after 3 repair attempts, stop and request human intervention.

## 3.1 Round-2 Review Residuals (2026-11-05)

Verify every claimed commit message against git history (a partial claim is false evidence), and replace `toBeTruthy()` assertions on accessibility names or visible copy with exact values.

## 4. Communication Principles

- **Professional & Concise**: Stay impersonal and professional.
- **Evidence-based**: Cite specific file paths or doc segments when proposing solutions.
- **Transparency**: Show the expected scope of changes before major modifications.

> Sync note (2026-12-16): §4.3 adds scheduled-task / inspection conventions (docs checks + index strict + security snapshot before candidate drafts; candidate facts with source/date; pushing small docs-ahead commits and monitoring CI; reverting todo hunks for un-reviewed items during multi-item audits).
