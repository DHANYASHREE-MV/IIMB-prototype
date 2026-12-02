/* Research — 30 Nov 2026: the top half redesigned after Stanford GSB Insights, HBS Working Knowledge and Columbia
   Business School research: a magazine cover (lead story, two more, the newest working paper), a sticky topic bar
   that filters one research feed (papers, journal articles, research news), big figures, a faculty film and an
   editorial theme index. Below it, from the 29 Nov design: 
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
    /* ---- 30 Nov 2026 redesign, after Stanford GSB Insights, HBS Working Knowledge and Columbia's research pages ---- */
    const COVER = ["new-case-study-gujarat-india-water-lessons-world", "doctoral-student-research-paper-award-2026", "cpp-host-xxi-conference-2026", "node-9520"].map(J.story).filter(Boolean);
    const RESEARCH_NEWS = I.news.filter((n) => /^(Research|Faculty|Centres)$/.test(n.category)).sort((a, b) => b.date.localeCompare(a.date));
    const themesOfStory = (n) => J.themesOf(n.title + " " + (n.standfirst || ""));

    /* cover: one lead story, two more, and the newest working paper */
    const L = byNewest[0], la = authorsOf(L.authors);
    const [lead, ...rest] = COVER;
    const kick = (n) => `<span class="rx3-k">${esc(n.category === "Research" ? "Research" : n.category === "Centres" ? "Centres" : "Faculty")}</span><span class="rx3-d">${J.date(n.date)}</span>`;
    $("[data-rx-front]").innerHTML = `${lead ? `<article class="rx3-lead">
        <a class="rx3-lead-img" href="${u.story(lead.id)}" tabindex="-1" aria-hidden="true">${J.newsImg(lead)}</a>
        <div class="rx3-lead-txt"><p class="rx3-meta">${kick(lead)}</p>
          <h2 class="rx3-lead-t"><a href="${u.story(lead.id)}">${esc(lead.title)}</a></h2>
          ${lead.standfirst ? `<p class="rx3-lead-d">${esc(lead.standfirst)}</p>` : ""}
          <a class="arrow-link" href="${u.story(lead.id)}"><span>Read the story</span>${icon("arrow")}</a></div></article>` : ""}
      <div class="rx3-side">
        ${rest.slice(0, 2).map((n) => `<article class="rx3-s"><a class="rx3-s-img" href="${u.story(n.id)}" tabindex="-1" aria-hidden="true">${J.newsImg(n)}</a><div><p class="rx3-meta">${kick(n)}</p><h3 class="rx3-s-t"><a href="${u.story(n.id)}">${esc(n.title)}</a></h3></div></article>`).join("")}
        <article class="rx3-wp"><p class="rx3-meta"><span class="rx3-k"><span class="rx-live" aria-hidden="true"></span>Latest working paper</span><span class="rx3-d num">WP ${L.no} · ${L.year}</span></p>
          <h3 class="rx3-wp-t"><a href="${L.url}">${esc(L.title)}</a></h3>
          <p class="rx3-wp-by">${esc(L.authors)}</p>
          ${la.length ? `<div class="rx-faces">${la.map((f) => `<a href="${u.person(f.id)}" title="${esc(f.name)}">${J.face(f.id, { cls: "rx-face" })}</a>`).join("")}</div>` : ""}</article>
      </div>`;

    /* the research feed: working papers, journal articles and research news, filtered by theme */
    const wpItems = byNewest.map((p) => ({ k: "wp", th: J.themesOf(p.title), html: () => {
      const fs = authorsOf(p.authors);
      return `<article class="rx3-c wp"><p class="rx3-meta"><span class="rx3-k">Working paper</span><span class="rx3-d num">WP ${p.no} · ${p.year}</span></p>
        <h3 class="rx3-c-t"><a href="${p.url}">${esc(p.title)}</a></h3><p class="rx3-c-by">${esc(p.authors)}</p>
        ${fs.length ? `<ul class="rx3-c-people">${fs.slice(0, 3).map((f) => `<li><a href="${u.person(f.id)}">${J.face(f.id, { cls: "rx-face" })}<span>${esc(f.name)}</span></a></li>`).join("")}</ul>` : ""}
        <a class="rx3-c-go" href="${p.url}" aria-label="Read on iimb.ac.in: ${esc(p.title)}"><span>Read on iimb.ac.in</span>${icon("arrow-up")}</a></article>`; } }));
    const jaItems = [...(I.insights || []).map((x) => ({ t: x.t, j: x.journal, u: x.u, fac: x.fac })), ...JA.map((p) => ({ t: p.title, j: "", u: p.url, by: p.by }))].map((x) => ({ k: "ja", th: J.themesOf(x.t), html: () => {
      const f = x.fac && J.fac(x.fac);
      return `<article class="rx3-c ja"><p class="rx3-meta"><span class="rx3-k">Journal article</span>${x.j ? `<span class="rx3-d rx3-j">${esc(x.j)}</span>` : ""}</p>
        <h3 class="rx3-c-t"><a href="${x.u}">${esc(x.t)}</a></h3>
        ${f ? `<a class="rx3-c-by-p" href="${u.person(f.id)}">${J.face(f.id, { cls: "rx-face" })}<span><span class="rx3-pn">Prof. ${esc(f.name)}</span><span class="rx3-pa">${esc(f.areas.join(", "))}</span></span></a>` : x.by ? `<p class="rx3-c-by">${esc(x.by)}</p>` : ""}
        <a class="rx3-c-go" href="${x.u}" aria-label="Read on iimb.ac.in: ${esc(x.t)}"><span>Read on iimb.ac.in</span>${icon("arrow-up")}</a></article>`; } }));
    const nwItems = RESEARCH_NEWS.map((n) => ({ k: "news", th: themesOfStory(n), html: () => `<article class="rx3-c news">
        ${n.image ? `<a class="rx3-c-img" href="${u.story(n.id)}" tabindex="-1" aria-hidden="true">${J.newsImg(n)}</a>` : ""}
        <p class="rx3-meta">${kick(n)}</p><h3 class="rx3-c-t"><a href="${u.story(n.id)}">${esc(n.title)}</a></h3>
        ${n.standfirst ? `<p class="rx3-c-by">${esc(n.standfirst)}</p>` : ""}
        <a class="rx3-c-go" href="${u.story(n.id)}"><span>Read the story</span>${icon("arrow")}</a></article>` }));
    /* interleave: a story, two papers, an article, and so on */
    const feedAll = (() => { const out = [], q = [nwItems.slice(), wpItems.slice(), jaItems.slice()], pat = [0, 1, 1, 2, 1, 0, 1, 2, 1]; let i = 0; while (q.some((x) => x.length)) { const k = pat[i++ % pat.length]; const it = q[k].shift() || q.find((x) => x.length).shift(); out.push(it); } return out; })();
    const feed = { theme: "all", n: 9 };
    const drawFeed = (anim) => {
      const list = feedAll.filter((it) => feed.theme === "all" || it.th.includes(feed.theme));
      const box = $("[data-rx-feed]");
      const doit = () => { box.innerHTML = list.slice(0, feed.n).map((it) => it.html()).join("") || `<p class="mute">Nothing matches this theme yet.</p>`; };
      anim && J.gsap ? J.gsap.to(box, { autoAlpha: 0, y: 12, duration: 0.25, onComplete: () => { doit(); J.gsap.fromTo(box, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: J.ease }); if (window.ScrollTrigger) ScrollTrigger.refresh(); } }) : doit();
      const th = feed.theme !== "all" && J.theme(feed.theme);
      $("[data-rx-feed-note]").textContent = th ? `${th.t}: ${th.d}` : "New working papers, journal articles and research news from IIMB, newest first.";
      $("[data-rx-feed-more]").innerHTML = `${list.length > feed.n ? `<button class="btn ghost" type="button" data-feed-more>Show more research${icon("plus")}</button>` : ""}${th ? `<a class="btn" href="${u.theme(th.id)}">Explore ${esc(short(th.t))}${icon("arrow")}</a>` : `<a class="btn" href="#papers" data-feed-index>The full publication index${icon("arrow")}</a>`}`;
      const m = $("[data-feed-more]"); if (m) m.addEventListener("click", () => { feed.n += 9; drawFeed(false); });
      const ix = $("[data-feed-index]"); if (ix) ix.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#papers", -90); });
    };
    $("[data-rx-topics]").innerHTML = `<div class="wrap rx3-topics-in"><span class="rx3-topics-l">Topics</span>${[{ id: "all", t: "All research" }, ...I.themes].map((t) => `<button type="button" class="rx3-topic" aria-pressed="${t.id === "all"}" data-topic="${t.id}">${esc(t.id === "all" ? t.t : short(t.t))}</button>`).join("")}</div>`;
    $$("[data-topic]").forEach((b) => b.addEventListener("click", () => { feed.theme = b.dataset.topic; feed.n = 9; $$("[data-topic]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawFeed(true); }));
    drawFeed(false);

    /* figures, in the manner of Columbia's research pages */
    const upcoming = I.events.filter((e) => /Seminar|Workshop|Conference/.test(e.kind) && (e.end || e.start) >= J.today);
    const nAreas = new Set(I.faculty.flatMap((f) => f.areas)).size;
    $("[data-rx-figs]").innerHTML = [
      ["743", "working papers by IIMB scholars on SSRN", SER.ssrn || SER.source],
      [String(I.faculty.length), "faculty members", "faculty.html"],
      [String(nAreas), "academic areas", "faculty.html"],
      [String(I.centres.length), "centres and initiatives", "#centres"],
      [String(upcoming.length), "research events ahead", "#calendar"],
    ].map(([v, l, h]) => `<div class="rx3-fig"><dt class="num" data-count>${v}</dt><dd><a href="${h}">${esc(l)}</a></dd></div>`).join("");

    /* a faculty voice: the official film on breakthrough innovation */
    const film = (I.films || []).find((f) => f.id === "fwiY2G1ji3M");
    const sai = J.fac("sai-yayavaram");
    if (film) {
      $("[data-rx-film]").innerHTML = J.filmTile(film.id, film.t);
      $("[data-rx-voice]").innerHTML = `<p class="rx3-kicker dark">In conversation</p>
        <h2 class="h2 rx3-voice-t" id="rxv-h">${esc(film.t)}</h2>
        ${sai ? `<a class="rx3-voice-p" href="${u.person(sai.id)}">${J.face(sai.id, { cls: "rx-face" })}<span><span class="rx3-pn">Prof. ${esc(sai.name)}</span><span class="rx3-pa">${esc(sai.title)}, ${esc(sai.areas.join(", "))}</span></span></a>` : ""}
        <p class="small mute">${esc(film.note)}.</p>`;
    } else $(".rx3-voice").remove();

    /* research by theme: an editorial index */
    $("[data-rx-themes]").innerHTML = I.themes.map((th) => {
      const papers = [...WP, ...JA].filter((p) => J.themesOf(p.title).includes(th.id)).length;
      const newest = byNewest.find((p) => J.themesOf(p.title).includes(th.id));
      const fac = J.facultyInTheme(th).length;
      const stories = I.news.filter((n) => themesOfStory(n).includes(th.id)).length;
      return `<li><a class="rx3-t" href="${u.theme(th.id)}">
        <span class="rx3-t-t">${esc(th.t)}</span>
        <span class="rx3-t-d">${esc(th.d)}</span>
        <span class="rx3-t-s"><span><b class="num">${papers}</b> papers</span><span><b class="num">${fac}</b> faculty</span><span><b class="num">${stories}</b> stories</span></span>
        ${newest ? `<span class="rx3-t-p"><span>Newest paper</span>${esc(newest.title)}</span>` : ""}
        <span class="rx3-t-ar" aria-hidden="true">${icon("arrow")}</span></a></li>`;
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

    /* research calendar: a month-by-month agenda with type filters */
    const rk = I.events.filter((e) => /Seminar|Workshop|Conference/.test(e.kind)).sort((a, b) => a.start.localeCompare(b.start));
    const day = (iso) => +iso.slice(8), mon = (iso) => J.months[+iso.slice(5, 7) - 1];
    const wd = (iso) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][new Date(iso + "T12:00:00").getDay()];
    const kinds = [...new Set(rk.map((e) => e.kind))];
    $("[data-rx-cal-f]").innerHTML = ["All", ...kinds].map((k) => `<button type="button" class="chip" aria-pressed="${k === "All"}" data-cal-k="${esc(k)}">${esc(k === "All" ? "All events" : k + "s")} <span class="num">${k === "All" ? rk.length : rk.filter((e) => e.kind === k).length}</span></button>`).join("");
    const drawCal = (kind) => {
      const list = rk.filter((e) => kind === "All" || e.kind === kind);
      const months = [...new Set(list.map((e) => e.start.slice(0, 7)))];
      $("[data-rx-cal]").innerHTML = months.map((m) => {
        const evs = list.filter((e) => e.start.startsWith(m));
        return `<section class="rx-month" aria-label="${mon(m + "-01")} ${m.slice(0, 4)}">
          <header class="rx-month-h"><span class="rx-month-m">${mon(m + "-01")}</span><span class="rx-month-y num">${m.slice(0, 4)}</span><span class="rx-month-c">${evs.length} ${evs.length === 1 ? "event" : "events"}</span></header>
          <ol class="rx-month-l">${evs.map((e) => { const isPast = (e.end || e.start) < J.today; return `<li><a class="rx-evc k-${J.slug(e.kind)}${isPast ? " past" : ""}" href="${u.story(e.id)}">
            <span class="rx-evc-d"><span class="num">${day(e.start)}</span><span>${wd(e.start).slice(0, 3)}</span></span>
            <span class="rx-evc-b"><span class="rx-evc-k">${esc(e.kind)}${isPast ? " · Held" : ""}${e.end && e.end !== e.start ? ` · ${day(e.start)}–${day(e.end)} ${mon(e.end).slice(0, 3)}` : ""}</span>
              <span class="rx-evc-t">${esc(e.title)}</span><span class="rx-evc-h">${esc(e.host || "")}</span></span>
            <span class="rx-evc-go">${icon("arrow")}</span></a></li>`; }).join("")}</ol></section>`;
      }).join("");
    };
    drawCal("All");
    $$("[data-cal-k]").forEach((b) => b.addEventListener("click", () => { $$("[data-cal-k]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); const box = $("[data-rx-cal]"); drawCal(b.dataset.calK); if (J.gsap) J.gsap.fromTo(J.$$(".rx-evc", box), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.04, ease: J.ease }); }));

    /* centres: a directory grouped by kind, with a detail panel */
    const ct = I.centreThemes || {};
    const themesOfCentre = (cid) => Array.isArray(ct[cid]) ? ct[cid] : Object.keys(ct).filter((t) => (ct[t] || []).includes(cid));
    const groupOf = (c) => /incubator/i.test(c.kind) ? "Incubator" : /initiative/i.test(c.kind) ? "Initiatives and labs" : "Centres of excellence";
    const groups = ["Centres of excellence", "Initiatives and labs", "Incubator"];
    $("[data-rx-centres]").innerHTML = `<div class="rx-ce-list">${groups.map((gname) => { const cs = I.centres.filter((c) => groupOf(c) === gname); return cs.length ? `<div class="rx-ce-g"><h3 class="rx-ce-gh">${gname} <span class="num">${cs.length}</span></h3><ul>${cs.map((c) => `<li><a class="rx-ce-row" href="${u.centre(c.id)}" data-ce="${c.id}"><span class="rx-ce-a">${esc(c.abbr)}</span><span class="rx-ce-n">${esc(c.name)}</span><span class="rx-ce-go">${icon("arrow")}</span></a></li>`).join("")}</ul></div>` : ""; }).join("")}</div>
      <div class="rx-ce-panel" data-ce-panel aria-live="polite"></div>`;
    const showCentre = (cid) => {
      const c = I.centres.find((x) => x.id === cid); if (!c) return;
      $$("[data-ce]").forEach((a) => a.classList.toggle("on", a.dataset.ce === cid));
      const ths = themesOfCentre(cid).map(J.theme).filter(Boolean);
      $("[data-ce-panel]").innerHTML = `<p class="rx-ce-k">${esc(c.kind || "")}${c.since ? ` · since ${esc(c.since)}` : ""}</p>
        <p class="rx-ce-big" aria-hidden="true">${esc(c.abbr)}</p>
        <h3 class="rx-ce-t">${esc(c.name)}</h3>
        <p class="rx-ce-about">${esc(c.about || "")}</p>
        ${(c.areas || []).length ? `<div class="rx-ce-sub"><span class="rx-ce-l">Focus</span><span class="rx-ce-tags">${c.areas.map((a) => `<span>${esc(a)}</span>`).join("")}</span></div>` : ""}
        ${ths.length ? `<div class="rx-ce-sub"><span class="rx-ce-l">Themes</span><span class="rx-ce-tags">${ths.map((t) => `<a href="${u.theme(t.id)}">${esc(short(t.t))}</a>`).join("")}</span></div>` : ""}
        <a class="rx-ce-btn" href="${u.centre(c.id)}"><span>Visit the centre</span>${icon("arrow")}</a>`;
      if (J.gsap) J.gsap.fromTo(J.$$("[data-ce-panel] > *"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.04, ease: J.ease });
    };
    $$("[data-ce]").forEach((a) => { a.addEventListener("mouseenter", () => showCentre(a.dataset.ce)); a.addEventListener("focus", () => showCentre(a.dataset.ce)); });
    showCentre(I.centres[0].id);

    /* where disciplines meet: academic areas | themes | centres, joined by drawn lines */
    const areas = [...new Set(I.faculty.flatMap((f) => f.areas))].sort();
    const centresOfTheme = (tid) => I.centres.filter((c) => themesOfCentre(c.id).includes(tid)).map((c) => c.id);
    const links = [];
    I.themes.forEach((th) => { th.areas.forEach((a) => areas.includes(a) && links.push({ t: th.id, a })); centresOfTheme(th.id).forEach((c) => links.push({ t: th.id, c })); });
    const facIn = (a) => I.faculty.filter((f) => f.areas.includes(a)).length;
    $("[data-map]").innerHTML = `<div class="rx-net" data-net>
        <svg class="rx-net-svg" aria-hidden="true" data-net-svg></svg>
        <div class="rx-net-col"><h3 class="rx-net-h">Academic areas</h3><ul>${areas.map((a) => `<li><a class="rx-nd nd-a" href="faculty.html?area=${J.slug(a)}" data-na="${esc(a)}"><span>${esc(a)}</span><span class="num">${facIn(a)}</span></a></li>`).join("")}</ul></div>
        <div class="rx-net-col mid"><h3 class="rx-net-h">Research themes</h3><ul>${I.themes.map((th) => `<li><button type="button" class="rx-nd nd-t" data-nt="${th.id}" aria-pressed="false">${esc(th.t)}</button></li>`).join("")}</ul></div>
        <div class="rx-net-col"><h3 class="rx-net-h">Centres and initiatives</h3><ul>${I.centres.map((c) => `<li><a class="rx-nd nd-c" href="${u.centre(c.id)}" data-nc="${c.id}"><span class="rx-nd-ab">${esc(c.abbr)}</span><span class="rx-nd-nm">${esc(c.name)}</span></a></li>`).join("")}</ul></div>
      </div>
      <p class="rx-net-hint small" data-net-hint>Point at a theme, an area or a centre to trace its connections.</p>`;
    const net = $("[data-net]"), svg = $("[data-net-svg]");
    const ptA = (el, side) => { const r = el.getBoundingClientRect(), n = net.getBoundingClientRect(); return [side === "r" ? r.right - n.left : r.left - n.left, r.top - n.top + r.height / 2]; };
    const drawNet = () => {
      if (innerWidth < 1000) { svg.innerHTML = ""; return; }
      const n = net.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${n.width} ${n.height}`);
      svg.innerHTML = links.map((l) => {
        const t = J.$(`[data-nt="${l.t}"]`, net), o = l.a ? J.$(`[data-na="${CSS.escape(l.a)}"]`, net) : J.$(`[data-nc="${l.c}"]`, net);
        if (!t || !o) return "";
        const [x1, y1] = l.a ? ptA(o, "r") : ptA(t, "r"), [x2, y2] = l.a ? ptA(t, "l") : ptA(o, "l");
        const mx = (x1 + x2) / 2;
        return `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" data-lt="${l.t}" ${l.a ? `data-la="${esc(l.a)}"` : `data-lc="${l.c}"`}/>`;
      }).join("");
    };
    const lightNet = (sel) => {
      const on = (p) => !sel || (sel.t && p.dataset.lt === sel.t) || (sel.a && p.dataset.la === sel.a) || (sel.c && p.dataset.lc === sel.c);
      const ts = new Set(), as = new Set(), cs = new Set();
      if (sel && sel.t) { ts.add(sel.t); links.filter((l) => l.t === sel.t).forEach((l) => (l.a ? as.add(l.a) : cs.add(l.c))); }
      if (sel && sel.a) { as.add(sel.a); links.filter((l) => l.a === sel.a).forEach((l) => ts.add(l.t)); }
      if (sel && sel.c) { cs.add(sel.c); links.filter((l) => l.c === sel.c).forEach((l) => ts.add(l.t)); }
      J.$$("path", svg).forEach((p) => p.classList.toggle("lit", !!(sel && on(p))));
      J.$$("[data-nt]", net).forEach((b) => { b.classList.toggle("lit", ts.has(b.dataset.nt)); b.setAttribute("aria-pressed", String(!!sel && sel.t === b.dataset.nt)); });
      J.$$("[data-na]", net).forEach((b) => b.classList.toggle("lit", as.has(b.dataset.na)));
      J.$$("[data-nc]", net).forEach((b) => b.classList.toggle("lit", cs.has(b.dataset.nc)));
      net.classList.toggle("has-lit", !!sel);
      const hint = $("[data-net-hint]");
      if (sel && sel.t) hint.textContent = `${J.theme(sel.t).t}: ${[...as].length} academic areas and ${[...cs].length} centres.`;
      else if (sel && sel.a) hint.textContent = `${sel.a} feeds ${ts.size} ${ts.size === 1 ? "theme" : "themes"}.`;
      else if (sel && sel.c) hint.textContent = `${I.centres.find((c) => c.id === sel.c).name} connects to ${ts.size} ${ts.size === 1 ? "theme" : "themes"}.`;
      else hint.textContent = "Point at a theme, an area or a centre to trace its connections.";
    };
    J.$$("[data-nt]", net).forEach((b) => { const s = { t: b.dataset.nt }; b.addEventListener("mouseenter", () => lightNet(s)); b.addEventListener("focus", () => lightNet(s)); b.addEventListener("click", () => lightNet(s)); });
    J.$$("[data-na]", net).forEach((b) => { const s = { a: b.dataset.na }; b.addEventListener("mouseenter", () => lightNet(s)); b.addEventListener("focus", () => lightNet(s)); });
    J.$$("[data-nc]", net).forEach((b) => { const s = { c: b.dataset.nc }; b.addEventListener("mouseenter", () => lightNet(s)); b.addEventListener("focus", () => lightNet(s)); });
    net.addEventListener("mouseleave", () => lightNet(null));
    drawNet();
    let rt = 0; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(drawNet, 150); });
    addEventListener("load", drawNet);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawNet);

    /* for researchers: a toolkit, with the SSRN series as the lead */
    const res = [
      ["Read", "Research & Publications Office", "Seminars, the summer and winter Research Methodology Workshops, and journal articles.", "page.html?id=iimb-research"],
      ["Read", "Publications and reports", "Annual reports, impact reports, faculty books and the IIMB Digest.", "page.html?id=publications"],
      ["Find data", "Library databases", "Databases A to Z from the IIMB library, with dataset access for researchers.", "page.html?id=lib-database-a-z"],
      ["Collaborate", "Faculty directory", `Search all ${I.faculty.length} faculty by name, area or research interest.`, "faculty.html"],
      ["Train", "Doctoral programme", "The full-time PhD, with specialisations from Decision Sciences to Strategy.", u.prog("phd")],
    ];
    $("[data-rx-res]").innerHTML = `<a class="rx-res-lead" href="${SER.ssrn || SER.source}">
        <span class="rx-res-lk">Publish</span>
        <span class="rx-res-big num" data-count>743</span>
        <span class="rx-res-lt">working papers by IIMB scholars on SSRN</span>
        <span class="rx-res-ld">IIMB joined the Management Research Network’s Business School Research Paper Series at SSRN in July 2012.</span>
        <span class="rx-res-lb"><span>Browse the series on SSRN</span>${icon("arrow-up")}</span>
      </a>
      <ul class="rx-res-rows">${res.map(([k, t, d, h]) => `<li><a class="rx-res-row" href="${h}"><span class="rx-res-k">${esc(k)}</span><span class="rx-res-t">${esc(t)}</span><span class="rx-res-d">${esc(d)}</span><span class="rx-res-go">${icon("arrow")}</span></a></li>`).join("")}</ul>`;

    J.hangIndex([["feed", "Latest research"], ["themes", "By theme"], ["papers", "Publication index"], ["trends", "Trends"], ["calendar", "Research calendar"], ["centres", "Centres"], ["map", "Disciplines"], ["resources", "For researchers"]].map(([id, t]) => ({ id, t })), { label: "Research · on this page", after: ".rx3-cover" });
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
    g.fromTo(".rx3-lead, .rx3-side > *", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: J.ease, delay: delay + 0.3, clearProps: "transform" });
    g.fromTo(".rx3-lead-img img", { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "expo.out", delay });
    J.batchIn(".rx3-fig");
    J.batchIn(".rx3-t");
    J.batchIn(".rx-evc");
    J.batchIn(".rx-ce-row");
    J.batchIn(".rx-res-row");
    J.batchIn(".rx-nd");
    g.fromTo(".vbar", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "[data-bars]", start: "top 80%", once: true } });
    g.fromTo(".bar-v", { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.08, delay: 0.5, scrollTrigger: { trigger: "[data-bars]", start: "top 80%", once: true } });
    g.fromTo(".rx-yr-bar", { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "[data-years]", start: "top 85%", once: true } });
  }
  J.page(render, intro);
})();
