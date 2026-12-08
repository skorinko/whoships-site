---
title: "用 GitHub Deployments 跟踪生产部署"
h1: 用 GitHub Deployments 跟踪生产部署
short: 用于生产的 GitHub Deployments
description: "带有 environment: production 的 GitHub Actions 作业如何记录部署、在哪里查看、各套餐支持什么，以及 DORA 为什么需要它。"
updated: 2026-12-08
order: 12
faqItems:
  - ["如何从工作流创建 GitHub 部署？", "在负责部署的作业中加上 <code>environment: production</code>。GitHub 随后会为该环境记录一次部署，并在作业运行过程中更新其状态。"]
  - ["私有仓库可以免费使用环境吗？", "在 GitHub Free 上，环境只能用于公开仓库。GitHub Pro 和 Team 可以为私有仓库配置环境，但私有仓库的必需审查者和等待计时器需要 GitHub Enterprise。"]
  - ["DORA 指标需要 Deployments 吗？", "不是必需的，但有了它会更准确。没有它，工具只能根据发布或合并到生产分支来推测部署，也看不到失败的部署。"]
---
<p class="answer">要在 GitHub 上跟踪生产部署，请在负责部署的 GitHub Actions 作业中加上 <code>environment: production</code>。之后每次作业运行，GitHub 都会记录一次部署，其状态随作业变化：进行中、成功或失败。仓库的 Deployments 页面会显示历史记录，衡量 DORA 指标的工具也能统计真实的部署，而不必根据合并来推测。</p>

<p class="small">GitHub 的相关信息已于 2026年12月8日在 GitHub Docs 中核实。</p>

## 设置方法

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

如果 `production` 环境不存在，第一次运行时会自动创建。你也可以在 **Settings › Environments** 中创建它，以添加保护规则和机密。

## GitHub 记录了什么

- 每次作业运行时，为该环境记录一次**部署**。
- 随作业进展更新的**部署状态**：排队中、进行中、成功、失败、出错或非活动。
- 提交、工作流运行，以及环境 URL（如果你设置了的话）。

你可以在仓库主页右侧边栏的 **Deployments** 下找到它们：活跃的部署、每个环境的时间线以及完整历史。

## 各套餐的环境保护功能

<div class="table">

| 功能 | Free | Pro / Team | Enterprise |
|---|---|---|---|
| 私有仓库中的环境 | 否 | 是 | 是 |
| 部署分支和标签规则 | 公开仓库 | 是 | 是 |
| 环境机密和变量 | 公开仓库 | 是 | 是 |
| 必需审查者、等待计时器（私有仓库） | 否 | 否 | 是 |

</div>

## 为什么这对 DORA 指标很重要

[部署频率](/zh-hans/glossary/deployment-frequency/)、[前置时间](/zh-hans/glossary/lead-time-for-changes/)、[变更失败率](/zh-hans/glossary/change-failure-rate/)和[恢复时间](/zh-hans/glossary/time-to-restore/)都取决于知道生产环境何时发生了变化。发布和合并到 `main` 只是推测；到 `production` 的部署才是事实，包括部署失败的时候。

Whoships 的[交付（DORA）监控项](/zh-hans/watchers/dora-metrics/)在仓库有到生产环境的 Deployments 时优先使用它，其次是发布，再次是合并到生产分支，并显示每个仓库使用的是哪种来源。算作生产的环境名称（默认是 `production`、`prod`、`live`）在“设置 › 规则”中。
