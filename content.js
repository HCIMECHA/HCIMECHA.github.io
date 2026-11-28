/* =====================================================================
   content.js : 홈페이지에 들어가는 모든 내용입니다. 이 파일만 고치면 됩니다.
   - 링크가 "" (빈 문자열)이면 회색 버튼으로 보이고, 주소를 넣으면 눌리는 버튼이 됩니다.
   - 이미지는 assets/ 폴더에 넣고 경로를 적습니다.  예) img: "assets/pubs/vibgrasp.jpg"
   - 자세한 설명은 README.md 를 보세요.
   ===================================================================== */
const PROFILE = {
  email: "ehlkim0215@kaist.ac.kr",
  advisorUrl: "https://hcitech.org/",   // 지도교수 이름 링크 (CV에는 연구실 홈페이지로 연결)
  interests: ["Human-Robot Interaction", "Haptics"],
  sites: { github: "https://github.com/ho942?tab=repositories", linkedin: "https://www.linkedin.com/in/eunho-kim-54059126a/", blog: "https://inblog.ai/eunhokim", cv: "https://drive.google.com/file/d/1TjxbzmJanNbUzRi_-1REr4vA5l66N06e/view?usp=sharing" }   // cv: CV PDF (assets/cv.pdf 를 새 파일로 덮어쓰면 됩니다)
};

const NEWS_SHOWN = 3;   // News 에 처음부터 보이는 개수. 나머지는 "Show all news" 를 눌러야 펼쳐집니다
const NEWS = [
  { date: "2026", text: "HAPACT, a benchmark for human-centric physical impact localization in movies, was accepted to NeurIPS 2026." },
  { date: "2026.11", text: "Started building an expressive-motion demo and study setup on the Franka Research 3 robot arm." },
  { date: "2026.11", text: "Attended Asia Haptics 2026 (Nov 17–20)." },
  { date: "2026.11", text: "This homepage is online." },
  { date: "2025.09", text: "Attended UIST 2025 as a student volunteer, with TactTail in the Student Innovation Contest. Also organized the Pre-UIST 2025 Workshop as a member of the HCI@KAIST 2025 Committee." },
  { date: "2025.07", text: "Attended IEEE World Haptics Conference (WHC) 2025, presenting our paper on 3D shape perception and Helptic (work-in-progress and demo)." },
  { date: "2025.04", text: "Attended CHI 2025 as a student volunteer." },
  { date: "2025", text: "Joined the Korea Haptics Society as an Assistant Chair." }
];   // 최신이 위로. 홈페이지를 열기 전의 소식도 날짜만 맞으면 넣어도 됩니다

const EDUCATION = [
  { when: "Mar 2025 – Present", title: "M.S. in Culture Technology, KAIST", note: "Human-Centered Interactive Technologies Lab (HCITech Lab). Adviser: Prof. Sang Ho Yoon", url: "https://hcitech.org/" },
  { when: "Mar 2017 – Feb 2025", title: "B.S. in Mechanical Engineering, Yonsei University" }
];
const EXPERIENCE = [
  { when: "Jun 2024 – Feb 2025", title: "Undergraduate Research Intern (summer and winter terms)", note: "Human-Centered Interactive Technologies Lab, KAIST. Adviser: Prof. Sang Ho Yoon", url: "https://hcitech.org/" },
  { when: "Dec 2021 – Aug 2023", title: "Undergraduate Researcher (semester-based)", note: "Nano Transducers Laboratory, Yonsei University. Adviser: Prof. Jongbaeg Kim", url: "https://ntl.yonsei.ac.kr/" }
];

/* EDUCATION / EXPERIENCE / SERVICE / AWARDS 항목에 url: "주소" 를 넣으면 제목이 링크가 됩니다.
   AWARDS 는 video: "주소" 를 넣으면 "Video" 링크도 생깁니다. */

/* ---- 논문 / 포스터 / 데모 ----
   id       : CV 번호 (J.1, C.2, P.3 ...)
   img      : 논문 대표 이미지 경로 (비우면 빈 칸으로 표시)  예) "assets/pubs/vibgrasp.jpg"  권장 400x280
   ext      : { label: "DOI" 또는 "Conference page", url: 주소 }  (DOI가 없으면 학회 페이지)
   project  : 아래 PROJECTS 의 id (있으면 "Project page" 버튼이 열립니다)
   pdf      : PDF 주소 또는 파일 경로  예) "assets/pdf/vibgrasp.pdf"
   이름 뒤의 * 는 공동 제1저자 표시입니다. */
