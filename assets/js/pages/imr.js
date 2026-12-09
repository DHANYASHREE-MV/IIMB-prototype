/* Journal — IIMB Management Review (imr.html), 9 Dec 2026. Reached from Research › Journal, as in the official
   Journal menu. All text from https://www.iimb.ac.in/imr/ (data/imr.js).
   cover: the journal drawn as its current issue · figures as six big numbers · the September 2026 contents ·
   aims, publication and copyright as an accordion · milestones as a year line · editors · journal links */
(() => {
  const { I, $, $$, esc, icon } = J;
  const D = I.imr;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const btn = (u, t, cls = "") => ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`, `btn ${cls}`);
  const sec = (id, cls, inner, label) => `<section class="im-sec ${cls}" id="${id}" data-keep-bg aria-label="${esc(label)}"><div class="wrap">${inner}</div></section>`;
  const h2 = (t) => `<h2 class="im-h2" data-split>${esc(t)}</h2>`;
  const fmt = (n) => Number(n).toLocaleString("en-IN");

  function render() {
    document.body.classList.add("im-page");
    const is = D.issue;
    const all = is.groups.flatMap(([, a]) => a).length;

    const cover = `<header class="im-hero" data-keep-bg>
      <div class="wrap im-hero-in">
        <div class="im-hero-tx">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="research.html">Research</a><span aria-hidden="true">/</span><span>Journal</span></nav>
          <p class="im-k" data-intro>Journal · ${esc(D.subtitle)}</p>
          <h1 class="im-t" data-intro>IIMB Management Review</h1>
          <p class="im-lede" data-intro>${esc(D.about)}</p>
          <div class="im-cta" data-intro>${btn(D.sd, "Read the journal", "im-btn")}${btn(D.submit, "Submit your manuscript", "im-btn im-btn-2")}</div>
        </div>
        <a class="im-book" href="${esc(is.u)}" target="_blank" rel="noopener" data-keep aria-label="${esc(is.t)}, on ScienceDirect">
          <span class="im-book-spine" aria-hidden="true"></span>
          <span class="im-book-face">
            <span class="im-book-top"><img src="assets/brand/iimb-monogram-white-320.png" width="320" height="245" alt=""><span>IIMB<br>Management<br>Review</span></span>
            <span class="im-book-theme">${esc(is.theme)}</span>
            <span class="im-book-foot"><span>${esc(is.vol)}</span><span>${esc(is.date)}</span></span>
          </span>
        </a>
      </div>
    </header>`;

    const figs = sec("figures", "im-figs bg-cream", `${h2("IMR Metrics")}
      <ul class="im-fig-g">${D.metrics.map(([n, u, t], i) => `<li style="--i:${i}" data-fade><b class="num" data-count="${esc(n)}">${esc(n.includes(".") ? n : fmt(n))}</b><span class="im-fig-u">${esc(u)}</span><span class="im-fig-t">${esc(t)}</span></li>`).join("")}</ul>
      <p class="im-open">${esc(D.open)}</p>`, "IMR Metrics");

    let k = 0;
    const issue = sec("issue", "im-issue bg-white", `<div class="im-issue-head">${h2("Current Issue")}
        <p class="im-issue-meta"><span>${esc(is.vol)}</span><span>${esc(is.date)}</span><span>${all} articles</span></p></div>
      <p class="im-issue-theme">${esc(is.theme)}</p>
      <div class="im-toc">${is.groups.map(([g, a]) => `<div class="im-toc-g"><h3>${esc(g)}</h3><ol>${a.map(([who, t]) => `<li data-fade><span class="im-toc-n num">${String(++k).padStart(2, "0")}</span><span class="im-toc-t">${esc(t)}</span><span class="im-toc-a">${esc(who)}</span></li>`).join("")}</ol></div>`).join("")}</div>
      <p class="im-more">${btn(is.u, "Read this issue on ScienceDirect", "im-btn")}</p>`, "Current Issue");

    const info = sec("about-imr", "im-info bg-cream", `${h2("About the journal")}
      <div class="im-acc">${D.info.map(([t, x], i) => `<details class="im-acc-i"${i === 0 ? " open" : ""}><summary><span>${esc(t)}</span>${icon("plus")}</summary><p>${esc(x)}</p></details>`).join("")}</div>`, "About the journal");

    const miles = sec("milestones", "im-miles bg-white", `${h2("IIMB Management Review – Milestones")}
      <ol class="im-line">${D.milestones.map(([y, t], i) => `<li style="--i:${i}" data-fade><span class="im-yr num">${esc(y)}</span><p>${esc(t)}</p></li>`).join("")}</ol>`, "Milestones");

    const eds = sec("editors", "im-eds bg-cream", `${h2("IIMB Management Review – List of Editors")}
      <ol class="im-ed-g">${D.editors.map(([n, a, t], i) => `<li data-fade${i === D.editors.length - 1 ? ' class="now"' : ""}><span class="im-ed-t">${esc(t)}</span><span class="im-ed-n">${esc(n)}</span><span class="im-ed-a">${esc(a)}</span></li>`).join("")}</ol>`, "Editors");

    const links = sec("journal-links", "im-links bg-white", `${h2("Journal links")}
      <ul class="im-link-g">${D.links.map(([t, u], i) => `<li data-fade>${ext(u, `<span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(t)}</span>${icon("arrow-up")}`, "im-link")}</li>`).join("")}
        <li data-fade>${ext(D.video[1], `<span class="num">${String(D.links.length + 1).padStart(2, "0")}</span><span>${esc(D.video[0])}</span>${icon("arrow-up")}`, "im-link")}</li></ul>
      <p class="im-social">Follow IMR: ${D.social.map(([t, u]) => ext(u, esc(t), "ulink")).join(" · ")}</p>
      <p class="src">Text from <a class="ulink" href="${esc(D.src)}" target="_blank" rel="noopener">IIMB Management Review</a> on iimb.ac.in (read ${esc(D.read)}).</p>`, "Journal links");

    $("[data-imr]").innerHTML = cover + figs + issue + info + miles + eds + links;
    J.hangIndex && J.hangIndex([["figures", "IMR Metrics"], ["issue", "Current Issue"], ["about-imr", "About the journal"], ["milestones", "Milestones"], ["editors", "List of Editors"], ["journal-links", "Journal links"]].map(([id, t]) => ({ id, t })), { label: "Journal · On this page" });
    count();
  }

  /* the six figures count up once, when they come into view */
  function count() {
    const els = $$("[data-count]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, raw = el.dataset.count, end = parseFloat(raw), dec = raw.includes(".") ? 1 : 0, t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1400), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = dec ? v.toFixed(1) : Math.round(v).toLocaleString("en-IN"); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  }

  J.page(render);
})();
