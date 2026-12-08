---
title: "GitHub 오픈 소스 메인테이너를 위한 Whoships"
h1: 오픈 소스 메인테이너를 위한 Whoships
short: 오픈 소스 메인테이너를 위해
description: "오픈 소스 GitHub 조직의 메인테이너가 Whoships로 리뷰 요청, 리뷰 없이 기다리는 기여자 PR, CI 실패, Dependabot 알림을 보는 방법."
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships는 개인 저장소에서도 작동하나요?", "아니요. Whoships는 조직 하나를 지켜봅니다. 프로젝트가 개인 계정 아래에 있다면 Whoships가 볼 수 있도록 조직으로 옮겨야 합니다."]
  - ["여러 오픈 소스 조직을 지켜볼 수 있나요?", "한 번에 하나씩입니다. 설정에서 조직을 바꿀 수 있으며, 바꾸면 데이터가 지워지고 새로 고침됩니다."]
  - ["Whoships에서 이슈를 볼 수 있나요?", "목록으로는 볼 수 없습니다. Whoships는 풀 리퀘스트, 리뷰, CI, 딜리버리, 보안에 집중합니다. 브랜치 이름과 PR 제목의 티켓 키는 누가 무엇을에 표시됩니다."]
---
<p class="answer">GitHub의 오픈 소스 프로젝트 메인테이너는 리뷰 요청, 첫 피드백을 며칠씩 기다리는 기여자의 풀 리퀘스트, <code>main</code>에서 깨지는 CI를 동시에 챙겨야 합니다. 프로젝트가 GitHub 조직에 있다면 Whoships가 이 모두를 Mac에 보여 줍니다. 나에게 요청된 리뷰, 하루가 지나도 리뷰가 없는 풀 리퀘스트, CI 실패, 불안정한 워크플로, Dependabot 알림입니다.</p>

## 메인테이너에게 중요한 것

<div class="table">

| 질문 | 워처 |
|---|---|
| 누가 나에게 어떤 풀 리퀘스트의 리뷰를 요청했나? | [나를 기다리는 일](/ko/watchers/pull-requests-waiting-for-my-review/) |
| 하루 동안 리뷰가 없거나 멈춰 버린 기여자 PR은? | [흐름 상태](/ko/watchers/pull-request-cycle-time/) |
| `main`이 실패 상태인가, 누군가 직접 push했나? | [주의](/ko/watchers/red-ci-force-pushes/) |
| 무작위로 실패하는 워크플로는? | [CI 상태](/ko/watchers/github-actions-failures/) |
| 알려진 취약점이 있는 의존성은? | [보안](/ko/watchers/security-alerts/) |

</div>

## 첫 리뷰를 빠르게

기여자의 첫 풀 리퀘스트는 프로젝트가 사람을 얻거나 잃는 순간입니다. 흐름 상태는 열린 지 하루가 지나도 리뷰가 없는 모든 풀 리퀘스트와 3일 동안 업데이트가 없는 풀 리퀘스트를 알려 주므로 놓치는 것이 없습니다. 기준은 설정 › 규칙에서 바꿀 수 있습니다. [멈춘 풀 리퀘스트 찾기](/ko/guides/find-stale-pull-requests-github/)를 확인하세요.

## 바쁜 프로젝트와 API 한도

Whoships는 GitHub의 시간당 5,000 API 포인트 한도 안에서 새로 고치며, 일반적인 조직에서 약 400포인트를 씁니다. “모든 저장소” 모드에서는 100개 저장소에서 멈추고 60일 동안 push가 없는 저장소는 건너뜁니다. 큰 조직이라면 설정 › 저장소에서 내가 관리하는 저장소를 고르세요.

## Whoships가 하지 않는 것

읽기만 합니다. 댓글, 레이블, 승인, 머지는 절대 하지 않습니다. 이슈 분류가 아니라 풀 리퀘스트와 CI를 보여 주며, 처음 기여한 사람을 따로 표시하는 기능은 아직 없습니다. 모든 댓글과 멘션에 대한 알림이 필요하다면 [Gitify](/ko/compare/whoships-vs-gitify/) 같은 알림 클라이언트를 Whoships와 함께 쓰면 좋습니다.

[Whoships를 다운로드](/download)하고 먼저 샘플 데이터로 체험해 보세요.
