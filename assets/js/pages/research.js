/* Research — research-focused redesign (29 Nov 2026).
   A research portal rather than a magazine: a search-first hero with the latest working paper and key figures, five
   themes as cards (counts + newest paper), the newest papers with their IIMB authors, the publication index with
   filters (type, theme, year) and copy-ready citations, the theme chart, a research calendar (seminars, workshops,
   conferences), centres of excellence, research news, the disciplines map and resources for researchers.
   Content: IIMB.publications, IIMB.themes, IIMB.faculty, IIMB.events, IIMB.centres, IIMB.news. Theme links are derived. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const WP = I.publications.workingPapers, JA = I.publications.journalArticles, SER = I.publications.wpSeries || {};
  const state = { tab: "wp", q: "", theme: "all", year: "all", all: false };
  const short = (t) => t.split(",")[0];
  const byNewest = [...WP].sort((a, b) => b.no - a.no);
  /* IIMB faculty named in an author line */
  const authorsOf = (line) => I.faculty.filter((f) => line.includes(f.name));
  const cite = (p) => p.kind === "wp"
    ? `${p.by} (${p.y}). ${p.t}. IIMB Working Paper No. ${p.no}. Indian Institute of Management Bangalore. ${p.u}`
    : `${p.by}. ${p.t}. Journal article listed by the Indian Institute of Management Bangalore. ${p.u}`;

  function render() {
    /* hero: latest paper, quick searches, figures */
    const L = byNewest[0];
    const la = authorsOf(L.authors);
    $("[data-rx-latest]").innerHTML = `<p class="rx-latest-n num">WP ${L.no} · ${L.year}</p>
      <h2 class="rx-latest-t"><a href="${L.url}">${esc(L.title)}</a></h2>
      <p class="rx-latest-by">${esc(L.authors)}</p>
      ${la.length ? `<div class="rx-faces">${la.map((f) => `<a href="${u.person(f.id)}" title="${esc(f.name)}">${J.face(f.id, { cls: "rx-face" })}</a>`).join("")}</div>` : ""}
      <a class="rx-latest-go" href="${L.url}"><span>Read on iimb.ac.in</span>${icon("arrow-up")}</a>`;
    const tries = ["inflation", "caste", "language model", "credit", "health"].filter((k) => WP.some((p) => p.title.toLowerCase().includes(k)));
    $("[data-rx-try]").innerHTML = tries.length ? `Try: ${tries.map((k) => `<button type="button" class="rx-try-b" data-try="${esc(k)}">${esc(k)}</button>`).join(" ")}` : "";
    const upcoming = I.events.filter((e) => /Seminar|Workshop|Conference/.test(e.kind) && (e.end || e.start) >= J.today);
    $("[data-rx-figs]").innerHTML = [
      ["743", "working papers published through SSRN by IIMB scholars", SER.source],
      [String(I.faculty.length), `faculty members across ${new Set(I.faculty.flatMap((f) => f.areas)).size} academic areas`, "faculty.html"],
      [String(I.centres.length), "centres and initiatives", "centres.html"],
      [String(upcoming.length), "research seminars, workshops and conferences ahead", "#calendar"],
    ].map(([v, l, h]) => `<div class="rx-fig"><dt class="num" data-count>${v}</dt><dd>${h ? `<a href="${h}">${esc(l)}</a>` : esc(l)}</dd></div>`).join("");

    /* themes as cards */
    $("[data-rx-themes]").innerHTML = I.themes.map((th, i) => {
      const papers = [...WP, ...JA.map((p) => ({ ...p, authors: p.by }))].filter((p) => J.themesOf(p.title).includes(th.id));
      const newest = byNewest.find((p) => J.themesOf(p.title).includes(th.id));
      const fac = J.facultyInTheme(th).length;
      const stories = I.news.filter((n) => J.themesOf(n.title + " " + (n.standfirst || "")).includes(th.id)).length;
      return `<li class="rx-theme t${i}"><a class="rx-theme-a" href="${u.theme(th.id)}">
        <span class="rx-theme-n num">${String(i + 1).padStart(2, "0")}</span>
        <span class="rx-theme-t">${esc(th.t)}</span>
        <span class="rx-theme-d">${esc(th.d)}</span>
        <span class="rx-theme-s"><span><b class="num">${papers.length}</b> papers</span><span><b class="num">${fac}</b> faculty</span><span><b class="num">${stories}</b> stories</span></span>
        ${newest ? `<span class="rx-theme-p"><span class="rx-theme-pk">Newest paper</span>${esc(newest.title)}</span>` : ""}
        <span class="rx-theme-kw">${th.kw.slice(0, 4).map((k) => `<span>${esc(k)}</span>`).join("")}</span>
        <span class="rx-theme-go">${icon("arrow")}</span></a></li>`;
    }).join("");

    /* newest papers with their IIMB authors */
    $("[data-rx-new]").innerHTML = byNewest.slice(0, 3).map((p, i) => {
      const fs = authorsOf(p.authors);
      return `<article class="rx-paper${i === 0 ? " lead" : ""}">
        <p class="rx-paper-n num">WP ${p.no} <span>· ${p.year}</span></p>
        <h3 class="rx-paper-t"><a href="${p.url}">${esc(p.title)}</a></h3>
        <p class="rx-paper-by">${esc(p.authors)}</p>
        <p class="rx-paper-th">${J.themesOf(p.title).map((t) => `<a class="tag" href="${u.theme(t)}">${esc(short(J.theme(t).t))}</a>`).join(" ")}</p>
        ${fs.length ? `<ul class="rx-people">${fs.map((f) => `<li><a class="rx-person" href="${u.person(f.id)}">${J.face(f.id, { cls: "rx-face" })}<span><span class="rx-person-n">${esc(f.name)}</span><span class="rx-person-r">${esc(f.title)} · ${esc(f.areas[0] || "")}</span></span></a></li>`).join("")}</ul>` : ""}
      </article>`;
    }).join("");

    /* publication index */
    $("[data-n-wp]").textContent = WP.length; $("[data-n-ja]").textContent = JA.length;
    $("[data-idx-themes]").innerHTML = [{ id: "all", t: "All themes" }, ...I.themes].map((t) => `<button type="button" class="chip" aria-pressed="${t.id === "all"}" data-idx-theme="${t.id}">${esc(t.id === "all" ? t.t : short(t.t))}</button>`).join("");
    const years = [...new Set(WP.map((p) => p.year))].sort((a, b) => b - a);
    $("[data-idx-years]").innerHTML = ["all", ...years].map((y) => `<button type="button" class="chip" aria-pressed="${y === "all"}" data-idx-year="${y}">${y === "all" ? "All years" : y}</button>`).join("");
    $("[data-rx-ssrn]").innerHTML = `${esc(SER.text || "")} ${SER.ssrn ? `<a class="ulink" href="${SER.ssrn}">The full series on SSRN</a>.` : ""}`;
    drawPubs(false);
    $$("[data-tab]").forEach((b) => b.addEventListener("click", () => { state.tab = b.dataset.tab; $$("[data-tab]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); $("[data-year-set]").hidden = state.tab !== "wp"; moveInk(); drawPubs(); }));
    $("[data-idx-q]").addEventListener("input", (e) => { state.q = e.target.value; drawPubs(); });
    $$("[data-idx-theme]").forEach((b) => b.addEventListener("click", () => { state.theme = b.dataset.idxTheme; $$("[data-idx-theme]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawPubs(); }));
    $$("[data-idx-year]").forEach((b) => b.addEventListener("click", () => { state.year = b.dataset.idxYear; $$("[data-idx-year]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawPubs(); }));
    $("[data-idx-clear]").addEventListener("click", () => { state.q = ""; state.theme = "all"; state.year = "all"; $("[data-idx-q]").value = ""; $$("[data-idx-theme]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.idxTheme === "all"))); $$("[data-idx-year]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.idxYear === "all"))); drawPubs(); });
    $("[data-pubs]").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cite]"); if (!b) return;
      const txt = b.dataset.cite, done = () => { const s = J.$("span", b); s.textContent = "Copied"; b.classList.add("ok"); setTimeout(() => { s.textContent = "Cite"; b.classList.remove("ok"); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => prompt("Copy this reference:", txt));
      else prompt("Copy this reference:", txt);
    });
    requestAnimationFrame(moveInk);

    /* hero search and quick searches drive the index */
    const go = (q) => { state.q = q; $("[data-idx-q]").value = q; if (state.tab !== "wp" && !q) return; drawPubs(); J.scrollTo("#papers", -90); };
    $("[data-rx-search]").addEventListener("submit", (e) => { e.preventDefault(); go($("#rx-q").value.trim()); });
    $$("[data-try]").forEach((b) => b.addEventListener("click", () => { $("#rx-q").value = b.dataset.try; go(b.dataset.try); }));

    /* chart: papers per theme (derived), one hue, neutral for "none" */
    const counts = I.themes.map((th) => ({ id: th.id, t: th.t, n: WP.filter((p) => J.themesOf(p.title).includes(th.id)), none: false }));
    const none = WP.filter((p) => !J.themesOf(p.title).length);
    counts.sort((a, b) => b.n.length - a.n.length);
    counts.push({ id: "none", t: "Matches no theme keyword", n: none, none: true });
    const max = Math.max(...counts.map((c) => c.n.length));
    const lo = Math.min(...WP.map((p) => p.no)), hi = Math.max(...WP.map((p) => p.no));
    $("[data-viz-note]").textContent = `Working papers ${lo} to ${hi} (${WP.length} papers), counted by theme. A paper can sit in more than one theme; ${none.length} match none of the keywords and are shown in grey.`;
    const yc = {}; WP.forEach((p) => (yc[p.year] = (yc[p.year] || 0) + 1));
    const ymax = Math.max(...Object.values(yc));
    $("[data-years]").innerHTML = Object.entries(yc).sort().map(([y, n]) => `<div class="rx-yr"><span class="rx-yr-bar" style="--h:${(n / ymax) * 100}%"><b class="num">${n}</b></span><span class="rx-yr-l num">${y}</span></div>`).join("");
    const bars = $("[data-bars]");
    bars.setAttribute("aria-label", "Bar chart: " + counts.map((c) => `${c.t}, ${c.n.length} papers`).join("; "));
    bars.innerHTML = `<ol class="vbars">${counts.map((c) => `<li class="bar-row${c.none ? " none" : ""}" tabindex="0" data-bar="${c.id}">
        <span class="bar-l">${esc(c.t)}</span>
        <span class="bar-track"><span class="vbar" style="--w:${(c.n.length / max) * 100}%"></span><span class="bar-v num">${c.n.length}</span></span>
        <span class="bar-tip" role="tooltip"><b>${c.n.length} papers</b>${c.n.slice(0, 3).map((p) => `<span>WP ${p.no}: ${esc(p.title)}</span>`).join("")}${c.n.length > 3 ? `<span class="mute">and ${c.n.length - 3} more</span>` : ""}</span>
      </li>`).join("")}</ol>
      <details class="viz-table"><summary>View as a table</summary><table><thead><tr><th scope="col">Theme</th><th scope="col">Papers</th></tr></thead><tbody>${counts.map((c) => `<tr><th scope="row">${esc(c.t)}</th><td>${c.n.length}</td></tr>`).join("")}</tbody></table></details>`;

    /* research calendar: upcoming first, then recent */
    const rk = I.events.filter((e) => /Seminar|Workshop|Conference/.test(e.kind));
    const up = rk.filter((e) => (e.end || e.start) >= J.today).sort((a, b) => a.start.localeCompare(b.start));
    const past = rk.filter((e) => (e.end || e.start) < J.today).sort((a, b) => b.start.localeCompare(a.start)).slice(0, 2);
    const day = (iso) => +iso.slice(8), mon = (iso) => J.months[+iso.slice(5, 7) - 1].slice(0, 3);
    $("[data-rx-cal]").innerHTML = [...up, ...past].map((e) => { const isPast = (e.end || e.start) < J.today; return `<li class="rx-ev${isPast ? " past" : ""}"><a href="${u.story(e.id)}">
      <span class="rx-ev-d"><span class="num">${day(e.start)}</span><span>${mon(e.start)} ${e.start.slice(0, 4)}</span></span>
      <span class="rx-ev-b"><span class="rx-ev-k">${esc(e.kind)}${isPast ? " · Held" : ""}${e.end && e.end !== e.start ? ` · until ${day(e.end)} ${mon(e.end)}` : ""}</span><span class="rx-ev-t">${esc(e.title)}</span><span class="rx-ev-h">${esc(e.host || "")}</span></span>
      <span class="rx-ev-go">${icon("arrow")}</span></a></li>`; }).join("");

    /* centres */
    $("[data-rx-centres]").innerHTML = I.centres.map((c) => `<li><a class="rx-centre" href="${u.centre(c.id)}">
      <span class="rx-centre-a">${esc(c.abbr)}</span><span class="rx-centre-n">${esc(c.name)}</span>
      <span class="rx-centre-m">${esc(c.kind || "")}${c.since ? ` · since ${esc(c.since)}` : ""}</span>
      <span class="rx-centre-go">${icon("arrow")}</span></a></li>`).join("");

    /* research in the news: real stories from Research and Centres */
    const ids = ["new-case-study-gujarat-india-water-lessons-world", "cdpg-annual-policy-conclave-2026", "doctoral-student-research-paper-award-2026", "mijsc-9th-foundation-day"];
    const fs = ids.map(J.story).filter(Boolean);
    $("[data-features]").innerHTML = fs.map((n, i) => `<article class="feat feat-${i}">
      <a class="feat-plate plate" href="${u.story(n.id)}" data-plate="${i % 2 ? "right" : "left"}" tabindex="-1" aria-hidden="true">${J.newsImg(n)}</a>
      <div class="feat-text">
        <p class="meta mute">${esc(n.category)} · ${J.date(n.date)}</p>
        <h3 class="${i === 0 ? "h2" : "h3"}"><a class="draw" href="${u.story(n.id)}">${esc(n.title)}</a></h3>
        ${n.standfirst ? `<p class="${i === 0 ? "dek" : "small"}">${esc(n.standfirst)}</p>` : ""}
        <p class="feat-tags">${J.themesOf(n.title + " " + (n.standfirst || "")).map((t) => `<a class="tag" href="${u.theme(t)}">${esc(short(J.theme(t).t))}</a>`).join(" ")}</p>
      </div></article>`).join("");

    /* disciplines map */
    const areas = [...new Set(I.faculty.flatMap((f) => f.areas))].sort();
    const centresBy = (tid) => I.centres.filter((c) => (I.centreThemes[c.id] || []).includes(tid));
    $("[data-map]").innerHTML = `<ol class="map-themes">${I.themes.map((th) => `<li><button type="button" class="map-theme" data-mt="${th.id}" aria-pressed="false">${esc(th.t)}</button></li>`).join("")}</ol>
      <div class="map-col"><h3 class="meta">Academic areas</h3><ul class="map-nodes">${areas.map((a) => `<li><a class="map-node" href="faculty.html?area=${J.slug(a)}" data-area="${esc(a)}">${esc(a)}</a></li>`).join("")}</ul></div>
      <div class="map-col"><h3 class="meta">Centres and initiatives</h3><ul class="map-nodes">${I.centres.map((c) => `<li><a class="map-node" href="${u.centre(c.id)}" data-centre="${c.id}">${esc(c.abbr)}<span class="sr"> ${esc(c.name)}</span></a></li>`).join("")}</ul></div>`;
    const light = (tid) => {
      const th = J.theme(tid), cs = tid ? centresBy(tid).map((c) => c.id) : [];
      $$("[data-mt]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mt === tid)));
      $$("[data-area]").forEach((n) => n.classList.toggle("lit", !!th && th.areas.includes(n.dataset.area)));
      $$("[data-centre]").forEach((n) => n.classList.toggle("lit", cs.includes(n.dataset.centre)));
      $("[data-map]").classList.toggle("has-lit", !!tid);
    };
    $$("[data-mt]").forEach((b) => { b.addEventListener("mouseenter", () => light(b.dataset.mt)); b.addEventListener("focus", () => light(b.dataset.mt)); b.addEventListener("click", () => light(b.dataset.mt)); });
    $("[data-map]").addEventListener("mouseleave", () => light(null));

    /* resources for researchers (official pages, most rebuilt on this site) */
    const res = [
      ["Working papers on SSRN", "The IIMB series in the Management Research Network at SSRN, joined in July 2012.", SER.ssrn || SER.source],
      ["Research & Publications Office", "Seminars, the summer and winter Research Methodology Workshops, and journal articles.", "page.html?id=iimb-research"],
      ["Library databases", "Databases A to Z from the IIMB library, with dataset access for researchers.", "page.html?id=lib-database-a-z"],
      ["Doctoral programme", "The full-time PhD, with specialisations from Decision Sciences to Strategy.", u.prog("phd")],
      ["Faculty directory", "Search all 109 faculty by name, area or research interest.", "faculty.html"],
      ["Publications and reports", "Annual reports, impact reports, faculty books and the IIMB Digest.", "page.html?id=publications"],
    ];
    $("[data-rx-res]").innerHTML = res.map(([k, d, h], i) => `<li><a class="rx-res-c" href="${h}"><span class="rx-res-n num">${String(i + 1).padStart(2, "0")}</span><span class="rx-res-k">${esc(k)}</span><span class="rx-res-d">${esc(d)}</span><span class="rx-res-go">${icon("arrow")}</span></a></li>`).join("");

    J.hangIndex([["themes", "Themes"], ["new", "New papers"], ["papers", "Publication index"], ["trends", "Trends"], ["calendar", "Research calendar"], ["centres", "Centres"], ["stories", "In the news"], ["map", "Disciplines"], ["resources", "For researchers"]].map(([id, t]) => ({ id, t })), { label: "Research · on this page", after: ".rx-hero" });
  }

  function moveInk() {
    const sel = $("[data-tab][aria-selected=true]"), ink = $("[data-ink]");
    if (!sel || !ink) return;
    ink.style.transform = `translateX(${sel.offsetLeft}px)`; ink.style.width = sel.offsetWidth + "px";
  }

  function drawPubs(anim = true) {
    const q = state.q.toLowerCase().trim();
    const src = state.tab === "wp"
      ? WP.map((p) => ({ kind: "wp", k: "wp" + p.no, no: p.no, n: `WP ${p.no}`, t: p.title, by: p.authors, y: p.year, u: p.url }))
      : JA.map((p, i) => ({ kind: "ja", k: "ja" + i, n: "Article", t: p.title, by: p.by, y: "", u: p.url }));
    const list = src.filter((p) => (!q || (p.t + " " + p.by).toLowerCase().includes(q)) && (state.theme === "all" || J.themesOf(p.t).includes(state.theme)) && (state.tab !== "wp" || state.year === "all" || String(p.y) === state.year));
    const filtered = q || state.theme !== "all" || (state.tab === "wp" && state.year !== "all");
    const box = $("[data-pubs]");
    const shown = state.all || filtered ? list : list.slice(0, 12);
    const doit = () => {
      box.innerHTML = list.length ? shown.map((p) => `<li class="pub" data-key="${p.k}">
        <span class="pub-n num">${p.n}${p.y ? `<span>${p.y}</span>` : ""}</span>
        <div class="pub-b">
          <a class="pub-t" href="${p.u}" data-no-i18n>${q ? J.mark(p.t, q) : esc(p.t)}</a>
          <span class="pub-by" data-no-i18n>${q ? J.mark(p.by, q) : esc(p.by)}</span>
          <span class="pub-th">${J.themesOf(p.t).map((t) => `<span class="tag">${esc(short(J.theme(t).t))}</span>`).join("")}</span>
        </div>
        <div class="pub-acts"><button type="button" class="pub-cite" data-cite="${esc(cite(p))}" aria-label="Copy a reference for: ${esc(p.t)}">${icon("plus")}<span>Cite</span></button><a class="pub-open" href="${p.u}" aria-label="Open on iimb.ac.in: ${esc(p.t)}">${icon("arrow-up")}</a></div>
      </li>`).join("")
        : `<li class="empty"><p class="h3">No publication matches.</p><p>Clear the search or choose “All themes”.</p></li>`;
      if (shown.length < list.length) box.insertAdjacentHTML("beforeend", `<li class="pub-more"><button class="btn ghost" type="button" data-more>Show all ${list.length}${icon("plus")}</button></li>`);
      const more = box.querySelector("[data-more]"); if (more) more.addEventListener("click", () => { state.all = true; drawPubs(); });
    };
    anim ? J.flip(box, doit) : doit();
    $("[data-idx-count]").innerHTML = `Showing <b class="num">${shown.length}</b> of ${src.length} ${state.tab === "wp" ? "working papers" : "journal articles"}`;
    $("[data-idx-clear]").hidden = !filtered;
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    g.fromTo(".rx-grid-bg", { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 2, ease: "expo.out", delay });
    g.fromTo(".rx-fig", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: J.ease, delay: delay + 0.5, clearProps: "transform" });
    J.batchIn(".rx-theme");
    J.batchIn(".rx-paper");
    J.batchIn(".rx-ev");
    J.batchIn(".rx-centre-grid li");
    J.batchIn(".rx-res-grid li");
    g.fromTo(".vbar", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-bars]", start: "top 80%", once: true } });
    g.fromTo(".bar-v", { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.08, delay: 0.5, scrollTrigger: { trigger: "[data-bars]", start: "top 80%", once: true } });
    g.fromTo(".rx-yr-bar", { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "[data-years]", start: "top 85%", once: true } });
    g.utils.toArray(".feat-plate img").forEach((im) => g.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: im.closest(".feat"), start: "top bottom", end: "bottom top", scrub: true } }));
  }
  J.page(render, intro);
})();
