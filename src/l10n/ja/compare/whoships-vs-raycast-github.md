---
title: "Whoships と Raycast の GitHub 拡張機能の比較"
h1: Whoships と Raycast の GitHub 拡張機能の比較
short: Whoships と Raycast GitHub
description: "Raycast の GitHub 拡張機能はキーボードとメニューバーから自分の PR や Issue を探せる。Whoships は Organization 全体をウィジェットで見守る。"
updated: 2026-12-08
order: 5
faqItems:
  - ["Raycast の GitHub 拡張機能は無料ですか？", "はい。拡張機能は無料プランを含むすべての Raycast プランに含まれています。Raycast の有料プランでは AI などの機能が加わります。"]
  - ["Raycast の GitHub 拡張機能は Organization 全体のデータを表示しますか？", "コマンドが扱うのはあなた自身の項目です。あなたのプルリクエスト、Issue、通知、統計に加え、選んだリポジトリの検索とワークフローの実行です。Organization 全体の健全性を見るビューはありません。"]
  - ["両方使えますか？", "はい。プルリクエストへすばやく移動するには Raycast を、Organization の状態を画面に表示しておくには Whoships を使う人が多くいます。"]
---
<p class="answer">Raycast の GitHub 拡張機能と Whoships は、別々の問題を解決します。Raycast の拡張機能は、自分のプルリクエスト、Issue、通知、ワークフローの実行を探して操作するための、速くて無料のキーボード中心の手段で、自分のプルリクエストと未読通知のメニューバーコマンドもあります。Whoships は GitHub Organization 全体をウィジェットとデスクトップで見守り、CI の失敗理由、フローの健全性、DORA メトリクス、セキュリティアラートを表示します。</p>

<p class="small">Raycast に関する情報は、2026年12月8日に raycast.com と拡張機能の README で確認しました。</p>

## ひと目で比較

<div class="table">

| | Raycast GitHub 拡張機能 | Whoships |
|---|---|---|
| 主な用途 | 自分の PR、Issue、実行をキーボードから検索・操作 | 1つの Organization の状態を常に表示 |
| メニューバー | My Pull Requests、My Issues、My GitHub Stats、My Packages、Unread Notifications | あなたの対応が必要な件数と、要対応、待っているもの、要注意 |
| デスクトップウィジェット | なし | 小から特大まで、さらにデスクトップ全面のダッシュボード |
| 対象範囲 | 自分の項目と、検索したリポジトリ | 1つの Organization |
| CI | ワークフローの実行、自分の PR の CI 状態アイコン | 失敗理由、不安定なワークフローと遅くなったワークフロー、キュー待ち時間 |
| メトリクス | 個人の統計（フォロワー、スター、レート制限） | フローの健全性、DORA、CI の健全性 |
| セキュリティアラート | なし | Dependabot、コードスキャンとシークレットスキャン、ブランチ保護 |
| 作成や変更 | できる：PR、Issue、ブランチ、リリース、ワークフローの手動実行 | できない、読み取り専用 |
| プラットフォーム | macOS と Windows（Raycast が必要） | Mac（macOS 26 以降） |
| 価格 | Raycast とともに無料 | 14日間無料、その後 €19.99 の買い切り |

</div>

## Raycast の拡張機能が適している場合

- Raycast を常用していて、ブラウザを使わずにプルリクエスト、Issue、リリースを**開く・検索する・作成する**ことがしたい。
- **無料**のものが欲しい、または Windows でも作業する。
- 追いかけたいのが自分のプルリクエストと通知だけである。

## Whoships が適している場合

- チームへのレビュー依頼や、CI が失敗した理由付きのあなたの PR を含め、**Organization 全体であなたの対応が必要なもの**をひと目で見たい。
- チームを率いていて、[main の CI 失敗と force push](/ja/watchers/red-ci-force-pushes/)、[滞留プルリクエスト](/ja/watchers/pull-request-cycle-time/)、[DORA メトリクス](/ja/watchers/dora-metrics/)、[セキュリティアラート](/ja/watchers/security-alerts/)を見たい。
- ショートカットで呼び出すより、[ウィジェット](/ja/github-widgets-mac/)や[デスクトップダッシュボード](/ja/github-dashboard-mac/)で**画面に表示しておきたい**。

「[Mac におすすめの GitHub アプリ](/ja/guides/best-github-apps-mac/)」と「[GitHub のメニューバー PR アプリの比較](/ja/compare/github-menu-bar-pr-apps/)」もご覧ください。
