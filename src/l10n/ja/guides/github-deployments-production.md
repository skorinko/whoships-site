---
title: "GitHub Deployments で本番デプロイを追跡する"
h1: GitHub Deployments で本番デプロイを追跡する
short: 本番環境の GitHub Deployments
description: "environment: production を指定した GitHub Actions のジョブがデプロイを記録するしくみ、確認場所、プランごとの機能、DORA に必要な理由。"
updated: 2026-12-08
order: 12
faqItems:
  - ["ワークフローから GitHub のデプロイメントを作成するには？", "デプロイするジョブに <code>environment: production</code> を追加します。すると GitHub がその環境のデプロイメントを記録し、ジョブの進行に合わせて状態を更新します。"]
  - ["プライベートリポジトリで環境を無料で使えますか？", "GitHub Free では、環境は公開リポジトリでのみ使えます。GitHub Pro と Team ではプライベートリポジトリでも設定できますが、プライベートリポジトリでの必須レビュアーと待機タイマーには GitHub Enterprise が必要です。"]
  - ["DORA メトリクスに Deployments は必要ですか？", "必須ではありませんが、より正確になります。Deployments がないと、ツールはリリースや本番ブランチへのマージからデプロイを推測するしかなく、失敗したデプロイも見えません。"]
---
<p class="answer">GitHub で本番デプロイを追跡するには、デプロイを行う GitHub Actions のジョブに <code>environment: production</code> を追加します。すると GitHub は、ジョブが実行されるたびにデプロイメントを記録し、その状態はジョブに合わせて進行中、成功、失敗と変わります。リポジトリの Deployments ページで履歴を確認でき、DORA メトリクスを計測するツールはマージから推測する代わりに実際のデプロイを数えられます。</p>

<p class="small">GitHub に関する情報は、2026年12月8日に GitHub Docs で確認しました。</p>

## 設定する

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

最初の実行で、`production` 環境がなければ作成されます。保護ルールやシークレットを追加するために、**Settings › Environments** で作成しておくこともできます。

## GitHub が記録するもの

- ジョブが実行されるたびに、その環境の**デプロイメント**。
- ジョブの進行に合わせた**デプロイメントの状態**：queued、in progress、success、failure、error、inactive。
- コミット、ワークフローの実行、そして設定していれば環境の URL。

リポジトリのホームページ右サイドバーの **Deployments** で確認できます。アクティブなデプロイメント、環境ごとのタイムライン、すべての履歴が見られます。

## プランごとの環境の保護

<div class="table">

| 機能 | Free | Pro / Team | Enterprise |
|---|---|---|---|
| プライベートリポジトリでの環境 | なし | あり | あり |
| デプロイできるブランチとタグのルール | 公開リポジトリ | あり | あり |
| 環境のシークレットと変数 | 公開リポジトリ | あり | あり |
| 必須レビュアー、待機タイマー（プライベートリポジトリ） | なし | なし | あり |

</div>

## DORA メトリクスにとって重要な理由

[デプロイ頻度](/ja/glossary/deployment-frequency/)、[リードタイム](/ja/glossary/lead-time-for-changes/)、[変更失敗率](/ja/glossary/change-failure-rate/)、[復旧時間](/ja/glossary/time-to-restore/)はどれも、本番環境がいつ変わったかを知ることに依存しています。リリースや `main` へのマージは推測ですが、`production` へのデプロイメントは事実です。失敗したときも含めて。

Whoships の[デリバリー（DORA）ウォッチャー](/ja/watchers/dora-metrics/)は、リポジトリに本番環境への Deployments があればまずそれを使い、なければリリース、それもなければ本番ブランチへのマージを使い、各リポジトリがどのソースを使っているかを表示します。本番とみなす環境名（デフォルトは `production`、`prod`、`live`）は 設定 › ルール にあります。
