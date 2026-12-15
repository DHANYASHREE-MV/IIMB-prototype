/* Centres of Excellence — 6 Dec 2026 rebuild from iimb.ac.in/centres-of-excellence (IIMB.centresIndex, tools/centres_dec06.py).
   A drifting photo mosaic hero, the official overview, then every centre with its official summary and photo, and the
   initiatives; filter by kind and search across centre names and the titles of all their pages. */
(() => {
  const { $, $$, esc, icon } = J;
  const X = IIMB.centresIndex;
  const KIND = { centre: "Centre of Excellence", initiative: "Initiative", incubator: "Incubator" };
  const st = { kind: "all", q: "" };
  const norm = (u) => String(u || "").replace(/^http:/, "https:").replace("//nsrcel", "//www.nsrcel").replace(/\/$/, "");

  /* the official overview: intro paragraphs, then per centre a photo, a name, a summary and a link */
  function parse() {
    const t = document.createElement("template"); t.innerHTML = X.landing;
    const intro = [], by = {}; let img = null, curC = null, seenOverview = false;
    [...t.content.children].forEach((el) => {
      /* the official page now wraps each "Read More" link in a paragraph */
      if (el.tagName === "P" && el.children.length === 1 && el.firstElementChild.tagName === "A" && /^read more$/i.test(el.textContent.trim())) el = el.firstElementChild;
      if (el.tagName === "H2") { const s = el.textContent.trim(); if (s === "Overview") { seenOverview = true; return; } if (s === "Centres of Excellence") return; curC = { name: s, img, sum: [] }; img = null; return; }
      if (el.tagName === "IMG") { img = el.getAttribute("src"); return; }
      if (el.tagName === "A" && curC) { const c = X.centres.find((k) => norm(k.url) === norm(el.getAttribute("href")) || norm(el.getAttribute("href")).startsWith(norm(k.url))); if (c) by[c.id] = curC; curC = null; return; }
      if (el.tagName === "P") { if (curC) curC.sum.push(el.textContent.trim()); else if (seenOverview) intro.push(el.textContent.trim()); }
    });
    return { intro, by };
  }

  function render() {
    const { intro, by } = parse();
    const cs = X.centres.map((c) => ({ ...c, off: by[c.id], hay: (c.name + " " + c.pages.map((p) => p.t).join(" ")).toLowerCase() }));
    const centres = cs.filter((c) => by[c.id]), inits = cs.filter((c) => !by[c.id]);
    const total = cs.reduce((a, c) => a + c.n, 0);

    /* 14 Dec: the page shows what iimb.ac.in/centres-of-excellence shows: the overview and its centres, in its order */
    $("[data-cl-figs]").hidden = true;
    void inits; void total;
    const pics = cs.map((c) => (c.off && c.off.img) || c.img).filter(Boolean);
    $("[data-cl-mosaic]").innerHTML = [0, 1, 2].map((col) => `<div class="cl-col cl-col-${col}">${[...pics, ...pics].filter((_, i) => i % 3 === col).map((s) => `<span><img src="${esc(s)}" alt="" loading="lazy"></span>`).join("")}</div>`).join("");
    $("[data-cl-ov]").innerHTML = intro.map((p) => `<p data-fade>${esc(p)}</p>`).join("");
    $("[data-cl-kinds]").hidden = true;

    const card = (c, i) => { const ph = (c.off && c.off.img) || c.img; const sum = c.off ? c.off.sum.join(" ") : "";
      return `<li class="cl-card" data-key="${c.id}"><a href="${J.u.centre(c.id)}"${J.centreOut[c.id] ? ' class="ext"' : ""}><span class="cl-ph">${ph ? `<img src="${esc(ph)}" alt="" loading="lazy">` : ""}<span class="cl-n">${String(i + 1).padStart(2, "0")}</span></span>
<span class="cl-t">${esc(c.off ? c.off.name : c.name)}</span>${sum ? `<span class="cl-s">${esc(sum)}</span>` : ""}
        <span class="cl-hit" data-hit></span><span class="cl-go">Read More${icon(J.centreOut[c.id] ? "arrow-up" : "arrow")}</span></a></li>`; };
    const draw = () => {
      const q = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      const ok = (c) => (st.kind === "all" || (st.kind === "centre" ? !!c.off : !c.off)) && q.every((w) => c.hay.includes(w));
      const A = centres.filter(ok), B = [];
      $("[data-cl-found]").textContent = A.length === centres.length ? "" : `${A.length} of ${centres.length}`;
      $("[data-cl-groups]").innerHTML = `${A.length ? `<ul class="cl-grid">${A.map(card).join("")}</ul>` : ""}${B.length ? `<h3 class="cl-gh">Initiatives <span>${B.length}</span></h3><ul class="cl-grid cl-grid-i">${B.map(card).join("")}</ul>` : ""}${!A.length && !B.length ? `<p class="rl-none">Nothing matches.</p>` : ""}`;
      if (q.length) $$("[data-hit]").forEach((h) => { const c = cs.find((x) => x.id === h.closest("[data-key]").dataset.key); const hits = c.pages.filter((p) => q.every((w) => p.t.toLowerCase().includes(w))).slice(0, 3); h.innerHTML = hits.map((p) => `<span>Page: ${esc(p.t)}</span>`).join(""); });
      const g = J.gsap; if (g && !J.rm) g.fromTo($$(".cl-card"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.035, ease: J.ease });
    };
    draw();
    let tm; $("[data-cl-q]").addEventListener("input", (e) => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); draw(); }, 150); });
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".cl-col", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, stagger: 0.2, delay });
    if (!J.rm) { g.to(".cl-col-0, .cl-col-2", { yPercent: -50, duration: 60, ease: "none", repeat: -1 }); g.fromTo(".cl-col-1", { yPercent: -50 }, { yPercent: 0, duration: 60, ease: "none", repeat: -1 }); }
    return tl;
  }
  J.page(render, intro);
})();
