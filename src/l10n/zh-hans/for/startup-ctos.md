---
title: "面向初创公司 CTO 的 Whoships：无需平台掌握交付"
h1: 面向初创公司 CTO 的 Whoships
short: 面向初创公司 CTO
description: "初创公司 CTO 如何用 Whoships 查看整个 GitHub 组织的交付、安全警报、CI 以及谁在交付什么，无需购买度量平台。"
updated: 2026-12-08
order: 3
faqItems:
  - ["需要在我们的仓库或 CI 中安装什么吗？", "不需要。Whoships 使用你自己的登录读取 GitHub API。无需安装 GitHub App，没有 webhook，也无需改动流水线。"]
  - ["每个工程师都需要许可证吗？", "只有使用 Whoships 的人需要。许可证归个人所有，可用于此人使用的所有 Mac。很多团队从 CTO 或技术负责人开始用起。"]
  - ["Whoships 能看到安全警报吗？", "能，前提是你的账户有权限：GitHub 只向管理员和安全管理员显示 Dependabot、代码扫描和机密信息扫描警报，而且只在启用了这些功能的仓库中显示。Whoships 会列出它无法读取的部分。"]
---
<p class="answer">初创公司 CTO 想知道团队是否在交付、有没有东西坏了、是否存在安全问题，但又不想按席位为度量平台付费，也不想花时间搭建。Whoships 在你的 Mac 上根据 GitHub 显示这三方面：DORA 交付指标，CI 失败和有风险的推送，以及 Dependabot、代码扫描和分支保护缺口，一次性 €19.99。</p>

## CTO 每天都会问的三个问题

<div class="table">

| 问题 | 监控项 |
|---|---|
| 我们在交付吗？每周部署次数、前置时间、失败 | [交付（DORA）](/zh-hans/watchers/dora-metrics/) |
| 有东西坏了吗？变红的 `main`、强制推送、未经审查的合并、热修复 | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) |
| 我们有安全隐患吗？严重警报、未受保护的 `main`、新的外部协作者 | [安全](/zh-hans/watchers/security-alerts/) |

</div>

如果 CI 分钟数或不稳定的构建是一项成本，请加上 [CI 健康度](/zh-hans/watchers/github-actions-failures/)；如果你想不用问就知道每个人在交付什么，请加上[谁在做什么](/zh-hans/watchers/who-is-working-on-what/)。

## 为什么暂时不用度量平台？

LinearB 和 Swarmia 这样的平台是为多个团队和向管理层汇报而设计的。它们按每名开发者每月收费，并以拥有全组织访问权限的 GitHub App 形式安装。对于五到三十人的团队，这往往是超出需要的流程。Whoships 无需在组织中安装任何东西，数据留在你的 Mac 上，每人一次性 €19.99。当团队规模超出它的能力时，[与度量平台的对比](/zh-hans/compare/whoships-vs-engineering-metrics-platforms/)会说明你能多得到什么。

## 设置

1. [下载 Whoships](/download)，使用 GitHub 登录。如果你的组织限制 OAuth App，作为所有者，你可以在授权时直接为 Whoships 授予访问权限。
2. 选择组织。在“所有仓库”模式下，Whoships 最多关注 100 个仓库，并跳过 60 天内没有推送的仓库。
3. 从菜单栏开启[桌面仪表盘](/zh-hans/github-dashboard-mac/)，或添加一个显示交付和安全的特大号小组件。
4. 如果你的生产分支或环境不是 `main` 或 `production`，请在“设置 › 规则”中设置，让 DORA 指标统计正确的部署。请参阅[从 GitHub 衡量 DORA 指标](/zh-hans/guides/dora-metrics-github/)。
