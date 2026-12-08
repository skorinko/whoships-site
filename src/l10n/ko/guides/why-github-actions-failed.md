---
title: "GitHub Actions 실행이 실패한 이유 빠르게 찾기"
h1: GitHub Actions 실행은 왜 실패했을까?
short: GitHub Actions 실패 원인
description: "GitHub Actions 실행이 실패한 이유를 빠르게 찾는 법: 실패한 단계와 로그 끝부분을 읽고, 타임아웃, 디스크, 불안정한 테스트 같은 흔한 원인을 알아봅니다."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub Actions 로그에서 오류는 어디에 있나요?", "실패한 실행을 열고 실패한 작업을 클릭한 다음, 빨간 X가 있는 단계를 펼치세요. 오류는 거의 항상 그 단계의 마지막 20~50줄에 있습니다."]
  - ["오류 메시지 없이 작업이 실패한 이유는 무엇인가요?", "대개 러너가 중지된 경우입니다. 작업이 타임아웃에 걸렸거나, 실행이 취소되었거나, 러너의 메모리나 디스크가 부족했을 수 있습니다. 작업 요약이나 주석에 어느 쪽인지 나와 있습니다."]
  - ["테스트가 불안정한지 어떻게 알 수 있나요?", "실패한 작업만 다시 실행해 보세요. 같은 커밋이 아무 변경 없이 통과한다면 불안정한(flaky) 실패입니다. Whoships는 일주일에 두 번 이상 이런 일이 생기는 워크플로를 알려 줍니다."]
---
<p class="answer">GitHub Actions 실행이 실패한 이유를 찾으려면 실행을 열고 실패한 작업을 클릭한 다음 빨간 X가 있는 단계를 펼치세요. 이유는 거의 항상 그 단계 로그의 마지막 줄에 있습니다. 단계 이름(Test, Lint, Build)만 봐도 로그를 읽기 전에 실패의 종류를 알 수 있습니다. 타임아웃, 취소, “no space left on device” 같은 메시지는 코드가 아니라 러너 문제를 가리킵니다.</p>

## 세 단계로 실패 읽기

1. **체크의 결론 보기.** 풀 리퀘스트에서 *Cancelled*나 *Timed out*으로 표시된 체크는 *Failure*로 표시된 체크와 다른 이유로 실패한 것입니다. Cancelled는 보통 더 새로운 push가 그 실행을 대체했다는 뜻입니다.
2. **실패한 단계의 이름 보기.** 작업을 여세요. 빨간 X가 있는 첫 번째 단계가 실패한 단계입니다. `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database` 같은 이름만으로도 누구의 문제인지 알 수 있습니다.
3. **그 단계 로그의 끝부분 읽기.** 실패한 단계의 맨 아래로 스크롤하세요. 테스트 러너는 그곳에 실패 요약을 출력하고, 컴파일러는 그보다 조금 위에 첫 번째 오류를 출력합니다. 로그가 길다면 로그 화면 오른쪽 위의 검색 상자에서 `error`, `FAIL`, `Error:`를 검색하세요.

## 흔한 원인과 로그 모습

<div class="table">

| 원인 | 전형적인 로그 줄 | 해야 할 일 |
|---|---|---|
| 테스트 실패 | `FAIL`, `AssertionError`, `1 failed` | 테스트나 코드를 고치고, 불안정한 것으로 알려진 테스트라면 다시 실행 |
| 린트 또는 타입 | `error  'x' is defined but never used`, `TS2322` | 린터나 타입 체커를 로컬에서 실행 |
| 빌드 오류 | `error:`, `cannot find module`, 컴파일러의 `exit code 1` | 의존성과 lockfile 확인 |
| 타임아웃 | `The job running on runner … has exceeded the maximum execution time` | `timeout-minutes`를 늘리거나 작업 속도 개선 |
| 디스크 부족 | `No space left on device` | 캐시나 Docker 이미지 정리, 또는 더 큰 러너 사용 |
| 메모리 부족 | `Killed`, `exit code 137`, `JavaScript heap out of memory` | 병렬 수준을 낮추거나 메모리 한도 상향 |
| 네트워크 | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | 다시 시도, 의존성 캐시, 또는 레지스트리 상태 확인 |
| 권한 | `Resource not accessible by integration`, `403` | `GITHUB_TOKEN`의 `permissions:` 설정, 또는 시크릿 확인 |
| 잘못된 워크플로 | `Invalid workflow file` | YAML 수정. GitHub가 해당 줄을 알려 줌 |
| 승인 대기 | 실행이 환경에서 대기 중 | 리뷰어가 배포를 승인 |

</div>

[githubstatus.com](https://www.githubstatus.com)도 확인하세요. GitHub Actions에 장애가 있으면 코드와 전혀 관계없는 이유로 많은 실행이 한꺼번에 실패합니다.

## 불안정한 것일까?

**Re-run jobs › Re-run failed jobs**를 클릭하세요. 같은 커밋이 변경 없이 통과한다면 불안정한 실패입니다. 한 번의 불안정한 실행은 잡음입니다. 하지만 같은 워크플로가 일주일에 여러 번 재시도해야만 통과한다면 고칠 가치가 있는 문제입니다. 사람들이 빨간 빌드를 무시하는 데 익숙해지기 때문입니다.

## 로그를 열지 않고 이유 보기

[Whoships](/ko/watchers/github-actions-failures/)는 실패를 대신 읽어 줍니다. 내 풀 리퀘스트에 대해서는 나를 기다리는 일 워처가 체크가 실패한 이유를 위젯에 바로 보여 줍니다. 테스트, 린트, 타입 체크, 빌드, 보안 스캔, 배포, 마이그레이션, 타임아웃, 취소됨, 디스크 부족, 메모리 부족, 네트워크, 머지 충돌, 접근 거부, 잘못된 워크플로, 승인 필요, 러너 문제입니다. 체크의 결론, 실패한 단계의 이름, 작업 로그의 마지막 부분으로 이를 알아내며, 각 로그는 한 번만 읽습니다.

조직 전체에 대해서는 [CI 상태 워처](/ko/watchers/github-actions-failures/)가 자주 실패하는 워크플로, 불안정한 워크플로, 30% 느려진 워크플로, 러너 대기 시간, 오프라인 자체 호스팅 러너를 보여 주고, [주의 워처](/ko/watchers/red-ci-force-pushes/)는 `main`의 CI가 실패하면 경고합니다.
