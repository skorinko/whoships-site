---
title: "Whoships 與 Trailer：Mac 上的 GitHub 拉取請求"
h1: "Whoships 與 Trailer 比較"
short: "Whoships 與 Trailer"
description: "Trailer 是追蹤你的 GitHub PR 和議題的免費開源選單列 App。Whoships 則用小工具、CI 失敗原因和 DORA 指標關注整個組織。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Trailer 是免費的嗎？", "是。Trailer 免費，並以 MIT 授權開放原始碼。它的 macOS App 從官方網站下載，並會自動更新。"]
  - ["Trailer 有 Mac 小工具嗎？", "Trailer 的說明文件沒有提到 macOS 小工具；它常駐在選單列中。它的 iOS App Pocket Trailer 有「今天」視圖和 Apple Watch 複雜功能。"]
  - ["可以同時使用 Trailer 和 Whoships 嗎？", "可以。它們各自獨立讀取 GitHub。有些人用 Trailer 接收每個 PR 的詳細通知，用 Whoships 在桌面上掌握全組織的概況。"]
---
<p class="answer">Trailer 和 Whoships 都把 GitHub 拉取請求帶到 Mac 選單列，但它們回答的是不同的問題。Trailer 是一款免費、開放原始碼的用戶端，追蹤你在所有儲存庫中參與的拉取請求和議題，並在有留言和狀態變更時通知你。Whoships 則把一個組織作為整體來關注，呈現在小工具和桌面上，並提供 CI 失敗原因、流程健康度、DORA 指標和安全性警示。</p>

<p class="small">Trailer 的相關資訊已於 2026 年 11 月 20 日在其網站、GitHub 儲存庫和 App Store 頁面上核對。</p>

## 概覽

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| 追蹤內容 | 你的 PR 和議題：我的、參與的、被提及的、已合併、已關閉 | 一個組織：需要你處理的、你在等待的，以及全組織的健康度 |
| 顯示位置 | 選單列；iPhone、iPad 和 Watch App | 桌面小工具、選單列、全桌面儀表板 |
| macOS 小工具 | 未提及 | 小型到特大 |
| CI | 每個 PR 的狀態 | 狀態，加上檢查失敗的原因 |
| 全組織檢視 | 否 | 需要注意、誰在做什麼、活躍儲存庫和成員 |
| 指標 | 無 | 流程健康度、DORA、CI 健康度 |
| 安全性警示 | 否 | Dependabot、程式碼掃描和機密掃描、分支保護 |
| GitHub Enterprise | 支援 GitHub Enterprise | github.com（含 Enterprise Cloud）；不支援 Enterprise Server |
| 登入方式 | 個人存取權杖 | GitHub 登入或個人存取權杖 |
| 價格 | 免費，開放原始碼（MIT） | 免費 14 天，之後一次性 €19.99 |

</div>

## 什麼情況下 Trailer 更適合

- 你想要**每個拉取請求的詳細通知**：新留言、審查、合併和狀態變更，並可將各區段設為靜音或稍後提醒。
- 你在**許多組織或 GitHub Enterprise Server** 之間工作。
- 你想要**免費、開放原始碼**的工具，或需要在 iPhone 和 Apple Watch 上使用。

## 什麼情況下 Whoships 更適合

- 你帶領團隊，想要**一眼掌握組織**：`main` 上的 CI 失敗、強制推送、停滯的拉取請求、審查瓶頸、誰在做什麼。
- 你想不打開記錄檔就知道 **CI 為什麼失敗**：Whoships 會讀取失敗的步驟和作業記錄檔的結尾，告訴你「測試失敗」、「逾時」或「磁碟空間不足」。
- 你想要 **DORA 指標、安全性警示和 CI 健康度**，又不想另外使用指標平台。
- 比起選單，你更喜歡**小工具和桌面儀表板**。

## 兩個都試試

兩者都以你自己的登入資訊讀取 GitHub，並把資料留在你的 Mac 上。Whoships 有不需要帳號的[範例資料模式](/zh-hant/github-dashboard-mac/)，所以不必登入就能比較。另請參閱 [Whoships 與 Gitify 比較](/zh-hant/compare/whoships-vs-gitify/)，以及[最佳 Mac GitHub App](/zh-hant/guides/best-github-apps-mac/) 總覽。
