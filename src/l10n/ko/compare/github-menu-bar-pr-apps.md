---
title: "Mac용 GitHub PR 메뉴 막대 앱 비교"
h1: GitHub 풀 리퀘스트 메뉴 막대 앱 비교
short: GitHub 메뉴 막대 PR 앱
description: "PullBar Pro, GitBar, Git Glance, PRs MenuBar, PullRequestMenu, Whoships 비교: 표시하는 것, GitHub Enterprise, 계정, 개인정보, 가격."
updated: 2026-12-08
order: 6
faqItems:
  - ["GitHub Enterprise를 지원하는 메뉴 막대 앱은?", "PullBar Pro와 PullRequestMenu는 GitHub Enterprise에서 작동한다고 밝히고 있습니다. Whoships는 Enterprise Cloud를 포함해 github.com의 조직에서 작동하지만 Enterprise Server는 지원하지 않습니다."]
  - ["GitLab에서도 작동하는 앱은?", "GitBar(GitHub, GitLab, Azure DevOps), Git Glance(GitHub와 GitLab), PRs MenuBar(GitHub, GitLab, Gitea, Forgejo)입니다."]
  - ["데스크탑 위젯이 있는 앱이 있나요?", "어느 앱의 소개에도 위젯 언급은 없습니다. Whoships에는 작은 크기부터 특대까지의 데스크탑 위젯과 데스크탑 전체 대시보드가 있습니다."]
---
<p class="answer">GitHub 풀 리퀘스트를 보여 주는 Mac 메뉴 막대 앱은 여럿 있습니다. PullBar Pro, GitBar, Git Glance, PRs MenuBar, PullRequestMenu이며, 대부분 무료입니다. 이 앱들은 내 리뷰를 기다리는 풀 리퀘스트와 내가 연 풀 리퀘스트처럼 내 대기열에 집중합니다. Whoships에도 메뉴 막대 개수 표시가 있지만, 조직 전체를 지켜보며 위젯, CI 실패 이유, 팀 수준의 지표를 더합니다.</p>

<p class="small">각 앱의 Mac App Store 페이지에서 2026년 12월 8일에 확인한 정보입니다. 버전과 가격은 바뀔 수 있으니 페이지를 확인하세요.</p>

## 한눈에 보기

<div class="table">

| 앱 | 표시하는 것 | 지원 서비스 | GitHub Enterprise | 가격 | 개인정보 레이블 |
|---|---|---|---|---|---|
| PullBar Pro | 탭으로 나뉜 내 PR: 리뷰 요청됨, 할당됨, 생성함, 멘션됨, 리뷰함 | GitHub | 예 | 무료, 탭 잠금 해제 $3.99 | 데이터가 수집되지 않음 |
| GitBar | Needs You 탭, 스누즈, 클릭 한 번 머지가 있는 PR 목록 | GitHub, GitLab, Azure DevOps | 명시 안 됨 | 무료 | 사용자에게 연결되지 않은 데이터 |
| Git Glance | 내 리뷰를 기다리는 PR과 내가 만든 PR, 경과 시간별 색상 | GitHub, GitLab | 명시 안 됨 | 무료 | 데이터가 수집되지 않음 |
| PRs MenuBar | 내 리뷰를 기다리는 PR 개수 | GitHub, GitLab, Gitea, Forgejo | 명시 안 됨 | 무료 | 데이터가 수집되지 않음 |
| PullRequestMenu | 내 PR 개수와 링크 | GitHub | 예 | 무료 | 데이터가 수집되지 않음 |
| Whoships | 나를 기다리는 일, 내가 기다리는 일, 조직 전체의 주의 | GitHub.com | Enterprise Cloud 지원, Server 미지원 | 14일 무료, 이후 €19.99 한 번 결제 | 선택 사항인 익명 사용 통계 |

</div>

## 무료 앱이 잘하는 것

- **가볍고 개인적인 대기열.** 클릭 한 번으로 나를 기다리는 풀 리퀘스트를 볼 수 있습니다.
- **여러 서비스와 계정.** GitBar와 PRs MenuBar는 GitLab 등도 지원하며 여러 계정을 쓸 수 있습니다.
- **GitHub Enterprise Server.** PullBar Pro와 PullRequestMenu는 Enterprise 설치 환경에서 작동합니다.
- **메뉴 막대에서 머지.** GitBar는 클릭 한 번으로 머지할 수 있습니다.

## Whoships가 더하는 것

- 내 풀 리퀘스트에서 **CI가 왜 실패했는지**를 빨간 표시만이 아니라 실패한 단계와 작업 로그로 알아내 보여 줍니다.
- [나를 기다리는 일](/ko/watchers/pull-requests-waiting-for-my-review/)에서 개인 요청과 함께 **팀 리뷰 요청**도 보여 줍니다.
- **조직의 상태:** [main의 CI 실패와 force push](/ko/watchers/red-ci-force-pushes/), [멈춘 풀 리퀘스트와 병목](/ko/watchers/pull-request-cycle-time/), [DORA 지표](/ko/watchers/dora-metrics/), [보안 알림](/ko/watchers/security-alerts/), [CI 상태](/ko/watchers/github-actions-failures/).
- 메뉴만이 아니라 **위젯과 데스크탑 대시보드**.

읽기 전용입니다. Whoships에서 머지하거나 댓글을 달 수는 없습니다.

## 무엇을 골라야 할까

내 풀 리퀘스트의 무료 목록이 필요하다면 이 앱들 중 어느 것이든 좋은 출발점입니다. 지원 서비스와 Enterprise 지원 여부로 고르세요. 내 대기열 이상을 책임진다면, 이 앱들이 다루지 않는 부분을 Whoships가 채웁니다. [Whoships vs Trailer](/ko/compare/whoships-vs-trailer/)와 [Whoships vs Gitify](/ko/compare/whoships-vs-gitify/)도 확인하세요.
