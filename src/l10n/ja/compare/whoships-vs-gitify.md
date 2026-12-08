---
title: "Whoships と Gitify の比較：メニューバーで GitHub"
h1: Whoships と Gitify の比較
short: Whoships と Gitify
description: "Gitify は無料の GitHub 通知アプリ（Mac・Windows・Linux）。Whoships は Organization の PR・CI・メトリクスをウィジェットに表示。"
layout: article.njk
order: 2
updated: 2026-11-20
faqItems:
  - ["Gitify では何ができますか？", "Gitify は、GitHub、GitLab、Gitea、Forgejo、Codeberg、Bitbucket の通知を、メニューバーまたはシステムトレイにネイティブ通知付きで表示します。無料のオープンソースです。"]
  - ["Whoships は GitHub の通知の代わりになりますか？", "完全にはなりません。Whoships が表示するのは、すべてのイベントではなく、あなたの対応が必要なものの現在の状態です。メンションやディスカッションのコメントは、引き続き GitHub の通知で届きます。"]
  - ["Windows で使えるのはどちらですか？", "Gitify は macOS、Windows、Linux で動作します。Whoships は Mac 専用です。"]
---
<p class="answer">Gitify と Whoships はどちらも Mac のメニューバーに常駐しますが、Gitify は通知クライアント、Whoships は Organization のダッシュボードです。Gitify は GitHub の未読通知を、無料で、あらゆるデスクトッププラットフォームで表示します。Whoships は1つの GitHub Organization で今もあなたを待っているものに加え、Organization 全体の CI、フロー、DORA、セキュリティを、ウィジェットとデスクトップに表示します。</p>

<p class="small">Gitify に関する情報は、2026年11月20日に gitify.io とその GitHub リポジトリで確認しました。</p>

## ひと目で比較

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| 表示するもの | あなたの通知（イベント） | 現在の状態：あなたの対応が必要なものと Organization の健全性 |
| 対応サービス | GitHub（Enterprise Server を含む）、GitLab、Gitea、Forgejo、Codeberg、Bitbucket | GitHub.com |
| アカウント | 複数を同時に | 一度に1つの Organization |
| プラットフォーム | macOS、Windows、Linux | Mac（macOS 26 以降） |
| 表示場所 | メニューバーまたはトレイ、システム通知 | ウィジェット、メニューバー、デスクトップダッシュボード、通知 |
| CI の失敗理由 | なし | あり |
| メトリクスとセキュリティ | なし | フローの健全性、DORA、CI の健全性、セキュリティアラート |
| 価格 | 無料、オープンソース（MIT） | 14日間無料、その後 €19.99 の買い切り |

</div>

## 通知と状態の違い

通知が記録するのは、何かが起きたことです。レビューが依頼された、チェックが失敗した、誰かがコメントした。作業が終わっていてもいなくても、完了にするまで残ります。Whoships は代わりに現在の状態を読み取ります。レビューを済ませればレビュー依頼はリストから消え、CI が通れば失敗したチェックも消えます。つまり Whoships は To-Do リスト、Gitify は受信トレイです。

## Gitify が適している場合

- メンション、Issue のコメント、ディスカッションを含む**すべての通知**が欲しい。
- **GitLab、Bitbucket、GitHub Enterprise Server**、複数のアカウント、または Windows や Linux を使っている。
- **無料のオープンソース**のツールが欲しい。

## Whoships が適している場合

- フィードではなく**今も待っているもの**が知りたい：済んでいないレビュー、CI で止まっているあなたの PR とその理由、コンフリクト、マージできる状態の PR。
- チームを率いていて、**Organization 全体のシグナル**が欲しい：`main` の CI 失敗、force push、滞留 PR、[DORA メトリクス](/ja/watchers/dora-metrics/)、[セキュリティアラート](/ja/watchers/security-alerts/)、[不安定なワークフロー](/ja/watchers/github-actions-failures/)。
- **ウィジェットとデスクトップダッシュボード**が欲しい。

両方を使う人も多くいます。会話には Gitify、状態には Whoships です。[Whoships と Trailer の比較](/ja/compare/whoships-vs-trailer/)もご覧ください。
