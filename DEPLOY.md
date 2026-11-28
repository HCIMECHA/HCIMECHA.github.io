# 홈페이지 공개하기 (GitHub Pages)

이 사이트는 빌드 과정이 없는 정적 사이트(HTML·CSS·JS)라서 **폴더를 그대로 올리면 바로 동작**합니다.
무료이고 `git push` 만 하면 자동 반영되는 **GitHub Pages** 를 기준으로 정리했습니다.

- **현재 공개 주소: https://hcimecha.github.io** (저장소 `HCIMECHA/HCIMECHA.github.io`, 2026-11-28 공개). 아래 예시의 `ho942` 는 `HCIMECHA` 로 읽으세요.
- 다음 주 `.com` 도메인 연결 예정 → 7번 참고. 연결 후 `index.html` 의 `og:image` 주석을 새 도메인으로 풀기
- 전체 용량: 약 44MB (GitHub 파일당 한도 100MB, Pages 사이트 권장 한도 1GB 이내라 문제없음)

---

## 0. 올리기 전에 고칠 것 (점검 결과)

> **처리함 (2026-11-28):** 논문 PDF 두 개는 `content.js` 에서 주석 처리했고(버튼이 회색으로 보임), PDF 파일과 쓰지 않는 폴더는 `.gitignore` 에 넣어 GitHub 에 올라가지 않게 했습니다. 로컬 파일은 그대로 있습니다.
> PDF 를 다시 공개하려면 `content.js` 51·63번째 줄의 주석 속 경로를 `pdf: "..."` 로 되돌리고, `.gitignore` 에서 해당 PDF 줄을 지우면 됩니다.

폴더를 훑어보니 아래 항목이 있었습니다. 공개 전에 정리하는 걸 권합니다.

### 꼭 고칠 것: PDF 링크가 깨져 있음

`content.js` 의 논문 PDF 경로가 `asset/` (s 빠짐)으로 되어 있고, 파일 이름도 실제와 다릅니다. 지금 상태면 PDF 버튼이 404 가 납니다.

| 위치 | 지금 | 실제 파일 |
|---|---|---|
| `content.js:51` | `pdf: "asset/vibgrasp.pdf"` | `assets/vibgrasp25.pdf` |
| `content.js:63` | `pdf: "asset/whc25.pdf"` | `assets/whc25.pdf` |

> 출판사(IEEE 등) 논문 PDF 를 직접 올릴 때는 **저자 버전(accepted manuscript) 공개가 허용되는지** 저작권 정책을 확인하세요. 출판사 최종본(PDF 레이아웃 그대로)은 보통 개인 홈페이지 게시가 안 됩니다.

### 지우거나 숨기면 좋은 것

- `projects/my-project.html`: 템플릿 예시 페이지입니다. **`.gitignore` 에 넣어 올라가지 않게 처리함.** (새 페이지는 `templates/project-page.html` 에서 만들어지므로 이 파일이 없어도 됩니다.)
- `assets/projects/` 안에 **어디서도 쓰지 않는 폴더**가 있습니다. 특히 이름에 공백이 있는 폴더는 정리하는 게 좋습니다.
  - 공백 이름(중복본으로 보임): `flexible tactile sensor/`, `kinesthetic feedback/`
  - 참조 없음: `imgroot/`, `helptic_whc25/`, `3dshape_whc25/`, `tactail_uist25/`, `hapact/`, `vibgrasp/`, `layout/`, `my-project/`
  - 지우기 전에 안에 쓸 사진이 있는지 한 번 확인하세요. 남겨 두면 용량만 차지하고 사이트에는 안 보입니다. (단, 주소를 알면 누구나 열 수 있습니다.)
- `templates/`, `new-project.sh`, `README.md`, `LINKS_AND_IMAGES.md`, `DEPLOY.md`: 편집용 파일입니다. 같이 올라가도 사이트에는 영향이 없지만, 공개 저장소에서 누구나 읽을 수 있다는 점만 알아 두세요.

### 선택: 링크 미리보기 이미지

카카오톡·슬랙 등에 주소를 붙였을 때 사진이 뜨게 하려면, 주소가 정해진 뒤 `index.html` 12번째 줄의 주석을 풀고 도메인을 넣습니다.

