---
title: "用 GitHub 桌面儀表板主持站立會議"
h1: "用 GitHub 儀表板主持站立會議"
short: "用 GitHub 儀表板開站立會議"
description: "用 GitHub 資料縮短站立會議：每個人在做什麼、交付了什麼、哪些卡在審查、哪裡出了問題，會議前就準備好。"
updated: 2026-12-08
order: 7
faqItems:
  - ["站立會議能完全靠 GitHub 資料非同步進行嗎？", "部分可以。分支、拉取請求和合併能顯示大家在做什麼、交付了什麼。但它們看不出計畫、擔憂或 GitHub 之外的工作，這些部分請保留簡短的書面或口頭更新。"]
  - ["工單編號從哪裡來？", "Whoships 依「設定 › 規則」中的模式，在分支名稱和拉取請求標題中找出 ENG-123 之類的編號，因此不必連接 Jira 或 Linear，兩者的編號都會出現。"]
  - ["應該在共用螢幕上顯示儀表板嗎？", "在會議中很好用：在分享螢幕的那台 Mac 上開啟桌面儀表板即可。每個人那一列的資訊，都是組織中任何人在 GitHub 上本來就看得到的。"]
---
<p class="answer">站立會議要談的大部分內容，GitHub 裡早就有了：每個人在做什麼、昨天交付了什麼，以及哪些拉取請求在等待審查。在會議前看一下，或直接分享到螢幕上，站立會議就能專注在阻礙，而不是報告進度。Whoships 會把這些資訊集中在你 Mac 桌面上的一個檢視中。</p>

## GitHub 已經知道的昨天和今天

<div class="table">

| 站立會議的問題 | 在 GitHub 上的位置 | 在 Whoships 中 |
|---|---|---|
| 你昨天做了什麼？ | 已合併的拉取請求和推送 | [誰在做什麼](/zh-hant/watchers/who-is-working-on-what/)：最近 48 小時交付的內容 |
| 你今天要做什麼？ | 本週推送的分支、開啟中的拉取請求 | 誰在做什麼：分支、開啟中的 PR、工單編號 |
| 有什麼阻礙你？ | 等待審查或 CI 的拉取請求 | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/)以及每個人的[我在等待](/zh-hant/watchers/my-pull-requests-waiting-on-review/) |
| 有東西壞掉嗎？ | `main` 上的 CI 失敗、緊急修正 | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) |

</div>

## 三個步驟，十分鐘的站立會議

1. **會議前兩分鐘，看一下儀表板**。從選單列開啟[桌面儀表板](/zh-hant/github-dashboard-mac/)。「誰在做什麼」列出每個人的分支、開啟中的拉取請求和工單編號，以及他們最近 48 小時合併的內容。
2. **先處理出問題的地方**。如果「需要注意」顯示 `main` 上的 CI 失敗或緊急修正，就先談這個。
3. **接著輪流只談阻礙**。「流程健康度」列出開啟一天後仍無人審查的拉取請求、停滯的拉取請求，以及有 3 個以上待處理請求的審查者。針對這些提問，並讓大家補充 GitHub 顯示不出來的事。

## 不用 Whoships 的做法

這些大部分都可以直接從 GitHub 取得：

- 昨天以來已合併的拉取請求：搜尋 `is:pr is:merged org:your-org merged:>=2026-12-07`。
- 依人列出開啟中的拉取請求：`is:pr is:open org:your-org author:LOGIN`。
- 等待首次審查的拉取請求：`is:pr is:open org:your-org review:none draft:false`。

每個人都要搜尋好幾次，這就是大多數團隊不這麼做的原因。而這正是 Whoships 每 15 分鐘在背景替你做的工作。

## 保持公平

「誰在做什麼」顯示的是 GitHub 上的活動，而不是付出或價值。正在結對程式設計、審查、撰寫文件或除錯正式環境的人，可能沒有任何新分支。請用這個檢視來開啟對話，而不是評斷對話。更多內容請參閱[給工程經理的 Whoships](/zh-hant/for/engineering-managers/)。
