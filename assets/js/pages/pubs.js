/* Publications (footer › Publications), 15 Dec 2026: Annual Reports, History Project, Alumni Relations and Development
   Report, Carbon Footprint Report and Thought Leadership Articles, in the same family look as the centres.
   Every word, figure, photo and link comes from iimb.ac.in (data/reports.js, data/pubs.js and, for the articles,
   data/pages/thought-leadership-articles.js; for IIMB Digest, data/digest.js, from digest.iimb.ac.in). Drawings, covers, numbering, counts and charts are the only things added.
   Styles: src/css/zz-zz-zzpubs.css. NIRF keeps its own design (reports.js). */
(() => {
  const { I, $, $$, esc, icon } = J;
  const root = $("[data-pubs]"), PAGE = root.dataset.pubs, D = I.pubs || {};
  const yr = (y) => y.replace("-", "–");
  const two = (i) => String(i + 1).padStart(2, "0");
  const ord = (n) => n + (["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10 < 4 ? n % 10 : 0] || "th");
  const IN = (n, d = 0) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: 2 });
  const ext = (u, inner, cls = "") => (/^https?:/.test(u) ? `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${inner}</a>` : `<a class="${cls}" href="${esc(u)}">${inner}</a>`);
  const btn = (u, t, cls = "btn") => ext(u, `<span>${esc(t)}</span>${icon(/^https?:/.test(u) ? "arrow-up" : "arrow")}`, cls);

  const P = {
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    chat: '<path d="M4 5h16v11.5h-8L7.5 20v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    vote: '<path d="M4 12.5h16V20H4zM8 12.5V4h8v8.5"/><path d="M10 7.5l1.6 1.6L14.4 6M9 16h6"/>',
    van: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3.5 3.5v3h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/><path d="M8 8.7v4M6 10.7h4"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
    cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4.5M21.5 9.5V15"/>',
    screen: '<rect x="3" y="4.5" width="18" height="12" rx="1.2"/><path d="M9 20h6M12 16.5V20"/>',
    flask: '<path d="M9.5 3.5h5M10 3.5v6L4.8 18.2A1.5 1.5 0 0 0 6.1 20.5h11.8a1.5 1.5 0 0 0 1.3-2.3L14 9.5v-6"/><path d="M7.5 14.5h9"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-4.6 4.3-6 4.7-11.3 3.2 1.7 4.3 4.6 4 7 1-.4 1.7-1.3 1.9-2.3 1.5 1.6 2.4 4 2.4 6.3 0 3.8-2.6 6.5-6.5 6.5z"/>',
    bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
    link: '<circle cx="12" cy="5.5" r="2.3"/><circle cx="5.5" cy="17.5" r="2.3"/><circle cx="18.5" cy="17.5" r="2.3"/><path d="M10.9 7.5l-4.2 8M13.1 7.5l4.2 8M7.8 17.5h8.4"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    drop: '<path d="M12 3.5s6.5 6.8 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 10.3 12 3.5 12 3.5z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    bin: '<path d="M5 7.5h14M9.5 7.5V4.5h5v3M6.5 7.5L7.5 20h9l1-12.5M10 11v6M14 11v6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    car: '<path d="M4 15.5v-3l2-5h12l2 5v3zM4 12.5h16"/><circle cx="7.5" cy="16.5" r="1.7"/><circle cx="16.5" cy="16.5" r="1.7"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14.5C20 14 15 19.5 8 18.5M5 21c.5-4.5 3-8 8-10.5"/>',
    tree: '<path d="M12 21v-7M12 17l3-2.5"/><path d="M12 14.5c-4 0-6.5-2-6.5-5.2C5.5 5.800 8.400 3 12 3s6.500 2.800 6.500 6.300c0 3.200-2.500 5.200-6.500 5.200z"/>'
  };
  const art = (k) => `<span class="pb-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k] || P.doc}</svg></span>`;
  /* a campus photo that takes up whatever height its card has left */
  const shot = (k, want = 800) => `<span class="pb-shot">${J.img(k, { want, sizes: "(min-width: 1000px) 33vw, 100vw" })}</span>`;
  const num = (n) => `<span class="pb-count" aria-hidden="true">${n}</span>`;
  const head = (h, o = {}) => `<header class="pb-hd"><div>${o.k ? `<p class="pb-k">${esc(o.k)}</p>` : ""}<h2 class="pb-h2">${esc(h)}${o.n ? num(o.n) : ""}</h2></div>${o.a || ""}</header>`;
  const page = (title, photos, secs, o = {}) => `${hero(title, photos, o)}${secs.filter(Boolean).map((s, i) => `<section class="pb-s ${i % 2 ? "is-cream" : "is-white"} ${s.cls || ""}"${s.id ? ` id="${s.id}"` : ""}><div class="wrap">${s.in}</div></section>`).join("")}`;

  /* a photo is a key of IIMB.photos, or [url, alt] */
  const pic = (x, i) => (x.html ? x.html : Array.isArray(x) ? `<img src="${esc(x[0])}" alt="${esc(x[1] || "")}" decoding="async">` : J.img(x, { want: i === 0 || i === 5 ? 1600 : 800, lazy: false, sizes: "(min-width: 960px) 25vw, 50vw" }));
  const hero = (title, photos, o) => `<header class="pb-hero" data-keep-bg><div class="wrap pb-hero-in">
      <div class="pb-hero-t"><nav class="pb-crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>Publications</span></nav><h1 class="pb-title">${esc(title)}</h1>${o.lead ? `<p class="pb-lead">${o.lead}</p>` : ""}${o.src ? ext(o.src, esc(o.src.replace(/^https?:\/\/(www\.)?/, "")), "pb-src") : ""}</div>
      <div class="pb-mo" data-n="${photos.length}">${photos.map((x, i) => `<figure class="${i ? "" : "is-on"}">${pic(x, i)}</figure>`).join("")}</div></div></header>`;

  /* ---------------- Annual Reports ---------------- */
  /* every report carries the same campus photo, as chosen by the user on 15 Dec 2026 */
  const COVER = "pergola";
  const coverPic = (big) => J.img(COVER, { want: big ? 1600 : 800, alt: "", sizes: big ? "(min-width: 760px) 35vw, 100vw" : "(min-width: 760px) 20vw, 50vw" });
  function ar() {
    const R = I.reports, A = [...R.ar, ...D.older.map(([y, u]) => ({ y, u }))], L = A[0], B = A.slice(1);
    const dec = (x) => `${x.y.slice(0, 3)}0s`, decs = [...new Set(B.map(dec))];
    const tags = (x) => [x.bi ? "Bilingual" : "", x.hi ? "Hindi" : ""].filter(Boolean).map((t) => `<i>${t}</i>`).join("");
    const cover = (x, i, big) => ext(x.u, `<span class="pb-cv-p">${coverPic(big)}</span><span class="pb-cv-b"><span class="pb-cv-y">${yr(x.y)}</span><span class="pb-cv-t">${x.ed ? `${ord(x.ed)} ` : ""}Annual Report</span><span class="pb-cv-f"><span>PDF</span>${tags(x)}${icon("arrow-up")}</span></span>`, `pb-cv ${big ? "is-big is-red" : ["is-red", "is-white", "is-burg", "is-cream"][i % 4]}`);
    return page("Annual Reports", ["aerial", "main-block", "library-hall", "columns", "pergola", "amphitheatre", "stone-bougainvillea"], [
      { in: `<div class="pb-latest">${cover(L, 0, true)}<div class="pb-latest-b">${head(`${ord(L.ed)} Annual Report`, { k: yr(L.y), a: btn(L.u, yr(L.y)) })}
          <figure class="pb-wide">${J.img("hr-pgp-batch", { want: 1600, sizes: "(min-width: 960px) 60vw, 100vw" })}</figure>
          <ol class="pb-recent">${A.slice(1, 7).map((x) => `<li>${ext(x.u, `<b>${x.ed}</b><span>${yr(x.y)}</span>${icon("arrow-up")}`)}</li>`).join("")}</ol></div></div>` },
      { id: "reports", in: `${head("Annual Reports", { k: `${B.at(-1).y.slice(0, 4)} – ${B[0].y.slice(0, 2)}${B[0].y.slice(-2)}`, n: B.length })}
        <div class="pb-chips" role="group" aria-label="Annual Reports"><button type="button" aria-pressed="true" data-dec="">All <b>${B.length}</b></button>${decs.map((d) => `<button type="button" aria-pressed="false" data-dec="${d}">${d} <b>${B.filter((x) => dec(x) === d).length}</b></button>`).join("")}</div>
        ${decs.map((d) => `<div class="pb-dec" data-dec="${d}"><p class="pb-dec-k">${d}</p><ol class="pb-shelf">${B.filter((x) => dec(x) === d).map((x, i) => `<li>${cover(x, i)}</li>`).join("")}</ol></div>`).join("")}` }
    ], { src: R.arSrc });
  }

  /* ---------------- History Project ---------------- */
  function history() {
    const H = D.history, B = H.books;
    const book = (b, i, extra) => ({ id: `book-${i + 1}`, cls: "pb-book", in: `${head(b.t, { k: two(i) })}<div class="pb-book-g${i % 2 ? " is-flip" : ""}">
        <div class="pb-book-c">${ext(b.read, `<img src="${esc(b.cover)}" alt="${esc(b.t)}" loading="lazy">`, "pb-cover")}${btn(b.read, "Read the book")}</div>
        <div class="pb-book-t">${b.p.map((x) => `<p>${esc(x)}</p>`).join("")}</div></div>
        <figure class="pb-release${/Picture49/.test(b.img) ? " is-narrow" : ""}"><img src="${esc(b.img)}" alt="" loading="lazy">${extra.q ? `<blockquote>${esc(extra.q)}</blockquote>` : ""}</figure>${extra.h || ""}` });
    const dirs = `<ul class="pb-dirs">${H.directors.map(([n, d, u]) => `<li><span><img src="${esc(u)}" alt="" loading="lazy"></span><b>${esc(n)}</b><small>${esc(d)}</small></li>`).join("")}</ul>`;
    const strip = `<ul class="pb-strip">${H.campus.slice(1, 9).map((u) => `<li><img src="${esc(u)}" alt="IIMB Campus" loading="lazy"></li>`).join("")}</ul>`;
    /* the Director's words at the release of the third book stand beside its photograph */
    const last = B[2].p.at(-1), q = (last.match(/This book captures[^.]*\./) || [""])[0];
    return page("IIMB History Project", ["archive-inauguration", "archive-plaque", "archive-groundbreaking", "archive-site", "doshi", "archive-construction", "archive-class"], [
      { in: `<div class="pb-three">${B.map((b, i) => `<a class="pb-bk" href="#book-${i + 1}"><span class="pb-bk-c"><img src="${esc(b.cover)}" alt="" loading="lazy"></span><span class="pb-bk-n" aria-hidden="true">${two(i)}</span><span class="pb-bk-t">${esc(b.t)}</span>${icon("arrow")}</a>`).join("")}</div>` },
      book(B[0], 0, { h: dirs }), book(B[1], 1, { h: strip }), book(B[2], 2, { q }),
      { cls: "pb-arch", in: `<div class="pb-split"><figure>${J.img("archive-construction", { want: 1600, sizes: "(min-width: 960px) 45vw, 100vw" })}</figure><div class="pb-panel is-red">${head("IIMB Archives")}<p>${esc(H.about)}</p>${btn("archives.html", "IIMB Archives", "btn pb-btn-w")}</div></div>` }
    ], { src: H.src });
  }

  /* ---------------- charts ---------------- */
  const TONE = ["var(--red)", "var(--burgundy)", "#d9a3a0"];
  const donut = (S, total, unit) => { const r = 42, c = 2 * Math.PI * r, t = S.reduce((a, x) => a + x[1], 0); let off = 0;
    return `<div class="pb-donut"><svg viewBox="0 0 100 100" role="img" aria-label="${esc(S.map((x) => `${x[0]}: ${x[1]} ${unit}, ${x[2]}%`).join("; "))}">${S.map((x, i) => { const l = (x[1] / t) * c, o = `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${TONE[i]}" stroke-width="13" stroke-dasharray="${Math.max(l - 1, 1)} ${c}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`; off += l; return o; }).join("")}</svg><p><b>${IN(total)}</b><span>${unit}</span></p></div>
      <ul class="pb-leg">${S.map((x, i) => `<li><i style="background:${TONE[i]}"></i><span>${x[0]}</span><b>${IN(x[1])}</b><em>${x[2]}%</em></li>`).join("")}</ul>`; };
  const bars = (L, f = IN) => { const m = Math.max(...L.map((x) => x[1])); return `<ul class="pb-bars">${L.map(([t, v]) => `<li><span class="pb-bars-t">${esc(t)}</span><span class="pb-bars-b"><i style="width:${(v / m) * 100}%"></i></span><b>${f(v)}</b></li>`).join("")}</ul>`; };

  /* ---------------- Alumni Relations and Development Report ---------------- */
  function alumni() {
    const A = D.alumni, R0 = A.reports[0], at = (n) => `${R0.u}#p=${n}`;
    const total = A.funds.reduce((a, x) => a + x[1] + x[2], 0), mx = Math.max(...A.raised.map((x) => x[1])), fm = Math.max(...A.funds.map((x) => x[1] + x[2]));
    const J5 = A.jubilee;
    return page("Alumni Relations and Development Report", ["hr-pgp-batch", "unmaad", "hr-epgp-group", "pgp-cohort", "hr-pgp-group", "hr-pgpem-steps", "hr-exchange"], [
      { in: `<ul class="pb-reps">${A.reports.map((r, i) => `<li class="${["is-red", "is-burg", "is-cream"][i]}"><p class="pb-reps-y">${r.y}</p><h2>${esc(r.t)}</h2><ol>${r.c.map(([t, n]) => `<li>${r.p ? ext(`${r.u}#p=${n}`, `<span>${esc(t)}</span><b>${n}</b>`) : `<p><span>${esc(t)}</span><b>${n}</b></p>`}</li>`).join("")}</ol>${btn(r.u, r.t, `btn ${i < 2 ? "pb-btn-w" : ""}`)}</li>`).join("")}</ul>` },
      { in: `${head("Development Office", { a: ext(at(41), `<span>2021</span>${icon("arrow-up")}`, "pb-more") })}<div class="pb-do"><div class="pb-panel has-shot">${shot("main-block", 1600)}<p>${A.office.map(esc).join("</p><p>")}</p></div>
          <div class="pb-chart"><h3>Total funds raised as money received and pledged</h3><ol class="pb-cols">${A.raised.map(([y, v, l]) => `<li><b>${esc(l)}</b><span><i style="height:${(v / mx) * 100}%"></i></span><small>${yr(y)}</small></li>`).join("")}</ol></div>
          <div class="pb-chart"><h3>FY 2020–21, INR lakhs</h3><p class="pb-big">${IN(total)}</p><ul class="pb-stack">${A.funds.map(([t, a, b]) => `<li><p><span>${t}</span><b>${IN(a + b)}</b></p><span class="pb-stack-b"><i style="width:${(a / fm) * 100}%"></i><i style="width:${(b / fm) * 100}%"></i></span></li>`).join("")}</ul><ul class="pb-key"><li><i></i>Funds received</li><li><i></i>Funds pledged</li></ul></div>
          <div class="pb-chart"><h3>The significant contributors, Rs. lakhs</h3>${bars(A.top)}</div></div>` },
      { in: `${head("Alumni Activities", { a: ext(at(27), `<span>2021</span>${icon("arrow-up")}`, "pb-more") })}<ul class="pb-cards">${A.acts.map(([k, t, p, n, v], i) => `<li>${ext(at(n), `${shot(["library-hall", "hr-pgp-group", "corridor", "auditorium", "hr-about-avenue", "library-commons"][i])}<span class="pb-card-h">${art(k)}${v ? `<b>${v}</b>` : ""}</span><h3>${esc(t)}</h3><p>${esc(p)}</p>${icon("arrow-up")}`)}</li>`).join("")}</ul>
          <div class="pb-authors"><h3>Author Talk series</h3><ul>${A.books.map(([b, n, y]) => `<li>${art("book")}<b>${esc(b)}</b><span>${esc(n)}</span><small>${esc(y)}</small></li>`).join("")}</ul></div>` },
      { in: `<div class="pb-jub"><figure>${J.img("aerial", { want: 1600, sizes: "100vw" })}</figure><div class="pb-jub-t"><p class="pb-jub-n" aria-hidden="true">500<small>by</small>50</p><h2 class="pb-h2">${esc(J5.t)}</h2><p>${esc(J5.p)}</p></div></div>
          <ol class="pb-cards is-3">${J5.d.map(([k, t, p, n], i) => `<li>${ext(at(n), `${shot(["ug", "hr-pgpba-class", "hr-predoc-walk"][i])}<span class="pb-card-h">${art(k)}<b>${two(i)}</b></span><h3>${esc(t)}</h3><p>${esc(p)}</p>${icon("arrow-up")}`)}</li>`).join("")}</ol>` }
    ], { src: A.src });
  }

  /* ---------------- Carbon Footprint Report ---------------- */
  function carbon() {
    const C = D.carbon, a = C.y25, b = C.y24, c = C.y23, U = "tCO₂e";
    const facts = (F) => `<ul class="pb-facts">${F.map(([v, l, u]) => `<li><b>${v}</b><span>${esc(l)}</span>${u ? `<small>${u}</small>` : ""}</li>`).join("")}</ul>`;
    const ring = (r) => `<div class="pb-chart"><h3>Scope-wise Emissions</h3>${donut(r.scope, r.total, U)}</div>`;
    return page("Carbon Footprint Report", ["hr-ee-avenue", "sustainability", "lawn", "corridor", "stone-bougainvillea", "amphitheatre", "pergola-light"], [
      { in: `<ul class="pb-trio">${[a, b, c].map((r, i) => `<li><a href="#y${r.t.slice(-4)}" class="${["is-red", "is-burg", "is-cream"][i]}">${art(["leaf", "sun", "tree"][i])}<span class="pb-trio-t">${esc(r.t)}</span><span class="pb-trio-v">${IN(r.total)}<small>${U}</small></span><span class="pb-trio-p">${esc(r.per)}</span>${icon("arrow")}</a></li>`).join("")}</ul>` },
      { id: "y2025", in: `${head(a.t, { k: a.per, a: btn(a.u, a.t) })}<div class="pb-c1"><div class="pb-panel is-red is-photo">${shot("hr-ee-avenue", 1600)}<p class="pb-panel-v">-6.17%</p><p>${esc(a.intro)}</p></div>${ring(a)}<div class="pb-chart"><h3>Top 5 Emitters, ${U}</h3>${bars(a.top)}</div></div>
          <ul class="pb-cards is-3 pb-def">${a.def.map(([s, t, p, k], i) => `<li><div>${shot(["cafeteria", "main-block", "main-gate"][i])}${`<span class="pb-card-h">${art(k)}<b>${s}</b></span>`}<h3>${esc(t)}</h3><p>${esc(p)}</p></div></li>`).join("")}</ul>` },
      { in: `${head("Comparison of GHG Emissions and Sustainability Metrics")}<div class="pb-cmp"><div class="pb-tw" tabindex="0" role="region" aria-label="Institutional Emission Metrics"><table class="pb-table"><thead><tr><th scope="col">Metric</th><th scope="col">2024–25</th><th scope="col">2025–26</th><th scope="col">% Change YoY</th></tr></thead><tbody>${a.cmp.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${r[1]}</td><td>${r[2]}</td><td><b class="${r[3][0] === "-" ? "is-dn" : "is-up"}">${r[3]}</b></td></tr>`).join("")}</tbody></table></div>
          <div class="pb-net"><h3>Net Zero Target Year</h3>${a.net.map(([t, y]) => `<p><b>${y}</b><span>${t}</span></p>`).join("")}</div></div>` },
      { in: `${head("Campus Sustainability Initiatives")}<ul class="pb-cards is-3">${a.acts.map(([k, v, p], i) => `<li><div>${shot(["library-commons", "hr-exchange", "hr-ee-corridor"][i])}<span class="pb-card-h">${art(k)}${v ? `<b>${v}</b>` : ""}</span><p>${esc(p)}</p></div></li>`).join("")}</ul>` },
      { id: "y2024", in: `${head(b.t, { k: yr(b.per), a: btn(b.u, b.t) })}<div class="pb-c2">${ring(b)}${facts(b.facts)}</div><h3 class="pb-h3">The Sustainable Path</h3><ol class="pb-path">${b.path.map(([k, p], i) => `<li>${art(k)}<p>${esc(p)}</p><span aria-hidden="true">${two(i)}</span></li>`).join("")}</ol>` },
      { id: "y2023", in: `${head(c.t, { k: yr(c.per), a: btn(c.u, c.t) })}<div class="pb-c2">${ring(c)}${facts(c.facts)}</div>
          <div class="pb-split pb-stock"><figure>${J.img("amphitheatre", { want: 1600, sizes: "(min-width: 960px) 45vw, 100vw" })}</figure><div class="pb-panel is-red"><h3>Carbon Stocks Assessment</h3><p>${esc(c.stock)}</p><ul class="pb-trees">${c.trees.map(([v, l]) => `<li><b>${v}</b><span>${l}</span></li>`).join("")}</ul></div></div>
          <ul class="pb-cards is-2">${c.acts.map((p, i) => `<li><div>${shot(["stone-bougainvillea", "hr-ee-avenue"][i], 1600)}<span class="pb-card-h">${art(["bin", "drop"][i])}<b>${["100%", "57"][i]}</b></span><p>${esc(p)}</p></div></li>`).join("")}</ul>` },
      { in: `<div class="pb-split"><figure>${J.img("sustainability", { want: 800, sizes: "(min-width: 960px) 45vw, 100vw" })}</figure><div class="pb-panel is-burg">${head("IIMB Sustainability Report")}${btn(C.sus[1], C.sus[0], "btn pb-btn-w")}</div></div>` }
    ], { src: C.src });
  }

  /* ---------------- Thought Leadership Articles ---------------- */
  const T = (s) => String(s || "").replace(/\s+/g, " ").trim();
  let ARTS = [], YEARS = [];
  function readArticles() {
    const t = document.createElement("template"); t.innerHTML = I.page.html;
    t.content.querySelectorAll(".pg-tab").forEach((tab) => {
      const y = tab.dataset.t; YEARS.push(y);
      let cur = null; const put = () => { if (cur && cur.t) ARTS.push(cur); cur = null; };
      [...tab.childNodes].forEach((n) => {
        if (n.nodeType !== 1) return;
        cur = cur || { y, img: [], by: "", t: "", p: [], u: "" };
        if (n.tagName === "IMG") { cur.img.push(n.getAttribute("src")); return; }
        if (n.tagName === "STRONG") { cur.t = T(n.textContent); return; }
        const a = [...n.querySelectorAll("a")].find((x) => /^read more$/i.test(T(x.textContent)));
        if (a || /^read more$/i.test(T(n.textContent))) { cur.u = a ? a.getAttribute("href") : ""; put(); return; }
        if (!cur.t) cur.by = T(n.textContent); else cur.p.push(n.innerHTML);
      });
      put();
    });
    ARTS.forEach((x) => {
      const ids = [...new Set([...x.p.join("").matchAll(/person\.html\?id=([a-z0-9-]+)/g)].map((m) => m[1]))];
      if (!x.img.length) x.img = ids.map((i) => ((I.portraits || {})[i] || {}).src).filter(Boolean).slice(0, 2);
      const em = x.p.join(" ").match(/<em>([^<]{3,40})<\/em>/); x.in = em ? T(em[1]) : "";
      x.who = x.by.split(/,| and | & /).map(T).filter((n) => n && !/^(Director|IIMB)/.test(n));
      x.s = T(`${x.t} ${x.by} ${x.p.join(" ").replace(/<[^>]+>/g, " ")}`).toLowerCase();
    });
    /* an author pictured once is pictured on all their articles; anyone else gets a campus photo */
    const key = (n) => n.toLowerCase().replace(/^(prof|dr)\.?\s+/, "").replace(/[^a-z]/g, ""), seen = {};
    ARTS.forEach((x) => { if (x.who.length === 1 && x.img.length === 1) seen[key(x.who[0])] = seen[key(x.who[0])] || x.img[0]; });
    (I.faculty || []).forEach((f) => { const q = (I.portraits || {})[f.id]; if (q && !seen[key(f.name)]) seen[key(f.name)] = q.src; });
    const C = ["pergola", "stone-bougainvillea", "columns", "hr-ee-corridor", "library-hall", "main-block", "corridor", "hr-ee-avenue"];
    let c = 0; ARTS.forEach((x) => { if (!x.img.length) x.img = x.who.map((n) => seen[key(n)]).filter(Boolean).slice(0, 2); if (!x.img.length) x.bg = C[c++ % C.length]; });
  }
  const initials = (n) => n.replace(/^(Prof|Dr)\.?\s*/i, "").split(/\s+/).filter(Boolean).map((w) => w[0]).filter((c, i, l) => i === 0 || i === l.length - 1).join("").toUpperCase();
  const faces = (x) => `<span class="pb-por">${x.img.length ? x.img.slice(0, 2).map((u) => `<img src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()">`).join("") : J.img(x.bg, { want: 800, alt: "", sizes: "(min-width: 1100px) 33vw, 100vw" })}</span>`;
  const card = (x, lead) => `<li class="pb-art${lead ? " is-lead" : ""}">${faces(x)}<div class="pb-art-b"><p class="pb-art-h">${x.by ? `<b>${esc(x.by)}</b>` : ""}<span>${esc(x.y)}</span></p><h3>${esc(x.t)}</h3><div class="pb-art-p">${x.p.map((p) => `<p>${p}</p>`).join("")}</div>${x.u ? ext(x.u, `<span>Read More</span>${icon("arrow-up")}`, "pb-art-a") : ""}</div></li>`;
  const STEP = 12, S = { y: "", q: "", n: STEP + 1 }; // one wide lead card, then full rows
  const found = () => { const w = S.q.toLowerCase().split(/\s+/).filter(Boolean); return ARTS.filter((x) => (!S.y || x.y === S.y) && w.every((k) => x.s.includes(k))); };
  function draw(focusAt) {
    const L = found(), box = $("[data-arts]");
    box.innerHTML = L.length ? L.slice(0, S.n).map((x, i) => card(x, i === 0)).join("") : `<li class="pb-none">${art("chat")}<p>No articles found.</p></li>`;
    $("[data-arts-n]").textContent = L.length;
    $("[data-arts-more]").hidden = L.length <= S.n; $("[data-arts-more] b").textContent = Math.max(0, L.length - S.n);
    $$("[data-y]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.y === S.y)));
    if (focusAt != null) { const a = $$(".pb-art", box)[focusAt]; const l = a && $("a", a); if (l) l.focus({ preventScroll: true }); }
  }
  function tl() {
    readArticles(); S.y = YEARS[0];
    const ph = [...new Set(ARTS.flatMap((x) => x.img))].slice(0, 7).map((u) => [u, ""]);
    const tally = {}; ARTS.forEach((x) => x.who.forEach((n) => { const k = n.replace(/\./g, "").replace(/^M S /, "MS ").toLowerCase(); (tally[k] = tally[k] || { n, c: 0, img: "" }).c++; if (!tally[k].img && x.who.length === 1 && x.img.length) tally[k].img = x.img[0]; }));
    const top = Object.values(tally).sort((x, y) => y.c - x.c).slice(0, 8), mx = Math.max(...YEARS.map((y) => ARTS.filter((x) => x.y === y).length));
    return page("Thought Leadership Articles", ph, [
      { in: `<div class="pb-tl-top"><div class="pb-chart"><h2 class="pb-h2">IIMB faculty write Thought Leadership articles in the media${num(ARTS.length)}</h2><div class="pb-years" role="group" aria-label="Thought Leadership Articles">${YEARS.map((y) => { const n = ARTS.filter((x) => x.y === y).length; return `<button type="button" data-y="${y}" aria-pressed="false"><b>${n}</b><span><i style="height:${(n / mx) * 100}%"></i></span><small>${y}</small></button>`; }).join("")}</div></div>
          <ul class="pb-tops">${top.map((x) => `<li><button type="button" data-who="${esc(x.n)}"><span class="pb-faces">${x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy">` : `<span aria-hidden="true">${esc(initials(x.n))}</span>`}</span><b>${esc(x.n)}</b><i>${x.c}</i></button></li>`).join("")}</ul></div>` },
      { id: "articles", in: `<div class="pb-tools"><label class="pb-find">${icon("search")}<input type="search" data-arts-q aria-label="Search" placeholder="Search" autocomplete="off"></label><button type="button" class="pb-all" data-y="" aria-pressed="false">All</button><p aria-live="polite"><b data-arts-n></b></p></div><ol class="pb-arts" data-arts></ol><button type="button" class="pb-plus" data-arts-more hidden>${icon("plus")}<span>Show more</span><b></b></button>` }
    ], { src: "https://www.iimb.ac.in/iimb-faculty-write-thought-leadership-articles" });
  }

  /* ---------------- IIMB Digest ---------------- */
  function digest() {
    const G = I.digest, A = G.issues, years = [...new Set(A.map((x) => x[1]))], up = (u) => (/^http/.test(u) ? u : G.up + u);
    const link = (x) => `https://digest.iimb.ac.in/${x[0].toLowerCase()}-${x[1]}/`;
    /* a photograph with white borders in the file is shown without them */
    const FIT = { "2025/05/Alumni.png": "#b01e23", "2026/11/Picture1-1.png": "#c00000", "2022/04/Debolina-Dutta1.jpg": "#fff", "2024/05/DAA-2024-announcement-Slider1.jpg": "#fff", "2023/04/iimb-daa-2023.jpg": "#fff" }; // portraits side by side: shown whole, on their own background
    const ph = (f, alt = "", lazy = true) => { const c = G.crop[f]; return `<img src="${esc(up(f))}" alt="${esc(alt)}" decoding="async"${lazy ? ' loading="lazy"' : ""}${FIT[f] ? ` data-fit style="background:${FIT[f]}${c ? `;--t:${c[0]};--l:${c[3]};--w:${(1 - c[1] - c[3]).toFixed(3)};--h:${(1 - c[0] - c[2]).toFixed(3)}` : ""}"${c ? ' class="is-crop"' : ""}` : c ? ` class="is-crop" style="--t:${c[0]};--l:${c[3]};--w:${(1 - c[1] - c[3]).toFixed(3)};--h:${(1 - c[0] - c[2]).toFixed(3)}"` : ""}>`; };
    const story = (x, i) => `<li class="pb-art${i ? "" : " is-lead"}${x.i ? "" : " is-note"}">${x.i ? `<span class="pb-por">${ph(x.i, "", i > 0)}</span>` : `<span class="pb-por">${art("cap")}</span>`}<div class="pb-art-b"><p class="pb-art-h"><b>${esc(x.c)}</b></p><h3>${esc(x.t)}</h3><div class="pb-art-p">${x.p.slice(0, i ? 1 : 2).map((p) => `<p>${esc(p)}</p>`).join("")}</div>${ext(x.u, `<span>Read More</span>${icon("arrow-up")}`, "pb-art-a")}</div></li>`;
    const issue = (x) => `<li>${ext(link(x), `<span class="pb-is-p">${ph(x[3])}</span><span class="pb-is-b"><span class="pb-is-m">${x[0]} <small>${x[1]}</small></span><span class="pb-is-t">${esc(x[2])}</span>${icon("arrow-up")}</span>`, "pb-is")}</li>`;
    const N = A[0], hero = ["April 2026", "August 2026", "September 2026", "December 2026", "April 2023", "April 2025", "November 2025"].map((k) => A.find((x) => `${x[0]} ${x[1]}` === k)).map((x) => ({ html: ph(x[3], x[2], false) }));
    return page("IIMB Digest", hero, [
      { in: `${head(`${N[0]} ${N[1]}`, { a: btn(link(N), `${N[0]} ${N[1]}`) })}<ol class="pb-arts pb-dg">${G.stories.map(story).join("")}</ol>` },
      { id: "issues", in: `${head("IIMB Digest", { k: `${A.at(-1)[0]} ${A.at(-1)[1]} – ${N[0]} ${N[1]}`, n: A.length })}
        <div class="pb-chips" role="group" aria-label="IIMB Digest"><button type="button" aria-pressed="false" data-dec="">All <b>${A.length}</b></button>${years.map((y, i) => `<button type="button" aria-pressed="${!i}" data-dec="${y}">${y} <b>${A.filter((x) => x[1] === y).length}</b></button>`).join("")}</div>
        ${years.map((y, i) => `<div class="pb-dec" data-dec="${y}"${i ? " hidden" : ""}><p class="pb-dec-k">${y}</p><ol class="pb-issues">${A.filter((x) => x[1] === y).map(issue).join("")}</ol></div>`).join("")}` }
    ], { src: G.src });
  }

  root.innerHTML = { ar, digest, history, alumni, carbon, tl }[PAGE]();

  /* the hero photos take turns, as on the centres */
  const F = $$(".pb-mo figure"); let at = 0;
  if (F.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (document.hidden) return; F[at].classList.remove("is-on"); at = (at + 1) % F.length; F[at].classList.add("is-on"); }, 3200);
  /* same-page links */
  $$('a[href^="#"]', root).forEach((x) => x.addEventListener("click", (e) => { const t = x.getAttribute("href"); if (t.length > 1 && $(t)) { e.preventDefault(); J.scrollTo(t); } }));

  if (PAGE === "ar" || PAGE === "digest") $$(".pb-chips button").forEach((b) => b.addEventListener("click", () => {
    $$(".pb-chips button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".pb-dec").forEach((d) => { d.hidden = !!b.dataset.dec && d.dataset.dec !== b.dataset.dec; });
  }));
  if (PAGE === "tl") {
    const q = $("[data-arts-q]"), go = () => J.scrollTo("#articles");
    $$("[data-y]").forEach((b) => b.addEventListener("click", () => { S.y = b.dataset.y; S.n = STEP + 1; draw(); if (b.closest(".pb-years")) go(); }));
    $$("[data-who]").forEach((b) => b.addEventListener("click", () => { q.value = S.q = b.dataset.who; S.y = ""; S.n = STEP + 1; draw(); go(); }));
    q.addEventListener("input", () => { S.q = q.value; if (S.q) S.y = ""; S.n = STEP + 1; draw(); });
    $("[data-arts-more]").addEventListener("click", () => { const n = S.n; S.n += STEP; draw(n); });
    draw();
  }
})();
