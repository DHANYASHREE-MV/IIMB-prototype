/* Centre page — 6 Dec 2026 rebuild. Every page of the centre's official site (microsite or iimb.ac.in pages), verbatim,
   from data/centres/<id>.js (tools/centres_dec06.py), loaded on demand. A photo hero that cross-fades the centre's own
   slider images, a sticky bar with every official page, pages switched in place (with history), galleries with a
   lightbox, embedded films, tables, documents, and the other centres. */
(() => {
  const { $, $$, esc, icon } = J;
  const IDX = IIMB.centresIndex;
  const ALIAS = { "tony-james-centre": "tony-james", "centre-for-public-policy": "cpp", "israel": "israel-centre" };
  const KIND = { centre: "Centre of Excellence", initiative: "Initiative", incubator: "Incubator" };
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
    $("[data-cx-tabs]").innerHTML = C.pages.map((p) => `<li><a href="${href(p.slug)}" data-go="${esc(p.slug)}">${esc(label(p))}</a></li>`).join("");
    slides(C.imgs || []);
    $("[data-cx-others]").innerHTML = IDX.centres.filter((x) => x.id !== C.id).map((x) => `<li><a class="cx-oc" href="centre.html?id=${x.id}"><span class="cx-oc-ph">${x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy">` : ""}</span><span class="cx-oc-k">${esc(KIND[x.kind] || "")}</span><span class="cx-oc-t">${esc(x.name)}</span></a></li>`).join("");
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

  function slides(imgs) {
    const box = $("[data-cx-slides]"), dots = $("[data-cx-dots]");
    const list = [...new Set(imgs)].slice(0, 8);
    if (!list.length) { box.classList.add("is-empty"); return; }
    box.innerHTML = list.map((s, i) => `<span class="cx-slide${i === 0 ? " is-on" : ""}"><img src="${esc(s)}" alt="" ${i ? 'loading="lazy"' : ""}></span>`).join("");
    if (list.length < 2) return;
    dots.innerHTML = list.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}"${i === 0 ? ' aria-current="true"' : ""} data-slide="${i}"></button>`).join("");
    let k = 0;
    const go = (n) => { const ss = $$(".cx-slide", box), dd = $$("[data-slide]", dots); ss[k].classList.remove("is-on"); dd[k].removeAttribute("aria-current"); k = (n + ss.length) % ss.length; ss[k].classList.add("is-on"); dd[k].setAttribute("aria-current", "true"); };
    dots.addEventListener("click", (e) => { const b = e.target.closest("[data-slide]"); if (b) { go(+b.dataset.slide); clearInterval(slideT); } });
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
    const html = `<header class="cx-ph-head"><p class="cx-ph-k">${esc(C.name)}</p><h2 class="cx-ph-t" data-split>${esc(p.slug === "home" ? (p.t || C.name) : p.t || label(p))}</h2></header><div class="cx-prose">${enhance(p)}</div>
      <p class="src">Source: <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\//, ""))}</a>, read 6 December 2026.</p>`;
    const swap = () => {
      box.innerHTML = html;
      const fx = $("[data-cxf]"); if (fx) { fx.hidden = p.slug !== "home"; document.body.classList.toggle("has-cxf", !fx.hidden); }
      side(p);
      $$("[data-cx-tabs] a").forEach((a) => { const on = a.dataset.go === p.slug; on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); if (on) { const ul = a.closest("ul"); const r = a.getBoundingClientRect(), ur = ul.getBoundingClientRect(); if (r.left < ur.left || r.right > ur.right) ul.scrollLeft += r.left - ur.left - 40; } });
      if (J.reveals) J.reveals(box);
      const g = J.gsap;
      if (g && !J.rm) {
        g.fromTo($$(".cx-prose > *", box).slice(0, 14), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: J.ease, clearProps: "transform" });
        J.batchIn(".cx-prose > *:nth-child(n+15)");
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

  function side(p) {
    const hs = $$(".cx-prose h2, .cx-prose h3", $("[data-cx-page]")).filter((h) => { const t = h.textContent.trim(); return t.length > 5 && !/^\d{1,2}(st|nd|rd|th)?$/i.test(t); }).slice(0, 14);
    hs.forEach((h, i) => (h.id = "cx-s" + i));
    const files = $$(".cx-prose a.cx-file", $("[data-cx-page]"));
    $("[data-cx-side]").innerHTML = `${hs.length > 1 ? `<p class="cx-side-h">On this page</p><ol class="cx-toc">${hs.map((h) => `<li class="${h.tagName === "H3" ? "sub" : ""}"><a href="#${h.id}">${esc(h.textContent.trim().slice(0, 70))}</a></li>`).join("")}</ol>` : ""}
      ${files.length ? `<p class="cx-side-h">Documents <span>${files.length}</span></p><ul class="cx-docs">${files.slice(0, 12).map((a) => `<li><a href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.textContent.trim().slice(0, 60) || "Document")}</a></li>`).join("")}</ul>` : ""}
      <p class="cx-side-h">Pages <span>${D.pages.length}</span></p><ol class="cx-pl">${D.pages.map((x) => `<li><a href="${href(x.slug)}" data-go="${esc(x.slug)}"${x.slug === p.slug ? ' aria-current="page"' : ""}>${esc(label(x))}</a></li>`).join("")}</ol>
      <a class="rx-act cx-off" href="${esc(p.url)}" target="_blank" rel="noopener">Official page${icon("arrow-up")}</a>`;
  }

  /* lightbox over the page's photos */
  function lightbox() {
    const lb = $("[data-cx-lb]"), img = $("[data-lb-img]"), cap = $("[data-lb-cap]");
    const open = (i) => { lbI = (i + lbList.length) % lbList.length; const im = lbList[lbI]; img.src = im.currentSrc || im.src; img.alt = im.alt; cap.textContent = `${im.alt && !/^bg-|slider|image\d*$/i.test(im.alt) ? im.alt + " · " : ""}${lbI + 1} / ${lbList.length}`; };
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lb]");
      if (b) { lbList = $$(".cx-prose [data-lb] img"); open(lbList.indexOf(b.querySelector("img"))); lb.hidden = false; J.lenis && J.lenis.stop(); document.body.style.overflow = "hidden"; $("[data-lb-close]").focus(); if (J.gsap && !J.rm) J.gsap.fromTo(lb.querySelector("figure"), { scale: 0.94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: J.ease }); return; }
      if (e.target.closest("[data-lb-close]") || e.target === lb) close();
      if (e.target.closest("[data-lb-prev]")) open(lbI - 1);
      if (e.target.closest("[data-lb-next]")) open(lbI + 1);
    });
    const close = () => { lb.hidden = true; J.lenis && J.lenis.start(); document.body.style.overflow = ""; };
    document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") open(lbI - 1); if (e.key === "ArrowRight") open(lbI + 1); });
  }

  /* ---- 14 Dec 2026: field showcases. Six centres get a designed opening on their Overview, each in a layout drawn from
     its own field. Every word is read from the centre's official page (data/centres/<id>.js) at run time. ---- */
  const tx = (el) => (el.textContent || "").replace(/\s+/g, " ").trim();
  function secs(h) {
    const t = document.createElement("template"); t.innerHTML = h;
    const out = [{ h: "", items: [] }]; let cur = out[0];
    t.content.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,img").forEach((el) => {
      if (el.tagName !== "LI" && el.tagName !== "IMG" && el.parentElement && el.parentElement.closest("li")) return;
      if (/^H\d$/.test(el.tagName)) { cur = { h: tx(el), items: [] }; out.push(cur); return; }
      if (el.tagName === "IMG") { if (!el.closest("li")) cur.items.push({ img: el.getAttribute("src"), alt: el.getAttribute("alt") || "" }); return; }
      const s = tx(el); const a = el.querySelector("a[href]");
      if (s) cur.items.push({ t: s, li: el.tagName === "LI", a: a ? a.getAttribute("href") : "" });
    });
    return out;
  }
  const find = (S, re) => S.find((s) => re.test(s.h)) || { h: "", items: [] };
  const after = (S, re, stop) => { const i = S.findIndex((s) => re.test(s.h)); if (i < 0) return []; const j = S.findIndex((s, k) => k > i && stop.test(s.h)); return S.slice(i + 1, j < 0 ? undefined : j); };
  const P = (s) => s.items.filter((x) => x.t && !x.li);
  const L = (s) => s.items.filter((x) => x.li);
  const sent = (s) => (s.match(/[^.!?]+[.!?]+(\s|$)/g) || [s]).map((x) => x.trim());
  const first = (s, n = 230) => { let o = ""; for (const x of sent(s)) { if (o && (o + " " + x).length > n) break; o = o ? o + " " + x : x; } return o; };
  const pad = (n) => String(n).padStart(2, "0");
  const link = (u) => { const pg = pageByUrl(u); return pg ? href(pg.slug) : u; };
  const ext = (u) => (pageByUrl(u) ? "" : ' target="_blank" rel="noopener"');

  /* Public Policy — a policy brief: the founding charter, numbered clauses, a docket of research domains, two flagship
     files and the conference calendar */
  function fCpp(S) {
    const intro = P(find(S, /^Introduction$/)).filter((x) => x.t.length > 60);
    const bro = find(S, /^Introduction$/).items.find((x) => /brochure/i.test(x.t) && x.a);
    const m = (intro[1] || { t: "" }).t.match(/focused on (.+?)\./);
    const dock = m ? m[1].split(/,\s*(?:and\s+)?|\s+and\s+(?=IT\b)/).map((x) => x.trim()).filter(Boolean) : [];
    const jjm = find(S, /^Jal Jeevan Mission$/), sak = find(S, /^Saksham$/);
    const cal = after(S, /^Conferences$/, /^Upcoming Events$/).filter((s) => /^\d/.test(s.h)).map((s) => ({ d: s.h.replace(/(st|nd|rd|th)$/, ""), my: (P(s)[0] || {}).t || "", t: (P(s)[1] || {}).t || "", a: (s.items.find((x) => x.a) || {}).a }));
    const file = (s, k) => { const im = s.items.find((x) => x.img); const more = s.items.find((x) => /know more/i.test(x.t) && x.a); const body = s.items.filter((x) => x.t && !/know more/i.test(x.t)); return `<article class="cpf-file cpf-file-${k}"><span class="cpf-tab">File ${pad(k)}</span>${im ? `<span class="cpf-file-ph${/\.svg|logo/i.test(im.img) ? " is-logo" : ""}"><img src="${esc(im.img)}" alt="" loading="lazy"></span>` : ""}<h4>${esc(s.h)}</h4>${body.map((x) => `<p>${esc(x.t)}</p>`).join("")}${more ? `<a class="cpf-go" href="${esc(link(more.a))}"${ext(more.a)}>Open the file ${icon("arrow")}</a>` : ""}</article>`; };
    return `<section class="cxf-band cxf-cream cpf-brief"><div class="wrap cpf-brief-in">
        <aside class="cpf-charter" data-cxf-in><p class="cxf-k">Founding charter</p><p class="cpf-yr">2000</p>
          <ol class="cpf-seals"><li><span>DoPT</span><small>Department of Personnel and Training, Government of India</small></li><li><span>UNDP</span><small>United Nations Development Programme</small></li><li><span>IIMB</span><small>Indian Institute of Management Bangalore</small></li></ol>
          <p class="cpf-cap">Established through a partnership agreement between the three.</p>${bro ? `<a class="cpf-bro" href="${esc(bro.a)}" target="_blank" rel="noopener">Download Brochure ${icon("arrow")}</a>` : ""}</aside>
        <div class="cpf-clauses"><p class="cxf-k">Introduction</p><ol>${intro.map((x, i) => `<li data-cxf-in><span class="cpf-n">1.${i + 1}</span><p>${esc(x.t)}</p></li>`).join("")}</ol></div></div></section>
      ${dock.length ? `<section class="cxf-band cxf-white cpf-docket"><div class="wrap"><div class="cxf-head"><p class="cxf-k">On the docket</p><h3 class="cxf-h">Its evidence-based research has focused on</h3></div><ul>${dock.map((d, i) => `<li data-cxf-in><span>${pad(i + 1)}</span>${esc(d.replace(/^./, (c) => c.toUpperCase()))}</li>`).join("")}</ul></div></section>` : ""}
      <section class="cxf-band cxf-cream cpf-files"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Flagship initiatives</p><h3 class="cxf-h">Jal Jeevan Mission and Saksham</h3></div><div class="cpf-files-in">${[jjm, sak].filter((s) => s.items.length).map((s, i) => file(s, i + 1)).join("")}</div></div></section>
      ${cal.length ? `<section class="cxf-band cxf-white cpf-cal"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Conference calendar</p><h3 class="cxf-h">International Conference on Public Policy &amp; Management</h3></div><ol>${cal.map((c) => `<li data-cxf-in><a href="${esc(c.a ? link(c.a) : href("conferences"))}"${c.a ? ext(c.a) : ""}><span class="cpf-ring" aria-hidden="true"></span><span class="cpf-d">${esc(c.d)}</span><span class="cpf-my">${esc(c.my)}</span><span class="cpf-t">${esc(c.t)}</span></a></li>`).join("")}</ol></div></section>` : ""}`;
  }

  /* Israel Centre — a bridge: what each side offers and seeks, spanned by an arch with the two dates the page gives */
  function fIsrael(S) {
    const ov = P(find(S, /^Overview$/));
    const note = ov.find((x) => /^\*/.test(x.t));
    const comp = ov.find((x) => /complementarity/.test(x.t)); const cs = comp ? sent(comp.t) : [];
    const pick = (re) => cs.find((x) => re.test(x)) || "";
    const dom = (ov.find((x) => /These include/.test(x.t)) || { t: "" }).t.match(/These include (.+)\.\s*$/);
    const doms = dom ? dom[1].split(/,\s*(?:and\s+)?/).map((x) => x.trim()) : [];
    const y92 = sent((ov[0] || { t: "" }).t)[0] || "", y16 = (ov.find((x) => /2016/.test(x.t)) || { t: "" }).t;
    const mis = P(find(S, /^Mission of Israel Centre/)), obj = P(find(S, /^Objectives$/));
    const ch = find(S, /^Message from the Chairperson$/); const chp = P(ch); const q = chp.find((x) => x.t.length > 200);
    const board = after(S, /^Advisory Board$/, /^Message from the Chairperson$/).filter((s) => s.h).map((s) => ({ n: s.h, img: (s.items.find((x) => x.img) || {}).img, r: (P(s)[0] || {}).t || "" }));
    return `${note ? `<div class="isf-note"><div class="wrap"><p><span>Please note</span>${esc(note.t.replace(/^\*\s*/, ""))}</p></div></div>` : ""}
      <section class="cxf-band cxf-cream isf-bridge"><div class="wrap">
        <div class="cxf-head isf-head"><p class="cxf-k">India · Israel</p><h3 class="cxf-h">${esc(cs[0] || "")}</h3></div>
        <div class="isf-span">
          <div class="isf-side isf-il" data-cxf-in><p class="isf-flag">Israel</p><p class="isf-o"><b>Offers</b>${esc(pick(/^Israel offers/))}</p><p class="isf-s"><b>Seeks</b>${esc(pick(/^Israel seeks/))}</p></div>
          <svg class="isf-arch" viewBox="0 0 400 170" aria-hidden="true"><path class="isf-arc" d="M10 160 Q200 -40 390 160"/><path class="isf-deck" d="M0 160 H400"/>${[60, 110, 160, 200, 240, 290, 340].map((x) => { const t = x / 400, y = (1 - t) * (1 - t) * 160 + 2 * (1 - t) * t * -40 + t * t * 160; return `<line x1="${x}" y1="${y.toFixed(1)}" x2="${x}" y2="160"/>`; }).join("")}<circle class="isf-dot" cx="120" cy="75" r="7"/><circle class="isf-dot" cx="280" cy="75" r="7"/><text x="120" y="56">1992</text><text x="280" y="56">2016</text></svg>
          <div class="isf-side isf-in" data-cxf-in><p class="isf-flag">India</p><p class="isf-o"><b>Offers</b>${esc(pick(/^India offers/))}</p><p class="isf-s"><b>Seeks</b>${esc(pick(/^India seeks/))}</p></div>
        </div>
        <ol class="isf-years"><li data-cxf-in><span>1992</span>${esc(y92)}</li><li data-cxf-in><span>2016</span>${esc(y16)}</li></ol>
      </div></section>
      ${doms.length ? `<section class="cxf-band cxf-white isf-doms"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Beyond defence and aerospace</p><h3 class="cxf-h">Extending the partnership to other domains</h3></div><ul>${doms.map((d, i) => `<li data-cxf-in><span>${pad(i + 1)}</span>${esc(d.replace(/^./, (c) => c.toUpperCase()))}</li>`).join("")}</ul></div></section>` : ""}
      <section class="cxf-band cxf-cream isf-mo"><div class="wrap isf-mo-in">
        <div data-cxf-in><p class="cxf-k">Mission</p><ol>${mis.map((x) => `<li>${esc(x.t)}</li>`).join("")}</ol></div>
        <div data-cxf-in><p class="cxf-k">Objectives</p><ol>${obj.map((x) => `<li>${esc(x.t)}</li>`).join("")}</ol></div>
      </div></section>
      ${q ? `<section class="cxf-band isf-q"><div class="wrap isf-q-in">${(ch.items.find((x) => x.img) || {}).img ? `<span class="isf-q-ph"><img src="${esc(ch.items.find((x) => x.img).img)}" alt="" loading="lazy"></span>` : ""}<blockquote data-cxf-in><p>${esc(q.t)}</p><footer>${esc((chp[0] || {}).t || "")} ${esc((chp[1] || {}).t || "")}</footer></blockquote></div></section>` : ""}
      ${board.length ? `<section class="cxf-band cxf-white isf-board"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Advisory Board</p></div><ul>${board.map((b) => `<li data-cxf-in>${b.img ? `<span><img src="${esc(b.img)}" alt="" loading="lazy"></span>` : ""}<b>${esc(b.n)}</b><small>${esc(first(b.r, 120))}</small></li>`).join("")}</ul></div></section>` : ""}`;
  }

  /* Supply Chain — a flow line: vision to mission, five stations along a moving belt, and the research areas as a
     labelled rack */
  function fScmc(S) {
    const ab = find(S, /^About SCMC$/).items; const ix = (re) => ab.findIndex((x) => re.test(x.t || ""));
    const vis = (ab[ix(/^OUR VISION$/) + 1] || {}).t, mis = (ab[ix(/^OUR MISSION$/) + 1] || {}).t;
    const mand = ab.filter((x) => x.li);
    const act = find(S, /^Activities$/).items; const st = [];
    act.forEach((x) => { if (x.t && !x.li && x.t === x.t.toUpperCase() && x.t.length < 40) st.push({ n: x.t, l: [] }); else if (x.li && st.length) st[st.length - 1].l.push(x.t); });
    const ra = L(find(S, /^Research Area$/)).map((x) => x.t.replace(/\.$/, ""));
    const ch = P(find(S, /^Message from the Chairperson$/));
    const cap = (s) => s.toLowerCase().replace(/(^|\s|&\s)(\w)/g, (a, b, c) => b + c.toUpperCase()).replace(/\bScm\b/, "SCM");
    return `<section class="cxf-band cxf-cream scf-vm"><div class="wrap scf-vm-in">
        <div class="scf-vm-c" data-cxf-in><p class="cxf-k">Our vision</p><p>${esc(vis || "")}</p></div>
        <span class="scf-vm-arrow" aria-hidden="true">${icon("arrow")}</span>
        <div class="scf-vm-c scf-vm-m" data-cxf-in><p class="cxf-k">Our mission</p><p>${esc(mis || "")}</p></div>
      </div>${mand.length ? `<div class="wrap"><ul class="scf-mand">${mand.map((x, i) => `<li data-cxf-in><span>${pad(i + 1)}</span>${esc(x.t)}</li>`).join("")}</ul></div>` : ""}</section>
      ${st.length ? `<section class="cxf-band cxf-white scf-flow"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Activities</p><h3 class="cxf-h">Activities towards the Centre’s mission</h3></div>
        <div class="scf-belt" aria-hidden="true"><span></span></div>
        <ol class="scf-st">${st.map((s, i) => `<li data-cxf-in><span class="scf-node">${pad(i + 1)}</span><h4>${esc(cap(s.n))}</h4><ul>${s.l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("")}</ol></div></section>` : ""}
      ${ra.length ? `<section class="cxf-band cxf-cream scf-rack"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Research areas</p><h3 class="cxf-h">${ra.length} research areas</h3></div><ol>${ra.map((r, i) => `<li data-cxf-in><span class="scf-sku">SC-${pad(i + 1)}</span><span class="scf-ra">${esc(r)}</span><span class="scf-bar" aria-hidden="true"></span></li>`).join("")}</ol></div></section>` : ""}
      ${ch.length > 2 ? `<section class="cxf-band cxf-white scf-ch"><div class="wrap scf-ch-in"><p class="cxf-k">Message from the Chairperson</p><blockquote data-cxf-in><p class="scf-ch-g">${esc(ch[2].t)}</p><p>${esc(first((ch[3] || {}).t || "", 300))}</p><footer><b>${esc(ch[0].t)}</b>${esc(ch[1].t)}</footer></blockquote><a class="cpf-go" href="${href("chairperson-message")}" data-go="chairperson-message">Read the full message ${icon("arrow")}</a></div></section>` : ""}`;
  }

  /* Teaching & Learning — a syllabus: five modules on ruled paper, the objectives as learning outcomes, the next session
     and the news pinned to a board */
  function fCtl(S) {
    const intro = find(S, /^Introduction$/); const ps = P(intro);
    const mods = L(intro).map((x) => { const k = x.t.indexOf(":"); return { t: x.t.slice(0, k).trim(), b: x.t.slice(k + 1).trim() }; }).filter((m) => m.t);
    const obj = L(find(S, /^Objectives of the Centre$/));
    const up = after(S, /^Upcoming Events$/, /^CTL in the News$/).filter((s) => /^\d/.test(s.h)).map((s) => ({ d: s.h, my: (P(s)[0] || {}).t, t: (P(s)[1] || {}).t, a: (s.items.find((x) => x.a) || {}).a }));
    const news = []; after(S, /^CTL in the News$/, /^CTL Reports$/).concat([find(S, /^CTL in the News$/)]).forEach((s) => s.items.forEach((x, i) => { if (!x.img) return; const nx = s.items.slice(i + 1).find((y) => y.t || y.img); const t = x.alt && x.alt.length > 30 ? x.alt : nx && nx.t && nx.t.length > 30 ? nx.t : s.h.length > 30 ? s.h : ""; if (t && !news.some((n) => n.img === x.img)) news.push({ img: x.img, t: t.replace(/&amp;/g, "&") }); }));
    return `<section class="cxf-band cxf-cream ctf-syl"><div class="wrap ctf-syl-in">
        <div class="ctf-syl-l"><p class="cxf-k">Introduction</p><h3 class="cxf-h">The Centre’s mandate</h3><p class="ctf-lead">${esc((ps[0] || {}).t || "")}</p></div>
        <ol class="ctf-paper">${mods.map((m, i) => `<li data-cxf-in><span class="ctf-mod">Module ${pad(i + 1)}</span><h4>${esc(m.t)}</h4><p>${esc(first(m.b, 260))}</p></li>`).join("")}</ol>
      </div></section>
      ${obj.length ? `<section class="cxf-band ctf-out"><div class="wrap"><div class="cxf-head"><p class="cxf-k">CTL</p><h3 class="cxf-h">Objectives of the Centre</h3></div><ol>${obj.map((x, i) => `<li data-cxf-in><span class="ctf-tick" aria-hidden="true">${icon("check")}</span><span class="ctf-o-n">${pad(i + 1)}</span>${esc(x.t)}</li>`).join("")}</ol></div></section>` : ""}
      ${up.length || news.length ? `<section class="cxf-band cxf-white ctf-board"><div class="wrap ctf-board-in">
        ${up.length ? `<div class="ctf-next"><p class="cxf-k">Upcoming Events</p>${up.map((u) => `<a class="ctf-ev" href="${esc(u.a ? link(u.a) : href("upcoming-events"))}"${u.a ? ext(u.a) : ""} data-cxf-in><span class="ctf-ev-d">${esc(u.d)}</span><span class="ctf-ev-m">${esc(u.my || "")}</span><span class="ctf-ev-t">${esc(u.t || "")}</span></a>`).join("")}</div>` : ""}
        ${news.length ? `<div class="ctf-pins"><p class="cxf-k">CTL in the News</p><ul>${news.slice(0, 5).map((n) => `<li data-cxf-in><span><img src="${esc(n.img)}" alt="" loading="lazy"></span><p>${esc(n.t)}</p></li>`).join("")}</ul></div>` : ""}
      </div></section>` : ""}`;
  }

  /* Behavioural Sciences Lab — an experiment sheet: the apparatus, the three disciplines it serves as overlapping sets,
     every study as a numbered trial card, and the FAQs as protocol questions */
  function fLab(S) {
    const top = S[1] ? S[1] : S[0]; const ps = P(top);
    const aim = ps[0] ? ps[0].t : "", eq = (ps.find((x) => /equipped with/.test(x.t)) || {}).t || "", oth = (ps.find((x) => /^Other equipment/.test(x.t)) || {}).t || "";
    const st = P(find(S, /^Research Activities$/)).filter((x) => /Principal Investigator/.test(x.t)).map((x) => { const k = x.t.search(/\.?\s*Principal Investigators?\s*[-–]?/); return { t: x.t.slice(0, k).trim(), p: x.t.slice(k).replace(/^\.\s*/, "").trim() }; });
    const faq = after(S, /^Frequently Asked Questions/, /^People$/).filter((s) => /\?$/.test(s.h)).map((s) => ({ q: s.h, a: P(s).map((x) => x.t).join(" ") }));
    return `<section class="cxf-band cxf-white lbf-app"><div class="wrap lbf-app-in">
        <div class="lbf-aim"><p class="cxf-k">Aim of the lab</p><p class="lbf-aim-t">${esc(aim)}</p>
          <div class="lbf-venn" aria-label="Disciplines the lab serves"><span class="lbf-c lbf-c1">Marketing</span><span class="lbf-c lbf-c2">Economics</span><span class="lbf-c lbf-c3">OB &amp; HRM</span><b>Behavioural Sciences Lab</b></div></div>
        <div class="lbf-sheet" data-cxf-in><p class="cxf-k">Available equipment and support</p>
          <dl><div><dt>Computers</dt><dd><span class="lbf-big">6</span>each fitted with cameras and audio-video devices</dd></div>
          <div><dt>Software</dt><dd><span class="lbf-chip">Media Lab</span><span class="lbf-chip">Direct RT</span></dd></div>
          <div><dt>With faculty</dt><dd><span class="lbf-chip">Eye tracker</span><span class="lbf-chip">Tablets</span><span class="lbf-chip">Smartphones</span></dd></div></dl>
          <p class="lbf-note">${esc(first(eq, 320))} ${esc(oth)}</p></div>
      </div></section>
      ${st.length ? `<section class="cxf-band cxf-cream lbf-trials"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Research activities</p><h3 class="cxf-h">${st.length} studies in the lab</h3></div><ol>${st.map((s, i) => `<li data-cxf-in><span class="lbf-no">Study ${pad(i + 1)}</span><h4>${esc(s.t)}</h4><p>${esc(s.p)}</p></li>`).join("")}</ol></div></section>` : ""}
      ${faq.length ? `<section class="cxf-band cxf-white lbf-faq"><div class="wrap lbf-faq-in"><div class="cxf-head"><p class="cxf-k">Using the lab</p><h3 class="cxf-h">Frequently Asked Questions</h3></div><div>${faq.map((f, i) => `<details data-cxf-in${i === 0 ? " open" : ""}><summary><span>Q${i + 1}</span>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div></div></section>` : ""}`;
  }

  /* Consumer Insights — an insight map: four stops on a journey, the research output plotted by year, and the team */
  function fCi(S) {
    const top = S[1] || S[0]; const it = top.items;
    const LBL = ["Objectives", "Approach", "How we work", "Activities"]; const stops = [];
    it.forEach((x) => { if (x.t && !x.li && LBL.includes(x.t)) stops.push({ n: x.t, p: [] }); else if (x.t && !x.li && stops.length && stops[stops.length - 1].p.length < 2 && x.t.length > 90) stops[stops.length - 1].p.push(x.t); });
    const pubs = it.filter((x) => x.li).map((x) => ({ t: x.t, y: +((x.t.match(/\((20\d\d)\)/) || x.t.match(/\b(20[12]\d)\b/) || [])[1] || 0), a: x.a })).filter((p) => p.y);
    const yrs = [...new Set(pubs.map((p) => p.y))].sort(); const y0 = Math.min(...yrs), y1 = Math.max(...yrs);
    const team = []; const ts = find(S, /^The Research Team/).items;
    ts.forEach((x, i) => { if (x.img) { const area = ts.slice(i + 1).find((y) => y.t && !/^view/.test(y.t)); const a = ts.slice(0, i + 1).reverse().find((y) => y.a); if (x.alt && area && area.t.length < 30 && !/\[at\]|@/.test(area.t)) team.push({ n: x.alt, img: x.img, area: area.t, a: a && a.a }); } });
    return `<section class="cxf-band cxf-cream cif-map"><div class="wrap"><div class="cxf-head"><p class="cxf-k">ICI-IIMB</p><h3 class="cxf-h">Initiatives on Consumer Insights</h3></div>
        <ol class="cif-path">${stops.map((s, i) => `<li data-cxf-in><span class="cif-pin">${i + 1}</span><h4>${esc(s.n)}</h4>${s.p.map((p) => `<p>${esc(first(p, 260))}</p>`).join("")}</li>`).join("")}</ol></div></section>
      ${pubs.length ? `<section class="cxf-band cxf-white cif-yrs"><div class="wrap"><div class="cxf-head"><p class="cxf-k">Research output</p><h3 class="cxf-h">${pubs.length} entries, ${y0}–${y1}</h3><p class="cif-hint">Each dot is one paper, case or event on the official page. Choose one to read it.</p></div>
        <div class="cif-plot">${Array.from({ length: y1 - y0 + 1 }, (_, k) => y0 + k).map((y) => `<div class="cif-col"><div class="cif-dots">${pubs.map((p, i) => [p, i]).filter(([p]) => p.y === y).map(([p, i]) => `<button type="button" class="cif-dot" data-t="${esc(p.t)}" aria-label="${esc(p.t.slice(0, 90))}"></button>`).join("")}</div><span class="cif-y">${String(y).slice(2)}</span></div>`).join("")}</div>
        <p class="cif-read" data-ci-read aria-live="polite">${esc(pubs[0].t)}</p></div></section>` : ""}
      ${team.length ? `<section class="cxf-band cxf-cream cif-team"><div class="wrap"><div class="cxf-head"><p class="cxf-k">The Research Team at ICI-IIMB</p></div><ul>${team.map((m) => `<li data-cxf-in><a href="${esc(m.a || "#")}" target="_blank" rel="noopener"><span><img src="${esc(m.img)}" alt="" loading="lazy"></span><b>${esc(m.n)}</b><small>${esc(m.area)}</small></a></li>`).join("")}</ul></div></section>` : ""}`;
  }

  const FIELD = { cpp: fCpp, "israel-centre": fIsrael, scmc: fScmc, ctl: fCtl, "behavioural-lab": fLab, "consumer-insights": fCi };
  function field() {
    const fn = FIELD[C.id]; if (!fn) return;
    let html = ""; try { html = fn(secs(D.pages[0].h)); } catch (e) { console.warn("field", e); return; }
    if (!html) return;
    const sec = document.createElement("div"); sec.className = `cxf cxf-${C.id}`; sec.dataset.cxf = ""; sec.innerHTML = html;
    $(".cx-tabs").after(sec);
    document.body.classList.add("has-cxf");
    const pubs = $$(".cif-dot", sec);
    if (pubs.length) { const read = $("[data-ci-read]", sec);
      const pick = (b) => { pubs.forEach((x) => x.removeAttribute("aria-pressed")); b.setAttribute("aria-pressed", "true"); read.textContent = b.dataset.t; };
      pubs.forEach((b) => { b.addEventListener("click", () => pick(b)); b.addEventListener("mouseenter", () => pick(b)); }); pick(pubs[0]); }
    const g = J.gsap;
    if (g && !J.rm && window.ScrollTrigger) {
      $$("[data-cxf-in]", sec).forEach((el) => g.fromTo(el, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, clearProps: "transform", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      const belt = $(".scf-belt span", sec); if (belt) g.fromTo(belt, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".scf-flow", start: "top 75%", end: "bottom 60%", scrub: true } });
      const arc = $(".isf-arc", sec); if (arc) { const n = arc.getTotalLength(); g.fromTo(arc, { strokeDasharray: n, strokeDashoffset: n }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: ".isf-span", start: "top 80%", once: true } }); }
      $$(".scf-bar", sec).forEach((b, i) => g.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: 0.9, delay: (i % 4) * 0.06, ease: J.ease, scrollTrigger: { trigger: b, start: "top 95%", once: true } }));
    }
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
    s.onload = () => { D = IIMB.centrePages[C.id]; field(); show(J.param("p") || "home", false); };
    s.onerror = () => { $("[data-cx-page]").innerHTML = `<p>This centre’s pages could not be loaded. <a href="${esc(C.url)}">Open the official site</a>.</p>`; };
    document.head.append(s);
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".cx-slide.is-on img", { scale: 1.25 }, { scale: 1.08, duration: 2.6, ease: "expo.out", delay });
    g.fromTo(".cx-tabs li", { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.03, ease: J.ease, delay: delay + 0.5 });
    J.batchIn(".cx-oc");
    return tl;
  }
  J.page(render, intro);
})();
