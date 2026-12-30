---
source_branch: master
last_sync: 2026-12-30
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
- **Phase 99 archived (2026-12-29)**: "Quality & Performance Continuation" (combination 甲 = H + A + B + G) closed 4/4 big items — caomei-ui 1.9.0 / 1.9.1 upgrade and MultiSelect width override removal, coverage branches **81.69%** (22,947 / 28,089, ≥81.6%) with statements 91.17%, `unbound-method` `tests/**` 50 hits / 16 files → 0 plus `strict-rule-faces` extension, and Refresh Visual Reference run `52317719933` (82 PNG / 60 updated, manifest `2026-12-28T14:47:25.806Z`) with 8 parity allowlist entries cleared. Archive: [todo shard](../../../plan/archive/todo-archive-phases-99.md); evaluation: [Phase 99 candidates](../../../design/governance/2026-12-16-phase99-candidates.md) / [C/D/E/F evaluation](../../../design/governance/2026-12-28-phase99-cdef-evaluation.md).
- **Phase 100 archived (2026-12-30)**: "Performance Baseline Refresh & Governance Closeout" (combination 甲 = D + F + optional I-W05) closed 3/3 big items — CWV desktop / mobile baselines re-collected at commit `de801d05` (home LCP 1.66s / 1.67s, Perf 85 / 97), script path false positive cleared (`documented-missing` 1 → 0) with the first comment-drift batch (141/1/6/176 → 136/0/0/176), and home article-card "Read More" link context fixed with 28-cell UI verification and Lighthouse `link-text` 1. Archive: [todo shard](../../../plan/archive/todo-archive-phases-100.md); evaluation: [next-phase evaluation](../../../design/governance/2026-12-30-next-phase-planning-evaluation.md).
- **Next phase**: no active phase; remaining candidates (C / G / H / E and UI-W04 / W06) await user evaluation and authorization under §4.5.

## 3. Where to Read More

| Topic | Document |
| :--- | :--- |
| Stage summary table and archive links | [Chinese roadmap](../../../plan/roadmap.md) |
| Stage details, acceptance and closeout | [Todo archive index](../../../plan/todo-archive.md) |
| Short-term candidates and tracking items | [Backlog](../../../plan/backlog.md) |
| Long-term mainlines | [Long-term backlog](../../../plan/backlog-long-term.md) |
| Archive policy and thresholds | [Archive governance](../../../plan/archive/index.md) |

> Translation policy: this mirror stays `summary-sync`; it keeps only the current window and links, and does not re-translate per-stage history.
