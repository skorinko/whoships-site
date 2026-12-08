---
title: "面向 GitHub 开源维护者的 Whoships"
h1: 面向开源维护者的 Whoships
short: 面向开源维护者
description: "开源 GitHub 组织的维护者如何使用 Whoships：审查请求、无人审查的贡献者 PR、CI 失败和 Dependabot 警报。"
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships 支持个人仓库吗？", "不支持。它关注的是一个组织。如果你的项目在个人账户下，需要先把它转移到组织中，Whoships 才能看到。"]
  - ["可以关注多个开源组织吗？", "一次只能关注一个。你可以在“设置”中切换组织，切换后会清除数据并重新刷新。"]
  - ["Whoships 会显示议题吗？", "不会以列表形式显示。Whoships 专注于拉取请求、审查、CI、交付和安全。分支名称和 PR 标题中的工单编号会显示在“谁在做什么”中。"]
---
<p class="answer">GitHub 上开源项目的维护者要同时应付审查请求、贡献者等了好几天都没人看的拉取请求，以及 <code>main</code> 上出错的 CI。如果项目位于某个 GitHub 组织中，Whoships 会在你的 Mac 上把这些全部显示出来：请求你进行的审查、打开一天后仍无审查的拉取请求、CI 失败、不稳定的工作流和 Dependabot 警报。</p>

## 对维护者来说重要的事

<div class="table">

| 问题 | 监控项 |
|---|---|
| 有人请我审查哪些拉取请求？ | [待我处理](/zh-hans/watchers/pull-requests-waiting-for-my-review/) |
| 哪些贡献者 PR 一天都没人审查，或者已经停滞？ | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/) |
| `main` 变红了吗，有人直接推送到它了吗？ | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) |
| 哪些工作流会随机失败？ | [CI 健康度](/zh-hans/watchers/github-actions-failures/) |
| 哪些依赖存在已知漏洞？ | [安全](/zh-hans/watchers/security-alerts/) |

</div>

## 让首次审查保持快速

贡献者的第一个拉取请求，决定了项目能否留住这个人。“流程健康度”会标出每个打开一天后仍无审查的拉取请求，以及 3 天没有更新的拉取请求，不会有任何遗漏。这些阈值可以在“设置 › 规则”中修改。请参阅[找出停滞的拉取请求](/zh-hans/guides/find-stale-pull-requests-github/)。

## 繁忙的项目与 API 限额

Whoships 的刷新控制在 GitHub 每小时 5,000 个 API 点的限额之内，一般的组织约使用 400 个。在“所有仓库”模式下，它最多关注 100 个仓库，并跳过 60 天内没有推送的仓库。对于大型组织，请在“设置 › 仓库”中选择你维护的仓库。

## Whoships 不做的事

它只读取数据，从不评论、打标签、批准或合并。它显示的是拉取请求和 CI，而不是议题分类，目前也不会单独标出首次贡献者。如果要接收每条评论和提及的通知，可以搭配 [Gitify](/zh-hans/compare/whoships-vs-gitify/) 这样的通知客户端与 Whoships 一起使用。

[下载 Whoships](/download)，先用示例数据试用。
