# 프로젝트 페이지 만들기

프로젝트마다 **별도의 HTML 페이지** `projects/<id>.html` 이 있습니다 (예: `projects/clover-handover.html`).
HTML 은 모든 프로젝트가 같은 껍데기이고, **내용은 `content.js` 의 `PROJECTS` 에** 씁니다. 홈의 카드, 논문의 "Project page" 버튼, 수상 항목의 링크가 모두 이 페이지로 연결됩니다.

```
templates/
├─ project-page.html     프로젝트 HTML 껍데기 (projects/<id>.html 의 원본)
├─ project-template.js   content.js 에 붙여 넣는 내용 틀
└─ README.md             이 문서
projects/
├─ clover-handover.html  ← 실제 프로젝트 페이지들
├─ helptic.html
└─ …
new-project.sh           페이지 + 이미지 폴더를 만들어 주는 스크립트
common.js / project.js   페이지를 그리는 코드 (고칠 일 없음)
```

## 1. 3단계로 만들기

1. **페이지 만들기**: 홈페이지 폴더에서
   ```bash
   ./new-project.sh my-project
   ```
   → `projects/my-project.html` 과 이미지 폴더 `assets/projects/my-project/` 가 생깁니다.
   (스크립트를 못 쓰면 `templates/project-page.html` 을 `projects/my-project.html` 로 복사하고, 파일 안의 `__ID__` 를 `my-project` 로 바꾸면 같습니다.)
2. **내용 틀 복사**: [`project-template.js`](project-template.js) 의 `{ … },` 블록 전체를 `content.js` 의 `PROJECTS = [ … ]` 안에 붙여 넣고 `id` 를 `"my-project"` 로 바꾸기
3. **채우기**: 모르는 칸은 `""` 나 `[]` 로 두면 됩니다. **비어 있는 칸은 페이지에 그려지지 않습니다.**

미리보기: 홈페이지 폴더에서 `python3 -m http.server 8000` → `http://localhost:8000/projects/my-project.html`

> id 를 바꾸거나 프로젝트를 지울 때는 `projects/<id>.html` 파일도 같이 이름을 바꾸거나 지우세요.
> `./new-project.sh` 를 인자 없이 실행하면 `content.js` 에 있는데 HTML 이 없는 프로젝트의 페이지만 한꺼번에 만듭니다 (이미 있는 파일은 건드리지 않음).
> 예전 주소 `index.html#p-<id>` 로 들어오면 새 페이지로 자동으로 넘어갑니다.

> `PROJECTS` 안의 순서가 카드 순서이자, 페이지 아래 "Previous / Next project" 순서입니다.

## 2. 페이지 구성 (위에서 아래 순서)

`assets/projects/layout/Pasted image.png` (Helptic 예전 페이지)의 구성을 따릅니다.

| # | 화면 | 필드 | 예시 |
|---|---|---|---|
| 1 | 제목, 라벨, 기간 | `title`, `tag`, `period` | `"Helptic"`, `"Research project"`, `"2025 Spring"` |
| 2 | **State** (어떤 과정에서 한 건지) | `state` | This project was part of Lecture **GCT722 …**. |
| 3 | 버튼 줄 | `links`, `legacy` | GitHub, Paper, Previous project page |
| 4 | **Overview**: 한 줄 주제 | `topic` | # VR CPR Training Enhanced by … |
| 5 | Overview: 키워드 | `keywords` | # Haptics, Virtual Reality, … |
| 6 | Overview: 개요(abstract) | `summary` | 문단 1~3개 |
| 7 | **주제 범주 / 기술 스택 / 역할 / 기간 / 팀** 표 | `category`, `stack`, `role`, `period`, `members` | 칩 모양으로 표시 |
| 8 | **대표 그림** + 캡션 | `img`, `imgCaption` | 시스템 개요 그림 |
| 9 | **Video** | `video`, `videoCaption` | YouTube 주소 |
| 10 | **Details**: 세부 사진 + 설명 | `details`, `detailsTitle` | 아래 참고 |
| 11 | 긴 글 블록 | `sections` | 스토리, 캐릭터, 타임라인 등 |
| 12 | Gallery | `gallery` | 남는 사진들 |
| 13 | 관련 논문 / 수상 | (자동) | `PUBS`·`AWARDS` 의 `project` 가 이 `id` 인 항목 |

## 3. 필드 자세히

### `state`: 어떤 과정에서 한 프로젝트인지

```js
// 문장 + 굵은 링크 → "This project was part of Lecture GCT722 Spring 2025 … ."
state: { text: "This project was part of Lecture", name: "GCT722 Spring 2025 Interactive Haptic Technologies", url: "https://…" },

// 그냥 한 문장
state: "Undergraduate research at Nano Transducers Laboratory, Yonsei University.",
```

`url` 을 비우면 굵은 글자만 나옵니다. `#`으로 시작하는 주소(사이트 안 링크)는 같은 탭에서, 나머지는 새 탭에서 열립니다.

자주 쓸 만한 문장:
- `"This project was part of Lecture"` + 과목명
- `"This project was conducted at"` + 연구실 이름
- `"This project won"` + 대회 이름
- `"Personal project."`

### Overview: `topic`, `keywords`, `summary`

```js
topic: "VR CPR Training Enhanced by Haptic Retargeting and Vision-Based Hand Posture Classification",
keywords: ["Haptics", "Virtual Reality", "CPR Training", "Posture Classification"],
summary: ["문제와 동기.", "무엇을 만들었고 무엇을 알게 됐는지."],
```

