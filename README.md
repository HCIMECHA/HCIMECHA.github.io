# Eunho Kim 홈페이지: 편집과 배포 가이드

빌드 도구가 필요 없는 **정적 사이트**입니다. 폴더를 그대로 올리면 동작하고, 내용은 `content.js` 한 파일에서 고칩니다.

## 1. 폴더 구조

```
eunho-homepage/
├─ index.html        페이지 뼈대, 제목·설명(공유 미리보기) 설정
├─ content.js        ★ 내용 전부 (링크, 논문, 프로젝트, 활동, 뉴스…) ← 거의 여기만 고치면 됩니다
├─ style.css         디자인 (초록·은색 테마)
├─ app.js            홈 화면을 그리는 코드
├─ common.js         홈과 프로젝트 페이지가 같이 쓰는 코드
├─ project.js        프로젝트 페이지를 그리는 코드
├─ projects/         프로젝트별 페이지 (clover-handover.html …)
├─ new-project.sh    새 프로젝트 페이지 만들기: ./new-project.sh <id>
├─ stage.js          위쪽 픽셀 아트 장면 (로봇 팔과 손이 클로버를 주고받는 애니메이션)
├─ hunt.js           클로버 찾기 게임 (클로버를 처음 눌렀을 때만 불러옴)
├─ templates/        프로젝트 페이지 템플릿 (project-page.html, project-template.js)과 설명(README.md)
└─ assets/
   ├─ photo.jpg      프로필 사진
   ├─ cv.pdf         CV (왼쪽 카드의 CV 아이콘이 이 파일을 엽니다)
   ├─ pubs/          논문 대표 이미지
   ├─ projects/      프로젝트 이미지 (프로젝트별 하위 폴더 추천)
   │  └─ clover-handover/   "Clover Handover" 세계관 아카이브용 이미지
   ├─ pdf/           논문 PDF
   ├─ activities/    Extra 섹션 사진
   └─ dino/          게임 캐릭터 그림 (cold, warm, hot, caught, blush)
```

## 2. 내 컴퓨터에서 미리보기

폴더 안에서 터미널을 열고:

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000` 을 열면 됩니다. 파일을 저장하고 새로고침하면 바로 반영됩니다.

## 3. 채워 넣을 것 체크리스트

`content.js` 에서 `""` (빈 문자열)인 링크는 **회색 점선 버튼**으로 보입니다. 주소를 넣으면 자동으로 눌리는 버튼이 됩니다.

- [ ] **프로필**: `PROFILE.sites` 의 `linkedin`, `blog`, `advisorUrl`(지도교수 페이지). GitHub 는 CV 에 있던 `ho942` 를 넣어 두었습니다.
- [ ] **프로필 사진**: `assets/photo.jpg` 를 덮어쓰기. 지금은 이전 사이트 화면에서 잘라낸 저해상도입니다. 세로 3:4, 600×800 이상을 권장합니다.
- [ ] **CV**: `assets/cv.pdf` 를 최신 파일로 덮어쓰기 (지금은 `Kim_CV_Nov2026.pdf`)
- [ ] **논문 6건** (`PUBS`): `ext.url`(DOI 또는 학회 페이지), `pdf`, `img`(대표 이미지), 필요하면 `project` 연결
- [ ] **프로젝트 8개** (`PROJECTS`): `img`, `summary`, `period`, `members`, `gallery`, `video`
- [ ] **Extra 사진** (`assets/activities/`): 지금은 이전 사이트 화면 캡처라 해상도가 낮습니다. **같은 파일명으로 원본을 덮어쓰면** 됩니다.
- [ ] **News** (`NEWS`)
- [ ] **공유 미리보기** (`index.html`): `description` 과 `og:image`

> 논문 `project` 연결(J.1·C.1 → kinesthetic-feedback, P.1·P.2 → helptic, P.3 → tailtail)은 추정입니다. 틀린 곳은 고쳐 주세요.

## 4. 이미지 준비 팁

| 용도 | 위치 예시 | 권장 크기 |
|---|---|---|
| 논문 대표 이미지 | `assets/pubs/vibgrasp.jpg` | 가로 400~600px, 10:7 비율 |
| 프로젝트 대표 이미지 | `assets/projects/helptic/cover.jpg` | 1280×640 (2:1) |
| 프로젝트 갤러리 | `assets/projects/helptic/1.jpg` … | 가로 1200px 이내 |
| 프로필 | `assets/photo.jpg` | 600×800 |

- 파일명은 **영문 소문자, 숫자, 하이픈**만 쓰세요 (공백·한글·대문자는 서버에 따라 경로 오류가 납니다).
- 한 장당 300KB 이하를 권장합니다. 비율이 달라도 칸에 맞게 **가운데 기준으로 잘려서** 보입니다.

## 5. 내용을 고치는 방법

### 논문 하나 채우기

```js
{ id: "J.1", group: "journal", img: "assets/pubs/vibgrasp.jpg",
  title: "VibGrasp: …",
  authors: ["Hojeong Lee", "Eunho Kim", "Rachel Kim", "Sang Ho Yoon"],
  venue: "IEEE Transactions on Haptics, 2026",
  role: "Designed the embedded actuator control for the lightweight exo-glove.",
  ext: { label: "DOI", url: "https://doi.org/10.xxxx/xxxxx" },   // DOI 가 없으면 label 을 "Conference page" 로
  project: "kinesthetic-feedback",
  pdf: "assets/pdf/vibgrasp.pdf" },
