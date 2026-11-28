# 링크와 이미지 추가하는 법

홈페이지 내용은 **`content.js` 한 파일**에 모여 있습니다. 링크와 이미지도 여기에 주소나 파일 경로를 적으면 됩니다.
고친 뒤에는 브라우저에서 새로고침(캐시가 남아 있으면 `Ctrl+Shift+R`)해서 확인하세요.

```bash
# 내 컴퓨터에서 미리보기 (홈페이지 폴더에서)
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

---

## 1. 기본 규칙

- 값은 항상 **큰따옴표 `"..."`** 안에 넣습니다.
- 항목 사이에는 **쉼표 `,`** 가 필요합니다. 쉼표나 따옴표가 하나라도 빠지면 페이지 전체가 비어 보입니다. 그럴 땐 방금 고친 줄부터 확인하세요.
- 링크가 `""`(빈 문자열)이면 회색 버튼(아직 없음)으로 보이고, 주소를 넣으면 눌리는 버튼이 됩니다.
- 바깥 사이트 주소는 `https://` 로 시작해야 합니다.
- 이미지와 PDF 경로는 홈페이지 폴더 기준 **상대 경로**로 적습니다. 예: `"assets/pubs/vibgrasp.jpg"` (앞에 `/` 붙이지 않기)
- 파일 이름은 **영문 소문자, 숫자, 하이픈**만 쓰세요. 공백이나 한글은 서버에 따라 깨집니다. 대소문자도 구분합니다 (`Cover.JPG` ≠ `cover.jpg`).

---

## 2. 링크 넣는 곳

### 프로필 (`PROFILE`)

```js
const PROFILE = {
  email: "...",
  advisorUrl: "https://hcitech.org/",        // 소개글의 지도교수 이름에 걸리는 링크
  sites: {
    github: "https://github.com/...",        // 위쪽 아이콘 버튼들
    linkedin: "https://www.linkedin.com/in/...",
    blog: "https://...",
    cv: "assets/cv.pdf"                      // 바깥 주소 또는 폴더 안의 파일
  }
};
```

### 논문 (`PUBS`)

```js
{ id: "J.1", ...,
  ext: { label: "DOI", url: "https://ieeexplore.ieee.org/abstract/document/11488477" },
  project: "kinesthetic-feedback",           // PROJECTS 의 id → "Project page" 버튼
  pdf: "assets/pdf/vibgrasp.pdf" }           // 또는 바깥 PDF 주소
```

- `ext.label` 은 버튼에 보이는 글자입니다. 상황에 맞게 `"DOI"`, `"arXiv"`, `"Conference page"` 등으로 바꾸면 됩니다.

### 학력·경력·서비스 (`EDUCATION`, `EXPERIENCE`, `SERVICE`)

`url` 을 넣으면 **제목이 링크**가 됩니다 (새 탭으로 열림). 없으면 그냥 글자입니다.

```js
{ when: "2025", title: "HCI@KAIST 2025 Committee", note: "...",
  url: "https://hci.kaist.ac.kr/pre-uist-2025-workshop-kaist/" }
```

### 수상 (`AWARDS`)

```js
{ id: "A3", when: "Jun 2025", title: "...", prize: "...", note: "...",
  url: "https://...",                        // 제목 링크 (대회·기사 페이지)
  project: "helptic",                        // 설명 뒤에 "Project page" 링크
  video: "https://www.youtube.com/..." }     // 설명 뒤에 "Video" 링크
```

### 프로젝트 (`PROJECTS`)

```js
{ id: "helptic", ...,
  video: "https://www.youtube.com/...",      // 상세 페이지에 "Video" 버튼
  legacy: "https://sites.google.com/..." }   // 예전 Google Sites 페이지 (다 옮기면 "" 로)
```

### 활동 (`ACTIVITIES`)

```js
{ role: "Featured", title: "...", org: "...", year: "2022",
  url: "https://...",                        // 제목이 기사 링크가 됩니다
  shots: [ ... ] }
```

