---
source_branch: master
last_sync: 2026-12-29
---

# ロードマップ要約

::: warning Translation Notice
このページは [中国語原文](../../../plan/roadmap.md) の**要約ミラー**です。差異がある場合は中国語原文を優先します。各段階の詳細は中国語の [todo アーカイブ](../../../plan/todo-archive.md) にあります。
:::

中国語 `roadmap.md` は「段階ごとに 1 行の要約 + アーカイブへの索引」だけを保持します。このページも同じ方針で、現在の状況と参照先のみを載せます。

## 1. プロジェクト概要

Momei は AI 駆動・ネイティブ国際化の開発者向けブログプラットフォームです。制作（Markdown エディタ、AI 執筆 / 翻訳 / 音声、ポッドキャスト、ASR）、配信（RSS / Atom / JSON Feed、ActivityPub、WeChat と各種同期、ニュースレター）、運用（管理画面、コメント、購読者、AI 利用量、設定、デモモード、インストーラ）、品質基盤（Nuxt 4 SSR、Vitest + Playwright、視覚 parity / 回帰ゲート、カバレッジと静的ルール負債の断言）を 1 つのスタックで支えます。

## 2. 最新状況

- **第 98 段階はアーカイブ済み（2026-12-15）**: 「ガバナンス継続（ルール負債、コンポーネント整合、UI / ドキュメント収束）」は 4/4 大項目をクローズ — ルール負債第 15 バッチ（断言固定化と 3 ルールの error 昇格）、UI 非スケール 85 → 65（token 85.56%、1 件 feedback 視覚ロールバック、9 値は人手レビュー待ち + ダーク tint S2 登録）、caomei-ui 1.7.0 採用整合、ドキュメント圧縮と line-count ゲート統合。アーカイブ: [todo シャード](../../../plan/archive/todo-archive-phases-98.md)；評価: [第 98 段階候補草案](../../../design/governance/2026-12-15-phase98-candidates.md)。
- **第 97 段階はアーカイブ済み（2026-12-13）**: 「品質継続（カバレッジ、音声直結の修正、i18n 収束）」は 3/3 大項目をクローズ — branches **81.43%**（22,969 / 28,208）、`CONNECTING` 中の `stop()` による `use-asr-direct` のハング修正、重複メッセージグループ **40 → 32**（74 keys / 17 クロスモジュール）。アーカイブ: [todo シャード](../../../plan/archive/todo-archive-phases-97.md)；カバレッジ再計算: [ギャップ記録](../../../design/governance/2026-12-09-phase95-coverage-gap.md) §6。
- **第 99 段階はアーカイブ済み（2026-12-29）**: 「品質とパフォーマンスの継続」（組み合わせ甲 = H + A + B + G）は 4/4 大項目をクローズ — caomei-ui 1.9.0 / 1.9.1 アップグレードと MultiSelect 幅上書きの収束、カバレッジ branches **81.69%**（22,947 / 28,089、≥81.6%）、statements 91.17%、`unbound-method` `tests/**` 50 ヒット / 16 ファイル → 0 と `strict-rule-faces` 拡張、Refresh Visual Reference run `52317719933`（82 PNG 中 60 更新、manifest `2026-12-28T14:47:25.806Z`）で parity allowlist 8 件をゼロ化。アーカイブ: [todo シャード](../../../plan/archive/todo-archive-phases-99.md)；評価: [第 99 段階候補草案](../../../design/governance/2026-12-16-phase99-candidates.md) / [C/D/E/F 評価](../../../design/governance/2026-12-28-phase99-cdef-evaluation.md)。
- **次の段階**: [C/D/E/F 評価](../../../design/governance/2026-12-28-phase99-cdef-evaluation.md) に従い次段階候補を再評価します（D と F を優先推奨、C は設計確認が必要、E は短期候補 #5 を維持）。
- **候補とバックログ**: 短期候補と長期の主線は [短期候補](../../../plan/backlog.md) と [長期バックログ](../../../plan/backlog-long-term.md) を参照してください。

## 3. 参照先

| 項目 | ドキュメント |
| :--- | :--- |
| 段階要約表とアーカイブ索引 | [中国語 roadmap](../../../plan/roadmap.md) |
| 段階の詳細・受入基準・収束記録 | [todo アーカイブ索引](../../../plan/todo-archive.md) |
| 短期候補と追跡項目 | [backlog](../../../plan/backlog.md) |
| 長期主线 | [長期バックログ](../../../plan/backlog-long-term.md) |
| アーカイブ方針としきい値 | [アーカイブ治理](../../../plan/archive/index.md) |

> 翻訳方針: このミラーは `summary-sync` とし、現在のウィンドウとリンクのみを保持します。段階履歴の再翻訳は行いません。
