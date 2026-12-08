---
title: "查看整個 GitHub 組織的 Dependabot 警示"
h1: "整個組織的 Dependabot 警示"
short: "組織的 Dependabot 警示"
description: "在哪裡查看 GitHub 組織所有儲存庫的 Dependabot 警示：安全性概覽、篩選器、誰看得到，以及 API。"
updated: 2026-12-08
order: 10
faqItems:
  - ["誰可以看到整個組織的 Dependabot 警示？", "組織擁有者和安全性管理員可以看到所有儲存庫的警示。其他成員只能看到自己有權存取安全性警示的儲存庫。"]
  - ["有組織 Dependabot 警示的 API 嗎？", "有：<code>GET /orgs/{org}/dependabot/alerts</code>。呼叫者必須是擁有者或安全性管理員，傳統權杖需要 <code>security_events</code> 權限範圍。"]
  - ["為什麼 Whoships 說有些警示無法讀取？", "GitHub 只會傳回登入帳號有權查看的警示，而且只限已啟用 Dependabot 的儲存庫。Whoships 會在「安全性」卡片的附註中列出無法讀取的儲存庫。"]
---
<p class="answer">要查看 GitHub 組織中每個儲存庫的 Dependabot 警示，請打開組織的 <strong>Security</strong> 分頁：安全性概覽會列出所有儲存庫的警示，並提供嚴重程度、生態系統、套件和儲存庫等篩選器。組織擁有者和安全性管理員可以看到全部。如果想不打開 GitHub 就隨時看到重大警示，Whoships 的「安全性」監控項目會把它們顯示在你的 Mac 桌面上。</p>

<p class="small">GitHub 的相關資訊已於 2026 年 12 月 8 日在 GitHub Docs 中核對。</p>

## 在 GitHub 上的位置

1. 在 github.com 上打開你的組織，點按 **Security** 分頁（較新的帳號顯示為 Security and quality）。
2. 選擇 **Dependabot**，列出所有儲存庫的警示。
3. 進行篩選，例如 `severity:critical,high is:open has:patch`，找出已有修正版本的嚴重警示。

Insights 區塊中還有一個 **Dependabot dashboard**，附帶警示優先順序漏斗，預設會把警示縮小到有修補程式、嚴重程度為重大或高，且 EPSS 分數在 1% 以上的項目。

## 實用的篩選器

<div class="table">

| 篩選器 | 顯示 |
|---|---|
| `severity:critical,high` | 嚴重的警示 |
| `has:patch` | 升級版本即可修正的警示 |
| `ecosystem:npm` | 單一套件生態系統 |
| `repo:NAME` / `team:NAME` / `topic:NAME` | 單一儲存庫、團隊或主題 |
| `scope:runtime` | 排除開發用相依套件 |

</div>

## 誰能看到什麼

- **擁有者和安全性管理員**：所有儲存庫。
- **成員**：只有自己能查看安全性警示的儲存庫，通常是自己擔任管理員的儲存庫。

更詳細的安全性概覽檢視，需要搭配 Team 和 Enterprise 方案的 GitHub 付費安全性產品。

## 使用 API

`GET /orgs/{org}/dependabot/alerts` 傳回組織的警示，可依 `state`、`severity`、`ecosystem`、`package` 和 `scope` 篩選，每頁最多 100 筆。呼叫者必須是擁有者或安全性管理員；傳統權杖需要 `security_events`。

## 讓重大警示留在桌面上

Whoships 的[安全性監控項目](/zh-hant/watchers/security-alerts/)每小時重新整理一次，把高風險和重大的 Dependabot、程式碼掃描和機密掃描警示，與分支保護缺口、未經核准的合併和新的外部協作者一起顯示。它會讀取你的帳號能看到的內容，並註明無法讀取的部分。另請參閱[稽核整個組織的分支保護](/zh-hant/guides/audit-branch-protection-github-org/)。
