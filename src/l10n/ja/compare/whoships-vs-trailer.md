---
title: "Whoships と Trailer の比較：Mac で GitHub の PR"
h1: Whoships と Trailer の比較
short: Whoships と Trailer
description: "Trailer は自分の PR と Issue を表示する無料のメニューバーアプリ。Whoships は Organization 全体を CI の失敗理由や DORA とともに表示。"
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["Trailer は無料ですか？", "はい。Trailer は MIT ライセンスの無料オープンソースです。macOS 版はウェブサイトからダウンロードし、自動でアップデートされます。"]
  - ["Trailer には Mac のウィジェットがありますか？", "Trailer のドキュメントには macOS ウィジェットの記載がなく、メニューバーで動作します。iOS アプリの Pocket Trailer には、Today ビューと Apple Watch のコンプリケーションがあります。"]
  - ["Trailer と Whoships は併用できますか？", "はい。どちらも独立して GitHub を読み取ります。PR ごとの詳細な通知には Trailer を、Organization 全体の状況をデスクトップで見るには Whoships を使う人もいます。"]
---
<p class="answer">Trailer と Whoships はどちらも GitHub のプルリクエストを Mac のメニューバーに表示しますが、答える問いが違います。Trailer は、すべてのリポジトリにわたってあなたが関わっているプルリクエストと Issue を扱う無料のオープンソースクライアントで、コメントや状態の変化を通知します。Whoships は1つの Organization 全体をウィジェットとデスクトップで見守り、CI の失敗理由、フローの健全性、DORA メトリクス、セキュリティアラートを加えます。</p>

<p class="small">Trailer に関する情報は、2026年11月20日にそのウェブサイト、GitHub リポジトリ、App Store ページで確認しました。</p>

## ひと目で比較

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| 追跡するもの | あなたの PR と Issue：mine、participated、mentioned、merged、closed | 1つの Organization：あなたの対応が必要なもの、あなたが待っているもの、Organization 全体の健全性 |
| 表示場所 | メニューバー、iPhone・iPad・Watch アプリ | デスクトップウィジェット、メニューバー、デスクトップ全面のダッシュボード |
| macOS ウィジェット | 記載なし | 小から特大まで |
| CI | PR ごとの状態 | 状態と、チェックが失敗した理由 |
| Organization 全体のビュー | なし | 要注意、誰が何を、活発なリポジトリとメンバー |
| メトリクス | なし | フローの健全性、DORA、CI の健全性 |
| セキュリティアラート | なし | Dependabot、コードスキャンとシークレットスキャン、ブランチ保護 |
| GitHub Enterprise | GitHub Enterprise に対応 | github.com（Enterprise Cloud を含む）。Enterprise Server は非対応 |
| サインイン | 個人用アクセストークン | GitHub でサインイン、または個人用アクセストークン |
| 価格 | 無料、オープンソース（MIT） | 14日間無料、その後 €19.99 の買い切り |

</div>

## Trailer が適している場合

- **プルリクエストごとの詳細な通知**が欲しい：新しいコメント、レビュー、マージ、状態の変化を、ミュートやスヌーズができるセクションで。
- **多数の Organization や GitHub Enterprise Server** で作業している。
- **無料のオープンソース**のものが欲しい、または iPhone や Apple Watch で使いたい。

## Whoships が適している場合

- チームを率いていて、**Organization をひと目で**把握したい：`main` での CI 失敗、force push、滞留しているプルリクエスト、レビューのボトルネック、誰が何に取り組んでいるか。
- ログを開かずに **CI が失敗した理由**を知りたい：Whoships は失敗したステップとジョブログの末尾を読み取り、「テスト失敗」「タイムアウト」「ディスク不足」のように表示します。
- 別のメトリクスプラットフォームなしで、**DORA メトリクス、セキュリティアラート、CI の健全性**を見たい。
- メニューより**ウィジェットとデスクトップダッシュボード**が好き。

## 両方試してみる

どちらもあなた自身のサインインで GitHub を読み取り、データを Mac の中に保ちます。Whoships にはアカウント不要の[サンプルデータモード](/ja/github-dashboard-mac/)があるので、サインインせずに比較できます。[Whoships と Gitify の比較](/ja/compare/whoships-vs-gitify/)と、まとめ記事「[Mac におすすめの GitHub アプリ](/ja/guides/best-github-apps-mac/)」もご覧ください。
