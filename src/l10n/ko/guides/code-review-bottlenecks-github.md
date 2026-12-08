---
title: "GitHub 조직의 코드 리뷰 병목 찾기"
h1: GitHub 조직의 코드 리뷰 병목 찾기
short: 코드 리뷰 병목
description: "GitHub 조직에서 코드 리뷰가 막히는 곳: 과부하된 리뷰어, 아무도 맡지 않는 팀 요청, 큰 PR, 그리고 도움이 되는 GitHub 설정."
updated: 2026-12-08
order: 9
faqItems:
  - ["한 사람에게 대기 중인 리뷰가 몇 개인지 어떻게 보나요?", "<code>is:pr is:open org:your-org review-requested:LOGIN</code>으로 검색하세요. Whoships의 흐름 상태 워처는 대기 중인 요청이 3개 이상인 리뷰어를 모두 자동으로 나열합니다."]
  - ["round robin과 load balance의 차이는?", "둘 다 GitHub 팀의 리뷰 할당 설정입니다. round robin은 가장 오랫동안 요청을 받지 않은 사람을 고르고, load balance는 아직 끝나지 않은 리뷰를 포함해 30일 동안 사람마다 리뷰 수가 같아지도록 합니다."]
  - ["CODEOWNERS가 병목을 만드나요?", "그럴 수 있습니다. 소유자는 자신의 파일이 바뀌면 자동으로 요청되므로, 바쁜 영역을 소유한 소수에게 요청이 몰립니다. 소유권을 분산하거나, load balance 할당을 켠 팀을 소유자로 지정하세요."]
---
<p class="answer">코드 리뷰는 예측 가능한 몇 군데에서 막힙니다. 모든 것에 요청되는 한 사람, 아무도 맡지 않는 팀 요청, 리뷰하기에 너무 큰 풀 리퀘스트입니다. 이를 찾으려면 사람별 대기 중인 리뷰 요청 수를 세고, 열린 지 하루가 지나도 리뷰가 없는 풀 리퀘스트를 찾으세요. Whoships의 흐름 상태 워처는 둘 다 Mac 데스크탑에 보여 줍니다.</p>

## 흔한 네 가지 병목

<div class="table">

| 병목 | 신호 | 해결 |
|---|---|---|
| 과부하된 리뷰어 한 명 | 같은 사람에게 대기 중인 요청이 많음 | load balance 팀 할당, 소유자 늘리기 |
| 아무도 맡지 않는 팀 요청 | 팀에 요청된 PR이 리뷰 없이 방치됨 | 팀에서 개인을 자동으로 할당 |
| 너무 큰 풀 리퀘스트 | 큰 PR이 가장 오래 기다리고 리뷰도 얕음 | 더 작은 PR을 요청하고, 일정 크기를 넘으면 표시 |
| 다른 시간대의 리뷰 | 첫 리뷰가 늘 다음 날 | 작성자와 같은 시간대의 리뷰어, 또는 비동기에 맞는 PR 설명 |

</div>

## GitHub 검색으로 찾기

- 한 사람의 대기열: `is:pr is:open org:your-org review-requested:LOGIN`
- 리뷰되지 않은 풀 리퀘스트: `is:pr is:open org:your-org review:none draft:false`
- 한 팀의 대기열: `is:pr is:open team-review-requested:your-org/team-name`

첫 번째 검색을 리뷰어마다 실행하면 누가 부담을 지고 있는지 보입니다.

## 도움이 되는 GitHub 설정

- **팀 리뷰 할당**(팀 설정 › Code review): 팀이 요청되면 GitHub가 대신 특정 멤버를 할당합니다. *Round robin*은 가장 오랫동안 요청을 받지 않은 사람을 고르고, *load balance*는 아직 끝나지 않은 리뷰를 포함해 30일 동안 리뷰 수가 같아지도록 합니다. 상태를 busy로 설정한 멤버는 건너뜁니다.
- **CODEOWNERS**: 소유자는 자신의 파일이 바뀌면 자동으로 요청됩니다. 한 사람이 아니라 load balance를 켠 팀을 소유자로 지정하세요.
- **Scheduled reminders**(GitHub Team): 정해진 시간에 대기 중인 리뷰를 Slack이나 Teams에 게시합니다.

## 병목이 계속 보이게 하기

Whoships의 [흐름 상태 워처](/ko/watchers/pull-request-cycle-time/)는 15분마다 새로 고치며 다음을 나열합니다.

- 대기 중인 요청이 3개 이상인 리뷰어(6개부터 경고)
- 열린 지 하루가 지나도 리뷰가 없는 풀 리퀘스트
- 변경된 줄이 1,000줄을 넘는 풀 리퀘스트
- [첫 리뷰까지 걸린 시간](/ko/glossary/time-to-first-review/)과 [사이클 타임](/ko/glossary/pull-request-cycle-time/)의 중앙값

각 리뷰어는 [나를 기다리는 일](/ko/watchers/pull-requests-waiting-for-my-review/)에서 자신의 대기열을, 각 작성자는 [내가 기다리는 일](/ko/watchers/my-pull-requests-waiting-on-review/)에서 누구를 기다리는지 봅니다.
