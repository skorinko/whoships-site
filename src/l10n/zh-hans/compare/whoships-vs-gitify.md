---
title: "Whoships 与 Gitify 对比：Mac 菜单栏里的 GitHub"
h1: Whoships 与 Gitify 对比
short: Whoships 与 Gitify 对比
description: "Gitify 是适用于 Mac、Windows 和 Linux 的免费 GitHub 通知菜单栏 App。Whoships 用小组件显示组织的 PR、CI 和指标。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Gitify 是做什么的？", "Gitify 在菜单栏或系统托盘中显示你来自 GitHub 以及 GitLab、Gitea、Forgejo、Codeberg 和 Bitbucket 的通知，并发送原生通知。它免费且开源。"]
  - ["Whoships 能替代 GitHub 通知吗？", "不能完全替代。Whoships 显示的是需要你处理的事项的当前状态，而不是每一个事件。提及和讨论评论仍会以 GitHub 通知的形式到达。"]
  - ["哪一个能在 Windows 上使用？", "Gitify 可在 macOS、Windows 和 Linux 上运行。Whoships 仅支持 Mac。"]
---
<p class="answer">Gitify 和 Whoships 都在 Mac 菜单栏中，但 Gitify 是通知客户端，而 Whoships 是组织仪表盘。Gitify 显示你未读的 GitHub 通知，免费且支持所有桌面平台。Whoships 显示一个 GitHub 组织中仍在等待你的事项，以及全组织的 CI、流程、DORA 和安全情况，呈现在小组件和桌面上。</p>

<p class="small">Gitify 的相关信息已于 2026年11月20日在 gitify.io 及其 GitHub 仓库中核实。</p>

## 一览

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| 显示内容 | 你的通知（事件） | 当前状态：需要你处理的事项和组织健康状况 |
| 代码托管平台 | GitHub（含 Enterprise Server）、GitLab、Gitea、Forgejo、Codeberg、Bitbucket | GitHub.com |
| 账户 | 可同时使用多个 | 一次一个组织 |
| 平台 | macOS、Windows、Linux | Mac（macOS 26+） |
| 显示位置 | 菜单栏或系统托盘、系统通知 | 小组件、菜单栏、桌面仪表盘、通知 |
| CI 失败原因 | 无 | 有 |
| 指标和安全 | 无 | 流程健康度、DORA、CI 健康度、安全警报 |
| 价格 | 免费，开源（MIT） | 免费 14 天，之后一次性 €19.99 |

</div>

## 通知与状态

通知记录的是发生过的事：有人请求审查、检查失败、有人发表评论。无论工作是否完成，它都会一直留着，直到你把它标记为完成。Whoships 读取的则是当前状态：你完成审查后，审查请求就从列表中消失；CI 通过后，失败的检查也会消失。因此 Whoships 是待办清单，而 Gitify 是收件箱。

## 什么时候 Gitify 更合适

- 你想要**每一条通知**，包括提及、议题评论和讨论。
- 你使用 **GitLab、Bitbucket 或 GitHub Enterprise Server**、多个账户，或使用 Windows 和 Linux。
- 你想要一个**免费、开源**的工具。

## 什么时候 Whoships 更合适

- 你想看**仍在等待的事项**，而不是信息流：欠下的审查、被 CI 卡住的你的 PR 及原因、冲突、可以合并的 PR。
- 你带团队，想要**全组织的信号**：变红的 `main`、强制推送、停滞的 PR、[DORA 指标](/zh-hans/watchers/dora-metrics/)、[安全警报](/zh-hans/watchers/security-alerts/)、[不稳定的工作流](/zh-hans/watchers/github-actions-failures/)。
- 你想要**小组件和桌面仪表盘**。

很多人两个一起用：Gitify 负责交流，Whoships 负责状态。另请参阅 [Whoships 与 Trailer 对比](/zh-hans/compare/whoships-vs-trailer/)。
