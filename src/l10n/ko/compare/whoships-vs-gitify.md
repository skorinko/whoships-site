---
title: "Whoships vs Gitify: Mac 메뉴 막대의 GitHub"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "Gitify는 Mac, Windows, Linux용 무료 GitHub 알림 메뉴 막대 앱입니다. Whoships는 조직의 PR, CI, 지표를 위젯으로 보여 줍니다."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Gitify는 무엇을 하나요?", "Gitify는 GitHub와 GitLab, Gitea, Forgejo, Codeberg, Bitbucket의 알림을 메뉴 막대나 시스템 트레이에 네이티브 알림과 함께 보여 줍니다. 무료 오픈 소스입니다."]
  - ["Whoships가 GitHub 알림을 대체하나요?", "완전히는 아닙니다. Whoships는 모든 이벤트가 아니라 나를 기다리는 것의 현재 상태를 보여 줍니다. 멘션과 토론 댓글은 여전히 GitHub 알림으로 받습니다."]
  - ["Windows에서 작동하는 것은?", "Gitify는 macOS, Windows, Linux에서 실행됩니다. Whoships는 Mac 전용입니다."]
---
<p class="answer">Gitify와 Whoships는 둘 다 Mac 메뉴 막대에 자리 잡지만, Gitify는 알림 클라이언트이고 Whoships는 조직 대시보드입니다. Gitify는 읽지 않은 GitHub 알림을 무료로, 모든 데스크탑 플랫폼에서 보여 줍니다. Whoships는 GitHub 조직 하나에서 아직 나를 기다리는 것과 함께 조직 전체의 CI, 흐름, DORA, 보안을 위젯과 데스크탑에 보여 줍니다.</p>

<p class="small">Gitify에 관한 정보는 2026년 11월 20일에 gitify.io와 GitHub 저장소에서 확인했습니다.</p>

## 한눈에 보기

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| 보여 주는 것 | 내 알림(이벤트) | 현재 상태: 나를 기다리는 것과 조직의 상태 |
| 지원 서비스 | GitHub(Enterprise Server 포함), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| 계정 | 여러 계정 동시 사용 | 한 번에 조직 하나 |
| 플랫폼 | macOS, Windows, Linux | Mac(macOS 26 이상) |
| 표시되는 곳 | 메뉴 막대 또는 트레이, 시스템 알림 | 위젯, 메뉴 막대, 데스크탑 대시보드, 알림 |
| CI 실패 이유 | 아니요 | 예 |
| 지표와 보안 | 아니요 | 흐름 상태, DORA, CI 상태, 보안 알림 |
| 가격 | 무료, 오픈 소스(MIT) | 14일 무료, 이후 €19.99 한 번 결제 |

</div>

## 알림과 상태의 차이

알림은 무언가가 일어났다는 기록입니다. 리뷰가 요청되었다, 체크가 실패했다, 누군가 댓글을 달았다. 알림은 일이 끝났든 아니든 완료로 표시할 때까지 남아 있습니다. Whoships는 대신 현재 상태를 읽습니다. 리뷰를 하면 리뷰 요청이 목록에서 사라지고, CI가 통과하면 실패한 체크가 사라집니다. 그래서 Whoships는 할 일 목록이고 Gitify는 받은편지함입니다.

## Gitify가 더 나은 경우

- 멘션, 이슈 댓글, 토론을 포함한 **모든 알림**을 받고 싶을 때.
- **GitLab, Bitbucket, GitHub Enterprise Server**, 여러 계정, 또는 Windows와 Linux를 쓸 때.
- **무료 오픈 소스** 도구를 원할 때.

## Whoships가 더 나은 경우

- 피드가 아니라 **아직 기다리고 있는 것**을 보고 싶을 때: 해야 할 리뷰, 이유와 함께 보는 CI에 막힌 내 PR, 충돌, 머지할 준비가 된 PR.
- 팀을 이끌며 **조직 전체의 신호**를 보고 싶을 때: `main`의 CI 실패, force push, 멈춘 PR, [DORA 지표](/ko/watchers/dora-metrics/), [보안 알림](/ko/watchers/security-alerts/), [불안정한 워크플로](/ko/watchers/github-actions-failures/).
- **위젯과 데스크탑 대시보드**를 원할 때.

둘 다 쓰는 사람도 많습니다. 대화는 Gitify로, 상태는 Whoships로 봅니다. [Whoships vs Trailer](/ko/compare/whoships-vs-trailer/)도 확인하세요.
