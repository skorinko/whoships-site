---
title: "查看整个 GitHub 组织的 Dependabot 警报"
h1: 整个组织的 Dependabot 警报
short: 组织的 Dependabot 警报
description: "在哪里查看 GitHub 组织所有仓库的 Dependabot 警报：安全概览、筛选器、谁能看到警报，以及 API。"
updated: 2026-12-08
order: 10
faqItems:
  - ["谁能看到整个组织的 Dependabot 警报？", "组织所有者和安全管理员能看到所有仓库的警报。其他成员只能看到自己有权访问安全警报的仓库。"]
  - ["有获取组织 Dependabot 警报的 API 吗？", "有：<code>GET /orgs/{org}/dependabot/alerts</code>。调用者必须是所有者或安全管理员，经典令牌需要 <code>security_events</code> 权限范围。"]
  - ["为什么 Whoships 说有些警报无法读取？", "GitHub 只返回已登录账户有权查看的警报，而且只在启用了 Dependabot 的仓库中返回。Whoships 会在“安全”卡片的备注中列出它无法读取的仓库。"]
---
<p class="answer">要查看 GitHub 组织中所有仓库的 Dependabot 警报，请打开组织的 <strong>Security</strong> 标签页：安全概览会列出各仓库的警报，并可按严重程度、生态系统、软件包和仓库筛选。组织所有者和安全管理员能看到全部内容。如果想不打开 GitHub 也能随时看到严重警报，Whoships 的“安全”监控项会把它们显示在你的 Mac 桌面上。</p>

<p class="small">GitHub 的相关信息已于 2026年12月8日在 GitHub Docs 中核实。</p>

## 在 GitHub 上哪里找到它们

1. 在 github.com 上打开你的组织，点按 **Security** 标签页（较新的账户上显示为 Security and quality）。
2. 选择 **Dependabot**，列出各仓库的警报。
3. 进行筛选，例如用 `severity:critical,high is:open has:patch` 查看已有修复的严重警报。

Insights 部分还有一个 **Dependabot dashboard**，提供警报优先级漏斗，默认会把警报缩小到有补丁、严重程度为严重或高，且 EPSS 分数在 1% 或以上的警报。

## 实用的筛选器

<div class="table">

| 筛选器 | 显示 |
|---|---|
| `severity:critical,high` | 严重的警报 |
| `has:patch` | 升级版本即可修复的警报 |
| `ecosystem:npm` | 某一个软件包生态系统 |
| `repo:NAME` / `team:NAME` / `topic:NAME` | 某一个仓库、团队或主题 |
| `scope:runtime` | 排除开发依赖 |

</div>

## 谁能看到什么

- **所有者和安全管理员：** 所有仓库。
- **成员：** 只有他们能查看安全警报的仓库，通常是他们担任管理员的仓库。

更详细的安全概览视图需要 GitHub 面向 Team 和 Enterprise 套餐的付费安全产品。

## 使用 API

`GET /orgs/{org}/dependabot/alerts` 返回组织的警报，可按 `state`、`severity`、`ecosystem`、`package` 和 `scope` 筛选，每页最多 100 条。调用者必须是所有者或安全管理员；经典令牌需要 `security_events`。

## 把严重警报留在桌面上

Whoships 的[“安全”监控项](/zh-hans/watchers/security-alerts/)每小时刷新一次，显示高危和严重级别的 Dependabot、代码扫描和机密信息扫描警报，以及分支保护缺口、未经批准的合并和新的外部协作者。它读取你的账户能看到的内容，并注明无法读取的部分。另请参阅[审查整个组织的分支保护](/zh-hans/guides/audit-branch-protection-github-org/)。