const PUBS = [
  { id: "J.1", group: "journal", img: "",
    title: "VibGrasp: Spatiotemporal Vibration Based Multimodal Haptic Rendering with a Lightweight Exo-Glove for 3D Shape Perception",
    authors: ["Hojeong Lee", "Eunho Kim", "Rachel Kim", "Sang Ho Yoon"],
    venue: "IEEE Transactions on Haptics, 2026",
    role: "Designed the embedded actuator control for the lightweight exo-glove.",
    ext: { label: "DOI", url: "https://ieeexplore.ieee.org/abstract/document/11488477" }, project: "https://vibgrasp.hcitech.org/", pdf: "" /* "assets/vibgrasp25.pdf" (저작권 확인 후 복구) */ },
  { id: "C.2", group: "conference", img: "",
    title: "HAPACT: A Benchmark For Human-Centric Physical Impact Localization in Movies",
    authors: ["Youngrae Kim", "Yejin Jang", "Eunho Kim", "Youjin Sung", "Kun-Woo Song", "Sangpil Kim", "Sang Ho Yoon"],
    venue: "Advances in Neural Information Processing Systems (NeurIPS) 2026 (Accepted)",
    role: "Conducted data quality assurance for two data collection tasks by reviewing videos to verify participants’ annotations and providing corrective feedback.",
    ext: { label: "arXiv", url: "https://arxiv.org/abs/2610.22895" }, project: "", pdf: "" },
  { id: "C.1", group: "conference", img: "",
    title: "3D Shape Perception Through Spatiotemporal Vibrotactile Patterns with Kinesthetic Feedback",
    authors: ["Hojeong Lee", "Eunho Kim", "Sang Ho Yoon"],
    venue: "IEEE World Haptics Conference (WHC) 2025, pp. 439–445",
    role: "Designed and implemented the embedded actuator control for the haptic device, and analyzed the experimental data.",
    ext: { label: "DOI", url: "https://ieeexplore.ieee.org/abstract/document/11123386" }, project: "kinesthetic-feedback", pdf: "" /* "assets/whc25.pdf" (저작권 확인 후 복구) */ },
  { id: "P.3", group: "poster", img: "",
    title: "TactTail: Expanding Multimodal, Nonverbal Communication Between Human and Dog",
    authors: ["Rachel Kim", "Eunho Kim"],
    venue: "Adjunct Proceedings of the 38th Annual ACM Symposium on User Interface Software and Technology (UIST ’25), Student Innovation Contest, pp. 1–3",
    role: "Developed the wearable haptic hardware prototype, and thermal and vibrotactile actuation patterns.",
    ext: { label: "DOI", url: "https://dl.acm.org/doi/full/10.1145/3746058.3758976" }, project: "tailtail", pdf: "" },
  { id: "P.2", group: "poster", img: "",
    title: "Helptic: DIY Haptic CPR Training with AI-Guided Feedback in AR",
    authors: ["Eunho Kim*", "Murad Eynizada*", "Choo Sheriel Shannon*", "Sang Ho Yoon"],
    venue: "IEEE World Haptics Conference 2025 (WHC ’25), Work-in-Progress",
    role: "Built the force-sensing hardware and real-time compression depth and rate tracking system, and integrated it with the AI hand-pose model and virtual scene.",
    ext: { label: "Conference page", url: "https://2025.worldhaptics.org/Work-in-Progress-Papers/" }, project: "helptic", pdf: "" },
  { id: "P.1", group: "poster", img: "",
    title: "Helptic: Haptic-Enhanced AR CPR Training with AI-Based Evaluation and Feedback",
    authors: ["Eunho Kim*", "Murad Eynizada*", "Choo Sheriel Shannon*"],
    venue: "IEEE World Haptics Conference 2025 (WHC ’25), Demo",
    role: "Built the standalone live-demo hardware rig and low-latency sensor-to-AR feedback loop for real-time visitor evaluation.",
    ext: { label: "Conference page", url: "https://2025.worldhaptics.org/Hands-on-Demos/" }, project: "helptic", pdf: "" }
];
const PUB_GROUPS = [
  { key: "journal", title: "International journal" },
  { key: "conference", title: "International conference" },
  { key: "poster", title: "Poster, demo, work-in-progress, and student innovation contest" }
];

const AWARDS = [
  { id: "A3", when: "Jun 2025", title: "2025 KAIST IdeaFactory Prototyping Contest", prize: "1st Prize, 1M KRW", note: "Helptic: VR CPR training enhanced by haptic retargeting and vision-based hand posture recognition", project: "helptic",
    video: "https://www.youtube.com/watch?v=WD2zKtbe2F0&list=PLbv8KRyju27v25yt1sbnpfYQ3H1OFcgGO&index=1" },
  { id: "A2", when: "Apr 2024", title: "TEU Deep Tech Moonshot Program", prize: "Awarded", note: "aILCAno.1: Supply Chain Crisis Management Service Based on Real Manufacturing Data", url: "https://hygino.co.kr/solutions/ailca" },
  { id: "A1", when: "Jun 2023", title: "2023 InBody MAKERTHON", prize: "3rd Prize, 2M KRW", note: "Foot Pressure Measuring Device for Home Use", project: "underbody",
    url: "https://inbody.com/kr/en/company/pr-center/newsroom/61" },
  { id: "F1", when: "Mar 2025", title: "National Scholarship", prize: "≈ 42M KRW", note: "Funded by the Korean government" }
];

