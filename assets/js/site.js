/* Renders the portfolio from data.js. No build step: edit data.js, commit, done. */
(function () {
  const P = window.PROFILE, D = window.DOMAINS, PR = window.PROJECTS;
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
  const sortP = (a, b) => (ORDER[a.kind] - ORDER[b.kind]) || ((b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const inDomain = (k) => PR.filter((p) => p.domains[0] === k).sort(sortP);
  const alsoIn = (k) => PR.filter((p) => p.domains[0] !== k && p.domains.includes(k)).sort(sortP);

  const I = {
    pin: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    mail: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    gh: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    li: '<svg class="ico" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    arrow: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    cap: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
    badge: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    doc: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h6"/></svg>'
  };

  function slot(title, body) {
    if (!EDIT) return "";
    return `<div class="slot" role="note"><b>Placeholder: ${esc(title)}</b>${body}</div>`;
  }

  /* ---------- seeded level trace (hero and card covers) ---------- */
  function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return Math.abs(h); }
  function tracePath(seed, W, H, n, floor, eventsN) {
    let x = seed % 233280 || 7;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    const events = [];
    for (let e = 0; e < eventsN; e++) {
      const a = Math.floor(rnd() * (n - 30)) + 5;
      events.push([a, a + 8 + Math.floor(rnd() * 24), H * (0.25 + rnd() * 0.3)]);
    }
    const pts = [];
    for (let i = 0; i < n; i++) {
      let y = floor + (rnd() - 0.5) * H * 0.1 + Math.sin(i / 9) * H * 0.03;
      for (const [a, b, h] of events) if (i >= a && i <= b) { const t = (i - a) / (b - a); y -= h * Math.sin(Math.PI * t) + (rnd() - 0.5) * H * 0.06; }
      pts.push([(i / (n - 1)) * W, Math.max(4, Math.min(H - 4, y))]);
    }
    return { d: pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" "), events };
  }
  function heroTrace() {
    const W = 1000, H = 150, n = 240, limit = 62;
    const t = tracePath(11, W, H, n, 112, 4);
    const colors = ["#22C55E", "#FFAB00", "#8E33FF", "#00B8D9"];
    const shades = t.events.map(([a, b], i) => `<rect x="${(a / (n - 1)) * W}" y="0" width="${((b - a) / (n - 1)) * W}" height="${H}" fill="${colors[i % 4]}"></rect>`).join("");
    return `<svg class="trace" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Illustration: a sound level trace with classified events rising above a criterion line">
      <g class="events">${shades}</g><line class="limit" x1="0" x2="${W}" y1="${limit}" y2="${limit}"></line>
      <path class="line" d="${t.d}" style="--len:3000"></path></svg>`;
  }
  function cover(p) {
    const c = D[p.domains[0]].color;
    const img = (p.images || [])[0];
    const badge = `<span class="label badge c" style="--c:${c}">${esc(p.area || KIND[p.kind])}</span>`;
    if (img) return `<div class="cover" style="--c:${c}"><img src="${esc(img.src)}" alt="" loading="lazy">${badge}</div>`;
    const t = tracePath(hash(p.id), 400, 200, 90, 150, 2);
    const rects = t.events.map(([a, b]) => `<rect x="${(a / 89) * 400}" y="0" width="${((b - a) / 89) * 400}" height="200"></rect>`).join("");
    return `<div class="cover" style="--c:${c}"><svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">${rects}<line class="limit" x1="0" x2="400" y1="92" y2="92"></line><path class="line" d="${t.d}"></path></svg>${badge}</div>`;
  }

  /* ---------- chrome ---------- */
  function chrome(onHome) {
    const base = onHome ? "" : "index.html";
    const head = document.createElement("header");
    head.className = "site-head";
    head.innerHTML = `
      ${EDIT ? `<div class="edit-banner"><div class="wrap" style="min-height:0">Edit mode: placeholders are visible. Visitors do not see them.&nbsp;<a href="?edit=0">Leave edit mode</a></div></div>` : ""}
      <div class="wrap">
        <a class="brand" href="${base}#home"><span class="mark">MA</span>${esc(P.name)}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${I.menu}</button>
        <nav class="nav" id="nav" aria-label="Main">
          ${Object.entries(D).map(([k, d]) => `<a href="${base}#${k}">${esc(d.short)}</a>`).join("")}
          <a href="${base}#experience">Experience</a>
          <a class="cta" href="${base}#contact">Contact</a>
        </nav>
      </div>`;
    document.body.prepend(head);
    const skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
    document.body.prepend(skip);
    const btn = head.querySelector(".menu-btn"), nav = head.querySelector(".nav");
    btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }));

    const foot = document.createElement("footer");
    foot.className = "site-foot";
    foot.innerHTML = `<div class="wrap"><span>${esc(P.name)}, ${esc(P.credential)}. ${esc(P.title)}, ${esc(P.location)}.</span><span><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></span></div>`;
    document.body.append(foot);
  }

  function socials() {
    const out = [`<a class="icon-btn" href="${esc(P.github)}" aria-label="GitHub">${I.gh}</a>`];
    if (P.linkedin) out.push(`<a class="icon-btn" href="${esc(P.linkedin)}" aria-label="LinkedIn">${I.li}</a>`);
    out.push(`<a class="icon-btn" href="mailto:${esc(P.email)}" aria-label="Email">${I.mail}</a>`);
    return out.join("");
  }

  function pcard(p) {
    const c = D[p.domains[0]].color;
    const sub = p.area ? p.area : p.stack.slice(0, 3).join(" · ");
    return `<a class="pcard" href="project.html?id=${esc(p.id)}" style="--c:${c}">
      ${cover(p)}
      <div class="body"><h3>${esc(p.title)}</h3><div class="sub">${esc(sub)}</div><p class="sum">${esc(p.summary)}</p></div>
      <div class="tags labels">${p.tags.slice(0, 5).map((t) => `<span class="label">${esc(t)}</span>`).join("")}</div>
      <div class="foot"><span>View case study</span><span class="src">${p.repo ? "Code on GitHub" : I.arrow}</span></div>
    </a>`;
  }

  /* ---------- home ---------- */
  function home() {
    chrome(true);
    const X = window.EXPERIENCE, E = window.EDUCATION, C = window.CERTIFICATIONS, S = window.SKILLS;
    const prodCount = PR.filter((p) => p.kind === "production").length;
    const heroSkills = ["Python", "SQL", "TensorFlow / Keras", "scikit-learn", "LangChain", "RAG", "Gemini", "OpenAI", "Azure ML", "Azure Databricks", "Azure Functions", "Power BI", "FastAPI", "MongoDB", "GeoPandas", "Statistics"];
    const outcomes = [
      { big: "95.3%", what: "Noise classification accuracy", where: "10-model CNN ensemble, 4,730 held-out clips", id: "noise-event-classifier" },
      { big: "17,000+", what: "Regulatory filings made searchable", where: "RAG assistant with cited answers", id: "auc-rag-assistant" },
      { big: "1 day → 5 min", what: "Analysis time per monitoring site", where: "Parameterized noise pipeline", id: "transportation-noise-pipeline" },
      { big: "15 years", what: "Field survey archive structured", where: "ISO 14224 equipment records pipeline", id: "equipment-records-pipeline" }
    ];
    const media = P.introVideo
      ? `<div class="card"><iframe class="video" src="${esc(P.introVideo)}" title="Video introduction" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
      : slot("Avatar intro video (16:9)", "Upload it to YouTube as unlisted, then paste its embed URL into <code>PROFILE.introVideo</code> in <code>assets/js/data.js</code>. It will appear here above the trace card.");

    $("#main").innerHTML = `
      <section class="hero" id="home"><div class="wrap hero-grid">
        <div>
          <h1>Hi! This is <span class="name">${esc(P.name)}</span>, a <span class="role">${esc(P.title)}</span></h1>
          <div class="loc">${I.pin}${esc(P.location)}</div>
          <p class="desc">${esc(P.lede)}</p>
          <div class="socials">${socials()}</div>
          ${!P.linkedin ? slot("LinkedIn", "Set <code>PROFILE.linkedin</code> in <code>assets/js/data.js</code>.") : ""}
          <hr class="dashed">
          <div class="labels">${heroSkills.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div>
          <div class="hero-actions">
            <a class="btn dark" href="#environmental">Explore my work</a>
            ${P.resumePdf ? `<a class="btn" href="${esc(P.resumePdf)}">${I.doc} Download resume</a>` : `<a class="btn" href="#experience">${I.doc} View experience</a>`}
          </div>
          ${!P.resumePdf ? slot("Resume PDF", "Add <code>assets/Mohamed_Ghayaas_Anjum_Resume.pdf</code> and set <code>PROFILE.resumePdf</code>.") : ""}
        </div>
        <div class="illus">
          ${media}
          <div class="card">
            <div class="illus-head"><b>From raw signal to a defensible finding</b><span class="label primary">Production ML</span></div>
            ${heroTrace()}
            <div class="legend">
              <span class="label c" style="--c:#118D57">Fauna</span><span class="label c" style="--c:#B76E00">Facility</span>
              <span class="label c" style="--c:#7635DC">Music</span><span class="label c" style="--c:#006C9C">Traffic</span>
              <span class="label c" style="--c:#FF5630">Criterion line</span>
            </div>
          </div>
          <div class="card">
            ${P.headshot ? `<div class="who" style="margin-bottom:16px"><img class="headshot" src="${esc(P.headshot)}" alt="Portrait of ${esc(P.name)}"><div><b>${esc(P.name)}</b><br><span class="muted">${esc(P.credential)}</span></div></div>` : slot("Headshot (square)", "Add <code>assets/img/profile/headshot.jpg</code> and set <code>PROFILE.headshot</code>.")}
            <div class="mini-stats">
              <div><b>${esc(P.years)} yrs</b><span>Experience</span></div>
              <div><b>${prodCount}</b><span>Production systems</span></div>
              <div><b>${PR.length}</b><span>Projects here</span></div>
            </div>
          </div>
        </div>
      </div></section>

      <section class="alt" id="outcomes"><div class="wrap">
        <div class="sec-head"><div class="overline">Selected outcomes</div><h2>Results I can walk you through</h2><p>Each one links to a case study with a diagram of how the system works.</p></div>
        <div class="outcomes">${outcomes.map((o) => `<a class="card outcome" href="project.html?id=${o.id}"><span class="big">${esc(o.big)}</span><span class="what">${esc(o.what)}</span><span class="where">${esc(o.where)}</span></a>`).join("")}</div>
      </div></section>

      ${Object.entries(D).map(([k, d], i) => {
        const items = inDomain(k);
        return `<section id="${k}" class="${i % 2 ? "alt" : ""}"><div class="wrap">
          <div class="sec-head"><div class="overline" style="color:${d.color}">${items.length} projects</div><h2>${esc(d.name)}</h2><p>${esc(d.blurb)}</p></div>
          <div class="grid">${items.map(pcard).join("")}</div>
          ${alsoIn(k).length ? `<div class="also"><span class="muted">Also relevant to ${esc(d.name.toLowerCase())}:</span> ${alsoIn(k).map((p) => `<a href="project.html?id=${esc(p.id)}">${esc(p.title)}</a>`).join("")}</div>` : ""}
        </div></section>`;
      }).join("")}

      <section id="experience" class="${Object.keys(D).length % 2 ? "alt" : ""}"><div class="wrap">
        <div class="sec-head"><div class="overline">${esc(P.years)} years</div><h2>Professional experience</h2></div>
        <div class="xlist">${X.map((r) => `<article class="card xcard">
          <div class="xtop"><div class="xrow"><h3>${esc(r.role)}</h3><span class="dates">${esc(r.period)}</span></div>
          <div class="xorg"><span class="overline">${esc(r.org)}</span><span class="loc">${I.pin}${esc(r.place)}</span></div></div>
          <ul>${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join("")}</div>

        <h3 class="subhead" id="education" style="font-family:var(--font-head);font-weight:800">Education</h3>
        <div class="edu">${E.map((e) => `<div class="card"><div class="ic">${I.cap}</div><h3>${esc(e.what)}</h3><p>${esc(e.where)}, ${esc(e.when)}</p></div>`).join("")}</div>

        <h3 class="subhead" id="certifications" style="font-family:var(--font-head);font-weight:800">Certifications</h3>
        <div class="certs">${C.map((c) => `<div class="card"><div class="edu"><div class="ic" style="margin:0">${I.badge}</div></div><span>${esc(c)}</span></div>`).join("")}</div>

        <h3 class="subhead" id="skills" style="font-family:var(--font-head);font-weight:800">Technical skills</h3>
        <div class="skills">${S.map((g) => `<div class="card"><h3>${esc(g.group)}</h3><div class="labels">${g.items.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div></div>`).join("")}</div>
      </div></section>

      <section id="contact"><div class="wrap contact">
        <div class="card"><h2>Let's talk</h2>
          <p>${esc(P.status)} I'm happy to walk through any of these projects in detail.</p>
          <div class="row"><a class="btn" href="mailto:${esc(P.email)}">${I.mail} ${esc(P.email)}</a>
          ${P.linkedin ? `<a class="btn ghost" href="${esc(P.linkedin)}">LinkedIn</a>` : ""}
          <a class="btn ghost" href="${esc(P.github)}">GitHub</a></div>
        </div>
      </div></section>`;
  }

  /* ---------- project page ---------- */
  function projectPage() {
    chrome(false);
    const p = PR.find((x) => x.id === qs.get("id"));
    if (!p) {
      $("#main").innerHTML = `<section><div class="wrap"><h1>Project not found</h1><p class="muted">That project does not exist. <a href="index.html">Go to the home page</a>.</p></div></section>`;
      return;
    }
    document.title = `${p.title} | ${P.name}`;
    const primary = p.domains[0], d = D[primary];
    const sib = inDomain(primary);
    const i = sib.indexOf(p), prev = sib[i - 1], next = sib[i + 1];
    const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
    const imgs = (p.images || []).map((im) => `<div class="card flush shot"><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy"><div class="fig-cap">${esc(im.caption)}</div></div>`).join("");
    const slots = (p.slots || []).map((s, n) => slot(s, `Add <code>assets/img/projects/${esc(p.id)}-${n + 1}.png</code>, then list it under <code>images</code> for this project in <code>assets/js/data.js</code>.`)).join("");

    $("#main").innerHTML = `
      <div class="p-hero"><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html#home">Home</a><span>/</span><a href="index.html#${primary}">${esc(d.name)}</a></nav>
        <h1>${esc(p.title)}</h1>
        <div class="labels">
          <span class="label primary">${KIND[p.kind]}</span>
          ${p.area ? `<span class="label c" style="--c:${d.color}">${esc(p.area)}</span>` : p.domains.map((k) => `<span class="label c" style="--c:${D[k].color}">${esc(D[k].name)}</span>`).join("")}
          ${p.org ? `<span class="label">${esc(p.org)}</span>` : ""}
        </div>
        <p class="lead">${esc(p.summary)}</p>
      </div></div>
      <div class="wrap p-layout">
        <div class="p-main">
          <div class="card flush"><h2>How it works</h2>
            <div class="diagram"><pre class="mermaid" aria-label="Diagram of how ${esc(p.title)} works">${esc(p.flow)}</pre></div>
            <div class="fig-cap">End-to-end flow of the system.</div></div>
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

  function renderMermaid() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false, securityLevel: "strict", theme: "base",
      flowchart: { curve: "basis", padding: 14, useMaxWidth: true, htmlLabels: true },
      themeVariables: {
        fontFamily: "Public Sans, Segoe UI, sans-serif", fontSize: "15px",
        primaryColor: "#EEF7FE", primaryBorderColor: "#078DEE", primaryTextColor: "#1C252E",
        lineColor: "#919EAB", secondaryColor: "#F4F6F8", tertiaryColor: "#FFFFFF", edgeLabelBackground: "#FFFFFF"
      }
    });
    const els = [...document.querySelectorAll(".mermaid")];
    els.forEach((el) => { el.dataset.src = el.textContent; });
    // Wide left-to-right flows become unreadable when scaled down, so redraw them top-to-bottom.
    const fit = () => els.forEach((el) => {
      const svg = el.querySelector("svg"); if (!svg || !svg.viewBox || !svg.viewBox.baseVal) return;
      const natural = svg.viewBox.baseVal.width, avail = el.clientWidth;
      if (natural > avail * 1.2 && /^\s*flowchart LR/.test(el.dataset.src)) {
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

  ({ home, project: projectPage }[document.body.dataset.page] || home)();
})();
