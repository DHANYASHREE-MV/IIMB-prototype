/* Campus Life — redesigned 25 Nov 2026 (after the layered, chaptered campus-life pages of large universities):
   a full-bleed photographic opening, the official statement and figures, a sticky chapter bar with scroll-spy,
   seven chapters (text that stays put beside a mosaic of photographs), the library film growing to full width,
   a draggable walk through the official Photo Gallery, films, stories, support, and the green campus.
   Every photograph opens full size in a lightbox. Content: IIMB.life (data/life.js); photographs: IIMB.photos. */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const L = I.life;
  const pics = []; // every photograph on the page, in order, for the lightbox

  const fig = (key, cls, sizes) => {
    const p = J.photo(key); if (!p) return "";
    const i = pics.push(key) - 1;
    return `<figure class="cl-fig ${cls}">
      <button class="cl-zoom" type="button" data-cl-open="${i}" aria-label="Open photograph: ${esc(p.caption || p.alt)}"><span class="cl-img">${J.img(key, { want: 1600, sizes })}</span><span class="cl-zoom-ic" aria-hidden="true">${icon("plus")}</span></button>
      <figcaption>${esc(p.caption || "")}<span class="cr"> · ${esc(p.credit)}</span></figcaption></figure>`;
  };

  function render() {
    /* opening */
    $("[data-cl-hero-media]").innerHTML = J.img(L.hero, { want: 2400, sizes: "100vw", lazy: false, alt: J.photo(L.hero).alt });
    $("[data-cl-dek]").textContent = L.dek;
    $("[data-cl-hero-credit]").innerHTML = `${esc(J.photo(L.hero).caption)}. Photo: <a href="${J.photo(L.hero).source}">${esc(J.photo(L.hero).credit)}</a>`;

    /* statement and figures */
    $("[data-cl-statement]").textContent = L.statement;
    $("[data-cl-facts]").innerHTML = L.facts.map((f) => `<div class="cl-fact"><dt class="num" data-count>${esc(f.v)}</dt><dd>${esc(f.l)}</dd></div>`).join("");
    $("[data-cl-facts-src]").innerHTML = `Figures and text from ${J.srcLink("studentLife")} and ${J.srcLink("lifeIimb")} on iimb.ac.in (read 25 November 2026).`;

    /* chapters */
    $("[data-cl-chapters]").innerHTML = L.chapters.map((c, i) => {
      const [a, b, cc] = c.photos;
      return `<section class="section cl-ch ${i % 2 ? "flip" : ""}" id="${c.id}" aria-labelledby="ch-${c.id}">
        <div class="wrap cl-ch-in">
          <div class="cl-ch-text">
            <p class="cl-ch-n num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</p>
            <h2 class="h1 cl-ch-h" id="ch-${c.id}" data-split>${esc(c.k)}</h2>
            <p class="cl-ch-d">${esc(c.d)}</p>
            <ul class="cl-ch-pts">${c.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            ${c.link ? `<a class="arrow-link" href="${c.link.u}"><span>${esc(c.link.t)}</span>${icon("arrow")}</a>` : ""}
          </div>
          <div class="cl-mosaic">
            ${fig(a, "big", "(min-width: 1000px) 56vw, 100vw")}
            ${fig(b, "sm", "(min-width: 1000px) 28vw, 50vw")}
            ${fig(cc, "sm", "(min-width: 1000px) 28vw, 50vw")}
          </div>
        </div>
      </section>`;
    }).join("");

    /* chapter bar */
    const NAV = [...L.chapters.map((c) => [c.id, c.k.split(/ and |, /)[0]]), ["film", "Library film"], ["places", "Places"], ["voices", "Films"], ["support", "Support"], ["green", "Green campus"]];
    $("[data-cl-nav-in]").innerHTML = NAV.map(([id, t]) => `<a href="#${id}" data-cl-go="${id}">${esc(t)}</a>`).join("");

    /* places: the official Photo Gallery at full width */
    $("[data-cl-rail]").innerHTML = L.places.map((k) => `<li class="cl-place ${J.photo(k).h > J.photo(k).w ? "tall" : ""}">${fig(k, "pl", "(min-width: 1000px) 62vw, 88vw")}</li>`).join("");
    J.dragRail($("[data-cl-rail]"));
    $("[data-cl-places-src]").innerHTML = `Photographs from the official <a class="ulink" href="page.html?id=photo-gallery">IIMB Photo Gallery</a>, shown at full resolution.`;

    /* films, stories, support, green */
    $("[data-cl-voices]").innerHTML = I.voices.map((v) => `<article class="vc">${J.filmTile(v.id, v.t)}<p class="vc-who"><span class="h4">${esc(v.who)}</span><br><span class="small mute">${esc(v.prog)} · ${esc(v.about)}</span></p></article>`).join("");
    const stories = I.news.filter((n) => n.category === "Students");
    $("[data-cl-stories]").innerHTML = stories.map((n) => `<a class="th-story" href="${u.story(n.id)}">${n.image ? `<span class="plate">${J.newsImg(n)}</span>` : `<span class="plate date-plate"><span class="dp-d">${+n.date.slice(8)}</span><span class="dp-m">${J.months[+n.date.slice(5, 7) - 1]} ${n.date.slice(0, 4)}</span></span>`}<span><span class="meta mute">${J.date(n.date)}</span><br><span class="h4">${esc(n.title)}</span></span></a>`).join("");
    $("[data-cl-support]").innerHTML = L.support.map((s, i) => `<li><a class="cl-sup" href="${s.u}"><span class="cl-sup-n num">${String(i + 1).padStart(2, "0")}</span><span class="cl-sup-t"><span class="h3">${esc(s.k)}</span><span class="cl-sup-d">${esc(s.d)}</span></span><span class="cl-sup-go">${icon("arrow")}</span></a></li>`).join("");
    const C = I.campus;
    $("[data-cl-green-media]").innerHTML = J.img(L.green.img, { want: 2400, sizes: "100vw", alt: "" });
    $("[data-cl-green-lede]").textContent = L.green.lede;
    $("[data-cl-green-nums]").innerHTML = C.sustainability.map((s) => `<p class="cl-gn"><span class="num">${esc(s.v)}</span><span>${esc(s.l)}</span></p>`).join("");
    $("[data-cl-green-note]").innerHTML = `${esc(C.sustainabilityNote)} ${J.srcLink("sust", "Sustainability @ IIMB")} · Photo: ${esc(J.photo(L.green.img).credit)}`;

    setupNav(); setupFilm(); setupLightbox();
  }

  /* Sticky chapter bar: highlights the chapter in view, keeps it scrolled into sight, shows overall progress. */
  function setupNav() {
    const nav = $("[data-cl-nav]"), links = $$("[data-cl-go]", nav), inner = $("[data-cl-nav-in]"), prog = $("[data-cl-nav-prog]");
    const secs = links.map((a) => J.$("#" + a.dataset.clGo));
    links.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#" + a.dataset.clGo, -(nav.offsetHeight + 80)); history.replaceState(null, "", "#" + a.dataset.clGo); }));
    let cur = -1, raf = 0;
    const tick = () => {
      raf = 0;
      const line = innerHeight * 0.4;
      let i = -1;
      secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top < line) i = k; });
      if (i !== cur) {
        cur = i;
        links.forEach((a, k) => { a.classList.toggle("on", k === i); if (k === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
        const on = links[i];
        if (on) inner.scrollTo({ left: on.offsetLeft - inner.clientWidth / 2 + on.offsetWidth / 2, behavior: J.rm ? "auto" : "smooth" });
      }
      const first = secs[0].getBoundingClientRect().top + scrollY - innerHeight * 0.4, last = secs[secs.length - 1].getBoundingClientRect().bottom + scrollY - innerHeight;
      prog.style.transform = `scaleX(${Math.min(1, Math.max(0, (scrollY - first) / Math.max(1, last - first)))})`;
      nav.classList.toggle("stuck", nav.getBoundingClientRect().top <= parseFloat(getComputedStyle(nav).top) + 1);
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener("resize", () => { if (!raf) raf = requestAnimationFrame(tick); });
    tick();
  }

  /* The library film plays muted on its own; this button pauses and resumes it (and says which it will do). */
  function setupFilm() {
    const v = $("[data-cl-film] video"), b = $("[data-cl-film-btn]");
    if (!v || !b) return;
    const sync = () => { const paused = v.paused; b.setAttribute("aria-pressed", String(paused)); J.$("span", b).textContent = paused ? "Play film" : "Pause film"; J.$("use", b).setAttribute("href", paused ? "#i-play" : "#i-pause"); };
    b.addEventListener("click", () => { if (v.paused) { v.play().catch(() => {}); v.dataset.userPaused = ""; } else { v.pause(); v.dataset.userPaused = "1"; } });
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
    /* opening: the photograph settles from a slow zoom while the title rises; then it drifts as you leave */
    const hero = $("[data-cl-hero-media] img");
    g.fromTo(hero, { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: "expo.out", delay });
    g.fromTo("[data-cl-hero-media]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay, clearProps: "clipPath" });
    g.to(hero, { yPercent: 14, ease: "none", scrollTrigger: { trigger: "[data-cl-hero]", start: "top top", end: "bottom top", scrub: true } });
    g.fromTo(".cl-hero-credit", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, delay: delay + 1.2 });
    g.fromTo(".cl-nav-in a", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.03, ease: J.ease, scrollTrigger: { trigger: "[data-cl-nav]", start: "top 95%", once: true } });

    /* chapters: text lines in, the big photograph opens upward, the small ones follow from the side, each drifts */
    $$(".cl-ch").forEach((ch) => {
      const big = J.$(".cl-fig.big .cl-img", ch), sm = J.$$(".cl-fig.sm .cl-img", ch);
      g.fromTo(J.$$(".cl-ch-n, .cl-ch-d, .cl-ch-pts li, .cl-ch-text .arrow-link", ch), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: J.ease, scrollTrigger: { trigger: ch, start: "top 78%", once: true } });
      g.fromTo(big, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: big, start: "top 88%", once: true } });
      g.fromTo(sm, { clipPath: ch.classList.contains("flip") ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut", stagger: 0.15, clearProps: "clipPath", scrollTrigger: { trigger: sm[0], start: "top 92%", once: true } });
      J.$$(".cl-img img", ch).forEach((im) => g.fromTo(im, { yPercent: -5, scale: 1.1 }, { yPercent: 5, scale: 1.1, ease: "none", scrollTrigger: { trigger: im.closest(".cl-fig"), start: "top bottom", end: "bottom top", scrub: true } }));
    });

    /* the library film grows from an inset frame to the full width as it comes into view */
    if (!J.small()) g.fromTo("[data-cl-film-frame]", { clipPath: "inset(7% 9% 7% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-cl-film]", start: "top 85%", end: "top 15%", scrub: 0.6 } });
    g.fromTo(".cl-film-cap > *", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: J.ease, scrollTrigger: { trigger: "[data-cl-film]", start: "top 45%", once: true } });

    J.batchIn(".cl-place", { dur: 1 });
    J.batchIn(".cl-support-list li");
    g.fromTo("[data-cl-green-media] img", { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: "[data-cl-green]", start: "top bottom", end: "bottom top", scrub: true } });
    g.fromTo(".cl-gn", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: J.ease, scrollTrigger: { trigger: "[data-cl-green]", start: "top 60%", once: true } });
  }
  J.page(render, intro);
})();
