---
title: "GitHub 조직에서 내 리뷰를 기다리는 PR 모두 보기"
h1: 조직 전체에서 내 리뷰를 기다리는 풀 리퀘스트 모두 보기
short: 내 리뷰를 기다리는 PR
description: "GitHub 조직에서 팀 요청까지 포함해 내 리뷰를 기다리는 풀 리퀘스트를 찾는 네 가지 방법. 검색 필터부터 Mac 위젯까지."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub에서 내 리뷰가 요청된 풀 리퀘스트는 어떻게 찾나요?", "<code>is:pr is:open review-requested:@me</code>로 검색하거나 github.com/pulls/review-requested를 여세요. 조직 하나로 좁히려면 <code>org:your-org</code>를 추가합니다."]
  - ["review-requested:@me에는 내 팀에 온 요청도 포함되나요?", "네. <code>review-requested:@me</code>에는 내가 속한 팀에 온 요청도 포함됩니다. 나에게 직접 온 요청만 보려면 <code>user-review-requested:@me</code>를 쓰세요."]
  - ["이 리뷰 요청을 Mac 데스크탑에서 볼 수 있나요?", "네. Whoships의 나를 기다리는 일 워처가 데스크탑 위젯, 메뉴 막대, 데스크탑 대시보드에 보여 주며 3분마다 새로 고칩니다."]
---
<p class="answer">GitHub 조직 하나에서 내 리뷰를 기다리는 풀 리퀘스트를 모두 보려면 GitHub에서 <code>is:pr is:open review-requested:@me org:your-org</code>로 검색하세요. 나와 내 팀에 온 요청이 나열됩니다. 브라우저 탭 없이 이 목록을 늘 보고 싶다면, Whoships 같은 Mac 앱이 데스크탑 위젯과 메뉴 막대에 보여 줍니다.</p>

## 1. GitHub 검색 필터 쓰기

GitHub의 풀 리퀘스트 검색은 누구에게 리뷰가 요청되었는지 구분합니다. github.com 위쪽의 검색 상자에 다음 중 하나를 붙여넣고 `your-org`를 바꾸세요.

<div class="table">

| 원하는 것 | 검색어 |
|---|---|
| 나 또는 내 팀을 기다리는 모든 것 | `is:pr is:open review-requested:@me org:your-org` |
| 나에게 직접 온 요청만 | `is:pr is:open user-review-requested:@me org:your-org` |
| 특정 팀에 온 요청 | `is:pr is:open team-review-requested:your-org/team-name` |
| 내가 리뷰했지만 아직 승인되지 않은 PR | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

가장 자주 쓰는 것을 북마크하세요. 목록은 불러온 순간에는 정확하지만, 스스로 업데이트되거나 새 항목이 왔다고 알려 주지는 않습니다.

## 2. Pull requests 대시보드 쓰기

2026년 7월에 정식 출시된 GitHub의 [Pull requests 대시보드](https://github.com/pulls)에는 리뷰 요청, 수정이 필요한 내 풀 리퀘스트(CI 실패나 새 댓글 등), 머지할 준비가 된 풀 리퀘스트를 모은 받은편지함과 **Review requested** 같은 필터가 있습니다. 내가 속한 모든 조직을 다루므로 조직 하나만 보고 싶다면 `org:` 필터를 추가하세요. 브라우저 탭에 열어 두고 새로 고침하기만 한다면 가장 좋은 무료 화면입니다.

## 3. 알림에 의존하기

GitHub는 리뷰 요청마다 알림을 보내며, `reason:review-requested`로 받은편지함을 필터링할 수 있습니다. 알림은 무언가가 일어났다는 기록이지, 아직 기다리고 있는 것의 목록이 아닙니다. PR이 머지된 뒤에도 요청은 받은편지함에 남아 있고, 리뷰를 아직 하지 않았어도 완료로 표시하면 사라집니다. 알림으로는 잘 맞지만 할 일 목록으로는 덜 맞습니다.

## 4. 목록을 데스크탑에 띄우기

[Whoships](/ko/github-widgets-mac/)는 목록을 늘 눈앞에 두는 Mac 앱입니다. [나를 기다리는 일 워처](/ko/watchers/pull-requests-waiting-for-my-review/)는 선택한 조직에 대해 다음을 보여 줍니다.

- 나 또는 내 팀에 리뷰가 요청된 풀 리퀘스트
- CI가 실패한 내 풀 리퀘스트와 그 이유(테스트, 린트, 빌드, 타임아웃, 디스크 부족 등)
- 머지 충돌이 있거나 변경 요청을 받은 내 풀 리퀘스트, 그리고 머지할 준비가 된 풀 리퀘스트

3분마다 새로 고치며 데스크탑 위젯, [메뉴 막대](/ko/github-menu-bar-app-mac/)의 개수, [데스크탑 대시보드](/ko/github-dashboard-mac/)의 카드로 표시됩니다. Whoships는 이벤트 피드가 아니라 GitHub의 현재 상태를 읽기 때문에 끝난 항목은 목록에서 사라집니다. 읽기만 하며 승인, 댓글, 머지는 절대 하지 않습니다.

## 무엇을 써야 할까?

<div class="table">

| | 검색 필터 | Pull requests 대시보드 | 알림 | Whoships |
|---|---|---|---|---|
| 팀 요청 | 예 | 예 | 예 | 예 |
| 조직 하나만 | `org:` 사용 | 필터 사용 | 필터 사용 | 예 |
| 스스로 업데이트 | 아니요 | 아니요 | 예 | 3분마다 |
| 끝나면 사라짐 | 예 | 예 | 아니요 | 예 |
| CI가 실패한 내 PR | 아니요 | 예 | 일부 | 예, 이유와 함께 |
| 브라우저 밖에서 | 아니요 | 아니요 | 모바일 앱 | 위젯, 메뉴 막대, 데스크탑 |
| 가격 | 무료 | 무료 | 무료 | 14일 무료, 이후 €19.99 한 번 결제 |

</div>

하루에 두 번 리뷰를 확인한다면 북마크한 검색으로 충분합니다. 스태프 엔지니어나 팀 리드처럼 리뷰가 업무의 큰 부분이라면, 화면에 머물며 스스로 업데이트되는 목록이 왔다 갔다 하는 수고를 덜어 줍니다.
