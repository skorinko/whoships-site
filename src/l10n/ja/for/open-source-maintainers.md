---
title: "GitHub の OSS メンテナーのための Whoships"
h1: オープンソースのメンテナーのための Whoships
short: OSS メンテナー向け
description: "OSS の GitHub Organization のメンテナーが Whoships で見るもの：レビュー依頼、未レビューの PR、CI 失敗、Dependabot。"
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships は個人のリポジトリでも使えますか？", "いいえ。Whoships が見守るのは1つの Organization です。プロジェクトが個人アカウントの下にある場合、Whoships で見るには Organization に移す必要があります。"]
  - ["複数のオープンソース Organization を見守れますか？", "一度に1つです。設定 で Organization を切り替えると、データが消去されて更新されます。"]
  - ["Whoships は Issue を表示しますか？", "リストとしては表示しません。Whoships が扱うのは、プルリクエスト、レビュー、CI、デリバリー、セキュリティです。ブランチ名や PR タイトルに含まれるチケットキーは、誰が何をに表示されます。"]
---
<p class="answer">GitHub のオープンソースプロジェクトのメンテナーは、レビュー依頼、最初の反応を何日も待っているコントリビューターのプルリクエスト、そして <code>main</code> で壊れる CI に追われています。プロジェクトが GitHub Organization にあるなら、Whoships はそれらすべてを Mac に表示します。あなたへのレビュー依頼、1日たってもレビューのないプルリクエスト、CI 失敗、不安定なワークフロー、Dependabot アラートです。</p>

## メンテナーにとって大事なこと

<div class="table">

| 問い | ウォッチャー |
|---|---|
| どのプルリクエストのレビューを頼まれている？ | [要対応](/ja/watchers/pull-requests-waiting-for-my-review/) |
| 1日レビューがない、または滞留しているコントリビューターの PR は？ | [フローの健全性](/ja/watchers/pull-request-cycle-time/) |
| `main` の CI は失敗している？誰かが直接 push した？ | [要注意](/ja/watchers/red-ci-force-pushes/) |
| ランダムに失敗するワークフローは？ | [CI の健全性](/ja/watchers/github-actions-failures/) |
| 既知の脆弱性がある依存関係は？ | [セキュリティ](/ja/watchers/security-alerts/) |

</div>

## 最初のレビューを速く

コントリビューターの最初のプルリクエストは、プロジェクトが人を得るか失うかの分かれ目です。フローの健全性は、作成から1日たってもレビューのないプルリクエストと、3日間更新のないプルリクエストをすべて警告するので、取りこぼしがありません。しきい値は 設定 › ルール で変更できます。「[滞留プルリクエストを見つける](/ja/guides/find-stale-pull-requests-github/)」をご覧ください。

## 忙しいプロジェクトと API の上限

Whoships は GitHub の1時間あたり5,000 API ポイントの上限内で更新し、一般的な Organization では約400ポイントを使います。「すべてのリポジトリ」モードでは100リポジトリで打ち切り、60日間プッシュのないリポジトリはスキップします。大きな Organization では、設定 › リポジトリ でメンテナンスしているリポジトリを選びましょう。

## Whoships がしないこと

読み取るだけで、コメント、ラベル付け、承認、マージは一切行いません。表示するのはプルリクエストと CI で、Issue のトリアージではありません。また、初めてのコントリビューターを区別する機能はまだありません。すべてのコメントやメンションの通知が欲しいなら、[Gitify](/ja/compare/whoships-vs-gitify/) のような通知クライアントを Whoships と併用するとよいでしょう。

[Whoships をダウンロード](/download)して、まずはサンプルデータで試してみましょう。
