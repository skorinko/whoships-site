---
title: "GitHub でレビュー待ちの PR をすべて確認する方法"
h1: Organization 全体で、あなたのレビュー待ちのプルリクエストをすべて確認する
short: あなたのレビュー待ちの PR
description: "1つの Organization で、チームへの依頼も含めてレビュー待ちの GitHub プルリクエストをすべて見つける4つの方法。検索フィルタから Mac ウィジェットまで。"
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["GitHub で自分にレビューが依頼されたプルリクエストを探すには？", "<code>is:pr is:open review-requested:@me</code> で検索するか、github.com/pulls/review-requested を開きます。<code>org:your-org</code> を加えると、1つの Organization に絞り込めます。"]
  - ["review-requested:@me にはチームへの依頼も含まれますか？", "はい。<code>review-requested:@me</code> には、あなたが所属するチームへの依頼も含まれます。あなた個人への依頼だけなら <code>user-review-requested:@me</code> を使います。"]
  - ["これらのレビュー依頼を Mac のデスクトップに表示できますか？", "はい。Whoships の要対応ウォッチャーが、デスクトップウィジェット、メニューバー、デスクトップダッシュボードに表示し、3分ごとに更新します。"]
---
<p class="answer">1つの GitHub Organization で、あなたのレビュー待ちのプルリクエストをすべて確認するには、GitHub で <code>is:pr is:open review-requested:@me org:your-org</code> を検索します。あなたとあなたのチームへの依頼が一覧表示されます。ブラウザのタブを開かずにこのリストを常に表示しておきたいなら、Whoships のような Mac アプリがデスクトップウィジェットとメニューバーに表示します。</p>

## 1. GitHub の検索フィルタを使う

GitHub のプルリクエスト検索は、誰にレビューが依頼されているかを理解します。`your-org` を置き換えて、github.com 上部の検索ボックスに次のどれかを貼り付けます。

<div class="table">

| 見たいもの | 検索 |
|---|---|
| あなたやあなたのチームを待っているものすべて | `is:pr is:open review-requested:@me org:your-org` |
| あなた個人への依頼だけ | `is:pr is:open user-review-requested:@me org:your-org` |
| 特定のチームへの依頼 | `is:pr is:open team-review-requested:your-org/team-name` |
| あなたがレビューしたがまだ承認されていない PR | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

いちばんよく使うものをブックマークしておきましょう。リストは読み込んだ時点では正確ですが、自動では更新されず、新しいものが来ても知らせてくれません。

## 2. Pull requests ダッシュボードを使う

2026年7月に一般提供が始まった GitHub の [Pull requests ダッシュボード](https://github.com/pulls)には、レビュー依頼、修正が必要なあなたのプルリクエスト（CI の失敗や新しいコメントなど）、マージできる状態のものを集めた受信トレイがあり、**Review requested** などのフィルタも使えます。所属するすべての Organization が対象なので、1つだけ見たいときは `org:` フィルタを加えます。ブラウザのタブで開いたままにして再読み込みするなら、無料で使える最良のビューです。

## 3. 通知に頼る

GitHub はレビュー依頼のたびに通知を送り、受信トレイは `reason:review-requested` で絞り込めます。通知が記録するのは何かが起きたことで、今も待っているものではありません。PR がマージされたあとも依頼は受信トレイに残り、レビューがまだ済んでいなくても完了にすれば消えます。アラートとしては優秀ですが、To-Do リストとしてはいまひとつです。

## 4. リストをデスクトップに置く

[Whoships](/ja/github-widgets-mac/) は、このリストを常に目の前に表示する Mac アプリです。[要対応ウォッチャー](/ja/watchers/pull-requests-waiting-for-my-review/)は、選んだ Organization について次のものを表示します。

- あなた、またはあなたのチームにレビューが依頼されたプルリクエスト
- CI が失敗したあなた自身のプルリクエストと、その理由（テスト、Lint、ビルド、タイムアウト、ディスク不足など）
- マージコンフリクトや変更リクエストがあるあなたのプルリクエストと、マージできる状態のもの

3分ごとに更新され、デスクトップウィジェット、[メニューバー](/ja/github-menu-bar-app-mac/)の件数、[デスクトップダッシュボード](/ja/github-dashboard-mac/)のカードとして表示されます。Whoships はイベントのフィードではなく GitHub の現在の状態を読み取るので、完了した項目はリストから消えます。読み取るだけで、承認、コメント、マージは一切行いません。

## どれを使うべき？

<div class="table">

| | 検索フィルタ | Pull requests ダッシュボード | 通知 | Whoships |
|---|---|---|---|---|
| チームへの依頼 | はい | はい | はい | はい |
| 1つの Organization だけ | `org:` で可能 | フィルタで可能 | フィルタで可能 | はい |
| 自動で更新 | いいえ | いいえ | はい | 3分ごと |
| 完了したら消える | はい | はい | いいえ | はい |
| CI が失敗したあなたの PR | いいえ | はい | 一部 | はい、理由付き |
| ブラウザの外 | いいえ | いいえ | モバイルアプリ | ウィジェット、メニューバー、デスクトップ |
| 価格 | 無料 | 無料 | 無料 | 14日間無料、その後 €19.99 の買い切り |

</div>

レビューを確認するのが1日2回なら、ブックマークした検索で十分です。スタッフエンジニアやチームリードのようにレビューが仕事の大きな部分を占めるなら、画面に表示され続けて自動で更新されるリストが、行ったり来たりの手間を省いてくれます。
