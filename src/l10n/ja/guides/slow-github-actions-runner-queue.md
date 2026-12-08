---
title: "GitHub Actions が遅い原因は？キュー待ちと実行時間"
h1: GitHub Actions が遅いのはなぜ？キュー待ち時間と実行時間
short: GitHub Actions が遅い
description: "CI が遅いのは、ランナー待ちのせいか、実行が長いせいか。GitHub Actions での見分け方、プランごとの同時実行数の上限、最初に直すべきこと。"
updated: 2026-12-08
order: 15
faqItems:
  - ["GitHub ホストランナーで同時にいくつのジョブを実行できますか？", "標準ランナーでは Free が20、Pro が40、Team が60、Enterprise が500で、macOS のジョブは Free、Pro、Team で同時に5、Enterprise で50です。上限を超えたジョブはキューで待ちます。"]
  - ["キュー待ち時間はどこで確認できますか？", "Organization またはリポジトリの Insights にある Actions performance metrics で、平均キュー待ち時間、実行時間、ジョブの失敗率を、ワークフロー、ジョブ、ランナーの種類、OS ごとに確認できます。"]
  - ["ジョブのデフォルトのタイムアウトは？", "GitHub ホストランナーのジョブでは360分（6時間）です。止まったジョブがすぐ失敗するよう、もっと短い <code>timeout-minutes</code> を設定しましょう。"]
---
<p class="answer">GitHub Actions が遅く感じる理由は2つのどちらかです。ジョブが空きランナーを待ってキューにいるか、ジョブ自体の実行が長いかです。キュー待ち時間は、プランの同時実行数の上限に達したときや、セルフホストランナーが忙しいかオフラインのときに伸びます。実行時間は、テスト、ビルド、キャッシュによって伸びます。何かを変える前に、GitHub の Actions performance metrics でどちらなのかを確認しましょう。</p>

<p class="small">GitHub に関する情報は、2026年12月8日に GitHub Docs と GitHub changelog で確認しました。</p>

## キュー待ちか、実行時間か？

<div class="table">

| 症状 | 考えられる原因 | 最初の対策 |
|---|---|---|
| ジョブが何分も「Queued」のまま | 同時実行数の上限に達した、またはセルフホストランナーが忙しいかオフライン | push ごとの並列ジョブを減らす、ランナーを増やす、`concurrency` で古い実行をキャンセル |
| 特に macOS のジョブが始まるのが遅い | macOS の同時実行数が少ない（ほとんどのプランで5） | macOS が必要なものだけを macOS で実行する |
| 以前は短かった実行が長い | テストやビルドの肥大化、キャッシュミス | 依存関係をキャッシュする、テストを分割する、何が変わったかを確認する |
| ときどき実行が長い | ネットワーク、レジストリ、混雑したランナー | ダウンロードの再試行、タイムアウト、大きいランナー |

</div>

## プランごとの同時実行数の上限

<div class="table">

| プラン | 同時実行ジョブ数 | macOS の同時実行数 |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Team と Enterprise では、より大きいランナーで最大1,000ジョブを同時に実行できます。GitHub ホストランナーのジョブは最長6時間まで実行でき、デフォルトの `timeout-minutes` は360です。セルフホストランナー向けのジョブは、最大24時間キューで待ちます。

## GitHub のどこを見るか

- **Actions performance metrics**（Organization またはリポジトリの Insights、すべての GitHub Cloud プラン）：平均キュー待ち時間、平均実行時間、ジョブの失敗率を、ワークフロー、ジョブ、リポジトリ、OS、ランナーの種類ごとに、最大1年分の履歴で確認できます。
- **Settings › Actions › Runners**：セルフホストランナーが Idle、Active、Offline のどれかを確認できます。

## まず無駄な実行を減らす

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

新しい push が来たときにそのブランチの古い実行をキャンセルします。これがキューを短くするいちばん安上がりな方法であることがよくあります。

## 目を離さない

Whoships の [CI の健全性ウォッチャー](/ja/watchers/github-actions-failures/)は1時間ごとに更新され、7日間の成功率、実行時間の中央値、ランナーのキュー待ち時間（90パーセンタイル）を表示し、ジョブが5分以上待っているリポジトリを警告します。さらに、最近の実行が30%遅くなったワークフロー、オフラインのセルフホストランナー（Organization の管理者権限がある場合）、CI の時間の使われ方も表示します。「[GitHub Actions の不安定なテスト](/ja/guides/flaky-tests-github-actions/)」もご覧ください。
