---
title: "Mac 用 GitHub プルリクエストのメニューバーアプリ比較"
h1: GitHub プルリクエストのメニューバーアプリを比較
short: GitHub のメニューバー PR アプリ
description: "PullBar Pro、GitBar、Git Glance、PRs MenuBar、PullRequestMenu、Whoships を比較：表示内容、Enterprise 対応、価格など。"
updated: 2026-12-08
order: 6
faqItems:
  - ["GitHub Enterprise に対応しているメニューバーアプリは？", "PullBar Pro と PullRequestMenu は GitHub Enterprise で使えるとしています。Whoships は Enterprise Cloud を含む github.com 上の Organization で使えますが、Enterprise Server には対応していません。"]
  - ["GitLab にも対応しているのは？", "GitBar（GitHub、GitLab、Azure DevOps）、Git Glance（GitHub と GitLab）、PRs MenuBar（GitHub、GitLab、Gitea、Forgejo）です。"]
  - ["デスクトップウィジェットがあるアプリは？", "どの掲載ページにもウィジェットの記載はありません。Whoships には小から特大までのデスクトップウィジェットと、デスクトップ全面のダッシュボードがあります。"]
---
<p class="answer">GitHub のプルリクエストを一覧表示する Mac のメニューバーアプリはいくつかあります。PullBar Pro、GitBar、Git Glance、PRs MenuBar、PullRequestMenu で、ほとんどが無料です。どれもあなた自身のキュー、つまりあなたのレビュー待ちのプルリクエストと、あなたが作成したプルリクエストに焦点を当てています。Whoships にもメニューバーの件数表示がありますが、Organization 全体を見守り、ウィジェット、CI の失敗理由、チーム単位のメトリクスを加えます。</p>

<p class="small">各アプリの Mac App Store の掲載ページで2026年12月8日に確認した情報です。バージョンと価格は変わることがあるので、掲載ページをご確認ください。</p>

## ひと目で比較

<div class="table">

| アプリ | 表示内容 | 対応サービス | GitHub Enterprise | 価格 | プライバシーラベル |
|---|---|---|---|---|---|
| PullBar Pro | タブ別のあなたの PR：レビュー依頼、アサイン、作成、メンション、レビュー済み | GitHub | 対応 | 無料、タブのアンロックは $3.99 | データの収集なし |
| GitBar | 「Needs You」タブ、スヌーズ、ワンクリックマージ付きの PR | GitHub、GitLab、Azure DevOps | 記載なし | 無料 | ユーザに関連付けられていないデータ |
| Git Glance | あなたのレビュー待ちと、あなたが作成した PR を経過時間で色分け | GitHub、GitLab | 記載なし | 無料 | データの収集なし |
| PRs MenuBar | あなたのレビュー待ち PR の件数 | GitHub、GitLab、Gitea、Forgejo | 記載なし | 無料 | データの収集なし |
| PullRequestMenu | あなたの PR の件数とリンク | GitHub | 対応 | 無料 | データの収集なし |
| Whoships | あなたの対応が必要なもの、あなたが待っているもの、Organization 全体の要注意 | GitHub.com | Enterprise Cloud は対応、Server は非対応 | 14日間無料、その後 €19.99 の買い切り | 任意の匿名利用統計 |

</div>

## 無料アプリの得意なこと

- **軽い個人用キュー。** クリックひとつで、あなたを待っているプルリクエストが表示されます。
- **複数のサービスとアカウント。** GitBar と PRs MenuBar は GitLab などにも、複数のアカウントで対応しています。
- **GitHub Enterprise Server。** PullBar Pro と PullRequestMenu は Enterprise の環境で使えます。
- **メニューバーからのマージ。** GitBar はワンクリックでマージできます。

## Whoships が加えるもの

- あなたのプルリクエストで **CI が失敗した理由**を、赤い印だけでなく、失敗したステップとジョブログから表示します。
- 個人への依頼とあわせて**チームへのレビュー依頼**も[要対応](/ja/watchers/pull-requests-waiting-for-my-review/)に表示します。
- **Organization の状態：** [main の CI 失敗と force push](/ja/watchers/red-ci-force-pushes/)、[滞留プルリクエストとボトルネック](/ja/watchers/pull-request-cycle-time/)、[DORA メトリクス](/ja/watchers/dora-metrics/)、[セキュリティアラート](/ja/watchers/security-alerts/)、[CI の健全性](/ja/watchers/github-actions-failures/)。
- メニューだけでなく、**ウィジェットとデスクトップダッシュボード**。

読み取り専用なので、Whoships からマージやコメントはできません。

## どれを選ぶべき？

自分のプルリクエストの無料リストが欲しいなら、どのアプリも良い出発点です。対応サービスと Enterprise への対応で選びましょう。自分のキュー以上のものに責任を持っているなら、Whoships がほかのアプリにない部分をカバーします。[Whoships と Trailer の比較](/ja/compare/whoships-vs-trailer/)と[Whoships と Gitify の比較](/ja/compare/whoships-vs-gitify/)もご覧ください。
