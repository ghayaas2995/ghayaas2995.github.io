/* Renders the portfolio from data.js and covers.js. No build step: edit data.js, commit, done. */
(function () {
  const P = window.PROFILE, D = window.DOMAINS, PR = window.PROJECTS.filter((p) => !p.hidden), CV = window.COVERS || {};
  const qs = new URLSearchParams(location.search);

  // Edit mode shows placeholders. On with ?edit=1, off with ?edit=0.
  try {
    if (qs.get("edit") === "1") sessionStorage.setItem("edit", "1");
    if (qs.get("edit") === "0") sessionStorage.removeItem("edit");
  } catch (e) {}
  let EDIT = qs.get("edit") === "1";
  try { EDIT = EDIT || sessionStorage.getItem("edit") === "1"; } catch (e) {}

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel) => document.querySelector(sel);
  const KIND = { production: "Professional work", personal: "Personal project", academic: "ML project" };
  const ORDER = { production: 0, personal: 1, academic: 2 };
  const inCat = (k) => PR.filter((p) => p.domains[0] === k).sort((a, b) => ORDER[a.kind] - ORDER[b.kind]);

  const I = {
    pin: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    mail: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    gh: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    li: '<svg class="ico" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    arrow: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M10 14 20 4M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    cap: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    doc: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h6"/></svg>',
    folder: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    check: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>'
  };

  function slot(title, body) {
    if (!EDIT) return "";
    return `<div class="slot" role="note"><b>Placeholder: ${esc(title)}</b>${body}</div>`;
  }

  /* ---------- chrome: top bar + category tabs ---------- */
  function chrome(activeCat) {
    const head = document.createElement("header");
    head.className = "site-head";
    head.innerHTML = `
      ${EDIT ? `<div class="edit-banner"><div class="wrap">Edit mode: placeholders are visible. Visitors do not see them.&nbsp;<a href="?edit=0">Leave edit mode</a></div></div>` : ""}
      <div class="wrap bar">
        <a class="brand" href="index.html">${esc(P.name)}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${I.menu}</button>
        <nav class="nav" id="nav" aria-label="Profile">
          <a href="index.html#experience">Experience</a>
          <a href="index.html#education">Education</a>
          <a href="index.html#certifications">Certifications</a>
          <a href="index.html#skills">Skills</a>
          <a class="cta" href="index.html#contact">Contact</a>
        </nav>
      </div>
      <div class="tabs-wrap"><div class="wrap tabs-row"><span class="tabs-label" title="Projects and case studies">${I.folder}<span>Projects</span></span><nav class="tabs" aria-label="Projects and case studies by category">
        ${Object.entries(D).map(([k, d]) => `<a href="category.html?c=${k}" style="--c:${d.color}" ${k === activeCat ? 'aria-current="page"' : ""}>${esc(d.short)}<span class="n">${inCat(k).length}</span></a>`).join("")}
      </nav></div></div>`;
    document.body.prepend(head);
    const skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
    document.body.prepend(skip);
    const btn = head.querySelector(".menu-btn"), nav = head.querySelector(".nav");
    btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));
    const cur = head.querySelector('.tabs [aria-current="page"]');
    if (cur) cur.scrollIntoView({ block: "nearest", inline: "center" });

    const foot = document.createElement("footer");
    foot.className = "site-foot";
    foot.innerHTML = `<div class="wrap"><span>${esc(P.name)}, ${esc(P.credential)}. ${esc(P.title)}, ${esc(P.location)}.</span><span>Project cover photos are Creative Commons images, credited on each project page.</span></div>`;
    document.body.append(foot);
  }

  function socials() {
    const out = [`<a class="icon-btn" href="${esc(P.github)}" aria-label="GitHub">${I.gh}</a>`];
    if (P.linkedin) out.push(`<a class="icon-btn" href="${esc(P.linkedin)}" aria-label="LinkedIn">${I.li}</a>`);
    out.push(`<a class="icon-btn" href="mailto:${esc(P.email)}" aria-label="Email">${I.mail}</a>`);
    return out.join("");
  }

  function coverHTML(p) {
    const c = D[p.domains[0]].color, cv = CV[p.id];
    const src = cv ? cv.src : (p.images && p.images[0] && p.images[0].src);
    const badge = `<span class="label badge c" style="--c:${c}">${esc(p.area || KIND[p.kind])}</span>`;
    return `<div class="cover" style="--c:${c}">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : ""}${badge}</div>`;
  }

  function pcard(p) {
    const c = D[p.domains[0]].color;
    return `<a class="pcard" href="project.html?id=${esc(p.id)}" style="--c:${c}">
      ${coverHTML(p)}
      <div class="body"><h3>${esc(p.title)}</h3><div class="sub">${esc(p.stack.slice(0, 3).join(" · "))}</div><p class="sum">${esc(p.summary)}</p></div>
      <div class="tags labels">${p.tags.slice(0, 5).map((t) => `<span class="label">${esc(t)}</span>`).join("")}</div>
      <div class="foot"><span>View case study</span><span class="src">${p.repo ? "Code on GitHub" : I.arrow}</span></div>
    </a>`;
  }

  /* ---------- home: profile, experience, education, certifications, skills, contact ---------- */
  function home() {
    chrome(null);
    const X = window.EXPERIENCE, E = window.EDUCATION, C = window.CERTIFICATIONS, S = window.SKILLS;
    const prodCount = PR.filter((p) => p.kind === "production").length;
    const deployedCount = PR.filter((p) => p.deployed).length;
    const heroSkills = ["Python", "SQL", "TensorFlow / Keras", "scikit-learn", "LangChain", "RAG", "Gemini", "OpenAI", "Azure ML", "Azure Databricks", "Azure Functions", "Power BI", "FastAPI", "MongoDB", "GeoPandas", "Statistics"];
    const first = Object.keys(D)[0];
    const video = P.introVideo
      ? `<div class="card video-card"><iframe class="video" src="${esc(P.introVideo)}" title="Video introduction" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
      : slot("Avatar intro video (16:9)", "Upload it to YouTube as unlisted, then paste its embed URL into <code>PROFILE.introVideo</code> in <code>assets/js/data.js</code>.");

    $("#main").innerHTML = `
      <section class="hero" id="home"><div class="wrap hero-grid">
        <div>
          <h1>${P.title.split("|").map((t) => `<span class="seg">${esc(t.trim())}</span>`).join('<span class="sep"> | </span>')}</h1>
          ${P.tagline ? `<p class="tagline">${esc(P.tagline)}</p>` : ""}
          <div class="loc">${I.pin}${esc(P.location)}</div>
          <p class="desc">${esc(P.lede)}</p>
          <div class="socials">${socials()}</div>
          ${!P.linkedin ? slot("LinkedIn", "Set <code>PROFILE.linkedin</code> in <code>assets/js/data.js</code>.") : ""}
          <hr class="dashed">
          <div class="labels">${heroSkills.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div>
          <div class="hero-actions">
            <a class="btn dark" href="category.html?c=${first}">Explore my projects</a>
            ${P.resumePdf ? `<a class="btn" href="${esc(P.resumePdf)}">${I.doc} Download resume</a>` : `<a class="btn" href="#experience">${I.doc} View experience</a>`}
          </div>
          ${!P.resumePdf ? slot("Resume PDF", "Add <code>assets/Mohamed_Ghayaas_Anjum_Resume.pdf</code> and set <code>PROFILE.resumePdf</code>.") : ""}
        </div>
        <div class="portrait-col">
          ${video}
          <figure class="portrait card">
            ${P.headshot ? `<img src="${esc(P.headshot)}" alt="Portrait of ${esc(P.name)}">` : slot("Headshot", "Set <code>PROFILE.headshot</code>.")}
            <div class="mini-stats">
              <div><b>${prodCount}</b><span>Professional projects</span></div>
              <div><b>${deployedCount}</b><span>Deployed systems</span></div>
              <div><b>30+</b><span>ML projects</span></div>
            </div>
          </figure>
        </div>
      </div></section>

      <section id="experience" class="alt"><div class="wrap">
        <div class="sec-head"><h2>Professional experience</h2></div>
        <div class="xlist">${X.map((r) => `<article class="card xcard">
          <div class="xtop"><div class="xrow"><h3>${esc(r.role)}</h3><span class="dates">${esc(r.period)}</span></div>
          <div class="xorg"><span class="overline">${esc(r.org)}</span><span class="loc">${I.pin}${esc(r.place)}</span></div></div>
          <ul>${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join("")}</div>
      </div></section>

      <section id="education"><div class="wrap edu-grid">
        <div class="edu-intro"><h2>Education</h2>
          <p>My international engineering degrees are assessed by World Education Services (WES) as equivalent to Canadian credentials.</p></div>
        <div class="edu-list">${E.map((e) => `<article class="card ecard">
          <div class="etop"><span class="logo${e.logo ? " img" : ""}">${e.logo ? `<img src="${esc(e.logo)}" alt="${esc(e.where)} logo">` : I.cap}</span>${e.wes ? `<span class="label success">${I.check} Verified by WES</span>` : ""}</div>
          <div class="xrow"><h3>${esc(e.what)}</h3><span class="dates">${esc(e.when)}</span></div>
          <div class="xorg"><span class="overline">${esc(e.where)}</span><span class="loc">${I.pin}${esc(e.place)}</span></div>
          ${e.note ? `<p class="enote">${esc(e.note)}</p>` : ""}
        </article>`).join("")}</div>
      </div></section>

      <section id="certifications" class="alt"><div class="wrap">
        <div class="sec-head"><h2>Certifications</h2></div>
        <div class="cert-grid">${C.map((c) => {
          const inner = `<div class="ctop"><span class="cmark" style="--c:${esc(c.color)}">${esc(c.mark)}</span></div>
            <div class="cbody"><h3>${esc(c.title)}</h3><p class="corg">${esc(c.org)}</p></div>
            <div class="cfoot">${c.url ? `${esc(c.linkText || "View credential")} ${I.ext}` : EDIT ? `<span class="slot-inline">Add link in CERTIFICATIONS.url</span>` : `<span>Credential available on request</span>`}</div>`;
          return c.url ? `<a class="card ccard" href="${esc(c.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="card ccard">${inner}</div>`;
        }).join("")}</div>
      </div></section>

      <section id="skills"><div class="wrap">
        <div class="sec-head"><h2>Technical skills</h2></div>
        <div class="skills">${S.map((g) => `<div class="card"><h3>${esc(g.group)}</h3><div class="labels">${g.items.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div></div>`).join("")}</div>
      </div></section>

      <section id="contact"><div class="wrap contact">
        <div class="card"><h2>Let's talk</h2>
          <p>${esc(P.status)} I'm eager to learn about your team's goals and discover how I can add value to your organization, and I'd welcome a conversation.</p>
          <div class="row"><a class="btn" href="mailto:${esc(P.email)}">${I.mail} ${esc(P.email)}</a>
          ${P.linkedin ? `<a class="btn ghost" href="${esc(P.linkedin)}">LinkedIn</a>` : ""}
          <a class="btn ghost" href="${esc(P.github)}">GitHub</a></div>
        </div>
      </div></section>`;
  }

  /* ---------- category page ---------- */
  function categoryPage() {
    const key = qs.get("c");
    chrome(key);
    const d = D[key];
    if (!d) { notFound("That category does not exist.", "index.html", "Go to the home page"); return; }
    document.title = `${d.name} | ${P.name}`;
    const items = inCat(key);
    $("#main").innerHTML = `
      <div class="cat-hero" style="--c:${d.color}"><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><span>${esc(d.name)}</span></nav>
        <h1>${esc(d.name)}</h1>
        <p class="lead">${esc(d.blurb)}</p>
        <div class="labels" style="margin-top:18px"><span class="label c" style="--c:${d.color}">${items.length} projects</span></div>
      </div></div>
      <section><div class="wrap"><div class="grid">${items.map(pcard).join("")}</div></div></section>`;
  }

  /* ---------- project page ---------- */
  function projectPage() {
    const p = PR.find((x) => x.id === qs.get("id"));
    chrome(p ? p.domains[0] : null);
    if (!p) { notFound("That project does not exist.", "index.html", "Go to the home page"); return; }
    document.title = `${p.title} | ${P.name}`;
    const key = p.domains[0], d = D[key], cv = CV[p.id];
    const sib = inCat(key);
    const i = sib.indexOf(p), prev = sib[i - 1], next = sib[i + 1];
    const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
    const imgs = (p.images || []).map((im) => `<div class="card flush shot"><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy"><div class="fig-cap">${esc(im.caption)}</div></div>`).join("");
    const slots = (p.slots || []).map((s, n) => slot(s, `Add <code>assets/img/projects/${esc(p.id)}-${n + 1}.png</code>, then list it under <code>images</code> for this project in <code>assets/js/data.js</code>.`)).join("");
    const diagram = (title, src, cap) => `<div class="card flush"><h2>${title}</h2><div class="diagram"><pre class="mermaid" aria-label="${esc(title)} diagram">${esc(src)}</pre></div><div class="fig-cap">${cap}</div></div>`;

    $("#main").innerHTML = `
      <div class="p-hero"><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="category.html?c=${key}">${esc(d.name)}</a></nav>
        <h1>${esc(p.title)}</h1>
        <div class="labels">
          <span class="label primary">${KIND[p.kind]}</span>
          <span class="label c" style="--c:${d.color}">${esc(p.area || d.name)}</span>
        </div>
        <p class="lead">${esc(p.summary)}</p>
      </div></div>
      <div class="wrap p-layout">
        <div class="p-main">
          ${cv ? `<figure class="card flush banner"><img src="${esc(cv.src)}" alt="">
            <figcaption class="credit">Cover photo: <a href="${esc(cv.source)}" target="_blank" rel="noopener">${esc(cv.title)}</a> by ${esc(cv.creator)}, <a href="${esc(cv.licenseUrl)}" target="_blank" rel="noopener">${esc(cv.license)}</a>. Illustrative only.</figcaption></figure>` : ""}
          ${p.arch ? diagram("Production system design", p.arch, p.kind === "production" ? "Components and data flow of the system as built." : "Components and data flow.") : ""}
          ${diagram("How it works", p.flow, "End-to-end flow of the method.")}
          <div class="card">
            <h2>The problem</h2><p>${esc(p.problem)}</p>
            <h2 style="margin-top:28px">What I built</h2>${list(p.built)}
            ${p.results && p.results.length ? `<h2 style="margin-top:28px">Results</h2>${list(p.results)}` : ""}
            ${p.talking ? `<div class="ask"><b>Ask me about this</b><p>${esc(p.talking)}</p></div>` : ""}
          </div>
          ${p.impact ? `<div class="impact"><h2>Business impact</h2><p>${esc(p.impact)}</p></div>` : ""}
          ${imgs}${slots}
        </div>
        <aside class="p-side" aria-label="Project facts">
          <div class="card"><h3>Tech stack</h3><div class="labels">${p.stack.map((s) => `<span class="label primary">${esc(s)}</span>`).join("")}</div></div>
          <div class="card"><h3>Skills shown</h3><div class="labels">${p.tags.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div></div>
          <div class="card"><h3>Source</h3>
            ${p.repo ? `<a class="btn dark" href="${esc(p.repo)}">${I.gh} View code on GitHub</a>` : `<p>${esc(p.note || "Code is private and available on request.")}</p>`}
            ${p.repo && p.note ? `<p style="margin-top:12px">${esc(p.note)}</p>` : ""}</div>
          <div class="card"><h3>Discuss this project</h3><a class="btn" href="mailto:${esc(P.email)}?subject=${encodeURIComponent("About: " + p.title)}">${I.mail} Email me</a></div>
        </aside>
      </div>
      <div class="wrap"><nav class="pager" aria-label="More in ${esc(d.name)}">
        <div>${prev ? `<a class="card" href="project.html?id=${prev.id}"><small>Previous in ${esc(d.name)}</small><b>${esc(prev.title)}</b></a>` : ""}</div>
        <div class="next">${next ? `<a class="card" href="project.html?id=${next.id}"><small>Next in ${esc(d.name)}</small><b>${esc(next.title)}</b></a>` : ""}</div>
      </nav></div>`;
    renderMermaid();
  }

  function notFound(msg, href, label) {
    $("#main").innerHTML = `<section><div class="wrap"><h1>Not found</h1><p class="muted">${esc(msg)} <a href="${href}">${label}</a>.</p></div></section>`;
  }

  function renderMermaid() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false, securityLevel: "strict", theme: "base",
      flowchart: { curve: "basis", padding: 14, useMaxWidth: true, htmlLabels: true },
      themeVariables: {
        fontFamily: "Public Sans, Segoe UI, sans-serif", fontSize: "15px",
        primaryColor: "#EEF7FE", primaryBorderColor: "#078DEE", primaryTextColor: "#1C252E",
        lineColor: "#919EAB", secondaryColor: "#F4F6F8", tertiaryColor: "#F9FAFB",
        clusterBkg: "#F9FAFB", clusterBorder: "#C4CDD5", edgeLabelBackground: "#FFFFFF"
      }
    });
    const els = [...document.querySelectorAll(".mermaid")];
    els.forEach((el) => { el.dataset.src = el.textContent; });
    // Wide left-to-right diagrams become unreadable when scaled down, so redraw them top-to-bottom.
    const fit = () => els.forEach((el) => {
      const svg = el.querySelector("svg"); if (!svg || !svg.viewBox || !svg.viewBox.baseVal) return;
      if (svg.viewBox.baseVal.width > el.clientWidth * 1.2 && /^\s*flowchart LR/.test(el.dataset.src)) {
        el.removeAttribute("data-processed");
        el.textContent = el.dataset.src.replace(/^\s*flowchart LR/, "flowchart TB");
        el.dataset.src = el.textContent;
        window.mermaid.run({ nodes: [el] }).catch(() => { el.style.visibility = "visible"; });
      }
    });
    window.mermaid.run({ nodes: els }).then(fit).catch(() => {
      els.forEach((el) => { el.style.visibility = "visible"; });
    });
  }

  ({ home, category: categoryPage, project: projectPage }[document.body.dataset.page] || home)();
})();
