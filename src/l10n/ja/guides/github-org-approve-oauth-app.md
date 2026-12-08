---
title: "OAuth アプリの Organization 承認を得る方法"
h1: GitHub Organization に OAuth アプリを承認してもらう
short: OAuth アプリの Organization 承認
description: "OAuth アプリに Organization のプライベートリポジトリが見えない理由、承認のリクエスト方法、オーナーの承認手順、アプリが読み取る内容。"
layout: article.njk
order: 5
updated: 2026-11-20
faqItems:
  - ["OAuth アプリに Organization のプライベートリポジトリが見えないのはなぜですか？", "Organization で OAuth アプリのアクセス制限がオンになっているためです。オーナーがアプリを承認するまで、アプリには公開データしか見えず、GitHub はエラーも返しません。"]
  - ["Organization の OAuth アプリを承認できるのは誰ですか？", "Organization のオーナーです。メンバーは承認をリクエストでき、オーナーに通知が届きます。"]
  - ["個人用アクセストークンにも同じ承認が必要ですか？", "いいえ。OAuth アプリの制限は個人用アクセストークンには適用されません。ただし Organization が SAML シングルサインオンを使っている場合、クラシックトークンも SSO の承認が必要です。"]
  - ["Whoships が Organization で何かを変更することはありますか？", "いいえ。Whoships は読み取るだけです。リクエストする repo スコープは、OAuth でプライベートリポジトリへの読み取りアクセスを付与する GitHub 唯一の方法ですが、Whoships が書き込むことはありません。"]
---
<p class="answer">GitHub でサインインしたアプリに、Organization のプライベートリポジトリの内容が何も表示されない場合、その Organization では OAuth アプリのアクセス制限がオンになっています。メンバーがアプリのアクセスをリクエストし、Organization のオーナーが Organization settings › Third-party access › OAuth app policy で承認します。承認されるまで、GitHub はエラーを表示せず、プライベートなデータをアプリから黙って隠します。</p>

## アプリに何も見えない理由

Organization は、プライベートなデータを読み取れる OAuth アプリを制限できます。制限がオンの場合、承認したアプリでサインインはできますが、GitHub はそのアプリのリクエストに対し、Organization のプライベートリポジトリが存在しないかのように応答します。アプリが受け取るのはエラーではなく空のリストです。そのため、作りの甘いダッシュボードは、実際には何も見えていないのに「異常なし」と表示してしまいます。

Whoships は監視を始める前にこれを確認します。OAuth アプリの承認、SAML シングルサインオン、IP 許可リストのいずれかで Organization がブロックしている場合、Whoships は一時停止し、その理由をウィジェットとメニューバーに表示します。空の結果は表示しません。

## 承認をリクエストする方法（メンバー）

1. GitHub でアプリの認可ページを開きます：**Settings › Applications › Authorized OAuth Apps** でアプリをクリックします。（Whoships では、待機画面の **GitHub で Whoships を開く** からそのページに移動できます。）
2. **Organization access** の下で、自分の Organization の横にある **Request access** をクリックします。
3. オーナーに理由を伝えます。Whoships の **オーナー宛てのメッセージをコピー** で、承認ページへの直接リンク付きの短いメッセージをコピーできます。

## 承認する方法（オーナー）

1. GitHub で Organization を開き、**Settings** に移動します。
2. **Third-party Access** の下で **OAuth app policy** をクリックします。
3. リクエストの一覧からアプリを探して **Review** をクリックし、**Grant access** をクリックします。

承認は、そのアプリにサインインする Organization のメンバー全員に適用されます。オーナーは同じページからいつでも拒否や取り消しができます。

## Whoships が求める権限

Whoships は GitHub のデバイスフローでサインインし、3つのスコープをリクエストします。

- `repo`：プライベートリポジトリのプルリクエスト、レビュー、チェック、ワークフローの実行、ブランチ、セキュリティアラートを読み取ります。GitHub には、OAuth アプリ向けにこのスコープの読み取り専用版がありません。
- `read:org`：Organization、そのメンバーとチームを読み取ります。
- `read:user`：あなた自身のプロフィールを読み取り、どのレビューとプルリクエストがあなたのものかを判断します。

Whoships は読み取るだけです。コメント、承認、マージ、プッシュ、設定の変更は一切行いません。読み取ったデータは Mac の中に留まります。Whoships のサーバは存在しません。

## もう1つの方法：個人用アクセストークン

承認に時間がかかりそうな場合、Whoships は同じ `repo`、`read:org`、`read:user` スコープを持つクラシックの個人用アクセストークンも使えます。OAuth アプリの制限はトークンには適用されません。Organization が SAML シングルサインオンを使っている場合は、GitHub でトークンの横にある **Configure SSO** をクリックし、Organization を承認してください。

Whoships は2分ごとにアクセスを再確認し、Organization が許可すると、通知とともに自動で開始します。詳しくは[サポート](/ja/support/)をご覧ください。
