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
  const inCat = (k) => PR.filter((p) => p.domains.includes(k)).sort((a, b) => ORDER[a.kind] - ORDER[b.kind]);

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
          <a href="index.html#featured">Featured work</a>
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

  // The heading link is stretched over the whole card in CSS, so the card is clickable but screen readers hear only the title.
  function fcard({ p, text, skills }) {
    return `<article class="fcard rot-item" style="--c:${D[p.domains[0]].color}">
      ${coverHTML({ ...p, area: KIND[p.kind] })}
      <div class="fbody">
        <h3><a href="project.html?id=${esc(p.id)}">${esc(p.title)}</a></h3>
        <p class="ftext">${esc(text)}</p>
        <div class="labels">${skills.map((s) => `<span class="label c">${esc(s)}</span>`).join("")}</div>
        <span class="fmore">View project ${I.arrow}</span>
      </div></article>`;
  }

  /* ---------- rotating sections: they turn themselves like a tri-vision billboard ---------- */
  const TURN_EVERY = 5000; // ms between turns, for both sections

  // Items per view come from --per in CSS. "framed" puts all items inside one card (featured work).
  function rotator(cls, name, items, framed) {
    const arrow = (dir, label) => `<button type="button" class="rot-btn ${dir}" aria-label="${label}: ${esc(name)}">${I.arrow}</button>`;
    return `<div class="rot ${cls}" role="region" aria-roledescription="carousel" aria-label="${esc(name)}">
      ${arrow("prev", "Previous")}<div class="rot-stage${framed ? " card" : ""}">${items.join("")}</div>${arrow("next", "Next")}</div>`;
  }

  // Turns a triangular prism of width w by one face: "out" leaves the front while "inn" arrives. "dark" is the shade at the edge.
  function prism(play, out, inn, w, dir, dark, timing) {
    const r = w * 0.2887, depth = Math.max(900, w * 3.2);
    const at = (deg) => `perspective(${depth}px) translateZ(${-r}px) rotateY(${deg}deg) translateZ(${r}px)`;
    const t = { duration: 900, easing: "cubic-bezier(.66,0,.2,1)", ...timing };
    play(out, { transform: [at(0), at(-120 * dir)], filter: ["brightness(1)", `brightness(${dark})`] }, t);
    play(inn, { transform: [at(120 * dir), at(0)], filter: [`brightness(${dark})`, "brightness(1)"] }, t);
  }

  // Skills: each column is one prism, turning one after the other; the labels then ripple in.
  function turnPanels({ outs, ins, dir, play }) {
    ins.forEach((inn, j) => {
      const delay = (dir > 0 ? j : ins.length - 1 - j) * 140;
      prism(play, outs[j], inn, inn.offsetWidth, dir, 0.8, { delay });
      inn.querySelectorAll(".label").forEach((l, i) => play(l, { opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: 280, delay: delay + 420 + i * 18, easing: "ease-out" }));
    });
  }

  // Featured work: the photo is cut into strips that turn in sequence, while the text is rebuilt line by line.
  function turnBillboard({ stage, outs: [out], ins: [inn], dir, play, zoomed }) {
    const from = out.querySelector(".cover img"), to = inn.querySelector(".cover img");
    if (from && to) {
      const cover = inn.querySelector(".cover"), c = cover.getBoundingClientRect(), s = stage.getBoundingClientRect();
      const n = Math.min(12, Math.max(6, Math.round(c.width / 56)));
      const edge = (i) => Math.round((i * c.width) / n), w = (i) => edge(i + 1) - edge(i); // whole pixels, so no gaps between strips
      const box = document.createElement("div");
      box.className = "slats";
      box.style.cssText = `left:${c.left - s.left - stage.clientLeft}px;top:${c.top - s.top - stage.clientTop}px;width:${c.width}px;height:${c.height}px`;
      const strip = (img, i, transform) => {
        const f = document.createElement("div"), copy = img.cloneNode();
        f.style.cssText = `left:${edge(i)}px;width:${w(i)}px`;
        copy.loading = "eager"; copy.decoding = "sync";
        copy.style.cssText = `left:${-edge(i)}px;width:${c.width}px;transform:${transform}`;
        f.append(copy); box.append(f);
        return f;
      };
      for (let i = 0; i < n; i++) prism(play, strip(from, i, zoomed), strip(to, i, "none"), w(i), dir, 0.5, { delay: (dir > 0 ? i : n - 1 - i) * 45 });
      const [was, now] = [out, inn].map((x) => box.appendChild(x.querySelector(".badge").cloneNode(true)));
      play(was, { opacity: [1, 0] }, { duration: 200 });
      play(now, { opacity: [0, 1] }, { duration: 300, delay: 700 });
      play(box, { opacity: [1, 0] }, { duration: 200, delay: 900 + (n - 1) * 45 }); // melt the strips into the real photo below
      stage.append(box);
    }
    [...out.querySelector(".fbody").children].forEach((e, i) => play(e, { opacity: [1, 0], transform: ["none", "translateY(-16px)"] }, { duration: 240, delay: i * 30, easing: "ease-in" }));
    const rise = { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" };
    play(inn.querySelector("h3"), { clipPath: ["inset(0 0 100% 0)", "inset(0 0 -20% 0)"], transform: ["translateY(28px)", "none"] }, { ...rise, delay: 260 });
    play(inn.querySelector(".ftext"), { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { ...rise, delay: 340 });
    inn.querySelectorAll(".labels .label").forEach((l, i) => play(l, { opacity: [0, 1], transform: ["perspective(400px) rotateX(-90deg)", "perspective(400px) rotateX(0)"] }, { duration: 380, delay: 460 + i * 45, easing: "ease-out" }));
    play(inn.querySelector(".fmore"), { opacity: [0, 1], transform: ["translateX(-14px)", "none"] }, { ...rise, delay: 800 });
  }

  function wireRotator(el, turn) {
    const stage = el.querySelector(".rot-stage"), items = [...stage.children], n = items.length;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let start = 0, per = 1, anims = [], zoom = null;

    // The timer is an animation of nothing: unlike setInterval it can be paused and resumed where it stopped
    const clock = new Animation(new KeyframeEffect(null, null, TURN_EVERY));
    clock.pause();
    const holds = new Set(["away"]);
    const hold = (why, on) => {
      on ? holds.add(why) : holds.delete(why);
      for (const a of [clock, zoom]) if (a) holds.size ? a.pause() : a.play();
    };

    const view = (from) => Array.from({ length: per }, (_, j) => items[(from + j) % n]);
    const place = () => {
      per = Math.min(n, Number(getComputedStyle(el).getPropertyValue("--per")) || 1);
      const shown = view(start);
      items.forEach((it, k) => {
        const j = shown.indexOf(it);
        it.classList.toggle("on", j >= 0);
        it.style.gridColumn = j >= 0 ? j + 1 : (k % per) + 1;
      });
      hold("single", n <= per);
    };
    const settle = () => {
      anims.splice(0).forEach((a) => a.cancel());
      stage.querySelectorAll(".slats").forEach((x) => x.remove());
      items.forEach((it) => it.classList.remove("out"));
      el.classList.remove("turning");
    };
    // Slow zoom on the photo while a project is on show
    const drift = () => {
      const img = view(start)[0].querySelector(".cover img");
      if (!img || calm.matches) return;
      zoom = img.animate({ transform: ["scale(1)", "scale(1.08)"] }, { duration: TURN_EVERY + 1500, fill: "both" });
      if (holds.size) zoom.pause();
    };

    const go = (dir, to = (start + dir * per + n) % n) => {
      if (n <= per) return;
      const wasZoomed = view(start)[0].querySelector(".cover img");
      const zoomed = wasZoomed ? getComputedStyle(wasZoomed).transform : "none";
      settle();
      if (zoom) { zoom.cancel(); zoom = null; }
      const outs = view(start), focused = outs.some((o) => o.contains(document.activeElement));
      start = to; place();
      const ins = view(start);
      clock.currentTime = 0;
      if (!holds.size) clock.play();
      if (focused) ins[0].querySelector("a")?.focus({ preventScroll: true });
      if (outs.some((o) => ins.includes(o))) return drift(); // too few items to turn every column

      el.classList.add("turning");
      outs.forEach((o, j) => { o.classList.add("out"); o.style.gridColumn = j + 1; });
      const play = (node, frames, timing) => anims.push(node.animate(frames, { fill: "both", ...timing }));
      if (calm.matches) {
        outs.forEach((o) => play(o, { opacity: [1, 0] }, { duration: 350 }));
        ins.forEach((o) => play(o, { opacity: [0, 1] }, { duration: 350 }));
      } else turn({ stage, outs, ins, dir, play, zoomed });
      Promise.all(anims.map((a) => a.finished)).then(() => { settle(); drift(); }, () => {}); // rejected when a newer turn takes over
    };
    clock.onfinish = () => go(1);

    el.querySelector(".prev").addEventListener("click", () => go(-1));
    el.querySelector(".next").addEventListener("click", () => go(1));

    // Hold while off screen, in a background tab, under a moving mouse, or focused by keyboard
    new IntersectionObserver(([e]) => hold("away", !e.isIntersecting), { threshold: 0.3 }).observe(stage);
    document.addEventListener("visibilitychange", () => hold("hidden", document.hidden));
    el.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) hold("mouse", true); });
    el.addEventListener("pointerleave", () => hold("mouse", false));
    el.addEventListener("focusin", (e) => {
      const i = items.findIndex((it) => it.contains(e.target));
      if (i >= 0 && !items[i].classList.contains("on")) go(1, i); // tabbing to a project brings it forward
      if (e.target.matches(":focus-visible")) hold("focus", true);
    });
    el.addEventListener("focusout", () => hold("focus", false));

    // Besides the arrows: swipe, drag or use the arrow keys
    el.addEventListener("keydown", (e) => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (dir) { e.preventDefault(); go(dir); }
    });
    let down = null, swiped = false;
    stage.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY }; swiped = false; if (e.pointerType !== "mouse") hold("touch", true); });
    window.addEventListener("pointerup", (e) => {
      hold("touch", false);
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      down = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) && !String(getSelection())) { swiped = true; go(dx < 0 ? 1 : -1); }
    });
    window.addEventListener("pointercancel", () => { down = null; hold("touch", false); });
    stage.addEventListener("click", (e) => { if (swiped) { e.preventDefault(); swiped = false; } }, true);
    stage.addEventListener("dragstart", (e) => e.preventDefault());

    window.addEventListener("resize", () => { settle(); place(); });
    place();
    drift();
  }

  /* ---------- home: profile, featured work, experience, education, certifications, skills, contact ---------- */
  function home() {
    chrome(null);
    const F = window.FEATURED.map((f) => ({ ...f, p: PR.find((p) => p.id === f.id) })).filter((f) => f.p), X = window.EXPERIENCE, E = window.EDUCATION, C = window.CERTIFICATIONS, S = window.SKILLS;
    const prodCount = PR.filter((p) => p.kind === "production").length;
    const deployedCount = PR.filter((p) => p.deployed).length;
    const heroSkills = ["Python", "SQL", "TensorFlow / Keras", "scikit-learn", "RAG", "LangChain", "LangGraph", "LlamaIndex", "Gemini", "OpenAI", "Azure ML", "Azure Databricks", "Azure Functions", "AWS", "Power BI", "FastAPI", "MongoDB", "GeoPandas", "Statistics"];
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
            <a class="btn dark" href="category.html?c=${first}">Explore all projects</a>
            ${P.resumePdf ? `<a class="btn" href="${esc(P.resumePdf)}">${I.doc} Download resume</a>` : ""}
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

      <section id="featured" class="alt"><div class="wrap">
        <div class="sec-head"><h2>Featured work: Applied AI</h2>
          <p>Deep learning, retrieval-augmented generation and agentic AI, from data to deployment.</p></div>
        ${rotator("featured", "Featured work", F.map(fcard), true)}
      </div></section>

      <section id="experience"><div class="wrap">
        <div class="sec-head"><h2>Professional experience</h2></div>
        <div class="xlist">${X.map((r) => `<article class="card xcard">
          <div class="xtop"><div class="xrow"><h3>${esc(r.role)}</h3><span class="dates">${esc(r.period)}</span></div>
          <div class="xorg"><span class="overline">${esc(r.org)}</span><span class="loc">${I.pin}${esc(r.place)}</span></div></div>
          <p>${esc(r.overview)}</p></article>`).join("")}</div>
      </div></section>

      <section id="education" class="alt"><div class="wrap edu-grid">
        <div class="edu-intro"><h2>Education</h2>
          <p>My international engineering degrees are assessed by World Education Services (WES) as equivalent to Canadian credentials.</p></div>
        <div class="edu-list">${E.map((e) => `<article class="card ecard">
          <div class="etop"><span class="logo${e.logo ? " img" : ""}">${e.logo ? `<img src="${esc(e.logo)}" alt="${esc(e.where)} logo">` : I.cap}</span>${e.wes ? `<span class="label success">${I.check} Verified by WES</span>` : ""}</div>
          <div class="xrow"><h3>${esc(e.what)}</h3><span class="dates">${esc(e.when)}</span></div>
          <div class="xorg"><span class="overline">${esc(e.where)}</span><span class="loc">${I.pin}${esc(e.place)}</span></div>
          ${e.note ? `<p class="enote">${esc(e.note)}</p>` : ""}
        </article>`).join("")}</div>
      </div></section>

      <section id="certifications"><div class="wrap">
        <div class="sec-head"><h2>Certifications</h2></div>
        <div class="cert-grid">${C.map((c) => {
          const inner = `<div class="ctop"><span class="cmark" style="--c:${esc(c.color)}">${esc(c.mark)}</span></div>
            <div class="cbody"><h3>${esc(c.title)}</h3><p class="corg">${esc(c.org)}</p></div>
            <div class="cfoot">${c.url ? `${esc(c.linkText || "View credential")} ${I.ext}` : EDIT ? `<span class="slot-inline">Add link in CERTIFICATIONS.url</span>` : `<span>Credential available on request</span>`}</div>`;
          return c.url ? `<a class="card ccard" href="${esc(c.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="card ccard">${inner}</div>`;
        }).join("")}</div>
      </div></section>

      <section id="skills" class="alt"><div class="wrap">
        <div class="sec-head"><h2>Technical skills</h2></div>
        ${rotator("skills", "Technical skills", S.map((g) => `<div class="card rot-item"><h3>${esc(g.group)}</h3><div class="labels">${g.items.map((s) => `<span class="label">${esc(s)}</span>`).join("")}</div></div>`))}
      </div></section>

      <section id="contact"><div class="wrap contact">
        <div class="card"><h2>Let's talk</h2>
          <p>${esc(P.status)} I'm eager to learn about your team's goals and discover how I can add value to your organization, and I'd welcome a conversation.</p>
          <div class="row"><a class="btn" href="mailto:${esc(P.email)}">${I.mail} ${esc(P.email)}</a>
          ${P.linkedin ? `<a class="btn ghost" href="${esc(P.linkedin)}">LinkedIn</a>` : ""}
          <a class="btn ghost" href="${esc(P.github)}">GitHub</a></div>
        </div>
      </div></section>`;
    wireRotator($(".rot.featured"), turnBillboard);
    wireRotator($(".rot.skills"), turnPanels);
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
      <section><div class="wrap"><div class="grid">${items.map((p) => pcard({ ...p, domains: [key] })).join("")}</div></div></section>`;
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
          ${(p.area ? [key] : p.domains).map((k) => `<span class="label c" style="--c:${D[k].color}">${esc(p.area || D[k].name)}</span>`).join("")}
        </div>
        <p class="lead">${esc(p.summary)}</p>
      </div></div>
      <div class="wrap p-layout">
        <div class="p-main">
          ${cv ? `<figure class="card flush banner"><img src="${esc(cv.src)}" alt="">
            <figcaption class="credit">Cover photo: <a href="${esc(cv.source)}" target="_blank" rel="noopener">${esc(cv.title)}</a> by ${esc(cv.creator)}, <a href="${esc(cv.licenseUrl)}" target="_blank" rel="noopener">${esc(cv.license)}</a>. Illustrative only.</figcaption></figure>` : ""}
          ${p.arch ? diagram(p.kind === "production" ? "Production system design" : "System design", p.arch, p.kind === "production" ? "Components and data flow of the system as built." : "Components and data flow.") : ""}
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
          ${p.hideSource ? "" : `<div class="card"><h3>Source</h3>
            ${p.repo ? `<a class="btn dark" href="${esc(p.repo)}">${I.gh} View code on GitHub</a>` : `<p>${esc(p.note || "Code is private and available on request.")}</p>`}
            ${p.repo && p.note ? `<p style="margin-top:12px">${esc(p.note)}</p>` : ""}</div>`}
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
    // Mermaid sizes each box from its text, so the web font must be loaded first or labels are cut off.
    const fonts = document.fonts ? Promise.all([400, 600, 700].map((w) => document.fonts.load(`${w} 15px "Public Sans"`))).catch(() => {}) : Promise.resolve();
    fonts.then(() => window.mermaid.run({ nodes: els })).then(fit).catch(() => {
      els.forEach((el) => { el.style.visibility = "visible"; });
    });
  }

  ({ home, category: categoryPage, project: projectPage }[document.body.dataset.page] || home)();
})();
