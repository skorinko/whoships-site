---
title: "GitHub Actions 为什么慢？运行器排队与运行时间"
h1: GitHub Actions 为什么慢？排队时间与运行时间
short: GitHub Actions 变慢
description: "CI 慢是因为作业在等运行器，还是因为运行时间长？如何在 GitHub Actions 中判断、各套餐的并发限制，以及应先解决什么。"
updated: 2026-12-08
order: 15
faqItems:
  - ["GitHub 托管运行器上可以同时运行多少个作业？", "标准运行器上：Free 为 20 个，Pro 为 40 个，Team 为 60 个，Enterprise 为 500 个；macOS 作业在 Free、Pro 和 Team 上可同时运行 5 个，在 Enterprise 上为 50 个。超出限制的作业会在队列中等待。"]
  - ["在哪里查看排队时间？", "在组织或仓库的 Insights 中，Actions performance metrics 会显示平均排队时间、运行时间和作业失败率，并可按工作流、作业、运行器类型和操作系统细分。"]
  - ["作业的默认超时是多少？", "GitHub 托管运行器上的作业为 360 分钟（6 小时）。设置一个更低的 <code>timeout-minutes</code>，让卡住的作业尽快失败。"]
---
<p class="answer">GitHub Actions 感觉慢，原因不外乎两种：作业在队列中等待空闲的运行器，或者作业本身运行时间长。当你达到套餐的并发限制，或自托管运行器繁忙或离线时，排队时间就会增加；运行时间则随测试、构建和缓存而增长。在做任何改动之前，先查看 GitHub 的 Actions performance metrics，弄清是哪一种。</p>

<p class="small">GitHub 的相关信息已于 2026年12月8日在 GitHub Docs 和 GitHub changelog 中核实。</p>

## 是排队时间还是运行时间？

<div class="table">

| 症状 | 可能原因 | 首先尝试 |
|---|---|---|
| 作业显示“Queued”好几分钟 | 达到并发限制，或自托管运行器繁忙或离线 | 减少每次推送的并行作业，增加运行器，用 `concurrency` 取消过时的运行 |
| macOS 作业启动特别慢 | macOS 并发数低（大多数套餐为 5） | 只在 macOS 上运行确实需要 macOS 的内容 |
| 原本很短的运行变长了 | 测试或构建变多，缓存未命中 | 缓存依赖、拆分测试、检查有什么变化 |
| 偶尔出现很长的运行 | 网络、软件包仓库、运行器互相干扰 | 为下载添加重试、设置超时、使用更大的运行器 |

</div>

## 各套餐的并发限制

<div class="table">

| 套餐 | 并发作业数 | macOS 同时运行数 |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

在 Team 和 Enterprise 上，更大的运行器最多允许 1,000 个并发作业。GitHub 托管运行器上的作业最多可运行 6 小时，默认 `timeout-minutes` 为 360；分配给自托管运行器的作业最多会在队列中等待 24 小时。

## 在 GitHub 上看哪里

- **Actions performance metrics**（组织或仓库的 Insights，所有 GitHub Cloud 套餐都有）：平均排队时间、平均运行时间和作业失败率，可按工作流、作业、仓库、操作系统和运行器类型查看，最多保留一年历史。
- **Settings › Actions › Runners**：自托管运行器的状态为 Idle、Active 或 Offline。

## 先减少浪费的运行

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

当有新的推送到达时，这会取消该分支上较早的运行，这往往是缩短队列最省事的办法。

## 持续关注

Whoships 的[“CI 健康度”监控项](/zh-hans/watchers/github-actions-failures/)每小时刷新一次，显示 7 天成功率、运行时间中位数、运行器排队时间（第 90 百分位）并标出作业等待超过 5 分钟的仓库，还会显示最近运行变慢 30% 的工作流、离线的自托管运行器（需要组织管理员权限）以及 CI 时间都花在了哪里。另请参阅 [GitHub Actions 中的不稳定测试](/zh-hans/guides/flaky-tests-github-actions/)。
