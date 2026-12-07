# 다섯 해 · 5년 일기

육아 다이어리(율이 재이)는 `yuljae/` 폴더에 있습니다: https://eseraice.github.io/daesot-hae/yuljae/

영어판(Five Years)은 `en/` 폴더에 있습니다: https://eseraice.github.io/daesot-hae/en/

같은 날짜를 다섯 해 동안 기록하는 5년 일기 앱(PWA)입니다.

- 휴대폰에 앱으로 설치되고, 인터넷 없이도 열리고 저장됩니다.
- 일기 글, 사진, 동영상, 문서는 모두 **휴대폰 안(브라우저 저장소)** 에만 저장됩니다. 이 저장소(GitHub)에는 앱 코드만 있고 일기는 올라가지 않습니다.
- ‘기록’ 탭의 **백업 파일 만들기**로 ZIP 파일을 만들어 구글 드라이브에 보관하세요. 같은 탭의 **백업에서 복원**으로 되살릴 수 있습니다.

## 올리는 방법 (GitHub Pages, 무료)
1. GitHub에서 새 저장소를 **Public**으로 만듭니다 (예: `daseot-hae`).
2. 이 폴더의 파일을 모두 저장소 맨 위에 올립니다.
3. 저장소 **Settings → Pages → Branch: main / (root) → Save**.
4. 1~2분 뒤 `https://<아이디>.github.io/daseot-hae/` 주소가 생깁니다.

## 휴대폰에 설치
- 안드로이드: Chrome으로 위 주소를 열고 앱 안의 **설치** 버튼, 또는 메뉴 → **앱 설치**.
- 아이폰: Safari로 열고 공유 → **홈 화면에 추가**.

## 앱을 고친 뒤
`sw.js`의 `VERSION` 값을 올려야 설치된 앱이 새 버전을 받습니다.

## 파일
- `index.html` 앱 전체 · `sw.js` 오프라인 동작 · `manifest.webmanifest` 앱 이름·아이콘
- `gowun-batang-700.woff2` 제목용 고운바탕 글꼴 일부 (SIL Open Font License)
