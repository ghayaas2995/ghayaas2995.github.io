/* Renders every page from data.js. No build step: edit data.js, commit, done. */
(function () {
  const P = window.PROFILE, D = window.DOMAINS, PR = window.PROJECTS;
  const qs = new URLSearchParams(location.search);

  // Edit mode shows image and media placeholders. Turn on with ?edit=1, off with ?edit=0.
  try {
    if (qs.get("edit") === "1") sessionStorage.setItem("edit", "1");
    if (qs.get("edit") === "0") sessionStorage.removeItem("edit");
  } catch (e) {}
  let EDIT = qs.get("edit") === "1";
  try { EDIT = EDIT || sessionStorage.getItem("edit") === "1"; } catch (e) {}

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel) => document.querySelector(sel);
  const KIND = { production: "OpenCycle production", personal: "Personal project", academic: "Earlier project" };
  const KIND_ORDER = { production: 0, personal: 1, academic: 2 };
  const byOrder = (a, b) => (KIND_ORDER[a.kind] - KIND_ORDER[b.kind]) || ((b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  function slot(title, path, how) {
    if (!EDIT) return "";
    const body = how ? how : path ? `Add the file at <code>${esc(path)}</code>, then reference it in <code>assets/js/data.js</code>.` : "Edit <code>assets/js/data.js</code> to fill this in.";
    return `<div class="slot" role="note"><b>Placeholder: ${esc(title)}</b>${body}</div>`;
  }

  /* ---------- shared chrome ---------- */
  function chrome(active) {
    const head = document.createElement("header");
    head.className = "site-head";
    head.innerHTML = `
      ${EDIT ? `<div class="edit-banner"><div class="wrap">Edit mode: placeholders are visible. Visitors do not see them. <a href="?edit=0">Leave edit mode</a></div></div>` : ""}
      <div class="wrap">
        <a class="brand" href="index.html">${esc(P.name)} <span>${esc(P.credential)}</span></a>
        <nav class="nav" aria-label="Main">
          <a href="index.html#domains" ${active === "work" ? 'aria-current="page"' : ""}>Work by domain</a>
          <a href="index.html#finder">Find by skill</a>
          <a href="experience.html" ${active === "experience" ? 'aria-current="page"' : ""}>Experience</a>
          <a href="index.html#contact">Contact</a>
        </nav>
      </div>`;
    document.body.prepend(head);
    const skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
    document.body.prepend(skip);

    const foot = document.createElement("footer");
    foot.className = "site-foot";
    foot.innerHTML = `<div class="wrap" id="contact">
      <div><b style="color:var(--ink)">${esc(P.name)}</b><br>${esc(P.title)}, ${esc(P.location)}<br>${esc(P.status)}</div>
      <div>${contactLinks().join("<br>")}</div></div>`;
    document.body.append(foot);
  }

  function contactLinks() {
    const out = [`<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`];
    if (P.linkedin) out.push(`<a href="${esc(P.linkedin)}">LinkedIn</a>`);
    else if (EDIT) out.push(`<span class="slot" style="display:inline-block;padding:4px 8px;margin:0">LinkedIn URL missing: set PROFILE.linkedin</span>`);
    out.push(`<a href="${esc(P.github)}">GitHub</a>`);
    if (P.resumePdf) out.push(`<a href="${esc(P.resumePdf)}">Resume (PDF)</a>`);
    return out;
  }

  function dots(p) {
    return `<span class="dots" aria-hidden="true">${p.domains.map((d) => `<span class="dot" style="--c:${D[d].color}" title="${esc(D[d].name)}"></span>`).join("")}</span>`;
  }

  function row(p) {
    return `<li class="prow"><a href="project.html?id=${esc(p.id)}">
      <div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div>
      <div class="meta"><span class="kind ${p.kind}">${KIND[p.kind]}</span><br>${esc(p.period || "")}<br>${dots(p)}</div>
    </a></li>`;
  }

  /* ---------- hero level trace ---------- */
  function trace() {
    // A synthetic one-minute sound level trace: ambient floor, a few events above a criterion line.
    const W = 1000, H = 120, n = 240, floor = 78, limit = 46;
    let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const events = [[38, 58, 34], [104, 112, 22], [150, 188, 40], [212, 220, 18]];
    const pts = [];
    for (let i = 0; i < n; i++) {
      let y = floor + (rnd() - 0.5) * 14 + Math.sin(i / 9) * 4;
      for (const [a, b, h] of events) if (i >= a && i <= b) { const t = (i - a) / (b - a); y -= h * Math.sin(Math.PI * t) + (rnd() - 0.5) * 8; }
      pts.push([(i / (n - 1)) * W, Math.max(6, Math.min(H - 4, y))]);
    }
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const shades = events.map(([a, b]) => `<rect x="${(a / (n - 1)) * W}" y="0" width="${((b - a) / (n - 1)) * W}" height="${H}"></rect>`).join("");
    return `<svg class="trace" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Illustration: a sound level trace with flagged events rising above a criterion line">
      <g class="events">${shades}</g>
      <line class="limit" x1="0" x2="${W}" y1="${limit}" y2="${limit}"></line>
      <path class="line" d="${d}" style="--len:2600"></path>
    </svg>`;
  }

  /* ---------- pages ---------- */
  function home() {
    chrome("work");
    const counts = {}; Object.keys(D).forEach((k) => (counts[k] = PR.filter((p) => p.domains.includes(k)).length));
    const media = P.introVideo
      ? `<div class="intro-media"><iframe src="${esc(P.introVideo)}" title="Video introduction" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe><div class="caption">A two-minute introduction to my work.</div></div>`
      : `<div class="intro-media">${P.headshot ? `<img class="headshot" src="${esc(P.headshot)}" alt="Portrait of ${esc(P.name)}">` : ""}
          ${slot("Avatar intro video (16:9)", null, "Upload the video to YouTube as unlisted, then paste its embed URL into <code>PROFILE.introVideo</code> in <code>assets/js/data.js</code>. It replaces this panel.")}
          ${!P.headshot ? slot("Headshot (portrait, 4:5)", "assets/img/profile/headshot.jpg") : ""}
          <ul class="facts">
            <li><b>Based in</b><span>${esc(P.location)}. ${esc(P.status)}</span></li>
            <li><b>Experience</b><span>${esc(P.years)} years across environmental acoustics, energy, consulting and IT services</span></li>
            <li><b>Credential</b><span>Engineer in Training with APEGA; diploma in data analytics</span></li>
            <li><b>Projects here</b><span>${PR.length}, from production systems to earlier coursework</span></li>
          </ul></div>`;

    const featured = PR.filter((p) => p.featured).sort(byOrder);
    const tagCount = {};
    PR.forEach((p) => p.tags.forEach((t) => (tagCount[t] = (tagCount[t] || 0) + 1)));
    const topTags = Object.entries(tagCount).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    $("#main").innerHTML = `
      <section class="hero"><div class="wrap hero-grid">
        <div>
          <h1>${esc(P.name)}</h1>
          <p class="role">${esc(P.title)} in ${esc(P.location)}</p>
          <p class="lede">${esc(P.lede)}</p>
          <div class="actions">
            <a class="btn primary" href="#domains">See work by domain</a>
            <a class="btn" href="mailto:${esc(P.email)}">Email me</a>
            ${P.resumePdf ? `<a class="btn" href="${esc(P.resumePdf)}">Download resume</a>` : ""}
          </div>
          ${trace()}
          <p class="small muted" style="margin-top:8px">Most of my work starts here: a raw sensor signal, events that rise above a regulatory limit, and the question of what caused them.</p>
        </div>
        <div>${media}</div>
      </div></section>

      <section id="domains"><div class="wrap">
        <div class="section-head"><div><h2>Work by domain</h2><p>Pick the industry you hire for. Each page lists production work first, then personal and earlier projects.</p></div></div>
        <div class="bands">
          ${Object.entries(D).map(([k, d]) => {
            const top = PR.filter((p) => p.domains.includes(k)).sort(byOrder).slice(0, 3);
            return `<a class="band" href="domain.html?d=${k}" style="--c:${d.color}">
              <span class="swatch"></span>
              <div><h3>${esc(d.name)}</h3><p>${esc(d.blurb)}</p></div>
              <ul>${top.map((p) => `<li>${esc(p.title)}</li>`).join("")}</ul>
              <span class="count">${counts[k]} projects</span></a>`;
          }).join("")}
        </div>
      </div></section>

      <section id="featured"><div class="wrap">
        <div class="section-head"><div><h2>Selected work</h2><p>Each project page has a diagram of how it works, the results, and the stack.</p></div></div>
        <ul class="plist">${featured.map(row).join("")}</ul>
      </div></section>

      <section id="finder"><div class="wrap">
        <div class="section-head"><div><h2>Find by skill</h2><p>Select a skill to see every project that uses it.</p></div></div>
        <div class="chips" role="group" aria-label="Filter projects by skill">
          <button class="chip" type="button" data-tag="" aria-pressed="true">All<span class="n">${PR.length}</span></button>
          ${topTags.map(([t, n]) => `<button class="chip" type="button" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}<span class="n">${n}</span></button>`).join("")}
        </div>
        <p class="finder-status" aria-live="polite"></p>
        <ul class="plist" id="finder-list"></ul>
      </div></section>`;

    const list = $("#finder-list"), status = $(".finder-status");
    function apply(tag) {
      const items = PR.filter((p) => !tag || p.tags.includes(tag)).sort(byOrder);
      list.innerHTML = items.map(row).join("");
      status.textContent = tag ? `${items.length} projects use ${tag}.` : `All ${items.length} projects.`;
      document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.tag === tag)));
    }
    document.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => apply(c.dataset.tag)));
    apply("");
  }

  function domainPage() {
    chrome("work");
    const key = qs.get("d");
    const d = D[key];
    if (!d) { notFound("That domain does not exist.", "index.html#domains", "Go to all domains"); return; }
    document.title = `${d.name} | ${P.name}`;
    const items = PR.filter((p) => p.domains.includes(key)).sort(byOrder);
    const groups = ["production", "personal", "academic"].map((k) => [k, items.filter((p) => p.kind === k)]).filter(([, v]) => v.length);
    const gName = { production: "Production work at OpenCycle", personal: "Personal projects", academic: "Earlier projects (2018 to 2022)" };
    $("#main").innerHTML = `
      <div class="domain-head" style="--c:${d.color}"><div class="wrap">
        <div class="crumb"><a href="index.html#domains">All domains</a></div>
        <h1>${esc(d.name)}</h1>
        <p class="lede">${esc(d.blurb)}</p>
        <p class="muted">${items.length} projects</p>
      </div></div>
      <div class="wrap" style="padding-bottom:64px">
        ${groups.map(([k, v]) => `<h2 class="group-title">${gName[k]}</h2><ul class="plist">${v.map(row).join("")}</ul>`).join("")}
        <p style="margin-top:40px"><a href="index.html#domains">See the other domains</a></p>
      </div>`;
  }

  function projectPage() {
    chrome("work");
    const id = qs.get("id");
    const p = PR.find((x) => x.id === id);
    if (!p) { notFound("That project does not exist.", "index.html#finder", "Browse all projects"); return; }
    document.title = `${p.title} | ${P.name}`;
    const primary = p.domains[0];
    const sib = PR.filter((x) => x.domains.includes(primary)).sort(byOrder);
    const i = sib.indexOf(p), prev = sib[i - 1], next = sib[i + 1];
    const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
    const imgs = (p.images || []).map((im) => `<figure><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy"><figcaption>${esc(im.caption)}</figcaption></figure>`).join("");
    const slots = (p.slots || []).map((s) => slot(s, `assets/img/projects/${p.id}-N.png`)).join("");

    $("#main").innerHTML = `
      <div class="wrap p-head">
        <div class="crumb"><a href="domain.html?d=${primary}">${esc(D[primary].name)}</a></div>
        <h1>${esc(p.title)}</h1>
        <div class="p-meta">
          <span class="kind ${p.kind}">${KIND[p.kind]}</span>
          <span>${esc(p.org)}${p.period ? ", " + esc(p.period) : ""}</span>
          ${p.domains.map((dk) => `<a class="tag-domain" href="domain.html?d=${dk}"><span class="dot" style="--c:${D[dk].color}"></span>${esc(D[dk].name)}</a>`).join("")}
        </div>
        <p class="lede" style="margin-top:20px">${esc(p.summary)}</p>
      </div>
      <div class="wrap">
        <figure><div class="canvas"><pre class="mermaid" aria-label="Diagram of how ${esc(p.title)} works">${esc(p.flow)}</pre></div>
          <figcaption>How it works, end to end.</figcaption></figure>
      </div>
      <div class="wrap p-body">
        <div>
          <h2>The problem</h2><p>${esc(p.problem)}</p>
          <h2>What I built</h2>${list(p.built)}
          ${p.results && p.results.length ? `<h2>Results</h2>${list(p.results)}` : ""}
          ${p.impact ? `<h2>Business impact</h2><p>${esc(p.impact)}</p>` : ""}
          ${p.talking ? `<div class="callout"><p><span class="label">Ask me about this</span>${esc(p.talking)}</p></div>` : ""}
          <div style="margin-top:32px">${imgs}${slots}</div>
        </div>
        <aside class="aside" aria-label="Project facts">
          <div class="block"><h2>Stack</h2><div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>
          <div class="block"><h2>Skills shown</h2><div class="stack">${p.tags.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>
          <div class="block"><h2>Source</h2>${p.repo ? `<a href="${esc(p.repo)}">View the code on GitHub</a>` : `<p class="small" style="margin:0">${esc(p.note || "Code is private.")}</p>`}
            ${p.repo && p.note ? `<p class="small muted" style="margin:8px 0 0">${esc(p.note)}</p>` : ""}</div>
          <div class="block" style="border:0"><h2>Talk to me</h2><a href="mailto:${esc(P.email)}?subject=${encodeURIComponent("About: " + p.title)}">Email about this project</a></div>
        </aside>
      </div>
      <div class="wrap"><nav class="pager" aria-label="More in ${esc(D[primary].name)}">
        <div>${prev ? `<a href="project.html?id=${prev.id}"><small>Previous in ${esc(D[primary].name)}</small><b>${esc(prev.title)}</b></a>` : ""}</div>
        <div class="next">${next ? `<a href="project.html?id=${next.id}"><small>Next in ${esc(D[primary].name)}</small><b>${esc(next.title)}</b></a>` : ""}</div>
      </nav></div>`;
    renderMermaid();
  }

  function experiencePage() {
    chrome("experience");
    const X = window.EXPERIENCE, E = window.EDUCATION, C = window.CERTIFICATIONS, S = window.SKILLS;
    $("#main").innerHTML = `
      <section><div class="wrap">
        <div class="section-head"><div><h1 style="font-size:clamp(2rem,4.4vw,3rem)">Experience</h1><p>${esc(P.years)} years in data science and analytics, most recently as a data scientist in Calgary.</p></div>
        ${P.resumePdf ? `<a class="btn" href="${esc(P.resumePdf)}">Download resume</a>` : ""}</div>
        ${!P.resumePdf ? slot("Resume PDF download button", "assets/Mohamed_Ghayaas_Anjum_Resume.pdf") : ""}
        <ol class="timeline">${X.map((r) => `<li><span class="when">${esc(r.period)}</span><h3>${esc(r.role)}</h3><p class="org">${esc(r.org)}, ${esc(r.place)}</p><ul>${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("")}</ol>
      </div></section>
      <section><div class="wrap two-col">
        <div><h2 style="margin-bottom:16px">Education</h2><ul class="plain">${E.map((e) => `<li><b>${esc(e.what)}</b><br><span class="muted">${esc(e.where)}, ${esc(e.when)}</span></li>`).join("")}</ul></div>
        <div><h2 style="margin-bottom:16px">Certifications</h2><ul class="plain">${C.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
      </div></section>
      <section><div class="wrap"><h2 style="margin-bottom:16px">Skills</h2>
        <div class="skills">${S.map((g) => `<div><b>${esc(g.group)}</b><span>${g.items.map(esc).join(", ")}</span></div>`).join("")}</div>
      </div></section>`;
  }

  function notFound(msg, href, label) {
    $("#main").innerHTML = `<section><div class="wrap"><h1>Not found</h1><p class="lede">${esc(msg)}</p><p><a href="${href}">${label}</a></p></div></section>`;
  }

  function renderMermaid() {
    if (!window.mermaid) return;
    window.mermaid.initialize({
      startOnLoad: false, securityLevel: "strict", theme: "base",
      flowchart: { curve: "basis", padding: 12, useMaxWidth: true, htmlLabels: true },
      themeVariables: {
        fontFamily: "Instrument Sans, Segoe UI, sans-serif", fontSize: "15px",
        primaryColor: "#FFFFFF", primaryBorderColor: "#1F5C99", primaryTextColor: "#17212B",
        lineColor: "#56636E", secondaryColor: "#EEF3F8", tertiaryColor: "#F3F5F4", edgeLabelBackground: "#FFFFFF"
      }
    });
    window.mermaid.run({ querySelector: ".mermaid" }).catch(() => {
      document.querySelectorAll(".mermaid").forEach((el) => { el.style.visibility = "visible"; });
    });
  }

  const page = document.body.dataset.page;
  ({ home, domain: domainPage, project: projectPage, experience: experiencePage }[page] || home)();
})();