```

### 프로젝트 하나 채우기

> **프로젝트 페이지 전용 안내는 [`templates/README.md`](templates/README.md)**, 복사해서 쓰는 틀은 [`templates/project-template.js`](templates/project-template.js) 입니다. State(어떤 과정에서 했는지), Overview(주제·키워드·개요), 주제 범주·기술 스택, 대표 그림, 영상(페이지 안에서 재생), 세부 사진+설명(`details`) 칸이 있습니다. 아래는 최소 예시입니다.

```js
{ id: "helptic", tag: "Research project", title: "Helptic",
  period: "2025", members: "Eunho Kim, Murad Eynizada, Choo Sheriel Shannon",
  summary: ["첫 문단", "둘째 문단"],           // 문자열 하나도 가능
  img: "assets/projects/helptic/cover.jpg",
  gallery: [{ src: "assets/projects/helptic/1.jpg", alt: "Force-sensing rig", caption: "선택" }],
  video: "https://www.youtube.com/watch?v=xxxxxxxx",
  legacy: "" },                                // 다 옮겼으면 비워서 "Previous project page" 버튼을 없앱니다
```

`PROJECTS` 배열에 항목을 넣고 `./new-project.sh <id>` 로 **`projects/<id>.html` 페이지**를 만들면 카드와 연결됩니다. 논문과 연결하려면 그 논문의 `project` 에 같은 `id` 를 적습니다.

### 긴 글이 필요한 프로젝트: `sections`

연구 프로젝트 말고 세계관·스토리처럼 구조가 있는 글은 `sections` 에 블록으로 씁니다. 블록 하나는 `title` 과 아래 중 필요한 것만 가집니다.

| 필드 | 모양 | 용도 |
|---|---|---|
| `text` | 문자열 또는 문단 배열 | 일반 글 |
| `steps` | `[["Once upon a time", "…"], …]` | 스토리 스파인처럼 라벨이 붙은 순서 |
| `items` | `["…", …]` | 글머리표 |
| `cards` | `[{ name, role, text, img, pix }]` | 캐릭터 카드 (`pix: true` 면 픽셀 그림을 선명하게) |
| `timeline` | `[{ when, title, text, imgs: [...], pix }]` | 변천사 (그림은 여러 장 가능) |

`Clover Handover` 항목(PROJECTS 맨 끝)이 전부 쓴 예시입니다. 복사해서 다른 프로젝트에 써도 됩니다.

## 6. 게임과 세계관 손보기

- **글자 파도의 문구**: `hunt.js` 안의 `SCRIPT` 배열입니다. 문이 열릴 때 화면 가득 나오는 글자들이 이 문장들이에요. 처음에는 낱자(자음·모음)가 무작위로 깜빡이다가 가운데에서 바깥으로 음절로 맞춰집니다. 지금은 훈민정음 서문 + 직접 쓴 세 줄입니다. 문장을 바꾸거나 줄을 추가해도 되고, 칸 수에 맞춰 자동으로 반복됩니다.

### 클로버로 초대하는 장치 (어디에도 "클릭하세요"라고 쓰지 않았습니다)

| 장치 | 동작 | 고치는 곳 |
|---|---|---|
| 반짝임 | 위쪽 장면의 클로버만 5초마다 별처럼 반짝입니다 (게임의 "아이템 반짝임") | `stage.js` 의 `glint`, 주기는 `t % 5.2` |
| 따뜻해 / 뜨거워 | 마우스가 클로버에 가까워지면 "warm…", 더 가까워지면 "hot!" 과 함께 클로버가 떨립니다 | `app.js` 의 `pointermove` (거리 80·170px) |
| 공룡의 한마디 | 휴대폰처럼 hover 가 없는 기기를 위해, 방문마다 한 번만 "psst… that clover is lucky." 가 뜹니다. 이긴 뒤에는 다시 나오지 않습니다 | `index.html` 의 `#peek`, `app.js` 의 9000(ms) |
| 푸터 한 줄 | "A clover is being passed around up there. Catch it if you can." 링크를 누르면 위로 올라가며 클로버가 강조됩니다 | `index.html` 푸터 |
| 마우스 커서 | 클로버 위에서 게임의 렌즈 모양으로 바뀝니다 | `style.css` 의 `.clover-hit` |

