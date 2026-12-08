---
title: "コードレビューのボトルネックを見つける方法"
h1: GitHub Organization のコードレビューのボトルネックを見つける
short: コードレビューのボトルネック
description: "GitHub Organization でコードレビューが止まる場所：負荷の集中したレビュアー、誰も拾わないチームへの依頼、大きな PR、役立つ GitHub の設定。"
updated: 2026-12-08
order: 9
faqItems:
  - ["1人が抱えている保留中のレビュー数を知るには？", "<code>is:pr is:open org:your-org review-requested:LOGIN</code> で検索します。Whoships のフローの健全性ウォッチャーは、保留中の依頼が3件以上あるレビュアーを自動ですべて一覧表示します。"]
  - ["round robin と load balance の違いは？", "どちらも GitHub のチームのレビュー割り当て設定です。round robin は最も長く依頼を受けていない人を選び、load balance は未完了のものも含めて、30日間で1人あたりのレビュー数が均等になるようにします。"]
  - ["CODEOWNERS はボトルネックの原因になりますか？", "なりえます。ファイルが変更されるとオーナーに自動でレビューが依頼されるので、変更の多い領域を少人数で所有していると、依頼の大半がそこに集まります。所有者を分散させるか、load balance の割り当てを設定したチームをオーナーにしましょう。"]
---
<p class="answer">コードレビューが止まる場所は、だいたい決まっています。何にでも依頼される1人の人、誰も拾わないチームへの依頼、そしてレビューするには大きすぎるプルリクエストです。見つけるには、1人あたりの保留中のレビュー依頼を数え、作成から1日たってもレビューのないプルリクエストを探します。Whoships のフローの健全性ウォッチャーは、その両方を Mac のデスクトップに表示します。</p>

## よくある4つのボトルネック

<div class="table">

| ボトルネック | 兆候 | 対策 |
|---|---|---|
| 負荷が集中した1人のレビュアー | 同じ人に保留中の依頼が多数ある | load balance によるチームの割り当て、オーナーを増やす |
| 誰も担当しないチームへの依頼 | チームに依頼された PR がレビューされずに残る | チームのメンバー個人を自動で割り当てる |
| 大きすぎるプルリクエスト | 大きな PR ほど長く待たされ、レビューも浅くなる | 小さな PR を求め、一定サイズを超えたものを警告する |
| 別のタイムゾーンでのレビュー | 最初のレビューがいつも翌日 | 作成者と同じタイムゾーンのレビュアー、または非同期でも伝わる PR の説明 |

</div>

## GitHub の検索で見つける

- ある人のキュー：`is:pr is:open org:your-org review-requested:LOGIN`
- レビューされていないプルリクエスト：`is:pr is:open org:your-org review:none draft:false`
- チームのキュー：`is:pr is:open team-review-requested:your-org/team-name`

1つ目をレビュアーごとに実行すれば、誰に負荷がかかっているかがわかります。

## 役立つ GitHub の設定

- **チームのレビュー割り当て**（チームの設定 › Code review）：チームに依頼が来たとき、GitHub が代わりに特定のメンバーを割り当てます。*Round robin* は最も長く依頼を受けていない人を選び、*load balance* は未完了のものも含めて、30日間でレビュー数が均等になるようにします。ステータスを busy にしたメンバーはスキップされます。
- **CODEOWNERS**：ファイルが変更されると、オーナーに自動でレビューが依頼されます。1人ではなく、load balance を設定したチームをオーナーにしましょう。
- **Scheduled reminders**（GitHub Team）：保留中のレビューを、決まった時刻に Slack や Teams に投稿します。

## ボトルネックを見えるようにしておく

Whoships の[フローの健全性ウォッチャー](/ja/watchers/pull-request-cycle-time/)は15分ごとに更新され、次のものを一覧表示します。

- 保留中の依頼が3件以上あるレビュアー（6件で警告）
- 作成から1日たってもレビューのないプルリクエスト
- 変更行数が1,000行を超えるプルリクエスト
- [最初のレビューまでの時間](/ja/glossary/time-to-first-review/)と[サイクルタイム](/ja/glossary/pull-request-cycle-time/)の中央値

各レビュアーは[要対応](/ja/watchers/pull-requests-waiting-for-my-review/)で自分のキューを、各作成者は[待っているもの](/ja/watchers/my-pull-requests-waiting-on-review/)で誰を待っているかを確認できます。
