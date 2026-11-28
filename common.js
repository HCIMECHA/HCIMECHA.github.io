/* common.js : 홈(index.html)과 프로젝트 페이지(projects/*.html)가 같이 쓰는 코드입니다. 내용은 content.js 에서 고치세요.
   SITE_ROOT: 프로젝트 페이지는 한 단계 아래 폴더에 있으므로 "../" 를 붙여 assets/ 경로를 맞춥니다. */
const ROOT = window.SITE_ROOT || "";
const u = s => !s || /^(https?:|mailto:|tel:|data:|#|\/)/i.test(s) ? (s || "") : ROOT + s;   // 사이트 안 경로에만 ROOT 를 붙임
const projURL = id => ROOT + "projects/" + id + ".html" + (/[?&]preview\b/.test(location.search) ? "?preview" : "");
const pubAnchor = id => "pub-" + String(id).toLowerCase().replace(/[^a-z0-9]+/g, "");   // J.1 → pub-j1
const pubURL = id => ROOT + "index.html#" + pubAnchor(id);
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const GHOST = '<svg class="ghost" aria-hidden="true"><use href="#clover"/></svg>';
/* 보여 줄 프로젝트: public 이 false 인 것은 빼고 (주소에 ?preview 를 붙이면 포함), date 가 최신인 것이 위로. date 가 없으면 맨 아래 */
const PREVIEW = /[?&]preview\b/.test(location.search);
const SHOWN_PROJECTS = PROJECTS.map((p, i) => [p, i]).filter(([p]) => PREVIEW || p.public !== false)
  .sort(([a, i], [b, j]) => String(b.date || "").localeCompare(String(a.date || "")) || i - j).map(([p]) => p);
const projById = id => SHOWN_PROJECTS.find(p => p.id === id);
/* Skills ↔ 프로젝트 연결: 프로젝트 stack 항목이 SKILLS 이름과 같거나 "이름 + 공백"으로 시작하면 그 스킬로 연결됩니다
   ("Arduino Mega" → Arduino, "Raspberry Pi 4B" → Raspberry Pi). 연결된 칩은 #해시태그 링크가 됩니다 */
const normName = s => String(s).toLowerCase().replace(/\s+/g, " ").trim();
const ALL_SKILLS = SKILLS.flatMap(([, v]) => v);
const skillSlug = s => "skill-" + normName(s).replace(/\+/g, "p").replace(/#/g, "sharp").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");   // C# → skill-csharp
const skillOf = item => ALL_SKILLS.find(k => { const a = normName(item), b = normName(k); return a === b || a.startsWith(b + " "); });
const projectsUsing = skill => SHOWN_PROJECTS.filter(p => (Array.isArray(p.stack) ? p.stack : []).some(x => skillOf(x) === skill));
const skillURL = s => ROOT + "index.html#" + skillSlug(s);
const slotImg = (img, alt = "") => img ? `<img src="${esc(u(img))}" alt="${esc(alt)}" loading="lazy">` : GHOST;
const paras = s => (Array.isArray(s) ? s : [s]).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join("");
const firstPara = s => Array.isArray(s) ? (s[0] || "") : (s || "");
/* rich blocks for a project page: text, steps (story spine), items (bullets), cards (characters), timeline (with images) */
function blocksHTML(list) {
  return (list || []).map(b => {
    let h = `<h2>${esc(b.title)}</h2>`;
    if (b.text) h += paras(b.text);
    if (b.steps) h += `<ol class="spine">${b.steps.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ol>`;
    if (b.items) h += `<ul>${b.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (b.cards) h += `<div class="cards">${b.cards.map(c => `<article class="ccard"><div class="ph">${c.img ? `<img class="${c.pix ? "pix" : ""}" src="${esc(u(c.img))}" alt="${esc(c.name)}" loading="lazy">` : ""}</div><div class="tx"><h3>${esc(c.name)}</h3><p class="role">${esc(c.role)}</p><p>${esc(c.text)}</p></div></article>`).join("")}</div>`;
    if (b.timeline) h += `<ol class="tl">${b.timeline.map(t => `<li><div class="when">${esc(t.when)}</div><div><strong>${esc(t.title)}</strong><p>${esc(t.text)}</p>${(t.imgs || []).length ? `<div class="tlimgs">${t.imgs.map(x => `<img class="${t.pix ? "pix" : ""}" src="${esc(u(x))}" alt="${esc(t.title)}" loading="lazy">`).join("")}</div>` : ""}</div></li>`).join("")}</ol>`;
    return h;
  }).join("");
}

function pill(label, url, external) {
  return url
    ? `<a class="pill" href="${esc(u(url))}"${external ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`
    : `<span class="pill off" aria-disabled="true" title="Link coming soon">${esc(label)}</span>`;
}

/* ---------- project page ----------
   order: title → state → overview (topic, keywords, abstract) → facts (category, stack, role…)
          → main figure → video → details (photo + text) → sections → gallery → related pubs/awards
   Every field is optional: whatever is empty is simply not drawn. See templates/README.md. */
const list = v => (Array.isArray(v) ? v : [v]).filter(Boolean);
const chipList = v => `<ul class="chips">${list(v).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const stackList = v => `<ul class="chips">${list(v).map(x => { const k = skillOf(x);
  return k ? `<li class="linked"><a href="${skillURL(k)}" title="All projects using ${esc(k)}">#${esc(x)}</a></li>` : `<li>${esc(x)}</li>`; }).join("")}</ul>`;
/* YouTube / Vimeo links become an embedded player, .mp4/.webm become <video>, anything else stays a link */
function videoHTML(url, caption) {
  if (!url) return "";
  let m, frame = "";
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/)))
    frame = `https://www.youtube-nocookie.com/embed/${m[1]}`;
  else if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    frame = `https://player.vimeo.com/video/${m[1]}`;
  const cap = caption ? `<figcaption>${esc(caption)}</figcaption>` : "";
  if (frame) return `<figure class="vid"><div class="frame"><iframe src="${esc(frame)}" title="${esc(caption || "Project video")}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>${cap}</figure>`;
  if (/\.(mp4|webm|ogg)(\?|#|$)/i.test(url)) return `<figure class="vid"><div class="frame"><video src="${esc(u(url))}" controls playsinline preload="metadata"></video></div>${cap}</figure>`;
  return `<p>${pill("Watch the video", url, true)}</p>`;
}
function mediaHTML(srcs, alt, pix) {
  return list(srcs).map(x => /\.(mp4|webm)(\?|#|$)/i.test(x)
    ? `<video src="${esc(u(x))}" controls playsinline muted loop preload="metadata"></video>`
    : `<img class="${pix ? "pix" : ""}" src="${esc(u(x))}" alt="${esc(alt || "")}" loading="lazy">`).join("");
}
function stateHTML(s) {
  if (!s) return "";
  if (typeof s === "string") return `<p class="pstate">${esc(s)}</p>`;
  const name = s.name ? (s.url ? `<a href="${esc(u(s.url))}"${s.url.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}><b>${esc(s.name)}</b></a>` : `<b>${esc(s.name)}</b>`) : "";
  return `<p class="pstate">${esc(s.text || "")}${s.text && name ? " " : ""}${name}${name ? "." : ""}</p>`;
}
function renderProject(p, el) {
  const i = SHOWN_PROJECTS.indexOf(p), prev = SHOWN_PROJECTS[i - 1], next = SHOWN_PROJECTS[i + 1];
  const pubs = PUBS.filter(x => x.project === p.id);
  const awards = AWARDS.filter(x => x.project === p.id);
  const facts = [
    ["Category", p.category && chipList(p.category)],
    ["Tech stack", p.stack && stackList(p.stack)],
    ["My role", p.role && esc(p.role)],
    ["Period", p.period && esc(p.period)],
    ["Team", p.members && esc(p.members)]
  ].filter(f => f[1] && f[1] !== '<ul class="chips"></ul>');
  const links = list(p.links).filter(l => l && l.label);
  const embedded = p.video && videoHTML(p.video).startsWith("<figure");
  el.innerHTML = `
    <a class="back" href="${ROOT}index.html#projects">Back to projects</a>
    <h1>${esc(p.title)}</h1>
    <div class="meta"><span class="ptag">${esc(p.tag)}</span>${p.period ? `<span>${esc(p.period)}</span>` : ""}</div>
    ${stateHTML(p.state)}
    <div class="pills">${links.map(l => pill(l.label, l.url, true)).join("")}${p.video && !embedded ? pill("Video", p.video, true) : ""}${p.legacy ? pill("Previous project page", p.legacy, true) : ""}</div>
    <h2>Overview</h2>
    ${p.topic || list(p.keywords).length ? `<div class="ptopic">${p.topic ? `<p class="topic"># ${esc(p.topic)}</p>` : ""}${list(p.keywords).length ? `<p class="kw"># ${list(p.keywords).map(esc).join(", ")}</p>` : ""}</div>` : ""}
    ${p.summary ? paras(p.summary) : `<p class="todo">The project description is coming soon.</p>`}
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
    <figure class="hero"><div class="slot${p.img ? " has-img" : ""}"${p.img ? "" : ' aria-hidden="true"'}>${slotImg(p.img, p.imgAlt || p.title)}</div>${p.imgCaption ? `<figcaption>${esc(p.imgCaption)}</figcaption>` : ""}</figure>
    ${p.video ? `<h2>Video</h2>${videoHTML(p.video, p.videoCaption)}` : ""}
    ${list(p.details).length ? `<h2>${esc(p.detailsTitle || "Details")}</h2><div class="details">${list(p.details).map((d, k) => `
      <section class="detail${d.layout === "wide" ? " wide" : k % 2 ? " flip" : ""}">
        ${d.img || d.imgs ? `<figure class="dmedia${list(d.imgs || d.img).length > 1 ? " multi" : ""}">${mediaHTML(d.imgs || d.img, d.alt || d.title, d.pix)}${d.caption ? `<figcaption>${esc(d.caption)}</figcaption>` : ""}</figure>` : ""}
        <div class="dtext">${d.title ? `<h3>${esc(d.title)}</h3>` : ""}${d.text ? paras(d.text) : ""}${list(d.items).length ? `<ul>${list(d.items).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
      </section>`).join("")}</div>` : ""}
    ${blocksHTML(p.sections)}
    ${(p.gallery || []).length ? `<h2>Gallery</h2><div class="gallery">${p.gallery.map(g => `<figure><img src="${esc(u(g.src))}" alt="${esc(g.alt || "")}" loading="lazy">${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}
    ${pubs.length ? `<h2>Related publications</h2><ul class="rel">${pubs.map(x => `<li><a class="rel-link" href="${pubURL(x.id)}"><span class="idtag">${esc(x.id)}</span><strong>${esc(x.title)}</strong><p class="venue">${esc(x.venue)}</p></a></li>`).join("")}</ul>` : ""}
    ${awards.length ? `<h2>Awards</h2><ul class="rel">${awards.map(a => `<li><span class="idtag">${esc(a.id)}</span><strong>${esc(a.title)}</strong><span class="prize">${esc(a.prize)}</span><p class="venue">${esc(a.when)}</p></li>`).join("")}</ul>` : ""}
    <div class="pn">
      ${prev ? `<a href="${projURL(prev.id)}"><small>Previous project</small>${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a href="${projURL(next.id)}" style="text-align:right"><small>Next project</small>${esc(next.title)}</a>` : ""}
    </div>`;
}

