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
  // this page has its own design under Publications (15 Dec 2026)
  if (id === "thought-leadership-articles") { location.replace("thought-leadership-articles.html"); return; }
  const IX = I.pageIndex || {};
  const SEC = { giving: ["Giving", "page.html?id=giving"], about: ["About", "about.html"], programmes: ["Programmes", "programmes.html"], admissions: ["Admissions", "admissions.html"], faculty: ["Faculty", "faculty.html"] };
  const u = (slug) => `page.html?id=${encodeURIComponent(slug)}`;
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  let P = null, lbItems = [], lbAt = 0;
  // the three research pages linked from research.html also get the 30 Nov design, filed under Research
  const RESEARCH = [["research.html", "Research at IIMB"], [u("iimb-research"), "Research & Publications"], [u("iimb-research-working-papers"), "Working Papers"], [u("publications"), "Publications"]];
  const RX = RESEARCH.slice(1).some(([h]) => h === u(id));
  // a page linked from the main menus gets the 30 Nov design
  // three policy pages linked from the About page's Policies cards are designed with the menu pages
  const POLX = ["internal-committee-july-2026", "ic-policy", "iim-visakha-guidelines", "prevention-of-sexual-harassment-act", "rules-sexual-harassment-workplace", "ugc-regulation-prevention-and-prohibition-1", "handbook-sexual-harassment", "policy-for-sexual-harassment-free-campus", "anti-ragging-policy", "iim-act", "iim-act-amendment-2023-16th-august-2023-gazettenotification", "iim-rules-gazette-notification", "iim-rules-amendment-2022", "iimb-rules-amendment-2023", "iimb-regulations", "whistle-blower-policy-kannada", "whistle-blower-policy-hindi", "whistle-blower-policy-english-0", "diversity-inclusion-grievance-redressal-committee"];
  const ABOUT_X = new Set(POLX);
  // titles as the official IIMB Policies page lists them, where the in-site copy took a neighbouring link's text
  const TITLE_FIX = { "faculty-decision-sciences": "Decision Sciences", "economics-area": "Economics", "faculty-information-systems": "Information Systems", "faculty-marketing": "Marketing", "faculty-obhrm": "Organisational Behaviour & Human Resources Management", "faculty-production-operations": "Production & Operations Management", "centres-of-excellence-cpp-people": "Public Policy", "faculty-strategy": "Strategy", "ugc-regulation-prevention-and-prohibition-1": "University Grants Commission (Prevention, prohibition and redressal of sexual harassment of women employees and students in higher educational institutions) Regulations, 2015" };
  /* the ten area pages linked from Faculty > Areas: area name (as in the faculty data), the photograph the official Areas
     page uses for it, and its accent (all the Decision Sciences maroon, as Dhanya asked) */
  const AREAS = {
    "faculty-decision-sciences": ["Decision Sciences", "49c46ae131", "#7a1f1f"], "economics-area": ["Economics", "cf424c705a", "#7a1f1f"],
    "entrepreneurship-area": ["Entrepreneurship", "530372ae5a", "#7a1f1f"], "finance-accounting-area": ["Finance & Accounting", "eaadec8013", "#7a1f1f"],
    "faculty-information-systems": ["Information Systems", "6dbfe47e64", "#7a1f1f"], "faculty-marketing": ["Marketing", "fc3ba3a522", "#7a1f1f"],
    "faculty-obhrm": ["Organisational Behaviour & HRM", "55f6d72acb", "#7a1f1f"], "faculty-production-operations": ["Production & Operations Management", "ff68db9cbf", "#7a1f1f"],
    "centres-of-excellence-cpp-people": ["Public Policy", "a24e55e057", "#7a1f1f"], "faculty-strategy": ["Strategy", "20aa88370a", "#7a1f1f"],
  };
  // pages once in the Faculty menu (now cut to the official eight links) keep their design
  const WAS_MENU = new Set(["faculty-profile-book", "faculty-recruitments", "thought-leadership-articles"]);
  // every page under a programme (Programmes menu: PhD, PGP ... Executive Education) gets the designed layout too
  const PROGSUB = (IX[id] || {}).sec === "programmes" && !!(IX[id] || {}).p && !!J.prog((IX[id] || {}).p);
  const M = RX || PROGSUB || id === "giving" || !!AREAS[id] || WAS_MENU.has(id) || ABOUT_X.has(id) || !!document.querySelector(`.site-header .dd a[href="${u(id)}"]`);
  /* 2 Dec 2026: every page under About gets its own official photograph in the opening (HERO) and a band of three
     official photographs (BAND). Keys are IIMB.photos entries credited to iimb.ac.in or the IIMB Archives. */
  const HERO = {
    "iimb-archives": "archive-plaque", "iimb-policies": "gal-block", "chairperson-s-message": "aerial", "director-in-charge": "pergola", "library": "library-hall", "photo-gallery": "aerial", "giving": "https://www.iimb.ac.in/giving/images/DJI_0043.jpg",
    "student-welfare-office": "gal-lawn", "office-of-diversity-and-inclusion": "diversity", "internationalization": "gal-courtyard",
    "global-network-for-advanced-management-gnam": "hr-epgp-paris", "diversity-inclusion-grievance-redressal-committee": "gal-walk",
  };
  const G_POLICY = ["gal-block", "main-block", "gal-courtyard"], G_LIFE = ["ug-steps", "gal-walk", "gal-lawn"], G_WORLD = ["hr-exchange", "hr-epgp-paris", "hr-epgp-essec"], G_PAST = ["archive-inauguration", "archive-construction", "archive-class"];
  const BAND = {
    "chairperson-s-message": [], "iimb-regulations": G_POLICY, "iimb-policies": ["main-block", "gal-courtyard", "stone-bougainvillea"],
    "iimb-brochure": ["aerial-top", "lib-floor", "ug-steps"], "iimb-archives": [], "library": [], "director-in-charge": [],
    "photo-gallery": [], "student-welfare-office": ["gal-green", "gal-tree", "aerial-top"], "anti-ragging-policy": ["ug-walk", "gal-walk", "gal-lawn"],
    "office-of-diversity-and-inclusion": ["ug-steps", "gal-walk", "gal-lawn"], "policy-for-sexual-harassment-free-campus": G_POLICY,
    "the-green-playbook": ["sustainability", "gal-green", "gal-tree"], "internationalization": ["aerial-top", "ug-walk", "gal-lawn"], "internationalization-brochure": G_WORLD,
    "council-on-business-and-society-cobs": ["hr-exchange", "hr-epgp-paris", "gal-courtyard"], "global-network-for-advanced-management-gnam": ["hr-exchange", "hr-epgp-essec", "hr-pgpba-class"],
    "diversity-inclusion-grievance-redressal-committee": G_LIFE, "handbook-sexual-harassment": G_POLICY, "prevention-of-sexual-harassment-act": G_POLICY,
  };
  /* 3 Dec 2026: GNAM, CoBS and Internationalization are laid out section by section (heading and photographs on the
     left, text across the rest), with tables and lists as designed blocks. Photographs: official IIMB photographs and
     ones cut from the Internationalization Brochure 2026 (assets/img/about/intl), none repeated on a page. */
  const SECT = new Set(["global-network-for-advanced-management-gnam", "council-on-business-and-society-cobs", "internationalization", "student-welfare-office"]);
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
    "student-welfare-office": { "_intro": [{ k: "ug-steps" }, { k: "life-cohort" }], "our support resources": [{ k: "gal-walk" }], "other support resources": [{ k: "ug-walk" }] },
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
      const key = gr.h ? Object.keys(map).find((k) => clean(gr.h.textContent).toLowerCase().startsWith(k)) : (map._intro ? "_intro" : null);
      const phs = key ? map[key] : [];
      if (phs.length) side.insertAdjacentHTML("beforeend", `<div class="pg-sec-ph">${phs.map((ph) => ph.k ? `<figure>${J.img(ph.k, { want: 1600, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" })}<figcaption>${esc(J.photo(ph.k).caption || "")}</figcaption></figure>` : `<figure><img src="${ph.src}" alt="" loading="lazy" decoding="async"><figcaption>${esc(ph.cap)}</figcaption></figure>`).join("")}</div>`);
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
  /* 3 Dec 2026: pages under About with a layout of their own, built from the page's official content */
  const tmp = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d; };
  const T = (el) => clean(el ? el.textContent : "");
  const PERSON = {
    "chairperson-s-message": { img: "assets/img/about/off/chairperson.jpg", name: "Dr. Devi Prasad Shetty", role: "Chairperson, Board of Governors, IIMB", org: "Chairman and Founder, Narayana Health", mail: "chair@iimb.ac.in", k: "Message from the Chairperson" },
    "director-in-charge": { img: "assets/img/about/off/director.jpg", name: "Professor U Dinesh Kumar", role: "Director-in-charge, IIMB", org: "Chairperson, Data Centre and Analytics Lab · Decision Sciences", mail: "director@iimb.ac.in", k: "Director-in-charge", profile: "person.html?id=u-dinesh-kumar" },
  };
  function person(c, html) {
    const d = tmp(html);
    // the chairperson's page repeats the portrait, the heading and the name above the letter: they move to the side
    $$("img", d).forEach((im) => (im.closest("p") || im).remove());
    if (id === "chairperson-s-message") { const h2 = $("h2", d), h3 = $("h3", d); if (h2) h2.remove(); if (h3) { const nx = h3.nextElementSibling; h3.remove(); if (nx && /Narayana/.test(nx.textContent)) nx.remove(); } }
    $$("em", d).forEach((e) => { if (!/[A-Za-z0-9]/.test(e.textContent)) e.remove(); });
    return `<div class="pp30">
      <aside class="pp30-side"><figure class="pp30-ph"><img src="${c.img}" width="500" height="500" alt="${esc(c.name)}"></figure>
        <p class="pp30-k">${esc(c.k)}</p><h2 class="pp30-n">${esc(c.name)}</h2><p class="pp30-r">${esc(c.role)}</p><p class="pp30-o">${esc(c.org)}</p>
        <p class="pp30-links"><a class="ulink" href="mailto:${c.mail}">${c.mail}</a>${c.profile ? `<a class="arrow-link" href="${c.profile}"><span>Full faculty profile</span>${icon("arrow")}</a>` : ""}</p></aside>
      <div class="pp30-body ${id === "chairperson-s-message" ? "letter" : "bio"}">${d.innerHTML}</div></div>`;
  }
  function archives(html) {
    const ps = $$("p", tmp(html)).map((x) => x.innerHTML);
    const ph = (k) => J.photo(k) ? `<figure>${J.img(k, { want: 1600, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" })}<figcaption>${esc(J.photo(k).caption || "")}</figcaption></figure>` : "";
    const sec = (h, body, phs) => `<section class="pg-sec"><div class="pg-sec-side"><h2>${h}</h2><div class="pg-sec-ph">${phs.map(ph).join("")}</div></div><div class="pg-sec-body">${body}</div></section>`;
    return `<div class="pg-sect">
      ${sec("The beginning", `<p class="ar-lead">${esc(P.lede || "")}</p><p>${ps[0] || ""}</p>`, ["archive-inauguration", "archive-groundbreaking"])}
      ${sec("The IIMB Archives", `<p>${ps[1] || ""}</p>`, ["archive-construction"])}
      ${sec("Oral History Project", `<p>${ps[2] || ""}</p>`, ["archive-class"])}
      ${sec("For researchers", `<p>${ps[3] || ""}</p>`, ["archive-site"])}
      ${sec("Share your memories", `<p>${ps[4] || ""}</p><p class="ar-cta"><a class="btn" href="mailto:archives@iimb.ac.in">Write to the Archives${icon("arrow")}</a><a class="btn ghost" href="about.html#timeline">50 years of milestones${icon("arrow")}</a><a class="btn ghost" href="https://www.iimb.ac.in/archives/">IIMB Archives on iimb.ac.in${icon("arrow-up")}</a></p>`, [])}
    </div>`;
  }
  function odi(html) {
    const d = tmp(html), items = []; let cur = null;
    [...d.children].forEach((el) => {
      if (el.tagName === "H2") { cur = { t: T(el), u: "", x: [] }; items.push(cur); return; }
      if (el.tagName !== "P") return;
      const a = $("a", el), txt = T(el);
      if (a && txt === T(a)) { if (cur && !cur.u) cur.u = a.getAttribute("href"); else { cur = { t: "", u: a.getAttribute("href"), x: [] }; items.push(cur); } }
      else if (txt) { if (!cur) { cur = { t: "", u: "", x: [] }; items.push(cur); } cur.x.push(txt); }
    });
    const src = (u) => { if (!u) return ""; if (u.startsWith("page.html")) return "On this site"; try { const h = new URL(u).hostname.replace(/^www\./, ""); return /safelinks|bit\.ly|cudasvc/.test(h) ? "Media coverage" : h; } catch (e) { return ""; } };
    const list = items.filter((i) => i.t || i.x.length);
    return `<div class="odi-intro"><p class="odi-lead">The Office of Diversity and Inclusion (ODI) was established in January 2010 to address the needs of students with disabilities on the IIMB campus. It is the single point of contact for students with disabilities.</p>
        <p>These disabilities include visual/hearing impairment, locomotor disabilities, and intellectual disabilities, and other disabilities such as Thalassemia. Our goal is to provide students with disabilities an environment where they can learn and perform to their full potential. ODI works with Programme Offices and faculty to ensure that students’ learning experiences are excellent both inside and outside the classroom.</p>
        <p class="odi-cta"><a class="btn" href="mailto:odi@iimb.ac.in">odi@iimb.ac.in${icon("arrow")}</a><a class="btn ghost" href="page.html?id=diversity-inclusion-grievance-redressal-committee">Grievance Redressal Committee${icon("arrow")}</a></p>
        <p class="src">From the official Equal Opportunity page.</p></div>
      <h2 class="odi-h">Stories and media mentions <span class="num">${list.length}</span></h2>
      <ol class="odi-grid">${list.map((i, k) => `<li class="odi-c${k % 7 === 0 ? " big" : ""}">${i.u ? `<a href="${esc(i.u)}">` : "<div>"}<span class="odi-src">${esc(src(i.u))}</span><span class="odi-t">${esc(i.t || i.x[0] || "")}</span>${i.t && i.x.length ? `<span class="odi-x">${esc(i.x.join(" "))}</span>` : ""}${i.u ? `<span class="odi-go">Read${icon(i.u.startsWith("page.html") ? "arrow" : "arrow-up")}</span></a>` : "</div>"}</li>`).join("")}</ol>`;
  }
  function policies(html) {
    const d = tmp(html), groups = []; let g = { h: "Policies on a safe and respectful campus", items: [] }; groups.push(g);
    [...d.children].forEach((el) => {
      if (el.tagName === "H2") { g = { h: T(el), items: [] }; groups.push(g); return; }
      if (el.tagName === "UL") $$("a", el).forEach((a) => g.items.push({ t: T(a), u: a.getAttribute("href") }));
      if (el.tagName === "H3" && /Diversity/.test(T(el))) { g = { h: "Diversity & Inclusion", items: [] }; groups.push(g); g.pending = T(el); }
      if (el.tagName === "P") { const a = $("a", el); if (a) g.items.push({ t: g.pending || g.h, u: a.getAttribute("href") }); }
    });
    const lang = /^(Kannada|Hindi|English)$/;
    return `<div class="pol30">${groups.filter((x) => x.items.length).map((x, gi) => `<section class="pol30-g"><h2 class="pol30-h"><span class="num">${String(gi + 1).padStart(2, "0")}</span>${esc(x.h)}</h2>
      <ul class="pol30-list${x.items.every((i) => lang.test(i.t)) ? " langs" : ""}">${x.items.map((i) => `<li><a class="pol30-c" href="${esc(i.u)}"><span class="pol30-ic" aria-hidden="true">${lang.test(i.t) ? esc(i.t.slice(0, 2)) : "§"}</span><span class="pol30-t">${esc(lang.test(i.t) ? `${x.h} · ${i.t}` : i.t)}</span><span class="pol30-ar" aria-hidden="true">${icon("arrow")}</span></a></li>`).join("")}</ul></section>`).join("")}</div>`;
  }
  function library(html) {
    const d = tmp(html);
    const dbs = $$("p > a", d).filter((a) => T(a) && !$("img", a) && T(a.closest("p")) === T(a) && /^https?:/.test(a.getAttribute("href") || "")).map((a) => ({ t: T(a), u: a.getAttribute("href") }));
    const journals = $$("a > img", d).filter((im) => !im.closest("p")).map((im) => ({ src: im.getAttribute("src"), u: im.parentNode.getAttribute("href") }));
    const ebooks = $$("p > a > img", d).map((im) => ({ src: im.getAttribute("src"), u: im.parentNode.getAttribute("href") }));
    const news = $$("h3", d).map(T).filter((t) => t && !/UPCOMING/i.test(t));
    const lists = $$("ul", d).filter((u) => $("a", u)).map((u) => $$("li", u).map((li) => { const a = $("a", li); return { t: T(li), u: a ? a.getAttribute("href") : "" }; }));
    const sep = $$("p", d).filter((x) => /\|\|/.test(x.textContent)).map((x) => $$("a", x).map((a) => ({ t: T(a), u: a.getAttribute("href") })));
    const guides = $$("p", d).filter((x) => !$("a", x) && T(x) && T(x).length < 40 && !/^(SERVICES|QUICK LINKS|IIMB Library|Guides|Copyright|\d)/i.test(T(x))).map(T);
    const addr = $$("p", d).find((x) => /library@iimb/.test(x.textContent));
    const SPINE = ["#631111", "#a92d2d", "#8a5a2b", "#2f4a3a", "#c98b2b", "#3b3b5c", "#7a2e3a", "#b5651d", "#4a6a7a", "#5c3d2e"];
    const LIB = "https://library.iimb.ac.in/library";
    const tile = (l) => `<span class="lb-link">${esc(l.t)}</span>`;
    return `<div class="lb">
      <section class="lb-hero">
        <div class="lb-hero-t"><p class="lb-k">IIMB Library</p><h2 class="lb-h">Books, journals, databases and data, under one roof.</h2>
          <p class="lb-intro">A glance at what the library holds and offers. Searching, borrowing and every database open on the library’s own website.</p>
          <p><a class="btn" data-keep href="${LIB}">Visit the IIMB Library${icon("arrow-up")}</a></p>
          <dl class="lb-glance">${[[dbs.length, "popular databases"], [journals.length, "journals on the stand"], [news.length, "e-newspapers and magazines"], [guides.length, "guides and services"]].map(([v, l]) => `<div><dt class="num">${v}</dt><dd>${l}</dd></div>`).join("")}</dl></div>
        <div class="lb-hero-ph">${J.img("lib-floor", { want: 2400, sizes: "(min-width: 1000px) 50vw, 100vw", alt: "The IIMB library" })}</div>
      </section>
      <section class="lb-sec"><div class="lb-sec-h"><p class="lb-k">Popular databases</p><h3>${dbs.length} databases, on the shelf</h3></div>
        <ul class="lb-shelf">${dbs.map((x, i) => `<li style="--c:${SPINE[i % SPINE.length]};--h:${78 + ((i * 37) % 22)}%"><span class="lb-spine"><span>${esc(x.t)}</span></span></li>`).join("")}</ul></section>
      <section class="lb-sec cream"><div class="lb-sec-h"><p class="lb-k">Popular journals</p><h3>On the journals stand</h3></div>
        <ul class="lb-covers">${journals.map((x) => `<li><img src="${esc(x.src)}" alt="Journal cover" loading="lazy"></li>`).join("")}</ul></section>
      <section class="lb-sec"><div class="lb-sec-h"><p class="lb-k">E-books new arrivals</p><h3>Just in</h3>${sep[0] ? `<p class="lb-inline">${sep[0].map(tile).join("")}</p>` : ""}</div>
        <ul class="lb-covers books">${ebooks.map((x) => `<li><img src="${esc(x.src)}" alt="E-book cover" loading="lazy"></li>`).join("")}</ul></section>
      <section class="lb-sec dark"><div class="lb-sec-h"><p class="lb-k">E-newspapers and magazines</p><h3>The reading room</h3>${sep[1] ? `<p class="lb-inline">${sep[1].map(tile).join("")}</p>` : ""}</div>
        <ul class="lb-papers">${news.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>
      ${guides.length ? `<section class="lb-sec"><div class="lb-sec-h"><p class="lb-k">Guides and services</p><h3>How to find what you need</h3></div><ul class="lb-guides">${guides.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>` : ""}
      <section class="lb-sec cream"><div class="lb-sec-h"><p class="lb-k">Quick links</p><h3>The library, at a glance</h3></div>
        <div class="lb-cols">${lists.map((l, i) => `<div><p class="lb-col-h">${["About the library", "Collections and policies", "IIMB research"][i] || ""}</p><ul>${l.map((x) => `<li>${tile(x)}</li>`).join("")}</ul></div>`).join("")}
          ${addr ? `<div class="lb-addr"><p class="lb-col-h">Visit or write</p><p>${clean(addr.textContent).replace(/(IIM Bangalore|Bannerghatta Road|560 076)/g, "$1<br>")}</p></div>` : ""}</div></section>
      <section class="lb-end"><p class="lb-k">Everything else is on the library’s website</p><h3>Search the catalogue, open a database, renew a book.</h3><a class="btn" data-keep href="${LIB}">Visit the IIMB Library${icon("arrow-up")}</a></section>
    </div>`;
  }
  /* the official Photo Gallery's photographs first, then the best official photographs from across the site and the
     IIMB Giving gallery (shown from iimb.ac.in), grouped by theme with filter chips; every one opens in the viewer */
  function gallery() {
    const GIV = "https://www.iimb.ac.in/giving/gallery/";
    const groups = [
      ["campus", "Campus", ["gal-pergola", "gal-courtyard", "gal-canopy", "gal-walk", "gal-green", "gal-stair", "gal-tree", "gal-block", "gal-lawn", "aerial-top", "main-block", "stone-bougainvillea", "pergola", "hr-about-avenue", "hr-ee-avenue", "hr-ee-corridor", "lawn", "main-gate"]],
      ["people", "Students and campus life", ["ug-walk", "ug-steps", "hr-pgp-batch", "pgp-cohort", "ug", "hr-pgp-group", "hr-pgpem-steps", "hr-predoc-steps", "predoc", "hr-predoc-walk", "phd", "hr-exchange", "hr-epgp-paris", "hr-epgp-essec", "sport", "music", "hockey", "cafeteria", "life-cohort"]],
      ["learning", "Learning spaces", ["lib-floor", "library-hall", "auditorium", "hr-pgpba-class", "hr-pgppm-class", "hr-recruiters"]],
      ["events", "Ceremonies and giving", (I.page && I.page.s === "photo-gallery" ? [] : []).concat([["DAA-Ceremony-2026.JPG", "DAA Ceremony 2026"], ["Sundar-Central-Pergola-2026.jpg", "Unveiling of the Prof. Sundar Venkatesh Central Pergola, Donor Reception 2026"], ["Narayana-Murthy.jpg", "Fireside chat with N.R. Narayana Murthy and Aditya Puri"], ["Foundation-Day-2025.jpg", "Foundation Day 2025"], ["tony-james-centre.jpg", "Inauguration of the Tony James Centre for Private Equity and Venture Capital"], ["daa-2025.JPG", "The 2025 Distinguished Alumni Awards"], ["indira-rajaraman-classroom-2026.jpg", "Unveiling of the Dr. Indira Rajaraman classroom, 2026"], ["Inauguration-NeSL.jpg", "Inauguration of the NeSL EV bus"], ["PGP-orientation-June-2022.JPG", "PGP orientation, June 2022"], ["PGP-1997-2022.jpg", "PGP 1997, 25th-year reunion, 2022"], ["FPM.JPG", "FPM reunion"], ["PGP-1984.JPG", "PGP 1984 reunion"]].map(([f, c]) => ({ src: GIV + f, cap: c })))],
      ["archives", "From the Archives", ["archive-inauguration", "archive-groundbreaking", "archive-site", "archive-construction", "archive-class", "archive-plaque"]],
    ];
    const items = [];
    groups.forEach(([g, , list]) => list.forEach((k) => {
      if (typeof k === "string") { if (J.photo(k) && k !== HERO["photo-gallery"]) items.push({ g, html: J.img(k, { want: 1600, sizes: "(min-width: 1100px) 25vw, (min-width: 700px) 50vw, 100vw", alt: J.photo(k).caption || "IIM Bangalore" }), cap: J.photo(k).caption || "" }); }
      else items.push({ g, html: `<img src="${esc(k.src)}" alt="${esc(k.cap)}" loading="lazy" decoding="async">`, cap: k.cap });
    }));
    const count = (g) => items.filter((x) => x.g === g).length;
    return `<div class="gw-bar" role="toolbar" aria-label="Show photographs of"><button type="button" class="on" data-gw="all" aria-pressed="true">All <span>${items.length}</span></button>${groups.map(([g, t]) => `<button type="button" data-gw="${g}" aria-pressed="false">${esc(t)} <span>${count(g)}</span></button>`).join("")}</div>
      <div class="gw gw-all">${items.map((x, i) => `<figure class="gw-i g${i % 12}" data-g="${x.g}">${x.html}<figcaption>${esc(x.cap)}</figcaption></figure>`).join("")}</div>
      <p class="src">Photographs from the official IIMB Photo Gallery, the IIMB website, the IIMB Archives and the IIMB Giving gallery.</p>`;
  }
  function galleryUI(root) {
    const btns = $$("[data-gw]", root), figs = $$(".gw-i", root);
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      figs.forEach((f) => { f.hidden = b.dataset.gw !== "all" && f.dataset.g !== b.dataset.gw; });
      $(".gw", root).classList.toggle("gw-all", b.dataset.gw === "all");
    }));
  }

  /* ---------------------------------------------------------------- Giving: the official IIMB Giving site, in one page */
  /* programme sub-pages (PhD, PGP ... Executive Education): a chairperson's message reads as a letter beside the
     portrait; pages made of repeated items with a photograph or film (testimonials, news, stories) become cards */
  function progUI(root) {
    const kids = () => [...root.children];
    const media = (el) => !!(el.matches && !el.matches(".pg-cards, .pg-tabs, ul, ol, table") && (el.matches(".pg-film, img") || el.querySelector(".pg-film, img")));
    const first = kids()[0];
    if (/message-from-the-chairperson/.test(id) && first && (first.tagName === "FIGURE" || first.tagName === "P") && first.querySelector("img") && !clean(first.textContent)) {
      const wrap = document.createElement("div"); wrap.className = "pc-chair";
      const side = document.createElement("aside"); side.className = "pc-chair-side"; side.appendChild(first);
      const sig = kids().find((p) => p.tagName === "P" && /Chairperson/i.test(p.textContent) && p.querySelector("a"));
      if (sig) side.appendChild(sig);
      const letter = document.createElement("div"); letter.className = "pc-chair-letter";
      kids().forEach((k) => letter.appendChild(k));
      wrap.append(side, letter); root.appendChild(wrap);
      return;
    }
    // a list of person cards followed by loose items of the same kind: unpack the list so every item becomes the same card
    if (kids().some(media)) $$(":scope > ul.pg-cards", root).forEach((ul) => { const frag = document.createDocumentFragment(); $$(".pg-card", ul).forEach((c) => [...c.children].forEach((x) => frag.appendChild(x))); ul.replaceWith(frag); });
    // split the page into items: at each heading (or rule); where films/photographs come before their headings, at each film
    const all = kids(), firstH = all.findIndex((k) => /^H[23]$/.test(k.tagName)), firstM = all.findIndex(media);
    const mediaFirst = firstM > -1 && (firstH === -1 || firstM < firstH);
    const groups = []; let g = null;
    all.forEach((k) => {
      const start = mediaFirst ? media(k) && (!g || g.some(media)) : /^H[23]$/.test(k.tagName) || k.tagName === "HR";
      if (start || !g) { g = []; groups.push(g); }
      if (k.tagName !== "HR") g.push(k);
    });
    const cardy = groups.filter((x) => x.some(media) && x.some((k) => clean(k.textContent).length > 3) && x.reduce((n, k) => n + clean(k.textContent).length, 0) < 1100);
    if (cardy.length < 3) return;
    let grid = null;
    groups.forEach((x) => {
      if (!cardy.includes(x)) { grid = null; return; }
      if (!grid) { grid = document.createElement("div"); grid.className = "pc-grid"; x[0].before(grid); }
      const card = document.createElement("article"); card.className = "pc-card";
      const m = document.createElement("div"); m.className = "pc-m"; const t = document.createElement("div"); t.className = "pc-t";
      x.forEach((k) => (media(k) && !m.childNodes.length ? m : t).appendChild(k));
      card.append(m, t); grid.appendChild(card);
    });
  }

  function giving() {
    const G = P.giving, X = (f) => (/^https:/.test(f) ? f : G.img + f), ext = (h, t, cls = "btn") => `<a class="${cls}" data-keep href="${esc(h)}">${t}${icon("arrow-up")}</a>`;
    const donate = (cls) => ext(G.donate, "Donate now", cls);
    const nCauses = G.causes.reduce((a, c) => a + c.items.length, 0);
    return `
    <section class="gv-hero">
      <div class="gv-hero-t"><p class="gv-k">IIMB Development Foundation</p>
        <p class="gv-big">Every gift, at any scale, moves this mission forward.</p>
        <div class="gv-cta">${donate("btn")}<a class="btn ghost" data-keep href="mailto:${esc(G.email)}">Write to IDF${icon("arrow")}</a></div>
        <p class="gv-contact">${esc(G.email)} · ${esc(G.phone)}</p></div>
      <dl class="gv-stats">${G.stats.map(([v, l]) => `<div><dt class="num">${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>
      <dl class="gv-ways"><div><dt class="num">${nCauses}</dt><dd>causes to give to</dd></div><div><dt class="num">${G.schol.items.length}</dt><dd>kinds of scholarship</dd></div><div><dt class="num">${G.thanks.length}</dt><dd>thank-you notes from scholars</dd></div><div><dt class="num">${G.gallery.length}</dt><dd>moments of giving, photographed</dd></div></dl>
    </section>

    <section class="gv-sec"><h2>Our mission</h2>
      <div class="gv-mission">${G.mission.map((m, i) => `<article class="gv-m"><figure><img src="${esc(X(m.img))}" alt="" loading="lazy" decoding="async"></figure><div><span class="gv-n">0${i + 1}</span><h3>${esc(m.h)}</h3><p>${esc(m.p)}</p></div></article>`).join("")}</div>
    </section>

    <section class="gv-sec gv-why"><h2>Why give to IIMB</h2>
      <div class="gv-why-in"><div class="gv-why-l">${G.why.intro.map((t, i) => `<p${i ? "" : ' class="gv-lead"'}>${esc(t)}</p>`).join("")}${G.glance.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <ol class="gv-why-r">${G.why.items.map((w) => `<li><h3>${esc(w.h)}</h3><p>${esc(w.p)}</p></li>`).join("")}</ol></div>
    </section>

    <section class="gv-sec"><h2>Ways to give</h2>
      <div class="gv-choose">${G.choose.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <div class="gv-causes">${G.causes.map((c, i) => `<article class="gv-c gc${i}"><header><span class="num">${c.items.length}</span><h3>${esc(c.h)}</h3></header><ul>${c.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`).join("")}</div>
      <div class="gv-recog">${G.recog.map((r) => `<article><h3>${esc(r.h)}</h3>${r.p.map((t) => `<p>${esc(t)}</p>`).join("")}</article>`).join("")}</div>
    </section>

    <section class="gv-sec"><h2>Scholarships you can fund</h2>
      <div class="gv-choose">${G.schol.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <div class="gv-schol">${G.schol.items.map((x, i) => `<article class="${i === G.schol.items.length - 1 ? "wide" : ""}"><span class="gv-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p></article>`).join("")}</div>
    </section>

    <section class="gv-sec gv-wall"><h2>Donor Wall of Fame</h2>
      <div class="gv-wall-in"><div>${G.wall.intro.map((t) => `<p>${esc(t)}</p>`).join("")}
        <ol class="gv-tiers">${G.wall.tiers.map(([t, v], i) => `<li class="t${i}"><b>${esc(t)}</b><span>${esc(v)}</span></li>`).join("")}</ol></div>
        <div class="gv-tax">${G.wall.tax.map((x) => `<article><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p></article>`).join("")}</div></div>
      <div class="gv-fame">${G.wall.fame.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <div class="gv-boards" tabindex="0" aria-label="The donor boards, scroll sideways">${G.wall.boards.map((b, i) => `<figure><img class="gv-zoom" src="${esc(X(b))}" alt="IIMB donor board ${i + 1} of ${G.wall.boards.length}" loading="lazy" decoding="async"></figure>`).join("")}</div>
      <p class="gv-hint">${G.wall.boards.length} donor boards · open any board to read every name</p>
    </section>

    <section class="gv-sec"><h2>Why our donors give</h2>
      <div class="gv-donors">${G.donors.map((d) => `<figure class="gv-d"><img src="${esc(X(d.img))}" alt="${esc(d.n)}" loading="lazy" decoding="async"><blockquote><p>${esc(d.q)}</p></blockquote><figcaption><b>${esc(d.n)}</b><span>${esc(d.r)}</span></figcaption></figure>`).join("")}</div>
    </section>

    <section class="gv-sec gv-dark"><h2>${G.thanks.length} thank-you notes</h2>
      <p class="gv-lead">Students who have been awarded scholarships funded by IIM Bangalore alumni and corporate partners, in their own words.</p>
      <ul class="gv-thanks">${G.thanks.map(([n, s, f, q]) => `<li><details><summary><img src="${esc(G.img + "images/beneficiary/" + f)}" alt="" loading="lazy" decoding="async"><span><b>${esc(n)}</b><i>${esc(s)}</i></span></summary><p>“${esc(q)}”</p></details></li>`).join("")}</ul>
      <p class="gv-more">${ext(G.img + "beneficiary-messages.php", "Read every note in full", "ulink")}</p>
    </section>

    <section class="gv-sec"><h2>Giving, in pictures</h2>
      <div class="gv-gal">${G.gallery.map(([f, c], i) => `<figure class="q${i % 9}"><img class="gv-zoom" src="${esc(G.img + "gallery/" + f)}" alt="${esc(c)}" loading="lazy" decoding="async"><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>
    </section>

    <section class="gv-sec"><h2>IDF in the news</h2>
      <div class="gv-news">${G.news.map(([t, h, im]) => `<a class="gv-nw" data-keep href="${esc(h)}"><figure><img src="${esc(im)}" alt="" loading="lazy" decoding="async"></figure><span>${esc(t)}</span>${icon("arrow-up")}</a>`).join("")}</div>
    </section>

    <section class="gv-sec"><h2>About IDF, reports and questions</h2>
      <div class="gv-about"><div>${G.idf.map((t) => `<p>${esc(t)}</p>`).join("")}
        <p class="gv-k2">Reports</p><p>${esc(G.reportNote)}</p>
        <ul class="gv-reports">${G.reports.map(([t, f]) => `<li>${ext(G.img + f, esc(t), "gv-rep")}</li>`).join("")}</ul></div>
        <div class="gv-faq">${G.faq.map(([q, a]) => `<details><summary>${esc(q)}<span class="faq-ic" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join("")}</div></div>
    </section>

    <section class="gv-end"><figure><img src="${esc(X(G.banner[0]))}" alt="" loading="lazy" decoding="async"></figure>
      <div><p class="gv-k">Give back today</p><p class="gv-big">The impact starts with you.</p><div class="gv-cta">${donate("btn")}<a class="btn ghost" data-keep href="${esc(G.img)}">The IIMB Giving website${icon("arrow-up")}</a></div><p class="gv-contact">${esc(G.email)} · ${esc(G.phone)}</p></div>
    </section>`;
  }
  function givingUI(root) {
    const pics = $$(".gv-zoom", root);
    pics.forEach((im, i) => { im.tabIndex = 0; im.setAttribute("role", "button");
      const go = () => openLb(pics.map((x) => ({ src: x.currentSrc || x.src, alt: x.alt })), i);
      im.addEventListener("click", go); im.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
  }
  function area(html) {
    const [name, , ac] = AREAS[id], slug = J.slug(name);
    const people = (I.faculty || []).filter((f) => f.areas.includes(name));
    const lead = people.filter((f) => f.roles.length), rest = people.filter((f) => !f.roles.length);
    const rank = (t) => people.filter((f) => new RegExp("^" + t, "i").test(f.title)).length;
    const ranks = [["Professors", rank("Professor")], ["Associate Professors", rank("Associate")], ["Assistant Professors", rank("Assistant")]].filter(([, n]) => n);
    const other = people.length - ranks.reduce((a, [, n]) => a + n, 0);
    if (other > 0) ranks.push(["Other faculty", other]);
    // the official text about the area, where the official page has any (several list only their faculty)
    const d = document.createElement("div"); d.innerHTML = html;
    const paras = $$("p", d).map((x) => clean(x.textContent)).filter((t) => t.length > 140 && !/View Details|Upcoming|Forthcoming|Journal of .* Volume/.test(t));
    const card = (f) => `<a class="ar-f" href="${J.u.person(f.id)}">${J.face(f.id, { cls: "ar-face", duo: false })}<span class="ar-f-t"><b>${esc(f.name)}</b><i>${esc(f.title)}</i>${f.roles.length ? `<small>${esc(f.roles.slice(0, 2).join(" · "))}</small>` : ""}</span>${icon("arrow")}</a>`;
    const tiles = Object.entries(AREAS).map(([k, [n, img, c]]) => `<a class="ar-o${k === id ? " on" : ""}" href="${u(k)}" style="--ac:${c}"${k === id ? ' aria-current="page"' : ""}><img src="assets/img/pages/x/${img}.jpg" alt="" loading="lazy" decoding="async"><span>${esc(n)}</span></a>`).join("");
    return `<div class="ar" style="--ac:${ac}">
      <section class="ar-top"><dl class="ar-figs"><div class="big"><dt class="num">${people.length}</dt><dd>faculty in ${esc(name)}</dd></div>${ranks.map(([l, n]) => `<div><dt class="num">${n}</dt><dd>${esc(l)}</dd></div>`).join("")}${lead.length ? `<div><dt class="num">${lead.length}</dt><dd>hold chairs and roles</dd></div>` : ""}</dl>
        <div class="ar-bar" aria-hidden="true">${ranks.map(([l, n], i) => `<span class="r${i}" style="flex:${n}">${n}</span>`).join("")}</div></section>
      ${paras.length ? `<section class="ar-sec"><h2>About the area</h2><div class="ar-text">${paras.map((t) => `<p>${esc(t)}</p>`).join("")}</div></section>` : ""}
      ${lead.length ? `<section class="ar-sec"><h2>Chairs and roles</h2><div class="ar-grid lead">${lead.map(card).join("")}</div></section>` : ""}
      <section class="ar-sec"><h2>${lead.length ? "Faculty" : `The ${people.length} faculty`}</h2><div class="ar-grid">${(lead.length ? rest : people).map(card).join("")}</div>
        <p class="ar-cta"><a class="btn" href="faculty.html?area=${slug}#directory">Search ${esc(name)} faculty${icon("arrow")}</a><a class="btn ghost" data-keep href="${esc(P.src)}">The official page${icon("arrow-up")}</a></p></section>
      <section class="ar-sec"><h2>All areas</h2><nav class="ar-others" aria-label="Academic areas">${tiles}</nav></section>
    </div>`;
  }
  const CUSTOM = { "giving": giving, "photo-gallery": gallery, "iimb-archives": archives, "office-of-diversity-and-inclusion": odi, "iimb-policies": policies, "library": library };

  /* documents (IIMB Regulations and the policy documents): a contents column, chapter banners, numbered sections,
     defined terms picked out, reading progress and figures at the top */
  /* the Gazette PDFs carry their Hindi text in a legacy font, which the text extraction turned into Latin gibberish
     ("izkf/kdkj ls izdkf'kr"): those lines are unreadable, so they are left out (the English text is complete) */
  const garbled = (t) => {
    const w = t.split(/\s+/).filter((x) => /[A-Za-z]/.test(x));
    if (!w.length) return false;
    const bad = w.filter((x) => /[a-z][A-Z]|[\/\[\]\\`~¼½¾ñöª@&]|[a-z][;'”][a-z]|^[a-z]{1,3}[A-Z]|[kK]{2}|[A-Z]kk|\bls\b|\bdk\b|\bds\b|\bgS\b/.test(x)).length;
    return bad / w.length > 0.34;
  };
  function docUI(root) {
    $$(":scope > p, :scope > h2, :scope > h3", root).forEach((el) => { const t = clean(el.textContent); if (t && (garbled(t) || /^\(?[ivxlc]+[.)]?$/i.test(t))) el.remove(); });
    const h2s = $$(":scope > h2", root), h3s = $$(":scope > h3", root);
    const chapters = h2s.filter((h) => /chapter/i.test(h.textContent));
    h2s.forEach((h) => {
      const m = clean(h.textContent).match(/^(chapter\s+[ivxlc\d]+)\s*[·\-–:\uFFFD]?\s*(.*)$/i);
      if (m) h.innerHTML = `<span class="dz-ch-n">${esc(m[1])}</span><span class="dz-ch-t">${esc(m[2] || "")}</span>`;
      h.classList.add(m ? "dz-ch" : "dz-h2");
    });
    h3s.forEach((h) => { const m = clean(h.textContent).match(/^(\d+[A-Z]?)\.\s*(.*)$/); if (m) { h.innerHTML = `<span class="dz-no">${esc(m[1])}</span><span>${esc(m[2])}</span>`; h.classList.add("dz-sec"); } });
    // a clause is its marker and one text block, so a highlighted term stays inside the text column
    $$(".cl", root).forEach((c) => { const mk = $(".mk", c); if (!mk) return; const t = document.createElement("span"); t.className = "cl-t"; while (mk.nextSibling) t.appendChild(mk.nextSibling); c.appendChild(t); if (!clean(t.textContent) || garbled(clean(t.textContent))) c.remove(); });
    $$(".cl", root).forEach((c) => { c.innerHTML = c.innerHTML.replace(/^(\s*<span class="mk">[^<]*<\/span>\s*<span class="cl-t">\s*)([‘“'"])([^’”'"]{2,80})([’”'"])(\s*(?:or\s+[‘“'"][^’”'"]{1,30}[’”'"]\s*)?means)/, '$1<b class="dz-term">$2$3$4</b>$5'); });
    // contents: chapters, else numbered sections, else section headings of a sensible length
    const numbered = h3s.filter((h) => h.classList.contains("dz-sec") || /^(section|chapter|part)\s/i.test(clean(h.textContent)));
    const named = h3s.filter((h) => clean(h.textContent).split(" ").length >= 2 && clean(h.textContent).length < 90);
    const toc = (chapters.length ? h2s : numbered.length >= 2 ? numbered : named.length ? named : h2s).filter((h) => clean(h.textContent));
    toc.forEach((h, i) => { if (!h.id) h.id = `dz-${i}`; });
    const n = (P.pdf || {}).n;
    const figs = [[chapters.length, chapters.length === 1 ? "chapter" : "chapters"], [h3s.length, h3s.length === 1 ? "section" : "sections"], [$$(".cl", root).length, "clauses"], [n, n === 1 ? "page" : "pages"]].filter(([v]) => v);
    const body = document.createElement("div"); body.className = "dz-body";
    while (root.firstChild) body.appendChild(root.firstChild);
    root.innerHTML = `<div class="dz"><aside class="dz-toc"><p class="dz-toc-k">Contents</p><ol>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.classList.contains("dz-ch") ? `${T($(".dz-ch-n", h))} · ${T($(".dz-ch-t", h))}` : h.classList.contains("dz-sec") ? `${T($(".dz-no", h))}. ${T(h.lastElementChild)}` : clean(h.textContent))}</a></li>`).join("")}</ol></aside><div class="dz-main"><div class="dz-bar" aria-hidden="true"><i data-dz-bar></i></div><dl class="dz-figs">${figs.map(([v, l]) => `<div><dt class="num">${v}</dt><dd>${l}</dd></div>`).join("")}</dl></div></div>`;
    $(".dz-main", root).appendChild(body);
    if (toc.length < 2) $(".dz-toc", root).remove();
    $$(".dz-toc a", root).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo(a.getAttribute("href"), -100); }));
    const bar = $("[data-dz-bar]", root), links = $$(".dz-toc a", root);
    const onScroll = () => {
      const r = body.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.3 - r.top) / Math.max(1, r.height - innerHeight * 0.4)));
      bar.style.transform = `scaleX(${p})`;
      let cur = 0; toc.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) cur = i; });
      links.forEach((a, i) => a.classList.toggle("on", i === cur));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* the two brochures read as a flipbook */
  const FLIP = new Set(["internationalization-brochure", "the-green-playbook", "iimb-brochure", "prevention-of-sexual-harassment-act", "rules-sexual-harassment-workplace", "whistle-blower-policy-hindi", "faculty-profile-book"]);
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
    if (ABOUT_X.has(id) && !document.querySelector(`.site-header .dd a[href="${u(id)}"]`)) return { h: "IIMB Policies", links: [["iimb-policies", "IIMB Policies"], ...POLX.map((x) => [x, TITLE_FIX[x] || (IX[x] || {}).t || x])].map(([s, t]) => ({ h: u(s), t: /^whistle-blower-policy-(\w+)/.test(s) ? `Whistle Blower Policy (${s.split("-")[3][0].toUpperCase()}${s.split("-")[3].slice(1)})` : t })) };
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
      const kids = Object.entries(IX).filter(([, m]) => m.p === P.par && m.dep === 2).map(([s, m]) => ({ t: TITLE_FIX[s] || m.t, h: u(s) }));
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
    const pics = $$(".pg-gallery img, .gw img, .pg-fig:not(.small) img", root);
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
    if (P && TITLE_FIX[id]) P.t = TITLE_FIX[id];
    setupLb();
    if (!P) return notFound();
    document.title = `${P.t} — IIM Bangalore`;
    $$(".site-header .nav a[aria-current]").forEach((a) => a.removeAttribute("aria-current"));
    const top = RX ? $('.site-header .nav a[href="research.html"]') : id === "giving" ? $('.site-header .nav a[href="page.html?id=giving"]') : $(`.site-header .nav [data-dd="${P.sec}"] > a`); if (top) top.setAttribute("aria-current", "page");
    ["about", "programmes", "admissions", "faculty"].forEach((s) => document.body.classList.toggle("sec-" + s, !RX && P.sec === s));
    document.body.classList.toggle("sec-research", !!RX || P.sec === "research");  // justified text (CSS 13 Dec (7))
    const desc = $('meta[name="description"]'); if (desc) desc.setAttribute("content", (P.lede || (IX[id] || {}).d || P.t).slice(0, 160));
    $("[data-pg-crumbs]").innerHTML = crumbs();
    $("[data-pg-title]").textContent = P.t;
    if (P.lede) { const l = $("[data-pg-lede]"); l.textContent = P.lede.replace(/&amp;/g, "&"); l.hidden = false; }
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
        // the flipbook alone: no page grid and no text version below it (Dhanya, 3 Dec)
        $$(".pg-pages, .pg-textv", body).forEach((el) => el.replaceWith(""));
        if (id === "internationalization-brochure") $(".fb-bar", body).insertAdjacentHTML("afterend", `<p class="fb-note">The brochure is set as images; its text is on the <a class="ulink" href="page.html?id=internationalization">Internationalization</a> page.</p>`);
      }
      $$("[data-pg-page]", body).forEach((b) => b.addEventListener("click", () => openLb(items, +b.dataset.pgPage)));
    } else {
      body.innerHTML = PERSON[id] ? person(PERSON[id], P.html) : CUSTOM[id] ? CUSTOM[id](P.html) : (P.html || "<p>The official page has no further text.</p>");
      if (AREAS[id]) { body.innerHTML = area(P.html || ""); body.classList.add("pg-own", "own-area"); }
      if (PERSON[id] || CUSTOM[id]) body.classList.add("pg-own", "own-" + id);
      if (id === "photo-gallery") galleryUI(body);
      if (id === "giving") givingUI(body);
      if (P.kind === "doc") body.classList.add("pg-doc");
      tabs(body); accordions(body); media(body);
      if (M && P.kind === "html" && !PERSON[id] && !CUSTOM[id] && !AREAS[id]) { tiles(body); contacts(body); }
      if (SECT.has(id)) { tableUI(body); sections(body); body.classList.add("pg-sect"); }
      if (ABOUT_X.has(id) || PROGSUB || id === "faculty-recruitments" || id === "thought-leadership-articles") body.classList.add("pg-polx");
      if (PROGSUB) progUI(body);
      if (id === "thought-leadership-articles") $$(".pg-tab", body).forEach((tab) => { // one card per article: photo, author, headline, text, link
        const cards = [];
        [...tab.childNodes].forEach((n) => {
          if (n.nodeType === 1 && n.tagName === "IMG") { const c = document.createElement("article"); c.className = "tl-c"; const f = document.createElement("figure"); f.appendChild(n); c.appendChild(f); c.appendChild(document.createElement("div")); cards.push(c); return; }
          if (!cards.length) return;
          const box = cards[cards.length - 1].lastChild;
          if (n.nodeType === 3 && !n.textContent.trim()) return;
          if (n.nodeType === 1 && n.tagName === "STRONG") { const h = document.createElement("h3"); while (n.firstChild) h.appendChild(n.firstChild); n.replaceWith(h); box.appendChild(h); return; }
          box.appendChild(n);
        });
        cards.forEach((c) => { const first = $("p", c.lastChild); if (first && !$("a", first) && clean(first.textContent).split(" ").length <= 4) first.classList.add("tl-by"); });
        if (cards.length) { const g = document.createElement("div"); g.className = "tl-grid"; cards.forEach((c) => g.appendChild(c)); tab.prepend(g); }
      });
      if (id === "internal-committee-july-2026") { // the members, one card each (the official list runs on in one line)
        $$("p", body).forEach((p) => { const t = clean(p.textContent); if (/Chairperson \(Faculty\)/.test(t) && !/following persons/.test(t)) { const parts = t.split(/(?<=\))\s+(?=[A-Z])/); const tail = parts[parts.length - 1].match(/^(.*?\))\s*(The Committee.*)$/); if (tail) parts.splice(-1, 1, tail[1], tail[2]); const note = parts.filter((x) => /^The Committee/.test(x)); p.outerHTML = `<ul class="ic-members">${parts.filter((x) => !/^The Committee/.test(x)).map((x) => { const m = x.match(/^(.*?)\s+(Chairperson|Member|External Member)\s*\((.*)\)$/); return m ? `<li><span class="ic-n">${esc(m[1])}</span><span class="ic-r">${esc(m[2])} · ${esc(m[3])}</span></li>` : `<li><span class="ic-n">${esc(x)}</span></li>`; }).join("")}</ul>${note.map((x) => `<p>${esc(x)}</p>`).join("")}`; } });
      }
      if (P.kind === "doc" && ABOUT_X.has(id)) { body.classList.add("pg-dz"); docUI(body); }
      if (M && LETTERS.has(id) && !PERSON[id]) {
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
      if (M && AREAS[id]) side.innerHTML = `<figure class="pg-heroimg"><img src="assets/img/pages/x/${AREAS[id][1]}.jpg" alt="" decoding="async"></figure>`;
      else if (M && HERO[id] && /^https:/.test(HERO[id])) side.innerHTML = `<figure class="pg-heroimg"><img src="${esc(HERO[id])}" alt="" decoding="async"></figure>`;
      else if (M && HERO[id] && J.photo(HERO[id])) side.innerHTML = `<figure class="pg-heroimg">${J.img(HERO[id], { want: 1600, sizes: "(min-width: 1000px) 40vw, 100vw", alt: "", lazy: false })}</figure>`;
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
