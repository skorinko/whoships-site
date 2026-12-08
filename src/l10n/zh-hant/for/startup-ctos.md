---
title: "新創 CTO 的 Whoships：不靠平台掌握交付"
h1: "新創公司 CTO 的 Whoships"
short: "給新創公司 CTO"
description: "新創公司 CTO 如何用 Whoships 查看整個 GitHub 組織的交付、安全性警示、CI，以及誰在交付什麼，無需購買指標平台。"
updated: 2026-12-08
order: 3
faqItems:
  - ["需要在我們的儲存庫或 CI 中安裝任何東西嗎？", "不需要。Whoships 以你自己的登入資訊讀取 GitHub 的 API。不需要安裝 GitHub App，沒有 webhook，也不必修改流水線。"]
  - ["每位工程師都需要授權嗎？", "只有使用 Whoships 的人需要。授權屬於個人，涵蓋此人使用的所有 Mac。許多團隊會先從 CTO 或技術負責人開始。"]
  - ["Whoships 看得到安全性警示嗎？", "如果你的帳號看得到就可以：GitHub 只會向管理員和安全性管理員顯示 Dependabot、程式碼掃描和機密掃描警示，而且只限於已啟用這些功能的地方。Whoships 會列出無法讀取的部分。"]
---
<p class="answer">新創公司的 CTO 想知道團隊是否在交付、有沒有東西壞掉、有沒有安全性問題，卻不想為指標平台按席位付費，也不想花工夫建置。Whoships 在你的 Mac 上根據 GitHub 回答這三個問題：DORA 交付指標、CI 失敗和危險的推送，以及 Dependabot、程式碼掃描和分支保護的缺口，只需一次性 €19.99。</p>

## CTO 每天都會問的三個問題

<div class="table">

| 問題 | 監控項目 |
|---|---|
| 我們有在交付嗎？每週部署次數、前置時間、失敗 | [交付（DORA）](/zh-hant/watchers/dora-metrics/) |
| 有東西壞掉嗎？變紅的 `main`、強制推送、未經審查的合併、緊急修正 | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) |
| 我們有暴露在風險中嗎？重大警示、未受保護的 `main`、新的外部協作者 | [安全性](/zh-hant/watchers/security-alerts/) |

</div>

如果 CI 分鐘數或不穩定的建置會造成成本，可以加上 [CI 健康度](/zh-hant/watchers/github-actions-failures/)；如果想不必詢問就知道每個人在交付什麼，可以加上[誰在做什麼](/zh-hant/watchers/who-is-working-on-what/)。

## 為什麼還不需要指標平台？

LinearB 和 Swarmia 之類的平台是為多個團隊和管理層報告而設計的。它們按每位開發者每月計價，並以具有全組織存取權的 GitHub App 形式安裝。對五到三十人的團隊來說，這往往是超出需要的流程。Whoships 不需要在你的組織中安裝任何東西，資料留在你的 Mac 上，每人一次性 €19.99。等你的需求超出它的範圍時，[與指標平台的比較](/zh-hant/compare/whoships-vs-engineering-metrics-platforms/)會說明你將得到什麼。

## 設定

1. [下載 Whoships](/download) 並使用 GitHub 登入。如果你的組織限制 OAuth App，身為擁有者的你可以在授權時直接授予 Whoships 存取權。
2. 選擇組織。在「所有儲存庫」模式下，Whoships 最多關注 100 個儲存庫，並略過 60 天內沒有推送的儲存庫。
3. 從選單列開啟[桌面儀表板](/zh-hant/github-dashboard-mac/)，或加入一個顯示「交付」和「安全性」的特大小工具。
4. 如果你的正式環境分支或環境不是 `main` 或 `production`，請在「設定 › 規則」中設定，讓 DORA 指標計算正確的部署。請參閱[從 GitHub 衡量 DORA 指標](/zh-hant/guides/dora-metrics-github/)。
