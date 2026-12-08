---
title: "Organization 全体の Dependabot アラートを見る"
h1: Organization 全体の Dependabot アラート
short: Organization の Dependabot アラート
description: "GitHub Organization の全リポジトリの Dependabot アラートを見る場所：セキュリティの概要、フィルタ、見られる人、API。"
updated: 2026-12-08
order: 10
faqItems:
  - ["Organization 全体の Dependabot アラートを見られるのは誰ですか？", "Organization のオーナーとセキュリティマネージャーは、すべてのリポジトリのアラートを見られます。その他のメンバーは、セキュリティアラートへのアクセス権があるリポジトリのアラートだけを見られます。"]
  - ["Organization の Dependabot アラート用の API はありますか？", "はい：<code>GET /orgs/{org}/dependabot/alerts</code> です。呼び出す人はオーナーかセキュリティマネージャーである必要があり、クラシックトークンには <code>security_events</code> スコープが必要です。"]
  - ["一部のアラートを読み取れなかったと Whoships に表示されるのはなぜですか？", "GitHub は、サインインしたアカウントが見られるアラートだけを、しかも Dependabot が有効な場所でだけ返します。Whoships は、読み取れなかったリポジトリをセキュリティのカードの注記に一覧表示します。"]
---
<p class="answer">GitHub Organization のすべてのリポジトリの Dependabot アラートを見るには、Organization の <strong>Security</strong> タブを開きます。セキュリティの概要に、リポジトリをまたいだアラートが、重要度、エコシステム、パッケージ、リポジトリのフィルタ付きで一覧表示されます。Organization のオーナーとセキュリティマネージャーにはすべてが見えます。GitHub を開かずに重大なアラートを常に把握するには、Whoships のセキュリティウォッチャーが Mac のデスクトップに表示します。</p>

<p class="small">GitHub に関する情報は、2026年12月8日に GitHub Docs で確認しました。</p>

## GitHub のどこで見られるか

1. github.com で Organization を開き、**Security** タブをクリックします（新しいアカウントでは Security and quality と表示されます）。
2. **Dependabot** を選ぶと、リポジトリをまたいだアラートが一覧表示されます。
3. 絞り込みます。たとえば `severity:critical,high is:open has:patch` なら、修正版がすでにある深刻なアラートです。

Insights セクションには **Dependabot dashboard** もあり、アラートの優先順位付けファネルがあります。デフォルトでは、パッチがあり、重要度が critical または high で、EPSS スコアが1%以上のアラートに絞り込みます。

## 役立つフィルタ

<div class="table">

| フィルタ | 表示されるもの |
|---|---|
| `severity:critical,high` | 深刻なもの |
| `has:patch` | バージョンアップで直るアラート |
| `ecosystem:npm` | 1つのパッケージエコシステム |
| `repo:NAME` / `team:NAME` / `topic:NAME` | 1つのリポジトリ、チーム、トピック |
| `scope:runtime` | 開発用の依存関係を除いたもの |

</div>

## 誰が何を見られるか

- **オーナーとセキュリティマネージャー：** すべてのリポジトリ。
- **メンバー：** セキュリティアラートを見られるリポジトリだけ。通常はそのリポジトリの管理者である場合です。

より詳細なセキュリティの概要のビューは、Team と Enterprise プラン向けの GitHub の有料セキュリティ製品に含まれます。

## API を使う

`GET /orgs/{org}/dependabot/alerts` は Organization のアラートを返し、`state`、`severity`、`ecosystem`、`package`、`scope` で絞り込めます。1ページ最大100件です。呼び出す人はオーナーかセキュリティマネージャーである必要があり、クラシックトークンには `security_events` が必要です。

## 重大なアラートをデスクトップに

Whoships の[セキュリティウォッチャー](/ja/watchers/security-alerts/)は1時間ごとに更新され、重要度が高および重大の Dependabot、コードスキャン、シークレットスキャンのアラートを、ブランチ保護の抜け、承認なしのマージ、新しい外部コラボレーターとあわせて表示します。あなたのアカウントで見られるものを読み取り、読み取れなかったものを明記します。「[Organization 全体のブランチ保護を監査する](/ja/guides/audit-branch-protection-github-org/)」もご覧ください。
