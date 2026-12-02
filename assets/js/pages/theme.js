/* Research theme — 30 Nov 2026 redesign, after Stanford GSB topic pages: a photo opening (an official campus photograph
   per theme), a sticky theme bar, figures, a featured paper, papers by year,
   larger portraits of the people, centres and stories, and the other themes. Switched in place, as before.
   Theme membership is derived (title keywords; faculty by academic area) and labelled so on the page. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const WP = I.publications.workingPapers, JA = I.publications.journalArticles;
  const FALLBACK = { markets: "gal-block", society: "gal-green", digital: "lib-floor", strategy: "gal-courtyard", operations: "corridor" };
  const short = (t) => t.split(",")[0];
  let current = null, yearSel = "all", showAll = false;

  const authorsOf = (line) => I.faculty.filter((f) => line.includes(f.name));
  const papersOf = (th) => [
    ...[...WP].sort((a, b) => b.no - a.no).map((p) => ({ k: "wp", n: `WP ${p.no}`, y: String(p.year), t: p.title, by: p.authors, u: p.url })),
    ...JA.map((p) => ({ k: "ja", n: "Article", y: "Articles", t: p.title, by: p.by, u: p.url })),
  ].filter((p) => J.themesOf(p.t).includes(th.id));
  const storiesOf = (th) => I.news.filter((n) => J.themesOf(n.title + " " + (n.standfirst || "")).includes(th.id));

  function drawPapers(th) {
    const all = papersOf(th);
    const list = all.filter((p) => yearSel === "all" || p.y === yearSel);
    const shown = showAll ? list : list.slice(0, 8);
    $("[data-th-papers]").innerHTML = shown.map((p) => `<li><a class="th3-p" href="${p.u}">
        <span class="th3-p-n num">${esc(p.n)}${p.k === "wp" ? ` · ${esc(p.y)}` : ""}</span>
        <span class="th3-p-t" data-no-i18n>${esc(p.t)}</span><span class="th3-p-by">${esc(p.by)}</span>
        <span class="th3-p-ar" aria-hidden="true">${icon("arrow-up")}</span></a></li>`).join("") || `<li class="mute">No papers matched.</li>`;
    $("[data-th-pmore]").innerHTML = list.length > shown.length ? `<button class="btn ghost" type="button" data-th-all>Show all ${list.length}${icon("plus")}</button>` : "";
    const b = $("[data-th-all]"); if (b) b.addEventListener("click", () => { showAll = true; drawPapers(th); });
  }

  const fill = (th) => {
    const papers = papersOf(th), fac = J.facultyInTheme(th), stories = storiesOf(th);
    const centres = I.centres.filter((c) => (I.centreThemes[c.id] || []).includes(th.id));
    /* opening photograph */
    // a wide official campus photograph per theme (story photographs are mostly portraits, too tight for a banner)
    const st = stories.find((n) => n.image);
    $("[data-th-pic]").innerHTML = J.photo(FALLBACK[th.id]) ? J.img(FALLBACK[th.id], { want: 2400, sizes: "100vw", alt: "", lazy: false }) : (st ? J.newsImg(st) : "");
    $("[data-th-desc]").textContent = th.d;
    $("[data-th-stats]").innerHTML = [[papers.length, "papers"], [fac.length, "faculty"], [centres.length, "centres"], [stories.length, "stories"]].map(([v, l]) => `<div><dt class="num">${v}</dt><dd>${l}</dd></div>`).join("");
    /* featured paper: the newest working paper in the theme */
    const fp = papers.find((p) => p.k === "wp") || papers[0];
    if (fp) {
      const fs = authorsOf(fp.by);
      $("[data-th-feat]").innerHTML = `<article class="th3-fp"><p class="th3-k dark">Featured paper · <span class="num">${esc(fp.n)}${fp.k === "wp" ? ` · ${esc(fp.y)}` : ""}</span></p>
        <h3 class="th3-fp-t"><a href="${fp.u}">${esc(fp.t)}</a></h3><p class="th3-fp-by">${esc(fp.by)}</p>
        ${fs.length ? `<ul class="th3-fp-people">${fs.map((f) => `<li><a href="${u.person(f.id)}">${J.face(f.id, { cls: "th3-face" })}<span><span class="th3-pn">${esc(f.name)}</span><span class="th3-pa">${esc(f.title)}, ${esc(f.areas[0] || "")}</span></span></a></li>`).join("")}</ul>` : ""}
        <a class="btn" href="${fp.u}">Read on iimb.ac.in${icon("arrow-up")}</a></article>`;
    } else $("[data-th-feat]").innerHTML = "";
    /* papers by year */
    const years = [...new Set(papers.map((p) => p.y))].sort((a, b) => (a === "Articles") - (b === "Articles") || b.localeCompare(a));
    yearSel = "all"; showAll = false;
    $("[data-th-years]").innerHTML = ["all", ...years].map((y) => `<button type="button" class="th3-y" aria-pressed="${y === "all"}" data-th-y="${esc(y)}">${y === "all" ? "All" : esc(y)} <span class="num">${y === "all" ? papers.length : papers.filter((p) => p.y === y).length}</span></button>`).join("");
    $$("[data-th-y]").forEach((b) => b.addEventListener("click", () => { yearSel = b.dataset.thY; showAll = false; $$("[data-th-y]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawPapers(th); }));
    drawPapers(th);
    /* people */
    $("[data-th-areas]").textContent = `Faculty in ${th.areas.join(", ")} (editorial mapping of areas to this theme).`;
    $("[data-th-faces]").innerHTML = fac.slice(0, 12).map((f) => `<li><a class="th3-f" href="${u.person(f.id)}"><span class="th3-f-img">${J.face(f.id)}</span><span class="th3-f-n">${esc(f.name)}</span><span class="th3-f-a">${esc(f.areas[0])}</span></a></li>`).join("")
      + (fac.length > 12 ? `<li class="th3-f-more"><a href="faculty.html?area=${J.slug(th.areas[0])}"><span class="num">${fac.length}</span><span>See all faculty in this theme</span>${icon("arrow")}</a></li>` : "");
    $("[data-th-centres]").innerHTML = centres.map((c) => `<li><a class="th-c" href="${u.centre(c.id)}"><span class="th-c-a">${esc(c.abbr)}</span><span>${esc(c.name)}</span></a></li>`).join("") || `<li class="mute">None mapped.</li>`;
    $("[data-th-stories]").innerHTML = stories.slice(0, 4).map((n) => `<a class="th3-st" href="${u.story(n.id)}">${n.image ? `<span class="th3-st-img">${J.newsImg(n)}</span>` : ""}<span class="th3-st-d">${J.date(n.date)}</span><span class="th3-st-t">${esc(n.title)}</span></a>`).join("") || `<p class="mute">No stories matched.</p>`;
    /* the other themes */
    $("[data-th-others]").innerHTML = I.themes.filter((t) => t.id !== th.id).map((t) => `<li><a class="th3-o" href="${u.theme(t.id)}" data-go-th="${t.id}"><span class="th3-o-t">${esc(t.t)}</span><span class="th3-o-d">${esc(t.d)}</span><span class="th3-o-ar" aria-hidden="true">${icon("arrow")}</span></a></li>`).join("");
    $$("[data-go-th]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); show(a.dataset.goTh); J.scrollTo(".th3-hero", 0); }));
  };

  const setTitle = (th, animate) => {
    const el = $("[data-th-title]");
    const g = J.gsap;
    if (!animate || !g) { el.textContent = th.t; return; }
    const old = J.split(el);
    g.to(old.lines, { yPercent: -110, duration: 0.45, ease: "power3.in", stagger: 0.04, onComplete: () => { old.revert(); el.textContent = th.t; J.linesIn(el, { stagger: 0.07, dur: 0.95 }); } });
  };

  const moveInk = () => { const sel = $(`[data-th="${current}"]`), ink = $(".th-ink"); if (sel && ink) { ink.style.width = sel.offsetWidth + "px"; ink.style.transform = `translateX(${sel.offsetLeft}px)`; } };

  function show(id, animate = true) {
    const th = J.theme(id) || I.themes[0];
    if (current === th.id) return;
    current = th.id;
    document.title = `${th.t} — Research — IIM Bangalore`;
    $$("[data-th]").forEach((b) => { const on = b.dataset.th === th.id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
    moveInk();
    setTitle(th, animate);
    const body = $("[data-th-body]"), g = J.gsap;
    if (animate && g) {
      g.to([body, ".th3-pic"], { autoAlpha: 0, duration: 0.35, ease: "power2.in", onComplete: () => { fill(th); g.fromTo(".th3-pic", { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: "expo.out" }); g.fromTo(body, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease }); if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
      history.pushState({ id: th.id }, "", `theme.html?id=${th.id}`);
    } else fill(th);
  }

  function render() {
    $("[data-switch]").innerHTML = I.themes.map((th) => `<button role="tab" class="th-tab" data-th="${th.id}" aria-selected="false" tabindex="-1">${esc(short(th.t).replace(" &", ""))}</button>`).join("") + `<span class="th-ink" aria-hidden="true"></span>`;
    $$("[data-th]").forEach((b) => b.addEventListener("click", () => show(b.dataset.th)));
    $("[data-switch]").addEventListener("keydown", (e) => {
      if (!/Arrow(Left|Right)/.test(e.key)) return;
      const bs = $$("[data-th]"); const i = bs.findIndex((b) => b.dataset.th === current);
      const n = bs[(i + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length]; n.focus(); show(n.dataset.th);
    });
    addEventListener("popstate", () => show(J.param("id")));
    addEventListener("resize", moveInk);
    show(J.param("id"), false);
    requestAnimationFrame(moveInk);
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    g.set("[data-th-title]", { visibility: "visible" });
    J.linesIn($("[data-th-title]"), { delay: delay + 0.15, stagger: 0.08 });
    g.fromTo(".th3-pic", { scale: 1.1 }, { scale: 1, duration: 2, ease: "expo.out", delay });
    g.fromTo(".th3-faces li", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: J.ease, stagger: 0.04, scrollTrigger: { trigger: ".th3-faces", start: "top 85%", once: true } });
  }
  J.page(render, intro);
})();
