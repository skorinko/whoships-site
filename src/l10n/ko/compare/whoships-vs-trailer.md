---
title: "Whoships vs Trailer: Mac에서 보는 GitHub PR"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "Trailer는 내 GitHub PR과 이슈를 위한 무료 오픈 소스 메뉴 막대 앱입니다. Whoships는 위젯, CI 실패 이유, DORA 지표로 조직 전체를 지켜봅니다."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Trailer는 무료인가요?", "네. Trailer는 MIT 라이선스의 무료 오픈 소스입니다. macOS 앱은 웹사이트에서 다운로드하며 스스로 업데이트됩니다."]
  - ["Trailer에 Mac 위젯이 있나요?", "Trailer 문서에는 macOS 위젯에 대한 언급이 없으며, 메뉴 막대에서 작동합니다. iOS 앱인 Pocket Trailer에는 Today 보기와 Apple Watch 컴플리케이션이 있습니다."]
  - ["Trailer와 Whoships를 함께 쓸 수 있나요?", "네. 두 앱은 각자 독립적으로 GitHub를 읽습니다. PR별 상세 알림은 Trailer로, 조직 전체의 모습은 데스크탑의 Whoships로 보는 사람도 있습니다."]
---
<p class="answer">Trailer와 Whoships는 둘 다 GitHub 풀 리퀘스트를 Mac 메뉴 막대로 가져오지만, 답하는 질문이 다릅니다. Trailer는 모든 저장소에서 내가 관여한 풀 리퀘스트와 이슈를 위한 무료 오픈 소스 클라이언트로, 댓글과 상태 변경을 알려 줍니다. Whoships는 조직 하나를 전체로 지켜보며 위젯과 데스크탑에 보여 주고, CI 실패 이유, 흐름 상태, DORA 지표, 보안 알림을 더합니다.</p>

<p class="small">Trailer에 관한 정보는 2026년 11월 20일에 웹사이트, GitHub 저장소, App Store 페이지에서 확인했습니다.</p>

## 한눈에 보기

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| 추적하는 것 | 내 PR과 이슈: 내 것, 참여한 것, 멘션된 것, 머지된 것, 닫힌 것 | 조직 하나: 나를 기다리는 것, 내가 기다리는 것, 조직 전체의 상태 |
| 표시되는 곳 | 메뉴 막대, iPhone·iPad·Watch 앱 | 데스크탑 위젯, 메뉴 막대, 데스크탑 전체 대시보드 |
| macOS 위젯 | 언급 없음 | 작은 크기부터 특대까지 |
| CI | PR별 상태 | 상태와 체크가 실패한 이유 |
| 조직 전체 화면 | 아니요 | 주의, 누가 무엇을, 활발한 저장소, 활발한 사람 |
| 지표 | 없음 | 흐름 상태, DORA, CI 상태 |
| 보안 알림 | 아니요 | Dependabot, 코드·시크릿 스캐닝, 브랜치 보호 |
| GitHub Enterprise | GitHub Enterprise 지원 | github.com(Enterprise Cloud 포함). Enterprise Server는 미지원 |
| 로그인 | 개인 액세스 토큰 | GitHub 로그인 또는 개인 액세스 토큰 |
| 가격 | 무료, 오픈 소스(MIT) | 14일 무료, 이후 €19.99 한 번 결제 |

</div>

## Trailer가 더 나은 경우

- **풀 리퀘스트별 상세 알림**을 원할 때: 새 댓글, 리뷰, 머지, 상태 변경을 알리며, 섹션별로 음소거와 스누즈를 할 수 있습니다.
- **여러 조직이나 GitHub Enterprise Server**에서 일할 때.
- **무료 오픈 소스**를 원하거나 iPhone과 Apple Watch에서도 써야 할 때.

## Whoships가 더 나은 경우

- 팀을 이끌며 **조직을 한눈에** 보고 싶을 때: `main`의 CI 실패, force push, 멈춘 풀 리퀘스트, 리뷰 병목, 누가 무엇을 하는지.
- 로그를 열지 않고 **CI가 왜 실패했는지** 알고 싶을 때: Whoships는 실패한 단계와 작업 로그의 마지막 부분을 읽고 “테스트 실패”, “타임아웃”, “디스크 부족”이라고 알려 줍니다.
- 별도의 지표 플랫폼 없이 **DORA 지표, 보안 알림, CI 상태**를 보고 싶을 때.
- 메뉴보다 **위젯과 데스크탑 대시보드**를 선호할 때.

## 둘 다 써 보세요

두 앱 모두 내 로그인으로 GitHub를 읽고 데이터를 Mac에 보관합니다. Whoships에는 계정이 필요 없는 [샘플 데이터 모드](/ko/github-dashboard-mac/)가 있어 로그인하지 않고도 비교해 볼 수 있습니다. [Whoships vs Gitify](/ko/compare/whoships-vs-gitify/)와 [Mac용 GitHub 앱 추천](/ko/guides/best-github-apps-mac/)도 확인하세요.
