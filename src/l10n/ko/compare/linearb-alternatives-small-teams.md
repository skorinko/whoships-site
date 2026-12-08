---
title: "작은 팀을 위한 LinearB 대안: 저예산 DORA 지표"
h1: 작은 팀을 위한 LinearB 대안
short: LinearB 대안
description: "LinearB는 최소 50명부터입니다. 작은 팀이 GitHub로 DORA 지표를 얻는 방법: Swarmia 무료 요금제, Apache DevLake, €19.99 한 번 결제의 Whoships."
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB에 무료 요금제가 있나요?", "2026년 12월 8일 기준 가격 페이지에는 없습니다. 45일 무료 체험 후 사용자당 월 $29(연간 결제, 최소 50명)부터 시작합니다."]
  - ["Google의 Four Keys는 아직 쓸 수 있나요?", "Google은 2024년 1월에 Four Keys 프로젝트를 보관 처리했으며 더 이상 유지 관리하지 않는다고 밝혔습니다. 활발히 개발되는 오픈 소스 선택지는 Apache DevLake입니다."]
  - ["GitHub로 DORA 지표를 얻는 가장 저렴한 방법은?", "작은 팀이라면 개발자 10명 미만에게 무료인 Swarmia, Apache DevLake 직접 호스팅, 또는 1인당 €19.99 한 번 결제의 Whoships입니다. 각각 기능과 설정, 비용 사이의 균형이 다릅니다."]
---
<p class="answer">LinearB의 요금제는 최소 50명부터 시작하므로 많은 작은 팀에게는 선택지가 되지 못합니다. GitHub로 DORA 지표를 얻을 수 있는 대안은 개발자 10명 미만 회사에 무료인 Swarmia, 오픈 소스이자 직접 호스팅하는 Apache DevLake, 그리고 네 가지 DORA 지표를 내 Mac에서 GitHub로 계산하는 Mac 앱 Whoships(€19.99 한 번 결제)입니다.</p>

<p class="small">가격과 기능은 2026년 12월 8일에 각 업체의 사이트에서 확인했습니다. 가격은 바뀔 수 있으니 구입 전에 확인하세요.</p>

## 한눈에 보기

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| 유형 | 클라우드 플랫폼 | 클라우드 플랫폼 | 직접 호스팅, 오픈 소스 | Mac 앱 |
| 시작 가격 | 사용자당 월 $29, 연간 결제, 최소 50명 | 개발자 10명 미만 무료, 이후 개발자당 월 $45, 연간 결제 | 무료(호스팅 비용은 직접 부담) | 1인당 €19.99 한 번 결제 |
| DORA 지표 | 예 | 예 | 예 | 예 |
| 설정 | 조직 소유자 또는 관리자가 GitHub App 설치 | 조직 소유자가 GitHub App 설치 | Docker Compose 또는 Helm, 그리고 연결 설정 | 내 계정으로 로그인 |
| 팀 보고서와 기록 | 예 | 예 | 대시보드(Grafana) | 아니요, 개인용 화면 |
| 데이터 | 업체 클라우드 | 업체 클라우드 | 내 서버 | 내 Mac |
| 일상 업무 화면 | 아니요 | Slack 통합 | 아니요 | 위젯: 리뷰, CI 실패, 알림 |

</div>

## Swarmia

개발자 10명 미만 회사는 HR 통합과 AI를 제외한 Standard 기능을 무료로 쓸 수 있으며, DORA 지표도 포함됩니다. 그 이상은 연간 결제 시 개발자당 월 $45입니다. 제대로 된 플랫폼을 원하고 무료 요금제에 맞을 만큼 작거나, 성장에 따라 인원당 비용을 낼 준비가 되어 있다면 잘 맞습니다.

## Apache DevLake

GitHub와 다른 도구에서 배포 빈도, 리드 타임, 변경 실패율, 복구 시간을 계산하고 Grafana 대시보드로 보여 주는 Apache 오픈 소스 프로젝트입니다. Docker Compose나 Helm으로 직접 실행하고 연결을 설정해야 합니다. 호스팅하고 유지 관리할 사람이 있다면 잘 맞습니다. (Google의 예전 Four Keys 프로젝트는 2024년 1월에 보관 처리되었습니다.)

## Whoships

내 로그인으로 GitHub를 읽고 [DORA 지표](/ko/watchers/dora-metrics/)를 저장소별, 전체로 보여 주는 Mac 앱입니다. 매일 확인하는 것들, 즉 [나를 기다리는 리뷰](/ko/watchers/pull-requests-waiting-for-my-review/), [main의 CI 실패](/ko/watchers/red-ci-force-pushes/), [멈춘 풀 리퀘스트](/ko/watchers/pull-request-cycle-time/), [보안 알림](/ko/watchers/security-alerts/) 바로 옆에 표시됩니다. 조직에 아무것도 설치하지 않고, 서버도 없으며, €19.99를 한 번만 결제합니다.

## 그래도 LinearB가 더 나은 경우

엔지니어가 50명 이상이거나, 경영진을 위한 팀별 보고서, 워크플로 자동화가 필요하거나, GitHub와 함께 GitLab, Bitbucket, Azure DevOps를 쓴다면 LinearB(또는 Swarmia의 유료 요금제)가 개인용 도구보다 훨씬 많은 것을 해 줍니다. [Whoships와 엔지니어링 지표 플랫폼 비교](/ko/compare/whoships-vs-engineering-metrics-platforms/)를 확인하세요.

## Whoships가 DORA를 측정하는 방법

배포는 프로덕션으로의 GitHub Deployments에서, 없으면 릴리스에서, 그것도 없으면 프로덕션 브랜치로의 머지에서 가져옵니다. 24시간 안에 핫픽스나 revert가 뒤따르면 그 배포는 실패로 봅니다. 자세한 내용은 [GitHub로 DORA 지표 측정하기](/ko/guides/dora-metrics-github/)를 확인하세요.
