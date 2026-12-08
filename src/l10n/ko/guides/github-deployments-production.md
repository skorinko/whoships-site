---
title: "GitHub Deployments로 프로덕션 배포 추적하기"
h1: GitHub Deployments로 프로덕션 배포 추적하기
short: 프로덕션을 위한 GitHub Deployments
description: "environment: production을 설정한 GitHub Actions 작업이 배포를 기록하는 방식, 확인하는 곳, 요금제별 기능, DORA에 필요한 이유."
updated: 2026-12-08
order: 12
faqItems:
  - ["워크플로에서 GitHub 배포를 만들려면 어떻게 하나요?", "배포하는 작업에 <code>environment: production</code>을 추가하세요. 그러면 GitHub가 그 환경에 대한 배포를 기록하고, 작업이 진행되는 대로 상태를 업데이트합니다."]
  - ["비공개 저장소에서 환경을 무료로 쓸 수 있나요?", "GitHub Free에서 환경은 공개 저장소에서만 작동합니다. GitHub Pro와 Team은 비공개 저장소에도 환경을 설정할 수 있지만, 비공개 저장소의 필수 리뷰어와 대기 타이머에는 GitHub Enterprise가 필요합니다."]
  - ["DORA 지표에 Deployments가 필요한가요?", "필수는 아니지만 더 정확해집니다. Deployments가 없으면 도구는 릴리스나 프로덕션 브랜치로의 머지로 배포를 추측해야 하며, 실패한 배포는 볼 수 없습니다."]
---
<p class="answer">GitHub에서 프로덕션 배포를 추적하려면 배포하는 GitHub Actions 작업에 <code>environment: production</code>을 추가하세요. 그러면 GitHub가 작업이 실행될 때마다 배포를 기록하고, 작업을 따라 진행 중, 성공, 실패 상태를 남깁니다. 저장소의 Deployments 페이지에서 기록을 볼 수 있고, DORA 지표를 측정하는 도구는 머지로 추측하는 대신 실제 배포를 셀 수 있습니다.</p>

<p class="small">GitHub에 관한 정보는 2026년 12월 8일에 GitHub Docs에서 확인했습니다.</p>

## 설정하기

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

`production` 환경이 없으면 첫 실행에서 만들어집니다. 보호 규칙과 시크릿을 추가하려면 **Settings › Environments**에서 직접 만들 수도 있습니다.

## GitHub가 기록하는 것

- 작업이 실행될 때마다 환경에 대한 **배포(deployment)**.
- 작업이 진행되는 대로 바뀌는 **배포 상태**: queued, in progress, success, failure, error, inactive.
- 커밋, 워크플로 실행, 그리고 설정했다면 환경 URL.

저장소 홈 페이지의 오른쪽 사이드바에 있는 **Deployments**에서 활성 배포, 환경별 타임라인, 전체 기록을 확인할 수 있습니다.

## 요금제별 환경 보호

<div class="table">

| 기능 | Free | Pro / Team | Enterprise |
|---|---|---|---|
| 비공개 저장소의 환경 | 아니요 | 예 | 예 |
| 배포 브랜치 및 태그 규칙 | 공개 저장소 | 예 | 예 |
| 환경 시크릿과 변수 | 공개 저장소 | 예 | 예 |
| 필수 리뷰어, 대기 타이머(비공개 저장소) | 아니요 | 아니요 | 예 |

</div>

## DORA 지표에 중요한 이유

[배포 빈도](/ko/glossary/deployment-frequency/), [리드 타임](/ko/glossary/lead-time-for-changes/), [변경 실패율](/ko/glossary/change-failure-rate/), [복구 시간](/ko/glossary/time-to-restore/)은 모두 프로덕션이 언제 바뀌었는지 아는 데 달려 있습니다. 릴리스와 `main`으로의 머지는 추측이지만, `production`으로의 배포는 실패한 경우까지 포함한 사실입니다.

Whoships의 [딜리버리(DORA) 워처](/ko/watchers/dora-metrics/)는 저장소에 프로덕션 환경으로의 Deployments가 있으면 그것을 먼저 쓰고, 없으면 릴리스를, 그다음으로 프로덕션 브랜치로의 머지를 쓰며, 저장소별로 어떤 소스를 쓰는지 보여 줍니다. 프로덕션으로 볼 환경 이름(기본값 `production`, `prod`, `live`)은 설정 › 규칙에 있습니다.
