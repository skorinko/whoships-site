---
title: "DORA 指標：Whoships 與 LinearB、Swarmia 比較"
h1: "Whoships 與工程指標平台比較"
short: "Whoships 與 LinearB、Swarmia"
description: "LinearB 和 Swarmia 是按開發者計價的 DORA 與工程指標雲端平台。什麼情況下它們更適合，什麼情況下 Whoships 就夠用。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["LinearB 和 Swarmia 要多少錢？", "2026 年 11 月 20 日時，LinearB 標價為每位使用者每月 $29（年繳，最少 50 位使用者），提供 45 天試用，沒有免費方案。Swarmia 在 9 位開發者以內免費，超過則每位開發者每月 $45 起，按年計費。"]
  - ["它們需要組織管理員嗎？", "需要。兩者都以 GitHub App 的形式安裝到組織上，這需要擁有者或管理員權限。Whoships 以你的身分登入，最多只需要擁有者核准它的 OAuth App。"]
  - ["Whoships 能取代大公司的指標平台嗎？", "通常不能。Whoships 是一個組織在你 Mac 上的個人檢視。需要按團隊向管理層報告指標的大公司，需要一個平台。"]
---
<p class="answer">LinearB 和 Swarmia 是為整間公司衡量 DORA 和其他工程指標的雲端平台，提供團隊報告、基準比較和整合功能，按每位開發者每月計價。Whoships 是一款 Mac App，在你自己的 Mac 上為一個 GitHub 組織計算四項 DORA 指標、流程健康度和 CI 健康度，一次性 €19.99。對小團隊或單一負責人來說，Whoships 通常就夠用；若要跨許多團隊做報告，平台是更好的選擇。</p>

<p class="small">LinearB 和 Swarmia 的資訊已於 2026 年 11 月 20 日在其價格頁面和說明文件中核對。價格可能變動，請查看其網站。</p>

## 概覽

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| 類型 | 雲端平台 | 雲端平台 | Mac App，無伺服器 |
| DORA 指標 | 部署頻率、週期時間、變更失敗率、MTTR | 部署頻率、變更前置時間、部署所需時間、變更失敗率、MTTR | 部署頻率、前置時間、變更失敗率、恢復時間 |
| 價格 | 每位使用者每月 $29，年繳，最少 50 位使用者；Enterprise $59 | 9 位開發者以內免費；Standard $45、Enterprise $55，每位開發者每月，年繳 | 免費 14 天後，每人一次性 €19.99 |
| 設定 | 由組織擁有者或管理員安裝 GitHub App | 以管理員權限安裝 GitHub App | 以你自己的身分登入；可能需要擁有者核准 OAuth App |
| 你的資料去向 | 他們的雲端 | 他們的雲端 | 留在你的 Mac 上 |
| 團隊報告、基準比較、問卷調查 | 是 | 是 | 否 |
| 議題追蹤和事故資料 | Jira 及其他整合 | 整合和 API | 否（僅 GitHub） |
| 在你的桌面上 | 否（網頁） | 否（網頁、Slack） | 小工具、選單列、儀表板 |
| 等待你審查的項目、CI 失敗原因 | 否 | 否 | 是 |

</div>

## 什麼情況下平台更適合

- 你需要為許多團隊提供**各團隊的指標**，與管理層分享，並附帶歷史紀錄和基準比較。
- 你希望根據**事故**（PagerDuty、Jira）衡量失敗和恢復，而不是從緊急修正和還原推斷。
- 除了 GitHub，你還使用 **GitLab、Bitbucket 或 Azure DevOps**，或使用 GitHub Enterprise Server。
- 你想要**工作流程自動化、開發者問卷調查**或投資報告。

## 什麼情況下 Whoships 就夠用

- 你是**團隊負責人、資深工程師或小公司的 CTO**，想自己掌握交付趨勢，而不是向上報告。
- 你無法或不想**安裝具有全組織存取權的 GitHub App**，或不想把程式碼中繼資料傳送到另一個雲端。
- 你希望數字**就在日常工作旁邊**：同樣的小工具也會顯示等待你審查的項目、`main` 上的 CI 失敗和失敗的工作流程。

## Whoships 如何衡量 DORA

部署來自部署到正式環境的 GitHub Deployments，其次是發行版，再其次是合併到正式環境分支。如果 24 小時內出現緊急修正或還原，該次部署就算作失敗。詳情請參閱[交付（DORA）監控項目](/zh-hant/watchers/dora-metrics/)以及[從 GitHub 取得 DORA 指標](/zh-hant/guides/dora-metrics-github/)指南。
