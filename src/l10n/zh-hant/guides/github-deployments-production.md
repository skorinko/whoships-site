---
title: "用 GitHub Deployments 追蹤正式環境部署"
h1: "用 GitHub Deployments 追蹤正式環境部署"
short: "正式環境的 GitHub Deployments"
description: "設定 environment: production 的 GitHub Actions 作業如何記錄部署、在哪裡查看、各方案的限制，以及 DORA 為什麼需要它。"
updated: 2026-12-08
order: 12
faqItems:
  - ["如何從工作流程建立 GitHub 部署？", "在負責部署的作業中加入 <code>environment: production</code>。GitHub 就會為該環境記錄一次部署，並隨著作業執行更新其狀態。"]
  - ["可以在私人儲存庫中免費使用環境嗎？", "在 GitHub Free 上，環境只能用於公開儲存庫。GitHub Pro 和 Team 可以為私人儲存庫設定環境，但私人儲存庫的必要審查者和等待計時器需要 GitHub Enterprise。"]
  - ["DORA 指標需要 Deployments 嗎？", "不需要，但有了它會更準確。沒有 Deployments 時，工具只能從發行版或合併到正式環境分支來推測部署，也看不到失敗的部署。"]
---
<p class="answer">要在 GitHub 上追蹤正式環境部署，請在負責部署的 GitHub Actions 作業中加入 <code>environment: production</code>。之後每次作業執行時，GitHub 都會記錄一次部署，其狀態跟隨作業變化：進行中、成功或失敗。儲存庫的 Deployments 頁面會顯示歷史紀錄，衡量 DORA 指標的工具也能計算真正的部署，而不必從合併推測。</p>

<p class="small">GitHub 的相關資訊已於 2026 年 12 月 8 日在 GitHub Docs 中核對。</p>

## 設定方式

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

如果 `production` 環境不存在，第一次執行時就會建立它。你也可以在 **Settings › Environments** 中建立，以加入保護規則和 secrets。

## GitHub 會記錄什麼

- 每次作業執行時，為該環境記錄一次**部署**。
- 隨著作業進行而變化的**部署狀態**：排隊中、進行中、成功、失敗、錯誤或非作用中。
- 提交、工作流程執行，以及環境 URL（如果你有設定）。

你可以在儲存庫首頁右側邊欄的 **Deployments** 下找到它們：作用中的部署、每個環境的時間軸，以及完整的歷史紀錄。

## 各方案的環境保護

<div class="table">

| 功能 | Free | Pro / Team | Enterprise |
|---|---|---|---|
| 私人儲存庫中的環境 | 否 | 是 | 是 |
| 部署分支和標籤規則 | 公開儲存庫 | 是 | 是 |
| 環境 secrets 和變數 | 公開儲存庫 | 是 | 是 |
| 必要審查者、等待計時器（私人儲存庫） | 否 | 否 | 是 |

</div>

## 為什麼這對 DORA 指標很重要

[部署頻率](/zh-hant/glossary/deployment-frequency/)、[前置時間](/zh-hant/glossary/lead-time-for-changes/)、[變更失敗率](/zh-hant/glossary/change-failure-rate/)和[恢復時間](/zh-hant/glossary/time-to-restore/)都取決於知道正式環境何時發生變更。發行版和合併到 `main` 都只是推測；部署到 `production` 才是事實，包括它何時失敗。

Whoships 的[交付（DORA）監控項目](/zh-hant/watchers/dora-metrics/)在儲存庫有部署到正式環境的 Deployments 時優先使用它，其次是發行版，再其次是合併到正式環境分支，並顯示每個儲存庫使用的來源。算作正式環境的環境名稱（預設為 `production`、`prod`、`live`）在「設定 › 規則」中。
