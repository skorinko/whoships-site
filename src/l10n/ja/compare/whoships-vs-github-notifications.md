---
title: "Whoships と GitHub 標準のダッシュボード・通知の比較"
h1: Whoships と GitHub 標準のダッシュボード・通知
short: Whoships と GitHub 標準ツール
description: "GitHub の Pull requests ダッシュボード、通知、GitHub Desktop が無料でできることと、Whoships が Mac で加えるもの。"
layout: article.njk
order: 3
updated: 2026-11-20
faqItems:
  - ["GitHub に自分のプルリクエスト用のダッシュボードはありますか？", "はい。2026年7月に一般提供が始まった github.com/pulls の Pull requests ダッシュボードで、レビュー依頼、修正が必要なあなたの PR、マージできる状態の PR を確認できます。"]
  - ["GitHub は DORA メトリクスを表示しますか？", "標準のレポートとしては表示しません。GitHub には元になるデータ（デプロイ、リリース、マージ）があり、Whoships のようなツールがそこから4つの DORA メトリクスを計算します。"]
  - ["GitHub Desktop にプルリクエストは表示されますか？", "GitHub Desktop は、開いているリポジトリのプルリクエストを一覧表示し、自分のブランチでチェックが失敗すると通知します。ウィジェットや Organization 全体のビューはありません。"]
---
<p class="answer">GitHub 標準のツールは、無料で多くのことをカバーしています。Pull requests ダッシュボードには、あなたへのレビュー依頼、修正が必要なあなたのプルリクエスト、マージできる状態のものが並び、通知は何かが起きたときに知らせてくれます。GitHub にないのは、Mac のデスクトップでのビュー、Organization 全体の状況、ひと目でわかる CI の失敗理由、そして DORA メトリクスです。Whoships はそこを埋めます。</p>

<p class="small">GitHub に関する情報は、2026年11月20日に GitHub Docs、GitHub changelog、App Store で確認しました。</p>

## GitHub が提供するもの

- **Pull requests ダッシュボード**（[github.com/pulls](https://github.com/pulls)）：レビュー依頼、修正が必要な PR（CI の失敗や新しいコメントなど）、マージできる状態の PR を集めた受信トレイで、Authored by me や Review requested などのフィルタがあります。ウェブのみで、対象はあなた自身のプルリクエストです。
- **通知**：すべてのレビュー依頼、メンション、失敗した実行。理由、リポジトリ、Organization で絞り込めて、ウェブ、メール、GitHub Mobile で受け取れます。
- **GitHub Desktop**：macOS と Windows 用の無料の Git クライアント。開いているリポジトリのプルリクエストを一覧表示し、自分のブランチでチェックが失敗すると通知します。
- **Insights**：リポジトリごとのグラフと、Actions の使用量とパフォーマンスのメトリクス。

## Whoships が加えるもの

<div class="table">

| | GitHub（無料） | Whoships |
|---|---|---|
| あなたとあなたのチームへのレビュー依頼 | あり、ウェブで | あり、ウィジェットとメニューバーで、3分ごと |
| CI が失敗したあなたの PR | あり | あり、理由付き（テスト、Lint、タイムアウト、ディスク不足…） |
| Mac のデスクトップに常駐 | なし | ウィジェット、メニューバー、デスクトップ全面のダッシュボード |
| Organization 全体の main での CI 失敗、force push、レビューなしのマージ | 一元的なビューなし | [要注意](/ja/watchers/red-ci-force-pushes/) |
| 誰が何に取り組んでいるか | なし | [誰が何を](/ja/watchers/who-is-working-on-what/) |
| 滞留 PR、レビューのボトルネック、サイクルタイム | なし | [フローの健全性](/ja/watchers/pull-request-cycle-time/) |
| DORA メトリクス | なし | [デリバリー（DORA）](/ja/watchers/dora-metrics/) |
| Organization 全体のセキュリティアラート | リポジトリごと、またはセキュリティの概要 | [セキュリティ](/ja/watchers/security-alerts/)を1枚のカードで |
| 不安定なワークフロー、遅くなったワークフロー | なし | [CI の健全性](/ja/watchers/github-actions-failures/) |
| 価格 | 無料 | 14日間無料、その後 €19.99 の買い切り |

</div>

## GitHub だけで十分な場合

主に自分のレビューキューを見たいだけで、ブラウザのタブを開いたままでも構わないなら、Pull requests ダッシュボードは優秀で、しかも無料です。1つの Organization 向けに、`is:pr is:open review-requested:@me org:your-org` のような検索をブックマークしておきましょう。[レビュー待ちの PR をすべて確認する方法](/ja/guides/pull-requests-waiting-for-review-github/)をご覧ください。

## Whoships が役立つ場合

**ブラウザのタブなしで**見たいとき、**自分のプルリクエスト以上のもの**に責任を持っているとき、メトリクスプラットフォームを導入せずに**デリバリー、セキュリティ、CI の健全性**を把握したいときです。Whoships は同じ GitHub のデータを、あなた自身のサインインで、あなたの Mac から、読み取り専用で読み込みます。
