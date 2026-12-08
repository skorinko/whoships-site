---
title: "用 GitHub 数据制作工程周报"
h1: 用 GitHub 数据制作工程周报
short: 用 GitHub 做工程周报
description: "工程周报该写什么，每个数字在 GitHub 中从哪里来，以及如何几分钟就收集齐，而不是花一小时搜索。"
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub 有组织的每周摘要吗？", "没有覆盖整个组织的摘要。每个仓库的 Insights › Pulse 默认显示最近七天，Pull requests 仪表盘显示你自己的工作。"]
  - ["周报里应该放哪些数字？", "几个能反映流程和稳定性的数字：交付了什么、部署和失败、卡在审查中的拉取请求、CI 健康度，以及未解决的严重安全警报。不要放按人统计的数字。"]
  - ["Whoships 能替我发送周报吗？", "不能。Whoships 在你的 Mac 上显示这些数字，你把重要的内容拷贝到周报里。它没有服务器，不发送任何内容。"]
---
<p class="answer">一份有用的工程周报回答四个问题：交付了什么、交付情况如何、工作卡在哪里、有什么风险。这些都可以来自 GitHub：已合并的拉取请求、部署、等待审查的拉取请求、CI 结果和安全警报。GitHub 没有覆盖整个组织的每周摘要，所以你要么逐个仓库收集，要么使用已经汇总好这些数据的工具。</p>

<p class="small">GitHub 的相关信息已于 2026年12月8日在 GitHub Docs 中核实。</p>

## 应该包含什么

<div class="table">

| 部分 | 数字 | 在 GitHub 中 | 在 Whoships 中 |
|---|---|---|---|
| 已交付 | 值得一提的已合并拉取请求 | `is:pr is:merged org:your-org merged:>=DATE` | [谁在做什么](/zh-hans/watchers/who-is-working-on-what/)、[活跃仓库](/zh-hans/watchers/active-repositories/) |
| 交付 | 部署、前置时间、失败、恢复时间 | 每个仓库的 Deployments 页面 | [交付（DORA）](/zh-hans/watchers/dora-metrics/) |
| 流程 | 停滞的 PR、首次审查时间、周期时间 | 搜索筛选 | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/) |
| 稳定性 | 变红的 `main`、热修复、不稳定的工作流 | 每个仓库的 Actions 标签页 | [需要关注](/zh-hans/watchers/red-ci-force-pushes/)、[CI 健康度](/zh-hans/watchers/github-actions-failures/) |
| 风险 | 严重警报、未受保护的分支 | 组织的 Security 标签页 | [安全](/zh-hans/watchers/security-alerts/) |

</div>

## GitHub 能帮上什么

- **Pulse**（仓库的 Insights › Pulse）汇总最近七天：新打开和已合并的拉取请求、议题和提交。一次只能看一个仓库。
- github.com/pulls 上的 **Pull requests 仪表盘**涵盖你自己在各个组织中的拉取请求。
- 用 `org:` 限定符**搜索**可以覆盖整个组织，但一次只能回答一个问题。

## 15 分钟的例行流程

1. 周五早上打开[桌面仪表盘](/zh-hans/github-dashboard-mac/)。
2. 拷贝“交付”的数字及其趋势。
3. 记下“流程健康度”中停滞的拉取请求和审查瓶颈，并用一句话写明你打算怎么处理。
4. 列出“需要关注”和“CI 健康度”中的失败构建、热修复和不稳定的工作流。
5. 加上未解决的严重安全警报和分支保护缺口。

## 聚焦团队

汇报流程和稳定性，而不是个人。按人统计的拉取请求数量说明不了价值，还会把行为引向错误的方向。Whoships 的[活跃成员](/zh-hans/watchers/team-activity/)是用来发现负担过重的审查者的，不是用来写报告的。更多内容请参阅[面向工程经理的 Whoships](/zh-hans/for/engineering-managers/)。
