/* Home — cover film, the institution in brief, rankings, programmes carousel, ideas, people, engagement, events, news */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const NEWS_CATS = ["Rankings", "Research", "Programmes", "Partnerships", "Centres", "Institution"]; // institutional news only
  
  function render() {
    /* finder */
    const sel = $("[data-aud]");
    sel.innerHTML = I.audiences.map((a) => `<option value="${a.id}">${esc(a.t)}</option>`).join("");
    sel.value = "graduate";

    /* the institution in brief: the official overview and vision, shown in full */
    $("[data-brief]").textContent = `${I.about.overview[0]} ${I.about.overview[1]}`;
    $("[data-brief-src]").innerHTML = `From ${J.srcLink("about", "About IIMB")}, the official site.`;
    const facts = [
      { v: "1973", l: "Inaugurated by Prime Minister Indira Gandhi on 28 October 1973", s: "archives" },
      { v: "1983", l: "B V Doshi’s stone campus on Bannerghatta Road completed", s: "arch" },
      { v: "11", l: "academic areas, from Decision Sciences to Strategy", s: "about" },
      { v: "2017", l: "Institute of National Importance under the IIM Act", s: "about" },
    ];
    $("[data-brief-facts]").innerHTML = facts.map((f) => `<div class="bf"><dt class="num" data-count>${f.v}</dt><dd>${esc(f.l)} <span class="src">${J.srcLink(f.s, "Source")}</span></dd></div>`).join("");

    /* rankings, from the live iimb.ac.in homepage + sourced ranking stories */
    const hr = I.homeRank;
    $("[data-rank-cards]").innerHTML = J.rankFigure();
    $("[data-adv]").innerHTML = I.advantage.map((a) => `<div class="adv-i"><dt class="num" data-count>${esc(a.v)}</dt><dd>${esc(a.l)}</dd></div>`).join("");
    $("[data-accr]").innerHTML = `<a href="https://www.efmdglobal.org/" class="accr-i"><img src="assets/img/efmd-equis.png" width="1021" height="737" alt="EQUIS accredited (EFMD)" loading="lazy"><span>EQUIS accredited since 2010; re-accredited in December 2021</span></a>
      <a href="https://globalnetwork.io/" class="accr-i"><img src="assets/img/gnam.png" width="765" height="326" alt="Global Network for Advanced Management" loading="lazy"><span>Member of the Global Network for Advanced Management since 2012</span></a>`;

    /* programmes carousel (after the second design) */
    $("[data-pc-track]").innerHTML = I.programmes.map(J.progCard).join("");

    /* featured essay */
    const e = J.story(I.cover.essay);
    $("[data-essay]").innerHTML = `
      <a class="ef-plate plate" href="${u.story(e.id)}" data-plate="left" tabindex="-1" aria-hidden="true">${J.newsImg(e)}</a>
      <div class="ef-text">
        <p class="meta ef-meta"><span class="tag">${esc(e.category)}</span> ${J.date(e.date)} · ${esc(e.place || "Bengaluru")}</p>
        <h3 class="h2 ef-title"><a class="draw" href="${u.story(e.id)}">${esc(e.title)}</a></h3>
        <p class="dek">${esc(e.standfirst || "")}</p>
        <a class="arrow-link" href="${u.story(e.id)}"><span>Read the story</span>${icon("arrow")}</a>
      </div>`;

    /* people and ideas */
    const yay = J.fac("sai-yayavaram"), gd = J.fac("gopal-das"), ad = J.fac("anirudh-dhawan");
    const n1 = J.story("node-9520"), n2 = J.story("node-7556");
    $("[data-spotlights]").innerHTML = `
      <article class="spot spot-film" data-fade>
        ${J.filmTile("fwiY2G1ji3M", "Does the market undervalue breakthrough innovation? Prof. Sai Yayavaram weighs in")}
        <div class="spot-by"><a href="${u.person(yay.id)}">${J.face(yay.id, { cls: "spot-face" })}</a><p><a class="draw h4" href="${u.person(yay.id)}">${esc(yay.name)}</a><br><span class="small mute">${esc(yay.title)}, ${esc(yay.areas.join(", "))} · Official IIMB film</span></p></div>
      </article>
      ${[[gd, n1], [ad, n2]].map(([f, n]) => `<article class="spot" data-fade>
        <a class="spot-portrait" href="${u.person(f.id)}">${J.face(f.id, { cls: "sp-face" })}</a>
        <p class="meta mute">${J.date(n.date)} · ${esc(n.category)}</p>
        <h3 class="h3"><a class="draw" href="${u.story(n.id)}">${esc(n.title)}</a></h3>
        <p class="small"><a class="ulink" href="${u.person(f.id)}">${esc(f.name)}</a>, ${esc(f.areas.join(", "))}</p>
      </article>`).join("")}`;
    const pick = ["mukta-kulkarni", "ritwik-banerjee", "spurthy-dharanikota", "m-jayadev", "padmini-srinivasan", "r-srinivasan", "mayank-kumar", "rajeev-r-tripathi", "manaswini-bhalla", "arnab-mukherji", "tarun-jain", "vasanthi-srinivasan", "soham-sahoo", "deepak-malghan"].filter(J.fac).slice(0, 12);
    $("[data-faces]").innerHTML = `<div class="faces-cap"><p class="h2 faces-h"><span data-count>109</span> faculty, <span data-count>11</span> areas.</p>
        <div class="faces-nav"><a class="arrow-link" href="faculty.html"><span>Browse the directory</span>${icon("arrow")}</a>
          <button class="pc-arrow" type="button" data-fr-prev aria-label="Previous faculty">${icon("chev-l")}</button><button class="pc-arrow" type="button" data-fr-next aria-label="Next faculty">${icon("chev-r")}</button></div></div>
      <ul class="fr-rail" data-fr-rail>${pick.map((id) => { const f = J.fac(id); return `<li class="fr"><a class="fr-a" href="${u.person(id)}">
        <span class="fr-img">${J.face(id)}</span>
        <span class="fr-n">${esc(f.name)}</span><span class="fr-r">${esc(f.areas.join(", "))}</span></a></li>`; }).join("")}</ul>`;
    { const rail = $("[data-fr-rail]"), prev = $("[data-fr-prev]"), next = $("[data-fr-next]");
      const step = () => { const c = rail.querySelector(".fr"); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0) : 300; };
      const sync = () => { prev.disabled = rail.scrollLeft < 4; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4; };
      prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
      next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
      rail.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); sync(); }


    /* insights from our faculty (iimb.ac.in homepage) */
    $("[data-insights]").innerHTML = (I.insights || []).map((x) => { const f = J.fac(x.fac); return `<article class="in2">
        <a class="in2-img" href="${x.u}" tabindex="-1" aria-hidden="true">${f ? J.face(f.id) : ""}${f ? `<span class="in2-who"><span class="in2-n">Prof. ${esc(f.name)}</span><span class="in2-r">${esc(f.areas.join(", "))}</span></span>` : ""}</a>
        <p class="in2-meta"><span class="in2-tag">Journal article</span><span class="in2-j">${esc(x.journal)}</span></p>
        <h3 class="in2-t"><a href="${x.u}"><span>${esc(x.t)}</span></a></h3>
        ${f ? `<p class="in2-by">By <a class="ulink" href="${u.person(f.id)}">Prof. ${esc(f.name)}</a></p>` : ""}
        <a class="in2-go" href="${x.u}" aria-label="Read on iimb.ac.in: ${esc(x.t)}"><span>Read on iimb.ac.in</span>${icon("arrow-up")}</a>
      </article>`; }).join("");

    /* our priorities: five panels; the one you point at (or tap) opens */
    const PR = I.priorities || [];
    $("[data-pri]").innerHTML = PR.map((p, i) => `<li class="pri-p${i === 0 ? " on" : ""}" style="--i:${i}">
        <${p.u ? `a href="${p.u}"` : "div"} class="pri-a" data-pri-i="${i}"${p.u ? "" : ' tabindex="0"'}>
          <span class="pri-img"><img src="${p.img}" alt="" loading="lazy" decoding="async"></span>
          <span class="pri-shade" aria-hidden="true"></span>
          <span class="pri-txt"><span class="pri-k">${esc(p.k)}</span><span class="pri-d">${esc(p.d)}</span>${p.u ? `<span class="pri-go">Learn more ${icon("arrow")}</span>` : ""}</span>
        </${p.u ? "a" : "div"}></li>`).join("");
    const priOpen = (i) => $$(".pri-p").forEach((li, j) => li.classList.toggle("on", j === i));
    $$("[data-pri-i]").forEach((a) => { const i = +a.dataset.priI; a.addEventListener("mouseenter", () => priOpen(i)); a.addEventListener("focus", () => priOpen(i)); a.addEventListener("click", (e) => { if (matchMedia("(hover: none)").matches && !a.closest(".pri-p").classList.contains("on")) { e.preventDefault(); priOpen(i); } }); });

    /* campus facilities: a list that drives one large photograph (tabs; advances on its own while in view) */
    const FX = I.facilitiesHome || [];
    $("[data-fx-list]").innerHTML = FX.map((f, i) => `<button class="fx-tab" type="button" role="tab" id="fx-t${i}" aria-controls="fx-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="fx-k">${esc(f.k)}</span><span class="fx-ar" aria-hidden="true">${icon("arrow")}</span><i class="fx-bar" aria-hidden="true"></i></button>`).join("");
    $("[data-fx-stage]").innerHTML = FX.map((f, i) => `<figure class="fx-slide${i === 0 ? " on" : ""}" id="fx-p${i}" role="tabpanel" aria-labelledby="fx-t${i}"${i === 0 ? "" : " hidden"}>
      <span class="fx-img">${J.img(f.img, { want: 1600, sizes: "(min-width: 900px) 58vw, 100vw" })}</span>
      <figcaption><h3>${esc(f.k)}</h3><p>${esc(f.d)}</p><a href="${f.u}">${f.u.startsWith("page.html") ? "The library pages" : "More on Campus Life"}${icon("arrow")}</a></figcaption>
      <p class="fx-credit">Photo: ${esc(J.photo(f.img) ? J.photo(f.img).credit : "")}</p></figure>`).join("");
    fxSetup();

    /* events */
    const ups = I.events.filter((e) => (e.end || e.start) >= J.today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 6);
    $("[data-cal]").innerHTML = ups.map((e) => { const [, m, dd] = e.start.split("-"); return `<li class="cal-item kind-${J.slug(e.kind)}"><a href="${u.story(e.id)}">
      <span class="ci-date"><span class="ci-day num">${+dd}</span><span class="ci-mon">${J.monthName(+m - 1, true)} ${e.start.slice(0, 4)}</span></span>
      <span class="ci-kind tag">${esc(e.kind)}</span>
      <span class="ci-t">${esc(e.title)}</span>
      <span class="ci-h small mute">${esc(e.host)}${e.end ? " · until " + J.date(e.end, "dm") : ""}</span></a></li>`; }).join("");

    /* news: institutional stories only (no alumni, faculty-appointment or student items) */
    const latest = I.news.filter((n) => n.image && NEWS_CATS.includes(n.category) && n.id !== I.cover.essay).slice(0, 4);
    /* four equal stories: same photo ratio, same type, same reading line */
    $("[data-newsroom]").innerHTML = latest.map((n) => `<article class="nr-item">
      <a class="nr-plate plate" href="${u.story(n.id)}" tabindex="-1" aria-hidden="true">${J.newsImg(n)}</a>
      <p class="meta mute">${esc(n.category)} · ${J.date(n.date)}</p>
      <h3 class="nr-t"><a class="draw" href="${u.story(n.id)}">${esc(n.title)}</a></h3>
      ${n.standfirst ? `<p class="nr-dek">${esc(n.standfirst)}</p>` : ""}
      <a class="nr-go" href="${u.story(n.id)}" tabindex="-1" aria-hidden="true"><span>Read the story</span>${icon("arrow")}</a></article>`).join("");

    J.bgFilm($("[data-cover-film] video"));
  }

  /* Cinematic opening: rule → film aperture → motto + headline → finder. */
  function intro(delay) {
    const g = J.gsap; if (!g) return;
    const film = $("[data-cover-film]"), short = delay > 0;
    const tl = g.timeline({ delay, defaults: { ease: J.ease } });
    tl.fromTo(".cover-rule", { scaleX: 0 }, { scaleX: 1, duration: short ? 0.5 : 0.8, ease: "expo.inOut" }, 0)
      .fromTo(film, { clipPath: "inset(49.6% 0% 49.6% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: short ? 1.1 : 1.5, ease: "expo.inOut" }, short ? 0.2 : 0.55)
      .fromTo(film.querySelector("video"), { scale: 1.28 }, { scale: 1, duration: 2.4 }, short ? 0.2 : 0.55)
      .to(".cover-rule", { autoAlpha: 0, duration: 0.3 }, short ? 0.9 : 1.4)
      .fromTo(".utility", { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9 }, short ? 0.45 : 0.95)
      .fromTo(".site-header", { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1 }, short ? 0.5 : 1.0)
      .fromTo(".cover-scrim", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, short ? 0.6 : 1.1)
      .fromTo(".cover-issue span", { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07 }, short ? 0.8 : 1.35)
      .fromTo(".cover-motto", { autoAlpha: 0, y: 14, letterSpacing: "0.12em" }, { autoAlpha: 1, y: 0, letterSpacing: "0em", duration: 1.3 }, short ? 0.85 : 1.4);
    g.set(".cover-title", { visibility: "visible" });
    tl.add(J.linesIn($(".cover-en"), { stagger: 0.11, dur: 1.15 }), short ? 0.95 : 1.55)
      .fromTo(".cover-dek", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, short ? 1.2 : 1.9)
      .fromTo(".cover-base", { yPercent: 100 }, { yPercent: 0, duration: 1.1, ease: "expo.out" }, short ? 1.2 : 1.85);
    scenes();
  }

  function scenes() {
    const g = J.gsap; if (!g) return;
    /* cover parallax: the title drifts slower than the film as you leave */
    g.to(".cover-main", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: true } });
    g.to("[data-cover-film] video", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: true } });

    /* rankings: the headline figure lands with a red rule; rows draw their rules in sequence */
    J.rankFigIn();
    /* campus facilities: the stage opens from the bottom, the list rows follow */
    g.fromTo(".fx-stage", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: ".fx", start: "top 85%", once: true } });
    g.fromTo(".fx-tab", { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: J.ease, stagger: 0.06, delay: 0.3, scrollTrigger: { trigger: ".fx", start: "top 85%", once: true } });
    g.fromTo(".rk-row", { "--rw": 0, autoAlpha: 0, x: 24 }, { "--rw": 1, autoAlpha: 1, x: 0, duration: 0.8, ease: J.ease, stagger: 0.07, scrollTrigger: { trigger: ".rk-list", start: "top 94%", once: true } });
    g.fromTo(".adv-i", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, stagger: 0.08, scrollTrigger: { trigger: ".adv-list", start: "top 95%", once: true } });

    J.carousel($(".prog-sec"));
    J.inkReveal($("[data-brief]"));

    /* essay plate drifts */
    g.fromTo(".ef-plate img", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".essay-feature", start: "top bottom", end: "bottom top", scrub: true } });

    /* events: rows and day numerals roll up together */
    g.fromTo(".cal-item", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: J.ease, stagger: 0.06, scrollTrigger: { trigger: ".cal-list", start: "top 95%", once: true } });
    g.utils.toArray(".ci-day").forEach((n) => J.countUp(n, { trigger: n, start: "top 97%", once: true }));
  }

  /* Facilities tabs: click, hover (fine pointers) or arrow keys pick a facility; while the section is in view and
     nobody is pointing at it, it moves on every 6 s (the red bar under the active row shows the time). */
  function fxSetup() {
    const box = $("[data-fx]"); if (!box) return;
    const tabs = $$(".fx-tab", box), slides = $$(".fx-slide", box), g = J.gsap;
    let cur = 0, timer = 0, inView = false, held = false;
    const DUR = 6000;
    const show = (i, user) => {
      if (i === cur) return;
      const prev = slides[cur], next = slides[i];
      tabs[cur].setAttribute("aria-selected", "false"); tabs[cur].tabIndex = -1;
      tabs[i].setAttribute("aria-selected", "true"); tabs[i].tabIndex = 0;
      next.hidden = false; next.classList.add("on"); prev.classList.remove("on");
      if (g) {
        g.killTweensOf([prev, next]);
        g.set(next, { zIndex: 2 }); g.set(prev, { zIndex: 1 });
        g.fromTo(next, { clipPath: i > cur ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut", onComplete: () => { if (!prev.classList.contains("on")) prev.hidden = true; g.set(next, { clearProps: "clipPath" }); } });
        g.fromTo(J.$("img", next), { scale: 1.14 }, { scale: 1, duration: 1.6, ease: J.ease });
        g.fromTo(J.$("figcaption", next).children, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, delay: 0.45, ease: J.ease });
      } else prev.hidden = true;
      cur = i;
      if (user) stop(); else arm();
    };
    const stop = () => { clearTimeout(timer); box.classList.remove("running"); };
    const arm = () => {
      stop();
      if (J.rm || !inView || held) return;
      void box.offsetWidth; box.classList.add("running");
      timer = setTimeout(() => show((cur + 1) % tabs.length), DUR);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => { show(i, true); held = true; });
      if (!J.touch) t.addEventListener("mouseenter", () => show(i, true));
      t.addEventListener("keydown", (e) => {
        const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
        e.preventDefault(); const n = (cur + k + tabs.length) % tabs.length; show(n, true); held = true; tabs[n].focus();
      });
    });
    box.addEventListener("mouseenter", () => { held = true; stop(); });
    box.addEventListener("mouseleave", () => { held = false; arm(); });
    box.addEventListener("focusin", () => { held = true; stop(); });
    new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (inView) arm(); else stop(); }, { threshold: 0.35 }).observe(box);
  }

  J.page(render, intro);

  /* Finder submit: send the audience to the programmes page. */
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-cover-finder]"); if (!f) return;
    e.preventDefault();
    const url = `programmes.html?for=${encodeURIComponent($("[data-aud]").value)}#track`;
    const a = document.createElement("a"); a.href = url; document.body.appendChild(a); a.click(); a.remove();
  });
})();
