/* app.js : 홈 화면을 그리는 코드입니다 (공통 도우미는 common.js, 프로젝트 페이지는 project.js). 내용은 content.js 에서 고치세요. */
function authorsHTML(list) {
  return list.map(n => n.replace("*", "") === "Eunho Kim" ? `<span class="me">${esc(n)}</span>` : esc(n)).join(", ");
}
/* url 이 있으면 제목이 새 탭 링크가 됩니다 */
const linkTitle = (title, url) =>
  url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>` : esc(title);
function rowsHTML(items) {
  return `<ul class="rows">${items.map(r => `
    <li class="row"><div class="when">${esc(r.when)}</div>
      <div><h4>${linkTitle(r.title, r.url)}</h4>${r.note ? `<p>${esc(r.note)}</p>` : ""}</div></li>`).join("")}</ul>`;
}
const sec = (id, title, body) =>
  `<section class="card" id="${id}" aria-labelledby="t-${id}"><h2 class="sec-title" id="t-${id}"><svg aria-hidden="true"><use href="#clover"/></svg>${esc(title)}</h2>${body}</section>`;

/* ---------- sections ---------- */
function buildSections() {
  const parts = [];
  const newsLi = n => `<li><time>${esc(n.date)}</time><span>${esc(n.text)}</span></li>`;
  const nShow = typeof NEWS_SHOWN === "number" ? NEWS_SHOWN : 3, more = NEWS.slice(nShow);
  parts.push(sec("news", "News", `<ul class="news">${NEWS.slice(0, nShow).map(newsLi).join("")}</ul>` +
    (more.length ? `<details class="news-more"><summary><span class="when-closed">Show all news (${more.length} more)</span><span class="when-open">Show less</span></summary><ul class="news">${more.map(newsLi).join("")}</ul></details>` : "")));

  parts.push(sec("education", "Education",
    rowsHTML(EDUCATION) + `<h3 class="sub">Research experience</h3>` + rowsHTML(EXPERIENCE)));

  parts.push(sec("publications", "Publications",
    `<p class="note">* Equal contribution</p>` +
    PUB_GROUPS.map(g => {
      const items = PUBS.filter(p => p.group === g.key);
      if (!items.length) return "";
      return `<h3 class="sub">${esc(g.title)}</h3>` + items.map(p => {
        const proj = p.project ? projById(p.project) : null;
        return `<article class="pub" id="${pubAnchor(p.id)}">
          <div class="slot${p.img ? " has-img" : ""}" aria-hidden="true"><span class="badge">${esc(p.id)}</span>${slotImg(p.img)}</div>
          <div>
            <h4>${esc(p.title)}</h4>
            <p class="authors">${authorsHTML(p.authors)}</p>
            <p class="venue">${esc(p.venue)}</p>
            ${p.role ? `<p class="role"><b>My role</b> ${esc(p.role)}</p>` : ""}
            ${pubPills(p, proj)}
          </div></article>`;
      }).join("");
    }).join("")));

  parts.push(sec("awards", "Fellowships and awards",
    `<ul class="rows">${AWARDS.map(a => {
      const pr = a.project ? projById(a.project) : null;
      return `<li class="row"><div class="when">${esc(a.when)}</div>
        <div><h4><span class="idtag">${esc(a.id)}</span>${linkTitle(a.title, a.url)}<span class="prize">${esc(a.prize)}</span></h4>
        <p>${esc(a.note)}${pr ? ` <a href="${projURL(pr.id)}">Project page</a>` : ""}${a.video ? ` <a href="${esc(a.video)}" target="_blank" rel="noopener">Video</a>` : ""}</p></div></li>`;
    }).join("")}</ul>`));

  parts.push(sec("service", "Academic services",
    SERVICE.map((g, i) => `<h3 class="sub"${i === 0 ? ' style="margin-top:0"' : ""}>${esc(g.group)}</h3>` + rowsHTML(g.items)).join("")));

  parts.push(sec("skills", "Skills",
    `<p class="note">Select a skill to see the projects where I used it.</p>` +
    `<dl class="skills">${SKILLS.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.map(x => { const n = projectsUsing(x).length;
      return `<button type="button" class="skill${n ? "" : " none"}" data-skill="${esc(x)}" aria-pressed="false" aria-controls="skill-panel">#${esc(x)}${n ? `<small>${n}</small>` : ""}</button>`; }).join("")}</dd></div>`).join("")}</dl>` +
    `<div class="skill-panel" id="skill-panel" aria-live="polite" hidden></div>`));

  parts.push(sec("projects", "Projects",
    `<div class="pgrid">${SHOWN_PROJECTS.map(p => `
      <article class="pcard">
        <div class="slot${p.img ? " has-img" : ""}" aria-hidden="true">${slotImg(p.img)}</div>
        <div class="pcard-b">
          <div class="pmeta"><span class="ptag">${esc(p.tag)}</span><span>${esc(p.period)}</span></div>
          <h4><a href="${projURL(p.id)}">${esc(p.title)}</a></h4>
          ${p.summary ? `<p>${esc(firstPara(p.summary))}</p>` : `<p class="todo">Description coming soon.</p>`}
          ${p.members ? `<p>${esc(p.members)}</p>` : ""}
        </div>
      </article>`).join("")}</div>`));

  parts.push(sec("activities", "Extracurricular activities",
    rowsHTML(CLUBS) + `<h3 class="sub">Stage, media, and exhibitions</h3>` +
    `<div class="agrid">${ACTIVITIES.map(a => `
      <article class="acard">
        ${ytId(a.video) ? `<div class="shots vshot"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(a.video)}" title="${esc(a.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`
        : `<div class="shots">${a.shots.map(([k, alt, fit, pos]) =>
          `<figure><img class="${fit || ""}" ${pos ? `style="object-position:${pos}"` : ""} src="${esc(k)}" alt="${esc(alt)}" loading="lazy"></figure>`).join("")}</div>`}
        <div class="acard-b">
          <span class="role-t">${esc(a.role)}</span>
          <h4>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}</a>` : esc(a.title)}</h4>
          <p>${esc(a.org)}, ${esc(a.year)}, Korea</p>
        </div>
      </article>`).join("")}</div>`));

  $("#stack").insertAdjacentHTML("beforeend", parts.join(""));
}

function renderSidebar() {
  $("#menu").innerHTML = SECTIONS.map(([id, label]) => `<a href="#${id}" data-sec="${id}">${esc(label)}</a>`).join("");
  $("#chips").innerHTML = PROFILE.interests.map(i => `<li>${esc(i)}</li>`).join("");
  const gh = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`;
  const defs = [["github", "GitHub", gh], ["linkedin", "LinkedIn", "in"], ["blog", "Blog", "Blog"], ["cv", "CV", "CV"]];
  $("#sites").innerHTML = defs.map(([k, label, inner]) => {
    const u = PROFILE.sites[k];
    return `<li>${u ? `<a class="site" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${inner}</a>`
                    : `<span class="site" role="img" aria-label="${label}" title="${label}">${inner}</span>`}</li>`;
  }).join("");
  for (const id of ["#mail", "#mail2"]) { const a = $(id); a.href = "mailto:" + PROFILE.email; a.textContent = PROFILE.email; }
  const adv = $("#advisor");
  if (PROFILE.advisorUrl) { adv.href = PROFILE.advisorUrl; adv.target = "_blank"; adv.rel = "noopener"; }
  else { adv.removeAttribute("href"); adv.style.color = "inherit"; adv.style.textDecoration = "underline"; }
}

