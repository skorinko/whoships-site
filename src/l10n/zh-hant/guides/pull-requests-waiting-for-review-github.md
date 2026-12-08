---
title: "查看 GitHub 組織中所有待你審查的 PR"
h1: "查看整個組織中所有等待你審查的拉取請求"
short: "等待你審查的 PR"
description: "找出一個 GitHub 組織中所有等待你審查的拉取請求（包括團隊請求）的四種方法，從搜尋篩選器到 Mac 小工具。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["如何在 GitHub 上找到請我審查的拉取請求？", "搜尋 <code>is:pr is:open review-requested:@me</code>，或打開 github.com/pulls/review-requested。加上 <code>org:your-org</code> 即可限定在一個組織。"]
  - ["review-requested:@me 包含請我所屬團隊審查的請求嗎？", "包含。<code>review-requested:@me</code> 包含向你所屬團隊提出的請求。若只要指名給你本人的請求，請使用 <code>user-review-requested:@me</code>。"]
  - ["可以在 Mac 桌面上看到這些審查請求嗎？", "可以。Whoships 在「待我處理」監控項目中顯示它們，以桌面小工具、選單列和桌面儀表板呈現，每 3 分鐘重新整理一次。"]
---
<p class="answer">要查看一個 GitHub 組織中所有等待你審查的拉取請求，請在 GitHub 上搜尋 <code>is:pr is:open review-requested:@me org:your-org</code>。它會列出向你和你的團隊提出的請求。如果想不開瀏覽器分頁就隨時看到這個列表，像 Whoships 這樣的 Mac App 可以把它顯示為桌面小工具，並放在選單列中。</p>

## 1. 使用 GitHub 的搜尋篩選器

GitHub 的拉取請求搜尋能辨識審查是向誰請求的。把下列任一項貼到 github.com 頂端的搜尋框，並替換 `your-org`：

<div class="table">

| 你想要的 | 搜尋 |
|---|---|
| 所有等待你或你的團隊的項目 | `is:pr is:open review-requested:@me org:your-org` |
| 只有指名給你本人的請求 | `is:pr is:open user-review-requested:@me org:your-org` |
| 向某個團隊提出的請求 | `is:pr is:open team-review-requested:your-org/team-name` |
| 你審查過但尚未核准的 PR | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

把最常用的那一個加入書籤。列表在載入時是準確的，但它不會更新，有新項目時也不會通知你。

## 2. 使用 Pull requests 儀表板

GitHub 的 [Pull requests 儀表板](https://github.com/pulls)自 2026 年 7 月起正式推出，其中的收件匣包含審查請求、需要修正的你的拉取請求（例如 CI 失敗或有新留言）以及可以合併的拉取請求，還有 **Review requested** 等篩選器。它涵蓋你所屬的每個組織，所以如果只在乎其中一個，請加上 `org:` 篩選器。只要你一直開著瀏覽器分頁並重新載入，它就是最好的免費檢視方式。

## 3. 依靠通知

GitHub 會為每個審查請求傳送通知，你可以用 `reason:review-requested` 篩選收件匣。通知記錄的是發生過的事，而不是仍在等待的事：PR 合併後請求仍留在收件匣中，而你標記為完成時它就會離開，即使審查還沒做。通知適合當作提醒，比較不適合當作待辦清單。

## 4. 把列表放到桌面上

[Whoships](/zh-hant/github-widgets-mac/) 是一款讓列表一直呈現在你眼前的 Mac App。它的[「待我處理」監控項目](/zh-hant/watchers/pull-requests-waiting-for-my-review/)會針對你選擇的組織顯示：

- 請你或你的團隊審查的拉取請求；
- CI 失敗的你的拉取請求及原因（測試、Lint、建置、逾時、磁碟空間不足等）；
- 有合併衝突或被要求修改的你的拉取請求，以及可以合併的拉取請求。

它每 3 分鐘重新整理一次，以桌面小工具、[選單列](/zh-hant/github-menu-bar-app-mac/)中的數字和[桌面儀表板](/zh-hant/github-dashboard-mac/)上的卡片呈現。項目完成後就會從列表中消失，因為 Whoships 從 GitHub 讀取的是目前的狀態，而不是事件動態。它只會讀取資料，從不核准、留言或合併。

## 該用哪一種？

<div class="table">

| | 搜尋篩選器 | Pull requests 儀表板 | 通知 | Whoships |
|---|---|---|---|---|
| 團隊請求 | 是 | 是 | 是 | 是 |
| 僅限單一組織 | 加上 `org:` | 加上篩選器 | 加上篩選器 | 是 |
| 自動更新 | 否 | 否 | 是 | 每 3 分鐘 |
| 完成後消失 | 是 | 是 | 否 | 是 |
| CI 失敗的你的 PR | 否 | 是 | 部分 | 是，附帶原因 |
| 瀏覽器之外 | 否 | 否 | 行動 App | 小工具、選單列、桌面 |
| 價格 | 免費 | 免費 | 免費 | 免費 14 天，之後一次性 €19.99 |

</div>

如果你一天查看兩次審查，加入書籤的搜尋就夠了。如果審查是你工作的一大部分，例如資深工程師或團隊負責人，一個留在螢幕上並自動更新的列表能省去來回奔波。
