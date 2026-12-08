---
title: "找出 GitHub 组织中的代码审查瓶颈"
h1: 找出 GitHub 组织中的代码审查瓶颈
short: 代码审查瓶颈
description: "GitHub 组织中代码审查卡在哪里：负担过重的审查者、没人接手的团队请求、过大的 PR，以及有帮助的 GitHub 设置。"
updated: 2026-12-08
order: 9
faqItems:
  - ["如何查看某个人有多少待处理的审查？", "搜索 <code>is:pr is:open org:your-org review-requested:LOGIN</code>。Whoships 的“流程健康度”监控项会自动列出每个有三个或更多待处理请求的审查者。"]
  - ["round robin 和 load balance 有什么区别？", "两者都是 GitHub 团队审查分配的设置。round robin 选择最久没有收到请求的人；load balance 力求在 30 天内让每个人的审查数量相等，并把尚未完成的审查计算在内。"]
  - ["CODEOWNERS 会造成瓶颈吗？", "可能会。当所有者负责的文件发生变化时，会自动请求他们审查，因此负责繁忙区域的一小群人会收到大部分请求。可以分散所有权，或者把团队设为所有者并使用负载均衡分配。"]
---
<p class="answer">代码审查往往卡在几个可预见的地方：所有 PR 都请求同一个人审查、团队请求没人接手，以及大到无法审查的拉取请求。要找出它们，请统计每个人待处理的审查请求，并找出打开一天后仍无审查的拉取请求。Whoships 的“流程健康度”监控项会在你的 Mac 桌面上同时显示这两者。</p>

## 四种常见瓶颈

<div class="table">

| 瓶颈 | 迹象 | 解决办法 |
|---|---|---|
| 某个审查者负担过重 | 同一个人有大量待处理请求 | 团队负载均衡分配，增加所有者 |
| 团队请求无人负责 | 请求团队审查的 PR 一直无人审查 | 自动从团队中指派具体成员 |
| 拉取请求过大 | 大 PR 等待最久，审查也流于表面 | 要求拆小 PR；标出超过一定规模的 PR |
| 审查者在其他时区 | 首次审查总是第二天才来 | 安排与作者同时区的审查者，或写便于异步阅读的 PR 描述 |

</div>

## 用 GitHub 搜索找出瓶颈

- 某个人的队列：`is:pr is:open org:your-org review-requested:LOGIN`
- 未经审查的拉取请求：`is:pr is:open org:your-org review:none draft:false`
- 某个团队的队列：`is:pr is:open team-review-requested:your-org/team-name`

对每个审查者运行第一条搜索，就能看出谁承担了主要负担。

## 有帮助的 GitHub 设置

- **团队审查分配**（团队设置 › Code review）：当请求团队审查时，GitHub 会改为指派具体成员。*Round robin* 选择最久没有收到请求的人；*load balance* 力求在 30 天内让审查数量平均，并把尚未完成的审查计算在内。把状态设为忙碌的成员会被跳过。
- **CODEOWNERS**：当所有者负责的文件发生变化时，会自动请求他们审查。请把团队而不是某一个人设为所有者，并开启负载均衡。
- **Scheduled reminders**（GitHub Team）：在设定的时间把待处理的审查发送到 Slack 或 Teams。

## 让瓶颈始终可见

Whoships 的[“流程健康度”监控项](/zh-hans/watchers/pull-request-cycle-time/)每 15 分钟刷新一次，并列出：

- 有三个或更多待处理请求的审查者（达到六个时发出警告）；
- 打开一天后仍无审查的拉取请求；
- 改动超过 1,000 行的拉取请求；
- [首次审查时间](/zh-hans/glossary/time-to-first-review/)和[周期时间](/zh-hans/glossary/pull-request-cycle-time/)的中位数。

每个审查者在[待我处理](/zh-hans/watchers/pull-requests-waiting-for-my-review/)中看到自己的队列，每个作者在[我在等待](/zh-hans/watchers/my-pull-requests-waiting-on-review/)中看到自己在等谁。
