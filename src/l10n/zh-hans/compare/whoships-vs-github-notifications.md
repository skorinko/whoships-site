---
title: "Whoships 与 GitHub 自带仪表盘和通知对比"
h1: Whoships 与 GitHub 自带的仪表盘和通知对比
short: Whoships 与 GitHub 自带工具对比
description: "GitHub 的 Pull requests 仪表盘、通知和 GitHub Desktop 已经免费提供了什么，以及 Whoships 在 Mac 上为整个组织补充了什么。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 有查看我的拉取请求的仪表盘吗？", "有。github.com/pulls 上的 Pull requests 仪表盘于 2026 年 7 月正式推出，显示审查请求、需要修复的你的 PR 以及可以合并的 PR。"]
  - ["GitHub 会显示 DORA 指标吗？", "没有内置报告。GitHub 拥有底层数据（部署、发布、合并），Whoships 等工具可以据此计算四项 DORA 指标。"]
  - ["GitHub Desktop 会显示拉取请求吗？", "GitHub Desktop 会列出当前打开仓库的拉取请求，并在你的分支检查失败时通知你。它没有小组件，也没有全组织视图。"]
---
<p class="answer">GitHub 自带的工具免费提供了很多功能：Pull requests 仪表盘会列出请求你进行的审查、需要修复的你的拉取请求以及可以合并的拉取请求，通知会在事情发生时告诉你。GitHub 没有提供的是：Mac 桌面上的视图、全组织的整体情况、一眼可见的 CI 失败原因，以及 DORA 指标。这正是 Whoships 填补的空白。</p>

<p class="small">GitHub 的相关信息已于 2026年11月20日在 GitHub Docs、GitHub changelog 和 App Store 中核实。</p>

## GitHub 提供了什么

- **Pull requests 仪表盘**（[github.com/pulls](https://github.com/pulls)）：一个收件箱，包含审查请求、需要修复的 PR（例如 CI 失败或有新评论）和可以合并的 PR，并提供 Authored by me、Review requested 等筛选器。仅限网页，只针对你自己的拉取请求。
- **通知**：每个审查请求、提及和失败的运行，可按原因、仓库和组织筛选，可在网页、电子邮件和 GitHub Mobile 中查看。
- **GitHub Desktop**：适用于 macOS 和 Windows 的免费 Git 客户端。它会列出当前打开仓库的拉取请求，并在你的分支检查失败时通知你。
- **Insights**：按仓库的图表，以及 Actions 的使用情况和性能指标。

## Whoships 补充了什么

<div class="table">

| | GitHub（免费） | Whoships |
|---|---|---|
| 请求你和你所在团队进行的审查 | 有，在网页上 | 有，小组件和菜单栏，每 3 分钟刷新 |
| CI 失败的你的 PR | 有 | 有，附带原因（测试、Lint、超时、磁盘空间不足…） |
| 常驻 Mac 桌面 | 无 | 小组件、菜单栏、全桌面仪表盘 |
| 全组织范围内 main 上的 CI 失败、强制推送、未经审查的合并 | 没有统一视图 | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) |
| 谁在做什么 | 无 | [谁在做什么](/zh-hans/watchers/who-is-working-on-what/) |
| 停滞的 PR、审查瓶颈、周期时间 | 无 | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/) |
| DORA 指标 | 无 | [交付（DORA）](/zh-hans/watchers/dora-metrics/) |
| 全组织的安全警报 | 按仓库查看，或通过安全概览 | 一张卡片中的[安全](/zh-hans/watchers/security-alerts/) |
| 不稳定和变慢的工作流 | 无 | [CI 健康度](/zh-hans/watchers/github-actions-failures/) |
| 价格 | 免费 | 免费 14 天，之后一次性 €19.99 |

</div>

## 什么时候只用 GitHub 就够了

如果你主要只需要自己的审查队列，并且不介意一直开着浏览器标签页，Pull requests 仪表盘非常出色，而且免费。针对单个组织，可以再加一个书签搜索，例如 `is:pr is:open review-requested:@me org:your-org`。请参阅[如何查看所有等待你审查的 PR](/zh-hans/guides/pull-requests-waiting-for-review-github/)。

## 什么时候 Whoships 更有帮助

当你希望**不开浏览器标签页**就能看到这些信息，当你负责的**不只是自己的拉取请求**，或者当你想要**交付、安全和 CI 健康度**却不想搭建度量平台时。Whoships 使用你自己的登录，从你的 Mac 读取同样的 GitHub 数据，只读不写。
