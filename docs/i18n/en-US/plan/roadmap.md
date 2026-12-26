---
source_branch: master
last_sync: 2026-12-26
translation_tier: summary-sync
---

# Momei - Project Roadmap (Summary)

::: warning Translation Notice
This document is a summary translated from Chinese. In case of any discrepancy, the [original Chinese version](../../../plan/roadmap.md) prevails. Full stage history is kept in the Chinese [todo archive](../../../plan/todo-archive.md).
:::

This page only mirrors the current status of the Chinese roadmap. The Chinese `roadmap.md` keeps one summary row per stage plus links to the archive; stage details live in the archived todo shards.

## 1. Project Overview

Momei is an AI-driven, natively internationalized blog platform for developers. One stack covers authoring (Markdown editor, AI writing / translation / voice, podcast and ASR), distribution (RSS / Atom / JSON Feed, ActivityPub, WeChat and multi-platform sync, newsletter), operations (admin content, comments, subscribers, AI usage, settings, demo mode, installer) and a quality base (Nuxt 4 SSR, Vitest + Playwright, visual parity / regression gates, coverage and static-rule-debt assertions).

## 2. Latest Status

- **Phase 98 archived (2026-12-15)**: "Governance Continuation" closed 4/4 big items — ESLint rule debt batch 15 (assertion hardening + three rules raised to error), UI off-scale 85 → 65 (token 85.56%, 1 feedback rollback, 9 values pending manual review + dark tint S2 registered), caomei-ui 1.7.0 adoption (Avatar / DataTable), and standards compression + line-count candidate gate merged. Archive: [todo shard](../../../plan/archive/todo-archive-phases-98.md); evaluation: [Phase 98 candidate draft](../../../design/governance/2026-12-15-phase98-candidates.md).
- **Phase 97 archived (2026-12-13)**: "Quality Continuation" closed 3/3 — branches **81.43%** (22,969 / 28,208), the `use-asr-direct` `stop()` hang while `CONNECTING` fixed, and duplicate message groups **40 → 32** (74 keys / 17 cross-module). Archive: [todo shard](../../../plan/archive/todo-archive-phases-97.md); coverage recalc: [gap note](../../../design/governance/2026-12-09-phase95-coverage-gap.md) §6.
- **Phase 96 archived (2026-12-13)**: "Documentation Front Door & Layering" closed 3/3 — README / docs home / quick-start in five languages, four sidebar groups (usage / development / reference / project), project portal, and four how-tos; docs gates and 1440 / 375 checks passed. Archive: [todo shard](../../../plan/archive/todo-archive-phases-96.md); design artifact: [Documentation Front Door & Layering design](../../../design/governance/2026-12-13-docs-front-door.md).
- **Phase 99 in progress (2026-12-26)**: "Quality & Performance Continuation" (combination 甲 = candidates H + A + B + G) — caomei-ui 1.9.0 prerequisite upgrade, coverage branches ≥81.6%, `unbound-method` tests slice, and visual reference refresh + 8 allowlist entries cleared. Plan: [todo](../../../plan/todo.md); evaluation: [Phase 99 candidate draft](../../../design/governance/2026-12-16-phase99-candidates.md).
- **Next phase**: after Phase 99, re-evaluate the remaining candidates C / D / E / F and long-term mainlines (not included in this phase).

## 3. Where to Read More

| Topic | Document |
| :--- | :--- |
| Stage summary table and archive links | [Chinese roadmap](../../../plan/roadmap.md) |
| Stage details, acceptance and closeout | [Todo archive index](../../../plan/todo-archive.md) |
| Short-term candidates and tracking items | [Backlog](../../../plan/backlog.md) |
| Long-term mainlines | [Long-term backlog](../../../plan/backlog-long-term.md) |
| Archive policy and thresholds | [Archive governance](../../../plan/archive/index.md) |

> Translation policy: this mirror stays `summary-sync`; it keeps only the current window and links, and does not re-translate per-stage history.
