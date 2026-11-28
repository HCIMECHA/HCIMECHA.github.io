/* =====================================================================
   프로젝트 페이지 템플릿
   1) 이 { ... } 블록 전체를 복사해서 content.js 의 PROJECTS 배열 안에 붙여 넣습니다 (항목 사이 쉼표 주의).
   2) "my-project" 를 프로젝트 id 로 바꾸고, ./new-project.sh <id> 로 projects/<id>.html 을 만듭니다.
      이미지는 assets/projects/<id>/ 에 넣고 경로는 "assets/projects/<id>/…" 로 적습니다.
   3) 모르는 칸은 "" 나 [] 로 두면 그 칸은 페이지에 나오지 않습니다. 필요 없는 줄은 지워도 됩니다.
   자세한 설명: templates/README.md
   ===================================================================== */
  {
    /* ---------- 기본 정보 (카드 + 페이지 맨 위) ---------- */
    id: "my-project",                       // 페이지: projects/my-project.html (영문 소문자·숫자·하이픈, ./new-project.sh my-project 로 생성)
    date: "2025-1",                         // 연도-학기: "2025-1" 1학기(상반기), "2025-2" 2학기(하반기). 이 값으로 최신순 정렬
    public: true,                           // false 면 숨김 (주소에 ?preview 를 붙이면 미리보기)
    tag: "Course project",                  // 라벨: "Research project", "Course project", "Personal project" …
    title: "My Project",
    period: "2025 Spring",
    members: "Eunho Kim, Teammate A, Teammate B",

    /* ---------- State: 어떤 과정에서 한 프로젝트인지 ---------- */
    // 문장 + 링크:  "This project was part of Lecture <GCT722 …>."
    state: { text: "This project was part of Lecture", name: "GCT722 Spring 2025 Interactive Haptic Technologies", url: "" },
    // 링크 없이 한 문장만 쓰려면:  state: "Personal project made during winter break.",

    /* ---------- Overview ---------- */
    topic: "One-line description of the project",               // "# …" 로 강조되어 나옵니다
    keywords: ["Haptics", "Virtual Reality", "Keyword 3"],      // "# a, b, c"
    summary: [                                                  // 개요(abstract). 문자열 하나도 됩니다
      "First paragraph: problem and motivation.",
      "Second paragraph: what we built and what we found."
    ],

    /* ---------- 주제 범주 · 기술 스택 · 역할 (작은 표로 나옵니다) ---------- */
    category: ["Haptics", "VR"],
    stack: ["Unity", "C#", "Python", "Arduino"],
    role: "Designed the haptic device and wrote the Unity interaction.",

    /* ---------- 대표 그림 (카드 썸네일 + 페이지 큰 그림) ---------- */
    img: "assets/projects/my-project/cover.jpg",
    imgCaption: "System overview",

    /* ---------- Video ---------- */
    video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",       // YouTube/Vimeo 는 페이지 안에서 재생, .mp4 도 가능
    videoCaption: "",

    /* ---------- Details: 세부 사진 + 설명 (사진과 글이 좌우 번갈아 배치) ---------- */
    detailsTitle: "Details",                                    // 소제목을 바꾸고 싶으면 (예: "System")
    details: [
      { title: "Hardware",
        text: "What this part is and why it matters.",
        img: "assets/projects/my-project/hardware.jpg",
        caption: "Optional caption" },
      { title: "Software",
        text: ["Paragraph one.", "Paragraph two."],
        imgs: ["assets/projects/my-project/sw-1.png", "assets/projects/my-project/sw-2.png"],   // 여러 장은 나란히
        items: ["Bullet point", "Another bullet"] },
      { title: "User study",
        text: "Wide layout: the picture spans the full width and the text sits below.",
        img: "assets/projects/my-project/study.jpg",
        layout: "wide" }
    ],

    /* ---------- 그 밖에 (선택) ---------- */
    links: [ { label: "GitHub", url: "" }, { label: "Paper", url: "" } ],   // 페이지 위쪽 버튼들
    gallery: [ { src: "assets/projects/my-project/extra-1.jpg", alt: "", caption: "" } ],
    sections: [],                                               // 긴 글 블록 (README 의 sections 참고)
    legacy: ""                                                  // 예전 Google Sites 페이지 주소
  },