/* ---------- routing: #<section id> | #p-<project id> ---------- */
const SEC_IDS = SECTIONS.map(s => s[0]);
let view = null;
function setActive(id) {
  const menu = $("#menu");
  menu.querySelectorAll("a").forEach(a => {
    const on = a.dataset.sec === id;
    a.setAttribute("aria-current", String(on));
    if (on && menu.scrollWidth > menu.clientWidth) menu.scrollLeft = a.offsetLeft - (menu.clientWidth - a.offsetWidth) / 2;
  });
}
const ytId = url => ((url || "").match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/) || [])[1];
/* 논문 버튼: 주소가 있는 것만 보입니다 (DOI·PDF·프로젝트 페이지를 채우면 그때 나타남). 하나도 없으면 버튼 줄 자체를 그리지 않음 */
function pubPills(p, proj) {
  const extProj = /^https?:/i.test(p.project || "") ? p.project : "";   // project 에 외부 주소를 적으면 그 사이트로 연결
  const b = [[p.ext && p.ext.label || "DOI", p.ext && p.ext.url, true], ["Project page", proj ? projURL(proj.id) : extProj, !!extProj], ["PDF", p.pdf, true]]
    .filter(x => x[1]).map(([l, url, ext]) => pill(l, url, ext));
  return b.length ? `<div class="pills">${b.join("")}</div>` : "";
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const proj = SHOWN_PROJECTS.find(p => "p-" + p.id === h);
  if (proj) { location.replace(projURL(proj.id)); return; }      // 예전 주소(#p-id)는 새 프로젝트 페이지로 보냅니다
  const prevView = view; view = "home";
  if (prevView !== "home") {
    requestAnimationFrame(() => {
      const sk = h.startsWith("skill-") ? ALL_SKILLS.find(s => skillSlug(s) === h) : null;   // 프로젝트 페이지의 #스킬 칩에서 온 경우
      if (sk) showSkill(sk);
      const el = sk ? document.getElementById("skills") : SEC_IDS.includes(h) || h.startsWith("pub-") ? document.getElementById(h) : null;
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" }); else window.scrollTo({ top: 0, behavior: "auto" });
      if (el && h.startsWith("pub-")) { el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2400); }   // 프로젝트 페이지에서 온 논문을 잠깐 강조
    });
  }
}
window.addEventListener("hashchange", route);

