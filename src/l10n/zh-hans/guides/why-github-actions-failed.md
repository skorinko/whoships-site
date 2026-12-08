---
title: "GitHub Actions 运行为什么失败？快速排查"
h1: 我的 GitHub Actions 运行为什么失败了？
short: GitHub Actions 失败原因
description: "快速找到 GitHub Actions 运行失败的原因：查看失败的步骤和日志末尾，识别超时、磁盘和不稳定测试等常见原因。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub Actions 日志里的错误在哪里？", "打开失败的运行，点按失败的作业，展开带红叉的步骤。错误几乎总在该步骤的最后 20 到 50 行中。"]
  - ["为什么我的作业失败了却没有错误信息？", "通常是运行器被停止了：作业超时、运行被取消，或运行器内存或磁盘耗尽。作业的摘要或注释会说明是哪一种。"]
  - ["如何判断一个测试是否不稳定？", "只重新运行失败的作业。如果同一个提交在没有任何改动的情况下通过了，这次失败就是不稳定导致的。如果一周内出现两次或以上，Whoships 会标记该工作流。"]
---
<p class="answer">要找出 GitHub Actions 运行失败的原因，请打开该运行，点按失败的作业，展开带红叉的步骤：原因几乎总在该步骤日志的最后几行。步骤的名称（Test、Lint、Build）在你阅读任何内容之前，就已经告诉你失败的类型。超时、取消或“no space left on device”之类的信息说明问题出在运行器上，而不是你的代码。</p>

## 三步读懂失败

1. **看检查的结论。** 在拉取请求上，显示 *Cancelled* 或 *Timed out* 的检查，与显示 *Failure* 的检查失败原因不同。Cancelled 通常表示更新的推送取代了这次运行。
2. **看失败步骤的名称。** 打开作业。第一个带红叉的步骤就是失败的那个：`Run tests`、`Lint`、`Build`、`Deploy`、`Migrate database`。光看这个就知道该由谁来处理。
3. **读该步骤日志的末尾。** 滚动到失败步骤的底部。测试运行器会在那里打印失败摘要；编译器会在稍上方打印第一个错误。如果日志很长，可以在日志视图右上角的搜索框中搜索 `error`、`FAIL` 或 `Error:`。

## 常见原因及其表现

<div class="table">

| 原因 | 典型日志行 | 怎么办 |
|---|---|---|
| 测试失败 | `FAIL`、`AssertionError`、`1 failed` | 修复测试或代码；如果已知不稳定，就重新运行 |
| Lint 或类型 | `error  'x' is defined but never used`、`TS2322` | 在本地运行 linter 或类型检查器 |
| 构建错误 | `error:`、`cannot find module`、编译器的 `exit code 1` | 检查依赖和 lockfile |
| 超时 | `The job running on runner … has exceeded the maximum execution time` | 提高 `timeout-minutes` 或加快作业 |
| 磁盘空间不足 | `No space left on device` | 清理缓存或 Docker 镜像，或使用更大的运行器 |
| 内存不足 | `Killed`、`exit code 137`、`JavaScript heap out of memory` | 降低并行度或提高内存限制 |
| 网络 | `ETIMEDOUT`、`Could not resolve host`、`429 Too Many Requests` | 重试、缓存依赖，或查看镜像仓库的状态 |
| 权限 | `Resource not accessible by integration`、`403` | 为 `GITHUB_TOKEN` 设置 `permissions:`，或检查密钥 |
| 工作流无效 | `Invalid workflow file` | 修复 YAML；GitHub 会显示出错的行 |
| 等待批准 | 运行在等待某个环境 | 由审查者批准部署 |

</div>

另外请查看 [githubstatus.com](https://www.githubstatus.com)：当 GitHub Actions 发生事故时，许多运行会同时失败，原因与你的代码毫无关系。

## 是不稳定导致的吗？

点按 **Re-run jobs › Re-run failed jobs**。如果同一个提交在没有改动的情况下通过了，这次失败就是不稳定导致的。偶尔一次不稳定只是噪音。但如果同一个工作流一周内多次只在重试后才通过，就值得修复了，因为大家会习惯性地忽略红色构建。

## 不打开日志也能看到原因

[Whoships](/zh-hans/watchers/github-actions-failures/) 会替你读取失败信息。对于你自己的拉取请求，它的“待我处理”监控项会直接在小组件中显示检查失败的原因：测试、Lint、类型检查、构建、安全扫描、部署、数据库迁移、超时、已取消、磁盘空间不足、内存不足、网络、合并冲突、访问被拒、工作流无效、需要批准或运行器问题。它根据检查的结论、失败步骤的名称和作业日志的末尾得出原因，每份日志只读取一次。

对于整个组织，[CI 健康度监控项](/zh-hans/watchers/github-actions-failures/)会列出经常失败的工作流、不稳定的工作流、变慢了 30% 的工作流、运行器排队时间和离线的自托管运行器；当 `main` 变红时，[“需要关注”监控项](/zh-hans/watchers/red-ci-force-pushes/)会发出警告。