```html
<meta property="og:image" content="https://ho942.github.io/assets/photo.jpg">
```

---

## 1. 내 컴퓨터에서 마지막 확인

```bash
cd ~/26_2/eunho-homepage
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

- 모든 메뉴, 프로젝트 페이지, PDF·CV 버튼, 클로버 게임
- 휴대폰 크기(개발자 도구 `Ctrl+Shift+M`)와 다크 모드
- 개발자 도구 Console 에 빨간 오류가 없는지

---

## 2. GitHub 저장소 만들기

1. https://github.com 로그인 → 오른쪽 위 **+ → New repository**
2. Repository name: **`ho942.github.io`** (계정 이름과 정확히 같아야 루트 주소가 됩니다)
   - 다른 이름(예: `homepage`)으로 만들면 주소가 `https://ho942.github.io/homepage/` 가 됩니다. 이 사이트는 상대 경로라 그래도 동작합니다.
3. **Public** 선택 (무료 계정은 Public 이어야 Pages 사용 가능)
4. README·.gitignore·license 추가는 **체크하지 않기** (빈 저장소로 만들어야 push 가 깔끔함)
5. **Create repository**

---

## 3. 파일 올리기

### 처음 한 번

```bash
cd ~/26_2/eunho-homepage
git init
git add .
git commit -m "Initial homepage"
git branch -M main
git remote add origin https://github.com/ho942/ho942.github.io.git
git push -u origin main
```

- push 할 때 비밀번호를 물으면 GitHub 비밀번호가 아니라 **Personal Access Token** 을 넣어야 합니다.
  (GitHub → Settings → Developer settings → Personal access tokens 에서 발급, `repo` 권한)
- 더 편한 방법: `gh` CLI 설치 후 `gh auth login` 한 번 하면 이후 토큰 입력이 필요 없습니다.
- `git commit` 에서 이름·이메일을 물으면:
  ```bash
  git config --global user.name "Eunho Kim"
  git config --global user.email "GitHub에 등록한 이메일"
  ```

### 웹으로 올리는 방법 (git 없이)

저장소 페이지의 **Add file → Upload files** 에 폴더 안 파일을 전부 끌어다 놓아도 됩니다.
단 `.nojekyll` 처럼 점으로 시작하는 파일이 빠지기 쉬우니 확인하세요. 계속 고칠 거라면 git 방식이 훨씬 편합니다.

---

## 4. Pages 켜기

1. 저장소 → **Settings → Pages**
2. Build and deployment → Source: **Deploy from a branch**
3. Branch: **`main`**, 폴더: **`/ (root)`** → **Save**
4. 1~3분 뒤 같은 화면 위쪽에 주소가 표시됩니다. 저장소의 **Actions** 탭에서 배포 진행 상황을 볼 수 있습니다.
5. **Enforce HTTPS** 가 켜져 있는지 확인

`.nojekyll` 파일이 들어 있어서 GitHub 가 파일을 가공하지 않고 그대로 내보냅니다. 지우지 마세요.

---

## 5. 이후 수정할 때

```bash
cd ~/26_2/eunho-homepage
# 파일 수정 후
git add .
git commit -m "Update publications"
git push
```

push 후 1~2분이면 반영됩니다. 그대로 보이면 강력 새로고침(`Ctrl+Shift+R`).
`.js`/`.css` 를 크게 바꿨다면 `index.html`, `projects/*.html`, `templates/project-page.html` 의 `?v=20261122` 숫자를 함께 올려 방문자 캐시도 갱신하세요.

---

## 5-1. 새 프로젝트 올리는 법

예: id 를 `new-robot` 으로 하는 경우 (id 는 **영문 소문자·숫자·하이픈**만)

**① 페이지와 이미지 폴더 만들기**

```bash
cd ~/26_2/eunho-homepage
./new-project.sh new-robot
```

→ `projects/new-robot.html` 과 `assets/projects/new-robot/` 이 생깁니다.

**② 사진 넣기**

`assets/projects/new-robot/` 에 사진을 넣습니다. 파일명도 영문 소문자·숫자·하이픈 (`cover.jpg`, `demo.mp4` …), 가로 1600px·500KB 이하 권장.

**③ 내용 쓰기**

