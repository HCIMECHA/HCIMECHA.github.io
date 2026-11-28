/* project.js : 프로젝트 페이지(projects/<id>.html)를 그리는 코드입니다.
   어떤 프로젝트를 그릴지는 HTML 의 <body data-project="<id>"> 로 정합니다. 내용은 content.js 의 PROJECTS 에서 고치세요. */
(function () {
  const id = document.body.dataset.project;
  const p = projById(id);
  const home = ROOT + "index.html";

  $(".brand").href = home;
  $("#menu").innerHTML = SECTIONS.map(([sid, label]) =>
    `<a href="${home}#${sid}"${sid === "projects" ? ' aria-current="true"' : ""}>${esc(label)}</a>`).join("");
  const menu = $("#menu"), cur = menu.querySelector('[aria-current="true"]');
  if (cur && menu.scrollWidth > menu.clientWidth) menu.scrollLeft = cur.offsetLeft - (menu.clientWidth - cur.offsetWidth) / 2;

  if (!p) {
    $("#proj").innerHTML = `<a class="back" href="${home}#projects">Back to projects</a><h1>${PROJECTS.some(x => x.id === id) ? "Coming soon" : "Project not found"}</h1>
      <p class="todo">${PROJECTS.some(x => x.id === id) ? "This project is not public yet." : `content.js 의 PROJECTS 에 id 가 "${esc(id)}" 인 항목이 없습니다.`}</p>`;
    return;
  }
  renderProject(p, $("#proj"));
  document.title = p.title + " – Eunho Kim";
  const desc = p.topic || firstPara(p.summary);
  if (desc) { const m = document.querySelector('meta[name="description"]'); if (m) m.content = desc; }
})();
