---
title: "スタートアップ CTO のための Whoships：デリバリーを把握"
h1: スタートアップ CTO のための Whoships
short: スタートアップ CTO 向け
description: "スタートアップの CTO が、メトリクスプラットフォームを買わずに、デリバリー、セキュリティ、CI、誰が何をリリースしているかを Whoships で把握する方法。"
updated: 2026-12-08
order: 3
faqItems:
  - ["リポジトリや CI に何かをインストールする必要がありますか？", "いいえ。Whoships はあなた自身のサインインで GitHub の API を読み取ります。インストールする GitHub App も、Webhook も、パイプラインの変更もありません。"]
  - ["エンジニア全員にライセンスが必要ですか？", "Whoships を使う人だけです。ライセンスは個人用で、その人が使う Mac で使えます。多くのチームは CTO やテックリードから使い始めます。"]
  - ["Whoships はセキュリティアラートを見られますか？", "あなたのアカウントが見られるなら、はい。GitHub は Dependabot、コードスキャン、シークレットスキャンのアラートを管理者とセキュリティマネージャーに、しかも該当機能が有効な場所でだけ表示します。Whoships は読み取れなかったものを一覧表示します。"]
---
<p class="answer">スタートアップの CTO が知りたいのは、チームがリリースできているか、何か壊れていないか、セキュリティの問題がないかです。それも、メトリクスプラットフォームにシート課金で支払ったり、導入したりせずに。Whoships は GitHub からその3つを Mac に表示します。DORA のデリバリーメトリクス、CI 失敗と危険な push、Dependabot、コードスキャン、ブランチ保護の抜けを、€19.99 の買い切りで。</p>

## CTO が毎日問う3つのこと

<div class="table">

| 問い | ウォッチャー |
|---|---|
| リリースできている？週あたりのデプロイ、リードタイム、失敗 | [デリバリー（DORA）](/ja/watchers/dora-metrics/) |
| 何か壊れている？`main` の失敗、force push、レビューなしのマージ、hotfix | [要注意](/ja/watchers/red-ci-force-pushes/) |
| リスクにさらされている？重大なアラート、保護のない `main`、新しい外部コラボレーター | [セキュリティ](/ja/watchers/security-alerts/) |

</div>

CI の分数や不安定なビルドがコストになっているなら [CI の健全性](/ja/watchers/github-actions-failures/)を、各メンバーが何をリリースしているかを聞かずに知りたいなら[誰が何を](/ja/watchers/who-is-working-on-what/)を加えましょう。

## なぜまだメトリクスプラットフォームではないのか？

LinearB や Swarmia のようなプラットフォームは、多数のチームと経営層へのレポートのために作られています。料金は開発者1人あたりの月額で、Organization 全体にアクセスできる GitHub App としてインストールします。5〜30人のチームには、必要以上のプロセスになることがよくあります。Whoships は Organization へのインストールが不要で、データを Mac の中に保ち、1人 €19.99 の買い切りです。物足りなくなったら、[メトリクスプラットフォームとの比較](/ja/compare/whoships-vs-engineering-metrics-platforms/)で何が得られるかを確認できます。

## 設定

1. [Whoships をダウンロード](/download)し、GitHub でサインインします。Organization が OAuth アプリを制限している場合、オーナーであるあなたは認可時に自分で Whoships にアクセスを許可できます。
2. Organization を選びます。「すべてのリポジトリ」モードでは、Whoships は最大100リポジトリを監視し、60日間プッシュのないリポジトリはスキップします。
3. メニューバーから[デスクトップダッシュボード](/ja/github-dashboard-mac/)をオンにするか、デリバリーとセキュリティを並べた特大ウィジェットを追加します。
4. 本番ブランチや環境が `main` や `production` でない場合は、DORA メトリクスが正しいデプロイを数えるよう 設定 › ルール で設定します。「[GitHub から DORA メトリクスを計測する](/ja/guides/dora-metrics-github/)」をご覧ください。