/* ---------- Skills: 누르면 그 스킬을 쓴 프로젝트 목록 (주소 #skill-unity 로 바로 열 수도 있음) ---------- */
function showSkill(name) {
  const panel = $("#skill-panel"); if (!panel) return;
  document.querySelectorAll(".skills .skill").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.skill === name)));
  const keep = location.pathname + location.search;
  if (!name) { panel.hidden = true; panel.innerHTML = ""; history.replaceState(null, "", keep + "#skills"); return; }
  const ps = projectsUsing(name);
  panel.innerHTML = `<p class="skill-h"><b>#${esc(name)}</b> ${ps.length ? `used in ${ps.length} project${ps.length > 1 ? "s" : ""}` : "is not linked to a project page yet."}</p>` +
    (ps.length ? `<ul class="skill-projs">${ps.map(p => `<li><a href="${projURL(p.id)}">${esc(p.title)}</a><span class="ptag">${esc(p.tag)}</span>${p.period ? `<span class="when">${esc(p.period)}</span>` : ""}</li>`).join("")}</ul>` : "");
  panel.hidden = false;
  history.replaceState(null, "", keep + "#" + skillSlug(name));
}
document.addEventListener("click", e => {
  const b = e.target.closest(".skills .skill"); if (!b) return;
  showSkill(b.getAttribute("aria-pressed") === "true" ? null : b.dataset.skill);
});

/* ---------- init ---------- */
renderSidebar();
buildSections();
const spy = new IntersectionObserver(entries => {
  if (view !== "home") return;
  entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
}, { rootMargin: "-25% 0px -65% 0px" });
SEC_IDS.forEach(id => spy.observe(document.getElementById(id)));

/* ---------- pixel stage ---------- */
(function () {
  const cv = $("#stage"), hit = $("#cloverHit"), whisper = $("#whisper"), ctx = cv.getContext && cv.getContext("2d");
  const fx = window.__stageFx = { hide: false, shiver: false, burstStart: null, redraw() {} };       // shared with the hunt game below
  const place = t => {                                          // keep the invisible button on the clover
    const C = Stage.state(t % Stage.LOOP).C;
    hit.style.left = (C[0] / Stage.SW * 100).toFixed(2) + "%"; hit.style.top = (C[1] / Stage.SH * 100).toFixed(2) + "%";
    whisper.style.left = hit.style.left; whisper.style.top = hit.style.top;
  };
  place(4.4);
  if (!ctx) return;
  const img = ctx.createImageData(Stage.SW, Stage.SH);
  let clock = 4.4;
  const draw = t => {
    clock = t;
    const burst = fx.burstStart === null ? undefined : (performance.now() - fx.burstStart) / 1000;
    Stage.render(t, { hideClover: fx.hide, shiver: fx.shiver, burst });
    img.data.set(Stage.sbuf); ctx.putImageData(img, 0, 0); place(t);
  };
  fx.redraw = () => draw(clock);
  draw(4.4);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // one still frame
  let visible = true, last = 0, lastNow = performance.now(); clock = 0;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
  (function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - lastNow) / 1000); lastNow = now;
    if (!visible || document.hidden || document.body.classList.contains("hunting")) return;   // the scene waits while you play
    clock += dt;
    if (now - last < 33) return;
    last = now; draw(clock);
  })(performance.now());
})();

