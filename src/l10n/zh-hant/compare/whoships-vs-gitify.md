---
title: "Whoships 與 Gitify：Mac 選單列上的 GitHub"
h1: "Whoships 與 Gitify 比較"
short: "Whoships 與 Gitify"
description: "Gitify 是適用於 Mac、Windows 和 Linux 的免費 GitHub 通知選單列 App。Whoships 則在小工具中顯示組織的 PR、CI 和指標。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Gitify 是做什麼的？", "Gitify 在選單列或系統匣中顯示你來自 GitHub 以及 GitLab、Gitea、Forgejo、Codeberg 和 Bitbucket 的通知，並提供原生通知。它免費且開放原始碼。"]
  - ["Whoships 能取代 GitHub 通知嗎？", "不能完全取代。Whoships 顯示的是需要你處理的事項的目前狀態，而不是每一個事件。提及和討論留言仍會以 GitHub 通知的形式送達。"]
  - ["哪一個能在 Windows 上使用？", "Gitify 可在 macOS、Windows 和 Linux 上執行。Whoships 僅支援 Mac。"]
---
<p class="answer">Gitify 和 Whoships 都位於 Mac 選單列，但 Gitify 是通知用戶端，Whoships 則是組織儀表板。Gitify 顯示你未讀的 GitHub 通知，免費，且支援所有桌面平台。Whoships 顯示在一個 GitHub 組織中仍在等待你的事項，以及全組織的 CI、流程、DORA 和安全性，呈現在小工具和桌面上。</p>

<p class="small">Gitify 的相關資訊已於 2026 年 11 月 20 日在 gitify.io 及其 GitHub 儲存庫上核對。</p>

## 概覽

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| 顯示內容 | 你的通知（事件） | 目前狀態：需要你處理的事項和組織健康度 |
| 程式碼託管平台 | GitHub（含 Enterprise Server）、GitLab、Gitea、Forgejo、Codeberg、Bitbucket | GitHub.com |
| 帳號 | 可同時使用多個 | 一次一個組織 |
| 平台 | macOS、Windows、Linux | Mac（macOS 26 以上） |
| 顯示位置 | 選單列或系統匣、系統通知 | 小工具、選單列、桌面儀表板、通知 |
| CI 失敗原因 | 否 | 是 |
| 指標和安全性 | 否 | 流程健康度、DORA、CI 健康度、安全性警示 |
| 價格 | 免費，開放原始碼（MIT） | 免費 14 天，之後一次性 €19.99 |

</div>

## 通知與狀態

通知記錄的是發生過的事：有人請求審查、某個檢查失敗、有人留言。它會一直留著，直到你標記為完成，不論工作是否真的完成。Whoships 讀取的則是目前狀態：你審查完後，審查請求就會離開列表；CI 通過後，失敗的檢查就會離開。這讓 Whoships 成為待辦清單，而 Gitify 是收件匣。

## 什麼情況下 Gitify 更適合

- 你想要**每一則通知**，包括提及、議題留言和討論。
- 你使用 **GitLab、Bitbucket 或 GitHub Enterprise Server**、多個帳號，或使用 Windows 和 Linux。
- 你想要**免費、開放原始碼**的工具。

## 什麼情況下 Whoships 更適合

- 你想看**仍在等待的事項**，而不是動態消息：欠下的審查、被 CI 卡住的你的 PR 及原因、衝突、可以合併的 PR。
- 你帶領團隊，想要**全組織的訊號**：變紅的 `main`、強制推送、停滯的 PR、[DORA 指標](/zh-hant/watchers/dora-metrics/)、[安全性警示](/zh-hant/watchers/security-alerts/)、[不穩定的工作流程](/zh-hant/watchers/github-actions-failures/)。
- 你想要**小工具和桌面儀表板**。

很多人兩者並用：Gitify 用於對話，Whoships 用於狀態。另請參閱 [Whoships 與 Trailer 比較](/zh-hant/compare/whoships-vs-trailer/)。
