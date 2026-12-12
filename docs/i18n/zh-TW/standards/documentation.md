---
source_branch: master
last_sync: 2026-12-13
translation_tier: source-only
source_origin: ../../../standards/documentation.md
---

# 文件規範

::: warning 翻譯說明
本頁對應 [中文原文](../../../standards/documentation.md)。若內容有差異，請以中文原文為準。
:::

::: info 中文事實源優先
本頁目前只保留 locale URL 與原文入口，不再承諾持續維護翻譯正文。請改讀 [中文原文](../../../standards/documentation.md) 取得最新內容。
:::

本文檔定義墨梅文件的撰寫、組織、翻譯與維護標準，確保文件同時服務於人類開發者與 AI 智能體。

## 1. 目錄結構

所有文件都應存放於 `docs/`，並依用途分類：

- `docs/guide/`：快速開始、部署、開發與 AI 協作指南
- `docs/standards/`：開發、測試、安全、規劃與文件規範
- `docs/design/`：高層架構、UI、API、資料庫與模組設計
- `docs/plan/`：路線圖、待辦、backlog 與歸檔
- `docs/i18n/<locale>/`：翻譯文件的實體存放路徑

補充約束：

- 對外文檔站 URL 仍維持 `/<locale>/...`，不得把 `i18n/` 暴露為公開路徑。
- 遷移完成後不得再保留或重新建立舊的 `docs/<locale>/`；新增或修改翻譯頁時，只能使用 `docs/i18n/<locale>/`。

## 2. 撰寫要求

- 每個文件只能有一個 H1。
- 標題層級應依序遞進，不要跳級。
- 站內引用必須使用相對路徑。
- 參考類頁面（映射表、規範、索引）優先使用列表與表格；任務類頁面（tutorial / how-to、排障）保留步驟因果、驗證點與失敗回鏈，不以清單取代操作敘述。
- 複雜結構與流程優先用表格、列表與 Mermaid 表達。

## 3. 翻譯頁要求

- 翻譯頁需包含 `source_branch` 與 `last_sync`。
- 頁首需保留翻譯說明，聲明中文原文為準。
- 翻譯頁應在 `docs/i18n/<locale>/` 下盡量保持與中文原文相同的檔名與結構。
- `docs/guide/`：**使用者入口頁 must-sync**——快速開始、部署、功能特性等入口頁依腳本 tier 表維持同步；新增任務型 how-to 允許中文先行，鏡像隨治理批次補齊。
- 若仍發現遺留翻譯頁位於 `docs/<locale>/`，必須在同一變更中移到 `docs/i18n/<locale>/` 並同步刪除舊副本；不得重新建立舊目錄。

## 4. 維護與站點配置

- 新增頁面後，需同步更新 VitePress 的導航與側邊欄。
- 目錄遷移時，必須同時維持 URL 相容性與正確的「編輯此頁」來源路徑。
- 根目錄 `README.md` 與各語言鏡像只保留門戶摘要：專案簡介與核心價值主張、核心特性、快速開始與部署入口，以及與根 README 一致的語言互跳（至少涵蓋中文與英文，其他已發佈語言一併加入）；技術棧只留一行指標，實作細節、治理細則與長篇階段記錄回鏈 `docs/` 事實源。鏡像結構、行數與「快速開始 / 部署命令在前 80 行」等前門口徑，以[文檔前門與分層設計](../../../design/governance/2026-12-13-docs-front-door.md) 與 `scripts/docs/check-line-count.mjs` 為單點。
- 根目錄 README / `README.<locale>.md`、文檔首頁與 quick-start 的門戶摘要閾值，以 `scripts/docs/check-line-count.mjs` 為單點；前門頁面契約（行數、首個程式碼區塊、導覽與內部卡片）見[文檔前門與分層設計](../../../design/governance/2026-12-13-docs-front-door.md)。其餘規劃主文檔的行數閾值見[規劃規範](../../../standards/planning.md)。
- 檢測面涵蓋根 README、`docs/index.md`、`docs/project/index.md`、`docs/plan/` 主文檔、`docs/design/` 總覽與索引、`docs/standards/` 與 `docs/guide/` 全量文檔及活動回歸窗口；閾值由 `pnpm docs:check:line-count` 執行，warning 輸出治理提示，超過 error 線阻斷 `docs:build`、發版前回歸、階段歸檔前回歸與文檔類 Review Gate。
- 除非明確要求，禁止手動修改 `CHANGELOG.md`。
