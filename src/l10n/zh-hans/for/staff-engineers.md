---
title: "面向资深工程师的 Whoships：审查与 CI 失败"
h1: 面向资深工程师的 Whoships
short: 面向资深工程师
description: "资深工程师如何使用 Whoships：在 Mac 桌面上查看等待你的审查、全组织 main 上的 CI 失败和强制推送，以及卡住的拉取请求。"
updated: 2026-12-08
order: 1
faqItems:
  - ["如果我不管理任何人，Whoships 还有用吗？", "有用。资深工程师关注的大多不是人，而是代码的流转：等待你的审查、你自己的拉取请求、main 上的 CI 失败，以及卡在审查中的拉取请求。对应的就是待我处理、需要关注和流程健康度。"]
  - ["可以只关注我负责的仓库吗？", "可以。在“设置 › 仓库”中选择 Whoships 关注哪些仓库，全组织范围的监控项就只会查看这些仓库。"]
  - ["它会什么事都通知我吗？", "不会。默认只对警告及以上级别的新事项发送通知，你可以调高或调低这个级别。启动后的首次刷新不会重复推送旧的警报。"]
---
<p class="answer">资深工程师审查的代码比写的还多，也往往是最先发现 <code>main</code> 变红或有风险的变更落地的人。Whoships 把这些信号留在你的 Mac 桌面上：所有请求你或你所在团队进行的审查、你自己的拉取请求及其 CI 失败原因，以及全组织范围的警报，例如 CI 失败、强制推送和跳过审查的合并。</p>

## 资深工程师需要看到什么？

<div class="table">

| 问题 | 监控项 | 刷新频率 |
|---|---|---|
| 哪些审查在等我？ | [待我处理](/zh-hans/watchers/pull-requests-waiting-for-my-review/) | 3 分钟 |
| 我的哪些 PR 被阻塞了，在等谁？ | [我在等待](/zh-hans/watchers/my-pull-requests-waiting-on-review/) | 3 分钟 |
| 有什么地方出问题了吗？变红的 `main`、强制推送、未经审查的合并 | [需要关注](/zh-hans/watchers/red-ci-force-pushes/) | 15 分钟 |
| 哪些拉取请求卡住了，谁是瓶颈？ | [流程健康度](/zh-hans/watchers/pull-request-cycle-time/) | 15 分钟 |
| 哪些工作流不稳定或在变慢？ | [CI 健康度](/zh-hans/watchers/github-actions-failures/) | 60 分钟 |

</div>

## 好用的桌面布局

- 一个**特大号小组件**，并排显示待我处理和需要关注：左边是你的队列，右边是组织中出问题的地方。
- 下方放一个**中号流程健康度**小组件，查看停滞的拉取请求和审查瓶颈。
- 当桌面被窗口挡住时，看**菜单栏**中的数字。它的弹出窗口显示待我处理、我在等待和需要关注。

如果你更喜欢只看一个视图，可以改为开启[桌面仪表盘](/zh-hans/github-dashboard-mac/)：每个监控项都以卡片形式显示在窗口后方，最紧急的排在最前。

## 为什么 CI 失败原因很重要

当你的拉取请求检查失败时，Whoships 会根据失败的步骤和作业日志的末尾显示原因：测试、Lint、类型检查、构建、超时、磁盘空间不足、内存不足、网络、访问被拒等。你一眼就能看出是自己的代码还是运行器的问题，无需打开日志。更多内容请参阅[我的 GitHub Actions 运行为什么失败了？](/zh-hans/guides/why-github-actions-failed/)

## 五分钟完成设置

1. [下载 Whoships](/download)，点按**使用示例数据试用**，用一个虚构的组织查看所有监控项。
2. 使用 GitHub 登录并选择组织。如果组织限制 OAuth App，需要所有者批准 Whoships 一次；请参阅[让组织批准 OAuth App](/zh-hans/guides/github-org-approve-oauth-app/)。
3. 在“设置 › 仓库”中选择你关心的仓库。
4. 添加小组件（[如何添加 GitHub 小组件](/zh-hans/guides/add-github-widgets-mac/)），并开启“设置 › 通用 › 登录时打开”。

关注你自己的组织可免费使用 14 天，之后一次性 €19.99。
