---
title: "小团队的 LinearB 替代方案：低成本获取 DORA"
h1: 适合小团队的 LinearB 替代方案
short: LinearB 替代方案
description: "LinearB 最少 50 个用户起售。小团队从 GitHub 获取 DORA 指标：Swarmia 免费版、Apache DevLake，或一次性 €19.99 的 Whoships。"
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB 有免费套餐吗？", "截至 2026年12月8日，其价格页面上没有：在 45 天免费试用之后，套餐起价为每用户每月 $29，按年计费，最少 50 个用户。"]
  - ["Google 的 Four Keys 还能用吗？", "Google 已于 2024 年 1 月归档 Four Keys 项目，并表示不再维护。Apache DevLake 是仍在积极开发的开源选择。"]
  - ["从 GitHub 获取 DORA 指标最便宜的方式是什么？", "对小团队来说：开发者少于 10 人时使用 Swarmia 免费版、自行托管 Apache DevLake，或者每人一次性 €19.99 的 Whoships。它们在功能与设置成本或费用之间的取舍各不相同。"]
---
<p class="answer">LinearB 的套餐最少 50 个用户起，这让许多小团队无法选择它。仍能从 GitHub 获得 DORA 指标的替代方案有：Swarmia，对开发者少于 10 人的公司免费；Apache DevLake，开源且自行托管；以及 Whoships，一款在你自己的 Mac 上根据 GitHub 计算四项 DORA 指标的 Mac App，一次性 €19.99。</p>

<p class="small">价格和功能已于 2026年12月8日在各厂商官网核实。价格可能变动，购买前请再次确认。</p>

## 一览

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| 类型 | 云平台 | 云平台 | 自行托管，开源 | Mac App |
| 起步价格 | $29/用户/月，按年付费，最少 50 个用户 | 少于 10 名开发者免费；之后 $45/开发者/月，按年付费 | 免费（自行承担托管） | 每人一次性 €19.99 |
| DORA 指标 | 有 | 有 | 有 | 有 |
| 设置 | 由组织所有者或管理员安装 GitHub App | 由组织所有者安装 GitHub App | Docker Compose 或 Helm，再配置连接 | 以你自己的身份登录 |
| 团队报告和历史 | 有 | 有 | 仪表盘（Grafana） | 无，个人视图 |
| 数据 | 厂商的云 | 厂商的云 | 你的服务器 | 你的 Mac |
| 日常工作视图 | 无 | Slack 集成 | 无 | 小组件：审查、CI 失败、警报 |

</div>

## Swarmia

对开发者少于 10 人的公司免费，提供除 HR 集成和 AI 之外的 Standard 功能，包括 DORA 指标。超出后，每名开发者每月 $45，按年计费。如果你想要一个真正的平台，且团队小到可以用免费版，或者愿意随着团队扩大按席位付费，它很合适。

## Apache DevLake

一个 Apache 开源项目，根据 GitHub 和其他工具计算部署频率、前置时间、变更失败率和恢复时间，并提供 Grafana 仪表盘。你需要用 Docker Compose 或 Helm 自行运行，并配置各项连接。如果有人负责托管和维护，它很合适。（Google 较早的 Four Keys 项目已于 2024 年 1 月归档。）

## Whoships

一款 Mac App，使用你自己的登录读取 GitHub，按仓库和整体显示 [DORA 指标](/zh-hans/watchers/dora-metrics/)，旁边就是你每天都会查看的内容：[等待你的审查](/zh-hans/watchers/pull-requests-waiting-for-my-review/)、[main 上的 CI 失败](/zh-hans/watchers/red-ci-force-pushes/)、[停滞的拉取请求](/zh-hans/watchers/pull-request-cycle-time/)和[安全警报](/zh-hans/watchers/security-alerts/)。无需在组织中安装任何东西，没有服务器，一次性 €19.99。

## 什么时候 LinearB 仍是更好的选择

如果你有 50 名或更多工程师，需要按团队向管理层汇报、需要工作流自动化，或者除了 GitHub 还在用 GitLab、Bitbucket 和 Azure DevOps，LinearB（或 Swarmia 的付费套餐）能做的远比个人工具多。请参阅 [Whoships 与工程度量平台对比](/zh-hans/compare/whoships-vs-engineering-metrics-platforms/)。

## Whoships 如何衡量 DORA

部署来自到生产环境的 GitHub Deployments，其次是发布，再次是合并到生产分支；如果 24 小时内出现热修复或回滚，该次部署就计为失败。详情请参阅[从 GitHub 衡量 DORA 指标](/zh-hans/guides/dora-metrics-github/)。
