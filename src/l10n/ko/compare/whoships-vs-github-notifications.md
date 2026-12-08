---
title: "Whoships vs GitHub 대시보드와 알림"
h1: Whoships vs GitHub 자체 대시보드와 알림
short: Whoships vs GitHub 자체 도구
description: "GitHub의 Pull requests 대시보드, 알림, GitHub Desktop이 무료로 해 주는 것과 Whoships가 Mac에서 조직 전체를 위해 더하는 것을 비교합니다."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub에 내 풀 리퀘스트를 위한 대시보드가 있나요?", "네. 2026년 7월에 정식 출시된 github.com/pulls의 Pull requests 대시보드가 리뷰 요청, 수정이 필요한 내 PR, 머지할 준비가 된 PR을 보여 줍니다."]
  - ["GitHub에서 DORA 지표를 보여 주나요?", "기본 보고서로는 없습니다. GitHub에는 바탕이 되는 데이터(배포, 릴리스, 머지)가 있으며, Whoships 같은 도구가 이를 바탕으로 네 가지 DORA 지표를 계산합니다."]
  - ["GitHub Desktop에서 풀 리퀘스트를 볼 수 있나요?", "GitHub Desktop은 열어 둔 저장소의 풀 리퀘스트를 나열하고, 내 브랜치에서 체크가 실패하면 알려 줍니다. 위젯이나 조직 전체 화면은 없습니다."]
---
<p class="answer">GitHub의 자체 도구는 무료로 많은 것을 해 줍니다. Pull requests 대시보드는 나에게 요청된 리뷰, 수정이 필요한 내 풀 리퀘스트, 머지할 준비가 된 풀 리퀘스트를 보여 주고, 알림은 일이 생기면 알려 줍니다. GitHub가 제공하지 않는 것은 Mac 데스크탑에서 보는 화면, 조직 전체의 모습, 한눈에 보는 CI 실패 이유, DORA 지표입니다. Whoships가 채우는 빈자리가 바로 이것입니다.</p>

<p class="small">GitHub에 관한 정보는 2026년 11월 20일에 GitHub Docs, GitHub changelog, App Store에서 확인했습니다.</p>

## GitHub가 제공하는 것

- **Pull requests 대시보드**([github.com/pulls](https://github.com/pulls)): 리뷰 요청, 수정이 필요한 PR(CI 실패나 새 댓글 등), 머지할 준비가 된 PR을 모은 받은편지함과 Authored by me, Review requested 같은 필터. 웹 전용이며 내 풀 리퀘스트만 다룹니다.
- **알림**: 모든 리뷰 요청, 멘션, 실패한 실행. 이유, 저장소, 조직으로 필터링할 수 있으며 웹, 이메일, GitHub Mobile로 받습니다.
- **GitHub Desktop**: macOS와 Windows용 무료 Git 클라이언트. 열어 둔 저장소의 풀 리퀘스트를 나열하고, 내 브랜치에서 체크가 실패하면 알려 줍니다.
- **Insights**: 저장소별 그래프와 Actions 사용량 및 성능 지표.

## Whoships가 더하는 것

<div class="table">

| | GitHub(무료) | Whoships |
|---|---|---|
| 나와 내 팀에 요청된 리뷰 | 예, 웹에서 | 예, 위젯과 메뉴 막대에서 3분마다 |
| CI가 실패한 내 PR | 예 | 예, 이유와 함께(테스트, 린트, 타임아웃, 디스크 부족…) |
| Mac 데스크탑에 상주 | 아니요 | 위젯, 메뉴 막대, 데스크탑 전체 대시보드 |
| 조직 전체의 main CI 실패, force push, 리뷰 없는 머지 | 한 화면에 없음 | [주의](/ko/watchers/red-ci-force-pushes/) |
| 누가 무엇을 하는지 | 아니요 | [누가 무엇을](/ko/watchers/who-is-working-on-what/) |
| 멈춘 PR, 리뷰 병목, 사이클 타임 | 아니요 | [흐름 상태](/ko/watchers/pull-request-cycle-time/) |
| DORA 지표 | 아니요 | [딜리버리(DORA)](/ko/watchers/dora-metrics/) |
| 조직 전체의 보안 알림 | 저장소별, 또는 security overview | 카드 하나에 모은 [보안](/ko/watchers/security-alerts/) |
| 불안정하거나 느려진 워크플로 | 아니요 | [CI 상태](/ko/watchers/github-actions-failures/) |
| 가격 | 무료 | 14일 무료, 이후 €19.99 한 번 결제 |

</div>

## GitHub만으로 충분한 경우

주로 내 리뷰 대기열만 필요하고 브라우저 탭을 열어 두는 데 불만이 없다면, Pull requests 대시보드는 훌륭하고 무료입니다. 조직 하나를 위해 `is:pr is:open review-requested:@me org:your-org` 같은 검색을 북마크해 두세요. [내 리뷰를 기다리는 PR을 모두 보는 방법](/ko/guides/pull-requests-waiting-for-review-github/)을 확인하세요.

## Whoships가 도움이 되는 경우

**브라우저 탭 없이** 보고 싶을 때, **내 풀 리퀘스트 이상**을 책임질 때, 또는 지표 플랫폼을 설정하지 않고 **딜리버리, 보안, CI 상태**를 보고 싶을 때입니다. Whoships는 같은 GitHub 데이터를 내 로그인으로, 내 Mac에서, 읽기 전용으로 읽습니다.
