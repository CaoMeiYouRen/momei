---
source_branch: master
last_sync: 2026-12-10
---

# 墨梅專案路線圖（摘要）

::: warning 翻譯說明
本頁是 [中文原文](../../../plan/roadmap.md) 的**摘要鏡像**；若有差異以中文原文為準。各階段完整正文在中文 [待辦歸檔](../../../plan/todo-archive.md)。
:::

中文 `roadmap.md` 只保留「每個階段一行摘要 + 歸檔索引」，本頁同樣只鏡像目前狀態與閱讀入口。

## 1. 專案概況

墨梅（Momei）是 AI 驅動、原生國際化的開發者部落格平台。同一套技術棧支撐創作（Markdown 編輯器、AI 續寫 / 翻譯 / 配音、播客與語音轉寫）、分發（RSS / Atom / JSON Feed、ActivityPub、微信公眾號與多平台同步、訂閱郵件）、營運（管理端內容、評論、訂閱者、AI 用量、設定、演示模式、安裝精靈）與品質基座（Nuxt 4 SSR、Vitest + Playwright、視覺 parity / 回歸門禁、覆蓋率與靜態規則債斷言）。

## 2. 最新進展

- **第九十五階段已審計歸檔（2026-12-10）**：規則債斷言面收口（`explicit-module-boundary-types` 斷言面 11 → **13 目錄**、`no-unsafe-*` 餘量清理）、治理索引 strict 升為 weekly / PR 必過、分支覆蓋率 **81.26%**（目標 ≥81.4% 依使用者指示延後）、非字階 `font-size` **90 → 85** 與 token **376 / 463（81.21%）**、i18n 重複組 **48 → 40**（90 keys / 17 跨模組）。5 大條目中 4 條閉環，95.3 延後。
- **第九十四階段已審計歸檔（2026-12-09）**：首屏效能收口（CLS **0.204 → 0.014**、桌面 Perf **61 → 81**、LCP **2.41s → 1.67s**）、`no-unsafe-return` 與 `explicit-module-boundary-types` 服務端面清零、分支覆蓋率 **81.03%**。
- **第九十三階段已審計歸檔（2026-12-07）**：`caomei-ui` ^1.6.0、`transition: all` 22 → 0、字號 token **80.09%**、functions **88.31%**。
- **目前無進行中階段**：下一階段在准入閘門，候選登記於中文 [治理索引](../../../design/governance/index.md)。

## 3. 閱讀入口

| 主題 | 文件 |
| :--- | :--- |
| 階段摘要表與歸檔連結 | [中文 roadmap](../../../plan/roadmap.md) |
| 階段正文、驗收與收口記錄 | [待辦歸檔索引](../../../plan/todo-archive.md) |
| 短期候選與待追蹤項 | [backlog](../../../plan/backlog.md) |
| 長期主線 | [長期主線](../../../plan/backlog-long-term.md) |
| 歸檔策略與閾值 | [歸檔治理](../../../plan/archive/index.md) |

> 翻譯方針：本鏡像維持 `summary-sync`，只保留目前窗口與連結，不重譯各階段歷史。
