/* Campus & Student Life — The IIMB Experience.
   27 Nov 2026: laid out after Stanford's "Life on the Farm" page, as IIMB asked: split hero (the first design's moving photo
   columns beside a burgundy title panel), a dark band of figures, a campus-alive section with a quote and student news,
   community films, the library film at full width, "The Student Experience" as seven sticky-title sections with photo
   groups, a burgundy photo mosaic, a festival feature, support cards and the green campus to close.
   Every photograph opens full size. Content: IIMB.campus, IIMB.life (data/life.js); photos: IIMB.photos. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const C = I.campus, L = I.life;
  const COLS = [["unmaad", "gal-courtyard", "life-dining", "library-commons", "ug-steps"], ["sport", "gal-pergola", "amphitheatre", "ug-walk", "corridor"]];
  const MOSAIC = ["gal-pergola", "gal-walk", "gal-courtyard", "gal-canopy", "gal-tree", "gal-green", "corridor", "gal-stair", "columns", "gal-lawn", "gal-block", "aerial-top"];
  const SUPPORT_IMG = ["life-cohort", "ug-steps", "gal-walk", "gal-green", "gal-courtyard"];
  const pics = []; /* every photograph that opens in the lightbox, in page order */
  const reg = (k) => { const i = pics.indexOf(k); return i > -1 ? i : pics.push(k) - 1; };
  const zoom = (k, inner) => `<button class="cl-zoom" type="button" data-cl-open="${reg(k)}" aria-label="Open photograph: ${esc(J.photo(k).caption || J.photo(k).alt || "")}">${inner}<span class="cl-zoom-ic" aria-hidden="true">${icon("plus")}</span></button>`;
  const pic = (k, sizes, cls = "") => J.photo(k) ? `<span class="plate ${cls}">${zoom(k, J.img(k, { want: 1600, sizes }))}</span>` : "";
  const two = (n) => String(n).padStart(2, "0");

  function render() {
    $("[data-cm-cols]").innerHTML = COLS.map((col, i) => `<div class="cm-col cm-col-${i}">${[...col, ...col].filter(J.photo).map((k) => `<span class="cm-tile plate">${J.img(k, { want: 1600, sizes: "(min-width: 1000px) 29vw, 50vw", alt: "", lazy: false })}</span>`).join("")}</div>`).join("");
    $("[data-cm-intro]").textContent = `${C.intro} Clubs, festivals, sport and music on the Bannerghatta Road campus.`;

    /* We are IIMB: the figures from the Student Life page, counting up */
    $("[data-cm-facts]").innerHTML = L.facts.map((f) => `<div class="cm-stat"><dt class="num" data-count>${esc(f.v)}</dt><dd>${esc(f.l)}</dd></div>`).join("");
    $("[data-cm-facts-src]").innerHTML = `As stated on ${J.srcLink(C.factsSrc, "Student Life and Activities")}. The About page gives about 1,200 students in degree programmes.`;

    /* a campus alive */
    $("[data-cm-alive-fig]").innerHTML = `${pic("ug-walk", "(min-width: 1000px) 40vw, 92vw")}<figcaption class="caption">${J.credit("ug-walk")}</figcaption>`;
    $("[data-cm-statement]").textContent = L.statement;
    const stories = I.news.filter((n) => n.category === "Students").slice(0, 4);
    $("[data-cm-stories]").innerHTML = stories.map((n) => `<a class="cm-card" href="${u.story(n.id)}">${n.image ? `<span class="plate cm-card-img">${J.newsImg(n)}</span>` : `<span class="plate cm-card-img date-plate"><span class="dp-d">${+n.date.slice(8)}</span><span class="dp-m">${J.months[+n.date.slice(5, 7) - 1]} ${n.date.slice(0, 4)}</span></span>`}<span class="cm-card-t"><span class="cm-tag">News · Students</span><span class="h4">${esc(n.title)}</span><span class="small mute">${J.date(n.date)}</span></span></a>`).join("");

    $("[data-cm-voices]").innerHTML = I.voices.map((v) => `<article class="vc">${J.filmTile(v.id, v.t)}<p class="vc-who"><span class="h4">${esc(v.who)}</span><br><span class="small mute">${esc(v.prog)} · ${esc(v.about)}</span></p></article>`).join("");

    /* The Student Experience: a jump row, an opening photograph, then one section per part of life */
    $("[data-cm-chips]").innerHTML = L.chapters.map((c) => `<a class="cm-chip" href="#${c.id}">${esc(c.k)}</a>`).join("");
    $("[data-cm-exp-fig]").innerHTML = `${pic("gal-courtyard", "(min-width: 1560px) 1416px, 92vw", "cm-exp-plate")}<figcaption class="caption">${J.credit("gal-courtyard")}</figcaption>`;
    $("[data-cm-mods]").innerHTML = L.chapters.map((c, i) => {
      const [a, b, cc] = c.photos;
      const link = c.link || { t: "Student Life and Activities", u: I.sources.studentLife.u };
      return `<article class="cm-mod" id="${c.id}" aria-labelledby="cmm-${c.id}">
        <div class="cm-mod-l"><p class="cm-mod-n num">${two(i + 1)} <span>/ ${two(L.chapters.length)}</span></p><h3 class="cm-mod-h" id="cmm-${c.id}">${esc(c.k)}</h3><a class="cm-pill sm" href="${link.u}"><span>${esc(link.t)}</span>${icon("arrow")}</a></div>
        <div class="cm-mod-r"><p class="cm-mod-d">${esc(c.d)}</p><ul class="cm-mod-pts">${c.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="cm-mod-pics">${pic(a, "(min-width: 1000px) 52vw, 92vw", "big")}${pic(b, "(min-width: 1000px) 26vw, 46vw", "sm")}${pic(cc, "(min-width: 1000px) 26vw, 46vw", "sm")}</div></div>
      </article>`;
    }).join("");
    $("[data-cm-exp-src]").innerHTML = `Text from ${J.srcLink("lifeIimb")} and ${J.srcLink("studentLife")} on iimb.ac.in (read 25 November 2026). Photographs: IIM Bangalore.`;

    /* mosaic on burgundy */
    $("[data-cm-mosaic]").innerHTML = MOSAIC.filter(J.photo).map((k, i) => `<li class="mz mz-${i}">${pic(k, [0, 9].includes(i) ? "(min-width: 900px) 46vw, 92vw" : [5, 11].includes(i) ? "(min-width: 900px) 46vw, 92vw" : "(min-width: 900px) 23vw, 46vw")}</li>`).join("");

    /* festival feature: a full-width photograph with a card over it */
    $("[data-cm-feature-pic]").innerHTML = pic("unmaad", "(min-width: 1000px) 62vw, 92vw", "cm-feature-plate") + `<p class="caption cm-feature-cap">${J.credit("unmaad")}</p>`;
    $("[data-cm-fest]").innerHTML = C.festivals.map((f) => `<li><span class="h4">${esc(f.k)}</span><span class="small mute">${esc(f.d)}</span></li>`).join("");

    $("[data-cl-support]").innerHTML = L.support.map((s, i) => `<li><a class="cl-sup" href="${s.u}"><span class="cl-sup-img">${J.photo(SUPPORT_IMG[i]) ? J.img(SUPPORT_IMG[i], { want: 800, sizes: "(min-width: 1000px) 18vw, 80vw", alt: "" }) : ""}</span><span class="cl-sup-t"><span class="h4">${esc(s.k)}</span><span class="cl-sup-d">${esc(s.d)}</span></span><span class="cl-sup-go">Read more ${icon("arrow")}</span></a></li>`).join("");

    $("[data-cm-green-pic]").innerHTML = J.img(L.green.img, { want: 2400, sizes: "100vw", alt: "" });
    $("[data-cm-sust]").innerHTML = `<p class="cm-green-lede">${esc(L.green.lede)}</p>${C.sustainability.map((s) => `<p class="cm-green-n"><span class="num">${esc(s.v)}</span>${esc(s.l)}</p>`).join("")}<p class="small">${esc(C.sustainabilityNote)}</p><p class="src">${J.srcLink("sust", "Sustainability @ IIMB")}. Photograph: IIM Bangalore.</p>`;

    setupJumps(); setupFilm(); setupLightbox();
  }

  /* in-page links (hero button, chips, festival card) glide to their section; #clubs, #sport … in the address open there */
  function setupJumps() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('main a[href^="#"]'); if (!a) return;
      const id = a.getAttribute("href"); if (id.length < 2 || !document.querySelector(id)) return;
      e.preventDefault(); J.scrollTo(id, -90); history.replaceState(null, "", id);
    });
    if (location.hash && document.querySelector(location.hash)) setTimeout(() => J.scrollTo(location.hash, -90), 350);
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
    /* hero: the photo columns rise in, then drift at different speeds while you scroll */
    g.fromTo(".cm-col", { yPercent: (i) => [30, 50][i] }, { yPercent: (i) => [0, -10][i], duration: 2, ease: "expo.out", delay, stagger: 0.12 });
    g.fromTo(".cm-tile", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut", stagger: { each: 0.05, from: "random" }, delay });
    g.fromTo(".cm-hero-panel", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.2, ease: "expo.inOut", delay, clearProps: "clipPath" });
    [-26, -44].forEach((v, i) => g.to(`.cm-col-${i}`, { yPercent: v, ease: "none", scrollTrigger: { trigger: "[data-cm-hero]", start: "top top", end: "bottom top", scrub: true } }));
    /* figures: the cards rise one by one */
    g.fromTo(".cm-stat", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: "[data-cm-facts]", start: "top 85%", once: true } });
    J.batchIn(".cm-card");
    J.batchIn(".vc");
    /* the library film grows from an inset frame to the full width as it comes into view */
    if (!J.small()) g.fromTo("[data-cl-film-frame]", { clipPath: "inset(7% 9% 7% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-cl-film]", start: "top 85%", end: "top 15%", scrub: 0.6 } });
    g.fromTo(".cl-film-cap > *", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: J.ease, scrollTrigger: { trigger: "[data-cl-film]", start: "top 45%", once: true } });
    /* the opening photograph of the student experience widens as it arrives */
    if (!J.small()) g.fromTo(".cm-exp-plate", { clipPath: "inset(0% 12% 0% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-cm-exp-fig]", start: "top 90%", end: "top 30%", scrub: 0.6 } });
    /* each section: the photographs wipe up, the text follows */
    $$(".cm-mod").forEach((m) => {
      const tl = g.timeline({ scrollTrigger: { trigger: m, start: "top 75%", once: true } });
      tl.fromTo(J.$$(".cm-mod-l > *, .cm-mod-d, .cm-mod-pts li", m), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, ease: J.ease, clearProps: "transform" }, 0)
        .fromTo(J.$$(".cm-mod-pics .plate", m), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, stagger: 0.1, ease: "expo.out", clearProps: "clipPath" }, 0.15);
    });
    /* mosaic: always visible; each photograph settles from a slight zoom as the band scrolls through */
    g.fromTo(".mz img", { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-cm-mosaic]", start: "top bottom", end: "bottom 40%", scrub: 0.6 } });
    /* festival feature: the photograph drifts, the card rises */
    g.fromTo(".cm-feature-plate img", { yPercent: -8, scale: 1.14 }, { yPercent: 8, scale: 1.14, ease: "none", scrollTrigger: { trigger: ".cm-feature-pic", start: "top bottom", end: "bottom top", scrub: true } });
    g.fromTo(".cm-feature-card", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: ".cm-feature-card", start: "top 90%", once: true } });
    J.batchIn(".cl-support-list li");
    g.fromTo("[data-cm-green-pic] img", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: "[data-cm-green]", start: "top bottom", end: "bottom top", scrub: true } });
  }
  J.page(render, intro);
})();
