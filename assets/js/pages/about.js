/* About — The Institutional Story */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const A = I.about;

  /* Official About and IIM Act pages, 26 Oct 2026 */
  const F = "https://www.iimb.ac.in/sites/default/files/";
  const ACT = [
    ["2017", "Act", "Indian Institutes of Management Act, 2017", F + "inline-files/IIM-ACT.pdf", "Makes IIMB an Institute of National Importance"],
    ["2018", "Rules", "Indian Institutes of Management Rules, 2018", F + "inline-files/IIM-Rules-Gazette-Notification.pdf", ""],
    ["2022", "Amendment", "Indian Institutes of Management Rules Amendment 2022", F + "inline-files/IIM-Rules-Amendment-2022.pdf", ""],
    ["2023", "Amendment", "Indian Institutes of Management Act Amendment 2023", F + "inline-files/IIM-Act-Amendment%202023_16th%20August%202023-GazetteNotification.pdf", "Gazette notification, 16 August 2023"],
    ["2023", "Amendment", "Indian Institutes of Management Rules Amendment 2023", F + "inline-files/IIMB-Rules_Amendment-2023.pdf", ""],
    ["2023", "Regulations", "IIMB Regulations", F + "2023-09/IIMB-Regulations-Gazetted_31.08.2023.pdf", "Gazetted 31 August 2023"],
  ];
  const IAC = [
    ["Ruth Aguilera", "Darla and Frederick Brodsky Trustee Professor in Global Business; Distinguished Professor, International Business and Strategy", "Northeastern University"],
    ["Bharat Anand", "Richard R. West Dean of NYU Stern and Professor of Business Administration", "NYU Stern"],
    ["David Bach", "President of IMD and Nestlé Professor of Strategy and Political Economy", "IMD"],
    ["Gerry George", "Tamsen and Michael Brown Family Professor of Entrepreneurship and Innovation; Academic Advisor to the Georgetown Entrepreneurship Initiative", "Georgetown University"],
    ["Krishna Rajagopal", "William A. M. Burden Professor of Physics; Margaret MacVicar Faculty Fellow", "MIT"],
    ["Raghu Sundaram", "Senior Vice Chancellor and Chief Global Officer, New York University; Dean Emeritus, NYU Stern; Edward I. Altman Professor of Credit and Debt Markets; Professor of Finance", "New York University"],
    ["Lin Zhou", "Dean of The Chinese University of Hong Kong (CUHK) Business School and Choh-Ming Li Professor of Economics", "CUHK Business School"],
  ];

  function render() {
    $("[data-ab-lede]").textContent = A.overview[0];
    $("[data-vision]").textContent = A.overview[1].replace(/^Our vision is to be/, "To be");
    $("[data-mission]").innerHTML = A.mission.map((m) => `<li>${esc(m)}</li>`).join("");
    $("[data-values]").innerHTML = A.values.map((v) => `<li>${esc(v)}</li>`).join("");
    $("[data-guide]").innerHTML = (A.guiding || []).map((v) => `<li>${esc(v)}</li>`).join("");
    $("[data-vis-src]").innerHTML = `Vision, mission, values and guiding principles from ${J.srcLink("about", "About IIMB")}.`;

    /* overview: the official text in full; the first four paragraphs show, the rest open on request */
    const OV = A.overviewFull || A.overview;
    $("[data-ov]").innerHTML = OV.map((p, i) => `<p${i === 0 ? ' class="ab-ov-lead"' : ""}${i >= 4 ? " hidden data-ov-x" : ""}>${esc(p)}</p>`).join("");
    $("[data-ov-src]").innerHTML = `From ${J.srcLink("about", "About IIMB")}, the official site.`;
    const more = $("[data-ov-more]");
    if (OV.length <= 4) more.remove();
    else more.addEventListener("click", () => {
      const open = more.getAttribute("aria-expanded") !== "true";
      $$("[data-ov-x]").forEach((x) => (x.hidden = !open));
      more.setAttribute("aria-expanded", String(open));
      more.firstChild.textContent = open ? "Show less" : "Read the full overview";
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });

    /* the logo: official text and the invocation */
    $("[data-logo-tab]").textContent = A.logoTab || "";
    $("[data-logo-text]").innerHTML = (A.logoText || [A.logoNote]).map((p) => `<p>${esc(p)}</p>`).join("");
    if (A.invocation) $("[data-logo-inv]").innerHTML = `<p>${esc(A.invocation.t)}</p><footer>${esc(A.invocation.by)}</footer>`;
    $("[data-logo-src]").innerHTML = `From ${J.srcLink("about", "About IIMB")}.`;

    /* milestones: one card per period (the timeline as in Dhanya's document). A card's photograph is the one that shows
       its headline entry; periods with no such photograph get a text card. The photograph, headline or count opens
       the detailed timeline: each entry with its own photographs, then the period's other photographs. */
    const TL = I.timelineOfficial || [];
    const HERO = { "1973-1985": "archive-inauguration" };   // the sharper print of the 1973 inauguration in IIMB.photos
    const yr = (t) => esc(t.replace("-", "–")).replace("–", "<span class='en'>–</span>");
    $("[data-tl-track]").innerHTML = TL.map((e, i) => {
      const L = e.lead != null ? e.items[e.lead] : e.items[0];
      const key = HERO[e.era] && J.photo(HERO[e.era]) ? HERO[e.era] : null;
      // every period card carries a photograph of its own; the three periods the timeline has none for take one from the IIMB Archives albums
      const COVER = { "1985-1991": "banneratta-15.png", "1991-1997": "banneratta-18.png" };
      const ph = e.lead != null && L.ph ? L.ph[0] : COVER[e.era] ? { src: "https://www.iimb.ac.in/archives/images/photo/" + COVER[e.era], w: 800, h: 500 } : null;
      const open = `data-tl-open="${i}" aria-label="Open the detailed timeline, ${esc(e.era)}"`;
      return `<li class="tl-item${key || ph ? " has-img" : " no-img"}" data-i="${i}">
      <span class="tl-mark" aria-hidden="true"></span>
      <p class="tl-year num">${yr(e.era)}</p>
      ${key ? `<button type="button" class="tl-img plate tl-open" ${open}>${J.img(key, { want: 1600, sizes: "(min-width: 1000px) 34vw, 90vw", alt: "" })}</button>`
        : ph ? `<button type="button" class="tl-img plate tl-open" ${open}><img src="${esc(ph.src)}" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async"></button>`
        : `<button type="button" class="tl-quote tl-open" ${open}><span class="tl-quote-t">${esc(L.t)}</span></button>`}
      ${key || ph ? `<button type="button" class="tl-text tl-open tl-head-b" data-tl-open="${i}">${esc(L.t)}</button>` : ""}
      <button type="button" class="tl-more tl-open" data-tl-open="${i}"><span>Open the timeline</span>${icon("arrow")}</button>
    </li>`; }).join("");
    $("[data-tl-src]").innerHTML = `Milestones as in the IIMB timeline document (December 2026), after ${J.srcLink("timelineOfficial", "50 Years of IIMB: Timeline, IIMB Archives")}; photographs from the official timeline.`;
    const dlg = $("[data-tl-dlg]");
    let cur = 0;
    const fig = (e, ph) => `<figure><img src="${esc(ph.src)}" width="${ph.w}" height="${ph.h}" alt="Archive photograph, ${esc(e.era)}, from the IIMB timeline" loading="lazy" decoding="async"></figure>`;
    /* photographs from the IIMB Archives albums (iimb.ac.in/archives/photographs.php), shown from iimb.ac.in, each in
       the period its album belongs to; captions are the album titles */
    const AR = "https://www.iimb.ac.in/archives/images/photo/";
    const ALB = {
      "1973-1985": [["Inauguration of IIMB, 28 October 1973", ["Bannerghatta-Inauguration1.jpg", "Bannerghatta-Inauguration.png", "campus-2.png"]],
        ["The city campus, 1973–1982", ["citycampus-2.png", "citycampus-6.png", "city-campus-10.jpg", "citycampus-7.png", "citycampus-4.png", "citycampus-3.png", "citycampus-10.png", "citycampus-12.png"]],
        ["Convocation, the early years", ["early-1.png", "early-2.png", "early-3.png"]],
        ["Inauguration of the Fellowship Programme, 1976", ["fellowship-programme-2.png", "fellowship-programme-6.png"]],
        ["Management of Sugar Industry programme, 1976", ["sugar-industry-1.png", "sugar-industry-3.png"]],
        ["Ground-breaking ceremony, Bannerghatta Road campus, 27 November 1978", ["guddali-pooja-6.png", "guddali-pooja-2.png", "guddali-pooja-3.png", "guddali-pooja-8.png"]],
        ["5th Annual Convocation, 1980", ["annual-1.png", "annual-2.png", "citycampus-8.png"]]],
      "1985-1991": [["The Bannerghatta Road campus under construction, 1980s", ["banneratta-16.png", "banneratta-17.png", "banneratta-12.jpg", "banneratta-13.jpg", "banneratta-11.jpg", "banneratta-4.jpg"]]],
      "1991-1997": [["The Bannerghatta Road campus under construction", ["banneratta-19.png", "banneratta-20.png", "banneratta-5.jpg"]]],
      "1997-2002": [["The Bannerghatta Road campus, 2000s", ["banneratta-6.png", "banneratta-7.png"]]],
      "2002-2007": [["The Bannerghatta Road campus, 2000s", ["banneratta-8.png", "banneratta-9.png"]]],
      "2007-2013": [["The Bannerghatta Road campus, 2000s", ["banneratta-10.png"]], ["The Bannerghatta Road campus (The Making of a Campus: IIM Bangalore)", ["making-campus-photo10.jpg", "making-campus-photo11.jpg", "making-campus-photo12.jpg", "making-campus-photo13.jpg"]]],
      "2022-23": [["The Making of a Campus: IIM Bangalore, the Golden Jubilee book", ["making-campus-photo1.jpg", "making-campus-photo2.jpg", "making-campus-photo3.jpg", "making-campus-photo5.jpg"]]],
      "2026": [["Donor Reception 2026: Profs. Indira Rajaraman, Shyamal Roy, S. Venkatesh", ["Donor-Reception1.jpg", "Donor-Reception2.JPG", "Donor-Reception3.jpg", "Donor-Reception4.jpg", "Donor-Reception5.JPG", "Donor-Reception7.jpg", "Donor-Reception6.jpg", "Donor-Reception8.JPG"]],
        ["The Making of a Campus, reprinted in March 2026", ["making-campus-photo6.jpg", "making-campus-photo7.jpg", "making-campus-photo8.jpg", "making-campus-photo9.jpg"]]],
    };
    /* a period: every milestone as a text row (date, text, sub-points), as in the timeline document; then all of the
       period's photographs, each named below: a milestone's own photograph by its date and text, the timeline's other
       photographs, then the IIMB Archives albums. The photographs sit in justified rows: each row fills the width,
       every photograph whole, none cropped. */
    const ms = (it) => `<li class="tlx-c"><div class="tlx-tx"><span class="ab-ms-t">${esc(it.t)}</span>${it.sub ? `<ul class="ab-ms-sub">${it.sub.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div></li>`;
    const era = (e) => {
      const alb = ALB[e.era] || [];
      const short = (t) => (t.length > 150 ? t.slice(0, t.lastIndexOf(" ", 147)) + "…" : t);
      const pics = [].concat(
        ...e.items.map((it) => (it.ph || []).map((ph) => ({ src: ph.src, w: ph.w, h: ph.h, d: it.d, cap: short(it.t), note: ph.note }))),
        e.photos.map((ph) => ({ src: ph.src, w: ph.w, h: ph.h, d: "", cap: `From the IIMB timeline, ${e.era.replace("-", "–")}` })),
        ...alb.map(([cap, fs]) => fs.map((f) => ({ src: AR + f, w: 800, h: 500, d: "", cap }))));
      const fig = (x) => { const r = (x.w / x.h).toFixed(3); return `<figure class="tg-i" style="--r:${r}"><div class="tg-img"><img src="${esc(x.src)}" alt="${esc(x.cap)}" loading="lazy" decoding="async" onload="this.closest('.tg-i').style.setProperty('--r',(this.naturalWidth/this.naturalHeight).toFixed(3))"></div><figcaption><span>${esc(x.cap)}</span>${x.note ? `<i>${esc(x.note)}</i>` : ""}</figcaption></figure>`; };
      /* as on iimb.ac.in/archives/timeline.php: each milestone with a red bar, its date in bold (ordinals raised),
         the text below; the timeline's own photographs of the period beside the list in white frames; the IIMB
         Archives albums after it */
      const own = pics.filter((x) => !x.src.startsWith(AR)), more = pics.filter((x) => x.src.startsWith(AR));
      const dd = (d) => esc(d).replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, "$1<sup>$2</sup>");
      const pcard = (x) => `<li class="tlo-p"><img src="${esc(x.src)}" alt="${esc(x.cap)}" loading="lazy" decoding="async"><span class="tlo-pc">${esc(x.cap)}</span></li>`;
      const row = (it) => `<li class="tlo-i"><p class="tlo-t">${esc(it.t)}</p>${it.sub ? `<ul class="tlo-sub">${it.sub.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</li>`;
      /* as the reference timeline: a line down the middle, each milestone a card on alternate sides with its year
         in a box on the line; a milestone's own photograph(s) on top of its card, a milestone with none is text only.
         The period's other photographs follow once, below, with the IIMB Archives albums (nothing shown twice). */
      const y4 = (it) => { const m = (it.d || "").match(/\b((?:19|20)\d{2})(?:\s*[-–]\s*(?:(?:19|20)(\d{2})|(\d{2}))\b)?/); return m ? m[1] + (m[2] || m[3] ? "–" + (m[2] || m[3]) : "") : e.era.replace("-", "–"); };
      // the card's heading is the day and month; the year is in the box on the line, so it is not said twice
      const dm = (it) => (it.d || "").replace(/,?\s*\b(19|20)\d{2}\b/, "").replace(/[\s,:]+$/, "").trim();
      const card = (it) => { const ph = it.ph || [];
        return `<li class="tlv-i${ph.length ? " has-ph" : ""}"><span class="tlv-y num">${esc(y4(it))}</span>
          ${ph.length ? `<div class="tlv-ph${ph.length > 1 ? " is-2" : ""}">${ph.map((p) => `<img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(short(it.t))}" loading="lazy" decoding="async">`).join("")}</div>` : ""}
          <div class="tlv-b"><p class="tlv-t">${esc(it.t)}</p>${it.sub ? `<ul class="tlv-sub">${it.sub.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div></li>`; };
      const seen = new Set([].concat(...e.items.map((it) => (it.ph || []).map((p) => p.src))).flatMap((u) => [u, u.split("/").pop().toLowerCase()]));
      const rest = [].concat(e.photos.map((ph) => ({ src: ph.src, w: ph.w, h: ph.h, d: "", cap: `From the IIMB timeline, ${e.era.replace("-", "–")}` })), more).filter((x) => { const k = x.src.split("/").pop().toLowerCase(); if (seen.has(x.src) || seen.has(k)) return false; seen.add(x.src); seen.add(k); return true; });
      return `<header class="tl-dlg-h tlo-band"><h3 class="ab-era-y" id="tl-dlg-h">${esc(e.era.replace("-", "–"))}</h3></header>
      <ol class="tlv">${e.items.map(card).join("")}</ol>
      ${rest.length ? `<section class="tlx-more"><p class="ab-k">More photographs from ${esc(e.era.replace("-", "–"))}</p><div class="tg">${rest.map(fig).join("")}</div></section>` : ""}
      ${pics.length ? (alb.length ? `<p class="tlx-src">Photographs from the <a class="ulink" data-keep href="https://www.iimb.ac.in/archives/timeline.php">IIMB timeline</a> and the <a class="ulink" data-keep href="https://www.iimb.ac.in/archives/photographs.php">IIMB Archives</a>.</p>` : `<p class="tlx-src">Photographs from the <a class="ulink" data-keep href="https://www.iimb.ac.in/archives/timeline.php">IIMB timeline</a>.</p>`) : ""}`;
    };
    /* even columns, no empty space: each item goes to the shortest column (measured at the column's width); with
       stretch, the last card of every column grows so all columns end level */
    const balanceCols = (L, stretch) => {
      if (!L || L.classList.contains("few")) return;
      const items = [...L.children], W = L.getBoundingClientRect().width;
      const n = stretch ? (W >= 1000 ? 3 : W >= 640 ? 2 : 1) : (W >= 1000 ? 4 : W >= 700 ? 3 : 2);
      if (items.length <= 1 || n === 1 && stretch) return;
      L.classList.add("bal"); L.style.setProperty("--n", Math.min(n, items.length));
      const cols = [...Array(Math.min(n, items.length))].map(() => { const c = document.createElement("div"); c.className = "bal-col"; L.appendChild(c); return c; });
      items.forEach((it) => cols[0].appendChild(it));
      const hs = items.map((it) => it.getBoundingClientRect().height);
      const H = cols.map(() => 0);
      items.forEach((it, k) => { const j = H.indexOf(Math.min(...H)); cols[j].appendChild(it); H[j] += hs[k] + 12; });
      if (stretch) L.classList.add("bal-stretch");
    };
    let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (dlg.open) { const t = $("[data-tl-body]").scrollTop; showEra(cur); $("[data-tl-body]").scrollTop = t; } }, 250); });
    /* justified photo rows: each row's photographs share one height and fill the width exactly; a last row that
       would be a lone or oversized photograph joins the row above, so no photograph is stretched past its own size */
    const justify = (G) => {
      if (!G) return;
      const W = G.clientWidth, gap = 10, H = W < 600 ? 170 : 250, items = [...G.children];
      if (!W || !items.length) return;
      const rows = []; let row = [], sum = 0;
      items.forEach((it) => { const r = parseFloat(getComputedStyle(it).getPropertyValue("--r")) || 1.5; row.push([it, r]); sum += r; if (sum * H + gap * (row.length - 1) >= W) { rows.push(row); row = []; sum = 0; } });
      if (row.length) { const s = row.reduce((a, [, r]) => a + r, 0), h = (W - gap * (row.length - 1)) / s; if (rows.length && (row.length === 1 || h > H * 1.5)) rows[rows.length - 1].push(...row); else rows.push(row); }
      rows.forEach((rw) => { const s = rw.reduce((a, [, r]) => a + r, 0), h = (W - gap * (rw.length - 1)) / s; let used = 0;
        rw.forEach(([it, r], k) => { const w = k === rw.length - 1 ? W - gap * (rw.length - 1) - used - 1 : Math.floor(r * h); used += w; it.style.flex = "none"; it.style.width = w + "px"; }); });
    };
    /* the period's milestone cards in even columns: in date order down each column, split where the heights even
       out, and the last card of each column stretched so every column ends on the same line */
    const tloCols = (L) => {
      if (!L || !L.classList.contains("is-cols")) return;
      const items = [...L.querySelectorAll("li.tlo-i, li.tlo-p")];
      items.forEach((it) => L.appendChild(it));
      L.querySelectorAll(".tlo-c").forEach((c) => c.remove());
      L.classList.remove("is-bal");
      const W = L.clientWidth, n = Math.min(items.length, W >= 1000 ? 3 : W >= 640 ? 2 : 1);
      if (n < 2) return;
      L.classList.add("is-bal"); L.style.setProperty("--n", n);
      const cols = [...Array(n)].map(() => { const c = document.createElement("div"); c.className = "tlo-c"; L.appendChild(c); return c; });
      items.forEach((it) => cols[0].appendChild(it));
      const hs = items.map((it) => it.getBoundingClientRect().height + 16), tot = hs.reduce((a, b) => a + b, 0);
      let j = 0, acc = 0;
      items.forEach((it, k) => { if (j < n - 1 && acc + hs[k] / 2 > (tot / n) * (j + 1) && cols[j].children.length) j++; cols[j].appendChild(it); acc += hs[k]; });
    };
    /* two sides from 760px: each card goes to the shorter side, both sides start level, and the last card of the
       shorter side grows so both sides end on the same line (no empty space). The year boxes sit on the line beside
       their cards, in order, never overlapping. */
    const tlv = (L) => {
      if (!L) return;
      const items = [...L.children], W = L.clientWidth;
      items.forEach((it) => { it.style.cssText = ""; const y = it.querySelector(".tlv-y"); y.style.cssText = ""; y.classList.remove("l", "r"); });
      L.style.height = "";
      if (W < 760) { L.classList.remove("is-2"); return; }
      L.classList.add("is-2");
      const G = 150, cw = (W - G) / 2, gap = 24, H = [0, 0], pos = [];
      items.forEach((it) => { it.style.width = cw + "px"; });
      items.forEach((it) => {
        const h = it.getBoundingClientRect().height, j = H[0] <= H[1] ? 0 : 1, top = H[j];
        it.style.left = (j ? cw + G : 0) + "px"; it.style.top = top + "px";
        pos.push([it, j, top, h]); H[j] = top + h + gap;
      });
      /* each side's spare height is shared by its cards, so no single card is left mostly empty; where many short
         cards stack their year boxes lower than the cards reach, the cards grow until they reach the last box */
      const nat = pos.map((x) => x[3]);
      let end = Math.max(...H) - gap, yb = 0;
      for (let pass = 0; pass < 6; pass++) {
        [0, 1].forEach((j) => {
          const col = pos.filter((x) => x[1] === j); if (!col.length) return;
          const sum = col.reduce((a, x) => a + nat[pos.indexOf(x)], 0) + gap * (col.length - 1);
          const add = (end - sum) / col.length; let t = 0;
          col.forEach((x) => { x[3] = nat[pos.indexOf(x)] + add; x[2] = t; t += x[3] + gap; });
        });
        yb = -1e9;
        [...pos].sort((x, y) => x[2] - y[2]).forEach((x) => { x[4] = Math.max(x[2] + 28, yb + 12); yb = x[4] + 56; });
        if (yb <= end + 1) break;
        end = yb + 16;
      }
      pos.forEach(([it, j, top, h, at]) => {
        it.style.top = top + "px"; it.style.height = h + "px";
        const y = it.querySelector(".tlv-y"); y.classList.add(j ? "r" : "l"); y.style.top = (at - top) + "px";
      });
      L.style.height = Math.max(end, yb) + "px";
    };
    const showEra = (i) => {
      cur = (i + TL.length) % TL.length;
      $("[data-tl-body]").innerHTML = era(TL[cur]);
      const TV = $(".tlv", dlg); tlv(TV);
      if (TV) $$("img", TV).forEach((im) => im.addEventListener("load", () => { clearTimeout(TV._c); TV._c = setTimeout(() => tlv(TV), 120); }));
      // rows, as in the timeline document; the photographs below laid out in justified rows
      const G = $(".tg", dlg); justify(G);
      if (G) $$("img", G).forEach((im) => im.addEventListener("load", () => { clearTimeout(G._j); G._j = setTimeout(() => justify(G), 120); }));
      $("[data-tl-body]").scrollTop = 0;
      $("[data-tl-prev]").setAttribute("aria-label", `Previous period: ${TL[(cur - 1 + TL.length) % TL.length].era}`);
      $("[data-tl-next]").setAttribute("aria-label", `Next period: ${TL[(cur + 1) % TL.length].era}`);
    };
    // the page's smooth scrolling (Lenis) pauses while the timeline is open, so the mouse wheel scrolls the timeline itself
    $$("[data-tl-open]").forEach((b) => b.addEventListener("click", () => { if (!dlg.open) { dlg.showModal(); J.lenis && J.lenis.stop(); } showEra(+b.dataset.tlOpen); $("[data-tl-body]").focus({ preventScroll: true }); }));
    dlg.addEventListener("close", () => { J.lenis && J.lenis.start(); });
    $("[data-tl-prev]").addEventListener("click", () => showEra(cur - 1));
    $("[data-tl-next]").addEventListener("click", () => showEra(cur + 1));
    $("[data-tl-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") showEra(cur + 1); if (e.key === "ArrowLeft") showEra(cur - 1); });

    /* hero photograph */
    $("[data-ab-band]").innerHTML = J.img("aerial-top", { want: 2400, sizes: "100vw", alt: "The IIMB campus from above: stone blocks among the trees", lazy: false }) + `<figcaption class="caption wrap">${J.credit("aerial-top")}</figcaption>`;


    /* official graphics open full size */
    const lb = $("[data-ab-lb]");
    $$("[data-ab-doc]").forEach((b) => b.addEventListener("click", () => { $("img", lb).src = b.dataset.abDoc; $("img", lb).alt = b.dataset.abDocT || ($(".ab-doc-t", b) || b).textContent; lb.showModal(); }));
    $("[data-ab-lb-x]").addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

    /* photographs for collaborations, equal opportunity and policies (official photographs, IIMB.photos) */
    $("[data-col-ph]").innerHTML = J.img("hr-exchange", { want: 1600, sizes: "(min-width: 1000px) 55vw, 100vw", alt: "" }) + `<figcaption class="caption">${J.credit("hr-exchange")}</figcaption>`;
    $("[data-eo-ph]").innerHTML = `<span class="ab-eo-a">${J.img("ug-steps", { want: 1600, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" })}</span><span class="ab-eo-b">${J.img("diversity", { want: 900, sizes: "(min-width: 1000px) 16vw, 50vw", alt: "" })}</span><figcaption class="caption">${J.credit("ug-steps")} Right: ${J.credit("diversity")}</figcaption>`;
    $("[data-pol-ph]").innerHTML = J.img("gal-block", { want: 1600, sizes: "(min-width: 1000px) 30vw, 100vw", alt: "" }) + `<figcaption class="caption">${J.credit("gal-block")}</figcaption>`;

    /* B V Doshi: the official film from the About page */

    const dfilm = (I.films || []).find((f) => f.id === "7AuZ1cebqGU");
    $("[data-doshi-film]").innerHTML = dfilm ? J.filmTile(dfilm.id, dfilm.t) : "";

    /* IIMB Archives */
    $("[data-archives]").innerHTML = `<p class="ab-more-lead">After 1947, the Government of independent India focused on the development of indigenous science and technology. As a technology base was being created, it became clear that the country needed to simultaneously augment management talent and resources. This led to the creation of the Indian Institutes of Management in the country. The Indian Institute of Management Bangalore was established in 1973.</p>
      <p>The initiative to set up the IIMB Archives was mooted in June 2017 setting in motion multi-pronged and multimedia projects to record IIMB’s journey as an institution and to set up a repository of documents: physical and digitized, audio-visual records, photographs, artefacts and other records.</p>
      <ul class="ab-arc-links">${[["Explore the IIMB Archives", "archives.html"]].map(([t, h]) => `<li><a class="pg-tile ab-tile" href="${h}"><span>${esc(t)}</span><span class="ab-tile-ar" aria-hidden="true">${icon(/^https?:/.test(h) ? "arrow-up" : "arrow")}</span></a></li>`).join("")}</ul>
      <p class="src">From the IIMB Archives (iimb.ac.in/archives).</p>`;
    $$('[data-archives] a[href="#timeline"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#timeline", -90); }));

    /* Collaborations: GNAM as the feature, the other agreements as rows (official text, iimb.ac.in/about-institute/collaborations) */
    $("[data-col-gnam]").textContent = "A Common motivation of member schools to connect is to position their students, faculty, staff, alumni ad other constituencies so that they can deepen their understanding of differences and commonalities in their economies and increase their effectiveness. Member schools recognize that leaders in all sectors will be asked to contribute to the solutions of major problems that are typically complex and global.";
    const COL = [
      ["Singapore Management University", "IIMB-SMU MoU", "IIMB signed a Memorandum of Understanding (MoU) in management research and education with Singapore Management University (SMU). The MoU will facilitate joint research and publication by faculty of SMU and IIMB, the organization of research seminars and workshops, and support for research projects in research centers at both institutions in areas of mutual interest.", ""],
      ["University of Exeter Business School", "IIMB-University of Exeter MoU", "University of Exeter Business School formalized an MoU with IIM Bangalore and reviewed the progress of ongoing research and education exchange in areas of mutual interest, which include Corporate Governance and Corporate Social Responsibility (CSR), Service Management, Entrepreneurship and Innovation, Sustainability, Economics and Heath Care.", ""],
      ["Harvard Business Publishing and Richard Ivey School of Business", "Teaching cases", "IIMB is the first school in India to enter into an agreement with Harvard Business Publishing for distributing teaching cases globally. IIMB has partnered with the Richard Ivey School of Business, University of Western Ontario to co-brand and distribute IIMB-authored cases on a global basis.", ""],
      ["Indian Institute of Science, Bangalore", "IIMB-IISC MoU", "The Indian Institute of Science, Bangalore (IISc) and the Indian Institute of Management Bangalore (IIMB) signed a Memorandum of Understanding (MOU) to formalize academic exchange and collaboration between the two Institutes.", ""],
      ["Council on Business & Society", "Member since April 2025", "IIM Bangalore joined the Council on Business & Society (CoBS), becoming the twelfth member of a global alliance of leading business and management schools.", "page.html?id=council-on-business-and-society-cobs"],
    ];
    $("[data-collab]").innerHTML = COL.map(([who, k, d, h]) => `<li class="cb-row"><div class="cb-row-h"><span class="cb-row-k">${esc(k)}</span><span class="cb-row-t">${esc(who)}</span></div><p class="cb-row-d">${esc(d)}</p>${h ? `<a class="cb-row-go" href="${h}" aria-label="Read more: ${esc(who)}">${icon("arrow")}</a>` : `<span class="cb-row-go none" aria-hidden="true"></span>`}</li>`).join("");
    $("[data-col-src]").innerHTML = `From <a class="ulink" href="https://www.iimb.ac.in/about-institute/collaborations">Collaborations, iimb.ac.in</a> (read 2 December 2026); the CoBS line from the IIMB timeline.`;

    /* Equal Opportunity */
    $("[data-eo]").innerHTML = `<p class="ab-more-lead">The Office of Diversity and Inclusion (ODI) was established in January 2010 to address the needs of students with disabilities on the IIMB campus. It is the single point of contact for students with disabilities.</p>
      <p>These disabilities include visual/hearing impairment, locomotor disabilities, and intellectual disabilities, and other disabilities such as Thalassemia. Our goal is to provide students with disabilities an environment where they can learn and perform to their full potential. ODI works with Programme Offices and faculty to ensure that students’ learning experiences are excellent both inside and outside the classroom.</p>
      <div class="ab-eo-row"><a class="btn" href="page.html?id=office-of-diversity-and-inclusion">Office of Diversity and Inclusion${icon("arrow")}</a><a class="btn ghost" href="https://www.iimb.ac.in/about-institute/equal-opportunity" data-keep>Equal Opportunity on iimb.ac.in${icon("arrow-up")}</a><a class="ulink" href="mailto:odi@iimb.ac.in">odi@iimb.ac.in</a></div>
      <p class="src">From <a class="ulink" href="https://www.iimb.ac.in/about-institute/equal-opportunity">Equal Opportunity, iimb.ac.in</a> (read 2 December 2026).</p>`;

    /* Policies */
    const POL = [["IIMB Policies", "page.html?id=iimb-policies", "Every policy listed on the official Policies page"], ["IIMB Regulations", "page.html?id=iimb-regulations", "Gazetted 31 August 2023"], ["IIM Act and Rules", "#act", "The Act of 2017, the Rules and their amendments"], ["Anti-ragging Policy", "page.html?id=anti-ragging-policy", "A learning environment free of ragging"], ["Policy for a Sexual Harassment-Free Campus", "page.html?id=policy-for-sexual-harassment-free-campus", "IIMB’s policy, in full"], ["Prevention of Sexual Harassment Act (POSH 2013)", "page.html?id=prevention-of-sexual-harassment-act", "The Act, in full"], ["Handbook on Sexual Harassment of Women at Workplace", "page.html?id=handbook-sexual-harassment", "The handbook, in full"], ["Diversity & Inclusion Grievance Redressal Committee", "page.html?id=diversity-inclusion-grievance-redressal-committee", "Who to write to, and how"]];
    $("[data-policies]").innerHTML = POL.map(([t, h, d]) => `<li><a class="ab-pol-c" href="${h}"><span class="ab-pol-t">${esc(t)}</span><span class="ab-pol-d">${esc(d)}</span><span class="ab-tile-ar" aria-hidden="true">${icon("arrow")}</span></a></li>`).join("");
    $$('[data-policies] a[href="#act"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#act", -90); }));

    /* architecture */
    const ar = I.architecture;
    $("[data-arch-lede]").textContent = ar.lede;
    $("[data-arch-quote]").innerHTML = `<p class="pullquote"><span class="mark">“</span>${esc(ar.quote.text)}<span class="mark">”</span></p><footer class="small">${esc(ar.quote.by)} · ${J.srcLink(ar.quote.src, "Architecture, iimb.ac.in")}</footer>`;
    $("[data-arch-pass]").innerHTML = ar.passages.map((p) => `<p>${esc(p)}</p>`).join("");
    $("[data-arch-els]").innerHTML = ar.elements.map((e) => `<li><h3 class="h4">${esc(e.k)}</h3><p class="small">${esc(e.d)}</p></li>`).join("");
    $("[data-arch-cap]").innerHTML = `Above: ${J.credit("pergola")} Right: ${J.credit("corridor")}`;

    /* leadership */
    const L = I.leadership;
    const person = (name, role, id) => { const f = id && J.fac(id); return `<article class="lead-p">${f ? `<a href="${u.person(id)}" class="lead-face">${J.face(id)}</a>` : `<span class="lead-face lead-mono mono">${J.initials(name)}</span>`}<h3 class="h4">${f ? `<a class="draw" href="${u.person(id)}">${esc(name)}</a>` : esc(name)}</h3><p class="small mute">${esc(role)}</p></article>`; };
    const fid = (name) => { const f = I.faculty.find((x) => name.replace(/^(Professor|Prof\.|Dr\.)\s+/, "").split(" ").filter((w) => w.length > 1).every((w) => x.name.includes(w))); return f ? f.id : null; };
    const mono = (name) => `<span class="bd-mono" aria-hidden="true">${J.initials(name.replace(/^(Professor|Dr\.|Mr\.|Ms\.)\s+/, ""))}</span>`;
    $("[data-lead]").innerHTML = `<article class="bd-l chair">
        <a class="bd-l-img" href="page.html?id=chairperson-s-message"><img src="assets/img/about/off/chairperson.jpg" width="500" height="500" alt="Dr. Devi Prasad Shetty" loading="lazy"></a>
        <div class="bd-l-t"><p class="ab-k">Chairperson</p><h3 class="bd-l-n">${esc(L.chair.name)}</h3><p class="bd-l-r">${esc(L.chair.org)}</p>
          <blockquote class="bd-l-q">“${esc(L.chair.quote)}”</blockquote>
          <p class="bd-l-links"><a class="arrow-link" href="page.html?id=chairperson-s-message"><span>Message from the Chairperson</span>${icon("arrow")}</a><a class="ulink small" href="mailto:${esc(L.chair.email)}">${esc(L.chair.email)}</a></p></div>
      </article>
      <article class="bd-l dir">
        <a class="bd-l-img" href="${u.person(L.director.facultyId)}"><img src="assets/img/about/off/director.jpg" width="500" height="500" alt="${esc(L.director.name)}" loading="lazy"></a>
        <div class="bd-l-t"><p class="ab-k">Director-in-charge</p><h3 class="bd-l-n">${esc(L.director.name)}</h3>
          <p class="bd-l-links"><a class="arrow-link" href="${u.person(L.director.facultyId)}"><span>Profile</span>${icon("arrow")}</a><a class="ulink small" href="mailto:${esc(L.director.email)}">${esc(L.director.email)}</a></p></div>
      </article>`;
    $("[data-board-note]").textContent = L.boardNote;
    $("[data-board]").innerHTML = L.board.map(([n, r]) => { const id = fid(n); const ext = !/IIMB/.test(r); return `<li class="bd-c${ext ? "" : " in"}">
        ${id ? `<a class="bd-face" href="${u.person(id)}">${J.face(id)}</a>` : n.includes("Shetty") ? `<span class="bd-face"><img src="assets/img/about/off/chairperson.jpg" width="500" height="500" alt="" loading="lazy"></span>` : mono(n)}
        <div class="bd-c-t"><span class="bd-c-n">${id ? `<a href="${u.person(id)}">${esc(n)}</a>` : esc(n)}</span><span class="bd-c-r">${esc(r)}</span></div>
        ${n.includes("Shetty") ? `<span class="bd-tag">Chairperson</span>` : !ext ? `<span class="bd-tag">IIMB</span>` : ""}
      </li>`; }).join("");
    $("[data-invitees]").innerHTML = L.deans.map((d) => { return `<li><a class="bd-inv-a" href="${u.person(d.facultyId)}"><span class="bd-face">${J.face(d.facultyId)}</span><span class="bd-inv-k">Special Invitee</span><span class="bd-c-t"><span class="bd-c-n">${esc(d.name)}</span><span class="bd-c-r">${esc(d.role)}, IIMB</span></span><span class="bd-inv-go">View profile ${icon("arrow")}</span></a></li>`; }).join("");
    $("[data-iac]").innerHTML = IAC.map(([n, t, org]) => `<li class="iac-card"><span class="iac-ph"><img src="assets/img/about/iac/${J.slug(n)}.jpg" width="500" height="500" alt="Professor ${esc(n)}" loading="lazy" decoding="async"></span><p class="iac-org">${esc(org)}</p><h3 class="iac-n">Professor ${esc(n)}</h3><p class="iac-t">${esc(t)}</p></li>`).join("");

    $("[data-accred]").textContent = A.accreditation;
    // official About page, "International Accreditation" (read 2 Dec 2026)
    $("[data-equis]").textContent = "The EFMD Quality Improvement System is a leading international system of quality assessment, improvement and accreditation of business schools, run by the European Foundation for Management Development (EFMD). EQUIS has accredited some 202 institutions in 45 countries around the world. EQUIS accreditation ensures a rigorous quality control and benchmarking of a business school against international standards in terms of governance, programmes, students, faculty, research, internationalisation, ethics, responsibility and sustainability, as well as engagement with the world of practice.";
    $("[data-gnam]").insertAdjacentHTML("beforebegin", `<p>${esc("The five-year accreditation, the highest that EQUIS confers, is a testimony to the fact that the evaluating team was confident of IIMB’s ability to sustain its efforts undertaken to achieve international standards of excellence in research and management education.")}</p>`);
    $("[data-gnam]").textContent = A.gnam;
    const C = I.campus;
    $("[data-su-lede]").textContent = "Central to the Institute’s vision is a deep emphasis on creating a greener, more sustainable future.";
    $("[data-su-facts]").innerHTML = C.sustainability.map((x) => `<div><dt class="num">${esc(x.v)}</dt><dd>${esc(x.l)}</dd></div>`).join("");
    $("[data-su-docs]").innerHTML = [["IIMB Sustainability Report 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/iimb-sustainability-report-2025.pdf"], ["Carbon Footprint Report 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-Carbon-Footprint-Report_2025.pdf"]].map(([t, h]) => `<li><a class="off-link" href="${h}"><span class="h4">${esc(t)}</span><span class="small mute">PDF · iimb.ac.in</span>${icon("arrow-up")}</a></li>`).join("");
    $("[data-su-cap]").innerHTML = `${J.credit("sustainability")} ${esc(C.sustainabilityNote)}`;
    $("[data-act]").innerHTML = ACT.map(([y, kind, t, h, note]) => `<li><a class="act-doc" href="${h}"><span class="act-y num">${y}</span><span class="act-kind">${esc(kind)}</span><span class="act-t">${esc(t)}</span>${note ? `<span class="act-note">${esc(note)}</span>` : ""}<span class="act-pdf">PDF · iimb.ac.in ${icon("arrow-up")}</span></a></li>`).join("");
    $("[data-ab-figs]").innerHTML = [["105", "full-time faculty members"], ["1,200", "students across degree programmes (about)"], ["5,000", "Executive Education participants a year (nearly)"]].map(([v, l]) => `<div><dt class="num" data-count>${v}</dt><dd>${l}</dd></div>`).join("") + `<p class="src">From ${J.srcLink("about", "About IIMB")}.</p>`;
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    const mm = g.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const sec = $("[data-tl-sec]"), track = $("[data-tl-track]");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth + 120);
      const tw = g.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => g.set("[data-tl-progress]", { scaleX: s.progress }) } });
      $$(".tl-item").forEach((it) => {
        ScrollTrigger.create({ trigger: it, containerAnimation: tw, start: "left 62%", end: "right 38%", toggleClass: "on" });
        const img = it.querySelector(".tl-img img");
        if (img) g.fromTo(img, { scale: 1.25, filter: "sepia(.6) contrast(.9)" }, { scale: 1, filter: "sepia(0) contrast(1)", ease: "none", scrollTrigger: { trigger: it, containerAnimation: tw, start: "left right", end: "center center", scrub: true } });
      });
      return () => g.set(track, { clearProps: "transform" });
    });
    mm.add("(max-width: 999px)", () => {
      g.fromTo("[data-tl-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-tl-track]", start: "top 70%", end: "bottom 70%", scrub: true } });
      $$(".tl-item").forEach((it) => ScrollTrigger.create({ trigger: it, start: "top 70%", end: "bottom 30%", toggleClass: "on" }));
    });
    J.batchIn(".bd-c");
    g.fromTo(".arch-b img", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".arch-collage", start: "top bottom", end: "bottom top", scrub: true } });
    g.fromTo("[data-act-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".act-docs", start: "top 70%", end: "bottom 55%", scrub: 0.4 } });
    $$(".act-docs li").forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 62%", end: "bottom top", toggleClass: "lit" }));
    g.fromTo(".iac-card", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: J.ease, stagger: { each: 0.07, grid: "auto" }, clearProps: "transform", scrollTrigger: { trigger: ".iac-grid", start: "top 85%", once: true } });
    g.fromTo(".id-logo img", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".id-logo", start: "top 80%", once: true } });
  }
  J.page(() => {
    render();
    J.hangIndex([["overview", "Overview"], ["vision", "Vision and mission"], ["identity", "The sun symbol"], ["timeline", "Milestones"], ["architecture", "Architecture"], ["sustainability", "Sustainability"], ["accreditation", "Accreditation and rankings"], ["leadership", "Board"], ["iac", "Advisory committee"], ["structure", "Organisational structure"], ["act", "IIM Act and Rules"], ["archives", "IIMB Archives"], ["collaborations", "Collaborations"], ["equal-opportunity", "Equal Opportunity"], ["policies", "Policies"]].map(([id, t]) => ({ id, t })), { label: "About · on this page", after: ".ab-hero" });
  }, intro);
})();