const SERVICE = [
  { group: "Committee", items: [
    { when: "2025 – Present", title: "Korea Haptics Society, Assistant Chair", note: "Manage the society’s LinkedIn page, sharing recent research news from Korean haptics researchers.",
      url: "https://www.linkedin.com/company/koreahaptics/" },
    { when: "2025", title: "HCI@KAIST 2025 Committee", note: "Organizer for the Pre-UIST 2025 Workshop", url: "https://hci.kaist.ac.kr/pre-uist-2025-workshop-kaist/" } ] },
  { group: "Mentoring", items: [
    { when: "Jun – Aug 2026", title: "Hyeongwon Jeon, Undergraduate Intern, Chung-Ang University", note: "Motion retargeting" } ] },
  { group: "Student volunteer", items: [
    { when: "2025", title: "ACM Conference on Human Factors in Computing Systems (CHI)" },
    { when: "2025", title: "ACM Symposium on User Interface Software and Technology (UIST)" } ] },
  { group: "Paper reviewer", items: [
    { when: "2026", title: "ACM Conference on Human Factors in Computing Systems (CHI), Posters" } ] }
];

/* SKILLS: 항목을 누르면 그 스킬을 쓴 프로젝트가 나옵니다. 연결은 각 프로젝트의 stack 에 같은 이름을 적으면 자동
   (뒤에 붙은 말은 괜찮음: "Arduino Mega" → Arduino). 숫자는 연결된 프로젝트 수, 회색은 아직 연결된 프로젝트가 없는 스킬 */
const SKILLS = [
  ["Programming languages", ["C/C++", "C#", "Python", "MATLAB"]],
  ["Robotics and software", ["ROS2", "Linux", "Unity", "Autodesk Fusion 360"]],
  ["Embedded and computing", ["Arduino", "Raspberry Pi", "NVIDIA Jetson"]],
  ["Fabrication", ["Laser cutting", "3D printing", "Sewing"]],
  ["Materials", ["CNTs", "PDMS"]]
];

/* ---- 프로젝트 (카드 + 상세 페이지가 자동으로 만들어집니다) ----
   새 프로젝트: ./new-project.sh <id> 로 projects/<id>.html 을 만들고, templates/project-template.js 를 복사해 아래 배열에 붙여 넣으세요.
   필드 설명과 페이지 구성 순서는 templates/README.md 에 있습니다. 모든 필드는 선택이고, 비우면 그 칸은 그려지지 않습니다.
   id 영문 소문자/숫자/하이픈 · tag 라벨 · period 기간 · members 팀
   state 어떤 과정에서 했는지 · topic 한 줄 주제 · keywords 키워드 · summary 개요(abstract)
   category 주제 범주 · stack 기술 스택 · role 내 역할
   img/imgCaption 대표 그림 · video/videoCaption 영상(YouTube·Vimeo는 페이지 안에서 재생)
   details 세부 사진+설명 · sections 긴 글 블록 · gallery 추가 사진 · links 버튼 · legacy 예전 페이지
   date 연도-학기 ("2025-1" = 1학기·상반기, "2025-2" = 2학기·하반기) — 홈과 이전/다음 순서는 이 값으로 최신이 위로 자동 정렬됩니다. 같은 학기끼리는 배열 순서대로
   public false 면 숨김 (카드·페이지·링크 모두). true 로 바꾸면 나타납니다. 주소에 ?preview 를 붙이면 숨긴 것도 미리 볼 수 있습니다 */
