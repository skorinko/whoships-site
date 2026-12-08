---
title: "GitHub 조직에서 멈춘 풀 리퀘스트 찾는 방법"
h1: GitHub 조직에서 멈춘 풀 리퀘스트 찾기
short: 멈춘 풀 리퀘스트 찾기
description: "GitHub 조직 전체에서 멈춘 풀 리퀘스트와 리뷰 없는 풀 리퀘스트를 찾는 검색 필터, 처리 방법, 그리고 Mac에 목록을 띄워 두는 법."
updated: 2026-12-08
order: 8
faqItems:
  - ["멈춘 풀 리퀘스트란 무엇인가요?", "한동안 아무도 업데이트하지 않은 열린 풀 리퀘스트로, 대개 리뷰나 작성자를 기다리고 있습니다. Whoships는 3일 동안 업데이트가 없으면 멈춘 것으로 보며, 이 기준은 바꿀 수 있습니다."]
  - ["GitHub에서 오래된 풀 리퀘스트는 어떻게 검색하나요?", "updated 한정자에 날짜를 붙여 쓰세요. <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code>는 그날 이후 업데이트되지 않은 열린 풀 리퀘스트를 나열합니다. 가장 오래된 것부터 보려면 <code>sort:updated-asc</code>를 추가하세요."]
  - ["멈춘 풀 리퀘스트는 자동으로 닫아야 하나요?", "프로젝트에 따라 다릅니다. 멈춘 풀 리퀘스트를 닫는 봇은 목록을 짧게 유지하지만 기여자를 실망시킬 수 있습니다. 조용히 닫아 버리는 것보다 사람들이 매일 보는 목록이 대개 더 효과적입니다."]
---
<p class="answer">GitHub 조직에서 멈춘 풀 리퀘스트를 찾으려면 며칠 전 날짜로 <code>is:pr is:open org:your-org updated:&lt;DATE</code>를 검색하고 <code>sort:updated-asc</code>로 정렬하세요. 그 이후 아무도 손대지 않은 열린 풀 리퀘스트가 나열됩니다. 검색하지 않고 보고 싶다면, Whoships의 흐름 상태 워처가 3일 동안 활동이 없는 풀 리퀘스트와 하루가 지나도 리뷰가 없는 풀 리퀘스트를 Mac 데스크탑에 표시합니다.</p>

## 막힌 풀 리퀘스트를 찾는 검색 필터

`your-org`와 날짜를 바꾸세요.

<div class="table">

| 원하는 것 | 검색어 |
|---|---|
| 특정 날짜 이후 업데이트되지 않은 열린 PR | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| 아직 리뷰가 없는 열린 PR | `is:pr is:open org:your-org review:none draft:false` |
| 재리뷰를 기다리는 PR | `is:pr is:open org:your-org review:changes_requested` |
| 오래된 초안 | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

이 검색어는 GitHub 검색 상자와 [Pull requests 대시보드](https://github.com/pulls)에서 작동합니다. 스냅숏일 뿐이므로 무엇이 바뀌었는지 보려면 다시 실행해야 합니다.

## 풀 리퀘스트가 멈추는 이유

- **리뷰어가 없음.** 아무도 요청되지 않았거나, 팀에 요청되어 모두가 다른 누군가가 맡을 거라고 생각했습니다.
- **과부하된 리뷰어 한 명.** 같은 사람이 모든 것에 요청됩니다. [코드 리뷰 병목](/ko/guides/code-review-bottlenecks-github/)을 확인하세요.
- **리뷰하기에 너무 큼.** 큰 풀 리퀘스트가 가장 오래 기다립니다. Whoships는 변경된 줄이 1,000줄을 넘는 풀 리퀘스트를 표시합니다.
- **CI나 작성자에게 막힘.** 실패한 체크, 또는 작성자가 아직 반영하지 않은 변경 요청.

## 멈춘 풀 리퀘스트 처리하기

1. 작성자에게 아직 필요한지 물어보세요. 필요 없다면 메모를 남기고 닫습니다.
2. 리뷰를 기다리고 있다면 팀 대신 특정 사람에게 요청하세요.
3. 너무 크다면 나눠 달라고 요청하세요.
4. CI에 막혀 있다면 [실행이 실패한 이유](/ko/guides/why-github-actions-failed/)를 확인하세요.

## 목록을 계속 띄워 두기

Whoships의 [흐름 상태 워처](/ko/watchers/pull-request-cycle-time/)는 15분마다 다음을 나열합니다.

- 멈춘 풀 리퀘스트: 3일 동안 업데이트 없음(9일 후 경고)
- 열린 지 하루가 지나도 리뷰가 없는 풀 리퀘스트
- 변경된 줄이 1,000줄을 넘는 풀 리퀘스트, 그리고 7일보다 오래된 초안
- 대기 중인 요청이 3개 이상인 리뷰어
- 30일 동안 커밋도 풀 리퀘스트도 없는 브랜치

모든 기준은 설정 › 규칙에서 바꿀 수 있습니다. 용어집의 [멈춘 풀 리퀘스트](/ko/glossary/stale-pull-request/)도 확인하세요.
