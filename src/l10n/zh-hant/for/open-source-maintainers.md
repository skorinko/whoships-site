---
title: "開源維護者的 Whoships：GitHub 專案一目瞭然"
h1: "開源維護者的 Whoships"
short: "給開源維護者"
description: "開源 GitHub 組織的維護者如何使用 Whoships：審查請求、無人審查的貢獻者 PR、CI 失敗和 Dependabot 警示。"
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships 支援個人儲存庫嗎？", "不支援。它關注一個組織。如果你的專案位於個人帳號下，需要先把它移到組織中，Whoships 才看得到。"]
  - ["可以關注多個開源組織嗎？", "一次一個。你可以在「設定」中切換組織，切換時會清除資料並重新整理。"]
  - ["Whoships 會顯示議題嗎？", "不會以列表顯示。Whoships 專注於拉取請求、審查、CI、交付和安全性。分支名稱和 PR 標題中的工單編號會出現在「誰在做什麼」中。"]
---
<p class="answer">GitHub 上的開源專案維護者要同時應付審查請求、等了好幾天都沒人看的貢獻者拉取請求，以及在 <code>main</code> 上壞掉的 CI。如果專案位於 GitHub 組織中，Whoships 會在你的 Mac 上顯示這一切：請你審查的項目、開啟一天後仍無人審查的拉取請求、CI 失敗、不穩定的工作流程和 Dependabot 警示。</p>

## 對維護者重要的事

<div class="table">

| 問題 | 監控項目 |
|---|---|
| 有人請我審查哪些拉取請求？ | [待我處理](/zh-hant/watchers/pull-requests-waiting-for-my-review/) |
| 哪些貢獻者的 PR 已經一天沒人審查，或已經停滯？ | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/) |
| `main` 是否變紅了？有人直接推送到 main 嗎？ | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) |
| 哪些工作流程會隨機失敗？ | [CI 健康度](/zh-hant/watchers/github-actions-failures/) |
| 哪些相依套件有已知漏洞？ | [安全性](/zh-hant/watchers/security-alerts/) |

</div>

## 讓首次審查保持快速

貢獻者的第一個拉取請求，決定了專案能不能留住人。「流程健康度」會標示每個開啟一天後仍無人審查的拉取請求，以及 3 天沒有更新的拉取請求，讓任何事都不會被遺漏。門檻可以在「設定 › 規則」中更改。請參閱[找出停滯的拉取請求](/zh-hant/guides/find-stale-pull-requests-github/)。

## 繁忙的專案與 API 上限

Whoships 的重新整理維持在 GitHub 每小時 5,000 個 API 點數的上限內，一般的組織約使用 400 個。在「所有儲存庫」模式下，它最多關注 100 個儲存庫，並略過 60 天內沒有推送的儲存庫。對於大型組織，請在「設定 › 儲存庫」中選擇你維護的儲存庫。

## Whoships 不做的事

它只會讀取資料，從不留言、加標籤、核准或合併。它顯示的是拉取請求和 CI，而不是議題分類，目前也還不會特別標出首次貢獻者。如果需要每則留言和提及的通知，可以搭配 [Gitify](/zh-hant/compare/whoships-vs-gitify/) 之類的通知用戶端與 Whoships 一起使用。

[下載 Whoships](/download)，先用範例資料試用。
