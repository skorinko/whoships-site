---
title: "查看 GitHub 组织中所有待你审查的 PR"
h1: 查看整个组织中所有等待你审查的拉取请求
short: 等待你审查的 PR
description: "在一个 GitHub 组织中找出所有等待你审查的拉取请求（含团队请求）的四种方法，从搜索筛选到 Mac 小组件。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["如何在 GitHub 上找到请求我审查的拉取请求？", "搜索 <code>is:pr is:open review-requested:@me</code>，或打开 github.com/pulls/review-requested。加上 <code>org:your-org</code> 可限定到一个组织。"]
  - ["review-requested:@me 包含发给我所在团队的请求吗？", "包含。<code>review-requested:@me</code> 包括发给你所在团队的请求。要只看发给你个人的请求，请用 <code>user-review-requested:@me</code>。"]
  - ["能在 Mac 桌面上看到这些审查请求吗？", "能。Whoships 在“待我处理”监控项中显示它们，可作为桌面小组件、出现在菜单栏和桌面仪表盘中，每 3 分钟刷新一次。"]
---
<p class="answer">要查看一个 GitHub 组织中所有等待你审查的拉取请求，请在 GitHub 上搜索 <code>is:pr is:open review-requested:@me org:your-org</code>。结果会列出发给你和你所在团队的请求。如果想不开浏览器标签页也能一直看到这个列表，可以用 Whoships 这样的 Mac App，把它显示为桌面小组件并放到菜单栏中。</p>

## 1. 使用 GitHub 的搜索筛选

GitHub 的拉取请求搜索能识别审查请求发给了谁。把下面任意一条粘贴到 github.com 顶部的搜索框中，并替换 `your-org`：

<div class="table">

| 你想看的 | 搜索 |
|---|---|
| 所有等待你或你所在团队的 PR | `is:pr is:open review-requested:@me org:your-org` |
| 只看发给你个人的请求 | `is:pr is:open user-review-requested:@me org:your-org` |
| 发给某个团队的请求 | `is:pr is:open team-review-requested:your-org/team-name` |
| 你审查过但尚未批准的 PR | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

把最常用的那条加入书签。列表在加载时是准确的，但它不会自动更新，有新请求时也不会提醒你。

## 2. 使用 Pull requests 仪表盘

GitHub 的 [Pull requests 仪表盘](https://github.com/pulls)于 2026 年 7 月正式推出，它有一个收件箱，包含审查请求、需要修复的你的拉取请求（例如 CI 失败或有新评论）以及可以合并的拉取请求，还有 **Review requested** 等筛选器。它涵盖你所属的所有组织，因此如果只关心其中一个，请加上 `org:` 筛选。只要你愿意一直开着浏览器标签页并刷新，它就是最好的免费视图。

## 3. 依靠通知

GitHub 会为每个审查请求发送通知，你可以用 `reason:review-requested` 筛选收件箱。通知记录的是发生过的事，而不是仍在等待的事：PR 合并后，请求仍留在收件箱中；而你把它标记为完成后，即使审查还没做，它也会消失。通知适合作为提醒，不太适合当待办清单。

## 4. 把列表放到桌面上

[Whoships](/zh-hans/github-widgets-mac/) 是一款让这个列表始终呈现在你眼前的 Mac App。它的[“待我处理”监控项](/zh-hans/watchers/pull-requests-waiting-for-my-review/)会针对你选择的组织显示：

- 请求你或你所在团队审查的拉取请求；
- CI 失败的你自己的拉取请求，以及失败原因（测试、Lint、构建、超时、磁盘空间不足等）；
- 有合并冲突或被要求修改的你的拉取请求，以及可以合并的拉取请求。

它每 3 分钟刷新一次，可显示为桌面小组件、[菜单栏](/zh-hans/github-menu-bar-app-mac/)中的数字，以及[桌面仪表盘](/zh-hans/github-dashboard-mac/)上的卡片。事项完成后就会从列表中消失，因为 Whoships 从 GitHub 读取的是当前状态，而不是事件流。它只读取数据，从不批准、评论或合并。

## 该用哪一种？

<div class="table">

| | 搜索筛选 | Pull requests 仪表盘 | 通知 | Whoships |
|---|---|---|---|---|
| 团队请求 | 是 | 是 | 是 | 是 |
| 仅限一个组织 | 用 `org:` | 用筛选器 | 用筛选器 | 是 |
| 自动更新 | 否 | 否 | 是 | 每 3 分钟 |
| 完成后消失 | 是 | 是 | 否 | 是 |
| CI 失败的你的 PR | 否 | 是 | 部分 | 是，附带原因 |
| 浏览器之外 | 否 | 否 | 移动 App | 小组件、菜单栏、桌面 |
| 价格 | 免费 | 免费 | 免费 | 免费 14 天，之后一次性 €19.99 |

</div>

如果你每天只看两次审查，一个加入书签的搜索就够了。如果审查是你工作的重要部分，比如资深工程师或团队负责人，那么一个始终留在屏幕上、自动更新的列表能省去来回切换的麻烦。