방문자가 이미 클로버에 다가갔거나 게임을 해 봤다면 공룡은 말을 걸지 않습니다. 말하는 장치를 모두 끄고 싶으면 `index.html` 에서 `#peek` 버튼과 푸터 문장을 지우면 됩니다.

- **게임 속 대사**: `hunt.js` 에서 `say.textContent =` 로 검색하면 나옵니다.
- **캐릭터 그림**: `assets/dino/` 의 파일을 같은 이름으로 교체 (`cold` 졸림, `warm` 미소, `hot` 놀람, `caught` 잡았을 때, `blush` 돌아왔을 때).
- **돌아왔을 때 안내의 링크**: `app.js` 의 `projById("clover-handover")` 가 가리키는 프로젝트가 있으면, 게임을 마치고 돌아왔을 때 "Where does this clover come from?" 링크가 같이 뜹니다. 그 프로젝트를 지우면 링크도 없어집니다.
- **게임 중 위쪽 장면**: 게임을 여는 동안 로봇과 손은 클로버 없이 멈춰 기다리고, 돌아오면 클로버가 다시 나타나며 반짝입니다 (이야기상 "클로버가 풀밭으로 떨어졌다가 돌아온다").

## 7. 배포하기

### A. GitHub Pages (추천: 무료, 커밋하면 자동 반영)

CV 에 적힌 GitHub 계정 `ho942` 기준 예시입니다. 저장소 이름을 `ho942.github.io` 로 만들면 주소가 `https://ho942.github.io` 가 됩니다.

1. GitHub 에서 새 저장소 `ho942.github.io` 를 만듭니다 (Public).
2. 이 폴더 안에서:
   ```bash
   git init
   git add .
   git commit -m "Initial homepage"
   git branch -M main
   git remote add origin https://github.com/ho942/ho942.github.io.git
   git push -u origin main
   ```
3. 저장소의 **Settings → Pages** 에서 배포 소스를 `main` 브랜치, 폴더는 `/ (root)` 로 지정합니다. 1~몇 분 뒤 접속됩니다.
4. 이후 수정은 `git add . && git commit -m "update" && git push` 만 하면 됩니다.

(`.nojekyll` 파일이 들어 있어 GitHub 가 파일을 가공하지 않습니다. 메뉴 이름은 바뀔 수 있으니 막히면 공식 문서를 확인하세요.)

