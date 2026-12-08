---
title: "Mac 上的 GitHub PR 選單列 App 比較"
h1: "GitHub 拉取請求選單列 App 比較"
short: "GitHub 選單列 PR App"
description: "比較 PullBar Pro、GitBar、Git Glance、PRs MenuBar、PullRequestMenu 和 Whoships：各自列出什麼、GitHub Enterprise、帳號、隱私和價格。"
updated: 2026-12-08
order: 6
faqItems:
  - ["哪些選單列 App 支援 GitHub Enterprise？", "PullBar Pro 和 PullRequestMenu 表示支援 GitHub Enterprise。Whoships 支援 github.com 上的組織，包括 Enterprise Cloud，但不支援 Enterprise Server。"]
  - ["哪些也支援 GitLab？", "GitBar（GitHub、GitLab、Azure DevOps）、Git Glance（GitHub 和 GitLab）以及 PRs MenuBar（GitHub、GitLab、Gitea 和 Forgejo）。"]
  - ["其中有提供桌面小工具的嗎？", "所有 App Store 頁面都沒有提到小工具。Whoships 提供從小型到特大的桌面小工具，以及全桌面儀表板。"]
---
<p class="answer">有好幾款 Mac 選單列 App 會列出你的 GitHub 拉取請求：PullBar Pro、GitBar、Git Glance、PRs MenuBar 和 PullRequestMenu，大多免費。它們專注於你自己的待辦：等待你審查的拉取請求，以及你開啟的拉取請求。Whoships 也有選單列數字，但它關注整個組織，並加入了小工具、CI 失敗原因和團隊層級的指標。</p>

<p class="small">各項資訊已於 2026 年 12 月 8 日在各 App 的 Mac App Store 頁面上核對。版本和價格可能變動，請查看 App Store 頁面。</p>

## 概覽

<div class="table">

| App | 列出內容 | 程式碼託管平台 | GitHub Enterprise | 價格 | 隱私權標籤 |
|---|---|---|---|---|---|
| PullBar Pro | 分頁顯示你的 PR：請求審查、指派、建立、提及、已審查 | GitHub | 是 | 免費，解鎖分頁 $3.99 | 未收集資料 |
| GitBar | PR，附「Needs You」分頁、擱置、一鍵合併 | GitHub、GitLab、Azure DevOps | 未說明 | 免費 | 與你無關聯的資料 |
| Git Glance | 等待你審查和你建立的 PR，依時間長短上色 | GitHub、GitLab | 未說明 | 免費 | 未收集資料 |
| PRs MenuBar | 等待你審查的 PR 數量 | GitHub、GitLab、Gitea、Forgejo | 未說明 | 免費 | 未收集資料 |
| PullRequestMenu | 你的 PR 數量，附連結 | GitHub | 是 | 免費 | 未收集資料 |
| Whoships | 需要你處理的、你在等待的、全組織需要注意的 | GitHub.com | Enterprise Cloud，不支援 Server | 免費 14 天，之後一次性 €19.99 | 可選的匿名使用統計資料 |

</div>

## 免費 App 的長處

- **輕量的個人待辦**。點一下就能看到等待你的拉取請求。
- **多個程式碼託管平台和帳號**。GitBar 和 PRs MenuBar 支援 GitLab 等平台，並可使用多個帳號。
- **GitHub Enterprise Server**。PullBar Pro 和 PullRequestMenu 支援 Enterprise 自架環境。
- **從選單列合併**。GitBar 可以一鍵合併。

## Whoships 補上了什麼

- 你的拉取請求 **CI 失敗的原因**，根據失敗的步驟和作業記錄檔判斷，而不只是一個紅色標記。
- 在[待我處理](/zh-hant/watchers/pull-requests-waiting-for-my-review/)中，**團隊的審查請求**與個人的請求並列。
- **組織的狀態**：[main 上的 CI 失敗和強制推送](/zh-hant/watchers/red-ci-force-pushes/)、[停滯的拉取請求和瓶頸](/zh-hant/watchers/pull-request-cycle-time/)、[DORA 指標](/zh-hant/watchers/dora-metrics/)、[安全性警示](/zh-hant/watchers/security-alerts/)和 [CI 健康度](/zh-hant/watchers/github-actions-failures/)。
- **小工具和桌面儀表板**，而不只是選單。

它只會讀取資料：無法在 Whoships 中合併或留言。

## 該選哪一個

如果你想要一個免費的個人拉取請求列表，這些 App 都是不錯的起點；依程式碼託管平台和 Enterprise 支援來挑選。如果你負責的不只是自己的待辦，Whoships 涵蓋了它們沒有的部分。另請參閱 [Whoships 與 Trailer 比較](/zh-hant/compare/whoships-vs-trailer/)和 [Whoships 與 Gitify 比較](/zh-hant/compare/whoships-vs-gitify/)。
