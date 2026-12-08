---
title: "不用度量平台，从 GitHub 衡量 DORA 指标"
h1: 不用度量平台，直接从 GitHub 衡量 DORA 指标
short: 从 GitHub 衡量 DORA 指标
description: "只用 GitHub 数据衡量部署频率、变更前置时间、变更失败率和恢复时间的方法，以及这种估算的局限。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 本身会显示 DORA 指标吗？", "不会以现成报告的形式提供四项 DORA 指标。但数据都在（Deployments、发布、拉取请求和合并），因此工具和脚本可以计算出来。"]
  - ["如果不使用 GitHub Deployments，什么算作一次部署？", "一次发布，或一次合并到 main 等生产分支。Whoships 优先使用仓库中的 Deployments，其次是发布，最后是合并。"]
  - ["GitHub 数据如何判断一次部署失败了？", "看部署之后的修复。如果 24 小时内有热修复或回滚落地，Whoships 就把这次部署计为失败，并把恢复时间计算到该修复上线为止。"]
  - ["这些数字能用来比较团队吗？", "不能。DORA 指标是让团队看自己的趋势用的。各个仓库的部署方式不同，用这些数字比较团队会产生误导。"]
---
<p class="answer">只用 GitHub 就能衡量全部四项 DORA 指标。部署来自 GitHub Deployments、发布或合并到生产分支。前置时间从拉取请求的第一次提交算到发布它的那次部署；部署后不久出现热修复或回滚，就说明这次部署失败了。Whoships 在你的 Mac 上为整个组织完成这些计算，无需服务器，也无需改动流水线。</p>

## 四项 DORA 指标

DORA（DevOps Research and Assessment）用四项指标描述软件交付：

<div class="table">

| 指标 | 问题 | 来自 GitHub 数据 |
|---|---|---|
| 部署频率 | 我们多久向生产环境发布一次？ | 统计每周的生产部署次数 |
| 变更前置时间 | 从提交到上线要多久？ | 已合并 PR 的第一次提交 → 包含它的那次部署 |
| 变更失败率 | 多少部署需要修复？ | 之后出现热修复或回滚的部署 ÷ 全部部署 |
| 恢复时间 | 失败的部署多久能修好？ | 失败的部署 → 修复的部署 |

</div>

最近的 DORA 报告把最后一项称为“失败部署恢复时间”（failed deployment recovery time），衡量的是同一件事。

## 第 1 步：确定什么算部署

这是最重要的决定。每个仓库通常符合以下三种模式之一：

1. **GitHub Deployments。** 如果你的工作流会创建到名为 `production` 的环境的部署（当作业设置了 `environment: production` 时，GitHub Actions 就会这样做），这些就是你的部署。这是最准确的来源。
2. **发布。** 如果你通过发布 GitHub release 来上线，每次发布就是一次部署。
3. **合并到生产分支。** 如果从 `main` 持续部署，每次合并到 `main` 就是一次部署。

Whoships 会按这个顺序逐个仓库检查这些来源，[交付监控项](/zh-hans/watchers/dora-metrics/)会显示它用的是哪一种。生产分支名称（`main`、`master`、`production`、`prod`、`release/*`）和环境名称（`production`、`prod`、`live`）可在“设置 › 规则”中修改。

## 第 2 步：确定什么算失败

GitHub 不知道事故，但它能看到团队如何修复事故。如果团队在一天之内发布了以下内容，就有理由把这次部署视为“失败”：

- 一次回滚（标题以“Revert”开头的 PR）；
- 一个热修复分支，例如 `hotfix/*`；
- 一个带有 `hotfix`、`incident`、`sev1` 或 `sev2` 标签的 PR。

Whoships 默认使用 24 小时的时间窗口和这些模式。如果你的团队用别的方式标记事故，请修改这些模式，让变更失败率有意义。

## 第 3 步：看趋势，而不是等级

每项指标都会落在一个 DORA 表现等级中，从低到精英。等级可以作为粗略参考，但真正说明问题的是趋势：前置时间从一天慢慢涨到四天，或者一次大重构后失败增多。Whoships 按仓库和整个组织显示每项指标，以及与上一周期相比的变化。

## 仅靠 GitHub 计算 DORA 指标的局限

- **不涉及代码变更的事故。** 通过重新部署旧版本回滚、切换功能开关，或在 GitHub 之外修改配置，都不会被识别为失败。
- **包含多个服务的单体仓库。** 合并到 `main` 会被算作同一条部署流，除非每个服务都部署到各自的 GitHub 环境。
- **手动部署。** 如果有人从自己的笔记本电脑上部署，GitHub 根本看不到。在部署脚本中创建一个 GitHub Deployment 就能解决。

如果你需要来自 PagerDuty 或 Jira 的事故数据，或者需要为许多团队分别统计数字，专门的平台会做得更好。请参阅 [Whoships 与工程度量平台对比](/zh-hans/compare/whoships-vs-engineering-metrics-platforms/)。

## 在你的组织上试一试

[下载 Whoships](/download)，选择**使用示例数据试用**，先看看虚构组织的交付卡片，然后使用 GitHub 登录。关注你自己的组织可免费使用 14 天。
