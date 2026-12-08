---
title: "让 GitHub 组织批准 OAuth App 的方法"
h1: 让你的 GitHub 组织批准 OAuth App
short: 组织批准 OAuth App
description: "为什么 OAuth App 看不到 GitHub 组织的私有仓库、如何申请批准、所有者如何批准，以及 App 能读取哪些内容。"
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["为什么 OAuth App 看不到我所在组织的私有仓库？", "该组织开启了 OAuth App 访问限制。在所有者批准该 App 之前，它只能看到公开数据，而且 GitHub 不会报错。"]
  - ["谁可以为组织批准 OAuth App？", "组织所有者。成员可以申请批准，所有者会收到通知。"]
  - ["个人访问令牌也需要同样的批准吗？", "不需要。OAuth App 限制不适用于个人访问令牌。如果组织使用 SAML 单点登录，经典令牌仍需为 SSO 授权。"]
  - ["Whoships 能更改我组织中的内容吗？", "不能。Whoships 只读取数据。它申请的 repo 权限范围是 GitHub 通过 OAuth 授予私有仓库读取权限的唯一方式，但 Whoships 从不写入。"]
---
<p class="answer">如果你用 GitHub 登录的某个 App 看不到组织私有仓库中的任何内容，说明该组织开启了 OAuth App 访问限制。由成员为该 App 申请访问权限，再由组织所有者在 Organization settings › Third-party access › OAuth app policy 中批准。在此之前，GitHub 会悄悄对该 App 隐藏私有数据，而不是显示错误。</p>

## 为什么 App 什么都看不到

组织可以限制哪些 OAuth App 能读取其私有数据。开启限制后，你授权过的 App 仍然可以让你登录，但 GitHub 回应它的请求时，就好像组织的私有仓库不存在一样。App 拿到的是空列表，而不是错误。这就是为什么做得不好的仪表盘会显示“一切正常”，而实际上它什么都看不到。

Whoships 在开始关注之前会检查这一点。当组织通过 OAuth App 批准、SAML 单点登录或 IP 允许列表阻止它时，它会暂停，在小组件和菜单栏中说明原因，而不会显示空结果。

## 如何申请批准（成员）

1. 在 GitHub 上打开该 App 的授权页面：**Settings › Applications › Authorized OAuth Apps**，然后点按该 App。（在 Whoships 中，等待界面上的**在 GitHub 上打开 Whoships** 会直接带你到那里。）
2. 在 **Organization access** 下，点按你的组织旁边的 **Request access**。
3. 告诉所有者原因。Whoships 的**拷贝给所有者的消息**会拷贝一段简短说明，附带批准页面的直达链接。

## 如何批准（所有者）

1. 在 GitHub 上打开该组织，进入 **Settings**。
2. 在 **Third-party Access** 下，点按 **OAuth app policy**。
3. 在申请列表中找到该 App，点按 **Review**，然后点按 **Grant access**。

批准对组织中所有登录该 App 的人都有效。所有者可以随时在同一页面拒绝或撤销批准。

## Whoships 申请哪些权限

Whoships 通过 GitHub 的设备授权流程登录，并申请三个权限范围：

- `repo`：读取私有仓库中的拉取请求、审查、检查、工作流运行、分支和安全警报。GitHub 没有为 OAuth App 提供这个权限范围的只读版本。
- `read:org`：读取组织及其成员和团队。
- `read:user`：读取你自己的个人资料，以便知道哪些审查和拉取请求是你的。

Whoships 只读取数据。它从不评论、批准、合并、推送或更改设置，读取的内容也只留在你的 Mac 上：Whoships 没有服务器。

## 另一种方式：个人访问令牌

如果等待批准要花太久，Whoships 也可以使用具有相同 `repo`、`read:org` 和 `read:user` 权限范围的经典个人访问令牌。OAuth App 限制不适用于令牌。如果你的组织使用 SAML 单点登录，请在 GitHub 上点按令牌旁边的 **Configure SSO** 并为该组织授权。

Whoships 每两分钟重新检查一次访问权限，一旦组织放行，就会自动开始并发送通知。更多内容请参阅[支持](/zh-hans/support/)。
