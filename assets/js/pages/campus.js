/* Campus & Student Life — The IIMB Experience.
   26 Nov 2026: the first design kept (layered photo columns behind the title, figures, photo essay, places, films,
   stories, festivals and the green campus) and built on: a "Find your place" explorer over seven parts of student life,
   the library film at full width with a pause button, a support section, sharper photographs from the official
   originals, and a lightbox for every photograph. Content: IIMB.campus, IIMB.life (data/life.js); photos: IIMB.photos. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const C = I.campus, L = I.life;
  /* photographs at 1,200px or more (most from the official Photo Gallery originals, tools/life_images_nov25.py) */
  const COLS = [["unmaad", "gal-courtyard", "life-dining", "library-commons"], ["sport", "gal-pergola", "amphitheatre", "ug-walk"], ["ug-steps", "corridor", "gal-canopy", "gal-stair"]];
  const ESSAY = ["gal-pergola", "ug-steps", "library-commons", "amphitheatre", "sport", "gal-walk", "unmaad", "gal-courtyard", "lib-floor", "life-dining", "gal-tree", "gal-stair", "corridor", "stone-bougainvillea", "gal-green", "aerial-top", "gal-lawn", "pergola-light"];
  const SHARPER = { "library-hall": "lib-floor" }; /* the same place, from a larger official original */
  const pics = []; /* every photograph that opens in the lightbox, in page order */
  const reg = (k) => { const i = pics.indexOf(k); return i > -1 ? i : pics.push(k) - 1; };
  const zoom = (k, inner) => `<button class="cl-zoom" type="button" data-cl-open="${reg(k)}" aria-label="Open photograph: ${esc(J.photo(k).caption || J.photo(k).alt || "")}">${inner}<span class="cl-zoom-ic" aria-hidden="true">${icon("plus")}</span></button>`;

  function render() {
    $("[data-cm-cols]").innerHTML = COLS.map((col, i) => `<div class="cm-col cm-col-${i}">${[...col, ...col].filter(J.photo).map((k) => `<span class="cm-tile plate">${J.img(k, { want: 1600, sizes: "(min-width: 700px) 34vw, 50vw", alt: "", lazy: false })}</span>`).join("")}</div>`).join("");
    $("[data-cm-intro]").textContent = `${C.intro} Clubs, festivals, sport and music on the Bannerghatta Road campus.`;
    $("[data-cm-facts]").innerHTML = C.facts.map((f) => `<div class="fact"><dt class="v" data-count>${esc(f.v)}</dt><dd class="l">${esc(f.l)}</dd></div>`).join("") + `<p class="src cmf-src">As stated on ${J.srcLink(C.factsSrc, "Student Life and Activities")}. The About page gives about 1,200 students in degree programmes.</p>`;

    /* explorer: register its photographs first so lightbox numbers stay fixed while tabs change */
    L.chapters.forEach((c) => c.photos.filter(J.photo).forEach(reg));
    $("[data-cmx-tabs]").innerHTML = L.chapters.map((c, i) => `<button class="cmx-tab" type="button" role="tab" id="cmx-t-${c.id}" aria-controls="cmx-stage" aria-selected="false" tabindex="-1" data-cmx-i="${i}"><span class="cmx-tn">${String(i + 1).padStart(2, "0")}</span><span class="cmx-tt">${esc(c.k)}</span>${icon("arrow")}<i class="cmx-tbar" aria-hidden="true"></i></button>`).join("");
    $("[data-cmx-stage]").id = "cmx-stage";
    $("[data-cmx-src]").innerHTML = `Text from ${J.srcLink("lifeIimb")} and ${J.srcLink("studentLife")} on iimb.ac.in (read 25 November 2026). Photographs: IIM Bangalore.`;

    $("[data-cm-rail]").innerHTML = ESSAY.filter(J.photo).map((k, i) => { const p = J.photo(k); const tall = p.h / p.w > 0.62; return `<li class="ess ${tall ? "tall" : "wide"}"><figure>${zoom(k, `<span class="plate">${J.img(k, { want: 1600, sizes: tall ? "(min-width: 700px) 420px, 64vw" : "(min-width: 800px) 640px, 80vw" })}</span>`)}<figcaption><span class="num">${String(i + 1).padStart(2, "0")}</span> ${J.credit(k)}</figcaption></figure></li>`; }).join("");
    J.dragRail($("[data-cm-rail]"));

    $("[data-cm-fac]").innerHTML = C.facilities.map((f, i) => { const k = J.photo(SHARPER[f.img]) ? SHARPER[f.img] : f.img; return `<li class="fac fac-${i}"><figure class="plate">${zoom(k, J.img(k, { want: 1600, sizes: "(min-width: 1000px) 50vw, 90vw" }))}</figure><h3 class="h3">${esc(f.k)}</h3><p>${esc(f.d)}</p>${f.u ? `<a class="arrow-link" href="${f.u}"><span>Library site</span>${icon("arrow-up")}</a>` : ""}<p class="caption">${J.credit(k)}</p></li>`; }).join("");
    $("[data-cm-voices]").innerHTML = I.voices.map((v) => `<article class="vc">${J.filmTile(v.id, v.t)}<p class="vc-who"><span class="h4">${esc(v.who)}</span><br><span class="small mute">${esc(v.prog)} · ${esc(v.about)}</span></p></article>`).join("");
    const stories = I.news.filter((n) => n.category === "Students");
    $("[data-cm-stories]").innerHTML = stories.map((n) => `<a class="th-story" href="${u.story(n.id)}">${n.image ? `<span class="plate">${J.newsImg(n)}</span>` : `<span class="plate date-plate"><span class="dp-d">${+n.date.slice(8)}</span><span class="dp-m">${J.months[+n.date.slice(5, 7) - 1]} ${n.date.slice(0, 4)}</span></span>`}<span><span class="meta mute">${J.date(n.date)}</span><br><span class="h4">${esc(n.title)}</span></span></a>`).join("");
    $("[data-cl-support]").innerHTML = L.support.map((s, i) => `<li><a class="cl-sup" href="${s.u}"><span class="cl-sup-n num">${String(i + 1).padStart(2, "0")}</span><span class="cl-sup-t"><span class="h3">${esc(s.k)}</span><span class="cl-sup-d">${esc(s.d)}</span></span><span class="cl-sup-go">${icon("arrow")}</span></a></li>`).join("");
    $("[data-cm-fest]").innerHTML = C.festivals.map((f) => `<li>${f.img ? `<span class="plate fest-img">${zoom(f.img, J.img(f.img, { want: 1600, sizes: "(min-width: 900px) 22vw, 90vw" }))}</span>` : ""}<h3 class="h3">${esc(f.k)}</h3><p class="small">${esc(f.d)}</p></li>`).join("");
    $("[data-cm-sust]").innerHTML = `${C.sustainability.map((s) => `<p class="sust-n"><span class="num">${esc(s.v)}</span>${esc(s.l)}</p>`).join("")}<p class="small">${esc(C.sustainabilityNote)}</p><p class="src">${J.srcLink("sust", "Sustainability @ IIMB")}</p>`;

    setupExplorer(); setupFilm(); setupLightbox();
  }

  /* "Find your place": a tab per part of student life; the stage shows three photographs, the official text and its points. */
  function setupExplorer() {
    const tabs = $$(".cmx-tab"), stage = $("[data-cmx-stage]");
    let at = -1;
    const fig = (k, cls, sizes) => J.photo(k) ? `<figure class="cmx-fig ${cls}">${zoom(k, `<span class="cmx-img">${J.img(k, { want: 1600, sizes, lazy: false })}</span>`)}<figcaption>${esc(J.photo(k).caption || "")}</figcaption></figure>` : "";
    const pick = (i, focus) => {
      if (i === at) return;
      const back = i < at; at = i;
      const c = L.chapters[i], [a, b, cc] = c.photos;
      tabs.forEach((t, k) => { const on = k === i; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; t.classList.toggle("on", on); });
      if (focus) tabs[i].focus();
      stage.setAttribute("aria-labelledby", tabs[i].id);
      stage.innerHTML = `<div class="cmx-photos">${fig(a, "big", "(min-width: 1000px) 40vw, 92vw")}${fig(b, "sm", "(min-width: 1000px) 19vw, 45vw")}${fig(cc, "sm", "(min-width: 1000px) 19vw, 45vw")}</div>
        <div class="cmx-text"><p class="cmx-n num">${String(i + 1).padStart(2, "0")} <span>/ ${String(L.chapters.length).padStart(2, "0")}</span></p>
        <h3 class="h2 cmx-h">${esc(c.k)}</h3><p class="cmx-d">${esc(c.d)}</p>
        <ul class="cmx-pts">${c.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${c.link ? `<a class="arrow-link" href="${c.link.u}"><span>${esc(c.link.t)}</span>${icon("arrow")}</a>` : ""}</div>`;
      const g = J.gsap;
      if (g && !J.rm) {
        g.fromTo(J.$$(".cmx-img", stage), { clipPath: back ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out", stagger: 0.08, clearProps: "clipPath" });
        g.fromTo(J.$$(".cmx-img img", stage), { scale: 1.12 }, { scale: 1, duration: 1.3, ease: "expo.out" });
        g.fromTo(J.$$(".cmx-text > *, .cmx-pts li", stage), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: J.ease, clearProps: "transform" });
      }
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => pick(i));
      t.addEventListener("keydown", (e) => {
        const n = tabs.length, k = e.key;
        const to = k === "ArrowDown" || k === "ArrowRight" ? (i + 1) % n : k === "ArrowUp" || k === "ArrowLeft" ? (i - 1 + n) % n : k === "Home" ? 0 : k === "End" ? n - 1 : -1;
        if (to > -1) { e.preventDefault(); pick(to, true); }
      });
    });
    /* a link to #clubs, #sport … opens that part */
    const fromHash = L.chapters.findIndex((c) => "#" + c.id === location.hash);
    pick(fromHash > -1 ? fromHash : 0);
    if (fromHash > -1) setTimeout(() => J.scrollTo("#explore", -90), 300);
  }

  /* The library film plays muted on its own; this button pauses and resumes it (and says which it will do). */
  function setupFilm() {
    const v = $("[data-cl-film] video"), b = $("[data-cl-film-btn]");
    if (!v || !b) return;
    const sync = () => { const paused = v.paused; b.setAttribute("aria-pressed", String(paused)); J.$("span", b).textContent = paused ? "Play film" : "Pause film"; J.$("use", b).setAttribute("href", paused ? "#i-play" : "#i-pause"); };
    b.addEventListener("click", () => { if (v.paused) { v.dataset.userPaused = ""; v.play().catch(() => {}); } else { v.dataset.userPaused = "1"; v.pause(); } });
    v.addEventListener("play", () => { if (v.dataset.userPaused === "1") v.pause(); sync(); });
    v.addEventListener("pause", sync);
    sync();
  }

  /* Lightbox: the largest version of any photograph, with arrows, keyboard and swipe. */
  function setupLightbox() {
    const dlg = $("[data-cl-lb]"), box = $("[data-cl-lb-img]"), cap = $("[data-cl-lb-cap]");
    if (!dlg) return;
    let at = 0, opener = null;
    const show = (i) => {
      at = (i + pics.length) % pics.length;
      const k = pics[at], p = J.photo(k);
      box.innerHTML = J.img(k, { want: 2400, sizes: "92vw", lazy: false });
      cap.innerHTML = `${esc(p.caption || "")}<span class="cr"> · Photo: <a class="ulink" href="${p.source}">${esc(p.credit)}</a></span><span class="cl-lb-n num">${at + 1} / ${pics.length}</span>`;
      if (J.gsap) J.gsap.fromTo(J.$("img", box), { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: J.ease });
    };
    document.addEventListener("click", (e) => {
      const o = e.target.closest("[data-cl-open]"); if (!o) return;
      if (o.closest(".cm-rail.dragging, .cm-rail.is-dragging")) return; /* a drag on the rail is not a click */
      opener = o; show(+o.dataset.clOpen); dlg.showModal(); document.documentElement.classList.add("lb-open");
    });
    $("[data-cl-lb-close]").addEventListener("click", () => dlg.close());
    $("[data-cl-lb-prev]").addEventListener("click", () => show(at - 1));
    $("[data-cl-lb-next]").addEventListener("click", () => show(at + 1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); });
    dlg.addEventListener("close", () => { document.documentElement.classList.remove("lb-open"); box.innerHTML = ""; if (opener) opener.focus(); });
    let sx = null;
    dlg.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    dlg.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 60) show(at + (e.clientX < sx ? 1 : -1)); sx = null; });
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    /* hero columns: rise in, then drift at different speeds while you scroll (layered parallax) */
    g.fromTo(".cm-col", { yPercent: (i) => [30, 50, 20][i] }, { yPercent: (i) => [0, -8, -3][i], duration: 2, ease: "expo.out", delay, stagger: 0.12 });
    g.fromTo(".cm-tile", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", stagger: { each: 0.05, from: "random" }, delay });
    g.fromTo(".cm-title-box", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, delay: delay + 0.6 });
    [-28, -46, -18].forEach((v, i) => g.to(`.cm-col-${i}`, { yPercent: v, ease: "none", scrollTrigger: { trigger: "[data-cm-hero]", start: "top top", end: "bottom top", scrub: true } }));
    /* explorer: the tabs arrive one by one */
    g.fromTo(".cmx-tab", { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.05, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: "[data-cmx]", start: "top 80%", once: true } });
    /* essay rail and places */
    J.batchIn(".ess", { dur: 1 });
    J.batchIn(".fac");
    $$(".fac figure img").forEach((im) => g.fromTo(im, { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: im.closest(".fac"), start: "top bottom", end: "bottom top", scrub: true } }));
    /* the library film grows from an inset frame to the full width as it comes into view */
    if (!J.small()) g.fromTo("[data-cl-film-frame]", { clipPath: "inset(7% 9% 7% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-cl-film]", start: "top 85%", end: "top 15%", scrub: 0.6 } });
    g.fromTo(".cl-film-cap > *", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: J.ease, scrollTrigger: { trigger: "[data-cl-film]", start: "top 45%", once: true } });
    J.batchIn(".cl-support-list li");
  }
  J.page(render, intro);
})();
