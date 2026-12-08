---
title: "適合小團隊的 LinearB 替代方案：低成本 DORA"
h1: "適合小團隊的 LinearB 替代方案"
short: "LinearB 替代方案"
description: "LinearB 最少 50 位使用者起跳。小團隊從 GitHub 取得 DORA 指標的方法：Swarmia 免費方案、Apache DevLake，或一次性 €19.99 的 Whoships。"
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB 有免費方案嗎？", "截至 2026 年 12 月 8 日，其價格頁面上沒有：45 天免費試用後，方案從每位使用者每月 $29 起，按年計費，最少 50 位使用者。"]
  - ["Google 的 Four Keys 還能用嗎？", "Google 已於 2024 年 1 月封存 Four Keys 專案，並表示不再維護。Apache DevLake 是目前仍在積極開發的開源選項。"]
  - ["從 GitHub 取得 DORA 指標最便宜的方式是什麼？", "對小團隊來說：10 位開發者以下可用 Swarmia 的免費方案、自行架設 Apache DevLake，或每人一次性 €19.99 的 Whoships。三者在功能、設定工作和成本之間各有取捨。"]
---
<p class="answer">LinearB 的方案最少從 50 位使用者起跳，許多小團隊因此無法考慮。仍能從 GitHub 取得 DORA 指標的替代方案有：Swarmia，開發者少於 10 人的公司免費；Apache DevLake，開放原始碼、自行架設；以及 Whoships，一款在你自己的 Mac 上根據 GitHub 計算四項 DORA 指標的 Mac App，一次性 €19.99。</p>

<p class="small">價格和功能已於 2026 年 12 月 8 日在各廠商的官方網站上核對。價格可能變動，購買前請再次確認。</p>

## 概覽

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| 類型 | 雲端平台 | 雲端平台 | 自行架設，開放原始碼 | Mac App |
| 起始價格 | $29/使用者/月，年繳，最少 50 位使用者 | 10 位開發者以下免費；之後 $45/開發者/月，年繳 | 免費（自備主機） | 每人一次性 €19.99 |
| DORA 指標 | 是 | 是 | 是 | 是 |
| 設定 | 由組織擁有者或管理員安裝 GitHub App | 由組織擁有者安裝 GitHub App | Docker Compose 或 Helm，加上連線設定 | 以你自己的身分登入 |
| 團隊報告和歷史紀錄 | 是 | 是 | 儀表板（Grafana） | 否，個人檢視 |
| 資料 | 廠商雲端 | 廠商雲端 | 你的伺服器 | 你的 Mac |
| 日常工作檢視 | 否 | Slack 整合 | 否 | 小工具：審查、CI 失敗、警示 |

</div>

## Swarmia

開發者少於 10 人的公司可免費使用，包含 Standard 方案中除了 HR 整合和 AI 以外的功能；DORA 指標也包含在內。超過的話，每位開發者每月 $45，按年計費。如果你想要一個真正的平台，而且規模小到符合免費方案，或準備好隨著成長按席位付費，它很適合。

## Apache DevLake

一個 Apache 開源專案，可根據 GitHub 和其他工具計算部署頻率、前置時間、變更失敗率和恢復時間，並提供 Grafana 儀表板。你需要用 Docker Compose 或 Helm 自行執行，並設定連線。如果有人能負責架設和維護，它很適合。（Google 較早的 Four Keys 專案已於 2024 年 1 月封存。）

## Whoships

一款以你自己的登入資訊讀取 GitHub 的 Mac App，按儲存庫和整體顯示 [DORA 指標](/zh-hant/watchers/dora-metrics/)，旁邊就是你每天查看的內容：[等待你的審查](/zh-hant/watchers/pull-requests-waiting-for-my-review/)、[main 上的 CI 失敗](/zh-hant/watchers/red-ci-force-pushes/)、[停滯的拉取請求](/zh-hant/watchers/pull-request-cycle-time/)和[安全性警示](/zh-hant/watchers/security-alerts/)。不必在組織中安裝任何東西，沒有伺服器，一次性 €19.99。

## 什麼情況下 LinearB 仍是更好的選擇

如果你有 50 位以上的工程師，需要為管理層提供各團隊的報告、工作流程自動化，或除了 GitHub 之外還要支援 GitLab、Bitbucket 和 Azure DevOps，LinearB（或 Swarmia 的付費方案）能做的遠比個人工具多。請參閱 [Whoships 與工程指標平台比較](/zh-hant/compare/whoships-vs-engineering-metrics-platforms/)。

## Whoships 如何衡量 DORA

部署來自部署到正式環境的 GitHub Deployments，其次是發行版，再其次是合併到正式環境分支；如果 24 小時內出現緊急修正或還原，該次部署就算作失敗。詳情請參閱[從 GitHub 衡量 DORA 指標](/zh-hant/guides/dora-metrics-github/)。
