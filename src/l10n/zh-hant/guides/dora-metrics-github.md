---
title: "不靠平台，從 GitHub 衡量 DORA 指標"
h1: "不靠指標平台，從 GitHub 衡量 DORA 指標"
short: "從 GitHub 取得 DORA 指標"
description: "如何只用 GitHub 資料衡量部署頻率、前置時間、變更失敗率和恢復時間，以及這些估算的不足之處。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 本身會顯示 DORA 指標嗎？", "不會提供四項 DORA 指標的現成報告。但資料都在（Deployments、發行版、拉取請求和合併），因此工具和腳本可以計算出來。"]
  - ["如果我們不用 GitHub Deployments，什麼算是一次部署？", "一個發行版，或合併到正式環境分支（例如 main）。儲存庫有 Deployments 時 Whoships 就使用 Deployments，其次是發行版，再其次是合併。"]
  - ["GitHub 資料如何判斷部署失敗？", "看隨後的修正。如果 24 小時內出現緊急修正或還原，Whoships 就把該次部署算作失敗，並以該修正上線的時間計算恢復時間。"]
  - ["這些數字足以用來比較團隊嗎？", "不夠。DORA 指標是讓團隊觀察自己的趨勢用的。各儲存庫的部署方式不同，用這些數字比較團隊會產生誤導。"]
---
<p class="answer">只用 GitHub 就能衡量全部四項 DORA 指標。部署來自 GitHub Deployments、發行版或合併到正式環境分支。前置時間從拉取請求的第一個提交算到交付它的那次部署；部署後不久出現的緊急修正或還原，則表示該次部署失敗。Whoships 在你的 Mac 上為整個組織完成這些計算，不需要伺服器，也不必修改流水線。</p>

## 四項 DORA 指標

DORA（DevOps Research and Assessment）用四項指標描述軟體交付：

<div class="table">

| 指標 | 問題 | 從 GitHub 資料計算 |
|---|---|---|
| 部署頻率 | 我們多常發布到正式環境？ | 計算每週的正式環境部署次數 |
| 變更前置時間 | 從提交到正式環境要多久？ | 已合併 PR 的第一個提交 → 包含它的部署 |
| 變更失敗率 | 部署需要修正的頻率有多高？ | 之後出現緊急修正或還原的部署 ÷ 全部部署 |
| 恢復時間 | 失敗的部署多久才被修好？ | 失敗的部署 → 修正的部署 |

</div>

近期的 DORA 報告把最後一項稱為「失敗部署恢復時間」（failed deployment recovery time），衡量的是同一件事。

## 步驟 1：決定什麼算是部署

這是最重要的決定。每個儲存庫通常屬於以下三種模式之一：

1. **GitHub Deployments**。如果你的工作流程會建立部署到名為 `production` 的環境（當作業設定 `environment: production` 時，GitHub Actions 就會這麼做），這些就是你的部署。這是最準確的來源。
2. **發行版**。如果你透過發布 GitHub 發行版來交付，每個發行版就是一次部署。
3. **合併到正式環境分支**。如果從 `main` 持續部署，每次合併到 `main` 就是一次部署。

Whoships 會依這個順序為每個儲存庫檢查各個來源，[交付監控項目](/zh-hant/watchers/dora-metrics/)會顯示使用的是哪一個。正式環境分支名稱（`main`、`master`、`production`、`prod`、`release/*`）和環境名稱（`production`、`prod`、`live`）可以在「設定 › 規則」中更改。

## 步驟 2：決定什麼算是失敗

GitHub 不知道事故的存在，但它看得到團隊如何修正。如果團隊在一天內交付了以下任一項，把該次部署視為「失敗」是合理的：

- 一次還原（標題以「Revert」開頭的 PR）；
- 一個緊急修正分支，例如 `hotfix/*`；
- 一個標有 `hotfix`、`incident`、`sev1` 或 `sev2` 標籤的 PR。

Whoships 預設使用 24 小時的時間範圍和這些模式。如果你的團隊用不同方式標記事故，請修改模式，讓變更失敗率有意義。

## 步驟 3：看趨勢，而不是等級

每項指標都會落在一個 DORA 績效等級中，從低到菁英。等級可作為粗略的參考，但真正能說明問題的是趨勢：前置時間從一天慢慢拉長到四天，或在一次大型重構後失敗增加。Whoships 為每項指標顯示與上一期相比的變化，分為各儲存庫和整個組織。

## 只用 GitHub 的 DORA 指標有哪些不足

- **不是程式碼變更的事故**。透過重新部署舊版本來回復、切換功能旗標，或在 GitHub 之外修改設定，都不會顯示為失敗。
- **包含許多服務的單一儲存庫（monorepo）**。合併到 `main` 會被當成單一的部署流，除非每個服務都部署到自己的 GitHub 環境。
- **手動部署**。如果大家從自己的筆電部署，GitHub 永遠看不到。在部署腳本中建立 GitHub Deployment 就能解決這個問題。

如果你需要來自 PagerDuty 或 Jira 的事故資料，或需要為許多團隊分別計算數字，專門的平台會做得更好。請參閱 [Whoships 與工程指標平台比較](/zh-hant/compare/whoships-vs-engineering-metrics-platforms/)。

## 在你的組織上試試看

[下載 Whoships](/download)，選擇**使用範例資料試用**，用一個虛構的組織查看交付卡片，然後使用 GitHub 登入。關注你自己的組織可免費使用 14 天。
