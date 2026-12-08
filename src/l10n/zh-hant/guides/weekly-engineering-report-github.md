---
title: "用 GitHub 資料製作每週工程報告"
h1: "從 GitHub 製作每週工程報告"
short: "從 GitHub 製作每週工程報告"
description: "每週工程報告該放什麼、每個數字在 GitHub 中從哪裡來，以及如何在幾分鐘內整理好，而不是花一小時搜尋。"
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub 有組織的每週摘要嗎？", "沒有涵蓋整個組織的摘要。每個儲存庫的 Insights › Pulse 預設顯示最近七天，Pull requests 儀表板則顯示你自己的工作。"]
  - ["每週報告應該放哪些數字？", "少數幾個能反映流程和穩定性的數字：交付了什麼、部署和失敗、卡在審查的拉取請求、CI 健康度，以及尚未處理的重大安全性警示。不要放每個人的計數。"]
  - ["Whoships 可以替我寄送報告嗎？", "不行。Whoships 在你的 Mac 上顯示數字，你再把重要的部分拷貝到報告中。它沒有伺服器，也不會傳送任何東西。"]
---
<p class="answer">一份有用的每週工程報告會回答四個問題：交付了什麼、交付狀況如何、工作卡在哪裡，以及有什麼風險。這些全都可以來自 GitHub：已合併的拉取請求、部署、等待審查的拉取請求、CI 結果和安全性警示。GitHub 沒有涵蓋整個組織的每週摘要，所以你只能逐一從各儲存庫收集，或使用已經整理好這些資料的工具。</p>

<p class="small">GitHub 的相關資訊已於 2026 年 12 月 8 日在 GitHub Docs 中核對。</p>

## 該包含什麼

<div class="table">

| 區段 | 數字 | 在 GitHub 中 | 在 Whoships 中 |
|---|---|---|---|
| 已交付 | 值得一提的已合併拉取請求 | `is:pr is:merged org:your-org merged:>=DATE` | [誰在做什麼](/zh-hant/watchers/who-is-working-on-what/)、[活躍儲存庫](/zh-hant/watchers/active-repositories/) |
| 交付 | 部署、前置時間、失敗、恢復時間 | 各儲存庫的 Deployments 頁面 | [交付（DORA）](/zh-hant/watchers/dora-metrics/) |
| 流程 | 停滯的 PR、首次審查時間、週期時間 | 搜尋篩選器 | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/) |
| 穩定性 | 變紅的 `main`、緊急修正、不穩定的工作流程 | 各儲存庫的 Actions 分頁 | [需要注意](/zh-hant/watchers/red-ci-force-pushes/)、[CI 健康度](/zh-hant/watchers/github-actions-failures/) |
| 風險 | 重大警示、未受保護的分支 | 組織的 Security 分頁 | [安全性](/zh-hant/watchers/security-alerts/) |

</div>

## GitHub 能幫上忙的地方

- **Pulse**（儲存庫的 Insights › Pulse）彙整最近七天：開啟和合併的拉取請求、議題和提交。一次只能看一個儲存庫。
- 位於 github.com/pulls 的 **Pull requests 儀表板**涵蓋你在各組織中自己的拉取請求。
- 使用 `org:` 限定詞的**搜尋**可以涵蓋整個組織，但一次只能回答一個問題。

## 15 分鐘的例行流程

1. 星期五早上打開[桌面儀表板](/zh-hant/github-dashboard-mac/)。
2. 拷貝「交付」的數字及其趨勢。
3. 記下「流程健康度」中停滯的拉取請求和審查瓶頸，並用一句話寫下你打算怎麼處理。
4. 列出「需要注意」和「CI 健康度」中失敗的建置、緊急修正和不穩定的工作流程。
5. 加上尚未處理的重大安全性警示和分支保護缺口。

## 聚焦在團隊

報告流程和穩定性，而不是個人。每個人的拉取請求數量完全無法說明價值，還會把行為往錯誤的方向引導。Whoships 的[活躍成員](/zh-hant/watchers/team-activity/)是用來發現負擔過重的審查者，而不是用來寫報告的。更多內容請參閱[給工程經理的 Whoships](/zh-hant/for/engineering-managers/)。
