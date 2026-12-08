---
title: "GitHub Actions 為什麼很慢？排隊時間與執行時間"
h1: "GitHub Actions 為什麼很慢？排隊時間與執行時間"
short: "GitHub Actions 很慢"
description: "CI 慢是因為作業在等執行器，還是因為執行太久？如何在 GitHub Actions 中分辨、各方案的並行上限，以及該先修正什麼。"
updated: 2026-12-08
order: 15
faqItems:
  - ["GitHub 託管執行器可以同時執行多少個作業？", "標準執行器：Free 為 20 個、Pro 為 40 個、Team 為 60 個、Enterprise 為 500 個；macOS 作業在 Free、Pro 和 Team 上可同時執行 5 個，Enterprise 為 50 個。超過上限的作業會在佇列中等待。"]
  - ["在哪裡可以看到排隊時間？", "在組織或儲存庫的 Insights 中，Actions performance metrics 會顯示平均排隊時間、執行時間和作業失敗率，並可依工作流程、作業、執行器類型和作業系統細分。"]
  - ["作業的預設逾時是多少？", "GitHub 託管執行器上的作業為 360 分鐘（6 小時）。請設定較低的 <code>timeout-minutes</code>，讓卡住的作業盡快失敗。"]
---
<p class="answer">GitHub Actions 感覺很慢，原因不外乎兩種：作業在佇列中等待空閒的執行器，或作業本身執行太久。當你達到方案的並行上限，或自行託管執行器忙碌或離線時，排隊時間就會增加；執行時間則隨著測試、建置和快取而增加。在做任何修改之前，先查看 GitHub 的 Actions performance metrics，確認是哪一種。</p>

<p class="small">GitHub 的相關資訊已於 2026 年 12 月 8 日在 GitHub Docs 和 GitHub changelog 中核對。</p>

## 排隊時間還是執行時間？

<div class="table">

| 症狀 | 可能原因 | 首先該做的修正 |
|---|---|---|
| 作業顯示「Queued」好幾分鐘 | 達到並行上限，或自行託管執行器忙碌或離線 | 減少每次推送的平行作業、增加執行器、用 `concurrency` 取消過時的執行 |
| macOS 作業特別慢才開始 | macOS 並行數低（大多數方案為 5） | 只在 macOS 上執行真正需要 macOS 的部分 |
| 以前很短的執行變長了 | 測試或建置變大、快取未命中 | 快取相依套件、拆分測試、檢查有什麼變化 |
| 隨機出現的長時間執行 | 網路、套件登錄庫、互相干擾的執行器 | 下載時重試、設定逾時、使用更大的執行器 |

</div>

## 各方案的並行上限

<div class="table">

| 方案 | 並行作業 | 同時執行的 macOS 作業 |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

在 Team 和 Enterprise 上，更大的執行器最多允許 1,000 個並行作業。GitHub 託管執行器上的作業最多可執行 6 小時，預設的 `timeout-minutes` 為 360，而等待自行託管執行器的作業最多會在佇列中等待 24 小時。

## 在 GitHub 上該看哪裡

- **Actions performance metrics**（組織或儲存庫的 Insights，所有 GitHub Cloud 方案）：平均排隊時間、平均執行時間和作業失敗率，可依工作流程、作業、儲存庫、作業系統和執行器類型查看，最多保留一年的歷史。
- **Settings › Actions › Runners**：自行託管執行器的狀態，分為 Idle、Active 或 Offline。

## 先減少浪費的執行

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

這會在新的推送到來時取消該分支較舊的執行，通常是縮短佇列最省錢的方法。

## 持續留意

Whoships 的 [CI 健康度監控項目](/zh-hant/watchers/github-actions-failures/)每小時重新整理一次，顯示 7 天成功率、執行時間中位數、執行器排隊時間（第 90 百分位數），並標示作業等待超過 5 分鐘的儲存庫、最近執行變慢 30% 的工作流程、離線的自行託管執行器（需要組織管理員存取權），以及 CI 時間都花在哪裡。另請參閱 [GitHub Actions 中的不穩定測試](/zh-hant/guides/flaky-tests-github-actions/)。
