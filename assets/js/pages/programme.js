/* Programme detail — follows the official programme page (overview, chairperson, batch profile, accreditation and
   rankings, news, student achievements, videos and testimonials, placements, disability policy, contact), then the
   official sub-pages (admission, programme structure, exchange, fees and aid), with an index that hangs from the corner. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const src = (k) => (k && I.sources[k] ? `<p class="src">Source: ${J.srcLink(k)}</p>` : "");
  const paras = (list, cls = "") => (list || []).map((t) => `<p class="${cls}">${esc(t)}</p>`).join("");
  const head = (title, dek) => `<header class="pd-h"><h2 class="h2" data-split>${title}</h2>${dek ? `<p class="pd-dek" data-fade>${dek}</p>` : ""}</header>`;
  const ORDERED = /experience|age/i;

  function profileHtml(P) {
    const charts = [];
    if (P.gender) {
      const t = P.gender.f + P.gender.m;
      charts.push(`<div class="pd-chart"><h3 class="pd-chart-t">Women and men</h3>${J.ring([["Women", P.gender.f], ["Men", P.gender.m]], { centre: `${Math.round((P.gender.f / t) * 100)}%`, centreLabel: "women", colors: ["#A92D2D", "#631111"] })}${P.gender.note ? `<p class="small mute">${esc(P.gender.note)}</p>` : ""}</div>`);
    }
    (P.groups || []).forEach((g) => charts.push(`<div class="pd-chart${ORDERED.test(g.t) ? " pd-chart-cols" : ""}"><h3 class="pd-chart-t">${esc(g.t)}</h3>${ORDERED.test(g.t) ? J.columns(g.rows) : J.ring(g.rows)}</div>`));
    if (P.gmat) charts.push(`<div class="pd-chart pd-chart-wide">${J.gmatRange(P.gmat)}</div>`);
    return `${J.tiles(P.tiles)}${charts.length ? `<div class="pd-charts">${charts.join("")}</div>` : ""}${P.extra ? `<p class="small mute">${esc(P.extra)}</p>` : ""}${src(P.src)}`;
  }

  /* Who leads the programme: its chairperson, or for the BSc programmes the Officiating Dean, UG Programmes */
  function chairOf(p, D) {
    const id = (D.chair && D.chair.id) || p.chair;
    const f = id && J.fac(id);
    const OF = (I.progOfficial || {})[p.id];
    if (f) return { f, role: `Chairperson, ${p.short}`, label: "Programme chairperson", msg: (OF && OF.chair) || (D.chair && D.chair.msg), src: OF && OF.chair ? null : D.chair && D.chair.src, srcU: OF && OF.chair ? OF.src : null };
    if (/^bsc-/.test(p.id) && J.fac("mukta-kulkarni")) return { f: J.fac("mukta-kulkarni"), role: "Officiating Dean, UG Programmes", label: "Programme leadership" };
    return null;
  }

  /* Move between programmes without going back to the listing */
  function pager(p) {
    const all = I.programmes, i = all.findIndex((x) => x.id === p.id);
    const prev = all[(i - 1 + all.length) % all.length], next = all[(i + 1) % all.length];
    const card = (x, dir) => `<a class="pg-step pg-${dir}" href="${u.prog(x.id)}" rel="${dir}"><span class="pg-dir">${dir === "prev" ? "Previous programme" : "Next programme"}</span><span class="pg-code">${esc(x.short)}</span><span class="pg-name">${esc(x.name)}</span><span class="pg-ar" aria-hidden="true">${icon("arrow")}</span></a>`;
    return `<nav class="pg" aria-label="Other programmes">
      <div class="pg-steps">${card(prev, "prev")}<a class="pg-all" href="programmes.html#degrees"><span class="pg-all-ic" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>All programmes</span></a>${card(next, "next")}</div>
      <ol class="pg-rail">${all.map((x) => `<li><a href="${u.prog(x.id)}"${x.id === p.id ? ' aria-current="page"' : ""} title="${esc(x.name)}">${esc(x.short)}</a></li>`).join("")}</ol>
    </nav>`;
  }

  function sections(p, D, M) {
    const out = [];
    const chair = D.chair && J.fac(D.chair.id);

    /* Overview, as on the programme page */
    const hl = D.highlights ? `<h3 class="h3 pd-sub">${p.id === "epgp" ? "Why EPGP" : "Highlights"}</h3><ul class="pd-cards" data-stagger>${D.highlights.map((h) => `<li><h4 class="h4">${esc(h.t)}</h4><p>${esc(h.d)}</p></li>`).join("")}</ul>` : "";
    const seek = M.seek ? `<h3 class="h3 pd-sub">We seek candidates who</h3><ul class="ticks">${M.seek.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    const areas = D.areas ? `<h3 class="h3 pd-sub">Disciplinary areas</h3><ul class="chips">${D.areas.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : "";
    out.push(["overview", "Overview", `${paras(D.overview || [p.summary], "pd-p")}${hl}${seek}${areas}`, `${esc(p.name)}, leading to ${esc(p.degree)}.`, { wide: !!D.highlights }]);

    /* The chairperson, on every programme page: a large portrait, the message where the programme page publishes one,
       otherwise the opening of the chair's own official profile */
    const lead = chairOf(p, D);
    if (lead) {
      const f = lead.f, por = (I.portraits || {})[f.id];
      const bio = (f.summary || "").split(/(?<=\.)\s+(?=[A-Z])/).slice(0, 3).join(" ");
      const words = lead.msg ? `<blockquote class="pdc-quote">${lead.msg.map((m) => `<p>${esc(m)}</p>`).join("")}</blockquote>` : bio ? `<div class="pdc-bio"><p>${esc(bio)}</p></div>` : "";
      out.push(["chair", lead.msg ? "Message from the chairperson" : lead.label, `<div class="pdc">
        <figure class="pdc-photo"><a href="${u.person(f.id)}" tabindex="-1" aria-hidden="true">${por ? `<img src="assets/img/faculty-hr/${f.id}.jpg" onerror="this.onerror=null;this.src='${por.src}'" width="500" height="500" alt="" loading="lazy">` : `<span class="mono">${J.initials(f.name)}</span>`}</a></figure>
        <div class="pdc-text">
          <p class="pdc-role">${esc(lead.role)}</p>
          <h3 class="pdc-name"><a href="${u.person(f.id)}">${esc(f.name)}</a></h3>
          <p class="pdc-title">${esc(f.title)}, ${esc(f.areas.join(" · "))}</p>
          ${words}
          <a class="arrow-link" href="${u.person(f.id)}"><span>Faculty profile</span>${icon("arrow")}</a>
        </div></div>${lead.msg ? (lead.srcU ? `<p class="src">The chairperson’s message as published on <a class="ulink" href="${lead.srcU}">the official programme page</a>.</p>` : src(lead.src)) : `<p class="src">${bio ? "From the chair’s official IIMB profile. " : ""}Role as listed on <a class="ulink" href="${f.url}">iimb.ac.in</a>.</p>`}`, "", { wide: true }]);
    }

    /* the rest of the official programme page, verbatim (data/prog-official.js) */
    const OFF = (I.progOfficial || {})[p.id];
    if (OFF && OFF.html) out.push(["official", "From the programme page", `<div class="po">${OFF.html}</div><p class="src">As published on <a class="ulink" href="${OFF.src}">the official ${esc(p.short)} page</a> on iimb.ac.in.</p>`, "", { wide: true }]);

    if (D.profile) out.push(["profile", "Current batch profile", profileHtml(D.profile), esc(D.profile.title.replace(/^Current batch profile, (\d{4})$/, "The $1 batch, as published on the programme page.").replace(/^Batch profile, /, "Batch of ").replace(/^Batch of 2026–27$/, "The 2026–27 batch.")), { wide: true }]);

    /* Accreditation and rankings: the official graphic, then this programme's results */
    out.push(["rankings", "Accreditation and rankings", `${J.rankFigure({ caption: "Accreditation and rankings, as published on the programme pages of iimb.ac.in." })}
      <div class="pd-accr"><img src="assets/img/efmd-equis.png" width="1021" height="737" alt="EQUIS accredited (EFMD)" loading="lazy"><img src="assets/img/gnam.png" width="765" height="326" alt="Global Network for Advanced Management" loading="lazy"><p>EQUIS accredited since 2010, re-accredited in December 2021, and a member of the Global Network for Advanced Management.</p></div>`, "", { wide: true }]);

    /* In the news */
    if (M.news) out.push(["news", `${esc(p.short)} in the news`, `<ul class="pd-news" data-stagger>${M.news.map((n) => `<li><a href="${n.u}" class="pd-news-a">${n.img ? `<span class="pd-news-img"><img src="${n.img}" alt="" loading="lazy"></span>` : `<span class="pd-news-img pd-news-type"><span>${esc(p.short)}</span></span>`}<span class="pd-news-t">${esc(n.t)}</span><span class="pd-news-go">Read on iimb.ac.in ${icon("arrow-up")}</span></a></li>`).join("")}</ul><p><a class="arrow-link" href="${p.url}"><span>All ${esc(p.short)} news on the programme page</span>${icon("arrow-up")}</a></p>`, "", { wide: true }]);

    /* Student achievements */
    if (M.achievements) out.push(["achievements", "Student achievements", `<ol class="pd-ach" data-stagger>${M.achievements.map((a) => `<li>${a.u ? `<a href="${a.u}">${esc(a.t)} ${icon("arrow-up")}</a>` : `<span>${esc(a.t)}</span>`}</li>`).join("")}</ol><p><a class="arrow-link" href="https://www.iimb.ac.in/student-achievement"><span>All student achievements</span>${icon("arrow-up")}</a></p>`]);

    /* Videos and testimonials: the official films linked from the programme page */
    const V = (I.progVoices || {})[p.id] || {}, vIds = new Set((V.films || []).map((x) => x.id));
    const vids = (M.videos || []).filter((v) => !vIds.has(v.id));
    if (vids.length) out.push(["videos", "Videos", `<div class="pd-films">${vids.map((v, i) => `<figure class="pd-film${i >= 6 ? " is-more" : ""}"${i >= 6 ? " hidden" : ""}>${J.filmTile(v.id, v.t, { thumb: `assets/img/yt/${v.id}.jpg` })}<figcaption>${esc(v.t)}</figcaption></figure>`).join("")}</div>${vids.length > 6 ? `<p><button class="btn ghost" type="button" data-more-films>Show all ${vids.length} films ${icon("plus")}</button></p>` : ""}<p class="src">Official IIMB films on YouTube, as embedded on the programme page. Each loads from YouTube only when you press play.</p>`, "", { wide: true }]);

    /* Testimonials: the programme page's "Text" and "Video" tabs, in the students' own words */
    if ((V.quotes || []).length || (V.films || []).length) {
      const Q = V.quotes || [], F = V.films || [];
      const quotes = Q.length ? `<ul class="vx-quotes">${Q.map((x, i) => `<li class="vx-q${i >= 6 ? " is-more" : ""}"${i >= 6 ? " hidden" : ""}><figure>
          <blockquote><p>${esc(x.q.join(" "))}</p></blockquote>
          <figcaption>${x.img ? `<img src="${x.img}" width="88" height="88" alt="" loading="lazy">` : `<span class="mono">${J.initials(x.name)}</span>`}<span><b>${esc(x.name)}</b><span>${esc(x.who.replace(x.name, "").replace(/^[,\s]+/, "") || p.short)}</span></span></figcaption></figure>
          <button class="vx-more" type="button" hidden aria-expanded="false">Read more</button></li>`).join("")}</ul>${Q.length > 6 ? `<p><button class="btn ghost" type="button" data-more-q>Show all ${Q.length} testimonials ${icon("plus")}</button></p>` : ""}` : "";
      const films = F.length ? `<div class="pd-films vx-films">${F.map((v, i) => `<figure class="pd-film${i >= 6 ? " is-more-f" : ""}"${i >= 6 ? " hidden" : ""}>${J.filmTile(v.id, v.who, { thumb: `assets/img/yt/${v.id}.jpg` })}<figcaption>${esc(v.who)}</figcaption></figure>`).join("")}</div>${F.length > 6 ? `<p><button class="btn ghost" type="button" data-more-vf>Show all ${F.length} video testimonials ${icon("plus")}</button></p>` : ""}` : "";
      const tabs = quotes && films ? `<div class="vx-tabs" role="tablist" aria-label="Testimonials"><button role="tab" type="button" id="vx-t-text" aria-controls="vx-p-text" aria-selected="true">In writing <span>${Q.length}</span></button><button role="tab" type="button" id="vx-t-video" aria-controls="vx-p-video" aria-selected="false" tabindex="-1">On video <span>${F.length}</span></button></div>` : "";
      out.push(["voices", "Student testimonials", `${tabs}${quotes ? `<div class="vx-panel" id="vx-p-text"${tabs ? ' role="tabpanel" aria-labelledby="vx-t-text"' : ""}>${quotes}</div>` : ""}${films ? `<div class="vx-panel" id="vx-p-video"${tabs ? ' role="tabpanel" aria-labelledby="vx-t-video" hidden' : ""}>${films}</div>` : ""}<p class="src">Testimonials as published on the <a class="ulink" href="${V.src}">official ${esc(p.short)} page</a>.</p>`, "Students and alumni, in their own words.", { wide: true }]);
    }

    /* Placements */
    const C = D.careers;
    if (C && C.kind === "mba") out.push(["careers", "Placements", `${C.blocks.map((b) => `<div class="pd-place"><h3 class="h3">${esc(b.t)}</h3>${J.tiles(b.tiles)}<div class="pd-charts"><div class="pd-chart"><h4 class="pd-chart-t">${esc(b.barsNote)}</h4>${b.barsNote.includes("%") ? J.ring(b.bars.concat([["Other domains", 100 - b.bars.reduce((a, r) => a + r[1], 0)]]), { centre: `${b.bars[0][1]}%`, centreLabel: "consulting" }) : J.bars(b.bars, { pct: false })}</div>${b.recruiters ? `<div class="pd-chart"><h4 class="pd-chart-t">Top recruiters by offers</h4><ol class="recruit">${b.recruiters.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></div>` : ""}</div>${src(b.src)}</div>`).join("")}<p class="small mute">${esc(C.note)} ${C.report ? `Download the ${J.srcLink(C.report)}.` : ""}</p>`, "", { wide: true }]);
    else if (C && C.kind === "series") out.push(["careers", "Placements", `<p class="pd-p">${esc(C.intro)}</p><div class="pd-charts"><div class="pd-chart"><h3 class="pd-chart-t">Salary over the years, ₹ lakh</h3>${J.series(C.years, C.series)}</div><div class="pd-chart"><h3 class="pd-chart-t">${esc(C.people.t)}</h3><table class="pd-table"><thead><tr><th>Year</th><th>In the process</th><th>With offers</th><th>Companies</th></tr></thead><tbody>${C.years.map((y, i) => `<tr><td>${y}</td><td class="num">${C.people.v[i][0]}</td><td class="num">${C.people.v[i][1]}</td><td class="num">${C.firms.v[i]}</td></tr>`).join("")}</tbody></table></div></div><p class="small mute">${esc(C.note)}</p>${src(C.src)}`, "", { wide: true }]);
    else if (C && C.kind === "shared") out.push(["careers", "Placements", `<p class="pd-p">${esc(C.note)}</p><p><a class="arrow-link" href="${u.prog(C.link)}#careers"><span>PGP and PGPBA placement results</span>${icon("arrow")}</a></p>${src(C.report)}`]);

    /* Admission (official sub-page) */
    const elig = D.eligibility ? `<ul class="ticks">${D.eligibility.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : `<p class="pd-p">${esc(p.eligibility)}</p>`;
    const dates = D.dates || p.dates || null;
    out.push(["admissions", "Admission", `<div class="pd-adm"><div><h3 class="h4 pd-sub">Who can apply</h3>${elig}${src(D.eligibilitySrc || p.eligibilitySrc)}</div><div><h3 class="h4 pd-sub">How to apply</h3><ol class="adm-steps">${p.admissions.map((a) => `<li><span class="as-dot"></span><span>${esc(a)}</span></li>`).join("")}</ol>${dates && dates.length ? `<h3 class="h4 pd-sub">Important dates</h3><dl class="kv">${dates.map((x) => `<div><dt>${esc(x.l)}</dt><dd>${esc(x.v)}</dd></div>`).join("")}</dl>` : ""}${src(D.datesSrc || p.datesSrc)}</div></div>`, "", { wide: true }]);

    /* Programme structure (official sub-page) */
    const S = D.structure;
    if (S) out.push(["curriculum", "Programme structure", `${paras(S.intro, "pd-p")}${S.terms ? `<ol class="terms" data-stagger>${S.terms.map((t) => `<li><h3 class="term-t">${esc(t.t)}</h3>${t.items.length ? `<ul>${t.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="small mute">See the official structure page.</p>`}</li>`).join("")}</ol>` : ""}${S.blocks ? `<dl class="pd-blocks">${S.blocks.map((b) => `<div><dt class="h4">${esc(b.t)}</dt><dd>${esc(b.d)}</dd></div>`).join("")}</dl>` : ""}${S.electives ? `<h3 class="h4 pd-sub">Elective courses</h3><p>${esc(S.electives.intro)}</p><ul class="chips">${S.electives.areas.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}${src(S.src)}`, "", { wide: true }]);
    else out.push(["curriculum", "Programme structure", `<ol class="cur-list">${p.curriculum.map((c, i) => `<li><span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(c)}</span></li>`).join("")}</ol>`]);

    /* Exchange / immersion (official sub-pages) */
    const Gl = D.global;
    if (Gl) out.push(["global", p.id === "epgp" ? "International immersion" : "Student exchange", `<div class="pd-media"><figure class="pd-fig" data-plate="up"><span class="plate">${J.img(Gl.img, { want: 1600, sizes: "(min-width: 1000px) 45vw, 100vw" })}</span><figcaption class="caption">${J.credit(Gl.img)}</figcaption></figure><div><p class="pd-p">${esc(Gl.intro)}</p>${Gl.items.length ? `<dl class="pd-blocks">${Gl.items.map((b) => `<div><dt class="h4">${esc(b.t)}</dt><dd>${esc(b.d)}</dd></div>`).join("")}</dl>` : ""}${src(Gl.src)}</div></div>`, "", { wide: true }]);

    /* Fees, aid and scholarships (official sub-page) */
    const F = D.fees;
    if (F || p.fee || p.aid) out.push(["fees", "Financial aid and scholarships", `${F && F.rows ? `<table class="pd-table pd-fees"><caption class="pd-chart-t">Programme expenses</caption><tbody>${F.rows.map(([l, v]) => `<tr><th scope="row">${esc(l)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>` : p.fee ? `<p class="pd-p">${esc(p.fee)}</p>` : ""}${F && F.notes ? F.notes.map((n) => `<p class="small mute">${esc(n)}</p>`).join("") : ""}${(F && F.aid) || p.aid ? `<h3 class="h4 pd-sub">Financial aid</h3><p>${esc((F && F.aid) || p.aid)}</p>` : ""}${F && F.scholarships ? `<h3 class="h4 pd-sub">Scholarships</h3><dl class="pd-blocks pd-blocks-2">${F.scholarships.map(([t, d]) => `<div><dt class="h4">${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>` : ""}${src((F && F.src) || p.feeSrc)}`]);

    if (D.upcoming) out.push(["upcoming", "Upcoming programmes", `<table class="pd-table"><thead><tr><th>Programme</th><th>Starts</th><th>Duration</th></tr></thead><tbody>${D.upcoming.rows.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</tbody></table>${src(D.upcoming.src)}`, "", { wide: true }]);

    if (D.faq) out.push(["faq", "FAQs", `<div class="faq">${D.faq.map(([q, a], i) => `<div class="faq-i"><h3 class="faq-q"><button type="button" aria-expanded="false" aria-controls="pfaq-a${i}" id="pfaq-q${i}" data-faq-q><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button></h3><div class="faq-a" id="pfaq-a${i}" role="region" aria-labelledby="pfaq-q${i}"><div><p>${esc(a)}</p></div></div></div>`).join("")}</div>${src(D.faqSrc)}`]);

    const OFD = ((I.progOfficial || {})[p.id] || {}).disability;
    if (OFD || M.disability) out.push(["disability", "Disability policy statement", OFD ? `<div class="po">${OFD}</div>` : paras(M.disability, "pd-p"), "As stated on the programme page."]);
    return out;
  }

  function render() {
    const p = J.prog(J.param("id")) || J.prog("pgp");
    const D = (I.progDetail || {})[p.id] || {}, M = (I.progMedia || {})[p.id] || {};
    document.title = `${p.name} (${p.short}) — IIM Bangalore`;
    $("[data-crumb]").textContent = p.short;
    $("[data-code]").textContent = p.short;
    const codeLen = p.short.replace(/\s/g, "").length;
    $("[data-code]").classList.toggle("c-m", codeLen >= 5 && codeLen <= 6);
    $("[data-code]").classList.toggle("c-l", codeLen >= 7);
    $("[data-title]").classList.toggle("t-long", p.name.length > 40);
    $("[data-title]").textContent = p.name;
    $("[data-degree]").textContent = p.degree;
    $("[data-cta]").innerHTML = `<a class="btn btn-light" href="${J.admPage(p.id)}">${esc(p.short)} admissions${icon("arrow")}</a><a class="arrow-link" href="admissions.html"><span>All admissions</span>${icon("arrow")}</a>`;
    const hero = D.hero && J.photo(D.hero) ? D.hero : p.img;
    $("[data-plate-hero]").innerHTML = `${J.img(hero, { lazy: false, want: 2400, sizes: "(min-width: 1000px) 60vw, 100vw" })}<figcaption class="caption">${J.credit(hero)}</figcaption>`;
    const base = [["Duration", p.duration], ["Format", p.format], ["Degree", p.degree], ["Work experience", p.experience === "—" ? "Not applicable" : p.experience]];
    $("[data-facts]").innerHTML = `${D.facts ? `<div class="pf-stats">${J.tiles(D.facts)}</div>` : ""}<div class="pf-kv">${base.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</div>`;

    const secs = sections(p, D, M);
    $("[data-content]").innerHTML = secs.map(([id, t, html, dek, o = {}]) => `<section class="section pd-sec${o.wide ? " pd-wide" : ""}" id="${id}" aria-labelledby="${id}-h"><div class="wrap pd-in">${head(t, dek).replace("<h2 ", `<h2 id="${id}-h" `)}<div class="pd-body">${html}</div></div></section>`).join("");

    const chair = (D.chair && J.fac(D.chair.id)) || (p.chair && J.fac(p.chair));
    const contacts = D.contact || (p.contact ? [["Contact", p.contact, ""]] : []);
    $("[data-cta-band]").innerHTML = `<div class="pd-cta-text"><h2 class="h1" id="apply-h" data-split>Ready to apply to the ${esc(p.short)}?</h2><p class="dek">The ${esc(p.short)} admissions page has who can apply, the selection process and the dates; applications go through IIMB’s online application.</p><div class="pd-cta-acts"><a class="btn btn-light" href="${J.admPage(p.id)}">${esc(p.short)} admissions${icon("arrow")}</a>${I.admissions && I.admissions.progs[p.id] ? `<a class="arrow-link" href="${I.admissions.apply}"><span>Online application (official)</span>${icon("arrow-up")}</a>` : ""}<a class="arrow-link" href="admissions.html"><span>All admissions</span>${icon("arrow")}</a>${p.calendar ? `<a class="arrow-link" href="${p.calendar}"><span>Programme calendar (PDF)</span>${icon("arrow-up")}</a>` : ""}</div></div>
      <div class="pd-cta-who">${chair ? `<a class="pd-cta-person" href="${u.person(chair.id)}">${J.face(chair.id, { cls: "cc-face" })}<span><span class="small">Programme chair</span><br><span class="h4">${esc(chair.name)}</span></span></a>` : ""}<dl class="pd-contacts">${contacts.map(([l, mail, tel]) => `<div><dt>${esc(l)}</dt><dd><a href="mailto:${esc(mail)}">${esc(mail)}</a>${tel ? `<br><span>${esc(tel)}</span>` : ""}</dd></div>`).join("")}</dl></div>`;

    const rel = I.programmes.filter((x) => x.id !== p.id && x.level === p.level).concat(I.programmes.filter((x) => x.id !== p.id && x.level !== p.level)).slice(0, 4);
    $("[data-related]").innerHTML = rel.map((x) => `<li><a class="rel" href="${u.prog(x.id)}"><span class="rel-img">${J.img(x.img, { want: 800, sizes: "(min-width: 900px) 25vw, 50vw", alt: "" })}</span><span class="rel-code">${esc(x.short)}</span><span class="h4 rel-name">${esc(x.name)}</span><span class="small mute">${esc(x.duration)} · ${esc(x.format)}</span></a></li>`).join("");

    $$("[data-faq-q]").forEach((b) => b.addEventListener("click", () => { const i = b.closest(".faq-i"), open = !i.classList.contains("open"); i.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); }));
    $("[data-pager]").innerHTML = pager(p);
    /* Programme details and Admissions kept apart, as on iimb.ac.in: the official sub-pages come from the Programmes
       menu panel (tools/menus.py), so the bar and the menu never disagree */
    const subp = J.$$("#dd-programmes [data-dd-sub]").find((a) => a.getAttribute("href").endsWith("=" + p.id));
    const pages = subp ? J.$$(`#${subp.dataset.ddSub} li a`).slice(1) : [];
    const link = (t, h, x) => `<li><a href="${esc(h)}"${x ? ' class="ext"' : ""}>${esc(t)}</a></li>`;
    $("[data-pd-pages]").innerHTML = `${pages.length ? `<div class="pdp-grp"><p class="pdp-h">Programme details</p><ul>${pages.map((a) => link(a.textContent.replace(" (official site)", "").trim(), a.getAttribute("href"), a.classList.contains("ext"))).join("")}</ul></div>` : ""}
      <div class="pdp-grp pdp-adm"><p class="pdp-h">Admissions</p><ul>${link(`${p.short} admissions 2027`, J.admPage(p.id), /^https?:/.test(J.admPage(p.id)))}${link("Who can apply and how", "#admissions")}${link("Admissions calendar", "admissions.html#dates")}${link("All admissions", "admissions.html")}</ul></div>`;
    $("[data-pager-top]").innerHTML = `<a href="programmes.html#degrees" class="pgt-all">All programmes</a><span class="pgt-sep" aria-hidden="true">·</span>${(() => { const all = I.programmes, i = all.findIndex((x) => x.id === p.id), n = all[(i + 1) % all.length]; return `<a href="${u.prog(n.id)}" class="pgt-next">Next: ${esc(n.short)} ${icon("arrow")}</a>`; })()}`;
    const tabs = $$(".vx-tabs [role=tab]");
    const pick = (t) => { tabs.forEach((b) => { const on = b === t; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; $("#" + b.getAttribute("aria-controls")).hidden = !on; }); if (window.ScrollTrigger) ScrollTrigger.refresh(); };
    tabs.forEach((b, i) => { b.addEventListener("click", () => pick(b)); b.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; pick(n); n.focus(); } }); });
    const clampAll = () => $$(".vx-q:not([hidden])").forEach((li) => { const q = $("blockquote p", li), btn = $(".vx-more", li); if (li.classList.contains("open")) return; btn.hidden = q.scrollHeight <= q.clientHeight + 2; });
    $$(".vx-more").forEach((btn) => btn.addEventListener("click", () => { const li = btn.closest(".vx-q"), open = !li.classList.contains("open"); li.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Show less" : "Read more"; if (window.ScrollTrigger) ScrollTrigger.refresh(); }));
    requestAnimationFrame(clampAll);
    const mq = $("[data-more-q]"); if (mq) mq.addEventListener("click", () => { $$(".vx-q.is-more").forEach((f) => (f.hidden = false)); mq.remove(); requestAnimationFrame(clampAll); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    const mv = $("[data-more-vf]"); if (mv) mv.addEventListener("click", () => { $$(".pd-film.is-more-f").forEach((f) => (f.hidden = false)); mv.remove(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    const more = $("[data-more-films]");
    if (more) more.addEventListener("click", () => { $$(".pd-film.is-more").forEach((f) => (f.hidden = false)); more.remove(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    const SHORT = { overview: "Overview", chair: "Chairperson", official: "From the programme page", profile: "Batch profile", rankings: "Accreditation and rankings", news: "In the news", achievements: "Student achievements", videos: "Videos", voices: "Testimonials", careers: "Placements", admissions: "Admission", curriculum: "Programme structure", global: p.id === "epgp" ? "International immersion" : "Student exchange", fees: "Fees and aid", upcoming: "Upcoming programmes", faq: "FAQs", disability: "Disability policy" };
    J.hangIndex(secs.map(([id]) => ({ id, t: SHORT[id] || id })).concat([{ id: "apply", t: "Contact and apply" }, { id: "more-progs", t: "Other programmes" }]), { label: `${p.short} · on this page`, after: ".pd-facts-sec" });
  }

  function intro(delay) {
    const g = J.gsap; if (!g) return;
    const tl = g.timeline({ delay, defaults: { ease: J.ease } });
    tl.fromTo(".site-header", { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
      .fromTo(".prog-panel", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" }, 0)
      .add(J.plateIn($(".prog-plate"), { from: "right", dur: 1.4 }), 0.2)
      .fromTo(".prog-code", { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.3 }, 0.6)
      .add(J.linesIn($(".prog-title"), { stagger: 0.07 }), 0.75)
      .fromTo(".prog-degree, .prog-cta, .crumbs", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.0)
      .fromTo(".pf-kv > div", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06 }, 1.1);
    g.to(".prog-plate img", { yPercent: 8, scale: 1.06, ease: "none", scrollTrigger: { trigger: ".prog-hero", start: "top top", end: "bottom top", scrub: true } });
    g.to(".prog-code", { yPercent: -35, autoAlpha: 0.35, ease: "none", scrollTrigger: { trigger: ".prog-hero", start: "top top", end: "bottom top", scrub: true } });
    J.batchIn(".pd-cards li, .terms > li, .pd-chart, .pd-film:not([hidden]), .vx-q:not([hidden])", { dur: 0.9 });
    J.rankFigIn();
    const pdc = $(".pdc");
    if (pdc) {
      g.fromTo(".pdc-photo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: pdc, start: "top 80%", once: true } });
      g.fromTo(".pdc-photo img", { scale: 1.15 }, { scale: 1, duration: 1.8, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: pdc, start: "top 80%", once: true } });
      g.fromTo(".pdc-text > *", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: J.ease, stagger: 0.08, delay: 0.35, clearProps: "transform", scrollTrigger: { trigger: pdc, start: "top 80%", once: true } });
    }
    g.fromTo(".pg-step, .pg-all", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, stagger: 0.08, clearProps: "transform", scrollTrigger: { trigger: ".pg", start: "top 88%", once: true } });
    g.fromTo(".adm-steps li", { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, stagger: 0.12, duration: 0.8, ease: J.ease, scrollTrigger: { trigger: ".adm-steps", start: "top 85%", once: true } });
  }
  J.page(render, intro);
})();
