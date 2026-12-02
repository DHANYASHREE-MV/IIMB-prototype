/* In-site pages (21 Nov 2026): official iimb.ac.in pages and documents rebuilt in this site's design.
   page.html?id=<slug> loads data/pages/<slug>.js (IIMB.page) before boot; IIMB.pageIndex gives titles, sections and
   parents for the breadcrumb, the section list and the pager. Kinds: html (a page), doc (a PDF as structured text),
   pages (a designed PDF or flipbook as a page reader).
   30 Nov 2026: the 30 pages linked from the main menus (and only those; M below) get their own design, class .pg30:
   a maroon hero with a framed photograph and the page's sections as chips, link-only paragraphs and lists as tiles,
   contact lines as a contact card, the Chairperson's Message as a letter, admissions pages opening with the
   programme's facts and four steps, and "More in this section" cards in place of the side list. Every other
   in-site page keeps the 21 Nov design unchanged. Styles: src/css/zz-pg30.css (all scoped to .pg30). */
(() => {
  const { I, $, $$, esc, icon } = J;
  const id = J.param("id") || "";
  const IX = I.pageIndex || {};
  const SEC = { about: ["About", "about.html"], programmes: ["Programmes", "programmes.html"], admissions: ["Admissions", "admissions.html"], faculty: ["Faculty", "faculty.html"] };
  const u = (slug) => `page.html?id=${encodeURIComponent(slug)}`;
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  let P = null, lbItems = [], lbAt = 0;
  // the three research pages linked from research.html also get the 30 Nov design, filed under Research
  const RESEARCH = [["research.html", "Research at IIMB"], [u("iimb-research"), "Research & Publications"], [u("iimb-research-working-papers"), "Working Papers"], [u("publications"), "Publications"]];
  const RX = RESEARCH.slice(1).some(([h]) => h === u(id));
  // a page linked from the main menus gets the 30 Nov design
  // three policy pages linked from the About page's Policies cards are designed with the menu pages
  const ABOUT_X = new Set(["diversity-inclusion-grievance-redressal-committee", "handbook-sexual-harassment", "prevention-of-sexual-harassment-act"]);
  const M = RX || ABOUT_X.has(id) || !!document.querySelector(`.site-header .dd a[href="${u(id)}"]`);
  /* 2 Dec 2026: every page under About gets its own official photograph in the opening (HERO) and a band of three
     official photographs (BAND). Keys are IIMB.photos entries credited to iimb.ac.in or the IIMB Archives. */
  const HERO = {
    "iimb-archives": "archive-class", "iimb-policies": "gal-block", "library": "library-hall", "photo-gallery": "gal-canopy",
    "student-welfare-office": "gal-lawn", "office-of-diversity-and-inclusion": "diversity", "internationalization": "gal-courtyard",
    "global-network-for-advanced-management-gnam": "hr-epgp-paris", "diversity-inclusion-grievance-redressal-committee": "gal-walk",
  };
  const G_POLICY = ["gal-block", "main-block", "gal-courtyard"], G_LIFE = ["ug-steps", "gal-walk", "gal-lawn"], G_WORLD = ["hr-exchange", "hr-epgp-paris", "hr-epgp-essec"], G_PAST = ["archive-inauguration", "archive-construction", "archive-class"];
  const BAND = {
    "chairperson-s-message": ["aerial-top", "main-block", "gal-courtyard"], "iimb-regulations": G_POLICY, "iimb-policies": ["main-block", "gal-courtyard", "stone-bougainvillea"],
    "iimb-brochure": ["aerial-top", "lib-floor", "ug-steps"], "iimb-archives": G_PAST, "library": ["lib-floor", "library-hall", "gal-stair"],
    "photo-gallery": ["gal-pergola", "gal-green", "gal-tree"], "student-welfare-office": G_LIFE, "anti-ragging-policy": ["ug-walk", "gal-walk", "gal-lawn"],
    "office-of-diversity-and-inclusion": ["ug-steps", "diversity", "gal-walk"], "policy-for-sexual-harassment-free-campus": G_POLICY,
    "the-green-playbook": ["sustainability", "gal-green", "gal-tree"], "internationalization": ["aerial-top", "ug-walk", "gal-lawn"], "internationalization-brochure": G_WORLD,
    "council-on-business-and-society-cobs": ["hr-exchange", "hr-epgp-paris", "gal-courtyard"], "global-network-for-advanced-management-gnam": ["hr-exchange", "hr-epgp-essec", "hr-pgpba-class"],
    "diversity-inclusion-grievance-redressal-committee": G_LIFE, "handbook-sexual-harassment": G_POLICY, "prevention-of-sexual-harassment-act": G_POLICY,
  };
  /* 3 Dec 2026: GNAM, CoBS and Internationalization are laid out section by section (heading and photographs on the
     left, text across the rest), with tables and lists as designed blocks. Photographs: official IIMB photographs and
     ones cut from the Internationalization Brochure 2026 (assets/img/about/intl), none repeated on a page. */
  const SECT = new Set(["global-network-for-advanced-management-gnam", "council-on-business-and-society-cobs", "internationalization"]);
  const BR = (f, cap) => ({ src: `assets/img/about/intl/${f}.jpg`, cap });
  const SEC_PH = {
    "global-network-for-advanced-management-gnam": { "about gnam": [BR("p03-0", "Students on campus. Internationalization Brochure 2026"), BR("p17-0", "A class in session. Internationalization Brochure 2026")] },
    "internationalization": {
      "executive education": [BR("p10-0", "Executive Education and Global Interface. Internationalization Brochure 2026"), BR("p10-1", "A programme cohort. Internationalization Brochure 2026")],
      "global alliances": [BR("p11-0", "Global Alliances. Internationalization Brochure 2026")],
      "international research centres": [BR("p13-0", "International Research Centres. Internationalization Brochure 2026"), BR("p13-2", "Mizuho India Japan Study Centre. Internationalization Brochure 2026")],
      "student exchange programmes": [BR("p03-0", "Students on campus. Internationalization Brochure 2026")],
      "internationalization learning process": [BR("p17-0", "A class in session. Internationalization Brochure 2026")],
      "recent collaborations": [BR("p16-0", "Recent Collaborations. Internationalization Brochure 2026")],
      "research output": [BR("p13-1", "A book release. Internationalization Brochure 2026")],
    },
    "council-on-business-and-society-cobs": { "a global alliance": [BR("p11-0", "Global Alliances. Internationalization Brochure 2026")], "faculty insights": [BR("p17-0", "A class in session. Internationalization Brochure 2026")], "student achievements": [BR("p03-0", "Students on campus. Internationalization Brochure 2026")] },
  };
  function sections(root) {
    const map = SEC_PH[id] || {};
    const kids = [...root.children];
    const groups = []; let g = null;
    kids.forEach((el) => { if (el.tagName === "H2") { g = { h: el, rest: [] }; groups.push(g); } else if (g) g.rest.push(el); else { groups.push(g = { h: null, rest: [el] }); g = groups[groups.length - 1]; } });
    root.innerHTML = "";
    groups.forEach((gr) => {
      const sec = document.createElement("section"); sec.className = "pg-sec";
      const side = document.createElement("div"); side.className = "pg-sec-side";
      const bodyEl = document.createElement("div"); bodyEl.className = "pg-sec-body";
      if (gr.h) side.appendChild(gr.h);
      gr.rest.forEach((el) => bodyEl.appendChild(el));
      const key = gr.h ? Object.keys(map).find((k) => clean(gr.h.textContent).toLowerCase().startsWith(k)) : null;
      const phs = key ? map[key] : [];
      if (phs.length) side.insertAdjacentHTML("beforeend", `<div class="pg-sec-ph">${phs.map((ph) => `<figure><img src="${ph.src}" alt="" loading="lazy" decoding="async"><figcaption>${esc(ph.cap)}</figcaption></figure>`).join("")}</div>`);
      else { // the section's own photographs move beside its text
        const figs = $$(".pg-fig", bodyEl).slice(0, 2);
        if (figs.length) { const box = document.createElement("div"); box.className = "pg-sec-ph"; figs.forEach((f) => box.appendChild(f)); side.appendChild(box); }
      }
      if (!side.children.length) sec.classList.add("no-side");
      sec.append(side, bodyEl); root.appendChild(sec);
    });
  }
  /* tables: titles out of the first rows, empty columns dropped, a header row, totals and figures marked */
  function tableUI(root) {
    $$("table", root).forEach((t) => {
      const rows = [...t.rows];
      const txt = (c) => clean(c.textContent);
      const caps = [];
      while (rows.length && [...rows[0].cells].filter((c) => txt(c)).length === 1 && rows[0].cells.length === 1) { caps.push(txt(rows[0].cells[0])); rows.shift().remove(); }
      if (!rows.length) return;
      const n = Math.max(...rows.map((r) => r.cells.length));
      const empty = [...Array(n).keys()].filter((i) => rows.every((r) => !r.cells[i] || !txt(r.cells[i])));
      rows.forEach((r) => empty.slice().reverse().forEach((i) => r.cells[i] && r.deleteCell(i)));
      rows[0].classList.add("tbl-h");
      rows.forEach((r) => { if (/^(grand\s+)?total/i.test(txt(r.cells[0] || { textContent: "" }))) r.classList.add("tbl-total"); [...r.cells].forEach((c) => { if (/^[\d,.\s]+$/.test(txt(c)) && txt(c)) c.classList.add("tbl-n"); c.querySelectorAll("h3").forEach((h) => { const sp = document.createElement("span"); sp.className = "tbl-strong"; sp.textContent = h.textContent; h.replaceWith(sp); }); }); });
      const box = t.closest(".pg-table") || t;
      if (caps.length) box.insertAdjacentHTML("afterbegin", `<p class="tbl-cap">${caps.map((c, i) => `<span class="${i === 0 ? "k" : "t"}">${esc(c)}</span>`).join("")}</p>`);
      box.classList.add("tbl-card");
    });
  }
  /* the two brochures read as a flipbook */
  const FLIP = new Set(["internationalization-brochure", "the-green-playbook"]);
  function flipbook(root, pages) {
    const single = () => innerWidth < 860;
    const spreads = () => single() ? pages.map((_, i) => [i]) : [[0], ...Array.from({ length: Math.ceil((pages.length - 1) / 2) }, (_, k) => [1 + 2 * k, 2 + 2 * k].filter((x) => x < pages.length))];
    let S = spreads(), at = 0, busy = false;
    const img = (i) => i == null || !pages[i] ? "" : `<img src="${esc(pages[i].img)}" width="${pages[i].w}" height="${pages[i].h}" alt="Page ${i + 1} of ${pages.length}" decoding="async">`;
    root.insertAdjacentHTML("afterbegin", `<div class="fb" data-fb>
        <div class="fb-stage" data-fb-stage></div>
        <div class="fb-bar">
          <button type="button" class="fb-btn" data-fb-prev aria-label="Previous pages">${icon("chev-l")}</button>
          <input class="fb-range" type="range" min="0" value="0" data-fb-range aria-label="Go to page">
          <span class="fb-n" data-fb-n aria-live="polite"></span>
          <button type="button" class="fb-btn" data-fb-next aria-label="Next pages">${icon("chev-r")}</button>
        </div>
        <div class="fb-text" data-fb-text></div>
      </div>`);
    const stage = $("[data-fb-stage]", root), range = $("[data-fb-range]", root);
    const pair = (sp) => single() ? [sp[0], null] : sp.length === 1 && sp[0] === 0 ? [null, 0] : [sp[0], sp[1] ?? null];
    const draw = () => {
      const [l, r] = pair(S[at]);
      stage.className = "fb-stage" + (single() ? " one" : "") + (l == null && !single() ? " cover" : "");
      stage.innerHTML = single() ? `<div class="fb-pg solo" data-fb-r>${img(l)}</div>` : `<div class="fb-pg l" data-fb-l>${img(l)}</div><div class="fb-pg r" data-fb-r>${img(r)}</div>`;
      range.max = S.length - 1; range.value = at;
      const shown = S[at].map((x) => x + 1);
      $("[data-fb-n]", root).textContent = `${shown.length > 1 ? `Pages ${shown[0]}–${shown[1]}` : `Page ${shown[0]}`} of ${pages.length}`;
      $("[data-fb-prev]", root).disabled = at === 0; $("[data-fb-next]", root).disabled = at === S.length - 1;
      const tx = S[at].map((i) => pages[i].text && pages[i].text.length > 40 ? `<div class="fb-tx"><p class="fb-tx-k">Page ${i + 1}</p><p>${esc(pages[i].text)}</p></div>` : "").join("");
      $("[data-fb-text]", root).innerHTML = tx ? `<p class="ab-k">Text of these pages</p><div class="fb-tx-in">${tx}</div>` : "";
    };
    const go = (to) => {
      if (busy || to < 0 || to >= S.length || to === at) return;
      const fwd = to > at, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (single() || reduce || Math.abs(to - at) > 1) { at = to; draw(); return; }
      busy = true;
      const [ol, or] = pair(S[at]), [nl, nr] = pair(S[to]);
      const leaf = document.createElement("div"); leaf.className = "fb-leaf " + (fwd ? "fwd" : "back");
      leaf.innerHTML = `<div class="fb-face front">${img(fwd ? or : ol)}</div><div class="fb-face backf">${img(fwd ? nl : nr)}</div>`;
      if (fwd) $("[data-fb-r]", stage).innerHTML = img(nr); else $("[data-fb-l]", stage).innerHTML = img(nl);
      stage.appendChild(leaf);
      requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add("turn")));
      leaf.addEventListener("transitionend", () => { at = to; busy = false; draw(); }, { once: true });
    };
    $("[data-fb-prev]", root).addEventListener("click", () => go(at - 1));
    $("[data-fb-next]", root).addEventListener("click", () => go(at + 1));
    range.addEventListener("input", () => go(+range.value));
    stage.addEventListener("click", (e) => { const r = stage.getBoundingClientRect(); go(e.clientX > r.left + r.width / 2 ? at + 1 : at - 1); });
    addEventListener("keydown", (e) => { if (document.querySelector("dialog[open]")) return; if (e.key === "ArrowRight") go(at + 1); if (e.key === "ArrowLeft") go(at - 1); });
    let was = single(); addEventListener("resize", () => { if (single() !== was) { was = single(); const p0 = S[at][0]; S = spreads(); at = Math.max(0, S.findIndex((sp) => sp.includes(p0))); draw(); } });
    draw();
  }

  /* the pages Collaborations leads to open with a feature of their own */
  const FEATURE = {
    "global-network-for-advanced-management-gnam": () => `<div class="pgf pgf-gnam">
        <div class="pgf-t"><img class="pgf-logo" src="assets/img/gnam.png" width="765" height="326" alt="Global Network for Advanced Management" loading="lazy">
          <dl class="pgf-stats"><div><dt class="num">32</dt><dd>leading business schools in the network</dd></div><div><dt class="num">2012</dt><dd>the year the network was launched</dd></div></dl>
          <p>Launched in 2012, the Global Network for Advanced Management includes 32 leading business schools from diverse regions, countries, cultures, and economics in different phases of development.</p></div>
        <button type="button" class="pgf-map" data-pgf-img="assets/img/about/off/gnam.jpg" aria-label="Open the GNAM partners map full size"><img src="assets/img/about/off/gnam.jpg" alt="Map: Global Network for Advanced Management partners by region" loading="lazy"><span>Partners through GNAM · open full size</span></button>
      </div>`,
    "council-on-business-and-society-cobs": () => `<div class="pgf pgf-cobs">
        <div class="pgf-t"><p class="pgf-k">Member since April 2025</p><p class="pgf-big">The twelfth member of a global alliance of leading business and management schools.</p>
          <p>IIM Bangalore joined the Council on Business &amp; Society (CoBS), becoming the twelfth member of a global alliance of leading business and management schools.</p></div>
        <div class="pgf-ph">${J.img("hr-epgp-essec", { want: 1500, sizes: "(min-width: 1000px) 40vw, 100vw", alt: "" })}<span class="caption">${J.credit("hr-epgp-essec")}</span></div>
      </div>`,
    "internationalization": () => `<div class="pgf pgf-intl">
        <div class="pgf-mosaic">${["hr-exchange", "hr-epgp-paris", "hr-epgp-essec"].map((k, i) => `<figure class="m${i}">${J.img(k, { want: 1500, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" })}<figcaption>${esc(J.photo(k).caption || "")}</figcaption></figure>`).join("")}</div>
        <div class="pgf-docs">
          <button type="button" class="pgf-doc" data-pgf-img="assets/img/about/off/gnam.jpg"><img src="assets/img/about/off/gnam.jpg" alt="" loading="lazy"><span><b>Partners through GNAM</b>32 schools, by region</span></button>
          <button type="button" class="pgf-doc" data-pgf-img="assets/img/about/off/partners.jpg"><img src="assets/img/about/off/partners.jpg" alt="" loading="lazy"><span><b>Student Exchange Collaborations</b>Partner universities, by country</span></button>
          <a class="pgf-doc link" href="page.html?id=global-network-for-advanced-management-gnam"><span><b>Global Network for Advanced Management</b>The network page on this site</span></a>
        </div>
      </div>`,
  };
  const SEC_IMG = { about: "gal-pergola", programmes: "ug-walk", admissions: "ug-steps", faculty: "lib-floor", research: "lib-floor" };
  const LETTERS = new Set(["chairperson-s-message"]);
  const ADM = { "admissions-pgp": "pgp", "admissions-pgpba": "pgpba", "admissions-epgp": "epgp", "admissions-pgpem": "pgpem", "admissions-pgppm": "pgppm", "admissions-phd": "phd", "admissions-ug": "bsc", "admissions-nsr-predoc": "nsr-predoc" };

  /* ------------------------------------------------------------ where this page sits */
  function siblings() {
    if (RX) return { h: "Research", links: RESEARCH.map(([h, t]) => ({ h, t })) };
    if (ABOUT_X.has(id)) return { h: "Policies", links: [["iimb-policies", "IIMB Policies"], ["iimb-regulations", "IIMB Regulations"], ["anti-ragging-policy", "Anti-ragging Policy"], ["policy-for-sexual-harassment-free-campus", "Policy for a Sexual Harassment-Free Campus"], ["prevention-of-sexual-harassment-act", "Prevention of Sexual Harassment Act (POSH 2013)"], ["handbook-sexual-harassment", "Handbook on Sexual Harassment of Women at Workplace"], ["diversity-inclusion-grievance-redressal-committee", "Diversity & Inclusion Grievance Redressal Committee"]].map(([s, t]) => ({ h: u(s), t })) };
    // a link to this page in the main menu: its programme flyout or its menu column lists the siblings
    const a = $$(`.site-header .dd a[href="${u(id)}"]`)[0];
    if (a) {
      const box = a.closest(".dd-subp") || a.closest(".dd-col");
      const head = $(".dd-h", box);
      return { h: head ? clean(head.textContent) : "In this section", links: $$("li > a", box).map((x) => ({ t: clean($("span", x) ? $("span", x).textContent : x.textContent), h: x.getAttribute("href") })) };
    }
    // a page reached from inside another page: its parent and the parent's other linked pages
    const par = P.par && IX[P.par];
    if (par) {
      const kids = Object.entries(IX).filter(([, m]) => m.p === P.par && m.dep === 2).map(([s, m]) => ({ t: m.t, h: u(s) }));
      return { h: par.t, parent: { t: par.t, h: u(P.par) }, links: kids };
    }
    return null;
  }

  function crumbs() {
    if (RX) return [`<a href="index.html">Home</a>`, `<a href="research.html">Research</a>`, `<span aria-current="page">${esc(P.t)}</span>`].join('<span aria-hidden="true">/</span>');
    const sec = SEC[P.sec] || SEC.about;
    const parts = [`<a href="index.html">Home</a>`, `<a href="${sec[1]}">${esc(sec[0])}</a>`];
    const prog = P.dep === 1 && P.par && J.prog(P.par);
    if (prog) parts.push(`<a href="${J.u.prog(prog.id)}">${esc(prog.short)}</a>`);
    if (P.dep === 2 && IX[P.par]) parts.push(`<a href="${u(P.par)}">${esc(IX[P.par].t)}</a>`);
    parts.push(`<span aria-current="page">${esc(P.t)}</span>`);
    return parts.join('<span aria-hidden="true">/</span>');
  }

  /* ------------------------------------------------------------ body enhancements */
  function slugify(t, used) {
    let s = "s-" + (J.slug(t).slice(0, 46) || "section"), k = s, n = 2;  // ids never start with a digit (valid selectors)
    while (used.has(k)) k = `${s}-${n++}`;
    used.add(k); return k;
  }

  function tabs(root) {
    $$(".pg-tabs", root).forEach((box, bi) => {
      const panes = [...box.children].filter((c) => c.classList.contains("pg-tab"));
      if (panes.length < 2) return;
      box.insertAdjacentHTML("afterbegin", `<div class="acc-tabs pg-tabbar" role="tablist" aria-label="Sections">${panes.map((t, i) => `<button role="tab" type="button" id="pgt-${bi}-${i}" aria-controls="pgp-${bi}-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ""}>${esc(t.dataset.t)}</button>`).join("")}</div>`);
      panes.forEach((t, i) => { t.id = `pgp-${bi}-${i}`; t.setAttribute("role", "tabpanel"); t.setAttribute("aria-labelledby", `pgt-${bi}-${i}`); t.tabIndex = 0; t.hidden = i > 0; });
      const bs = $$("[role=tab]", box);
      const pick = (b) => { bs.forEach((x) => { const on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; }); if (window.ScrollTrigger) ScrollTrigger.refresh(); };
      bs.forEach((b, i) => {
        b.addEventListener("click", () => pick(b));
        b.addEventListener("keydown", (e) => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; e.preventDefault(); const nx = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; pick(nx); nx.focus(); });
      });
    });
  }

  function accordions(root) {
    $$(".pg-acc summary", root).forEach((s) => { s.insertAdjacentHTML("beforeend", '<span class="faq-ic" aria-hidden="true"></span>'); });
    $$(".pg-acc details", root).forEach((dt) => dt.addEventListener("toggle", () => { dt.classList.toggle("open", dt.open); if (window.ScrollTrigger) ScrollTrigger.refresh(); }));
  }

  function media(root) {
    // a paragraph holding only a photograph becomes a figure that wipes in
    $$("p", root).forEach((p) => {
      const im = p.querySelector(":scope > img");
      if (!im || p.textContent.trim() || p.children.length !== 1) return;
      const fig = document.createElement("figure");
      fig.className = "pg-fig" + ((+im.getAttribute("width") || 0) < 420 ? " small" : "");
      p.replaceWith(fig); fig.appendChild(im);
    });
    $$(":scope > img", root).forEach((im) => { const fig = document.createElement("figure"); fig.className = "pg-fig"; im.replaceWith(fig); fig.appendChild(im); });
    $$(".pg-fig:not(.small)", root).forEach((f) => f.setAttribute("data-plate", "up"));
    $$(".pg-cards, .pg-docs, .pg-gallery, .pg-films", root).forEach((g) => g.setAttribute("data-stagger", ""));
    $$("img", root).forEach((im) => im.addEventListener("error", () => { const f = im.closest("figure, li"); (f && !f.querySelector("p, h3, h4") ? f : im).remove(); }, { once: true }));
    // gallery and inline photographs open in the viewer
    const pics = $$(".pg-gallery img, .pg-fig:not(.small) img", root);
    pics.forEach((im, i) => { im.tabIndex = 0; im.setAttribute("role", "button"); im.setAttribute("aria-label", `Open image ${i + 1} of ${pics.length}${im.alt ? ": " + im.alt : ""}`);
      const go = () => openLb(pics.map((x) => ({ src: x.currentSrc || x.src, alt: x.alt })), i);
      im.addEventListener("click", go); im.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
    // PDFs open their in-site page where one exists; the rest are marked as documents
    $$("a.pdf", root).forEach((a) => a.insertAdjacentHTML("beforeend", '<span class="pg-pdf">PDF</span>'));
  }

  /* (menu pages) a paragraph or list item that is only a link becomes a tile; runs of them form one grid */
  const onlyLink = (el) => { const a = el.querySelector(":scope > a"); return a && el.children.length === 1 && !a.querySelector("img") && clean(el.textContent) === clean(a.textContent) && clean(a.textContent).length > 1 ? a : null; };
  function tiles(root) {
    const tile = (a) => { a.classList.add("pg-tile"); const ext = a.classList.contains("ext") || /^https?:/.test(a.getAttribute("href") || ""); a.innerHTML = `<span class="pg-tile-t">${a.innerHTML}</span><span class="pg-tile-ar" aria-hidden="true">${icon(ext ? "arrow-up" : "arrow")}</span>`; };
    $$("ul, ol", root).forEach((l) => { if (l.closest(".pg-cards, .pg-docs, .pg-pages")) return; const lis = [...l.children]; if (lis.length < 2 || !lis.every((li) => li.tagName === "LI" && onlyLink(li))) return; l.classList.add("pg-tiles"); lis.forEach((li) => tile(onlyLink(li))); });
    let run = [];
    const flush = () => { if (!run.length) return; const ul = document.createElement("ul"); ul.className = "pg-tiles"; run[0].before(ul); run.forEach((p) => { const li = document.createElement("li"); const a = onlyLink(p); tile(a); li.appendChild(a); ul.appendChild(li); p.remove(); }); run = []; };
    [...root.querySelectorAll("p")].forEach((p) => { const a = onlyLink(p); if (a && !(a.getAttribute("href") || "").startsWith("mailto:")) { if (run.length && run[run.length - 1].nextElementSibling !== p) flush(); run.push(p); } else flush(); });
    flush();
  }
  /* (menu pages) lines with an e-mail address or a phone number gather into a contact card */
  const isContact = (el) => el.tagName === "P" && /\[at\]|@[a-z0-9-]+\.|\b(phone|mobile|tel|telephone|fax|e-?mail|office number)\b|\+91/i.test(el.textContent) && clean(el.textContent).length < 420;
  function contacts(root) {
    let run = [];
    const flush = () => { if (!run.length) return; const box = document.createElement("div"); box.className = "pg-contact"; box.innerHTML = `<p class="pg-contact-k">${icon("mail")}<span>Contact</span></p>`; run[0].before(box); run.forEach((p) => box.appendChild(p)); run = []; };
    [...root.children].forEach((el) => { if (isContact(el)) run.push(el); else flush(); });
    flush();
  }
  /* (admissions menu pages) the programme's facts and four steps, from data/admissions.js and data/prog-steps.js */
  function admissions() {
    const pid = ADM[id]; const box = $("[data-pg-adm]"); if (!pid || !box) return;
    const A = (I.admissions && I.admissions.progs) || {};
    const a = A[pid] || A[pid === "bsc" ? "bsc-economics" : pid] || null;
    const off = (I.progOfficial || {})[pid] || {};
    const st = (I.progSteps || {})[pid];
    const prog = J.prog(pid === "bsc" ? "bsc-economics" : pid);
    const facts = [["Duration", (a && a.duration) || off.dur], ["Eligibility", (a && a.elig) || off.elig], ["Leads to", off.grant], ["Applications", a ? (a.open ? "Open" : "Not open at present") : ""]].filter((f) => f[1]);
    if (!facts.length && !st) return;
    box.hidden = false;
    box.innerHTML = `${facts.length ? `<dl class="pg-adm-facts">${facts.map(([k, v]) => `<div${String(v).length > 42 ? ' class="long"' : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${st ? `<div class="pg-adm-steps"><p class="pg-adm-k">From interest to offer · ${esc(st.t)}</p><ol>${st.steps.map(([h, d], i) => `<li><span class="pg-adm-n">${i + 1}</span><span class="pg-adm-h">${esc(h)}</span><span class="pg-adm-d">${esc(d)}</span></li>`).join("")}</ol>
        <p class="pg-adm-src">Summarised from the official admission procedure${st.src && IX[st.src] ? `: <a class="ulink" href="${u(st.src)}">${esc(IX[st.src].t)}</a>` : ""}.</p></div>` : ""}
      <div class="pg-adm-cta">${prog ? `<a class="btn" href="${J.u.prog(prog.id)}">About the programme${icon("arrow")}</a>` : ""}<a class="btn ghost" href="admissions.html">All admissions 2027${icon("arrow")}</a></div>`;
  }

  function docTools(root) {
    // find in this document: Enter or the arrows step through the matches
    const box = $("[data-pg-find]"); if (!box) return;
    const inp = $("input", box), out = $("[data-pg-find-n]", box);
    let hits = [], at = -1;
    const clear = () => { $$("mark.pg-hit", root).forEach((m) => m.replaceWith(document.createTextNode(m.textContent))); root.normalize(); };
    const run = () => {
      clear(); hits = []; at = -1;
      const q = inp.value.trim(); if (q.length < 3) { out.textContent = ""; return; }
      const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((n) => {
        if (!re.test(n.nodeValue)) return; re.lastIndex = 0;
        const frag = document.createDocumentFragment(); let last = 0, m;
        while ((m = re.exec(n.nodeValue))) { frag.append(n.nodeValue.slice(last, m.index)); const mk = document.createElement("mark"); mk.className = "pg-hit"; mk.textContent = m[0]; frag.append(mk); hits.push(mk); last = m.index + m[0].length; }
        frag.append(n.nodeValue.slice(last)); n.replaceWith(frag);
      });
      out.textContent = hits.length ? `${hits.length} found` : "No matches";
      if (hits.length) step(1);
    };
    const step = (dir) => { if (!hits.length) return; if (at >= 0) hits[at].classList.remove("on"); at = (at + dir + hits.length) % hits.length; hits[at].classList.add("on"); out.textContent = `${at + 1} of ${hits.length}`; J.scrollTo(hits[at], -160); };
    let tmr; inp.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(run, 250); });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); step(e.shiftKey ? -1 : 1); } });
    $("[data-pg-find-prev]", box).addEventListener("click", () => step(-1));
    $("[data-pg-find-next]", box).addEventListener("click", () => step(1));
  }

  /* ------------------------------------------------------------ viewer */
  function openLb(items, i) {
    const dlg = $("[data-pg-lb]"); if (!dlg || !items.length) return;
    lbItems = items; lbAt = i; showLb();
    if (!dlg.open) dlg.showModal();
  }
  function showLb() {
    const it = lbItems[lbAt], fig = $("[data-pg-lb-fig]");
    let img = $("img", fig); if (!img) { img = new Image(); img.decoding = "async"; fig.prepend(img); }
    img.src = it.src; img.alt = it.alt || "";
    $("[data-pg-lb-cap]").textContent = `${lbAt + 1} / ${lbItems.length}${it.alt ? " · " + it.alt : ""}`;
    $("[data-pg-lb-prev]").disabled = lbItems.length < 2; $("[data-pg-lb-next]").disabled = lbItems.length < 2;
  }
  function setupLb() {
    const dlg = $("[data-pg-lb]"); if (!dlg) return;
    const step = (k) => { lbAt = (lbAt + k + lbItems.length) % lbItems.length; showLb(); };
    $("[data-pg-lb-prev]").addEventListener("click", () => step(-1));
    $("[data-pg-lb-next]").addEventListener("click", () => step(1));
    $("[data-pg-lb-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  }

  /* ------------------------------------------------------------ render */
  const kb = (n) => (n >= 1024 ? `${(n / 1024).toFixed(1)} MB` : `${n} KB`);

  function notFound() {
    document.title = "Page not found — IIM Bangalore";
    $("[data-pg-crumbs]").innerHTML = `<a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Not found</span>`;
    $("[data-pg-title]").textContent = "This page is not part of the site.";
    $("[data-pg-src]").innerHTML = "";
    $("[data-pg-body]").innerHTML = `<p>The address may be mistyped, or the page may have moved. <a class="ulink" href="search.html">Search the site</a>, or start from <a class="ulink" href="about.html">About</a>, <a class="ulink" href="programmes.html">Programmes</a>, <a class="ulink" href="admissions.html">Admissions</a> or <a class="ulink" href="faculty.html">Faculty</a>.</p>`;
  }

  function render() {
    P = I.page && I.page.s === id ? I.page : null;
    setupLb();
    if (!P) return notFound();
    document.title = `${P.t} — IIM Bangalore`;
    $$(".site-header .nav a[aria-current]").forEach((a) => a.removeAttribute("aria-current"));
    const top = RX ? $('.site-header .nav a[href="research.html"]') : $(`.site-header .nav [data-dd="${P.sec}"] > a`); if (top) top.setAttribute("aria-current", "page");
    const desc = $('meta[name="description"]'); if (desc) desc.setAttribute("content", (P.lede || (IX[id] || {}).d || P.t).slice(0, 160));
    $("[data-pg-crumbs]").innerHTML = crumbs();
    $("[data-pg-title]").textContent = P.t;
    if (P.lede) { const l = $("[data-pg-lede]"); l.textContent = P.lede; l.hidden = false; }
    const official = P.official && clean(P.official).toLowerCase() !== clean(P.t).toLowerCase() && P.official.length < 90 ? ` (published there as “${esc(clean(P.official))}”)` : "";
    $("[data-pg-src]").innerHTML = P.pdf
      ? `Rebuilt from the <a class="ulink" href="${esc(P.pdf.u)}">official PDF</a> on iimb.ac.in, read ${esc(P.read)}.`
      : `Rebuilt from <a class="ulink" href="${esc(P.src)}">the official page</a>${official}, read ${esc(P.read)}.`;

    const body = $("[data-pg-body]");
    if (P.kind === "pages") {
      const pages = P.pages || [];
      body.innerHTML = `<ol class="pg-pages" data-stagger>${pages.map((p, i) => `<li><button class="pg-page" type="button" data-pg-page="${i}" aria-label="Open page ${i + 1} of ${pages.length}"><img src="${esc(p.img)}" width="${p.w}" height="${p.h}" alt="" loading="${i < 4 ? "eager" : "lazy"}" decoding="async"></button><span class="pg-page-n num">${String(i + 1).padStart(2, "0")}</span></li>`).join("")}</ol>`
        + (pages.some((p) => p.text && p.text.length > 40) ? `<details class="pg-textv"><summary>Text of this document, page by page<span class="faq-ic" aria-hidden="true"></span></summary><div>${pages.map((p, i) => p.text && p.text.length > 40 ? `<h3>Page ${i + 1}</h3><p>${esc(p.text)}</p>` : "").join("")}</div></details>` : "");
      const items = pages.map((p, i) => ({ src: p.img, alt: `Page ${i + 1} of ${pages.length}` }));
      if (FLIP.has(id)) {
        flipbook(body, pages);
        const grid = $(".pg-pages", body); if (grid) grid.insertAdjacentHTML("beforebegin", `<p class="ab-k fb-all">All pages</p>`);
        if (id === "internationalization-brochure") $(".fb-bar", body).insertAdjacentHTML("afterend", `<p class="fb-note">The brochure is set as images; its text is on the <a class="ulink" href="page.html?id=internationalization">Internationalization</a> page.</p>`);
      }
      $$("[data-pg-page]", body).forEach((b) => b.addEventListener("click", () => openLb(items, +b.dataset.pgPage)));
    } else {
      body.innerHTML = P.html || "<p>The official page has no further text.</p>";
      if (P.kind === "doc") body.classList.add("pg-doc");
      tabs(body); accordions(body); media(body);
      if (M && P.kind === "html") { tiles(body); contacts(body); }
      if (SECT.has(id)) { tableUI(body); sections(body); body.classList.add("pg-sect"); }
      if (M && LETTERS.has(id)) {
        body.classList.add("pg-letter");
        // the official page ends with an icon-font glyph that has no meaning here
        $$("em", body).forEach((e) => { if (/^[-\s]*$/.test(e.textContent)) e.replaceWith(""); });
      }
    }
    if (M) {
      $("[data-pgv]").classList.add("pg30"); admissions();
      if (FEATURE[id]) body.insertAdjacentHTML("beforebegin", FEATURE[id]());
      const band = (BAND[id] || []).filter((k) => J.photo(k));
      if (band.length) $(".pg-main").insertAdjacentHTML("beforeend", `<div class="pg-band">${band.map((k) => `<figure>${J.img(k, { want: 1600, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" })}<figcaption>${esc(J.photo(k).caption || "")}</figcaption></figure>`).join("")}<p class="src">Photographs: ${[...new Set(band.map((k) => J.photo(k).credit))].map(esc).join("; ")}.</p></div>`);
      $$("[data-pgf-img]").forEach((b) => b.addEventListener("click", () => openLb([{ src: b.dataset.pgfImg, alt: ($("b", b) || b).textContent.trim() }], 0)));
    }

    // side of the hero: the document card, the section's jump list, or the page's photograph
    const used = new Set();
    const heads = $$(P.kind === "doc" ? ":scope > h2" : ":scope > h2, :scope > .pg-tabs, :scope > .pg-sec > .pg-sec-side > h2", body).filter((h) => h.tagName === "H2" ? clean(h.textContent).length > 1 : false);
    heads.forEach((h) => { h.id = slugify(clean(h.textContent), used); });
    const side = $("[data-pg-side]");
    if (P.pdf) {
      side.innerHTML = `<div class="pg-docard"><p class="pg-docard-k">${P.kind === "pages" ? "Document" : "Text document"}</p>
        <dl><div><dt>Pages</dt><dd class="num">${P.pdf.n}</dd></div><div><dt>File</dt><dd>PDF, ${kb(P.pdf.kb)}</dd></div></dl>
        <a class="btn" data-keep href="${esc(P.pdf.u)}">Download the official PDF${icon("arrow-up")}</a>
        ${P.kind === "doc" ? `<div class="pg-find" data-pg-find role="search"><label for="pg-find-i">Find in this document</label><div class="pg-find-row"><input id="pg-find-i" type="search" autocomplete="off" placeholder="A word or phrase"><button type="button" data-pg-find-prev aria-label="Previous match">${icon("chev-l")}</button><button type="button" data-pg-find-next aria-label="Next match">${icon("chev-r")}</button></div><p class="pg-find-n" data-pg-find-n aria-live="polite"></p></div>` : ""}</div>`;
    } else if (!M && heads.length >= 3) {
      side.innerHTML = `<ul class="pr-keys pg-keys" aria-label="On this page">${heads.slice(0, 7).map((h) => `<li><a href="#${h.id}">${esc(clean(h.textContent))}</a></li>`).join("")}</ul>`;
    } else {
      const prog = P.par && J.prog(P.par);
      const firstImg = P.img;
      if (M && HERO[id] && J.photo(HERO[id])) side.innerHTML = `<figure class="pg-heroimg">${J.img(HERO[id], { want: 1600, sizes: "(min-width: 1000px) 40vw, 100vw", alt: "", lazy: false })}</figure>`;
      else if (prog && J.photo(prog.img)) side.innerHTML = `<figure class="pg-heroimg plate" data-plate="up">${J.img(prog.img, { want: 800, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "", lazy: false })}</figure>`;
      else if (firstImg) {
        side.innerHTML = `<figure class="pg-heroimg plate" data-plate="up"><img src="${esc(firstImg)}" alt="" decoding="async"></figure>`;
        const dup = $$("img", body).find((im) => im.getAttribute("src") === firstImg);
        if (dup && !dup.closest(".pg-cards, .pg-gallery, .pg-docs")) (dup.closest(".pg-fig") || dup).remove();
      }
      else if (M && J.photo(SEC_IMG[RX ? "research" : P.sec] || SEC_IMG.about)) side.innerHTML = `<figure class="pg-heroimg">${J.img(SEC_IMG[RX ? "research" : P.sec] || SEC_IMG.about, { want: 1600, sizes: "(min-width: 1000px) 40vw, 100vw", alt: "", lazy: false })}</figure>`;
      else side.remove();
    }
    if (M) {
      const fig = $("[data-pg-side] .pg-heroimg img");
      if (fig) { const sz = () => { if (fig.naturalWidth && fig.naturalWidth < 520) fig.closest("figure").classList.add("portrait"); }; fig.complete ? sz() : fig.addEventListener("load", sz, { once: true }); }
      if (heads.length >= 2) { const k = $("[data-pg-keys]"); k.innerHTML = heads.slice(0, 8).map((h) => `<li><a href="#${h.id}">${esc(clean(h.textContent).slice(0, 48))}</a></li>`).join(""); k.hidden = false; }
      $(".pghead").classList.toggle("has-side", !!$("[data-pg-side]"));
    }
    if (P.kind === "doc") docTools(body);
    $$('.pg-keys a, .pg-chips a, a[href^="#"]', $(".pghead")).forEach((a) => a.addEventListener("click", (e) => { const t = $(a.getAttribute("href")); if (t) { e.preventDefault(); J.scrollTo(t); } }));

    // the section list beside the text
    const sib = siblings(), nav = $("[data-pg-nav]");
    if (M) {
      nav.remove();
      if (sib && sib.links.length > 1) {
        const cur = sib.links.findIndex((l) => l.h === u(id));
        $("[data-pg-more-sec]").hidden = false;
        $("[data-pg-more-h]").textContent = `More in ${sib.h}`;
        $("[data-pg-more]").innerHTML = `<ul class="pg-sibs" data-stagger>${sib.links.slice(0, 24).map((l, i) => i === cur
          ? `<li><span class="pg-sib on" aria-current="page"><span class="pg-sib-k">You are here</span><span class="pg-sib-t">${esc(l.t)}</span></span></li>`
          : `<li><a class="pg-sib" href="${esc(l.h)}"><span class="pg-sib-t">${esc(l.t)}</span><span class="pg-sib-ar" aria-hidden="true">${icon("arrow")}</span></a></li>`).join("")}</ul>`;
      }
    } else if (sib && sib.links.length) {
      const LIM = 14, cur = sib.links.findIndex((l) => l.h === u(id));
      const list = sib.links.map((l, i) => `<li${i >= LIM && i !== cur ? ' class="more" hidden' : ""}><a href="${esc(l.h)}"${l.h === u(id) ? ' aria-current="page"' : ""}>${esc(l.t)}</a></li>`).join("");
      nav.setAttribute("aria-label", "In this section");
      nav.innerHTML = `${sib.parent ? `<a class="pg-back" href="${esc(sib.parent.h)}">${icon("chev-l")}<span>Back to ${esc(sib.parent.t)}</span></a>` : ""}<details class="pg-nav-d"${innerWidth >= 1000 ? " open" : ""}><summary class="pg-nav-h">${esc(sib.parent ? "Also linked from that page" : sib.h)}<span class="pg-nav-n">${sib.links.length}</span></summary><ol>${list}</ol>${sib.links.length > LIM ? `<button class="text-btn pg-nav-all" type="button" data-pg-all>Show all ${sib.links.length}</button>` : ""}</details>`;
      const all = $("[data-pg-all]", nav); if (all) all.addEventListener("click", () => { $$("li.more", nav).forEach((li) => (li.hidden = false)); all.remove(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
      // previous / next in the same list
      if (cur >= 0 && sib.links.length > 1) {
        const prev = sib.links[cur - 1], next = sib.links[cur + 1];
        $("[data-pg-more-sec]").hidden = false;
        $("[data-pg-more-h]").textContent = sib.parent ? `More from “${sib.parent.t}”` : `More in ${sib.h}`;
        $("[data-pg-more]").innerHTML = `<nav class="pg-pager" aria-label="Previous and next pages">${prev ? `<a class="pg-pg prev" href="${esc(prev.h)}"><span class="meta">Previous</span><span class="h3">${esc(prev.t)}</span>${icon("arrow")}</a>` : "<span></span>"}${next ? `<a class="pg-pg next" href="${esc(next.h)}"><span class="meta">Next</span><span class="h3">${esc(next.t)}</span>${icon("arrow")}</a>` : "<span></span>"}</nav>`;
      }
    } else nav.remove();

    const hang = heads.length >= 3 ? J.hangIndex(heads.map((h) => ({ id: h.id, t: clean(h.textContent).slice(0, 60) })), { label: "On this page", after: ".pghead" }) : null;
    return hang;
  }

  function intro(delay) {
    J.defaultIntro(delay);
    if (!J.gsap || !P) return;
    $$(".pg-prose > h2").forEach((h) => h.setAttribute("data-split", ""));
    J.batchIn(".pg-prose > :is(p, ul:not([data-stagger]), ol:not([data-stagger]), h3, h4, .pg-acc, .pg-tabs, .pg-table, .pg-film, blockquote, hr, .cl)");
    J.batchIn(".pg-nav li");
  }

  J.page(render, intro);
})();
