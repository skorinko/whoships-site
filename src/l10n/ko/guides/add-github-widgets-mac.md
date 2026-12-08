---
title: "Mac 데스크탑에 GitHub 위젯 추가하는 방법"
h1: Mac 데스크탑에 GitHub 위젯 추가하기
short: Mac에 GitHub 위젯 추가하기
description: "GitHub 풀 리퀘스트, 리뷰, CI를 Mac 데스크탑 위젯으로 띄우는 방법을 단계별로 알아보고, 역할별 위젯 배치 세 가지를 소개합니다."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub에 Mac 위젯이 있나요?", "없습니다. GitHub의 공식 Mac 앱인 GitHub Desktop은 위젯이 없는 Git 클라이언트입니다. Whoships가 GitHub 조직 하나를 위한 Mac 위젯을 더해 줍니다."]
  - ["위젯은 어디에 둘 수 있나요?", "데스크탑이나 알림 센터에 둘 수 있습니다. macOS Sonoma부터는 위젯을 데스크탑에 바로 놓을 수 있습니다."]
  - ["위젯이 흐리게 보이는 이유는 무엇인가요?", "macOS는 앱 윈도우가 앞에 있는 동안 데스크탑 위젯을 흐리게 표시합니다. 시스템 설정 › 데스크탑 및 Dock › 데스크탑에서 위젯 흐리게 하기에서 끌 수 있습니다."]
---
<p class="answer">GitHub에는 Mac용 위젯이 없지만 Whoships가 이를 더해 줍니다. Whoships를 설치하고 GitHub로 로그인한 다음, Control 키를 누른 채 데스크탑을 클릭해 위젯 편집을 선택하고, Whoships를 검색해 위젯을 데스크탑으로 드래그하세요. 각 위젯은 나를 기다리는 리뷰나 CI 상태 같은 워처 하나를 보여 주며 알아서 업데이트됩니다.</p>

## 단계별 안내

1. **Whoships 설치.** [다운로드](/download)하고(macOS 26 이상), 디스크 이미지를 열어 Whoships를 응용 프로그램 폴더로 드래그합니다.
2. **로그인.** Whoships를 열고 **GitHub로 로그인**을 클릭하세요. 먼저 가상의 조직으로 설정해 보고 싶다면 **샘플 데이터로 체험**을 선택합니다.
3. 지켜볼 **조직을 선택**합니다.
4. **위젯 추가.** Control 키를 누른 채 데스크탑의 빈 곳을 클릭하고 **위젯 편집**을 선택합니다. **Whoships**를 검색해 원하는 크기를 데스크탑으로 드래그합니다.
5. **표시할 내용 선택.** Control 키를 누른 채 위젯을 클릭하고 **“Whoships” 편집**을 선택합니다. 워처를 고르거나, 가장 심각한 항목이 있는 워처를 따라가는 **가장 긴급**을 고르세요.
6. **최신 상태 유지.** 설정 › 일반 › **로그인 시 열기**를 켜세요. 위젯은 Whoships가 새로 고칠 때 업데이트됩니다.

## 워처에 맞는 크기는?

<div class="table">

| 크기 | 적합한 용도 |
|---|---|
| 작은 크기 | 한눈에 보는 숫자 하나: 나를 기다리는 PR 수, CI 성공률 |
| 중간 크기 | 목록의 위쪽 몇 행과 주요 숫자 |
| 큰 크기 | 전체 목록: 이유와 칩이 붙은 최대 6행 |
| 특대 크기 | 나를 기다리는 일과 주의처럼 두 워처를 나란히 |

</div>

## 효과적인 배치 세 가지

**개발자라면.** 큰 크기의 [나를 기다리는 일](/ko/watchers/pull-requests-waiting-for-my-review/) 위젯과 중간 크기의 [내가 기다리는 일](/ko/watchers/my-pull-requests-waiting-on-review/) 위젯. 앱을 오가지 않고도 해야 할 리뷰와 기다리는 사람을 확인할 수 있습니다.

**팀 리드나 스태프 엔지니어라면.** 나를 기다리는 일과 [주의](/ko/watchers/red-ci-force-pushes/)를 담은 특대 위젯, 그리고 중간 크기의 [흐름 상태](/ko/watchers/pull-request-cycle-time/). 내 할 일, 불이 난 곳, 리뷰가 막힌 곳을 모두 볼 수 있습니다.

**CTO나 엔지니어링 매니저라면.** [딜리버리(DORA)](/ko/watchers/dora-metrics/), [보안](/ko/watchers/security-alerts/), [CI 상태](/ko/watchers/github-actions-failures/)의 중간 크기 위젯과 작은 크기의 **가장 긴급**. 또는 위젯 대신 [데스크탑 대시보드](/ko/github-dashboard-mac/)를 켜면 윈도우 뒤에 모든 카드가 한꺼번에 표시됩니다.

## 위젯 사용하기

- 행을 클릭하면 해당 풀 리퀘스트, 실행 또는 알림이 GitHub에서 열립니다.
- 오른쪽 위의 둥근 버튼은 위젯을 다음 워처로 바꿉니다.
- 종 버튼은 항목을 하루 동안 스누즈합니다.

[Mac용 GitHub 위젯](/ko/github-widgets-mac/)에 대해 더 알아보세요.
