/* Centre page — 6 Dec 2026 rebuild. Every page of the centre's official site (microsite or iimb.ac.in pages), verbatim,
   from data/centres/<id>.js (tools/centres_dec06.py), loaded on demand. A photo hero that cross-fades the centre's own
   slider images, a sticky bar with every official page, pages switched in place (with history), galleries with a
   lightbox, embedded films, tables, and documents. */
(() => {
  const { $, $$, esc, icon } = J;
  const IDX = IIMB.centresIndex;
  const ALIAS = { "tony-james-centre": "tony-james", "centre-for-public-policy": "cpp", "israel": "israel-centre", "health-economics-policy": "chep" };
  const KIND = { centre: "Centre of Excellence", initiative: "Initiative", incubator: "Incubator" };
  /* a centre with its own IIMB website opens there */
  const asked = ALIAS[J.param("id")] || J.param("id");
  if (J.centreOut[asked]) { location.replace(J.centreOut[asked]); return; }
  let C = null, D = null, cur = null, slideT = null, lbList = [], lbI = 0;

  const norm = (u) => String(u || "").replace(/^http:/, "https:").replace("//iimb.ac.in", "//www.iimb.ac.in").replace("/index.php/", "/").replace(/#.*$/, "").replace(/\/$/, "");
  const pageByUrl = (u) => D && D.pages.find((p) => norm(p.url) === norm(u));
  const href = (slug) => `centre.html?id=${C.id}${slug && slug !== "home" ? `&p=${encodeURIComponent(slug)}` : ""}`;

  function shell() {
    const id = ALIAS[J.param("id")] || J.param("id") || "cpp";
    C = IDX.centres.find((c) => c.id === id) || IDX.centres.find((c) => c.id === "cpp");
    C.name = C.name.trim();
    document.title = `${C.name} — IIM Bangalore`;
    $("[data-cx-crumb]").textContent = C.name;
    $("[data-cx-kind]").textContent = KIND[C.kind] || "Centre";
    const h = $("[data-cx-name]"); h.textContent = C.name; h.setAttribute("data-intro", ""); h.setAttribute("data-split", "");
    $("[data-cx-meta]").innerHTML = `${C.kind === "incubator" ? "On its own website, " : ""}<a href="${esc(C.url)}">${esc(C.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>${C.n > 1 ? ` · ${C.n} pages` : ""}`;
    /* a centre with its own design may set its own tab wording (e.g. an all-capitals official title in title case) */
    const DZt = window.CX_DESIGN && window.CX_DESIGN[C.id];
    $("[data-centre]").dataset.cxId = C.id;
    /* ... and its own tab order (e.g. a message moved next to the Overview) */
    const ordered = (list) => (DZt && DZt.order ? DZt.order(list) : list);
    $("[data-cx-tabs]").innerHTML = ordered(C.pages).map((p) => `<li><a href="${href(p.slug)}" data-go="${esc(p.slug)}">${esc(DZt && DZt.tab ? DZt.tab(label(p)) : label(p))}</a></li>`).join("");
    slides(photos());
  }

  /* tab labels: the page's own title, shortened where it only repeats the centre's name */
  function label(p) {
    if (p.slug === "home") return "Overview";
    const same = (x) => (x || "").trim().toLowerCase();
    const L = C.pages, at = L.findIndex((q) => q.slug === p.slug);
    const twin = L.some((q, i) => i < at && same(q.t) === same(p.t));
    const t = p.t && same(p.t) !== same(C.name) && !twin ? p.t : p.slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
    return t.length > 42 ? t.slice(0, 40).replace(/\s+\S*$/, "") + "…" : t;
  }

  /* logos, posters and report covers (very wide or tall) are marked so a design can show them whole */
  function markFit(box) { $$(".cx-slide img", box).forEach((im) => { const fit = () => { const r = im.naturalWidth / (im.naturalHeight || 1); if (r > 2.2 || r < 0.9) im.parentNode.classList.add("is-fit"); }; if (im.complete) fit(); else im.addEventListener("load", fit, { once: true }); }); }

  /* a designed centre may name its own photo set from its official pages; otherwise the centre's listed photos */
  function photos() { const Z = window.CX_DESIGN && window.CX_DESIGN[C.id]; let L = null; if (Z && Z.photos) { try { L = Z.photos(IIMB.centrePages && IIMB.centrePages[C.id]); } catch (e) { L = null; } } return L && L.length ? L : C.imgs || []; }

  function slides(imgs) {
    const box = $("[data-cx-slides]"), dots = $("[data-cx-dots]");
    clearInterval(slideT); dots.innerHTML = "";
    const list = [...new Set(imgs)].slice(0, 8);
    if (!list.length) { box.classList.add("is-empty"); return; }
    box.innerHTML = list.map((s, i) => `<span class="cx-slide${i === 0 ? " is-on" : ""}"><img src="${esc(s)}" alt="" ${i ? 'loading="lazy"' : ""}></span>`).join("");
    markFit(box);
    if (list.length < 2) return;
    dots.innerHTML = list.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}"${i === 0 ? ' aria-current="true"' : ""} data-slide="${i}"></button>`).join("");
    let k = 0;
    const go = (n) => { const ss = $$(".cx-slide", box), dd = $$("[data-slide]", dots); ss[k].classList.remove("is-on"); dd[k].removeAttribute("aria-current"); k = (n + ss.length) % ss.length; ss[k].classList.add("is-on"); dd[k].setAttribute("aria-current", "true"); };
    dots.onclick = (e) => { const b = e.target.closest("[data-slide]"); if (b) { go(+b.dataset.slide); clearInterval(slideT); } };
    if (!J.rm) slideT = setInterval(() => go(k + 1), 5200);
  }

  /* make the official HTML at home here: internal links, galleries, films, tables, documents */
  function enhance(p) {
    const t = document.createElement("template");
    t.innerHTML = p.h;
    const f = t.content;
    /* the page title is shown above; drop a first heading that repeats it */
    /* the opening run of slider images on the overview page is the hero; keep the rest */
    if (p.slug === "home") { let n = f.firstElementChild; const run = []; while (n && n.tagName === "IMG") { run.push(n); n = n.nextElementSibling; } if (run.length > 1) run.forEach((x) => x.remove()); }
    /* line breaks between blocks only make gaps */
    [...f.children].filter((x) => x.tagName === "BR").forEach((x) => x.remove());
    const nt = (s) => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
    const h0 = f.querySelector("h2");
    if (h0 && h0.parentNode === f && [...f.children].indexOf(h0) < 2 && [nt(p.t), nt(C.name)].includes(nt(h0.textContent))) h0.remove();
    f.querySelectorAll("a[href]").forEach((a) => {
      const pg = pageByUrl(a.getAttribute("href"));
      if (pg) { a.setAttribute("href", href(pg.slug)); a.dataset.go = pg.slug; }
      else if (/\.(pdf|docx?|pptx?|xlsx?)(\?|$)/i.test(a.getAttribute("href"))) { a.classList.add("cx-file"); a.target = "_blank"; a.rel = "noopener"; }
      else if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; }
    });
    /* runs of images: three or more become a gallery, one or two become figures */
    let el = f.firstElementChild;
    while (el) {
      if (el.tagName === "IMG") {
        const run = [el]; let n = el.nextElementSibling;
        while (n && n.tagName === "IMG") { run.push(n); n = n.nextElementSibling; }
        const box = document.createElement("div");
        box.className = run.length >= 3 ? "cx-gal" : "cx-figs";
        el.before(box);
        run.forEach((im) => { const b = document.createElement("button"); b.type = "button"; b.className = "cx-ph"; b.dataset.lb = ""; b.append(im); box.append(b); });
        el = box.nextElementSibling; continue;
      }
      el = el.nextElementSibling;
    }
    f.querySelectorAll("p > img, li > img, td > img").forEach((im) => { if (!im.closest("a")) { const b = document.createElement("button"); b.type = "button"; b.className = "cx-ph cx-ph-in"; b.dataset.lb = ""; im.before(b); b.append(im); } });
    f.querySelectorAll("iframe").forEach((x) => { const w = document.createElement("div"); w.className = "cx-embed"; x.before(w); w.append(x); });
    f.querySelectorAll("table").forEach((x) => { const w = document.createElement("div"); w.className = "cx-table"; x.before(w); w.append(x); });
    f.querySelectorAll("img").forEach((im) => {
      im.addEventListener("error", () => { const b = im.closest(".cx-ph") || im; b.remove(); }, { once: true });
      /* logos and wide banners are shown whole, not cropped */
      const fit = () => { const r = im.naturalWidth / (im.naturalHeight || 1); if (/logo/i.test(im.getAttribute("src")) || r > 2.2) (im.closest(".cx-ph") || im).classList.add("cx-logo"); };
      if (/logo/i.test(im.getAttribute("src"))) fit(); else im.addEventListener("load", fit, { once: true });
    });
    const d = document.createElement("div"); d.append(f);
    return d.innerHTML;
  }

  function show(slug, push) {
    const p = D.pages.find((x) => x.slug === slug) || D.pages[0];
    cur = p;
    const box = $("[data-cx-page]");
    /* a centre with its own design (centre-<id>.js) draws its pages itself; any failure falls back to the generic view */
    let designed = null;
    const DZ = window.CX_DESIGN && window.CX_DESIGN[C.id];
    if (DZ) { try { designed = DZ.render(p, { href, pageByUrl, C, D }); } catch (err) { console.warn("centre design:", err); designed = null; } }
    $("[data-centre]").classList.toggle("cx-designed", !!designed);
    /* a designed centre may give each section its own hero picture; otherwise the centre's photo set is shown */
    let hx = null;
    if (designed && DZ.hero) { try { hx = DZ.hero(p, { href, pageByUrl, C, D }); } catch (err) { hx = null; } }
    const hb = $("[data-cx-slides]");
    if (hx) { clearInterval(slideT); $("[data-cx-dots]").innerHTML = ""; hb.classList.remove("is-empty"); hb.innerHTML = hx; hb.dataset.own = p.slug; hb.dataset.n = hb.children.length; markFit(hb); }
    else if (hb.dataset.own) { hb.removeAttribute("data-own"); hb.removeAttribute("data-n"); slides(photos()); }
    const srcLine = `<p class="src">Source: <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\//, ""))}</a>, read ${esc(new Date((D.scraped || IDX.scraped) + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }))}.</p>`;
    const html = designed ? `${designed}<div class="wrap cpp-src">${srcLine}</div>` : `<header class="cx-ph-head"><p class="cx-ph-k">${esc(C.name)}</p><h2 class="cx-ph-t" data-split>${esc(p.slug === "home" ? (p.t || C.name) : p.t || label(p))}</h2></header><div class="cx-prose">${enhance(p)}</div>
      <p class="src">Source: <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\//, ""))}</a>, read ${esc(new Date((D.scraped || IDX.scraped) + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }))}.</p>`;
    const swap = () => {
      box.innerHTML = html;
      if (designed) links(box);
      side(p);
      $$("[data-cx-tabs] a").forEach((a) => { const on = a.dataset.go === p.slug; on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); if (on) { const ul = a.closest("ul"); const r = a.getBoundingClientRect(), ur = ul.getBoundingClientRect(); if (r.left < ur.left || r.right > ur.right) ul.scrollLeft += r.left - ur.left - 40; } });
      if (J.reveals) J.reveals(box);
      const g = J.gsap;
      if (g && !J.rm) {
        if (designed) J.batchIn("[data-cx-page] .cpp-s .wrap > *, [data-cx-page] .cpp-card, [data-cx-page] .cpp-tl > li, [data-cx-page] .cpp-ev > li, [data-cx-page] .cpp-film, [data-cx-page] .isr-adv, [data-cx-page] .isr-num > li, [data-cx-page] .isr-obj-g > li, [data-cx-page] .isr-press, [data-cx-page] .ctl-area, [data-cx-page] .ctl-nc, [data-cx-page] .ctl-ev");
        else g.fromTo($$(".cx-prose > *", box).slice(0, 14), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: J.ease, clearProps: "transform" });
        if (!designed) J.batchIn(".cx-prose > *:nth-child(n+15)");
        g.fromTo($$(".cx-gal .cx-ph, .cx-figs .cx-ph", box), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.1, ease: "expo.inOut", stagger: 0.05, scrollTrigger: { trigger: box.querySelector(".cx-gal, .cx-figs") || box, start: "top 85%", once: true } });
      }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    if (push) {
      history.pushState({ slug: p.slug }, "", href(p.slug));
      const g = J.gsap;
      const top = $(".cx-tabs").getBoundingClientRect().top + scrollY - ($(".site-header")?.offsetHeight || 76);
      if (g && !J.rm) g.to(box, { autoAlpha: 0, y: 14, duration: 0.25, ease: "power2.in", onComplete: () => { swap(); g.fromTo(box, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: J.ease }); J.scrollTo(top, 0); } });
      else { swap(); scrollTo(0, top); }
    } else swap();
  }

  /* links inside a designed page: official pages of this centre open here, other sites in a new tab */
  function links(root) {
    root.querySelectorAll("a[href]:not([data-go])").forEach((a) => {
      const pg = pageByUrl(a.getAttribute("href"));
      if (pg) { a.setAttribute("href", href(pg.slug)); a.dataset.go = pg.slug; a.target = ""; }
      else if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; if (/\.(pdf|docx?|pptx?|xlsx?)(\?|$)/i.test(a.getAttribute("href"))) a.classList.add("cx-file"); }
    });
  }

  function side(p) {
    const hs = $$(".cx-prose h2, .cx-prose h3", $("[data-cx-page]")).filter((h) => { const t = h.textContent.trim(); return t.length > 5 && !/^\d{1,2}(st|nd|rd|th)?$/i.test(t); }).slice(0, 14);
    hs.forEach((h, i) => (h.id = "cx-s" + i));
    const files = $$(".cx-prose a.cx-file", $("[data-cx-page]"));
    $("[data-cx-side]").innerHTML = `${hs.length > 1 ? `<p class="cx-side-h">On this page</p><ol class="cx-toc">${hs.map((h) => `<li class="${h.tagName === "H3" ? "sub" : ""}"><a href="#${h.id}">${esc(h.textContent.trim().slice(0, 70))}</a></li>`).join("")}</ol>` : ""}
      ${files.length ? `<p class="cx-side-h">Documents <span>${files.length}</span></p><ul class="cx-docs">${files.slice(0, 12).map((a) => `<li><a href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.textContent.trim().slice(0, 60) || "Document")}</a></li>`).join("")}</ul>` : ""}
      <p class="cx-side-h">Pages <span>${D.pages.length}</span></p><ol class="cx-pl">${(window.CX_DESIGN && window.CX_DESIGN[C.id] && window.CX_DESIGN[C.id].order ? window.CX_DESIGN[C.id].order(D.pages) : D.pages).map((x) => `<li><a href="${href(x.slug)}" data-go="${esc(x.slug)}"${x.slug === p.slug ? ' aria-current="page"' : ""}>${esc(label(x))}</a></li>`).join("")}</ol>
      <a class="rx-act cx-off" href="${esc(p.url)}" target="_blank" rel="noopener">Official page${icon("arrow-up")}</a>`;
  }

  /* lightbox over the page's photos */
  function lightbox() {
    const lb = $("[data-cx-lb]"), img = $("[data-lb-img]"), cap = $("[data-lb-cap]");
    const open = (i) => { lbI = (i + lbList.length) % lbList.length; const im = lbList[lbI]; img.src = im.currentSrc || im.src; img.alt = im.alt; cap.textContent = `${im.alt && !/^bg-|slider|image\d*$/i.test(im.alt) ? im.alt + " · " : ""}${lbI + 1} / ${lbList.length}`; };
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lb]");
      if (b) { lbList = $$("[data-cx-page] [data-lb] img"); open(lbList.indexOf(b.querySelector("img"))); lb.hidden = false; J.lenis && J.lenis.stop(); document.body.style.overflow = "hidden"; $("[data-lb-close]").focus(); if (J.gsap && !J.rm) J.gsap.fromTo(lb.querySelector("figure"), { scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: J.ease }); return; }
      if (e.target.closest("[data-lb-close]") || e.target === lb) close();
      if (e.target.closest("[data-lb-prev]")) open(lbI - 1);
      if (e.target.closest("[data-lb-next]")) open(lbI + 1);
    });
    const close = () => { lb.hidden = true; J.lenis && J.lenis.start(); document.body.style.overflow = ""; };
    document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") open(lbI - 1); if (e.key === "ArrowRight") open(lbI + 1); });
  }

  function render() {
    shell();
    lightbox();
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-go]");
      if (!a || !D || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); show(a.dataset.go, true);
    });
    addEventListener("popstate", () => D && show(J.param("p") || "home", false));
    const s = document.createElement("script");
    s.src = `data/centres/${C.id}.js?v=${IDX.scraped}`;
    s.onload = () => { D = IIMB.centrePages[C.id]; if (window.CX_DESIGN && window.CX_DESIGN[C.id] && window.CX_DESIGN[C.id].photos) slides(photos()); show(J.param("p") || "home", false); };
    s.onerror = () => { $("[data-cx-page]").innerHTML = `<p>This centre’s pages could not be loaded. <a href="${esc(C.url)}">Open the official site</a>.</p>`; };
    document.head.append(s);
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".cx-slide.is-on img", { scale: 1.25 }, { scale: 1.08, duration: 2.6, ease: "expo.out", delay });
    g.fromTo(".cx-tabs li", { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.03, ease: J.ease, delay: delay + 0.5 });
    return tl;
  }
  J.page(render, intro);
})();
