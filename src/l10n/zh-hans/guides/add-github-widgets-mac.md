---
title: "如何在 Mac 桌面上添加 GitHub 小组件"
h1: 在 Mac 桌面上添加 GitHub 小组件
short: 在 Mac 上添加 GitHub 小组件
description: "分步教程：用小组件把 GitHub 拉取请求、代码审查和 CI 放到 Mac 桌面上，选择显示内容，并附三种适合不同角色的布局。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub 有 Mac 小组件吗？", "没有。GitHub 自己的 Mac App GitHub Desktop 是一个 Git 客户端，不带小组件。Whoships 为一个 GitHub 组织提供 Mac 小组件。"]
  - ["小组件可以放在哪里？", "桌面上或通知中心里。从 macOS Sonoma 起，小组件可以直接放在桌面上。"]
  - ["为什么我的小组件看起来变淡了？", "当有 App 窗口位于前台时，macOS 会调暗桌面小组件。可在“系统设置 › 桌面与程序坞 › 在桌面上调暗小组件”中关闭。"]
---
<p class="answer">GitHub 没有 Mac 小组件，但 Whoships 补上了。安装 Whoships 并使用 GitHub 登录，然后按住 Control 键点按桌面，选取“编辑小组件”，搜索 Whoships，把小组件拖到桌面上即可。每个小组件显示一个监控项，例如等待你审查的 PR 或 CI 健康度，并会自动更新。</p>

## 分步操作

1. **安装 Whoships。** [下载](/download)（需要 macOS 26 或更高版本），打开磁盘映像，将 Whoships 拖到“应用程序”文件夹。
2. **登录。** 打开 Whoships，点按**使用 GitHub 登录**；也可以选择**使用示例数据试用**，先用一个虚构的组织把一切设置好。
3. **选择要关注的组织。**
4. **添加小组件。** 按住 Control 键点按桌面上的空白处，选取**编辑小组件**。搜索 **Whoships**，把想要的尺寸拖到桌面上。
5. **选择显示内容。** 按住 Control 键点按小组件，选取**编辑“Whoships”**。选择一个监控项，或选择**最紧急**，它会自动跟随当前有最严重事项的监控项。
6. **保持最新。** 开启“设置 › 通用 › **登录时打开**”。小组件会在 Whoships 刷新时更新。

## 哪种尺寸适合哪个监控项？

<div class="table">

| 尺寸 | 最适合 |
|---|---|
| 小号 | 一眼看清一个数字：有多少 PR 需要你处理、CI 成功率 |
| 中号 | 列表的前几行，附带关键数字 |
| 大号 | 完整列表：最多六行，附带原因和标签 |
| 特大号 | 并排显示两个监控项，例如待我处理和需要关注 |

</div>

## 三种好用的布局

**开发者。** 一个大号[待我处理](/zh-hans/watchers/pull-requests-waiting-for-my-review/)小组件，加一个中号[我在等待](/zh-hans/watchers/my-pull-requests-waiting-on-review/)。无需切换 App，就能看到要做的审查和你在等谁。

**团队负责人或资深工程师。** 一个同时显示待我处理和[需要关注](/zh-hans/watchers/red-ci-force-pushes/)的特大号小组件，再加一个中号[流程健康度](/zh-hans/watchers/pull-request-cycle-time/)。这样你自己的待办、出问题的地方以及审查卡在哪里，全都一目了然。

**CTO 或工程经理。** [交付（DORA）](/zh-hans/watchers/dora-metrics/)、[安全](/zh-hans/watchers/security-alerts/)和 [CI 健康度](/zh-hans/watchers/github-actions-failures/)各一个中号小组件，再加一个小号**最紧急**。也可以不用小组件，直接开启[桌面仪表盘](/zh-hans/github-dashboard-mac/)，它会在窗口后方同时显示所有卡片。

## 使用小组件

- 点按某一行，即可在 GitHub 上打开对应的拉取请求、运行或警报。
- 右上角的圆形按钮会把小组件切换到下一个监控项。
- 铃铛按钮可将事项搁置一天。

进一步了解 [Mac 上的 GitHub 小组件](/zh-hans/github-widgets-mac/)。