`templates/project-template.js` 의 `{ … },` 블록을 통째로 복사해 `content.js` 의 `PROJECTS = [ … ]` 안에 붙여 넣고:

- `id: "new-robot"` 으로 바꾸기 (①의 이름과 똑같이)
- 경로의 `my-project` 를 전부 `new-robot` 으로 바꾸기
- 모르는 칸은 `""` / `[]` 로 두면 화면에 안 나옵니다
- 논문·수상과 연결하려면 `PUBS` / `AWARDS` 항목에 `project: "new-robot"`

> 아직 공개하기 싫으면 `public: false` 로 두세요. 홈에는 안 보이고, `projects/new-robot.html?preview` 로만 확인할 수 있습니다.

**④ 로컬에서 확인**

```bash
python3 -m http.server 8000
# http://localhost:8000              ← 홈에 카드가 생겼는지
# http://localhost:8000/projects/new-robot.html
```

화면이 비면 대부분 붙여 넣은 블록 끝의 쉼표 `},` 나 따옴표 문제입니다 (개발자 도구 Console 확인).

**⑤ 올리기**

```bash
git add .
git commit -m "Add new-robot project"
git push
```

1~2분 뒤 `https://<주소>/projects/new-robot.html` 에서 보입니다.

> 필드별 자세한 설명(details, sections, video 등)은 `templates/README.md` 참고.
> 프로젝트를 지우거나 id 를 바꿀 땐 `projects/<id>.html` 과 `assets/projects/<id>/` 도 같이 지우거나 이름을 바꾸세요.

---

## 6. 공개 후 할 일

- [ ] 실제 주소에서 PDF·CV·이미지 링크 전부 눌러 보기 (서버는 **대소문자를 구분**합니다. 로컬에서 되던 게 여기서 안 되면 대부분 이 문제)
- [ ] 휴대폰으로 접속해 보기
- [ ] `og:image` 주석 풀기 (0번 참고)
- [ ] GitHub 프로필, CV, 이메일 서명, 연구실 페이지에 주소 추가
- [ ] 검색 노출을 원하면 [Google Search Console](https://search.google.com/search-console) 에 사이트 등록 (선택, 등록 안 해도 시간이 지나면 잡힙니다)

---

## 7. (선택) 개인 도메인 연결

1. 도메인 업체(가비아, Cloudflare, Namecheap 등)에서 도메인 구매
2. 저장소 **Settings → Pages → Custom domain** 에 도메인 입력 → Save (저장소에 `CNAME` 파일이 생김. 로컬에서 `git pull` 로 받아 두기)
3. 도메인 업체 DNS 설정
   - `www.example.com` 형태: `CNAME` 레코드 → `ho942.github.io`
   - `example.com` (루트): `A` 레코드 4개 → GitHub 공식 문서의 Pages IP 주소
4. DNS 반영(몇 분~하루) 후 **Enforce HTTPS** 체크
5. `index.html` 의 `og:image` 주소도 새 도메인으로 변경

정확한 IP·메뉴 이름은 바뀔 수 있으니 GitHub Docs 의 "Managing a custom domain for your GitHub Pages site" 를 확인하세요.

---

## 다른 방법

| 방법 | 특징 |
|---|---|
| **Netlify / Cloudflare Pages** | 폴더를 웹에 끌어다 놓으면 끝. 저장소를 Private 으로 두고 싶을 때 좋음 |
| **학교·연구실 웹 공간** | `public_html` 등에 폴더 내용 전체 업로드. 하위 경로(`/~id/`)여도 상대 경로라 동작 |

---

## 문제 해결

| 증상 | 확인할 것 |
|---|---|
| 404 | 저장소 이름이 `ho942.github.io` 인지, Public 인지, Pages 가 `main` / root 인지, `index.html` 이 맨 위에 있는지 |
| 화면은 뜨는데 이미지·PDF 가 안 뜸 | 경로 오타(`asset/` vs `assets/`), 대소문자, 공백·한글 파일명 |
| 고쳤는데 반영이 안 됨 | Actions 탭에서 배포가 끝났는지, 강력 새로고침 |
| push 거부 (`rejected`) | 웹에서 파일을 만든 경우: `git pull --rebase origin main` 후 다시 push |
| push 인증 실패 | 비밀번호 대신 Personal Access Token, 또는 `gh auth login` |