const PROJECTS = [
  /* ---- 아직 비공개인 프로젝트: public 을 true 로 바꾸면 홈 카드와 페이지가 나타납니다. date(연도-학기)는 추정이니 고쳐 주세요 ---- */
  { id: "vizmo", date: "2026-2", public: false, tag: "Research project", title: "Vizmo", period: "", members: "",
    state: "", topic: "", keywords: [], category: [], stack: [], summary: "",
    img: "", imgCaption: "", video: "", details: [], gallery: [], legacy: "" },
  { id: "lma-expressive-robot-movement", date: "2026-1", public: false, tag: "Research project", title: "LMA Expressive Robot Movement", period: "", members: "",
    state: "", topic: "", keywords: ["Laban Movement Analysis", "Expressive motion", "Robotics"], category: [], stack: [], summary: "",
    img: "", imgCaption: "", video: "", details: [], gallery: [], legacy: "" },
  { id: "video-retargeting-robot-movement", date: "2026-1", public: false, tag: "Research project", title: "Video Retargeting Robot Movement", period: "", members: "",
    state: "", topic: "", keywords: ["Motion retargeting", "Video", "Robotics"], category: [], stack: [], summary: "",
    img: "", imgCaption: "", video: "", details: [], gallery: [], legacy: "" },
  { id: "cs477-pick-and-place", date: "2025-2", public: false, tag: "Course project", title: "CS477 Robot Pick and Place", period: "", members: "",
    state: { text: "This project was part of Lecture", name: "CS477", url: "" }, topic: "", keywords: ["Pick and place", "Manipulation"], category: [], stack: [], summary: "",
    img: "", imgCaption: "", video: "", details: [], gallery: [], legacy: "" },
  { id: "cs577-diffusion-recovery", date: "2026-1", public: false, tag: "Course project", title: "CS577 Diffusion Policy-based Recovery", period: "", members: "",
    state: { text: "This project was part of Lecture", name: "CS577", url: "" }, topic: "", keywords: ["Diffusion policy", "Failure recovery", "Manipulation"], category: [], stack: [], summary: "",
    img: "", imgCaption: "", video: "", details: [], gallery: [], legacy: "" },
  /* ---- 아래 8개는 예전 Google Sites 페이지에서 옮겨 온 내용입니다 (2026-11-22). 슬라이드 캡처 이미지는 크롭한 사진으로 바꿔도 됩니다. ---- */
  { id: "underbody", date: "2023-1", public: true, tag: "Team project", title: "UnderBody", period: "2023.06 – 2023.07", members: "",
    state: { text: "This work was part of", name: "InBody Makerthon 2023 (awarded)", url: "" },
    topic: "Interaction with growing children: a foot pressure measuring device for home use",
    keywords: ["Foot pressure", "Modular sensor", "Creo", "Arduino"],
    category: ["Healthcare", "Product design"],
    stack: ["C/C++", "Laser cutting", "3D printing", "Autodesk Fusion 360", "Arduino"],
    summary: [
      "Growing children can prevent posture imbalance by measuring foot pressure, but they had to use expensive specialized products with more sensors because their feet grew.",
      "By moving the sensor cubes to positions suitable for the matched foot size, it is possible to measure foot pressure with 73%–99% less resources and prevent growth disorders."
    ],
    img: "assets/projects/underbody/overview.jpg", imgCaption: "Movable sensor cubes on the measuring board",
    video: "",
    detailsTitle: "Contribution",
    details: [
      { title: "Mechanical design based on footprint data",
        text: "Collected footprint size data ranging from 240 to 280 mm, and proposed structural ideas such as sliding and cubes by modeling changes in the data. Finally used Creo to model the sensor cubes and the structure.",
        img: "assets/projects/underbody/contribution.jpg", layout: "wide",
        caption: "(a) Footprint data and sensor layout · (b) The fabricated device" },
      { title: "Device fabrication",
        text: "Made contact electrodes of the cubes from copper tape and developed an instrument program with Arduino to process signals from multiple channels." }
    ],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/underbody" },
  { id: "anti-turtle", date: "2022-2", public: true, tag: "Team project", title: "Anti-turtle", period: "2022.09 – 2022.12", members: "",
    state: { text: "This project was submitted to", name: "2022 Yonsei Creative Exhibition (Creative Product Design)", url: "" },
    topic: "Interaction with a person who unconsciously assumes a turtle neck posture: a real-time turtle neck alert",
    keywords: ["Posture", "Linear actuator", "LM guides"],
    category: ["Healthcare", "Product design"],
    stack: ["Arduino","C/C++", "Python", "Autodesk Fusion 360", "3D printing", "Linear actuator", "LM guides"],
    summary: [
      "People unconsciously stick their heads out when they are watching the monitor for a long time.",
      "We developed a monitor holder that senses turtle neck posture and induces users to perform the McKenzie movement, an exercise that lowers muscle fatigue on the back of the neck by tilting the neck back and helps prevent turtle neck syndrome."
    ],
    img: "assets/projects/anti-turtle/overview.jpg", imgCaption: "Real-Time Turtle Neck Alert",
    video: "",
    detailsTitle: "Contribution",
    details: [
      { title: "Mechanical design to simulate the McKenzie movement",
        text: [
          "(a) Analyzed that, to induce users to make the McKenzie movement, the monitor must show upward and tilt movements.",
          "(b) Ran a decision matrix to determine the final mechanism, and combined a linear actuator and LM guides into a 1-DOF system."
        ],
        img: "assets/projects/anti-turtle/contribution.jpg", layout: "wide",
        caption: "(a) Target movement and mechanism candidates · (b) Decision matrix and final assembly" },
      { title: "Prototype in motion",
        text: "The monitor rises and tilts back so the user follows it with their neck.",
        img: "assets/projects/anti-turtle/demo.mp4" }
    ],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/anti-turtle" },
  { id: "flexible-tactile-sensor", date: "2022-2", public: true, tag: "Research project", title: "Flexible Tactile Sensor", period: "2022.09 – 2022.12", members: "",
    state: "This project was done at the Nano Transducers Laboratory.",
    topic: "High resolution haptic structure design: a study of flexible tactile sensors using VACNT (vertically aligned carbon nanotubes)",
    keywords: ["Tactile sensor", "VACNT", "MEMS fabrication", "Arduino", "MATLAB"],
    category: ["Haptics", "Sensors", "Microfabrication"],
    stack: ["CNTs", "PDMS", "MEMS fabrication", "CVD", "Arduino Mega", "MATLAB"],
    summary: [
      "When a flexible tactile sensor is manufactured using composite CNT, it is difficult to keep the amount of CNT exposed to the surface uniform because the process includes etching the surface.",
      "We judged that a VACNT flexible tactile sensor has the advantage of a higher spatial resolution through the CVD process."
    ],
    img: "assets/projects/flexible-tactile-sensor/overview.jpg", imgCaption: "Study of Flexible Tactile Sensors Using VACNT",
    video: "",
    detailsTitle: "Contribution",
    details: [
      { title: "Pre-experiment and microfabrication",
        text: [
          "Confirmed that the sensitivity of the VACNT sample according to the pressure applied to a single cell is more uniform than that of the sample made of composite CNT. Made a 20×20 array sample with a cell size of 500 µm.",
          "VACNT-based tactile sensors manufactured by the MEMS process can secure uniform cell-to-cell characteristics, because separate surface treatment is unnecessary and the CNTs are made in the same environment. In addition, unlike previous studies that require cells to be made by casting (Ma et al., ACS Nano 14.10, 2020), CNT can be formed at the location of each cell if iron (Fe) catalysts are irradiated there."
        ],
        img: "assets/projects/flexible-tactile-sensor/contribution.jpg", layout: "wide",
        caption: "(a) Coefficient of variation, VACNT vs. random CNT, and the 20×20 sample · (b) Test setup and pressure maps" },
      { title: "Set-up and test",
        text: "Used an Arduino Mega to construct a multi-channel circuit and MATLAB to visualize the performance of the sample." }
    ],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/flexible-tactile-sensor" },
  { id: "kinesthetic-feedback", date: "2024-1", public: true, tag: "Research project", title: "Kinesthetic Feedback", period: "2024.06 – 2024.08", members: "",
    state: "This project was done as a research intern at HCI Tech Lab.",
    topic: "Interaction with virtual objects by a mechanical tendon-driven kinesthetic feedback glove",
    keywords: ["Kinesthetic feedback", "Tendon-driven", "Servo motor", "Unity"],
    category: ["Haptics", "Virtual Reality", "Wearables"],
    stack: ["C/C++", "C#", "Unity", "Arduino", "Servo motor", "3D printing", "Sewing","Autodesk Fusion 360"],
    summary: [
      "A glove-based mechanical tendon-driven kinesthetic feedback device uses artificial tendons and force feedback to provide realistic tactile experiences in virtual environments.",
      "The project aimed to develop a tendon-based haptic glove for delivering kinesthetic feedback, improving immersion and task performance in VR/AR. Its lightweight structure also allows integration of additional cutaneous feedback, enhancing versatility."
    ],
    img: "assets/projects/kinesthetic-feedback/overview.jpg", imgCaption: "Mechanical tendon-driven system for the wearable glove",
    video: "",
    detailsTitle: "Contribution",
    details: [
      { title: "Unity–Arduino communication",
        text: "Programmed and wired the system integration to connect virtual hand interactions with the physical system through Unity–Arduino communication." },
      { title: "Fabrication",
        items: ["Tested sewing methods and fabrics to apply force on the fingers.", "Developed a tendon-driven system that provides feedback without slack."],
        img: "assets/projects/kinesthetic-feedback/contribution.jpg", layout: "wide",
        caption: "(a) Virtual finger extension and flexion · (b) Glove prototypes · (c) Tendon spool" }
    ],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/kinesthetic-feedback" },
  { id: "helptic", date: "2025-1", public: true, tag: "Research project", title: "Helptic", period: "2025 Spring",
    members: "Eunho Kim, Murad Eynizada, Choo Sheriel Shannon",
    state: { text: "This project was part of Lecture", name: "GCT722 Spring 2025 Interactive Haptic Technologies", url: "" },
    topic: "VR CPR Training Enhanced by Haptic Retargeting and Vision-Based Hand Posture Classification",
    keywords: ["Haptics", "Virtual Reality", "CPR Training", "Posture Classification"],
    category: ["Haptics", "Virtual Reality", "Training"],
    stack: ["Autodesk Fusion 360", "C/C++", "C#", "Arduino", "Unity", "3D printing"],                                   // 예: ["Unity", "C#", "Python", "Arduino"]
    summary: "",                                 // 예전 페이지에는 개요 글이 없었습니다
    img: "assets/projects/helptic/overview.jpg", imgCaption: "Haptic Retargeting + Vibration",
    video: "https://www.youtube.com/watch?v=ohCc5bHNinM",
    details: [],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/helptic" },
  { id: "im-groot", date: "2025-1", public: true, tag: "Course project", title: "I’m Groot", period: "2025 Spring", members: "",
    state: { text: "This project was part of Lecture", name: "GCT501 Introduction to Culture Technology", url: "" },
    topic: "An Affective Interaction System for Mutual Care Between Human and Plant",
    keywords: ["Emotion detection", "Watering interaction", "Plant care"],
    category: ["Affective computing", "Interaction design"],
    stack: ["Autodesk Fusion 360", "Raspberry Pi 4B", "MCP3008", "Webcam", "Moisture sensor", "Pulse sensor", "Python", "3D printing"],
    summary: "",
    img: "assets/projects/im-groot/system.jpg", imgCaption: "(a) Hardware components · (b) The prototype with the plant and the watering cup",
    video: "https://youtu.be/Hv0B1eq0AJs",
    details: [],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/im-groot" },
  { id: "gaitassist", date: "2025-1", public: true, tag: "Course project", title: "GaitAssist", period: "2025 Spring", members: "",
    state: { text: "This project was part of Lecture", name: "ME491 Human Assisted Robotics", url: "" },
    topic: "Wearable Robot Control System Development for Gait and Sit-to-Stand Assistance",
    keywords: ["EMG-based gait assistance", "FSR-based gait assistance", "Signal processing", "Torque control", "User evaluation"],
    category: ["Wearable robotics", "Assistive technology"],
    stack: ["EMG", "FSR", "C/C++"],
    summary: "",
    img: "assets/projects/gaitassist/fsr.jpg", imgCaption: "(a) Gait phases · (b) FSR sensors at the toe and heel of the insoles",
    video: "",
    details: [
      { title: "FSR-based gait assistance",
        text: "Gait phases are detected from FSR sensors at the toe and heel of the insoles (see the figure above)." },
      { title: "EMG-based gait assistance",
        text: "",
        img: "assets/projects/gaitassist/emg.jpg",
        caption: "(a) Target muscles · (b) EMG electrode placement" }
    ],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/gaitassist" },
  { id: "tailtail", date: "2025-2", public: true, tag: "Research project", title: "TactTail", period: "2025 Fall", members: "Rachel Kim, Eunho Kim",
    state: { text: "This project was part of", name: "UIST 2025 Student Innovation Contest", url: "" },
    topic: "Enhance the communication channel between human and dog",
    keywords: ["Haptic illusion", "Human–dog communication"],
    category: ["Haptics", "Animal–computer interaction"],
    stack: ["Python", "3D printing", "Sewing", "Autodesk Fusion 360"],
    summary: "",
    img: "assets/projects/tailtail/cover.jpg", imgCaption: "",   // 예전 페이지 이미지가 389px 로 작습니다. 원본으로 바꿔 주세요.
    video: "https://youtu.be/aphXjJa99To",
    details: [],
    gallery: [],
    legacy: "https://sites.google.com/view/eunhokim/projects/tailtailtbd" },
  { id: "clover-handover", date: "2026-2", public: true, tag: "Story and worldbuilding", title: "Clover Handover", period: "2026", members: "Eunho Kim",
    state: "This project is a personal side project, made as the opening scene and first game of this homepage.",
    topic: "A pixel-art world where luck exists only while a robot and a human hand it over",
    keywords: ["Human-Robot Handover", "Storytelling", "Pixel Art", "Game Design"],
    category: ["Worldbuilding", "Interactive Web", "Human-Robot Interaction"],
    stack: ["JavaScript", "HTML Canvas", "CSS", "Pixel Art"],
    role: "Story, character design, pixel animation and the clover hunt game",
    img: "assets/projects/clover-handover/cover.jpg",
    imgCaption: "The handover scene at the top of this site.",
    video: "",
    details: [
      { title: "The handover", text: "A robot arm and a human hand pass a four-leaf clover back and forth. The pixel scene is 169 × 59 pixels and loops forever; the arm slows before the clover lands, and the hand closes, lifts and offers it back.",
        img: "assets/projects/clover-handover/v4-palm.png", pix: true, caption: "v4: the open palm" },
      { title: "The cast", text: "A robot arm, a human hand, a dino and a clover. Each one is drawn on the same pixel grid so they belong to one world.",
        imgs: ["assets/projects/clover-handover/robot.png", "assets/projects/clover-handover/hand.png", "assets/projects/clover-handover/clover.png"], pix: true, caption: "The Carrier, the Receiver and the Message" },
      { title: "The Keeper of the Meadow", text: "Touch the clover and it falls into the Meadow. The dino reacts with five faces as you get colder or warmer, and blushes when the clover goes home.",
        imgs: ["assets/dino/cold.webp", "assets/dino/warm.webp", "assets/dino/hot.webp"], caption: "cold · warm · hot" }
    ],
    detailsTitle: "Details",
    summary: [
      "Luck isn’t kept. It’s handed over. A robot arm, a human hand and a four-leaf clover that exists only while it passes between them.",
      "The pixel scene at the top of this site is the first scene of this world, and the clover in it is the way into its first game, a hunt. This page is the archive: the story logic, the characters and how they changed, and the rules the world follows."
    ],
    sections: [
      { title: "Logline", text: "A robot arm that only knows how to carry things finds a clover with no job to do. It hands the clover to a hand that doesn’t know how to receive, and both learn that luck exists only while it moves between two beings." },
      { title: "Theme", text: [
          "Intention exists only when it crosses over. Luck, meaning and communication are not things to hold. They are handovers: give, receive, give back.",
          "Happiness grows everywhere. Luck has to be found, and then passed on.",
          "It is also why handovers between people and robots are worth studying: what turns a transfer into a conversation?" ] },
      { title: "Story spine",
        text: "Written with the story spine (once upon a time, every day, one day, because of that, until finally), a structure Pixar’s storytellers helped popularize.",
        steps: [
          ["Once upon a time", "there was a robot arm that could carry anything from A to B."],
          ["Every day", "it carried things and never asked what they meant."],
          ["One day", "it picked up a four-leaf clover, something with no job."],
          ["Because of that", "it held the clover out to a human hand, and the hand didn’t know how to take something that wasn’t useful."],
          ["Because of that", "they practiced: give, close the fingers, lift, offer back, open. Every handover came out a little different."],
          ["Until finally", "they understood that the clover isn’t what they hold. It’s the moment of holding it together."]
        ] },
      { title: "Why touching the clover starts a game", items: [
          "You interrupt the most fragile moment in this world, a handover. The cause is yours.",
          "The clover slips into the Meadow, where all dropped luck lands. While you play, the scene above waits with empty hands.",
          "The Meadow follows the theme. The clover is shy: rush it and it hops away; go gently, read its signals (cold, warm, hot) and it lets itself be found.",
          "You can’t keep it. The moment you catch it, a door opens back to the handover and the clover returns to circulation.",
          "The game ends where the story begins, so the loop can start again."
        ] },
      { title: "How the world invites you in",
        text: "No button says “play”. Hunting for something hidden is one of the oldest games there is: treasure hunts, egg hunts, hide and seek with its “warmer” and “colder”. In Korean flower language a three-leaf clover means happiness and a four-leaf one means luck, and in many other places a four-leaf clover is a charm. Nobody needs the rules explained, so the world only has to be curious.",
        items: [
          "The clover is the one thing in the scene that glints, so it reads like an item in a game. Nothing else sparkles on a schedule.",
          "Move the pointer near it and it answers in the game’s own words: warm…, then hot!, with a small shiver. The first rule of the hunt is learned before the first click.",
          "On a phone there is no hover, so a small dino speaks up once per visit: “psst… that clover is lucky.” It never repeats, and never after you have won.",
          "The footer says it a third time, quietly, in the same voice: a clover is being passed around up there.",
          "A three-leaf clover in the meadow gets a reply too: “that’s a three-leaf one: happiness. It grows everywhere. Look for luck.”"
        ] },
      { title: "Characters", cards: [
          { name: "The Carrier", role: "Robot arm", img: "assets/projects/clover-handover/robot.png", pix: true, text: "Wants to be useful. Needs to be received. Speaks only in motion, and a green LED blinks when it means something." },
          { name: "The Receiver", role: "Human hand", img: "assets/projects/clover-handover/hand.png", pix: true, text: "Wants to do it right. Needs to loosen up. Anonymous on purpose, so every visitor can stand in for it." },
          { name: "The Keeper", role: "Dino", img: "assets/dino/warm.webp", text: "Shy, sleepy, curious. Wants a quiet meadow. Needs to come out and help. Five faces: asleep (cold), polite (warm), startled (hot), delighted (found), blushing (home)." },
          { name: "The Message", role: "Four-leaf clover", img: "assets/projects/clover-handover/clover.png", pix: true, text: "The plot itself: luck, intent, signal. It is shy, and it exists only while it is moving." }
        ] },
      { title: "Where the letters come from", text: [
          "When the door opens, the screen fills with letters that look like noise. They aren’t. Loose Korean consonants and vowels flicker, then lock into syllables, starting from where the clover was found.",
          "The syllables are the preface of Hunminjeongeum (1446), written for people who had things to say and no letters to say them with. After it come three lines of our own. Freeze the frame once the wave settles and you can read them:" ],
        items: [
          "뜻은 건너갈 때 비로소 살아난다 (Meaning comes alive only when it crosses over.)",
          "행운은 머무르지 않고 건너간다 (Luck doesn’t stay. It passes.)",
          "찾았다면 이제 다시 건네주세요 (Found it? Now hand it back.)"
        ] },
      { title: "How the characters changed", timeline: [
          { when: "v0", title: "The robot dinosaur", text: "The first guide: a white ceramic robot dinosaur from the original hunt game, who appeared when you found the clover. A machine that explained things." },
          { when: "v1", title: "Arm and clover", text: "First sketch for the homepage: a robot arm swaying with a clover in its gripper. Nothing was received yet.", imgs: ["assets/projects/clover-handover/v1-arm.png"] },
          { when: "v2", title: "Two fingers", text: "A robot finger and a human finger reach toward a clover. The idea of touching came first. Handing came later.", imgs: ["assets/projects/clover-handover/v2-fingers.png"] },
          { when: "v3", title: "The pinch", text: "Everything became pixel art. The human hand learned to pinch the stem with thumb and index finger instead of clamping like a gripper.", imgs: ["assets/projects/clover-handover/v3-pinch.png"], pix: true },
          { when: "v4", title: "The open palm", text: "A hand with a palm, a thumb and curled fingers, bent column by column so it can move. It now closes around the clover, lifts it and offers it back. Luck moves both ways.", imgs: ["assets/projects/clover-handover/v4-palm.png"], pix: true },
          { when: "v5", title: "The dino", text: "The guide stopped being a machine. A green dino with five faces keeps the meadow and reacts to cold, warm and hot. The robot hand now pats its head.", imgs: ["assets/dino/cold.webp", "assets/dino/warm.webp", "assets/dino/hot.webp", "assets/dino/caught.webp", "assets/dino/blush.webp"] }
        ] },
      { title: "Look and feel", items: [
          "Forest green and silver on paper: green for luck and living things, silver for machines.",
          "A pixel scene at 169 × 59 pixels, and a sticker-style dino with a white outline and a marker-drawn line, so a soft thing can sit on a hard grid.",
          "Everything is gentle and unhurried. Motion has anticipation: the arm slows before the clover lands.",
          "Type: Sora for titles, Figtree for text."
        ] },
      { title: "Seeds for later", items: [
          "A wordless short, about 60 to 90 seconds: one handover, one take, no dialogue.",
          "Episode 2: the Meadow at night, where clovers glow when you move slowly. On a phone, they could also vibrate.",
          "Episode 3: the dino’s first handover, learning to receive.",
          "A two-player hunt: one person sweeps, the other can only give signals."
        ] }
    ],
    legacy: ""
  }
];

/* ---- 활동 (Extra): 동아리는 CLUBS, 사진이 있는 무대/언론 활동은 ACTIVITIES (사진은 assets/activities/) ---- */
const CLUBS = [
  { when: "Jun 2017 – Mar 2022", title: "YTARC", note: "Theater club, Yonsei University" },
  { when: "Jun 2022 – Mar 2024", title: "Roboin", note: "Robotics club, Yonsei University" },
  { when: "Aug 2024 – Jan 2025", title: "NTIZ", note: "Magic club, Yonsei University" }
];
const ACTIVITIES = [   // 예전 Touch&Share 페이지 순서·링크 그대로. video 가 있으면 사진 대신 YouTube 가 카드 안에서 재생됩니다
  { role: "Featured", title: "2022 Yonsei Creative Exhibition", org: "Shinchon Campus News (vol. 632)", year: "2022",
    url: "https://www.yonsei.ac.kr/_custom/yonsei/_app/ocx/news/app.jsp?mode=view&ar_seq=20221215133442387081&sr_volume=632&list_mode=list&sr_site=S&pager.offset=0&sr_cates=29",
    shots: [["assets/activities/selfie.jpg", "Eunho Kim at the exhibition booth"]] },
  { role: "Lighting director", title: "People, Variable Objects (play)", org: "YTARC", year: "2022",
    url: "https://tumblbug.com/ytarc117/story",
    shots: [["assets/activities/stage.jpg", "Stage lit in purple with a ladder and boxes"]] },
  { role: "Mentioned", title: "DearMyTrip, which turned ‘photos’ into ‘assets’", org: "Yonsei News", year: "2019",
    url: "https://www.yonsei.ac.kr/ocx/news.jsp?mode=view&ar_seq=20190724210538417021&sr_volume=0",
    shots: [["assets/activities/du.jpg", "Interview article", "contain"]] },
  { role: "Lighting director", title: "The Glass Menagerie (play)", org: "YTARC", year: "2018",
    url: "https://zh-cn.facebook.com/ytarc/posts/1845355245555278",
    shots: [["assets/activities/performer.jpg", "Scene from the play"]] },
  { role: "Actor", title: "A horror experience at ‘Sinchon Megabox’ just in time for summer", org: "MEGABOX (cinema chain)", year: "2019",
    url: "https://www.newscj.com/news/articleView.html?idxno=660457",
    shots: [["assets/activities/poster.jpg", "Horror Night poster", "contain"]] },
  { role: "Performer", title: "index for Nils’ Adventures", org: "Uran Foundation", year: "2018",
    url: "https://www.wooranfdn.org/program/yisang_view.jsp?idx=1",
    shots: [["assets/activities/vr.jpg", "Cardboard VR viewer and headphones"]] },
  { role: "Keynote speaker", title: "Retrieve Study King (TV program)", org: "EBS TV", year: "2017",
    url: "https://www.ebs.co.kr/main", video: "https://www.youtube.com/watch?v=w7g_L11UKuo",
    shots: [["assets/activities/ebs.jpg", "Still from the TV program"]] },
  { role: "Interviewee", title: "I showed my academic ability and passion with appropriate technology", org: "Tomorrow Newspaper", year: "2017",
    url: "https://www.localnaeil.com/News/View/628753",
    shots: [["assets/activities/portrait.jpg", "Portrait taken for the interview", "", "center 40%"]] }
];

/* Menu order = section order on the page. */
const SECTIONS = [
  ["biography", "Biography"], ["news", "News"], ["education", "Education"], ["publications", "Publications"],
  ["awards", "Awards"], ["service", "Service"], ["skills", "Skills"], ["projects", "Projects"], ["activities", "Extra"]
];
/* ===================================================================== */
