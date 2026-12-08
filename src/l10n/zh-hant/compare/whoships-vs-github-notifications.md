---
title: "Whoships 與 GitHub 內建儀表板和通知比較"
h1: "Whoships 與 GitHub 內建的儀表板和通知比較"
short: "Whoships 與 GitHub 內建工具"
description: "GitHub 的 Pull requests 儀表板、通知和 GitHub Desktop 免費提供了哪些功能，以及 Whoships 在 Mac 上為整個組織補上了什麼。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 有顯示我的拉取請求的儀表板嗎？", "有。位於 github.com/pulls 的 Pull requests 儀表板自 2026 年 7 月起正式推出，顯示審查請求、需要修正的你的 PR，以及可以合併的 PR。"]
  - ["GitHub 會顯示 DORA 指標嗎？", "沒有內建報告。GitHub 擁有底層資料（部署、發行版、合併），Whoships 之類的工具會據此計算四項 DORA 指標。"]
  - ["GitHub Desktop 會顯示拉取請求嗎？", "GitHub Desktop 會列出你目前打開的儲存庫的拉取請求，並在你的分支檢查失敗時通知你。它沒有小工具，也沒有全組織的檢視。"]
---
<p class="answer">GitHub 內建的工具免費涵蓋了很多功能：Pull requests 儀表板列出請你審查的項目、需要修正的你的拉取請求，以及可以合併的拉取請求；通知則在事情發生時告訴你。GitHub 沒有提供的，是 Mac 桌面上的檢視、全組織的概況、一眼可見的 CI 失敗原因，以及 DORA 指標。這正是 Whoships 補上的空缺。</p>

<p class="small">GitHub 的相關資訊已於 2026 年 11 月 20 日在 GitHub Docs、GitHub changelog 和 App Store 上核對。</p>

## GitHub 提供了什麼

- **Pull requests 儀表板**（[github.com/pulls](https://github.com/pulls)）：一個收件匣，包含審查請求、需要修正的 PR（例如 CI 失敗或有新留言）和可以合併的 PR，並有 Authored by me 和 Review requested 等篩選器。僅限網頁，只涵蓋你自己的拉取請求。
- **通知**：每個審查請求、提及和失敗的執行，可依原因、儲存庫和組織篩選，透過網頁、電子郵件和 GitHub Mobile 接收。
- **GitHub Desktop**：適用於 macOS 和 Windows 的免費 Git 用戶端。它會列出你目前打開的儲存庫的拉取請求，並在你的分支檢查失敗時通知你。
- **Insights**：各儲存庫的圖表，以及 Actions 的使用量和效能指標。

## Whoships 補上了什麼

<div class="table">

| | GitHub（免費） | Whoships |
|---|---|---|
| 請你和你的團隊審查的項目 | 有，在網頁上 | 有，小工具和選單列，每 3 分鐘 |
| CI 失敗的你的 PR | 有 | 有，附帶原因（測試、Lint、逾時、磁碟空間不足…） |
| 常駐 Mac 桌面 | 否 | 小工具、選單列、全桌面儀表板 |
| 整個組織的 main 上 CI 失敗、強制推送、未經審查的合併 | 沒有統一檢視 | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) |
| 誰在做什麼 | 否 | [誰在做什麼](/zh-hant/watchers/who-is-working-on-what/) |
| 停滯的 PR、審查瓶頸、週期時間 | 否 | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/) |
| DORA 指標 | 否 | [交付（DORA）](/zh-hant/watchers/dora-metrics/) |
| 整個組織的安全性警示 | 依儲存庫，或安全性概覽 | [安全性](/zh-hant/watchers/security-alerts/)，集中在一張卡片 |
| 不穩定和變慢的工作流程 | 否 | [CI 健康度](/zh-hant/watchers/github-actions-failures/) |
| 價格 | 免費 | 免費 14 天，之後一次性 €19.99 |

</div>

## 什麼情況下只用 GitHub 就夠了

如果你主要只需要自己的審查待辦，而且不介意一直開著瀏覽器分頁，Pull requests 儀表板非常好用而且免費。若只看一個組織，再加一個書籤搜尋，例如 `is:pr is:open review-requested:@me org:your-org`。請參閱[如何查看所有等待你審查的 PR](/zh-hant/guides/pull-requests-waiting-for-review-github/)。

## 什麼情況下 Whoships 有幫助

當你想要**不開瀏覽器分頁**就看到這些、當你負責的**不只是自己的拉取請求**，或當你想要**交付、安全性和 CI 健康度**卻不想架設指標平台的時候。Whoships 以你自己的登入資訊，從你的 Mac 讀取同樣的 GitHub 資料，而且只會讀取。
