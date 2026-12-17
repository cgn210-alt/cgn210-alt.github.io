# 앱 모음 (허브 페이지)

주소: https://cgn210-alt.github.io/ (저장소를 만든 뒤부터 열림)

- CGN 사내 앱과 중종로공동체 앱 링크를 분류별로 모아 둔 페이지입니다.
- 마스터 계정(cgn210@cgnmail.net)으로 구글 로그인해야 목록이 보입니다. 다른 계정이나 로그인 전에는 목록이 보이지 않습니다. 앱 목록은 공개 파일에 두지 않고 Firebase에만 저장합니다(각 앱 주소 자체는 여전히 누구나 열 수 있음). 구역은 CGN 사내 · 중종로공동체 · 개인 세 개이며, 개인 구역에는 결혼식 하객 접수와 하객 접수 관리자만 넣습니다(둘 다 허용 계정 로그인, 가계부는 넣지 않음). 다른 앱의 관리자 화면 링크는 관리자 페이지에서 필요할 때 추가합니다. 앱 모음 관리자 페이지만 화면 맨 아래 "관리자" 링크로 들어갑니다(마스터 계정만 고칠 수 있음).
- 새 앱은 관리자 페이지 https://cgn210-alt.github.io/admin.html 에서 추가합니다(회사 구글 계정 cgn210@cgnmail.net 로그인). 저장하면 앱 모음에 바로 반영됩니다.

## 파일

| 파일 | 내용 |
|---|---|
| index.html | 앱 모음 화면, 휴대폰 홈 화면 추가 안내 |
| admin.html | 관리자 페이지(앱 추가·수정·삭제·순서·묶음) |
| updated.js | 모든 앱 공통 "최종 수정 일시" 표시 스크립트(사이트를 올린 시각과 관리자 저장 시각 중 최근) |
| apps-data.js | 기본 구역 틀(앱 목록 없음)과 목록을 그리는 함수 |
| firebase-config.js | Firebase 설정값, 마스터 계정 |
| database.rules.json | Firebase 데이터베이스 규칙(콘솔에 붙여 넣는 원본) |
| manifest.webmanifest, icon-*.png, apple-touch-icon.png, favicon.png | 홈 화면 아이콘 |

데이터: 앱 모음 전용 Firebase 프로젝트의 Realtime Database `hub/apps` — 읽기·쓰기 모두 마스터만.

## 관리자 페이지 처음 설정(한 번만)

1. https://console.firebase.google.com 에서 회사 구글 계정으로 **프로젝트 추가** (예: 이름 `cgn-hub`, 애널리틱스는 꺼도 됨).
2. **빌드 › Realtime Database › 데이터베이스 만들기**: 위치는 싱가포르(asia-southeast1), **잠금 모드**로 시작.
3. 같은 화면 **규칙** 탭에 `database.rules.json` 내용을 그대로 붙여 넣고 **게시**.
4. **빌드 › Authentication › 시작하기 › 로그인 방법**에서 **Google** 사용 설정(지원 이메일은 회사 계정).
5. Authentication **설정 › 승인된 도메인**에 `cgn210-alt.github.io` 추가.
6. **프로젝트 설정(톱니바퀴) › 내 앱 › 웹(</>)** 으로 앱 등록(호스팅 체크 안 함) → 나오는 `firebaseConfig` 값을 `firebase-config.js`에 붙여 넣기.
7. `사이트-올리기.bat` 실행 → 1~2분 뒤 admin.html에서 로그인하고 **저장**을 한 번 누르면 그때부터 Firebase 목록이 쓰입니다.