/* ---------- inviting the visitor in: nothing says "click me", the world does the asking ---------- */
(function () {
  const wrap = $(".stagewrap"), hit = $("#cloverHit"), peek = $("#peek"), whisper = $("#whisper");
  const mem = (kind, k, v) => {                                 // storage can be blocked: never let it break the page
    try { const st = window[kind]; if (v === undefined) return st.getItem(k); st.setItem(k, v); } catch (e) { return null; }
  };
  const hunting = () => document.body.classList.contains("hunting");
  let touched = false, shown = false, lvl = 0, peekTimer = 0, nudgeTimer = 0;

  /* 1. warmer / colder: the pointer gets "warm" near the clover, then "hot", the same words the game uses.
        The first rule of the hunt is learned before the first click. (Touch screens have no hover: see 2.) */
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch" || hunting()) return;
    const r = hit.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    const n = d < 80 ? 2 : d < 170 ? 1 : 0;
    if (n === lvl) return;
    lvl = n; wrap.classList.toggle("hot", n === 2);
    whisper.textContent = n === 2 ? "hot!" : n === 1 ? "warm…" : ""; whisper.classList.toggle("on", n > 0);
    if (window.__stageFx) window.__stageFx.shiver = n === 2;
    if (n) touched = true;
  }, { passive: true });

  /* 2. the dino speaks up, once per visit, and never after you have won. It is also a big tap target on phones. */
  const hidePeek = () => { peek.hidden = true; clearTimeout(peekTimer); };
  const showPeek = () => {
    if (shown || touched || hunting() || mem("sessionStorage", "cloverPeek") || mem("localStorage", "cloverWon")) return false;
    shown = true; mem("sessionStorage", "cloverPeek", "1"); peek.hidden = false; peekTimer = setTimeout(hidePeek, 6500); return true;
  };
  peek.addEventListener("click", () => { hidePeek(); hit.click(); });
  const born = performance.now(); let seen = true;
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(wrap);
  const watch = setInterval(() => {
    const age = performance.now() - born;
    if (age > 180000) { clearInterval(watch); return; }
    if (age > 9000 && seen && !document.hidden && showPeek()) clearInterval(watch);
  }, 1500);

  /* 3. the footer says it a third time, very quietly, in the same voice, and points up */
  const fl = $("#footerLure");
  if (fl) fl.addEventListener("click", () => {
    wrap.classList.add("nudge"); clearTimeout(nudgeTimer); nudgeTimer = setTimeout(() => wrap.classList.remove("nudge"), 2600);
  });

  window.__lure = {
    markTouched() { touched = true; hidePeek(); },
    markWon() { mem("localStorage", "cloverWon", "1"); touched = true; hidePeek(); },
    peek: showPeek
  };
})();

/* ---------- clover hunt game (opens on top of the page, returns here when it ends) ---------- */
(function () {
  const host = $("#huntHost"), btn = $("#cloverHit"), toast = $("#toast");
  const fx = () => window.__stageFx;
  let hunt = null, toastTimer = 0;
  const say = (msg, img, link) => {
    toast.textContent = "";
    if (img) { const i = document.createElement("img"); i.src = img; i.alt = ""; toast.appendChild(i); }
    const box = document.createElement("div"), t = document.createElement("span"); t.textContent = msg; box.appendChild(t);
    if (link) {
      const a = document.createElement("a"); a.href = link.href; a.textContent = link.text; a.addEventListener("click", () => { toast.hidden = true; });
      box.appendChild(document.createElement("br")); box.appendChild(a);
    }
    toast.appendChild(box); toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, link ? 9000 : 4600);
  };
  function leave(kind, extra) {
    host.hidden = true; document.body.classList.remove("hunting");
    const f = fx();
    if (f) {                                                    // the clover is back in the hands
      f.hide = false;
      if (kind === "won") { f.burstStart = performance.now(); setTimeout(() => { f.burstStart = null; f.redraw(); }, 1800); }
      f.redraw();
    }
    btn.focus({ preventScroll: true });
    if (kind === "won" && window.__lure) window.__lure.markWon();
    if (kind === "won") say("Luck found you. It was never meant to stay, so pass it on.", extra && extra.img,
      projById("clover-handover") ? { href: projURL("clover-handover"), text: "Where does this clover come from?" } : null);
  }
  const ensureHunt = () => window.createHunt ? Promise.resolve() : new Promise((ok, fail) => {   // on a real site, hunt.js is loaded only when someone plays
    const s = document.createElement("script"); s.src = "hunt.js"; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
  });
  function open() {
    if (!document.getElementById("huntFonts")) {                // the game’s fonts load only when someone plays
      const l = document.createElement("link"); l.id = "huntFonts"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap";
      document.head.appendChild(l);
    }
    toast.hidden = true;
    if (window.__lure) window.__lure.markTouched();
    ensureHunt().then(() => {
      if (!hunt) hunt = createHunt(host.attachShadow({ mode: "open" }), leave);
      const f = fx(); if (f) { f.hide = true; f.redraw(); }       // while you play, the hands wait with nothing in them
      host.hidden = false; document.body.classList.add("hunting");
      hunt.start(); hunt.focusExit();
    }).catch(() => say("The game could not be loaded. Please try again."));
  }
  btn.addEventListener("click", open);
})();
route();
if (view === "home" && !location.hash) setActive("biography");
