---
title: "什么是部署频率？DORA 指标详解"
h1: 部署频率
short: 部署频率
description: "部署频率是团队向生产环境发布的频繁程度，是 DORA 指标之一。如何根据 GitHub 统计，以及趋势能说明什么。"
updated: 2026-12-08
order: 1
faqItems:
  - ["什么算作一次部署？", "一次到达生产环境的变更。从 GitHub 数据来看，根据仓库的发布方式，可以是到生产环境的部署、一次已发布的 release，或一次合并到生产分支。"]
  - ["部署越频繁越好吗？", "更频繁、更小的部署通常意味着每次部署的风险更低、反馈更快。它反映的是批量大小和流水线的健康状况，而不是用来刷数字的目标。"]
  - ["按仓库还是按团队统计？", "两者都有用。按仓库统计能看出哪些服务很少发布；组织总计则反映整体节奏。"]
---
<p class="answer">部署频率是团队向生产环境部署的频繁程度，按一段时间统计，例如每周部署次数。它是衡量软件交付吞吐量的 DORA 指标之一。部署频繁的团队往往交付更小的变更，这些变更更容易审查、测试和回滚。</p>

## 如何计算？

**生产部署次数 ÷ 时间段长度。** DORA 自己的指南也允许用两次部署之间的间隔来衡量。

难点在于确定什么算作部署。根据 GitHub 数据：

<div class="table">

| 仓库的发布方式 | 统计什么 |
|---|---|
| 通过带有 `environment: production` 的 GitHub Actions 部署 | 到该环境的部署 |
| 发布 GitHub release | 发布 |
| 从 `main` 持续部署 | 合并到生产分支 |

</div>

## Whoships 如何衡量？

[交付（DORA）监控项](/zh-hans/watchers/dora-metrics/)按上述顺序检查每个仓库，优先使用 Deployments，并显示所用的来源。它按仓库和整个组织统计最近 30 天的部署次数，并显示与上一周期相比的变化。生产分支和环境名称在“设置 › 规则”中。分步说明请参阅[从 GitHub 衡量 DORA 指标](/zh-hans/guides/dora-metrics-github/)。

Whoships 会为结果标注等级：每周 7 次或以上为**精英**，1 次或以上为**高**，每四周 1 次或以上为**中**，低于此为**低**。请把等级当作粗略参考，把趋势当作真正的信号。

## 相关内容

- [变更前置时间](/zh-hans/glossary/lead-time-for-changes/)
- [用 GitHub Deployments 跟踪部署](/zh-hans/guides/github-deployments-production/)
