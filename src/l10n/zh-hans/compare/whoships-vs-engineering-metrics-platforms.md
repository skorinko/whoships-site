---
title: "Whoships 与 LinearB、Swarmia 的 DORA 指标对比"
h1: Whoships 与工程度量平台对比
short: Whoships 与 LinearB、Swarmia 对比
description: "LinearB 和 Swarmia 是按开发者收费的 DORA 与工程度量云平台。什么时候它们更合适，什么时候 Whoships 就够用。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["LinearB 和 Swarmia 多少钱？", "2026年11月20日，LinearB 的标价为每用户每月 $29（按年付费，最少 50 个用户），提供 45 天试用，没有免费版。Swarmia 最多 9 名开发者免费，超出后每名开发者每月 $45 起，按年计费。"]
  - ["它们需要组织管理员吗？", "需要。两者都以 GitHub App 的形式安装到组织上，这需要所有者或管理员权限。Whoships 以你的身份登录，最多只需所有者批准其 OAuth App。"]
  - ["Whoships 能替代大公司的度量平台吗？", "通常不能。Whoships 是一个组织在你个人 Mac 上的视图。需要按团队向管理层汇报指标的大公司需要一个平台。"]
---
<p class="answer">LinearB 和 Swarmia 是为整个公司衡量 DORA 和其他工程指标的云平台，提供团队报告、基准对比和各种集成，按每名开发者每月收费。Whoships 是一款 Mac App，在你自己的 Mac 上为一个 GitHub 组织计算四项 DORA 指标、流程健康度和 CI 健康度，一次性 €19.99。对小团队或单个负责人来说，Whoships 往往就够用；如果要跨多个团队汇报，平台是更好的选择。</p>

<p class="small">LinearB 和 Swarmia 的信息已于 2026年11月20日在其价格页面和文档中核实。价格可能变动，请以其官网为准。</p>

## 一览

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| 类型 | 云平台 | 云平台 | Mac App，无服务器 |
| DORA 指标 | 部署频率、周期时间、变更失败率、MTTR | 部署频率、变更前置时间、部署耗时、变更失败率、MTTR | 部署频率、前置时间、变更失败率、恢复时间 |
| 价格 | 每用户每月 $29，按年付费，最少 50 个用户；Enterprise $59 | 最多 9 名开发者免费；Standard $45，Enterprise $55，每名开发者每月，按年付费 | 免费 14 天后，每人一次性 €19.99 |
| 设置 | 由组织所有者或管理员安装 GitHub App | 以管理员权限安装 GitHub App | 以你自己的身份登录；可能需要所有者批准 OAuth App |
| 数据去向 | 他们的云 | 他们的云 | 留在你的 Mac 上 |
| 团队报告、基准对比、调查 | 有 | 有 | 无 |
| 议题跟踪和事故数据 | Jira 及其他集成 | 集成和 API | 无（仅 GitHub） |
| 在你的桌面上 | 否（网页） | 否（网页、Slack） | 小组件、菜单栏、仪表盘 |
| 等待你的审查、CI 失败原因 | 无 | 无 | 有 |

</div>

## 什么时候平台更合适

- 你需要为许多团队提供**按团队的指标**，与管理层共享，并有历史数据和基准对比。
- 你希望根据**事故**（PagerDuty、Jira）衡量失败和恢复，而不是从热修复和回滚推断。
- 除了 GitHub，你还在用 **GitLab、Bitbucket 或 Azure DevOps**，或者使用 GitHub Enterprise Server。
- 你需要**工作流自动化、开发者调查**或投入报告。

## 什么时候 Whoships 就够用

- 你是**团队负责人、资深工程师或小公司的 CTO**，想自己看交付趋势，而不是向上汇报。
- 你不能或不想**安装一个拥有全组织访问权限的 GitHub App**，也不想把代码元数据发送到另一个云。
- 你希望这些数字**就在日常工作旁边**：同样的小组件还会显示等待你的审查、`main` 上的 CI 失败和失败的工作流。

## Whoships 如何衡量 DORA

部署来自到生产环境的 GitHub Deployments，其次是发布，再次是合并到生产分支。如果 24 小时内有热修复或回滚落地，该次部署就计为失败。更多内容请参阅[交付（DORA）监控项](/zh-hans/watchers/dora-metrics/)和[从 GitHub 衡量 DORA 指标](/zh-hans/guides/dora-metrics-github/)指南。
