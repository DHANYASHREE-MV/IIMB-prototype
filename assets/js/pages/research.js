/* Research & Publications hub — 6 Dec 2026 rebuild for research students. Every line comes from iimb.ac.in/iimb-research
   and its sub-pages (IIMB.researchHub, IIMB.researchOfficial; see tools/research_dec06.py). Layout: a live "ideas network"
   hero with search across the whole collection, the collection in numbers, three ways in (read / attend and train /
   projects and people), the official introduction, seminars, upcoming events, workshops, journal article stories,
   the R&P Links collection, videos, partnerships, annual reports and the R&P contact. */
(() => {
  const { $, $$, u } = J;
  const X = IIMB.rxUI, H = IIMB.researchHub, R = IIMB.researchOfficial;
  const { esc, ico, paras, COLS, col, items, yearOf, story } = X;
  const L = (id) => `research-list.html?id=${id}`;
  const n = (id) => items(col(id)).length;
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* items per year, as a tiny bar chart */
  function spark(c) {
    const ys = items(c).map(yearOf).filter(Boolean);
    if (ys.length < 3) return "";
    const lo = Math.min(...ys), hi = Math.max(...ys), span = hi - lo + 1, cnt = Array(span).fill(0);
    ys.forEach((y) => cnt[y - lo]++);
    const mx = Math.max(...cnt);
    return `<span class="rh-spark" aria-hidden="true">${cnt.map((v) => `<i data-grow="y" style="height:${Math.max(4, (v / mx) * 100)}%"></i>`).join("")}</span><span class="rh-range">${lo}–${hi}</span>`;
  }

  function render() {
    $("[data-rh-lede]").textContent = H.intro[0] || "";
    if (H.ticker) { const t = $("[data-rh-ticker]"); t.href = H.ticker.u; const s = `<span>${esc(H.ticker.t)}</span><span aria-hidden="true">•</span>`; t.innerHTML = `<span class="rh-tk-lbl">Now</span><span class="rh-tk-track"><span class="rh-tk-run">${s.repeat(4)}</span><span class="rh-tk-run" aria-hidden="true">${s.repeat(4)}</span></span>`; }

    /* the collection in numbers (counted from the official lists) */
    const FIG = ["working-papers", "cases", "stories", "internal", "journal", "reports"];
    $("[data-rh-figs]").innerHTML = FIG.map((id) => { const c = col(id); return `<li><a href="${L(id)}"><span class="rh-fig-n num" data-count>${n(id)}</span><span class="rh-fig-l">${esc(c.short || c.t)}</span>${ico("arrow")}</a></li>`; }).join("");

    /* three ways in */
    const row = (h, t, k) => `<li><a href="${h}"><span>${esc(t)}</span>${k != null ? `<span class="rh-pn">${k}</span>` : ""}${ico("arrow")}</a></li>`;
    const PATHS = [
      { n: "01", t: "Read the research", d: "Journal publications, working papers, cases and books by IIMB faculty.", ph: H.stories[0] && H.stories[0].img,
        links: row(L("journal"), "Journal Publications", n("journal")) + row(L("working-papers"), "Working Papers", n("working-papers")) + row(L("cases"), "Management Cases (HBP, IVEY)", n("cases")) + row(L("books"), "Books", n("books")) + row(L("stories"), "Journal Articles", n("stories")) },
      { n: "02", t: "Attend and train", d: "The IIMB Seminar Series, upcoming events and the Research Methodology Workshops.", ph: H.news[0] && H.news[0].img,
        links: row("#seminars", "IIMB Seminar Series", H.seminars.length) + row("#events", "Upcoming events", H.events.length) + row("#workshops", "Research Methodology Workshops") + row(L("videos"), "Research Video", n("videos")) },
      { n: "03", t: "Projects and people", d: "Internal and external research projects, the annual R&P reports, and the doctoral programme.", ph: H.news[1] && H.news[1].img,
        links: row(L("internal"), "Internal Research Projects", n("internal")) + row(L("external"), "External Research Projects", n("external")) + row(L("reports"), "Annual Reports", n("reports")) + row(u.prog ? u.prog("phd") : "programme.html?id=phd", "PhD programme") + row("faculty.html", "Faculty List A to Z") },
    ];
    $("[data-rh-paths]").innerHTML = PATHS.map((p) => `<article class="rh-path"><div class="rh-path-ph">${p.ph ? `<img src="${esc(p.ph)}" alt="" loading="lazy">` : ""}</div><span class="rh-path-n" aria-hidden="true">${p.n}</span><h3 class="rh-path-t">${esc(p.t)}</h3><p class="rh-path-d">${esc(p.d)}</p><ul class="rh-path-l">${p.links}</ul></article>`).join("");

    /* official introduction, then the two workshop news items */
    $("[data-rh-about]").innerHTML = `<div class="rh-about-tx" data-fade>${H.intro.slice(1).map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;

    /* seminars */
    $("[data-rh-sem]").innerHTML = H.seminars.map((s) => { const d = s.iso ? new Date(s.iso) : null;
      return `<article class="rh-semc" data-sem>
        <div class="rh-date">${d ? `<span class="rh-dd">${d.getUTCDate()}</span><span class="rh-mm">${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}</span>` : ""}</div>
        <div class="rh-sem-b"><h3 class="rh-sem-t">${esc(s.t)}</h3>
          <p class="rh-sem-sp">${s.spU ? `<a href="${esc(s.spU)}" target="_blank" rel="noopener">${esc(s.sp)}</a>` : esc(s.sp)}<span>·</span>${s.affU ? `<a href="${esc(s.affU)}" target="_blank" rel="noopener">${esc(s.aff)}</a>` : esc(s.aff)}</p>
          <dl class="rh-sem-dl"><div><dt>Date &amp; time</dt><dd>${esc(s.when)}</dd></div><div><dt>Venue</dt><dd>${esc(s.venue)}</dd></div></dl>
          ${s.pdf ? `<a class="rx-act" href="${esc(s.pdf)}" target="_blank" rel="noopener">${esc(s.pdfT)} <span class="mute">(${esc(s.size)})</span>${ico("arrow-up")}</a>` : ""}</div></article>`; }).join("");

    /* upcoming events */
    $("[data-rh-ev]").innerHTML = H.events.map((e) => `<li class="rh-evi"><a href="${esc(e.u)}"><span class="rh-ev-d"><b>${esc(e.d)}</b><span>${esc(e.m)}</span></span><span class="rh-ev-t">${esc(e.t)}</span>${ico("arrow")}</a></li>`).join("");

    /* workshops: the two news items with photos, then the testimonial films */
    $("[data-rh-ws]").innerHTML = `<div class="rh-ws-news">${H.news.map((x) => `<a class="rh-wsn" href="${esc(x.u)}"><span class="rh-wsn-ph" data-plate><img src="${esc(x.img)}" alt="" loading="lazy"></span><span class="rh-wsn-t">${esc(x.t)}</span></a>`).join("")}</div>
      <h3 class="rh-sub">Research testimonial video</h3><div class="rh-reel" data-reel>${H.testimonials.map((v) => `<article class="rh-reel-i">${X.yt(v)}<p>${esc(v.t)}</p></article>`).join("")}</div>`;

    /* journal article stories: one large, five more */
    const st = H.stories.slice(0, 5);
    $("[data-rh-st]").innerHTML = st.map((x, i) => { const s = story(x);
      return `<a class="rh-stc${i === 0 ? " is-lead" : ""}" href="${esc(x.u)}"><span class="rh-stc-ph">${x.img ? `<img src="${esc(x.img)}" alt="${esc(x.alt)}" loading="lazy">` : ""}</span><span class="rh-stc-k">${esc(s.kind || "Journal Article")}</span><span class="rh-stc-t">${esc(s.title)}</span>${s.by ? `<span class="rh-stc-by">${esc(s.by)}</span>` : ""}</a>`; }).join("");

    /* the R&P Links collection */
    $("[data-rh-col]").innerHTML = COLS.filter((c) => c.id !== "stories" && c.id !== "videos").map((c) => `<li><a class="rh-colc" href="${L(c.id)}" data-bars><span class="rh-col-n num" data-count>${n(c.id)}</span><span class="rh-col-t">${esc(c.t)}</span>${spark(c)}<span class="rh-col-go">${ico("arrow")}</span></a></li>`).join("");

    /* research videos */
    $("[data-rh-vids]").innerHTML = H.videos.slice(0, 6).map((v, i) => `<article class="rh-vid${i === 0 ? " is-lead" : ""}">${X.yt(v)}<p>${esc(v.t)}</p></article>`).join("");

    /* partnerships */
    $("[data-rh-pt]").innerHTML = `<p class="rh-pt-lede" data-fade>${esc(H.partnerText)}</p><div class="rh-pt-g" data-stagger>${H.partners.map((p) => `<article class="rh-ptc"><span class="rh-pt-logo"><img src="${esc(p.logo)}" alt="" loading="lazy"></span><h3>${esc(p.t)}</h3>${p.body ? `<details class="rx-abs"><summary><span>About the MoU</span>${ico("plus")}</summary><div class="rx-abs-in">${paras(p.body)}</div></details>` : ""}<a class="rx-act" href="${esc(p.u)}" target="_blank" rel="noopener">On iimb.ac.in${ico("arrow-up")}</a></article>`).join("")}</div>`;

    /* annual reports: the text, then the shelf */
    $("[data-rh-ar]").innerHTML = `<p class="rh-ar-lede" data-fade>${esc(H.reportsText)}</p><div class="rh-shelf" data-shelf>${R.annualReports.map((a) => `<a class="rh-book" data-tilt href="${esc(a.pdf || a.u)}" target="_blank" rel="noopener"><img src="${esc(a.cover)}" alt="" loading="lazy"><span class="rh-book-y">${esc(yearOf(a) || "")}</span><span class="sr">${esc(X.reportTitle(a))}</span></a>`).join("")}</div>`;

    /* contact */
    const C = H.contact;
    $("[data-rh-ct]").innerHTML = `<div class="rh-ct-a" data-fade><p class="rh-ct-org">${esc(C.org)}</p><p>${esc(C.addr)}</p><p>${ico("mail")}${C.mail.map((m) => `<a href="mailto:${esc(m)}">${esc(m)}</a>`).join(", ")}</p><p class="rh-ct-ph">Phone: ${esc(C.phone)}</p></div>
      <div class="rh-ct-c" data-fade><p class="rh-ct-org">Research &amp; Publications Committee</p><ul data-stagger>${C.committee.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`;

    search();
    X.wire($("main"));
    net();
    J.hangIndex([["start", "Where to start"], ["about-research", "Research at IIMB"], ["seminars", "Seminar Series"], ["events", "Upcoming events"], ["workshops", "Workshops"], ["articles", "Journal Articles"], ["collection", "R&P Links"], ["videos", "Research Video"], ["partnership", "Partnership"], ["reports", "Annual Reports"], ["contact", "Contact"]].map(([id, t]) => ({ id, t })), { label: "Research · on this page", after: ".rh-figs-sec" });
  }

  /* search across all ~1,300 items */
  function search() {
    const f = $("[data-rh-search]"), q = $("#rh-q"), out = $("[data-rh-results]"), nn = $("[data-rh-search-n]");
    let tm;
    const run = () => {
      const s = q.value.trim(), hits = X.searchAll(s);
      if (s.length < 2) { out.hidden = true; nn.textContent = ""; return; }
      nn.textContent = `${hits.length} found`;
      const by = {}; hits.forEach((h) => (by[h.c.id] = (by[h.c.id] || 0) + 1));
      out.hidden = false;
      out.innerHTML = `<div class="rh-res-chips">${Object.entries(by).map(([id, k]) => `<a href="${L(id)}&q=${encodeURIComponent(s)}">${esc(col(id).short || col(id).t)} <b>${k}</b></a>`).join("")}</div>
        <ol class="rh-res-l">${hits.slice(0, 8).map(({ c, x }) => { const t = c.id === "stories" ? story(x).title : c.id === "reports" ? X.reportTitle(x) : x.t;
          return `<li><a href="${L(c.id)}&q=${encodeURIComponent(s)}"><span class="rh-res-k">${esc(c.kind)}</span><span class="rh-res-t">${esc(t)}</span><span class="rh-res-a">${esc(x.au || x.team || x.journal || "")}</span></a></li>`; }).join("") || `<li class="mute">Nothing matches “${esc(s)}”.</li>`}</ol>`;
      if (J.gsap && !J.rm) J.gsap.fromTo(out.querySelectorAll(".rh-res-l li, .rh-res-chips a"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.025, ease: J.ease });
    };
    q.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(run, 140); });
    f.addEventListener("submit", (e) => { e.preventDefault(); const h = X.searchAll(q.value)[0]; if (h) location.href = `${L(h.c.id)}&q=${encodeURIComponent(q.value.trim())}`; });
  }

  /* hero: a slow network of points that drift and link, drawn on canvas; pointer pulls nearby points */
  function net() {
    const cv = $("[data-rh-net]"); if (!cv) return;
    const cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    let W, Hh, P = [], mx = -1e4, my = -1e4, on = true, raf;
    const size = () => {
      const r = cv.getBoundingClientRect(); W = r.width; Hh = r.height; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const k = Math.round(Math.min(110, (W * Hh) / 11000));
      P = Array.from({ length: k }, () => ({ x: Math.random() * W, y: Math.random() * Hh, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: 1 + Math.random() * 1.8 }));
    };
    const draw = () => {
      cx.clearRect(0, 0, W, Hh);
      const D = 140;
      for (const p of P) {
        if (!J.rm) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > Hh) p.vy *= -1; }
        const dx = mx - p.x, dy = my - p.y, dd = Math.hypot(dx, dy);
        if (dd < 180 && !J.rm) { p.x += dx * 0.004; p.y += dy * 0.004; }
      }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < D) { cx.strokeStyle = `rgba(232,227,219,${(1 - d / D) * 0.22})`; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      for (const p of P) { const near = Math.hypot(mx - p.x, my - p.y) < 180; cx.fillStyle = near ? "rgba(255,255,255,.95)" : "rgba(232,227,219,.6)"; cx.beginPath(); cx.arc(p.x, p.y, near ? p.r + 1 : p.r, 0, 6.283); cx.fill(); }
      if (on && !J.rm) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener("resize", () => { size(); if (J.rm) draw(); });
    const hero = cv.parentElement;
    hero.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mx = my = -1e4; });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on && !J.rm) raf = requestAnimationFrame(draw); }).observe(cv);
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".rh-net", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.2, ease: "power2.out", delay });
    g.fromTo(".rh-ticker", { yPercent: 100 }, { yPercent: 0, duration: 1, ease: J.ease, delay: delay + 0.6 });
    g.fromTo(".rh-figs li", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: J.ease, delay: delay + 0.5 });
    /* sections */
    g.fromTo(".rh-path", { autoAlpha: 0, y: 60, rotate: 1.5 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, stagger: 0.12, ease: J.ease, scrollTrigger: { trigger: ".rh-paths", start: "top 85%", once: true } });
    g.fromTo(".rh-semc", { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.12, ease: J.ease, scrollTrigger: { trigger: ".rh-sem", start: "top 85%", once: true } });
    g.fromTo(".rh-date", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1, stagger: 0.12, ease: "expo.inOut", scrollTrigger: { trigger: ".rh-sem", start: "top 85%", once: true } });
    g.fromTo(".rh-ev", { "--line": 0 }, { "--line": 1, duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".rh-ev", start: "top 80%", once: true } });
    J.batchIn(".rh-evi");
    J.batchIn(".rh-stc");
    J.batchIn(".rh-colc");
    J.batchIn(".rh-vid");
    J.batchIn(".rh-reel-i");
    g.fromTo(".rh-book", { autoAlpha: 0, y: 40, rotateY: -35 }, { autoAlpha: 1, y: 0, rotateY: 0, duration: 1, stagger: 0.06, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: ".rh-shelf", start: "top 88%", once: true } });
    /* the lead story photo drifts as it scrolls */
    $$(".rh-stc.is-lead img, .rh-path-ph img").forEach((im) => g.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
    return tl;
  }
  J.page(render, intro);
})();
