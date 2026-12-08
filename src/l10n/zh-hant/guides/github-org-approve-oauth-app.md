---
title: "讓 GitHub 組織核准 OAuth App"
h1: "讓你的 GitHub 組織核准 OAuth App"
short: "組織核准 OAuth App"
description: "為什麼 OAuth App 看不到 GitHub 組織的私人儲存庫、如何請求核准、擁有者如何核准，以及 App 可以讀取哪些資料。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["為什麼 OAuth App 看不到我組織的私人儲存庫？", "因為組織開啟了 OAuth App 存取限制。在擁有者核准該 App 之前，它只能看到公開資料，而且 GitHub 不會回報錯誤。"]
  - ["誰可以為組織核准 OAuth App？", "組織擁有者。成員可以請求核准，擁有者會收到通知。"]
  - ["個人存取權杖也需要同樣的核准嗎？", "不需要。OAuth App 限制不適用於個人存取權杖。如果組織使用 SAML 單一登入，傳統權杖仍需要授權 SSO。"]
  - ["Whoships 能更改我組織中的任何內容嗎？", "不能。Whoships 只會讀取資料。它請求的 repo 權限範圍，是 GitHub 透過 OAuth 授予私人儲存庫讀取權的唯一方式，但 Whoships 從不寫入。"]
---
<p class="answer">如果你用 GitHub 登入的某個 App 完全看不到組織私人儲存庫的內容，代表該組織開啟了 OAuth App 存取限制。由成員為該 App 請求存取權，再由組織擁有者在 Organization settings › Third-party access › OAuth app policy 中核准。在那之前，GitHub 會默默地對該 App 隱藏私人資料，而不是顯示錯誤。</p>

## 為什麼 App 什麼都看不到

組織可以限制哪些 OAuth App 能讀取其私人資料。開啟限制後，你授權過的 App 仍然可以讓你登入，但 GitHub 回應它的請求時，就好像該組織的私人儲存庫不存在一樣。App 收到的是空列表，而不是錯誤。這就是為什麼設計不良的儀表板會顯示「一切正常」，實際上卻什麼也看不到。

Whoships 在開始關注之前會先檢查這一點。當組織透過 OAuth App 核准、SAML 單一登入或 IP 允許清單封鎖它時，它會暫停，在小工具和選單列中說明原因，而不會顯示空白結果。

## 如何請求核准（成員）

1. 在 GitHub 上打開該 App 的授權：**Settings › Applications › Authorized OAuth Apps**，然後點按該 App。（在 Whoships 中，等待畫面上的**在 GitHub 上打開 Whoships** 會帶你到那裡。）
2. 在 **Organization access** 下，點按你的組織旁邊的 **Request access**。
3. 告訴擁有者原因。Whoships 的**拷貝給擁有者的訊息**會拷貝一則簡短的說明，附上核准頁面的直接連結。

## 如何核准（擁有者）

1. 在 GitHub 上打開組織，前往 **Settings**。
2. 在 **Third-party Access** 下，點按 **OAuth app policy**。
3. 在請求列表中找到該 App，點按 **Review**，然後點按 **Grant access**。

核准適用於組織中所有登入該 App 的人。擁有者可以隨時在同一頁面拒絕或撤銷。

## Whoships 請求的權限

Whoships 透過 GitHub 的裝置流程登入，並請求三個權限範圍：

- `repo`：讀取私人儲存庫中的拉取請求、審查、檢查、工作流程執行、分支和安全性警示。對 OAuth App 來說，GitHub 沒有這個權限範圍的唯讀版本。
- `read:org`：讀取組織及其成員和團隊。
- `read:user`：讀取你自己的個人檔案，以得知哪些審查和拉取請求是你的。

Whoships 只會讀取資料。它從不留言、核准、合併、推送或更改設定，而且讀取的內容會留在你的 Mac 上：Whoships 沒有伺服器。

## 替代方案：個人存取權杖

如果核准要等太久，Whoships 可以使用具有相同 `repo`、`read:org` 和 `read:user` 權限範圍的傳統個人存取權杖。OAuth App 限制不適用於權杖。如果你的組織使用 SAML 單一登入，請在 GitHub 上點按權杖旁的 **Configure SSO** 並為該組織授權。

Whoships 每兩分鐘重新檢查一次存取權，一旦組織允許它進入，就會自動開始並傳送通知。更多資訊請參閱[支援](/zh-hant/support/)。
