---
title: "스타트업 CTO를 위한 Whoships: 플랫폼 없이 딜리버리"
h1: 스타트업 CTO를 위한 Whoships
short: 스타트업 CTO를 위해
description: "스타트업 CTO가 지표 플랫폼 없이 Whoships로 GitHub 조직의 딜리버리, 보안 알림, CI, 누가 무엇을 배포하는지 보는 방법."
updated: 2026-12-08
order: 3
faqItems:
  - ["저장소나 CI에 무언가를 설치해야 하나요?", "아니요. Whoships는 내 로그인으로 GitHub API를 읽습니다. 설치할 GitHub App도, 웹훅도, 파이프라인 변경도 없습니다."]
  - ["모든 엔지니어에게 라이선스가 필요한가요?", "Whoships를 쓰는 사람만 필요합니다. 라이선스는 개인용이며 그 사람이 쓰는 Mac에 적용됩니다. 많은 팀이 CTO나 테크 리드부터 시작합니다."]
  - ["Whoships에서 보안 알림을 볼 수 있나요?", "내 계정이 볼 수 있다면 가능합니다. GitHub는 Dependabot, 코드 스캐닝, 시크릿 스캐닝 알림을 관리자와 보안 관리자에게만, 그리고 해당 기능이 켜진 곳에서만 보여 줍니다. Whoships는 읽지 못한 것을 알려 줍니다."]
---
<p class="answer">스타트업 CTO는 지표 플랫폼에 인원당 비용을 내거나 설정하지 않고도, 팀이 배포하고 있는지, 깨진 것은 없는지, 보안 문제는 없는지 알고 싶어 합니다. Whoships는 이 세 가지를 GitHub에서 가져와 Mac에 보여 줍니다. DORA 딜리버리 지표, CI 실패와 위험한 push, Dependabot, 코드 스캐닝, 브랜치 보호의 빈틈을 €19.99 한 번 결제로 볼 수 있습니다.</p>

## CTO가 매일 묻는 세 가지 질문

<div class="table">

| 질문 | 워처 |
|---|---|
| 배포하고 있나? 주당 배포 횟수, 리드 타임, 실패 | [딜리버리(DORA)](/ko/watchers/dora-metrics/) |
| 깨진 것은 없나? `main` 실패, force push, 리뷰 없는 머지, 핫픽스 | [주의](/ko/watchers/red-ci-force-pushes/) |
| 노출된 곳은 없나? 치명적인 알림, 보호되지 않은 `main`, 새 외부 협업자 | [보안](/ko/watchers/security-alerts/) |

</div>

CI 시간이나 불안정한 빌드가 비용이라면 [CI 상태](/ko/watchers/github-actions-failures/)를, 묻지 않고도 각자가 무엇을 배포하는지 보고 싶다면 [누가 무엇을](/ko/watchers/who-is-working-on-what/)을 추가하세요.

## 아직 지표 플랫폼이 필요 없는 이유

LinearB와 Swarmia 같은 플랫폼은 여러 팀과 경영진 보고를 위해 만들어졌습니다. 개발자당 월 단위로 과금하며, 조직 전체에 접근하는 GitHub App으로 설치됩니다. 5명에서 30명 규모의 팀에게는 필요 이상의 절차인 경우가 많습니다. Whoships는 조직에 아무것도 설치하지 않고, 데이터를 Mac에 보관하며, 1인당 €19.99를 한 번만 결제하면 됩니다. 팀이 커져 Whoships로 부족해지면 [지표 플랫폼과의 비교](/ko/compare/whoships-vs-engineering-metrics-platforms/)에서 무엇을 얻을 수 있는지 확인하세요.

## 설정

1. [Whoships를 다운로드](/download)하고 GitHub로 로그인합니다. 조직이 OAuth 앱을 제한하더라도 소유자라면 승인할 때 직접 Whoships에 접근 권한을 줄 수 있습니다.
2. 조직을 선택합니다. “모든 저장소” 모드에서 Whoships는 최대 100개 저장소를 지켜보며, 60일 동안 push가 없는 저장소는 건너뜁니다.
3. 메뉴 막대에서 [데스크탑 대시보드](/ko/github-dashboard-mac/)를 켜거나, 딜리버리와 보안을 담은 특대 위젯을 추가합니다.
4. 프로덕션 브랜치나 환경이 `main`이나 `production`이 아니라면, DORA 지표가 올바른 배포를 세도록 설정 › 규칙에서 지정하세요. [GitHub로 DORA 지표 측정하기](/ko/guides/dora-metrics-github/)를 확인하세요.
