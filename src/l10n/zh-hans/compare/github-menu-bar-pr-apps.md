---
title: "Mac 上的 GitHub PR 菜单栏 App 对比"
h1: GitHub 拉取请求菜单栏 App 对比
short: GitHub 菜单栏 PR App
description: "PullBar Pro、GitBar、Git Glance、PRs MenuBar、PullRequestMenu 和 Whoships 对比：列出什么、GitHub Enterprise、账户、隐私和价格。"
updated: 2026-12-08
order: 6
faqItems:
  - ["哪些菜单栏 App 支持 GitHub Enterprise？", "PullBar Pro 和 PullRequestMenu 表示支持 GitHub Enterprise。Whoships 支持 github.com 上的组织，包括 Enterprise Cloud，但不支持 Enterprise Server。"]
  - ["哪些也支持 GitLab？", "GitBar（GitHub、GitLab、Azure DevOps）、Git Glance（GitHub 和 GitLab）以及 PRs MenuBar（GitHub、GitLab、Gitea 和 Forgejo）。"]
  - ["它们有桌面小组件吗？", "这些 App 的介绍页都没有提到小组件。Whoships 提供从小号到特大号的桌面小组件，以及全桌面仪表盘。"]
---
<p class="answer">有好几款 Mac 菜单栏 App 可以列出你的 GitHub 拉取请求：PullBar Pro、GitBar、Git Glance、PRs MenuBar 和 PullRequestMenu，大多数免费。它们专注于你自己的队列：等待你审查的拉取请求和你打开的拉取请求。Whoships 也在菜单栏中显示数字，但它关注整个组织，并提供小组件、CI 失败原因和团队层面的指标。</p>

<p class="small">各 App 的信息已于 2026年12月8日在其 Mac App Store 页面核实。版本和价格可能变动，请以 App Store 页面为准。</p>

## 一览

<div class="table">

| App | 列出内容 | 代码托管平台 | GitHub Enterprise | 价格 | 隐私标签 |
|---|---|---|---|---|---|
| PullBar Pro | 按标签页列出你的 PR：请求审查、指派、创建、提及、已审查 | GitHub | 支持 | 免费，解锁标签页 $3.99 | 未收集数据 |
| GitBar | 带有 Needs You 标签页的 PR 列表、搁置、一键合并 | GitHub、GitLab、Azure DevOps | 未说明 | 免费 | 数据未与你关联 |
| Git Glance | 等待你审查和你创建的 PR，按等待时长着色 | GitHub、GitLab | 未说明 | 免费 | 未收集数据 |
| PRs MenuBar | 等待你审查的 PR 数量 | GitHub、GitLab、Gitea、Forgejo | 未说明 | 免费 | 未收集数据 |
| PullRequestMenu | 你的 PR 数量及链接 | GitHub | 支持 | 免费 | 未收集数据 |
| Whoships | 待我处理、我在等待、全组织需要关注的事项 | GitHub.com | 支持 Enterprise Cloud，不支持 Server | 免费 14 天，之后一次性 €19.99 | 可选的匿名使用统计 |

</div>

## 免费 App 擅长什么

- **轻量的个人队列。** 点按一下就能看到等待你的拉取请求。
- **多个代码托管平台和账户。** GitBar 和 PRs MenuBar 支持 GitLab 等平台以及多个账户。
- **GitHub Enterprise Server。** PullBar Pro 和 PullRequestMenu 支持 Enterprise 部署。
- **在菜单栏中合并。** GitBar 可以一键合并。

## Whoships 补充了什么

- 你的拉取请求 **CI 为什么失败**，根据失败的步骤和作业日志得出，而不只是一个红色标记。
- 在[待我处理](/zh-hans/watchers/pull-requests-waiting-for-my-review/)中，**团队审查请求**与个人请求一同显示。
- **组织的状态**：[main 上的 CI 失败和强制推送](/zh-hans/watchers/red-ci-force-pushes/)、[停滞的拉取请求和瓶颈](/zh-hans/watchers/pull-request-cycle-time/)、[DORA 指标](/zh-hans/watchers/dora-metrics/)、[安全警报](/zh-hans/watchers/security-alerts/)和 [CI 健康度](/zh-hans/watchers/github-actions-failures/)。
- **小组件和桌面仪表盘**，而不只是一个菜单。

它只读取数据：不能在 Whoships 中合并或评论。

## 该选哪一个

如果你想要一个免费的个人拉取请求列表，这些 App 都是不错的起点；根据代码托管平台和 Enterprise 支持来挑选即可。如果你负责的不只是自己的队列，Whoships 能覆盖它们覆盖不到的部分。另请参阅 [Whoships 与 Trailer 对比](/zh-hans/compare/whoships-vs-trailer/)和 [Whoships 与 Gitify 对比](/zh-hans/compare/whoships-vs-gitify/)。
