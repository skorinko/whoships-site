---
title: "工程經理的 Whoships：一眼掌握團隊"
h1: "工程經理的 Whoships"
short: "給工程經理"
description: "工程經理如何使用 Whoships：誰在做什麼、審查瓶頸、週期時間和 DORA 交付指標，全部來自 GitHub 資料，呈現在 Mac 桌面上。"
updated: 2026-12-08
order: 2
faqItems:
  - ["Whoships 是開發者生產力追蹤工具嗎？", "不是。它顯示的是組織中每個人本來就能在 GitHub 上看到的分支、拉取請求和執行。「活躍成員」計算的是活動而不是績效，而且 Whoships 不保留任何個人的歷史紀錄。"]
  - ["我可以和團隊分享這些數字嗎？", "Whoships 是你 Mac 上的個人檢視。許多經理會在站立會議或回顧會議時把桌面儀表板投到螢幕上，而不是寄送報告。"]
  - ["它會連接 Jira 或 Linear 嗎？", "不會。「誰在做什麼」會在分支名稱和拉取請求標題中找出 ENG-123 之類的工單編號，因此不必連接任何一個工具就能顯示。"]
---
<p class="answer">工程經理需要知道工作卡在哪裡、交付趨勢如何，又不想一直詢問進度或打開指標平台。Whoships 在你的 Mac 上根據 GitHub 呈現這些資訊：誰在做什麼、哪些拉取請求在等待審查以及在等誰、週期時間，以及四項 DORA 指標，全都在背景重新整理。</p>

## 工程經理需要看到什麼？

<div class="table">

| 問題 | 監控項目 | 重新整理 |
|---|---|---|
| 現在每個人都在做什麼？ | [誰在做什麼](/zh-hant/watchers/who-is-working-on-what/) | 15 分鐘 |
| 審查卡在哪裡？誰的請求太多？ | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/) | 15 分鐘 |
| 我們交付得多快、多安全？ | [交付（DORA）](/zh-hant/watchers/dora-metrics/) | 60 分鐘 |
| 現在有地方出問題嗎？ | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) | 15 分鐘 |
| 這週是誰在扛審查？ | [活躍成員](/zh-hant/watchers/team-activity/) | 15 分鐘 |

</div>

## 融入你的例行工作

- **站立會議前**：「誰在做什麼」列出每個人的分支、開啟中的拉取請求、工單編號，以及最近 48 小時交付的內容。站立會議就能專注在阻礙上。請參閱[用桌面儀表板主持站立會議](/zh-hant/guides/standup-from-github-dashboard/)。
- **一對一會談時**：「流程健康度」顯示等待最久的拉取請求，以及有三個以上待處理請求的審查者。這比「最近怎麼樣？」更適合當作開場。
- **每月**：「交付」顯示部署頻率、前置時間、變更失敗率和恢復時間，各自附帶趨勢。詳情請參閱[從 GitHub 衡量 DORA 指標](/zh-hant/guides/dora-metrics-github/)。

## Whoships 刻意不做的事

它不為開發者排名、不追蹤工時，也不保留個人的歷史紀錄。「活躍成員」被標示為活動，因為拉取請求的數量完全無法說明工作的價值。請用它找出負擔過重的審查者和變得安靜的人，然後和他們聊聊。

## Whoships 還是指標平台？

如果你需要為許多團隊分別計算數字，並附帶歷史紀錄和基準比較向上報告，LinearB 或 Swarmia 之類的平台是更好的工具。如果你帶領一個或幾個團隊，希望這些訊號就在日常工作旁邊，一次性 €19.99 的 Whoships 就夠了。請參閱 [Whoships 與工程指標平台比較](/zh-hant/compare/whoships-vs-engineering-metrics-platforms/)。

[下載 Whoships](/download)，用範例資料試用，不需要帳號。
