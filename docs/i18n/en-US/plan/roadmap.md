---
source_branch: master
last_sync: 2026-12-10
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

- **Stage 95 archived (2026-12-10)**: rule-debt assertion-surface closeout (`explicit-module-boundary-types` assertion surface 11 → **13 directories**, `no-unsafe-*` residuals cleared), governance-index strict gate promoted to weekly / PR blocking, branch coverage **81.26%** (target ≥81.4% deferred by the user), non-scale `font-size` **90 → 85** with tokens **376 / 463 (81.21%)**, and i18n duplicate groups **48 → 40** (90 keys / 17 cross-module). 4 of 5 items closed; 95.3 deferred.
- **Stage 94 archived (2026-12-09)**: first-screen performance closure (CLS **0.204 → 0.014**, desktop Performance **61 → 81**, LCP **2.41s → 1.67s**), `no-unsafe-return` and `explicit-module-boundary-types` server-surface zeroing, branch coverage **81.03%**.
- **Stage 93 archived (2026-12-07)**: `caomei-ui` ^1.6.0, `transition: all` 22 → 0, font-size tokens **80.09%**, functions **88.31%**.
- **No stage in progress**: the next stage is at the admission gate; candidates are registered under the Chinese [governance index](../../../design/governance/index.md).

## 3. Where to Read More

| Topic | Document |
| :--- | :--- |
| Stage summary table and archive links | [Chinese roadmap](../../../plan/roadmap.md) |
| Stage details, acceptance and closeout | [Todo archive index](../../../plan/todo-archive.md) |
| Short-term candidates and tracking items | [Backlog](../../../plan/backlog.md) |
| Long-term mainlines | [Long-term backlog](../../../plan/backlog-long-term.md) |
| Archive policy and thresholds | [Archive governance](../../../plan/archive/index.md) |

> Translation policy: this mirror stays `summary-sync`; it keeps only the current window and links, and does not re-translate per-stage history.
