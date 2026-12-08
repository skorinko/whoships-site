---
title: "Whoships 与 Trailer 对比：Mac 上的 GitHub PR"
h1: Whoships 与 Trailer 对比
short: Whoships 与 Trailer 对比
description: "Trailer 是查看你的 GitHub PR 和议题的免费开源菜单栏 App。Whoships 用小组件关注整个组织，提供 CI 失败原因和 DORA 指标。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Trailer 免费吗？", "免费。Trailer 采用 MIT 许可证，免费且开源。它的 macOS App 从官网下载，并会自动更新。"]
  - ["Trailer 有 Mac 小组件吗？", "Trailer 的文档没有提到 macOS 小组件；它常驻在菜单栏中。它的 iOS App Pocket Trailer 提供“今天”视图和 Apple Watch 复杂功能。"]
  - ["可以同时使用 Trailer 和 Whoships 吗？", "可以。它们各自独立读取 GitHub。有些人用 Trailer 获取每个 PR 的详细通知，用 Whoships 在桌面上查看全组织的整体情况。"]
---
<p class="answer">Trailer 和 Whoships 都把 GitHub 拉取请求带到 Mac 菜单栏中，但它们回答的是不同的问题。Trailer 是一个免费开源的客户端，覆盖你在所有仓库中参与的拉取请求和议题，并在有评论和状态变化时通知你。Whoships 则把一个组织作为整体来关注，呈现在小组件和桌面上，并提供 CI 失败原因、流程健康度、DORA 指标和安全警报。</p>

<p class="small">Trailer 的相关信息已于 2026年11月20日在其官网、GitHub 仓库和 App Store 页面核实。</p>

## 一览

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| 跟踪内容 | 你的 PR 和议题：Mine、Participated、Mentioned、Merged、Closed | 一个组织：需要你处理的、你在等待的，以及全组织的健康状况 |
| 显示位置 | 菜单栏；iPhone、iPad 和 Watch App | 桌面小组件、菜单栏、全桌面仪表盘 |
| macOS 小组件 | 未提及 | 从小号到特大号 |
| CI | 每个 PR 的状态 | 状态，以及检查失败的原因 |
| 全组织视图 | 无 | 需要关注、谁在做什么、活跃仓库和成员 |
| 指标 | 无 | 流程健康度、DORA、CI 健康度 |
| 安全警报 | 无 | Dependabot、代码扫描和机密信息扫描、分支保护 |
| GitHub Enterprise | 支持 GitHub Enterprise | github.com（含 Enterprise Cloud）；不支持 Enterprise Server |
| 登录方式 | 个人访问令牌 | GitHub 登录或个人访问令牌 |
| 价格 | 免费，开源（MIT） | 免费 14 天，之后一次性 €19.99 |

</div>

## 什么时候 Trailer 更合适

- 你想要**每个拉取请求的详细通知**：新评论、审查、合并和状态变化，并且各个分区可以静音和搁置。
- 你在**多个组织或 GitHub Enterprise Server** 中工作。
- 你想要**免费开源**的工具，或者需要在 iPhone 和 Apple Watch 上使用。

## 什么时候 Whoships 更合适

- 你带团队，想要**一眼看清整个组织**：`main` 上的 CI 失败、强制推送、停滞的拉取请求、审查瓶颈、谁在做什么。
- 你想不打开日志就知道 **CI 为什么失败**：Whoships 读取失败的步骤和作业日志的末尾，直接告诉你“测试失败”“超时”或“磁盘空间不足”。
- 你想要 **DORA 指标、安全警报和 CI 健康度**，又不想另外用一个度量平台。
- 比起菜单，你更喜欢**小组件和桌面仪表盘**。

## 两个都试试

两者都使用你自己的登录读取 GitHub，并把数据留在你的 Mac 上。Whoships 有一个无需账户的[示例数据模式](/zh-hans/github-dashboard-mac/)，所以你不用登录就能比较。另请参阅 [Whoships 与 Gitify 对比](/zh-hans/compare/whoships-vs-gitify/)以及[最好用的 Mac GitHub App](/zh-hans/guides/best-github-apps-mac/)盘点。
