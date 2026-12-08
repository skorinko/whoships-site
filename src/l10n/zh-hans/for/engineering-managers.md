---
title: "面向工程经理的 Whoships：团队情况一目了然"
h1: 面向工程经理的 Whoships
short: 面向工程经理
description: "工程经理如何使用 Whoships：在 Mac 桌面上根据 GitHub 数据查看谁在做什么、审查瓶颈、周期时间和 DORA 交付指标。"
updated: 2026-12-08
order: 2
faqItems:
  - ["Whoships 是开发者生产力追踪工具吗？", "不是。它显示的是组织中任何人在 GitHub 上都能看到的分支、拉取请求和运行。“活跃成员”统计的是活跃度而非绩效，Whoships 也不保留任何个人的历史记录。"]
  - ["可以和团队分享这些数字吗？", "Whoships 是你 Mac 上的个人视图。很多经理会在站会或回顾会上把桌面仪表盘投到屏幕上，而不是发送报告。"]
  - ["它会连接 Jira 或 Linear 吗？", "不会。“谁在做什么”会在分支名称和拉取请求标题中找出 ENG-123 这样的工单编号，因此无需连接这两个工具，编号也会显示出来。"]
---
<p class="answer">工程经理需要知道工作卡在哪里、交付趋势如何，但又不想催大家汇报状态，也不想打开度量平台。Whoships 在你的 Mac 上根据 GitHub 显示这些信息：谁在做什么、哪些拉取请求在等待审查以及在等谁、周期时间，以及四项 DORA 指标，全部在后台刷新。</p>

## 工程经理需要看到什么？

<div class="table">

| 问题 | 监控项 | 刷新频率 |
|---|---|---|
| 现在每个人都在做什么？ | [谁在做什么](/zh-hans/watchers/who-is-working-on-what/) | 15 分钟 |
| 审查卡在哪里，谁的请求太多？ | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/) | 15 分钟 |
| 我们交付得多快、多稳？ | [交付（DORA）](/zh-hans/watchers/dora-metrics/) | 60 分钟 |
| 现在有什么地方出问题了吗？ | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) | 15 分钟 |
| 本周谁在承担审查工作？ | [活跃成员](/zh-hans/watchers/team-activity/) | 15 分钟 |

</div>

## 用在日常工作中

- **站会前：** “谁在做什么”列出每个人的分支、打开的拉取请求、工单编号，以及过去 48 小时内交付的内容。这样站会就可以专注于阻碍。请参阅[用桌面仪表盘开站会](/zh-hans/guides/standup-from-github-dashboard/)。
- **一对一面谈时：** “流程健康度”显示等待最久的拉取请求，以及有三个或更多待处理请求的审查者。这比一句“最近怎么样？”更适合作为开场。
- **每月：** “交付”显示部署频率、前置时间、变更失败率和恢复时间，每项都附带趋势。更多内容请参阅[从 GitHub 衡量 DORA 指标](/zh-hans/guides/dora-metrics-github/)。

## Whoships 刻意不做的事

它不给开发者排名，不统计工时，也不保留个人的历史记录。“活跃成员”被标注为活跃度，因为拉取请求的数量说明不了工作的价值。用它来发现负担过重的审查者和变得沉默的人，然后去和他们聊聊。

## Whoships 还是度量平台？

如果你需要为许多团队分别统计数字，并附带历史和基准对比向上汇报，LinearB 或 Swarmia 这样的平台是更好的工具。如果你带一个或几个团队，希望这些信号就在日常工作旁边，一次性 €19.99 的 Whoships 就够了。请参阅 [Whoships 与工程度量平台对比](/zh-hans/compare/whoships-vs-engineering-metrics-platforms/)。

[下载 Whoships](/download)，用示例数据试用，无需账户。
