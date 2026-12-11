/* Publications (footer › Publications), 11 Dec 2026: Annual Reports (annual-reports.html) and NIRF (nirf.html).
   Everything from iimb.ac.in (data/reports.js):
     Annual Reports .. the latest report as a large cover, every report since 2009-10 as a cover on a shelf with decade
                       filters, and the other IIMB reports
     NIRF ............ IIMB's rankings, the data submitted to India Rankings, and the 2026 submissions drawn as charts:
                       students, placements, research and outreach, spending, accessible campus, sustainable campus */
(() => {
  const { I, $, $$, esc, icon } = J;
  const R = I.reports, PAGE = $("[data-reports]").dataset.reports;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const kick = (t) => `<p class="ax-k">${esc(t)}</p>`;
  const band = (tone, inner, attrs = "") => `<section class="ax-band ax-${tone}" ${attrs}><div class="wrap">${inner}</div></section>`;
  const head = (k, h, line = "") => `<div class="ax-sec-h rp-h">${kick(k)}<h2 class="ax-h2">${esc(h)}</h2>${line ? `<p class="rp-h-l">${line}</p>` : ""}</div>`;
  const IN = (n, d = 0) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  const cr = (r) => `₹${IN(r / 1e7, 2)} Cr`;
  const lakh = (r) => `₹${IN(r / 1e5, 2)} lakh`;
  const ord = (n) => n + (["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10 < 4 ? n % 10 : 0] || "th");
  const yr = (y) => y.replace("-", "–");
  const MENU = [["Annual Reports", "annual-reports.html", "ar"], ["NIRF", "nirf.html", "nirf"]];
  const top = (title, line, photo, extra = "") => `<header class="ul-top" data-keep-bg><div class="wrap ul-top-in">
      <div class="ul-top-t"><p class="ax-crumbs"><a href="index.html">Home</a><span aria-hidden="true">/</span>Publications</p>
        <h1 class="ax-title">${esc(title)}</h1>${line ? `<p class="ul-lead">${line}</p>` : ""}${extra}</div>
      <figure class="ul-top-img">${J.img(photo, { want: 1600, lazy: false, sizes: "(min-width: 900px) 45vw, 100vw" })}</figure></div>
      <div class="wrap"><nav class="ax-menu ul-menu" aria-label="Publications">${MENU.map(([t, h, k]) => `<a href="${h}"${k === PAGE ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav></div></header>`;
  const src = (html) => `<p class="wrap src ax-src">${html}</p>`;

  /* ---------------- Annual Reports ---------------- */
  function ar() {
    const A = R.ar, L = A[0], P = A[1], bi = A.filter((x) => x.bi).length;
    const tags = (x) => [x.bi ? "Bilingual" : "", x.hi ? "Hindi" : ""].filter(Boolean);
    const decade = (x) => `${x.y.slice(0, 3)}0s`;
    const cover = (x, i, big = false) => ext(x.u, `<span class="rp-cv-k">IIM Bangalore</span><span class="rp-cv-y num">${yr(x.y)}</span><span class="rp-cv-t">${x.ed ? `${ord(x.ed)} Annual Report` : "Annual Report"}</span>${tags(x).length ? `<span class="rp-cv-tags">${tags(x).map((t) => `<i>${t}</i>`).join("")}</span>` : ""}<span class="rp-cv-f"><span>PDF</span>${icon("arrow-up")}</span>`, `rp-cv rp-cv-${big ? "big" : ["red", "white", "cream"][i % 3]}`);
    const decs = [...new Set(A.map(decade))];
    return `${top("Annual Reports", "Every IIMB annual report published on iimb.ac.in, from 2009–10 to 2025–26.", "pergola", `<dl class="ul-facts rp-facts"><div><dt>Reports</dt><dd><span class="num">${A.length}</span> years</dd></div><div><dt>Latest</dt><dd>${ord(L.ed)} report, ${yr(L.y)}</dd></div><div><dt>Bilingual editions</dt><dd><span class="num">${bi}</span> since ${yr(A.filter((x) => x.bi).at(-1).y)}</dd></div></dl>`)}
      ${band("white", `<div class="rp-latest">${cover(L, 0, true)}
        <div class="rp-latest-b">${kick("The latest report")}<h2 class="ax-h2">${ord(L.ed)} Annual Report, ${yr(L.y)}</h2>
          <p class="rp-latest-l">The Institute's account of the year ${yr(L.y)}, published as a bilingual report.</p>
          <p class="ax-acts">${ext(L.u, `<span>Read the ${yr(L.y)} report</span>${icon("arrow-up")}`, "btn")}</p>
          <div class="rp-prev"><p class="rp-prev-k">Previous year</p>${ext(P.u, `<span class="rp-prev-y num">${yr(P.y)}</span><span class="rp-prev-t">${ord(P.ed)} Annual Report · Bilingual</span>${icon("arrow-up")}`, "rp-prev-a")}</div>
          <ol class="rp-run" aria-label="Recent editions">${A.slice(0, 6).map((x) => `<li>${ext(x.u, `<span class="num">${x.ed}</span><span>${yr(x.y)}</span>`, "")}</li>`).join("")}</ol></div></div>`)}
      ${band("cream", `${head("The shelf", "Every report since 2009–10", "Choose a decade, then open any year as a PDF.")}
        <div class="rp-filter" role="group" aria-label="Filter by decade"><button type="button" aria-pressed="true" data-dec="">All <span class="num">${A.length}</span></button>${decs.map((d) => `<button type="button" aria-pressed="false" data-dec="${d}">${d} <span class="num">${A.filter((x) => decade(x) === d).length}</span></button>`).join("")}</div>
        <ol class="rp-shelf is-all">${A.map((x, i) => `<li data-dec="${decade(x)}"${i ? "" : ' class="is-lead"'}>${cover(x, i)}</li>`).join("")}</ol>`)}
      ${band("white", `${head("More from IIMB", "Other reports and publications")}
        <ul class="rp-more">${R.more.map(([t, u]) => `<li>${ext(u, `<span class="rp-more-k">${/\.pdf/i.test(u) ? "PDF" : "Page"}</span><span class="rp-more-t">${esc(t)}</span>${icon("arrow-up")}`, "rp-more-a")}</li>`).join("")}
          <li><a class="rp-more-a is-in" href="nirf.html"><span class="rp-more-k">On this site</span><span class="rp-more-t">NIRF: data submitted to India Rankings</span>${icon("arrow")}</a></li></ul>`)}
      ${src(`As published on ${ext(R.arSrc, "iimb.ac.in", "ulink")}, Indian Institute of Management Bangalore.`)}`;
  }

  /* ---------------- NIRF ---------------- */
  function nirf() {
    const N = R.nirf, M = N.m, S = N.s, st = M.strength, Y = M.years;
    const doc = ([t, u], k) => ext(u, `<span class="ul-doc-ico" aria-hidden="true">PDF</span><span class="rp-doc-b"><span class="rp-doc-t">Data submitted to ${esc(t)}</span><span class="rp-doc-s">${k}</span></span>${icon("arrow-up")}`, "rp-doc");
    const kpi = (v, l, s = "") => `<div class="rp-kpi"><p class="rp-kpi-v num">${v}</p><p class="rp-kpi-l">${l}</p>${s ? `<p class="rp-kpi-s">${s}</p>` : ""}</div>`;
    /* a split bar with its legend */
    const split = (title, parts) => { const t = parts.reduce((a, [, v]) => a + v, 0); return `<div class="rp-split"><p class="rp-split-h">${esc(title)}</p><div class="rp-split-bar">${parts.map(([, v], i) => `<i class="rp-t${i}" style="width:${(v / t) * 100}%"></i>`).join("")}</div><ul class="rp-legend">${parts.map(([l, v], i) => `<li><i class="rp-t${i}"></i><span>${esc(l)}</span><b class="num">${IN(v)}</b></li>`).join("")}</ul></div>`; };
    /* three years side by side: columns scaled to the largest */
    const cols = (vals, fmt = IN, labels = Y) => { const mx = Math.max(...vals); return `<ol class="rp-cols">${vals.map((v, i) => `<li><span class="rp-cols-v num">${fmt(v)}</span><span class="rp-cols-b"><i style="height:${Math.max(3, (v / mx) * 100)}%"></i></span><span class="rp-cols-y">${yr(labels[i])}</span></li>`).join("")}</ol>`; };
    /* horizontal bars, one row per item, a bar per year */
    const hbars = (rows) => { const mx = Math.max(...rows.flatMap(([, v]) => v)); return `<div class="rp-hb">${rows.map(([l, v]) => `<div class="rp-hb-r"><p class="rp-hb-l">${esc(l)}</p><ol>${v.map((x, i) => `<li><span class="rp-hb-y">${yr(Y[i])}</span><span class="rp-hb-b"><i class="rp-y${i}" style="width:${(x / mx) * 100}%"></i></span><b class="num">${cr(x)}</b></li>`).join("")}</ol></div>`).join("")}</div>`; };
    const card = (h, body, k = "") => `<article class="rp-card">${k ? `<p class="rp-card-k">${esc(k)}</p>` : ""}<h3>${esc(h)}</h3>${body}</article>`;
    const ren = S.energy.gen.at(-1) / S.energy.kwh.at(-1) * 100;
    const subnav = [["Students", "n-students"], ["Placements", "n-place"], ["Research and outreach", "n-research"], ["Spending", "n-spend"], ["Accessible campus", "n-access"], ["Sustainable campus", "n-sdg"]];
    return `${top("NIRF", "National Institutional Ranking Framework: IIMB's rankings, and the data the Institute submitted to India Rankings.", "aerial",
        `<div class="rp-ranks">${N.facts.map(([v, l, d]) => `<div class="rp-rank"><p class="rp-rank-v num">${esc(v)}</p><p class="rp-rank-l">${esc(l)}</p><p class="rp-rank-d">${esc(d)}</p></div>`).join("")}</div>`)}
      ${band("white", `${head("Data submitted to India Rankings", "The submissions, year by year")}
        <div class="rp-docs"><div><h3 class="rp-docs-h">NIRF Management</h3>${N.docs.m.map((d) => doc(d, "NIRF Management")).join("")}</div>
          <div><h3 class="rp-docs-h">NIRF SDG <span>Sustainable Institutions</span></h3>${N.docs.s.map((d) => doc(d, "NIRF SDG")).join("")}
            <div class="rp-q"><p>For queries with respect to IIMB's NIRF data, please write to:</p><a class="btn ghost" href="mailto:${N.query}">${icon("mail")}<span>${N.query}</span></a></div></div></div>
        <nav class="rp-sub" aria-label="Inside the 2026 submissions"><p>Inside the 2026 submissions</p>${subnav.map(([t, id]) => `<a href="#${id}">${esc(t)}</a>`).join("")}</nav>`)}
      ${band("cream", `${head("Students", "Who studies at IIMB", "Two-year postgraduate programmes, all years, as submitted for India Rankings 2026.")}
        <div class="rp-kpis">${kpi(IN(M.intake[0][1]), "Sanctioned intake, 2024–25", `${IN(M.intake[1][1])} in 2023–24`)}${kpi(IN(st.total), "Students in the two-year programmes")}${kpi(IN(M.phd.now), "Full-time PhD scholars")}${kpi(IN(st.abroad), "Students from outside India")}</div>
        <div class="rp-grid2">${split("Men and women", [["Men", st.male], ["Women", st.female]])}${split("Where students come from", [["Outside Karnataka", st.outState], ["Within Karnataka", st.inState], ["Outside India", st.abroad]])}
          ${split("Full tuition fee reimbursement", [["Not receiving", st.feeNone], ["From State and Central Government", st.feeState], ["From Institution funds", st.feeInst], ["From private bodies", st.feePrivate]])}
          <div class="rp-split"><p class="rp-split-h">Reserved categories</p><div class="rp-pair"><p><b class="num">${IN(st.sc)}</b>Socially challenged (SC + ST + OBC)</p><p><b class="num">${IN(st.ews)}</b>Economically backward</p></div></div></div>`, 'id="n-students"')}
      ${band("white", `${head("Placements", "Almost every graduate placed, at a median above ₹32 lakh", "Two-year programmes: students graduating in the stipulated time, placed, and their median salary.")}
        <div class="rp-place">${M.place.map(([iy, , , gy, g, p, sal, hs]) => `<article class="rp-pl"><p class="rp-pl-y">Graduating ${yr(gy)}</p><p class="rp-pl-sal num">${lakh(sal)}</p><p class="rp-pl-sl">median salary</p>
          <div class="rp-pl-bars"><div><span>Graduated</span><i style="width:100%"></i><b class="num">${IN(g)}</b></div><div><span>Placed</span><i style="width:${(p / g) * 100}%"></i><b class="num">${IN(p)}</b></div></div>
          <p class="rp-pl-f">${hs ? `${hs} chose higher studies · ` : ""}joined in ${yr(iy)}</p></article>`).join("")}</div>`, 'id="n-place"')}
      ${band("cream", `${head("Research and outreach", "Projects, programmes and PhDs over three years")}
        <div class="rp-cards">${card("Sponsored research", `${cols(M.sponsored.amt, cr)}<p class="rp-card-f"><b class="num">${M.sponsored.n.join(" · ")}</b> projects</p>`, "Amount received")}
          ${card("Consultancy", `${cols(M.consult.amt, cr)}<p class="rp-card-f"><b class="num">${M.consult.n.join(" · ")}</b> projects</p>`, "Amount received")}
          ${card("Executive programmes", `${cols(M.edp.amt, cr)}<p class="rp-card-f"><b class="num">${M.edp.n.join(" · ")}</b> programmes · <b class="num">${M.edp.people.map((x) => IN(x)).join(" · ")}</b> participants</p>`, "Annual earnings")}
          ${card("PhD graduates", `${cols(M.phd.grad.map((x) => x[1]), IN, M.phd.grad.map((x) => x[0]))}<p class="rp-card-f"><b class="num">${M.phd.now}</b> full-time scholars now</p>`, "Full time")}</div>`, 'id="n-research"')}
      ${band("white", `${head("Spending", "Where the money went", "Utilised amounts for the previous three years.")}
        <div class="rp-legend rp-years">${Y.map((y, i) => `<span><i class="rp-y${i}"></i>${yr(y)}</span>`).join("")}</div>
        <div class="rp-grid2 is-spend"><div>${card("Capital expenditure", hbars(M.capex), "Academic activities and resources, excluding buildings")}</div><div>${card("Operational expenditure", hbars(M.opex), "Annual")}</div></div>`, 'id="n-spend"')}
      ${band("cream", `${head("Accessible campus", "Facilities for physically challenged students")}
        <ul class="rp-checks">${M.pcs.map(([q, a]) => `<li><span class="rp-tick" aria-hidden="true">✓</span><div><p class="rp-checks-q">${esc(q)}</p><p class="rp-checks-a">${esc(a)}</p></div></li>`).join("")}</ul>`, 'id="n-access"')}
      ${band("white", `${head("Sustainable campus", "Energy, water, waste and green cover", "From the NIRF SDG (Sustainable Institutions) submission for India Rankings 2026.")}
        <div class="rp-kpis is-6">${kpi(`${IN(S.green.area.at(-1))}<small> of ${IN(S.green.land, 2)} acres</small>`, "Green area on campus, 2024–25")}${kpi(IN(S.green.trees.at(-1)), "Trees on campus", `${IN(S.green.saplings.at(-1))} saplings planted in 2024–25`)}${kpi(`${IN(S.energy.kwp.at(-1))}<small> kWp</small>`, "Renewable energy installed")}${kpi(`${IN(ren, 1)}%`, "Of electricity used, generated from renewables on campus", `${IN(S.energy.gen.at(-1))} of ${IN(S.energy.kwh.at(-1))} kWh, 2024–25`)}${kpi(`${IN(S.water.treated.at(-1), 1)}%`, "Wastewater treated")}${kpi(`${IN(S.water.lowFlow)}<small> of ${IN(S.water.taps)}</small>`, "Taps that are low-flow")}</div>
        <div class="rp-cards is-3">${card("Electricity used", `${cols(S.energy.kwh, (v) => `${IN(v / 1e5, 1)} L`, S.years)}<p class="rp-card-f">kWh a year · ${IN(S.energy.led)}% LED lighting</p>`, "Lakh kWh")}
          ${card("Solid waste", `<ol class="rp-stack">${S.years.map((y, i) => `<li><span class="rp-cols-v num">${IN(S.waste.total[i])} t</span><span class="rp-stack-b">${S.waste.rows[i].map((v, j) => `<i class="rp-t${j}" style="height:${(v / 240) * 100}%"></i>`).join("")}</span><span class="rp-cols-y">${yr(y)}</span></li>`).join("")}</ol><ul class="rp-legend is-row">${S.waste.cols.map((c, j) => `<li><i class="rp-t${j}"></i><span>${c}</span></li>`).join("")}</ul><p class="rp-card-f">Plus <b class="num">${S.waste.hort.join(" · ")}</b> t horticulture waste</p>`, "Tonnes, dry and wet")}
          ${card("Trees on campus", `${cols(S.green.trees, IN, S.years)}<p class="rp-card-f"><b class="num">${S.green.saplings.join(" · ")}</b> saplings planted</p>`, "Number of trees")}</div>
        <div class="rp-grid3">
          <div class="rp-box"><h3>Saving energy</h3><ol class="rp-nums">${S.energy.acts.map((a, i) => `<li><span class="num">${i + 1}</span><p>${esc(a)}</p></li>`).join("")}</ol></div>
          <div class="rp-box"><h3>Handling waste</h3><ul class="rp-yn">${S.waste.q.map(([q, a]) => `<li class="${a === "Yes" ? "is-y" : "is-n"}"><span>${esc(q)}</span><b>${a}</b></li>`).join("")}</ul><p class="rp-box-f">2024–25: <b class="num">${IN(S.waste.recycled.at(-1), 2)} t</b> dry waste recycled · <b class="num">${IN(S.waste.bio.at(-1), 2)} t</b> food waste processed · <b class="num">${IN(S.waste.ewaste.at(-1))} kg</b> e-waste</p></div>
          <div class="rp-box"><h3>Health and community</h3><dl class="rp-dl"><div><dt>Pedestrian areas</dt><dd><b class="num">${IN(S.health.pedestrian, 2)}</b> acres</dd></div><div><dt>Sports areas</dt><dd><b class="num">${IN(S.health.sports, 2)}</b> acres</dd></div><div><dt>In yoga twice a week, 2024–25</dt><dd><b class="num">${IN(S.health.yoga2.at(-1))}</b></dd></div><div><dt>Community initiatives</dt><dd><b class="num">${S.community.initiatives.at(-1)}</b> active · <b class="num">${S.community.events.at(-1)}</b> events</dd></div><div><dt>Students in tree planting</dt><dd><b class="num">${IN(S.community.trees.at(-1))}</b></dd></div></dl></div></div>`, 'id="n-sdg"')}
      ${src(`Figures as submitted by IIMB for NIRF India Rankings 2026 (Management and SDG), published on ${ext(N.src, "iimb.ac.in", "ulink")}. Rankings from the IIMB timeline on iimb.ac.in.`)}`;
  }

  $("[data-reports]").innerHTML = PAGE === "nirf" ? nirf() : ar();

  /* decade filter on the shelf */
  $$(".rp-filter button").forEach((b) => b.addEventListener("click", () => {
    $$(".rp-filter button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$(".rp-shelf li").forEach((li) => { li.hidden = !!b.dataset.dec && li.dataset.dec !== b.dataset.dec; });
    $(".rp-shelf").classList.toggle("is-all", !b.dataset.dec);
  }));
  $$('a[href^="#"]').forEach((x) => x.addEventListener("click", (e) => { const t = x.getAttribute("href"); if (t.length > 1 && $(t)) { e.preventDefault(); J.scrollTo(t); } }));
})();
