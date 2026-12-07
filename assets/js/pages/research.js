/* Research & Publications landing — 7 Dec 2026. Every line comes from iimb.ac.in/iimb-research and its sub-pages
   (IIMB.researchHub, IIMB.researchOfficial; see tools/research_dec06.py and tools/research_hub_dec06.py).
   Layout: the official photo slider as the hero (each photo with its official caption) with search across the whole
   collection, the collection in numbers, the official introduction, a glimpse of every R&P list (count, years, a
   picture and its newest entries; the full list is its own page), upcoming events, partnerships and the R&P contact.
   Lists that have their own page are not repeated here. */
(() => {
  const { $, $$ } = J;
  const X = IIMB.rxUI, H = IIMB.researchHub, R = IIMB.researchOfficial;
  const { esc, ico, paras, col, items, yearOf, story } = X;
  const L = (id) => `research-list.html?id=${id}`;
  const n = (id) => items(col(id)).length;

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
    const d = $("[data-rh-date]"); if (d && H.scraped) d.textContent = new Date(H.scraped).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

    /* the collection in numbers (counted from the official lists) */
    const FIG = ["working-papers", "cases", "stories", "internal", "journal", "books"];
    $("[data-rh-figs]").innerHTML = FIG.map((id) => { const c = col(id); return `<li><a href="${L(id)}"><span class="rh-fig-n num" data-count>${n(id)}</span><span class="rh-fig-l">${esc(c.short || c.t)}</span>${ico("arrow")}</a></li>`; }).join("");

    /* official introduction */
    $("[data-rh-about]").innerHTML = `<div class="rh-about-tx" data-fade>${H.intro.slice(1).map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;

    /* a glimpse of every list: its count, years, a picture from it and its newest entries; the list itself is one click on */
    const GL = ["journal", "stories", "working-papers", "cases", "books", "reports", "internal", "external", "videos"];
    const pic = (c) => { const xs = items(c);
      if (c.id === "videos") return xs.slice(0, 1).map((v) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`);
      if (c.id === "stories") return xs.filter((x) => x.img).slice(0, 1).map((x) => x.img);
      return xs.filter((x) => x.cover).slice(0, 3).map((x) => x.cover); };
    const tt = (c, x) => c.id === "stories" ? story(x).title : c.id === "reports" ? X.reportTitle(x) : x.t;
    $("[data-rh-gl]").innerHTML = GL.map((id) => { const c = col(id), ps = pic(c), covers = c.id === "books" || c.id === "reports" || c.id === "journal";
      return `<li class="rh-glc${ps.length ? (covers ? " is-covers" : " is-photo") : " is-type"}"><a href="${L(id)}" data-bars>
        <span class="rh-gl-ph">${ps.length ? ps.map((im) => `<img src="${esc(im)}" alt="" loading="lazy">`).join("") : `<span class="rh-gl-big num">${n(id)}</span>`}</span>
        <span class="rh-gl-body">
          <span class="rh-gl-top"><span class="rh-gl-n num" data-count>${n(id)}</span><span class="rh-gl-t">${esc(c.t)}</span></span>
          ${spark(c)}
          <ol class="rh-gl-l">${items(c).slice(0, 3).map((x) => `<li>${esc(tt(c, x))}</li>`).join("")}</ol>
          <span class="rh-gl-go">Open ${esc(c.short || c.t)}${ico("arrow")}</span>
        </span></a></li>`; }).join("");

    /* upcoming events */
    $("[data-rh-ev]").innerHTML = H.events.map((e) => `<li class="rh-evi"><a href="${esc(e.u)}"><span class="rh-ev-d"><b>${esc(e.d)}</b><span>${esc(e.m)}</span></span><span class="rh-ev-t">${esc(e.t)}</span>${ico("arrow")}</a></li>`).join("");

    /* partnerships */
    $("[data-rh-pt]").innerHTML = `<p class="rh-pt-lede" data-fade>${esc(H.partnerText)}</p><div class="rh-pt-g" data-stagger>${H.partners.map((p) => `<article class="rh-ptc"><span class="rh-pt-logo"><img src="${esc(p.logo)}" alt="" loading="lazy"></span><h3>${esc(p.t)}</h3>${p.body ? `<details class="rx-abs"><summary><span>About the MoU</span>${ico("plus")}</summary><div class="rx-abs-in">${paras(p.body)}</div></details>` : ""}<a class="rx-act" href="${esc(p.u)}" target="_blank" rel="noopener">On iimb.ac.in${ico("arrow-up")}</a></article>`).join("")}</div>`;

    /* contact */
    const C = H.contact;
    $("[data-rh-ct]").innerHTML = `<div class="rh-ct-a" data-fade><p class="rh-ct-org">${esc(C.org)}</p><p>${esc(C.addr)}</p><p>${ico("mail")}${C.mail.map((m) => `<a href="mailto:${esc(m)}">${esc(m)}</a>`).join(", ")}</p><p class="rh-ct-ph">Phone: ${esc(C.phone)}</p></div>
      <div class="rh-ct-c" data-fade><p class="rh-ct-org">Research &amp; Publications Committee</p><ul data-stagger>${C.committee.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>`;

    search();
    X.wire($("main"));
    slides();
    J.hangIndex([["about-research", "Research at IIMB"], ["glimpse", "R&P Links"], ["events", "Upcoming events"], ["partnership", "Partnership"], ["contact", "Contact"]].map(([id, t]) => ({ id, t })), { label: "Research · on this page", after: ".rh-figs-sec" });
  }

  /* search across all ~1,500 items */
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

  /* hero: the photographs from the top of the official page, each with its official caption, cross-fading slowly */
  function slides() {
    const S = H.slides || [], box = $("[data-rh-slides]"), cap = $("[data-rh-cap-t]"), num = $("[data-rh-cap-n]"), bar = $("[data-rh-cap-bar]");
    if (!S.length) { $("[data-rh-cap]").hidden = true; return; }
    box.innerHTML = S.map((s, i) => `<figure class="rh-slide${i === 0 ? " on" : ""}"><img src="${esc(s.img)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join("");
    const figs = $$(".rh-slide", box), DUR = 6500;
    let k = 0, t0 = 0, raf = 0;
    const show = (i) => { k = (i + S.length) % S.length; figs.forEach((f, j) => f.classList.toggle("on", j === k)); cap.textContent = S[k].cap; num.textContent = `${String(k + 1).padStart(2, "0")} / ${String(S.length).padStart(2, "0")}`; t0 = performance.now(); bar.style.transform = "scaleX(0)"; };
    const tick = (t) => { const p = Math.min(1, (t - t0) / DUR); bar.style.transform = `scaleX(${p})`; if (p >= 1) show(k + 1); raf = requestAnimationFrame(tick); };
    show(0);
    $("[data-rh-prev]").addEventListener("click", () => show(k - 1));
    $("[data-rh-next]").addEventListener("click", () => show(k + 1));
    if (!J.rm) new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }).observe(box);
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".rh-slides", { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 2.2, ease: "power2.out", delay });
    g.fromTo(".rh-ticker", { yPercent: 100 }, { yPercent: 0, duration: 1, ease: J.ease, delay: delay + 0.6 });
    g.fromTo(".rh-figs li", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: J.ease, delay: delay + 0.5 });
    g.fromTo(".rh-ev", { "--line": 0 }, { "--line": 1, duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".rh-ev", start: "top 80%", once: true } });
    J.batchIn(".rh-evi");
    /* the glimpse cards rise one after another; their pictures settle in as they arrive */
    g.fromTo(".rh-glc", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: ".rh-gl", start: "top 85%", once: true } });
    g.fromTo(".rh-gl-ph img", { scale: 1.18 }, { scale: 1, duration: 1.6, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: ".rh-gl", start: "top 85%", once: true } });
    return tl;
  }
  J.page(render, intro);
})();
