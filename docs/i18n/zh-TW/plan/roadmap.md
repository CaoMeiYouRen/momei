---
source_branch: master
last_sync: 2026-12-28
---

# 墨梅專案路線圖（摘要）

::: warning 翻譯說明
本頁是 [中文原文](../../../plan/roadmap.md) 的**摘要鏡像**；若有差異以中文原文為準。各階段完整正文在中文 [待辦歸檔](../../../plan/todo-archive.md)。
:::

中文 `roadmap.md` 只保留「每個階段一行摘要 + 歸檔索引」，本頁同樣只鏡像目前狀態與閱讀入口。

## 1. 專案概況

墨梅（Momei）是 AI 驅動、原生國際化的開發者部落格平台。同一套技術棧支撐創作（Markdown 編輯器、AI 續寫 / 翻譯 / 配音、播客與語音轉寫）、分發（RSS / Atom / JSON Feed、ActivityPub、微信公眾號與多平台同步、訂閱郵件）、營運（管理端內容、評論、訂閱者、AI 用量、設定、演示模式、安裝精靈）與品質基座（Nuxt 4 SSR、Vitest + Playwright、視覺 parity / 回歸門禁、覆蓋率與靜態規則債斷言）。

## 2. 當前狀態

- **已歸檔階段**：第九十八階段「治理續航（規則債、組件庫對齊與 UI / 文檔收口）」已於 2026-12-15 審計歸檔（4/4 大條目閉環）：規則債第十五批（斷言固化與三條規則升 error）、UI 非字階 85 → 65（token 85.56%，1 條 feedback 視覺回退，9 檔待人工審查 + 暗色 tint S2 登記）、caomei-ui 1.7.0 消費對齊、文檔壓縮與 line-count 門禁併入。歸檔見[待辦分片](../../../plan/archive/todo-archive-phases-98.md)，評估見[第九十八階段候選草案](../../../design/governance/2026-12-15-phase98-candidates.md)。
- **已歸檔階段**：第九十七階段「品質續航（覆蓋率、語音直連修復與 i18n 收斂）」已於 2026-12-13 審計歸檔（3/3 大條目閉環）：branches **81.43%**（22,969 / 28,208）、`use-asr-direct` 在 `CONNECTING` 階段 `stop()` 的懸掛修復、重複訊息組 **40 → 32**（74 keys / 17 跨模組）。歸檔見[待辦分片](../../../plan/archive/todo-archive-phases-97.md)，覆蓋率複算見[缺口記錄](../../../design/governance/2026-12-09-phase95-coverage-gap.md) §6。
- **已歸檔階段**：第九十六階段「文檔前門與分層」已於 2026-12-13 審計歸檔（3/3 大條目閉環）：README / 文檔首頁 / quick-start 五語收斂、側欄使用 / 開發 / 參考 / 項目四組、專案門戶與四個 how-to；docs 門禁與 1440 / 375 核驗通過。歸檔見[待辦分片](../../../plan/archive/todo-archive-phases-96.md)，設計工件見[文檔前門與分層設計](../../../design/governance/2026-12-13-docs-front-door.md)。
- **第九十九階段（2026-12-26 → 2026-12-28）**：「品質與效能續航」（組合甲 = H + A + B + G）— 99.1 caomei-ui 1.9.0/1.9.1 升級、99.2 覆蓋率 branches 81.69%（≥81.6%）、99.3 `unbound-method` `tests/**` 清零、99.4 經 Refresh Visual Reference run 52317719933 刷新視覺參考態並清零 8 條 allowlist（待階段歸檔）；C/D/E/F 評估已落檔。執行面見[待辦事項](../../../plan/todo.md)，評估見[第九十九階段候選草案](../../../design/governance/2026-12-16-phase99-candidates.md) 與 [C/D/E/F 評估](../../../design/governance/2026-12-28-phase99-cdef-evaluation.md)。
- **下一階段**：第九十九階段歸檔後，依候選草案剩餘項（C / D / E / F）與長期主線重新評估；C / D / E / F 與觀察項不納入本階段。
- **候選與積壓**：短期候選與長期主線見[長期規劃與積壓項](../../../plan/backlog.md) 與[長期主線](../../../plan/backlog-long-term.md)。

## 3. 閱讀入口

| 主題 | 文件 |
| :--- | :--- |
| 階段摘要表與歸檔連結 | [中文 roadmap](../../../plan/roadmap.md) |
| 階段正文、驗收與收口記錄 | [待辦歸檔索引](../../../plan/todo-archive.md) |
| 短期候選與待追蹤項 | [backlog](../../../plan/backlog.md) |
| 長期主線 | [長期主線](../../../plan/backlog-long-term.md) |
| 歸檔策略與閾值 | [歸檔治理](../../../plan/archive/index.md) |

> 翻譯方針：本鏡像維持 `summary-sync`，只保留目前窗口與連結，不重譯各階段歷史。
