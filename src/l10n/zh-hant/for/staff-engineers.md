---
title: "資深工程師的 Whoships：審查與 CI 失敗"
h1: "資深工程師的 Whoships"
short: "給資深工程師"
description: "資深工程師如何使用 Whoships：等待你的審查、整個組織中 main 上的 CI 失敗和強制推送，以及卡住的拉取請求，呈現在 Mac 桌面上。"
updated: 2026-12-08
order: 1
faqItems:
  - ["如果我不管理任何人，Whoships 還有用嗎？", "有用。資深工程師關注的大多不是人，而是程式碼的流動：等待你的審查、你自己的拉取請求、main 上的 CI 失敗，以及卡在審查中的拉取請求。這些就是「待我處理」、「需要注意」和「流程健康度」。"]
  - ["可以只追蹤我負責的儲存庫嗎？", "可以。「設定 › 儲存庫」決定 Whoships 關注哪些儲存庫。全組織的監控項目之後就只會查看這些儲存庫。"]
  - ["它會什麼事都通知我嗎？", "不會。預設只針對警告及以上等級的新項目傳送通知，你可以調高或調低這個等級。啟動後的首次重新整理不會重複推送舊的警示。"]
---
<p class="answer">資深工程師審查的程式碼比寫的還多，也是最先注意到 <code>main</code> 變紅或高風險變更上線的人。Whoships 把這些訊號留在你的 Mac 桌面上：請你或你的團隊進行的每個審查、你自己的拉取請求及其 CI 失敗原因，以及 CI 失敗、強制推送和跳過審查的合併等全組織警示。</p>

## 資深工程師需要看到什麼？

<div class="table">

| 問題 | 監控項目 | 重新整理 |
|---|---|---|
| 哪些審查在等我？ | [待我處理](/zh-hant/watchers/pull-requests-waiting-for-my-review/) | 3 分鐘 |
| 我的哪些 PR 被卡住了？卡在誰身上？ | [我在等待](/zh-hant/watchers/my-pull-requests-waiting-on-review/) | 3 分鐘 |
| 有地方出問題嗎？變紅的 `main`、強制推送、未經審查的合併 | [需要注意](/zh-hant/watchers/red-ci-force-pushes/) | 15 分鐘 |
| 哪些拉取請求卡住了？誰是瓶頸？ | [流程健康度](/zh-hant/watchers/pull-request-cycle-time/) | 15 分鐘 |
| 哪些工作流程不穩定或越來越慢？ | [CI 健康度](/zh-hant/watchers/github-actions-failures/) | 60 分鐘 |

</div>

## 實用的桌面版面配置

- 一個並排顯示「待我處理」和「需要注意」的**特大小工具**：左邊是你的待辦，右邊是組織中出問題的地方。
- 下方放一個**中型的「流程健康度」小工具**，查看停滯的拉取請求和審查瓶頸。
- 桌面被視窗蓋住時，看**選單列**中的數字。它的彈出式視窗會顯示「待我處理」、「我在等待」和「需要注意」。

如果你偏好單一檢視，可以改為開啟[桌面儀表板](/zh-hant/github-dashboard-mac/)：每個監控項目都以卡片形式顯示在視窗後方，最緊急的排在最前面。

## 為什麼 CI 失敗原因很重要

當你的拉取請求檢查失敗時，Whoships 會根據失敗的步驟和作業記錄檔的結尾顯示原因：測試、Lint、型別檢查、建置、逾時、磁碟空間不足、記憶體不足、網路、拒絕存取等。不必打開記錄檔，一眼就能看出是你的程式碼還是執行器的問題。詳情請參閱[我的 GitHub Actions 執行為什麼失敗？](/zh-hant/guides/why-github-actions-failed/)

## 五分鐘完成設定

1. [下載 Whoships](/download)，點按**使用範例資料試用**，用一個虛構的組織查看每個監控項目。
2. 使用 GitHub 登入並選擇組織。如果組織限制 OAuth App，需要擁有者核准 Whoships 一次；請參閱[讓組織核准 OAuth App](/zh-hant/guides/github-org-approve-oauth-app/)。
3. 在「設定 › 儲存庫」中選擇你關心的儲存庫。
4. 加入小工具（[如何加入 GitHub 小工具](/zh-hant/guides/add-github-widgets-mac/)），並開啟「設定 › 一般 › 登入時打開」。

關注你自己的組織可免費使用 14 天，之後一次性 €19.99。
