---
title: "用 GitHub 桌面仪表盘开站会"
h1: 用 GitHub 仪表盘开站会
short: 用 GitHub 仪表盘开站会
description: "用 GitHub 数据缩短站会：每个人在做什么、交付了什么、哪些卡在审查、哪里出了问题，会前就准备好。"
updated: 2026-12-08
order: 7
faqItems:
  - ["站会能完全靠 GitHub 数据异步进行吗？", "部分可以。分支、拉取请求和合并能说明大家在做什么、交付了什么。但它们反映不了计划、担忧或 GitHub 之外的工作，因此这些内容仍需简短的书面或口头更新。"]
  - ["工单编号从哪里来？", "Whoships 使用“设置 › 规则”中的模式，在分支名称和拉取请求标题中找出 ENG-123 这样的编号，因此无需连接 Jira 或 Linear，它们的编号就会显示出来。"]
  - ["应该在共享屏幕上显示仪表盘吗？", "在会议中效果很好：在共享屏幕的那台 Mac 上开启桌面仪表盘即可。每个人那一行显示的，都是组织中任何人在 GitHub 上本来就能看到的信息。"]
---
<p class="answer">站会要讲的大部分内容其实已经在 GitHub 里了：每个人在做什么、昨天交付了什么、哪些拉取请求在等待审查。会前看一下，或者在屏幕上共享，站会就可以专注于阻碍，而不是汇报状态。Whoships 把这些内容汇集在你 Mac 桌面上的一个视图中。</p>

## GitHub 已经知道昨天和今天的什么

<div class="table">

| 站会问题 | 在 GitHub 上的位置 | 在 Whoships 中 |
|---|---|---|
| 你昨天做了什么？ | 已合并的拉取请求和推送 | [谁在做什么](/zh-hans/watchers/who-is-working-on-what/)：过去 48 小时内交付的内容 |
| 你今天要做什么？ | 本周推送的分支、打开的拉取请求 | 谁在做什么：分支、打开的 PR、工单编号 |
| 什么阻碍了你？ | 等待审查或 CI 的拉取请求 | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/)以及每个人的[我在等待](/zh-hans/watchers/my-pull-requests-waiting-on-review/) |
| 有什么坏了吗？ | `main` 上的 CI 失败、热修复 | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) |

</div>

## 三步开完十分钟站会

1. **会前两分钟，看一眼仪表盘。** 从菜单栏开启[桌面仪表盘](/zh-hans/github-dashboard-mac/)。“谁在做什么”列出每个人的分支、打开的拉取请求、工单编号，以及过去 48 小时内合并的内容。
2. **先处理出问题的地方。** 如果“需要关注”显示 `main` 上的 CI 失败或热修复，就先讲这个。
3. **然后轮流只谈阻碍。** “流程健康度”列出打开一天后仍无审查的拉取请求、停滞的拉取请求，以及有三个或更多待处理请求的审查者。就这些问一问，再让大家补充 GitHub 显示不了的内容。

## 不用 Whoships

这些信息大部分也可以直接从 GitHub 获取：

- 昨天以来合并的拉取请求：搜索 `is:pr is:merged org:your-org merged:>=2026-12-07`。
- 按人查看打开的拉取请求：`is:pr is:open org:your-org author:LOGIN`。
- 等待首次审查的拉取请求：`is:pr is:open org:your-org review:none draft:false`。

每个人都要搜索好几次，所以大多数团队并不这样做。而这正是 Whoships 每 15 分钟在后台替你完成的工作。

## 保持公平

“谁在做什么”显示的是 GitHub 上的活动，而不是付出或价值。正在结对编程、做审查、写文档或排查生产问题的人，可能没有新分支。用这个视图来开启对话，而不是评判别人。更多内容请参阅[面向工程经理的 Whoships](/zh-hans/for/engineering-managers/)。