### B. Netlify / Cloudflare Pages

둘 다 **폴더를 끌어다 놓는 업로드 방식**이 있습니다. 새 사이트를 만들 때 이 폴더를 올리면 임시 주소가 생기고, 나중에 도메인을 연결할 수 있습니다. 화면 구성은 서비스 쪽에서 바뀔 수 있으니 각 서비스의 안내를 따라 주세요.

### C. 학교·연구실 웹 공간

개인 웹 공간(`public_html` 같은)을 제공한다면 **폴더 안의 파일 전체를 그대로 업로드**하면 됩니다. 제공 여부와 방법은 학교 IT 지원에 문의하세요. 하위 경로(`/~id/`)에 올려도 모든 경로가 상대 경로라 동작합니다.

### 도메인 연결

개인 도메인은 도메인 업체에서 구매한 뒤, 위 서비스의 "Custom domain" 안내대로 DNS 를 설정합니다 (절차는 서비스마다 다릅니다).

## 8. 배포 전 최종 점검

- [ ] 빈 링크(회색 점선 버튼)가 남아 있어도 괜찮은지
- [ ] `index.html` 의 `<title>` 과 `description`
- [ ] 이메일 표기 (스팸 수집이 걱정되면 이미지나 `[at]` 표기로)
- [ ] 언론 기사·방송 캡처 이미지(Extra)의 **게시 허락** 여부 (저작권)
- [ ] 휴대폰에서 열어 보기: 메뉴, 클로버 게임, 프로젝트 페이지
- [ ] 다크 모드로 보기 (기기 설정을 따라갑니다)

## 9. 알아두기

- **프로젝트마다 별도 페이지** `projects/<id>.html` 이 있습니다. 예전 주소 `#p-id` 로 들어오면 새 페이지로 넘어갑니다.
- **게임**은 위쪽 장면에서 클로버를 눌렀을 때만 `hunt.js` 와 Google Fonts 를 불러옵니다.
- **폰트**는 Google Fonts 를 사용합니다. 외부 요청을 피하려면 직접 호스팅하도록 바꿀 수 있습니다.
- 이미지를 바꿨는데 그대로 보이면 **강력 새로고침**(Ctrl+Shift+R, Mac 은 Cmd+Shift+R) 해 보세요.
- 글자 파도에 쓰인 훈민정음 서문은 15세기 문헌이라 저작권 문제가 없습니다. 현대어 풀이와 직접 쓴 세 줄은 이 사이트의 글입니다.

## 10. 문제 해결

| 증상 | 확인할 것 |
|---|---|
| 이미지가 안 뜸 | 파일명 대소문자·확장자, `content.js` 의 경로, 한글·공백 파일명 |
| 고친 뒤 화면이 비거나 깨짐 | 브라우저가 예전 `.js` 를 기억하는 경우입니다. 강력 새로고침(Ctrl+Shift+R). `.js`/`.css` 를 크게 바꿨다면 `index.html` 과 `projects/*.html`(그리고 `templates/project-page.html`)의 `?v=20261122` 숫자를 한꺼번에 올려 주면 방문자 쪽 캐시도 갱신됩니다 |
| 빈 화면 | `content.js` 에 쉼표·따옴표 오류가 있는지 (개발자 도구 Console 의 첫 오류 메시지) |
| 프로젝트 카드가 안 열림 | `id` 가 영문 소문자·숫자·하이픈인지, 중복 `id` 가 없는지 |
| 게임이 안 열림 | `hunt.js` 와 `assets/dino/` 가 올라갔는지, 광고 차단 확장이 스크립트를 막는지 |
| 글자 파도의 한글이 네모로 보임 | 기기에 한글 글꼴이 없는 경우입니다 (일반적인 PC·휴대폰에서는 문제없음) |
| GitHub Pages 에서 404 | 저장소가 Public 인지, Pages 설정이 `main` / root 인지, `index.html` 이 맨 위 폴더에 있는지 |
