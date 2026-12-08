---
title: "GitHub のデータで作る週次エンジニアリングレポート"
h1: GitHub から週次エンジニアリングレポートを作る
short: GitHub で週次エンジニアリングレポート
description: "週次エンジニアリングレポートに入れるもの、それぞれの数字の GitHub での出どころ、1時間の検索ではなく数分で集める方法。"
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub に Organization の週次サマリーはありますか？", "Organization 全体のものはありません。各リポジトリの Insights › Pulse はデフォルトで直近7日間を表示し、Pull requests ダッシュボードはあなた自身の作業を表示します。"]
  - ["週次レポートにはどの数字を入れるべきですか？", "フローと安定性を示すいくつかの数字です：リリースしたもの、デプロイと失敗、レビューで止まっているプルリクエスト、CI の健全性、未対応の重大なセキュリティアラート。個人ごとの件数は入れないでください。"]
  - ["Whoships がレポートを送ってくれますか？", "いいえ。Whoships は数字を Mac に表示するだけで、重要なものをレポートにコピーするのはあなたです。サーバはなく、何も送信しません。"]
---
<p class="answer">役に立つ週次エンジニアリングレポートは、4つの問いに答えます。何をリリースしたか、デリバリーはどうか、どこで作業が止まっているか、何がリスクか。すべて GitHub から得られます。マージされたプルリクエスト、デプロイメント、レビュー待ちのプルリクエスト、CI の結果、セキュリティアラートです。GitHub には Organization 全体の週次サマリーがないので、リポジトリごとに集めるか、すでにそれを持っているツールを使うことになります。</p>

<p class="small">GitHub に関する情報は、2026年12月8日に GitHub Docs で確認しました。</p>

## 何を入れるか

<div class="table">

| セクション | 数字 | GitHub では | Whoships では |
|---|---|---|---|
| リリース | 注目すべきマージされたプルリクエスト | `is:pr is:merged org:your-org merged:>=DATE` | [誰が何を](/ja/watchers/who-is-working-on-what/)、[活発なリポジトリ](/ja/watchers/active-repositories/) |
| デリバリー | デプロイ、リードタイム、失敗、復旧時間 | リポジトリごとの Deployments ページ | [デリバリー（DORA）](/ja/watchers/dora-metrics/) |
| フロー | 滞留 PR、最初のレビューまでの時間、サイクルタイム | 検索フィルタ | [フローの健全性](/ja/watchers/pull-request-cycle-time/) |
| 安定性 | `main` の CI 失敗、hotfix、不安定なワークフロー | リポジトリごとの Actions タブ | [要注意](/ja/watchers/red-ci-force-pushes/)、[CI の健全性](/ja/watchers/github-actions-failures/) |
| リスク | 重大なアラート、保護されていないブランチ | Organization の Security タブ | [セキュリティ](/ja/watchers/security-alerts/) |

</div>

## GitHub で役立つもの

- **Pulse**（リポジトリの Insights › Pulse）は、直近7日間をまとめます：作成・マージされたプルリクエスト、Issue、コミット。一度に1つのリポジトリです。
- github.com/pulls の **Pull requests ダッシュボード** は、Organization をまたいであなた自身のプルリクエストを表示します。
- `org:` 修飾子を使った**検索**は Organization 全体を対象にできますが、一度に1つの問いだけです。

## 15分のルーティン

1. 金曜の朝に[デスクトップダッシュボード](/ja/github-dashboard-mac/)を開きます。
2. デリバリーの数字とその傾向をコピーします。
3. フローの健全性から滞留プルリクエストとレビューのボトルネックを書き出し、それぞれへの対応を1行添えます。
4. 要注意と CI の健全性から、失敗したビルド、hotfix、不安定なワークフローを挙げます。
5. 未対応の重大なセキュリティアラートと、ブランチ保護の抜けを加えます。

## チームについてのレポートにする

個人ではなく、フローと安定性を報告しましょう。1人あたりのプルリクエスト数は価値について何も語らず、行動を悪い方向に変えてしまいます。Whoships の[活発なメンバー](/ja/watchers/team-activity/)は、負荷が集中しているレビュアーに気づくためのもので、レポート用ではありません。詳しくは「[エンジニアリングマネージャーのための Whoships](/ja/for/engineering-managers/)」をご覧ください。
