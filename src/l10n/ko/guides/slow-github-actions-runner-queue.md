---
title: "GitHub Actions가 느린 이유: 러너 대기열과 실행 시간"
h1: GitHub Actions는 왜 느릴까? 대기 시간과 실행 시간
short: 느린 GitHub Actions
description: "CI가 느린 건 러너를 기다려서일까, 오래 실행돼서일까? GitHub Actions에서 구분하는 법, 요금제별 동시 실행 한도, 먼저 고칠 것."
updated: 2026-12-08
order: 15
faqItems:
  - ["GitHub 호스팅 러너에서 동시에 몇 개의 작업을 실행할 수 있나요?", "표준 러너 기준으로 Free는 20개, Pro는 40개, Team은 60개, Enterprise는 500개이며, macOS 작업은 Free, Pro, Team에서 동시에 5개, Enterprise에서 50개입니다. 한도를 넘는 작업은 대기열에서 기다립니다."]
  - ["대기 시간은 어디서 보나요?", "조직이나 저장소의 Insights에 있는 Actions performance metrics가 평균 대기 시간, 실행 시간, 작업 실패율을 워크플로, 작업, 러너 유형, OS별로 보여 줍니다."]
  - ["작업의 기본 타임아웃은 얼마인가요?", "GitHub 호스팅 러너의 작업은 360분(6시간)입니다. 멈춘 작업이 빨리 실패하도록 더 낮은 <code>timeout-minutes</code>를 설정하세요."]
---
<p class="answer">GitHub Actions가 느리게 느껴지는 이유는 둘 중 하나입니다. 작업이 빈 러너를 기다리며 대기열에 있거나, 작업 자체가 오래 실행되는 것입니다. 대기 시간은 요금제의 동시 실행 한도에 도달했거나 자체 호스팅 러너가 바쁘거나 오프라인일 때 늘어나고, 실행 시간은 테스트, 빌드, 캐시에 따라 늘어납니다. 무엇이든 바꾸기 전에 GitHub의 Actions performance metrics로 어느 쪽인지 확인하세요.</p>

<p class="small">GitHub에 관한 정보는 2026년 12월 8일에 GitHub Docs와 GitHub changelog에서 확인했습니다.</p>

## 대기 시간일까, 실행 시간일까?

<div class="table">

| 증상 | 가능성 높은 원인 | 먼저 할 일 |
|---|---|---|
| 작업이 몇 분 동안 “Queued”로 표시됨 | 동시 실행 한도 도달, 또는 자체 호스팅 러너가 바쁘거나 오프라인 | push당 병렬 작업 줄이기, 러너 늘리기, `concurrency`로 오래된 실행 취소 |
| 특히 macOS 작업이 늦게 시작됨 | 낮은 macOS 동시 실행 한도(대부분 요금제에서 5개) | macOS가 꼭 필요한 것만 macOS에서 실행 |
| 예전엔 짧던 실행이 길어짐 | 테스트나 빌드가 커짐, 캐시 미스 | 의존성 캐시, 테스트 분할, 무엇이 바뀌었는지 확인 |
| 무작위로 긴 실행 | 네트워크, 레지스트리, 시끄러운 러너 | 다운로드 재시도, 타임아웃, 더 큰 러너 |

</div>

## 요금제별 동시 실행 한도

<div class="table">

| 요금제 | 동시 작업 | macOS 동시 실행 |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

더 큰 러너(larger runners)는 Team과 Enterprise에서 최대 1,000개의 동시 작업을 허용합니다. GitHub 호스팅 러너의 작업은 최대 6시간까지 실행할 수 있고 기본 `timeout-minutes`는 360이며, 자체 호스팅 러너용 작업은 대기열에서 최대 24시간까지 기다립니다.

## GitHub에서 확인할 곳

- **Actions performance metrics**(조직 또는 저장소의 Insights, 모든 GitHub Cloud 요금제): 평균 대기 시간, 평균 실행 시간, 작업 실패율을 워크플로, 작업, 저장소, OS, 러너 유형별로 최대 1년치 기록과 함께 보여 줍니다.
- **Settings › Actions › Runners**: 자체 호스팅 러너가 Idle, Active, Offline 중 어떤 상태인지 보여 줍니다.

## 낭비되는 실행부터 줄이기

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

새 push가 들어오면 같은 브랜치의 이전 실행을 취소합니다. 대기열을 줄이는 가장 저렴한 방법인 경우가 많습니다.

## 계속 지켜보기

Whoships의 [CI 상태 워처](/ko/watchers/github-actions-failures/)는 1시간마다 새로 고치며 7일간의 성공률, 실행 시간 중앙값, 러너 대기 시간(90번째 백분위수)을 보여 주고, 작업이 5분 넘게 기다리는 저장소를 표시합니다. 최근 실행이 30% 느려진 워크플로, 오프라인 자체 호스팅 러너(조직 관리자 권한 필요), CI 시간이 쓰이는 곳도 보여 줍니다. [GitHub Actions의 불안정한 테스트](/ko/guides/flaky-tests-github-actions/)도 확인하세요.
