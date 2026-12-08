---
title: "小規模チーム向け LinearB の代替：低予算で DORA"
h1: 小規模チーム向けの LinearB の代替
short: LinearB の代替
description: "LinearB は50ユーザーから。小規模チーム向けの DORA：Swarmia の無料枠、Apache DevLake、€19.99 の Whoships。"
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB に無料プランはありますか？", "2026年12月8日時点の料金ページにはありません。プランは45日間の無料トライアルのあと、1ユーザーあたり月額 $29（年払い、最低50ユーザー）からです。"]
  - ["Google の Four Keys はまだ選択肢になりますか？", "Google は2024年1月に Four Keys プロジェクトをアーカイブし、メンテナンスされていないとしています。活発に開発されているオープンソースの選択肢は Apache DevLake です。"]
  - ["GitHub から DORA メトリクスを得るいちばん安い方法は？", "小規模チームなら、開発者10人未満の Swarmia の無料枠、Apache DevLake のセルフホスト、または1人 €19.99 の買い切りの Whoships です。それぞれ、機能と導入の手間やコストのバランスが異なります。"]
---
<p class="answer">LinearB のプランは50ユーザーからなので、多くの小規模チームには向きません。GitHub から DORA メトリクスを得られる代替には、開発者10人未満の企業なら無料の Swarmia、オープンソースでセルフホストの Apache DevLake、そして4つの DORA メトリクスを GitHub からあなた自身の Mac 上で計算する Mac アプリ Whoships（€19.99 の買い切り）があります。</p>

<p class="small">価格と機能は、2026年12月8日に各社の公式サイトで確認しました。価格は変わることがあるので、購入前にご確認ください。</p>

## ひと目で比較

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| 種類 | クラウドプラットフォーム | クラウドプラットフォーム | セルフホスト、オープンソース | Mac アプリ |
| 最低価格 | $29/ユーザー/月、年払い、最低50ユーザー | 開発者10人未満は無料、それ以上は $45/開発者/月、年払い | 無料（ホスティングは自前） | 1人 €19.99 の買い切り |
| DORA メトリクス | あり | あり | あり | あり |
| 導入 | Organization のオーナーまたは管理者が GitHub App を導入 | Organization のオーナーが GitHub App を導入 | Docker Compose または Helm と、各種接続の設定 | あなた自身としてサインイン |
| チームレポートと履歴 | あり | あり | ダッシュボード（Grafana） | なし、個人用ビュー |
| データ | ベンダーのクラウド | ベンダーのクラウド | 自社のサーバ | あなたの Mac |
| 日々の仕事のビュー | なし | Slack 連携 | なし | ウィジェット：レビュー、CI 失敗、アラート |

</div>

## Swarmia

開発者10人未満の企業は無料で、HR 連携と AI を除く Standard の機能が使え、DORA メトリクスも含まれます。それを超えると、年払いで開発者1人あたり月額 $45 です。本格的なプラットフォームが欲しく、無料枠に収まる規模であるか、成長に合わせてシート課金を払う準備があるなら適しています。

## Apache DevLake

GitHub やその他のツールから、デプロイ頻度、リードタイム、変更失敗率、復旧時間を計算する Apache のオープンソースプロジェクトで、Grafana のダッシュボードを備えています。Docker Compose か Helm で自分で運用し、接続を設定します。ホスティングとメンテナンスを担当できる人がいるなら適しています。（Google の以前の Four Keys プロジェクトは2024年1月にアーカイブされました。）

## Whoships

あなた自身のサインインで GitHub を読み取る Mac アプリで、[DORA メトリクス](/ja/watchers/dora-metrics/)をリポジトリごとと全体で表示します。しかも日々確認するもののすぐ横に。[あなたのレビュー待ち](/ja/watchers/pull-requests-waiting-for-my-review/)、[main の CI 失敗](/ja/watchers/red-ci-force-pushes/)、[滞留プルリクエスト](/ja/watchers/pull-request-cycle-time/)、[セキュリティアラート](/ja/watchers/security-alerts/)です。Organization へのインストールもサーバも不要で、€19.99 の買い切りです。

## それでも LinearB が適している場合

エンジニアが50人以上いて、経営層向けのチームごとのレポート、ワークフローの自動化、または GitHub に加えて GitLab、Bitbucket、Azure DevOps への対応が必要なら、LinearB（または Swarmia の有料プラン）は個人用ツールよりはるかに多くのことができます。[Whoships とエンジニアリングメトリクスプラットフォームの比較](/ja/compare/whoships-vs-engineering-metrics-platforms/)をご覧ください。

## Whoships による DORA の計測方法

デプロイは、本番環境への GitHub Deployments から、なければリリースから、それもなければ本番ブランチへのマージから取得します。24時間以内に hotfix や revert が続いたデプロイは失敗とみなします。詳しくは「[GitHub から DORA メトリクスを計測する](/ja/guides/dora-metrics-github/)」をご覧ください。
