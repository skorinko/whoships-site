---
title: "GitHub 데이터로 만드는 주간 엔지니어링 보고서"
h1: GitHub로 주간 엔지니어링 보고서 만들기
short: GitHub로 주간 엔지니어링 보고서
description: "주간 엔지니어링 보고서에 넣을 내용, 각 숫자를 GitHub 어디서 가져오는지, 한 시간 검색 대신 몇 분 만에 모으는 방법."
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub에 조직의 주간 요약이 있나요?", "조직 전체에 대한 요약은 없습니다. 각 저장소의 Insights › Pulse가 기본적으로 최근 7일을 보여 주고, Pull requests 대시보드는 내 작업을 보여 줍니다."]
  - ["주간 보고서에는 어떤 숫자가 들어가야 하나요?", "흐름과 안정성을 보여 주는 몇 가지입니다. 배포한 것, 배포와 실패, 리뷰에 막힌 풀 리퀘스트, CI 상태, 열린 치명적 보안 알림. 사람별 숫자는 빼세요."]
  - ["Whoships가 보고서를 대신 보내 주나요?", "아니요. Whoships는 Mac에서 숫자를 보여 주고, 중요한 것을 보고서에 옮기는 건 직접 합니다. 서버가 없으며 아무것도 보내지 않습니다."]
---
<p class="answer">유용한 주간 엔지니어링 보고서는 네 가지 질문에 답합니다. 무엇을 배포했는지, 딜리버리는 어떤지, 작업이 어디서 막혀 있는지, 무엇이 위험한지. 모두 GitHub에서 가져올 수 있습니다. 머지된 풀 리퀘스트, 배포, 리뷰를 기다리는 풀 리퀘스트, CI 결과, 보안 알림입니다. GitHub에는 조직 전체의 주간 요약이 없으므로, 저장소마다 모으거나 이미 데이터를 가진 도구를 써야 합니다.</p>

<p class="small">GitHub에 관한 정보는 2026년 12월 8일에 GitHub Docs에서 확인했습니다.</p>

## 넣을 내용

<div class="table">

| 섹션 | 숫자 | GitHub에서 | Whoships에서 |
|---|---|---|---|
| 배포한 것 | 주목할 만한 머지된 풀 리퀘스트 | `is:pr is:merged org:your-org merged:>=DATE` | [누가 무엇을](/ko/watchers/who-is-working-on-what/), [활발한 저장소](/ko/watchers/active-repositories/) |
| 딜리버리 | 배포, 리드 타임, 실패, 복구 시간 | 저장소별 Deployments 페이지 | [딜리버리(DORA)](/ko/watchers/dora-metrics/) |
| 흐름 | 멈춘 PR, 첫 리뷰까지 걸린 시간, 사이클 타임 | 검색 필터 | [흐름 상태](/ko/watchers/pull-request-cycle-time/) |
| 안정성 | `main` 실패, 핫픽스, 불안정한 워크플로 | 저장소별 Actions 탭 | [주의](/ko/watchers/red-ci-force-pushes/), [CI 상태](/ko/watchers/github-actions-failures/) |
| 위험 | 치명적 알림, 보호되지 않은 브랜치 | 조직의 Security 탭 | [보안](/ko/watchers/security-alerts/) |

</div>

## GitHub가 도와주는 곳

- **Pulse**(저장소의 Insights › Pulse)는 최근 7일을 요약합니다. 열리고 머지된 풀 리퀘스트, 이슈, 커밋입니다. 한 번에 저장소 하나씩입니다.
- github.com/pulls의 **Pull requests 대시보드**는 여러 조직에 걸친 내 풀 리퀘스트를 다룹니다.
- `org:` 한정자를 쓴 **검색**은 조직 전체를 다루지만, 한 번에 질문 하나씩입니다.

## 15분 루틴

1. 금요일 아침에 [데스크탑 대시보드](/ko/github-dashboard-mac/)를 엽니다.
2. 딜리버리 숫자와 추세를 옮깁니다.
3. 흐름 상태에서 멈춘 풀 리퀘스트와 리뷰 병목을 기록하고, 어떻게 할지 한 줄로 적습니다.
4. 주의와 CI 상태에서 실패한 빌드, 핫픽스, 불안정한 워크플로를 나열합니다.
5. 열린 치명적 보안 알림과 브랜치 보호의 빈틈을 추가합니다.

## 팀에 초점 맞추기

개인이 아니라 흐름과 안정성을 보고하세요. 사람별 풀 리퀘스트 개수는 가치를 말해 주지 않으며, 행동을 잘못된 방향으로 바꿉니다. Whoships의 [활발한 사람](/ko/watchers/team-activity/)은 보고서용이 아니라 과부하된 리뷰어를 알아차리기 위한 것입니다. 자세한 내용은 [엔지니어링 매니저를 위한 Whoships](/ko/for/engineering-managers/)를 확인하세요.