---

## 3. 이미지 넣는 법

### 순서

1. 이미지를 알맞은 `assets/` 하위 폴더에 복사합니다 (폴더가 없으면 만드세요).
2. `content.js` 의 해당 항목에 경로를 적습니다.
3. 새로고침해서 확인합니다.

### 어디에, 어떤 크기로

| 용도 | 넣을 곳 | content.js 필드 | 권장 크기 |
|---|---|---|---|
| 프로필 사진 | `assets/photo.jpg` (덮어쓰기) | 없음 (자동) | 600×800, 세로 3:4 |
| 논문 대표 이미지 | `assets/pubs/` | `PUBS` 의 `img` | 가로 400~600px, 10:7 |
| 논문 PDF | `assets/pdf/` | `PUBS` 의 `pdf` | |
| 프로젝트 대표 이미지 | `assets/projects/<id>/cover.jpg` | `PROJECTS` 의 `img` | 1280×640 (2:1) |
| 프로젝트 추가 사진 | `assets/projects/<id>/1.jpg` … | `PROJECTS` 의 `gallery` | 가로 1200px 이내 |
| 활동 사진 | `assets/activities/` | `ACTIVITIES` 의 `shots` | 가로 1200px 이내 |
| CV | `assets/cv.pdf` (덮어쓰기) | `PROFILE.sites.cv` | |

- 한 장에 **300KB 이하**를 권장합니다. 형식은 `jpg`(사진), `png`(그림, 투명 배경), `webp`(둘 다, 가장 가벼움) 모두 됩니다.
- 비율이 달라도 칸에 맞게 **가운데 기준으로 잘려서** 보입니다.

### 예시

**논문 이미지**

```js
{ id: "J.1", group: "journal", img: "assets/pubs/vibgrasp.jpg", ... }
```

**프로젝트 대표 이미지 + 갤러리**

```js
{ id: "helptic", ...,
  img: "assets/projects/helptic/cover.jpg",
  gallery: [
    { src: "assets/projects/helptic/1.jpg", alt: "Force-sensing CPR rig", caption: "Demo at WHC 2025" },
    { src: "assets/projects/helptic/2.jpg", alt: "AR view of the training scene" }
  ] }
```

- `alt` 는 이미지가 안 보일 때나 화면 낭독기가 읽는 설명입니다. 짧게라도 꼭 적어 주세요.
- `caption` 은 사진 아래 보이는 글로, 없어도 됩니다.

**활동 사진** (`shots` 는 `[경로, 설명, 맞춤방식, 기준위치]` 묶음의 목록)

```js
shots: [
  ["assets/activities/stage.jpg", "Stage lit in purple"],              // 칸에 꽉 차게 (잘릴 수 있음)
  ["assets/activities/poster.jpg", "Event poster", "contain"],         // 잘리지 않게 전체 보이기
  ["assets/activities/portrait.jpg", "Portrait", "", "top"]            // 위쪽 기준으로 자르기 (얼굴 잘림 방지)
]
```

---

## 4. 잘 안 될 때

| 증상 | 확인할 것 |
|---|---|
| 페이지가 통째로 비어 있음 | `content.js` 의 쉼표·따옴표·괄호. 브라우저에서 `F12` → Console 에 빨간 줄과 줄 번호가 나옵니다 |
| 이미지 자리가 빈 칸 | 경로 오타, 대소문자, 확장자(`.jpg` vs `.jpeg`), 파일이 실제로 그 폴더에 있는지 |
| 버튼이 회색 그대로 | `url` 이 `""` 인지, 필드 이름 오타(`url` / `pdf` / `video`) |
| 고쳤는데 그대로 | 강력 새로고침 `Ctrl+Shift+R`. 배포한 사이트는 반영까지 1~2분 걸릴 수 있습니다 |
| 파일을 직접 열면(`file://`) 안 보임 | 위의 `python3 -m http.server` 로 열어 보세요 |
