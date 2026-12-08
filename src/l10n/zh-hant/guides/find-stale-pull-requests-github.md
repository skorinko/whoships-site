---
title: "如何找出 GitHub 組織中停滯的拉取請求"
h1: "找出 GitHub 組織中停滯的拉取請求"
short: "找出停滯的拉取請求"
description: "用搜尋篩選器找出整個 GitHub 組織中停滯和未經審查的拉取請求、該如何處理，以及如何讓列表留在你的 Mac 上。"
updated: 2026-12-08
order: 8
faqItems:
  - ["什麼是停滯的拉取請求？", "一段時間沒人更新的開啟中拉取請求，通常在等待審查或作者。Whoships 把 3 天沒有更新的拉取請求視為停滯，這個門檻可以更改。"]
  - ["如何在 GitHub 上搜尋舊的拉取請求？", "使用 updated 限定詞加上日期：<code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> 會列出從那天起沒有更新的開啟中拉取請求。加上 <code>sort:updated-asc</code> 即可先看到最舊的。"]
  - ["應該自動關閉停滯的拉取請求嗎？", "要看專案而定。自動關閉停滯拉取請求的機器人能讓列表保持精簡，但可能讓貢獻者感到挫折。一個大家每天都看得到的列表，通常比默默關閉更有效。"]
---
<p class="answer">要找出 GitHub 組織中停滯的拉取請求，請搜尋 <code>is:pr is:open org:your-org updated:&lt;DATE</code>，日期設為幾天前，並用 <code>sort:updated-asc</code> 排序。這會列出從那之後沒人動過的開啟中拉取請求。如果不想每次都搜尋，Whoships 的「流程健康度」監控項目會在你的 Mac 桌面上標示閒置 3 天的拉取請求，以及開啟一天後仍無人審查的拉取請求。</p>

## 找出卡住的拉取請求的搜尋篩選器

替換 `your-org` 和日期：

<div class="table">

| 你想要的 | 搜尋 |
|---|---|
| 某日期之後沒有更新的開啟中 PR | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| 尚未有任何審查的開啟中 PR | `is:pr is:open org:your-org review:none draft:false` |
| 等待重新審查的 PR | `is:pr is:open org:your-org review:changes_requested` |
| 舊的草稿 | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

這些搜尋可以在 GitHub 的搜尋框和 [Pull requests 儀表板](https://github.com/pulls)中使用。它們只是快照：想知道有什麼變化，就必須重新執行。

## 拉取請求為什麼會停滯

- **沒有審查者**。沒有請求任何人，或請求發給了團隊，大家都以為會有別人處理。
- **一位審查者負擔過重**。什麼都找同一個人審查。請參閱[程式碼審查瓶頸](/zh-hant/guides/code-review-bottlenecks-github/)。
- **大到難以審查**。大型拉取請求等最久。Whoships 會標示變更超過 1,000 行的拉取請求。
- **被 CI 或作者卡住**。檢查失敗，或作者尚未處理被要求的修改。

## 如何處理停滯的拉取請求

1. 問作者是否還需要它。如果不需要，附上說明後關閉。
2. 如果它在等待審查，請指定特定的人，而不是團隊。
3. 如果它太大，請要求拆分。
4. 如果被 CI 卡住，請查看[執行為什麼失敗](/zh-hant/guides/why-github-actions-failed/)。

## 讓列表保持可見

Whoships 的[流程健康度監控項目](/zh-hant/watchers/pull-request-cycle-time/)每 15 分鐘列出：

- 停滯的拉取請求：3 天沒有更新（超過 9 天發出警告）；
- 開啟一天後仍無人審查的拉取請求；
- 變更超過 1,000 行的拉取請求，以及超過 7 天的草稿；
- 有 3 個以上待處理請求的審查者；
- 30 天沒有提交且沒有拉取請求的分支。

所有門檻都可以在「設定 › 規則」中更改。另請參閱詞彙表中的[停滯的拉取請求](/zh-hant/glossary/stale-pull-request/)。