`summary` 의 **첫 문단**은 Projects 섹션의 카드에도 쓰입니다. 첫 문단은 2~3문장으로 짧게 쓰는 것을 권장합니다.

### `category`, `stack`, `role`

```js
category: ["Haptics", "VR"],                       // 주제 범주
stack: ["Unity", "C#", "Python", "Arduino"],       // 주요 기술 스택
role: "Designed the haptic device and wrote the Unity interaction.",
```

### `img`: 대표 그림

- 카드 썸네일(16:10으로 잘림)과 상세 페이지 큰 그림에 같이 쓰입니다.
- 상세 페이지에서는 **잘리지 않고 원래 비율 그대로** 나옵니다. 개요 다이어그램처럼 가로로 긴 그림도 괜찮습니다.
- 권장: 가로 1600px 이내, 500KB 이하.

### `video`

| 넣는 값 | 결과 |
|---|---|
| `https://www.youtube.com/watch?v=ID`, `https://youtu.be/ID`, `…/shorts/ID` | 페이지 안에서 재생 (youtube-nocookie) |
| `https://vimeo.com/123456` | 페이지 안에서 재생 |
| `assets/projects/<id>/demo.mp4` | `<video>` 플레이어 (용량이 크면 YouTube 를 권장) |
| 그 밖의 주소 (Google Drive 등) | "Video" 버튼 |

### `details`: 세부 사진 + 설명

블록 하나가 "사진 + 글" 한 줄입니다. 기본은 **사진 왼쪽, 글 오른쪽**이고 다음 블록은 반대로 번갈아 배치됩니다. 휴대폰에서는 위아래로 쌓입니다.

| 필드 | 설명 |
|---|---|
| `title` | 소제목 |
| `text` | 문자열 또는 문단 배열 |
| `items` | 글머리표 배열 |
| `img` | 사진 한 장 (`.mp4`/`.webm` 이면 자동 반복 재생되는 짧은 영상) |
| `imgs` | 여러 장 (나란히 배치) |
| `caption` | 사진 아래 캡션 |
| `alt` | 사진 설명 (화면 낭독기용, 없으면 `title` 사용) |
| `layout: "wide"` | 사진을 전체 폭으로, 글은 아래에 |
| `pix: true` | 픽셀 아트를 흐리지 않고 선명하게 |

```js
detailsTitle: "System",            // 소제목 "Details" 를 바꾸고 싶을 때
details: [
  { title: "Haptic Retargeting", text: "…", img: "assets/projects/helptic/retargeting.jpg", caption: "…" },
  { title: "Vibration", text: "…", img: "assets/projects/helptic/vibration.png" },
  { title: "Hand posture recognition", text: "…", img: "assets/projects/helptic/posture.mp4", layout: "wide" }
],
```

사진 없이 `title` + `text` 만 넣으면 글만 전체 폭으로 나옵니다.

### `sections`: 긴 글 블록

스토리·세계관처럼 구조가 있는 글에 씁니다. 블록마다 `title` 과 `text`, `steps`, `items`, `cards`, `timeline` 중 필요한 것을 넣습니다. 형식은 메인 [README.md](../README.md) 의 "긴 글이 필요한 프로젝트" 표를 보세요. `clover-handover` 가 전부 쓴 예시입니다.

### 그 밖에

```js
links: [ { label: "GitHub", url: "https://github.com/…" }, { label: "Paper", url: "" } ],  // url 이 비면 회색 점선 버튼
gallery: [ { src: "assets/projects/<id>/1.jpg", alt: "…", caption: "…" } ],
legacy: "https://sites.google.com/…",   // 예전 페이지. 다 옮겼으면 "" 로
```

논문·수상과 연결하려면 `content.js` 의 `PUBS` / `AWARDS` 항목에 `project: "<id>"` 를 적습니다. 그러면 프로젝트 페이지 아래에 자동으로 나오고, 논문 쪽에는 "Project page" 버튼이 생깁니다.

## 4. 예시

- **`clover-handover`**: state(문장형), topic, keywords, category, stack, role, 대표 그림, details 3개, sections 전부 사용
- **`helptic`**: 예전 페이지(`assets/projects/layout`)에서 옮긴 state, topic, keywords 만 채워 둔 상태. `img`, `video`, `stack`, `summary`, `details` 를 채우면 완성됩니다.

## 5. 이미지 폴더 예시

```
assets/projects/helptic/
├─ cover.jpg          대표 그림 (img)
├─ retargeting.jpg    details
├─ vibration.png      details
└─ posture.mp4        details (짧은 영상, 수 MB 이내)
```

파일명은 **영문 소문자·숫자·하이픈**만 쓰세요.

## 6. 문제 해결

| 증상 | 확인할 것 |
|---|---|
| 페이지 전체가 빔 | 붙여 넣은 블록 끝의 쉼표 `},`, 따옴표 짝 (브라우저 개발자 도구 Console 의 첫 오류) |
| 영상이 안 나옴 | YouTube 영상이 "퍼가기 허용"인지, 비공개가 아닌지 (일부 공개는 OK) |
| 사진이 안 나옴 | 경로 대소문자, 앞에 `/` 를 붙이지 않았는지. 경로는 프로젝트 페이지에서도 `assets/…` 그대로 씁니다 (`../` 는 자동으로 붙음) |
| "Project not found" | `projects/<id>.html` 의 `data-project="…"` 와 `content.js` 의 `id` 가 같은지 |
| 카드를 누르면 404 | `projects/<id>.html` 파일이 있는지 (`./new-project.sh <id>`) |
| 카드가 안 열림 | `id` 중복, 영문 소문자·숫자·하이픈인지 |
