/* Home — cover film, the institution in brief, rankings, programmes carousel, ideas, people, engagement, events, news */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const NEWS_CATS = ["Rankings", "Research", "Programmes", "Partnerships", "Centres", "Institution"]; // institutional news only
  
  function render() {
    /* finder */
    const sel = $("[data-aud]");
    if (sel) { sel.innerHTML = I.audiences.map((a) => `<option value="${a.id}">${esc(a.t)}</option>`).join(""); sel.value = "graduate"; }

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

    /* insights from our faculty (iimb.ac.in homepage) */
    $("[data-insights]").innerHTML = (I.insights || []).map((x) => { const f = J.fac(x.fac); return `<article class="in2">
        <a class="in2-img" href="${x.u}" tabindex="-1" aria-hidden="true">${f ? J.face(f.id) : ""}</a>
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

    /* campus facilities: a ring of photographs that turns in 3D */
    $("[data-fr-ring]").innerHTML = (I.facilitiesHome || []).map((f) => `<li class="fr-c"><a href="${f.u}" draggable="false">${J.img(f.img, { want: 1600, alt: "", sizes: "(min-width: 752px) 46vw, 76vw" })}<h3>${esc(f.k)}</h3></a></li>`).join("");
    facilityRing();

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
    /* the film starts at once, from its first frame, as on iimb.ac.in: no reveal, zoom or overlay */
    const v = film && film.querySelector("video"); if (v) g.delayedCall(delay || 0, () => { try { v.currentTime = 0; } catch (e) {} });
    tl.fromTo(".utility", { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9 }, short ? 0.45 : 0.95)
      .fromTo(".site-header", { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1 }, short ? 0.5 : 1.0);
    g.set(".cover-title", { visibility: "visible" });
    scenes();
  }

  function scenes() {
    const g = J.gsap; if (!g) return;
    /* cover parallax: the title drifts slower than the film as you leave */

    /* rankings: the headline figure lands with a red rule; rows draw their rules in sequence */
    J.rankFigIn();
    g.fromTo(".rk-row", { "--rw": 0, autoAlpha: 0, x: 24 }, { "--rw": 1, autoAlpha: 1, x: 0, duration: 0.8, ease: J.ease, stagger: 0.07, scrollTrigger: { trigger: ".rk-list", start: "top 94%", once: true } });
    g.fromTo(".adv-i", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, stagger: 0.08, scrollTrigger: { trigger: ".adv-list", start: "top 95%", once: true } });

    J.carousel($(".prog-sec"));
    J.inkReveal($("[data-brief]"));


    /* events: rows and day numerals roll up together */
    g.fromTo(".cal-item", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: J.ease, stagger: 0.06, scrollTrigger: { trigger: ".cal-list", start: "top 95%", once: true } });
    g.utils.toArray(".ci-day").forEach((n) => J.countUp(n, { trigger: n, start: "top 97%", once: true }));
  }

  /* Campus facilities ring: drag it, use the arrows, or let it turn; the text follows the photograph in front. */
  function facilityRing() {
    const box = $("[data-fr]"), view = $("[data-fr-view]"), ring = $("[data-fr-ring]"), cards = $$(".fr-c", ring), text = $("[data-fr-d]"), F = I.facilitiesHome || [], N = cards.length;
    if (!N) return;
    const STEP = 360 / N, snap = (v) => Math.round(v / STEP) * STEP;
    let at = J.rm ? 0 : 2 * STEP, to = at, front = -1, idle = 0, last = 0, raf = 0, met = false, down = false, held = false, x0 = 0, v = 0, moved = 0;
    const turn = (s) => { to = snap(to) - s * STEP; idle = 0; };
    text.innerHTML = F.map((f) => `<span hidden>${esc(f.d)}</span>`).join("");
    function paint() {
      const R = cards[0].offsetWidth * 1.16;
      ring.style.transform = `translateZ(${-R}px) rotateX(-4deg) rotateY(${at}deg)`;
      cards.forEach((c, i) => {
        const a = ((i * STEP + at) % 360 + 540) % 360 - 180, k = Math.cos(a * Math.PI / 180);
        c.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px) rotateY(${-a * .62}deg)`;
        c.style.setProperty("--s", (.5 - k * .5).toFixed(2)); c.style.pointerEvents = k > .3 ? "" : "none";
      });
      const n = ((Math.round(-at / STEP) % N) + N) % N;
      if (n === front) return;
      front = n; [...text.children].forEach((s, i) => { s.hidden = i !== n; });
      if (!J.rm) text.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" });
    }
    function frame(now) {
      const dt = Math.min(.1, Math.max(0, now - last) / 1000); last = now;
      if (down || held || box.querySelector(":focus-visible")) idle = 0; else if ((idle += dt) > 4.5 && !J.rm) turn(1);
      at = J.rm ? to : at + (to - at) * (1 - Math.exp(-dt * 4.5)); paint(); raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (!e.isIntersecting) return; if (!met) { met = true; to = 0; } last = performance.now(); raf = requestAnimationFrame(frame); }).observe(view);
    $("[data-fr-prev]").addEventListener("click", () => turn(-1)); $("[data-fr-next]").addEventListener("click", () => turn(1));
    view.addEventListener("pointerenter", (e) => { held = e.pointerType === "mouse"; }); view.addEventListener("pointerleave", () => { held = false; });
    view.addEventListener("pointerdown", (e) => { if (e.button) return; down = true; x0 = e.clientX; moved = v = 0; });
    addEventListener("pointermove", (e) => { if (!down) return; const d = e.clientX - x0; x0 = e.clientX; moved += Math.abs(d); if (moved > 5) { view.classList.add("drag"); v = d * .16; to += v; } }, { passive: true });
    const up = () => { if (!down) return; down = false; view.classList.remove("drag"); if (moved > 5) to = snap(to + v * 6); };
    addEventListener("pointerup", up); addEventListener("pointercancel", up);
    view.addEventListener("click", (e) => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); } }, true);
    view.addEventListener("dragstart", (e) => e.preventDefault());
    cards.forEach((c, i) => $("a", c).addEventListener("focus", (e) => { if (!e.target.matches(":focus-visible")) return; view.scrollLeft = 0; const a = -i * STEP; to = a + Math.round((to - a) / 360) * 360; }));
    paint();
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
