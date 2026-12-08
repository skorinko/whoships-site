---
title: "如何找出 GitHub 组织中停滞的 PR"
h1: 找出 GitHub 组织中停滞的拉取请求
short: 找出停滞的拉取请求
description: "用搜索筛选找出 GitHub 组织中停滞和未经审查的拉取请求，如何处理它们，以及如何把列表放在 Mac 上。"
updated: 2026-12-08
order: 8
faqItems:
  - ["什么是停滞的拉取请求？", "一段时间内没人更新的打开状态的拉取请求，通常在等待审查或作者。Whoships 把 3 天没有更新的拉取请求视为停滞，这个阈值可以修改。"]
  - ["如何在 GitHub 上搜索旧的拉取请求？", "使用带日期的 updated 限定符：<code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> 会列出自那天起没有更新过的打开状态的拉取请求。加上 <code>sort:updated-asc</code> 可以先看最旧的。"]
  - ["应该自动关闭停滞的拉取请求吗？", "取决于项目。自动关闭停滞拉取请求的机器人能让列表保持简短，但可能让贡献者感到受挫。一个大家每天都能看到的列表，通常比悄悄关闭更有效。"]
---
<p class="answer">要找出 GitHub 组织中停滞的拉取请求，请搜索 <code>is:pr is:open org:your-org updated:&lt;DATE</code>，日期设为几天前，并用 <code>sort:updated-asc</code> 排序。这会列出从那以后没人碰过的打开状态的拉取请求。如果不想每次都搜索，Whoships 的“流程健康度”监控项会在你的 Mac 桌面上标出闲置 3 天的拉取请求，以及打开一天后仍无审查的拉取请求。</p>

## 找出卡住的拉取请求的搜索筛选

替换 `your-org` 和日期：

<div class="table">

| 你想看的 | 搜索 |
|---|---|
| 某日期后没有更新的打开 PR | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| 还没有审查的打开 PR | `is:pr is:open org:your-org review:none draft:false` |
| 等待重新审查的 PR | `is:pr is:open org:your-org review:changes_requested` |
| 旧草稿 | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

这些搜索在 GitHub 的搜索框和 [Pull requests 仪表盘](https://github.com/pulls)上都能使用。它们只是快照：要看到变化，必须重新运行。

## 拉取请求为什么会停滞

- **没有审查者。** 没有请求任何人，或者请求发给了团队，每个人都以为别人会接手。
- **某个审查者负担过重。** 所有 PR 都请求同一个人。请参阅[代码审查瓶颈](/zh-hans/guides/code-review-bottlenecks-github/)。
- **大到无法审查。** 大的拉取请求等待最久。Whoships 会标出改动超过 1,000 行的拉取请求。
- **被 CI 或作者阻塞。** 检查失败，或者作者还没处理被要求的修改。

## 如何处理停滞的拉取请求

1. 问问作者是否还需要它。如果不需要，附上说明后关闭。
2. 如果它在等待审查，请改为请求某个具体的人，而不是团队。
3. 如果它太大，请作者拆分。
4. 如果被 CI 阻塞，请查看[运行为什么失败](/zh-hans/guides/why-github-actions-failed/)。

## 让列表始终可见

Whoships 的[“流程健康度”监控项](/zh-hans/watchers/pull-request-cycle-time/)每 15 分钟列出：

- 停滞的拉取请求：3 天没有更新（9 天后发出警告）；
- 打开一天后仍无审查的拉取请求；
- 改动超过 1,000 行的拉取请求，以及超过 7 天的草稿；
- 有三个或更多待处理请求的审查者；
- 30 天没有提交且没有拉取请求的分支。

所有阈值都可以在“设置 › 规则”中修改。另请参阅术语表中的[停滞的拉取请求](/zh-hans/glossary/stale-pull-request/)。
