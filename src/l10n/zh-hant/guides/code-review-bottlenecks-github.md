---
title: "找出 GitHub 組織中的程式碼審查瓶頸"
h1: "找出 GitHub 組織中的程式碼審查瓶頸"
short: "程式碼審查瓶頸"
description: "GitHub 組織中程式碼審查卡在哪裡：負擔過重的審查者、沒人接手的團隊請求、過大的 PR，以及有幫助的 GitHub 設定。"
updated: 2026-12-08
order: 9
faqItems:
  - ["如何查看某個人有多少待處理的審查？", "搜尋 <code>is:pr is:open org:your-org review-requested:LOGIN</code>。Whoships 的「流程健康度」監控項目會自動列出每位有 3 個以上待處理請求的審查者。"]
  - ["round robin 和 load balance 有什麼不同？", "兩者都是 GitHub 團隊審查指派設定。round robin 選擇最久沒收到請求的人；load balance 則以 30 天內每人審查次數相等為目標，並把尚未完成的審查也算進去。"]
  - ["CODEOWNERS 會造成瓶頸嗎？", "有可能。擁有者的檔案有變更時會自動被請求審查，因此一小群負責繁忙區域的人會收到大部分的請求。請分散擁有權，或以團隊作為擁有者並搭配 load balance 指派。"]
---
<p class="answer">程式碼審查通常卡在幾個可預期的地方：什麼都找同一個人審查、沒人接手的團隊請求，以及大到難以審查的拉取請求。要找出它們，請計算每個人待處理的審查請求數量，並找出開啟一天後仍無人審查的拉取請求。Whoships 的「流程健康度」監控項目會把這兩者都顯示在你的 Mac 桌面上。</p>

## 四種常見瓶頸

<div class="table">

| 瓶頸 | 徵兆 | 解決方法 |
|---|---|---|
| 一位審查者負擔過重 | 同一個人有許多待處理的請求 | 團隊指派使用 load balance，增加擁有者 |
| 沒人負責的團隊請求 | 請團隊審查的 PR 一直沒人審查 | 自動從團隊中指派個人 |
| 拉取請求太大 | 大型 PR 等最久，審查也流於表面 | 要求較小的 PR；標示超過一定大小的 PR |
| 審查者在其他時區 | 首次審查總是隔天 | 安排與作者同時區的審查者，或撰寫適合非同步審查的 PR 說明 |

</div>

## 用 GitHub 搜尋找出瓶頸

- 某個人的待辦：`is:pr is:open org:your-org review-requested:LOGIN`
- 尚未審查的拉取請求：`is:pr is:open org:your-org review:none draft:false`
- 某個團隊的待辦：`is:pr is:open team-review-requested:your-org/team-name`

為每位審查者執行第一個搜尋，就能看出誰承擔了主要負擔。

## 有幫助的 GitHub 設定

- **團隊審查指派**（團隊設定 › Code review）：當團隊被請求審查時，GitHub 會改為指派特定成員。*Round robin* 選擇最久沒收到請求的人；*load balance* 以 30 天內審查次數相等為目標，並把尚未完成的審查算進去。狀態設為忙碌的成員會被略過。
- **CODEOWNERS**：擁有者的檔案有變更時會自動被請求審查。請以團隊而非單一個人作為擁有者，並搭配 load balance。
- **排程提醒**（GitHub Team）：在設定的時間把待處理的審查發布到 Slack 或 Teams。

## 讓瓶頸保持可見

Whoships 的[流程健康度監控項目](/zh-hant/watchers/pull-request-cycle-time/)每 15 分鐘重新整理一次，並列出：

- 有 3 個以上待處理請求的審查者（達到 6 個時發出警告）；
- 開啟一天後仍無人審查的拉取請求；
- 變更超過 1,000 行的拉取請求；
- [首次審查時間](/zh-hant/glossary/time-to-first-review/)和[週期時間](/zh-hant/glossary/pull-request-cycle-time/)的中位數。

每位審查者可以在[待我處理](/zh-hant/watchers/pull-requests-waiting-for-my-review/)中看到自己的待辦，每位作者則可以在[我在等待](/zh-hant/watchers/my-pull-requests-waiting-on-review/)中看到自己在等誰。
