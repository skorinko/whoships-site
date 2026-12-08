---
title: "GitHub 조직 전체의 Dependabot 알림 보기"
h1: 조직 전체의 Dependabot 알림
short: 조직 전체의 Dependabot 알림
description: "GitHub 조직의 모든 저장소에서 Dependabot 알림을 보는 곳: security overview, 필터, 볼 수 있는 사람, API를 알아봅니다."
updated: 2026-12-08
order: 10
faqItems:
  - ["조직 전체의 Dependabot 알림은 누가 볼 수 있나요?", "조직 소유자와 보안 관리자는 모든 저장소의 알림을 봅니다. 다른 멤버는 보안 알림에 접근할 수 있는 저장소의 알림만 봅니다."]
  - ["조직의 Dependabot 알림을 위한 API가 있나요?", "네, <code>GET /orgs/{org}/dependabot/alerts</code>입니다. 호출하는 사람은 소유자 또는 보안 관리자여야 하며, 클래식 토큰에는 <code>security_events</code> 범위가 필요합니다."]
  - ["Whoships에 일부 알림을 읽지 못했다고 나오는 이유는?", "GitHub는 로그인한 계정이 볼 수 있는 알림만, 그리고 Dependabot이 켜진 곳에서만 반환합니다. Whoships는 읽지 못한 저장소를 보안 카드의 메모에 나열합니다."]
---
<p class="answer">GitHub 조직의 모든 저장소에서 Dependabot 알림을 보려면 조직의 <strong>Security</strong> 탭을 여세요. security overview가 여러 저장소의 알림을 심각도, 에코시스템, 패키지, 저장소 필터와 함께 나열합니다. 조직 소유자와 보안 관리자는 모든 것을 볼 수 있습니다. GitHub를 열지 않고도 치명적인 알림을 늘 보고 싶다면, Whoships의 보안 워처가 Mac 데스크탑에 보여 줍니다.</p>

<p class="small">GitHub에 관한 정보는 2026년 12월 8일에 GitHub Docs에서 확인했습니다.</p>

## GitHub에서 찾는 곳

1. github.com에서 조직을 열고 **Security** 탭을 클릭합니다(새 계정에서는 Security and quality로 표시됨).
2. **Dependabot**을 선택하면 여러 저장소의 알림이 나열됩니다.
3. 예를 들어 `severity:critical,high is:open has:patch`로 필터링하면 이미 수정이 있는 심각한 알림을 볼 수 있습니다.

Insights 섹션에는 알림 우선순위 퍼널이 있는 **Dependabot dashboard**도 있습니다. 기본적으로 패치가 있고, 심각도가 critical 또는 high이며, EPSS 점수가 1% 이상인 알림으로 좁혀 줍니다.

## 유용한 필터

<div class="table">

| 필터 | 보여 주는 것 |
|---|---|
| `severity:critical,high` | 심각한 알림 |
| `has:patch` | 버전 업그레이드로 해결되는 알림 |
| `ecosystem:npm` | 패키지 에코시스템 하나 |
| `repo:NAME` / `team:NAME` / `topic:NAME` | 저장소, 팀, 토픽 하나 |
| `scope:runtime` | 개발용 의존성 제외 |

</div>

## 누가 무엇을 볼 수 있나

- **소유자와 보안 관리자:** 모든 저장소.
- **멤버:** 보안 알림을 볼 수 있는 저장소만. 보통 해당 저장소의 관리자인 경우입니다.

더 자세한 security overview 화면은 Team 및 Enterprise 요금제용 GitHub 유료 보안 제품에 포함됩니다.

## API로 보기

`GET /orgs/{org}/dependabot/alerts`는 조직의 알림을 반환하며, `state`, `severity`, `ecosystem`, `package`, `scope`로 필터링할 수 있고 페이지당 최대 100개입니다. 호출하는 사람은 소유자 또는 보안 관리자여야 하며, 클래식 토큰에는 `security_events`가 필요합니다.

## 치명적인 알림을 데스크탑에 띄워 두기

Whoships의 [보안 워처](/ko/watchers/security-alerts/)는 1시간마다 새로 고치며, 심각도 높음 및 치명적인 Dependabot, 코드 스캐닝, 시크릿 스캐닝 알림을 브랜치 보호의 빈틈, 승인 없는 머지, 새 외부 협업자와 함께 보여 줍니다. 내 계정이 볼 수 있는 것을 읽고, 읽지 못한 것은 알려 줍니다. [조직 전체의 브랜치 보호 점검하기](/ko/guides/audit-branch-protection-github-org/)도 확인하세요.
