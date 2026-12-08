---
title: "如何在 Mac 桌面加入 GitHub 小工具"
h1: "在 Mac 桌面加入 GitHub 小工具"
short: "在 Mac 加入 GitHub 小工具"
description: "逐步教學：用小工具把 GitHub 拉取請求、程式碼審查和 CI 放到 Mac 桌面，選擇各自顯示的內容，並提供三種適合不同角色的版面配置。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 有 Mac 小工具嗎？", "沒有。GitHub 自己的 Mac App GitHub Desktop 是一個 Git 用戶端，沒有小工具。Whoships 為一個 GitHub 組織加入了 Mac 小工具。"]
  - ["小工具可以放在哪裡？", "桌面或通知中心。從 macOS Sonoma 開始，小工具可以直接放在桌面上。"]
  - ["為什麼我的小工具看起來褪色了？", "當有 App 視窗位於前景時，macOS 會調暗桌面小工具。可以在「系統設定 › 桌面與 Dock › 在桌面上調暗小工具」中關閉。"]
---
<p class="answer">GitHub 沒有 Mac 小工具，但 Whoships 補上了。安裝 Whoships 並使用 GitHub 登入，然後按住 Control 鍵並點一下桌面，選擇「編輯小工具」，搜尋 Whoships，將小工具拖到桌面上。每個小工具顯示一個監控項目，例如等待你審查的項目或 CI 健康度，並會自動更新。</p>

## 逐步操作

1. **安裝 Whoships**。[下載](/download)（macOS 26 或以上版本），打開磁碟映像檔，將 Whoships 拖到「應用程式」資料夾。
2. **登入**。打開 Whoships 並點按**使用 GitHub 登入**，或選擇**使用範例資料試用**，先用一個虛構的組織把一切設定好。
3. **選擇要關注的組織**。
4. **加入小工具**。按住 Control 鍵並點一下桌面的空白處，選擇**編輯小工具**。搜尋 **Whoships**，將你想要的尺寸拖到桌面上。
5. **選擇顯示內容**。按住 Control 鍵並點一下小工具，選擇**編輯「Whoships」**。選擇一個監控項目，或選擇**最緊急**，它會跟隨目前有最嚴重項目的監控項目。
6. **保持最新**。開啟「設定 › 一般 › **登入時打開**」。小工具會在 Whoships 重新整理時更新。

## 哪個尺寸適合哪個監控項目？

<div class="table">

| 尺寸 | 最適合 |
|---|---|
| 小型 | 一眼看懂的一個數字：有多少 PR 需要你處理、CI 成功率 |
| 中型 | 列表的前幾列，附帶關鍵數字 |
| 大型 | 完整列表：最多六列，附帶原因和標籤 |
| 特大 | 兩個監控項目並排，例如待我處理和需要注意 |

</div>

## 三種實用的版面配置

**開發者**。一個大型的[待我處理](/zh-hant/watchers/pull-requests-waiting-for-my-review/)小工具，加上一個中型的[我在等待](/zh-hant/watchers/my-pull-requests-waiting-on-review/)。不必切換 App，就能看到要做的審查和你在等誰。

**團隊負責人或資深工程師**。一個顯示待我處理和[需要注意](/zh-hant/watchers/red-ci-force-pushes/)的特大小工具，再加一個中型的[流程健康度](/zh-hant/watchers/pull-request-cycle-time/)。你自己的待辦、出問題的地方，以及審查卡在哪裡，全都涵蓋。

**CTO 或工程經理**。[交付（DORA）](/zh-hant/watchers/dora-metrics/)、[安全性](/zh-hant/watchers/security-alerts/)和 [CI 健康度](/zh-hant/watchers/github-actions-failures/)各一個中型小工具，再加一個小型的**最緊急**。或者不用小工具，直接開啟[桌面儀表板](/zh-hant/github-dashboard-mac/)，在視窗後方一次顯示所有卡片。

## 使用小工具

- 點按某一列，即可在 GitHub 上打開對應的拉取請求、執行或警示。
- 右上角的圓形按鈕會把小工具切換到下一個監控項目。
- 鈴鐺按鈕可將項目擱置一天。

進一步了解 [Mac 上的 GitHub 小工具](/zh-hant/github-widgets-mac/)。
