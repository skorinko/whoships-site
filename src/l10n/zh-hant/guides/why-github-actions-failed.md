---
title: "GitHub Actions 執行為什麼失敗？快速診斷"
h1: "我的 GitHub Actions 執行為什麼失敗？"
short: "GitHub Actions 失敗原因"
description: "快速找出 GitHub Actions 執行失敗的原因：查看失敗的步驟和記錄檔結尾，辨認逾時、磁碟空間和不穩定測試等常見原因。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub Actions 記錄檔中的錯誤在哪裡？", "打開失敗的執行，點按失敗的作業，展開帶有紅色叉號的步驟。錯誤幾乎總是在該步驟最後 20 到 50 行中。"]
  - ["為什麼我的作業失敗了卻沒有錯誤訊息？", "通常是執行器被停止了：作業達到逾時上限、執行被取消，或執行器記憶體或磁碟空間不足。作業的摘要或註解會說明是哪一種。"]
  - ["如何知道測試是否不穩定？", "只重新執行失敗的作業。如果同一個提交在沒有任何修改的情況下通過，這次失敗就是不穩定造成的。Whoships 會標示一週內發生這種情況兩次以上的工作流程。"]
---
<p class="answer">要找出 GitHub Actions 執行失敗的原因，請打開該執行，點按失敗的作業，展開帶有紅色叉號的步驟：原因幾乎總是在該步驟記錄檔的最後幾行。步驟名稱（Test、Lint、Build）在你閱讀任何內容之前就告訴你失敗的類型。逾時、取消或「no space left on device」之類的訊息指向的是執行器，而不是你的程式碼。</p>

## 三個步驟讀懂失敗

1. **查看檢查的結論**。在拉取請求上，顯示 *Cancelled* 或 *Timed out* 的檢查，失敗原因與顯示 *Failure* 的不同。Cancelled 通常表示較新的推送取代了這次執行。
2. **查看失敗步驟的名稱**。打開作業。第一個帶有紅色叉號的步驟就是失敗的那個：`Run tests`、`Lint`、`Build`、`Deploy`、`Migrate database`。光看這個就知道是誰的問題。
3. **閱讀該步驟記錄檔的結尾**。捲動到失敗步驟的底部。測試執行器會在那裡印出失敗摘要；編譯器則會在稍微上方印出第一個錯誤。如果記錄檔很長，可以在記錄檔檢視右上角的搜尋框中搜尋 `error`、`FAIL` 或 `Error:`。

## 常見原因及其樣貌

<div class="table">

| 原因 | 典型記錄行 | 該怎麼做 |
|---|---|---|
| 測試失敗 | `FAIL`、`AssertionError`、`1 failed` | 修正測試或程式碼；如果已知不穩定，就重新執行 |
| Lint 或型別 | `error  'x' is defined but never used`、`TS2322` | 在本機執行 linter 或型別檢查器 |
| 建置錯誤 | `error:`、`cannot find module`、編譯器回傳的 `exit code 1` | 檢查相依套件和 lockfile |
| 逾時 | `The job running on runner … has exceeded the maximum execution time` | 提高 `timeout-minutes` 或加快作業 |
| 磁碟空間不足 | `No space left on device` | 清除快取或 Docker 映像，或使用更大的執行器 |
| 記憶體不足 | `Killed`、`exit code 137`、`JavaScript heap out of memory` | 降低平行度或提高記憶體上限 |
| 網路 | `ETIMEDOUT`、`Could not resolve host`、`429 Too Many Requests` | 重試、快取相依套件，或查看套件登錄庫的狀態 |
| 權限 | `Resource not accessible by integration`、`403` | 為 `GITHUB_TOKEN` 設定 `permissions:`，或檢查 secrets |
| 無效的工作流程 | `Invalid workflow file` | 修正 YAML；GitHub 會顯示是哪一行 |
| 等待核准 | 執行正在等待某個環境 | 由審查者核准該部署 |

</div>

也請查看 [githubstatus.com](https://www.githubstatus.com)：當 GitHub Actions 發生事故時，許多執行會同時失敗，原因與你的程式碼毫無關係。

## 是不穩定造成的嗎？

點按 **Re-run jobs › Re-run failed jobs**。如果同一個提交在沒有修改的情況下通過，這次失敗就是不穩定造成的。一次不穩定的執行只是雜訊。但同一個工作流程一週內好幾次都要重試才通過，就是值得修正的問題，因為大家會習慣忽略紅色的建置。

## 不打開記錄檔就看到原因

[Whoships](/zh-hant/watchers/github-actions-failures/) 會替你讀取失敗。對於你自己的拉取請求，它的「待我處理」監控項目會直接在小工具中顯示檢查失敗的原因：測試、Lint、型別檢查、建置、安全性掃描、部署、資料庫遷移、逾時、已取消、磁碟空間不足、記憶體不足、網路、合併衝突、拒絕存取、無效的工作流程、需要核准或執行器問題。它根據檢查的結論、失敗步驟的名稱和作業記錄檔的結尾判斷原因，每份記錄檔只讀取一次。

對於整個組織，[CI 健康度監控項目](/zh-hant/watchers/github-actions-failures/)會列出經常失敗的工作流程、不穩定的工作流程、變慢 30% 的工作流程、執行器排隊時間和離線的自行託管執行器，而[「需要注意」監控項目](/zh-hant/watchers/red-ci-force-pushes/)會在 `main` 變紅時發出警告。
