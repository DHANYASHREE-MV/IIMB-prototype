/* Research hub and sub-pages, 6 Dec 2026: shared helpers over IIMB.researchOfficial and IIMB.researchHub
   (both generated from iimb.ac.in/iimb-research by tools/research_dec06.py and tools/research_hub_dec06.py).
   Collection names are the official R&P Links labels. Nothing here adds content; it only arranges it. */
window.IIMB = window.IIMB || {};
(function () {
  const OFF = "https://www.iimb.ac.in";
  const R = () => IIMB.researchOfficial, H = () => IIMB.researchHub;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ico = (n) => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const paras = (t) => String(t || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");

  const COLS = [
    { id: "journal", t: "Journal Publications", key: "journalArticles", kind: "Journal publication", src: OFF + "/iimb-research/journal-publications", verb: "articles" },
    { id: "working-papers", t: "Working Papers", key: "workingPapers", kind: "Working paper", src: OFF + "/iimb-research/working-papers", verb: "papers" },
    { id: "cases", t: "Management Cases (HBP, IVEY)", short: "Management Cases", key: "cases", kind: "Case", src: OFF + "/iimb-research/case-studies", verb: "cases" },
    { id: "internal", t: "Internal Research Projects", key: "internalProjects", kind: "Internal project", src: OFF + "/sponsored-research-projects/comp", verb: "projects" },
    { id: "external", t: "External Research Projects", key: "externalProjects", kind: "External project", src: OFF + "/research-projects/external", verb: "projects" },
    { id: "books", t: "Books", key: "books", kind: "Book", src: OFF + "/iimb-research/book-research", verb: "books" },
    { id: "reports", t: "Annual Reports", key: "annualReports", kind: "Annual report", src: OFF + "/iimb-research/annual-reports", verb: "reports" },
    { id: "stories", t: "Journal Articles", short: "Journal Article stories", hub: "stories", kind: "Journal article story", src: OFF + "/iimb-research", verb: "stories" },
    { id: "videos", t: "Research Video", hub: "videos", kind: "Video", src: OFF + "/iimb-research/video", verb: "videos" },
  ];
  const col = (id) => COLS.find((c) => c.id === id);
  const items = (c) => (c.hub === "videos" ? [...H().videos.map((v) => ({ ...v, grp: "Research Video" })), ...H().testimonials.map((v) => ({ ...v, grp: "Research testimonial video" }))]
    : c.hub ? H()[c.hub] : R()[c.key]) || [];

  const story = (s) => {
    const m = String(s.t).match(/^([^:']{3,40}):\s*['‘’"“](.+?)['‘’"”]\s*[-–]?\s*(.*)$/) || String(s.t).match(/^['‘’"“](.+?)['‘’"”]\s*[-–]\s*(.*)$/);
    if (!m) return { kind: "", title: s.t, by: "" };
    return m.length === 4 ? { kind: m[1].trim(), title: m[2].trim(), by: m[3].trim() } : { kind: "", title: m[1].trim(), by: m[2].trim() };
  };
  const yearOf = (x) => {
    if (typeof x.y === "number") return x.y;
    if (x.y && /^\d{4}$/.test(x.y)) return +x.y;
    if ("status" in x) { const s = String(x.status).match(/\b(19|20)\d\d\b/); return s ? +s[0] : null; } /* projects: the year they were initiated, nothing else */
    const m = String(x.t || "").match(/\b(19|20)\d\d\b/) || String(x.pdf || "").match(/\b(19|20)\d\d\b/);
    return m ? +m[0] : null;
  };
  /* a project can sit in more than one area: iimb.ac.in lists them one under another */
  const areasOf = (x) => String(x.area || "").split(/\n+/).map((a) => a.trim()).filter(Boolean);
  /* pictures for a list, all from iimb.ac.in: covers or photos from the list itself, else a photo from the official
     R&P photo slider (each with its official caption) */
  const SLIDE = { "working-papers": 5, cases: 9, internal: 0, external: 12 };
  function art(c) {
    const xs = items(c);
    if (c.id === "videos") return { kind: "fan", imgs: xs.slice(0, 3).map((v) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`) };
    if (c.id === "stories") return { kind: "fan", imgs: xs.filter((x) => x.img).slice(0, 3).map((x) => x.img) };
    const cv = xs.filter((x) => x.cover).slice(0, 3).map((x) => x.cover);
    if (cv.length) return { kind: "covers", imgs: cv };
    const sl = (H().slides || [])[SLIDE[c.id]];
    return sl ? { kind: "photo", imgs: [sl.img], cap: sl.cap } : { kind: "", imgs: [] };
  }
  const reportTitle = (x) => x.t || (yearOf(x) ? `Research and Publications Annual Report ${yearOf(x)}` : "Research and Publications Annual Report");
  const statusOf = (p) => (/complet/i.test(p.status || p.type || "") ? "Completed" : /ongoing/i.test(p.status || p.type || "") ? "Ongoing" : (p.status || ""));
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (_) { return ""; } };
  const outName = (u) => { const h = host(u); return /harvard|hbsp/.test(h) ? "Harvard Business Publishing" : /ivey/.test(h) ? "Ivey Publishing" : /iimb\.ac\.in/.test(h) ? "iimb.ac.in" : h; };

  const cite = (c, x) => c.id === "working-papers" ? `${x.au} (${x.y}). ${x.t}. IIMB Working Paper No. ${x.no}. Indian Institute of Management Bangalore.`
    : c.id === "journal" ? `${x.au}. ${x.t}. ${x.journal}${x.pub ? ", " + x.pub : ""}.`
    : c.id === "cases" ? `${x.au} (${x.y}). ${x.t}. Case, Indian Institute of Management Bangalore.` : "";

  const text = (c, x) => [x.t, x.au, x.team, x.journal, x.area, x.sponsor, x.no, c.id === "stories" ? x.alt : ""].filter(Boolean).join(" ").toLowerCase();

  const btn = (href, label, icn = "arrow-up") => href ? `<a class="rx-act" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}${ico(icn)}</a>` : "";
  const abs = (t, label = "Abstract") => t ? `<details class="rx-abs"><summary><span>${esc(label)}</span>${ico("plus")}</summary><div class="rx-abs-in">${paras(t)}</div></details>` : "";
  const citeBtn = (c, x) => { const s = cite(c, x); return s ? `<button class="rx-act rx-cite" type="button" data-cite="${esc(s)}">Copy citation${ico("check")}</button>` : ""; };

  /* one card per item, per collection */
  function card(c, x, i) {
    const k = `${c.id}-${i}`;
    if (c.id === "working-papers") return `<article class="rx-card rx-wp" data-key="${k}"><p class="rx-meta"><span class="rx-no">WP No. ${esc(x.no)}</span><span>${esc(x.y || "")}</span></p>
      <h3 class="rx-t"><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></h3><p class="rx-au">${esc(x.au)}</p>${abs(x.ab)}
      <p class="rx-acts">${btn(x.pdf, "PDF", "arrow-up")}${btn(x.u, "On iimb.ac.in")}${citeBtn(c, x)}</p></article>`;
    if (c.id === "journal") return `<article class="rx-card rx-jp${x.cover ? " has-cover" : ""}" data-key="${k}">${x.cover ? `<img class="rx-jcover" src="${esc(x.cover)}" alt="" loading="lazy">` : ""}<div>
      <p class="rx-meta">${x.area ? `<span class="rx-chip">${esc(x.area)}</span>` : ""}<span>${esc(x.pub)}</span></p>
      <h3 class="rx-t"><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></h3><p class="rx-au">${esc(x.au)}</p><p class="rx-jn">${esc(x.journal)}</p>${abs(x.ab)}
      <p class="rx-acts">${btn(x.ln, "Read the article")}${btn(x.u, "On iimb.ac.in")}${citeBtn(c, x)}</p></div></article>`;
    if (c.id === "cases") return `<article class="rx-card rx-case" data-key="${k}"><p class="rx-meta"><span class="rx-yr">${esc(x.y)}</span><span>${esc(x.ln ? outName(x.ln) : x.pub === "IVEY" ? "Ivey Publishing" : "Harvard Business Publishing")}</span><span class="rx-chip">IIMB-${esc(x.pub || "HBP")}</span></p>
      <h3 class="rx-t">${x.ln ? `<a href="${esc(x.ln)}" target="_blank" rel="noopener">${esc(x.t)}</a>` : esc(x.t)}</h3><p class="rx-au">${esc(x.au)}</p><p class="rx-acts">${citeBtn(c, x)}</p></article>`;
    if (c.id === "internal" || c.id === "external") { const st = statusOf(x), y = yearOf(x), m = String(x.status || "").match(/Initiated in ([A-Za-z]+)/);
      return `<article class="rx-card rx-pj" data-key="${k}"><div class="rx-pj-when">${y ? `<span class="rx-pj-y num">${y}</span>` : ""}${m ? `<span class="rx-pj-m">Initiated in ${esc(m[1])}</span>` : ""}${st ? `<span class="rx-st rx-st-${st.toLowerCase()}">${esc(st)}</span>` : ""}</div>
      <div class="rx-pj-main"><h3 class="rx-t"><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></h3>${x.team ? `<p class="rx-pj-k">Project Team</p><p class="rx-au">${esc(x.team)}</p>` : ""}${abs(x.ab)}</div>
      <div class="rx-pj-side">${areasOf(x).length ? `<p class="rx-pj-k">Area</p><p class="rx-pj-areas">${areasOf(x).map((a) => `<span class="rx-chip">${esc(a)}</span>`).join("")}</p>` : ""}${x.sponsor ? `<p class="rx-pj-k">Sponsor</p><p class="rx-pj-sp">${esc(x.sponsor)}</p>` : ""}
      <p class="rx-acts">${btn(x.pdf, "PDF", "arrow-up")}${btn(x.u, "On iimb.ac.in")}</p></div></article>`; }
    if (c.id === "books") return `<article class="rx-card rx-book" data-key="${k}"><span class="rx-bcover" data-tilt>${x.cover ? `<img src="${esc(x.cover)}" alt="Cover of ${esc(x.t)}" loading="lazy">` : `<span class="rx-bnone">${esc(x.t)}</span>`}</span><div>
      <p class="rx-meta"><span class="rx-yr">${esc(x.y)}</span>${x.recent ? `<span class="rx-chip">Recent Books Published</span>` : ""}</p><h3 class="rx-t">${esc(x.t)}</h3><p class="rx-au">${esc(x.au)}</p>${abs(x.ab, "About this book")}
      <p class="rx-acts">${btn(x.ln, "Publisher page")}${btn(x.u, "On iimb.ac.in")}</p></div></article>`;
    if (c.id === "reports") return `<article class="rx-card rx-ar" data-key="${k}"><a class="rx-arcover" data-tilt href="${esc(x.pdf || x.u)}" target="_blank" rel="noopener"><img src="${esc(x.cover)}" alt="" loading="lazy"><span class="rx-ar-y">${esc(yearOf(x) || "")}</span></a>
      <h3 class="rx-t">${esc(reportTitle(x))}</h3>${abs(x.ab, "About this report")}<p class="rx-acts">${btn(x.pdf, "Download PDF", "arrow-up")}${btn(x.u, "On iimb.ac.in")}</p></article>`;
    if (c.id === "stories") { const s = story(x); return `<article class="rx-card rx-story" data-key="${k}">${x.img ? `<span class="rx-sph"><img src="${esc(x.img)}" alt="${esc(x.alt)}" loading="lazy"></span>` : ""}
      <p class="rx-meta">${s.kind ? `<span class="rx-chip">${esc(s.kind)}</span>` : ""}</p><h3 class="rx-t">${esc(s.title)}</h3>${s.by ? `<p class="rx-au">${esc(s.by)}</p>` : ""}${abs(x.body, "Read")}
      <p class="rx-acts">${btn(x.u, "On iimb.ac.in")}</p></article>`; }
    if (c.id === "videos") return `<article class="rx-card rx-vid" data-key="${k}">${yt(x)}<p class="rx-meta"><span>${esc(x.grp || "")}</span></p><h3 class="rx-t">${esc(x.t)}</h3></article>`;
    return "";
  }

  /* lite YouTube: a still and a play button; the player loads on click */
  const yt = (v) => `<button class="rx-yt" type="button" data-yt="${esc(v.id)}" aria-label="Play: ${esc(v.t)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="rx-yt-play">${ico("play")}</span></button>`;

  function wire(root) {
    root.addEventListener("click", (e) => {
      const y = e.target.closest("[data-yt]");
      if (y) { const id = y.dataset.yt; y.outerHTML = `<span class="rx-yt is-on"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(y.getAttribute("aria-label").replace(/^Play: /, ""))}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></span>`; return; }
      const cb = e.target.closest("[data-cite]");
      if (cb) {
        const done = () => { cb.classList.add("is-done"); cb.firstChild.textContent = "Copied"; setTimeout(() => { cb.classList.remove("is-done"); cb.firstChild.textContent = "Copy citation"; }, 1800); };
        (navigator.clipboard ? navigator.clipboard.writeText(cb.dataset.cite) : Promise.reject()).then(done, () => { prompt("Citation", cb.dataset.cite); });
      }
    });
    /* gentle 3D tilt on covers, pointer devices only */
    if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      root.addEventListener("pointermove", (e) => {
        const t = e.target.closest("[data-tilt]"); if (!t) return;
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateZ(6px)`;
      });
      root.addEventListener("pointerout", (e) => { const t = e.target.closest("[data-tilt]"); if (t && !t.contains(e.relatedTarget)) t.style.transform = ""; });
    }
  }

  /* everything searchable, for the hub search */
  function searchAll(q) {
    q = q.trim().toLowerCase(); if (q.length < 2) return [];
    const words = q.split(/\s+/);
    const out = [];
    COLS.forEach((c) => items(c).forEach((x, i) => { const t = text(c, x); if (words.every((w) => t.includes(w))) out.push({ c, x, i }); }));
    return out;
  }

  IIMB.rxUI = { COLS, art, areasOf, col, items, card, wire, searchAll, yearOf, story, statusOf, esc, ico, paras, yt, reportTitle, text, outName };
})();
