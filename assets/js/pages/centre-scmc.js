/* Supply Chain Management Centre — its own design (14 Dec 2026). Every word, heading, name, date, photo and link comes
   from the official pages under https://www.iimb.ac.in/centres-of-excellence/scmc (data/centres/scmc.js). Drawings,
   numbering and counts are the only things added. Every section keeps the centre's own photo set at the top.
   centre.js calls these renderers instead of its generic prose view; if one fails, the generic view is used.
   Styles: the ctl-* card styles (src/css/zz-zz-zctl.css) plus src/css/zz-zz-zscmc.css. */
(() => {
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const kids = (f) => [...f.children];
  const after = (h, stop = /^H2$/) => { const out = []; let n = h && h.nextElementSibling; while (n && !stop.test(n.tagName)) { out.push(n); n = n.nextElementSibling; } return out; };
  const h2 = (f, re) => kids(f).find((e) => e.tagName === "H2" && re.test(txt(e)));
  const two = (i) => String(i + 1).padStart(2, "0");
  const src = (img) => img ? img.getAttribute("src") : "";

  let X;
  const tabLink = (slug, label, cls = "cpp-btn") => `<a class="${cls}" href="${X.href(slug)}" data-go="${slug}"><span>${esc(label)}</span>${icon("arrow")}</a>`;
  const outLink = (u, label, cls = "cpp-btn") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${icon(/\.(pdf|docx?|xlsx?)(\?|$)/i.test(u) ? "arrow" : "arrow-up")}</a>`;
  const link = (a, cls = "cpp-btn", label) => { if (!a) return ""; const u = a.getAttribute("href"), pg = X.pageByUrl(u); return pg ? tabLink(pg.slug, label || txt(a), cls) : outLink(u, label || txt(a), cls); };
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const count = (n) => `<span class="ctl-count" aria-hidden="true">${n}</span>`;
  const sec = (cls, inner) => ({ cls, inner });
  const page = (list) => list.filter(Boolean).map((s, i) => `<section class="cpp-s ctl-s scm-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"><div class="wrap">${s.inner}</div></section>`).join("");
  const tabs = (id, names, panes, badges = []) => `<div class="cpp-tabs ctl-tabs" data-cpp-tabs><div class="cpp-tab-row" role="tablist">${names.map((n, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}">${esc(n)}${badges[i] != null ? ` <span class="ctl-tb">${badges[i]}</span>` : ""}</button>`).join("")}</div>
    ${panes.map((p, i) => `<div class="cpp-pane" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? " hidden" : ""}>${p}</div>`).join("")}</div>`;
  let uid = 0;
  /* a long text opens in place; the button carries no words of its own */
  const more = (label, body) => { const id = `scm-m-${++uid}`; return `<div class="scm-mb" id="${id}">${body}</div><button type="button" class="scm-more" aria-expanded="false" aria-controls="${id}" aria-label="${esc(label)}">${icon("plus")}</button>`; };

  /* line drawings only (no words) */
  const P = {
    flask: '<path d="M9.5 3.5h5M10 3.5v6L4.8 18.2A1.5 1.5 0 0 0 6.1 20.5h11.8a1.5 1.5 0 0 0 1.3-2.3L14 9.5v-6"/><path d="M7.5 14.5h9"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    hand: '<path d="M3 13.5l4-4 4 1.5 3-2.5 3.5 1 3.5 4"/><path d="M7 9.5l5 5.5M9.5 16.5l2 2M12 14.5l2.5 2.5M14.5 12.5l2.5 2.5"/>',
    cap: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3.5 3.5v3h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    leaf: '<path d="M5 19C5 10 10.5 4.5 20 4.5 20 14 14.5 19.5 5.5 19.5"/><path d="M5 19.5c3-5 6.5-8 10.5-10.5"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/>'
  };
  const art = (k, cls = "ctl-ic") => P[k] ? `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg></span>` : "";
  const ACT = ["flask", "mic", "hand", "cap", "truck"];
  const mono = (name) => esc(String(name).replace(/^(Prof\.?|Professor|Dr\.?|Mr\.?|Ms\.?)\s+/i, "").split(/\s+/).filter((w) => /^\p{L}/u.test(w)).map((w) => w[0]).slice(0, 2).join(""));

  /* ------------------------------------------------------------------ Overview */
  function home(p) {
    const f = frag(p), S = [];
    /* opening */
    const h0 = kids(f).find((e) => e.tagName === "H2");
    if (h0) {
      const els = after(h0), ps = els.filter((e) => e.tagName === "P" && txt(e)), imgs = els.filter((e) => e.tagName === "IMG");
      S.push(sec("scm-intro", `${head(txt(h0))}<div class="scm-intro-g"><div><p class="cpp-lead">${ps[0] ? ps[0].innerHTML : ""}</p>${ps.slice(1).map((x) => `<p class="ctl-p">${x.innerHTML}</p>`).join("")}</div>
        ${imgs.length ? `<div class="scm-ph scm-ph-${Math.min(imgs.length, 2)}">${imgs.slice(0, 2).map((im) => `<figure><img src="${esc(src(im))}" alt="${esc(im.getAttribute("alt") || "")}" loading="lazy"></figure>`).join("")}</div>` : ""}</div>`));
    }
    /* About: vision, mission, mandate */
    const ha = h2(f, /^About/);
    if (ha) {
      const els = after(ha), cards = [], intro = [];
      let mandate = null, ul = null;
      for (let i = 0; i < els.length; i++) {
        const e = els[i], b = e.tagName === "P" && e.querySelector("strong,b");
        if (b && /VISION|MISSION/i.test(txt(b)) && els[i + 1]) { cards.push({ k: txt(b), t: els[i + 1].innerHTML }); i++; }
        else if (b) mandate = txt(b);
        else if (e.tagName === "UL") ul = e;
        else if (txt(e)) intro.push(e);
      }
      const lis = ul ? [...ul.querySelectorAll(":scope > li")] : [];
      S.push(sec("scm-about", `${head(txt(ha))}<div class="scm-vm">${cards.map((c, i) => `<article class="scm-vm-c">${art(i ? "target" : "eye", "ctl-ic ctl-ic-lg")}<p class="ctl-k">${esc(c.k)}</p><p class="scm-vm-t">${c.t}</p></article>`).join("")}</div>
        ${mandate ? `<p class="ctl-k scm-k">${esc(mandate)}</p>` : ""}<ol class="ctl-obj-g">${lis.map((li, i) => `<li><span class="ctl-obj-n">${two(i)}</span><p>${li.innerHTML}</p></li>`).join("")}</ol>`));
    }
    /* Activities: five groups */
    const hv = h2(f, /^Activities/);
    if (hv) {
      const els = after(hv), groups = [], intro = [];
      els.forEach((e) => {
        const b = e.tagName === "P" && e.querySelector("strong,b");
        if (b) groups.push({ t: txt(b), items: [] });
        else if (e.tagName === "UL" && groups.length) groups[groups.length - 1].items.push(...[...e.querySelectorAll("li")].map((li) => li.innerHTML));
        else if (txt(e)) intro.push(e);
      });
      S.push(sec("scm-act", `${head(txt(hv), count(groups.length))}${intro.map((x) => `<p class="cpp-lead ctl-lead-s">${x.innerHTML}</p>`).join("")}
        <ol class="ctl-areas scm-acts">${groups.map((g, i) => `<li class="ctl-area"><div class="ctl-area-h">${art(ACT[i] || "doc", "ctl-ic ctl-ic-lg")}<span class="ctl-n">${two(i)}</span></div><h3 class="scm-cap">${esc(g.t)}</h3><ul class="scm-ticks">${g.items.map((x) => `<li>${icon("check")}<span>${x}</span></li>`).join("")}</ul></li>`).join("")}</ol>`));
    }
    /* Research Area */
    const hr = h2(f, /^Research Area/);
    if (hr) {
      const els = after(hr), lis = els.flatMap((e) => e.tagName === "UL" ? [...e.querySelectorAll("li")] : []), intro = els.filter((e) => e.tagName === "P" && txt(e));
      S.push(sec("scm-ra", `${head(txt(hr), count(lis.length))}${intro.map((x) => `<p class="cpp-lead ctl-lead-s">${x.innerHTML}</p>`).join("")}
        <ul class="scm-chips">${lis.map((li, i) => `<li><span class="scm-chip-n">${two(i)}</span><span>${li.innerHTML}</span></li>`).join("")}</ul>`));
    }
    /* SCMC in the News, then the Chairperson */
    const hn = h2(f, /in the News/);
    let chairImg = null;
    if (hn) {
      const img = after(hn).find((e) => e.tagName === "IMG"), th = hn.nextElementSibling && hn.nextElementSibling.tagName === "H2" ? hn.nextElementSibling : after(hn).length && after(hn)[after(hn).length - 1].nextElementSibling;
      const a = th && th.querySelector("a");
      chairImg = th ? after(th).find((e) => e.tagName === "IMG") : null;
      if (a) S.push(sec("scm-news", `${head(txt(hn))}<a class="scm-nw" href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener">${img ? `<span class="scm-nw-m"><img src="${esc(src(img))}" alt="" loading="lazy"></span>` : ""}<span class="scm-nw-b">${art("hand", "ctl-ic ctl-ic-lg")}<span class="scm-nw-t">${esc(txt(a))}</span>${icon("arrow-up")}</span></a>`));
    }
    const hc = h2(f, /Chairperson/);
    if (hc) {
      const ps = after(hc).filter((e) => e.tagName === "P" && txt(e)), nm = ps[0], role = ps[1], rm = ps.find((e) => e.querySelector("a") && /Read more/i.test(txt(e)));
      const body = ps.slice(2).filter((e) => e !== rm);
      S.push(sec("scm-chair", `${head(txt(hc))}<div class="scm-ch">${chairImg ? `<figure class="scm-ch-f"><img src="${esc(src(chairImg))}" alt="${esc(nm ? txt(nm) : "")}" loading="lazy"><figcaption><b>${esc(nm ? txt(nm) : "")}</b><span>${esc(role ? txt(role) : "")}</span></figcaption></figure>` : ""}
        <div class="scm-ch-b">${body[0] ? `<blockquote class="scm-ch-q"><p>${body[0].innerHTML}</p></blockquote>` : ""}${body.slice(1).map((x) => `<p class="ctl-p">${x.innerHTML}</p>`).join("")}${rm ? link(rm.querySelector("a"), "cpp-btn cpp-btn-red") : ""}</div></div>`));
    }
    /* the Centre's team */
    const team = kids(f).filter((e) => e.tagName === "H2" && /^(COO|Manager)/i.test(txt(e))).map((h) => {
      const els = after(h);
      return { t: txt(h), img: els.find((e) => e.tagName === "IMG"), ps: els.filter((e) => e.tagName === "P" && txt(e)) };
    });
    if (team.length) {
      S.push(sec("scm-team", `<ul class="scm-tm">${team.map((m) => `<li class="scm-pf">${m.img ? `<span class="scm-pf-m"><img src="${esc(src(m.img))}" alt="${esc(m.img.getAttribute("alt") || "")}" loading="lazy"></span>` : ""}
        <div class="scm-pf-b"><h2 class="scm-pf-h">${esc(m.t)}</h2>${m.ps[0] ? `<p class="scm-pf-l">${m.ps[0].innerHTML}</p>` : ""}${m.ps.slice(1).map((x) => `<p class="scm-pf-l">${x.innerHTML}</p>`).join("")}</div></li>`).join("")}</ul>`));
    }
    /* Advisory Council */
    const hd = h2(f, /^Advisory Council/);
    if (hd) {
      const els = after(hd), intro = [], people = [];
      let lastImg = null, cur = null;
      els.forEach((e, i) => {
        if (e.tagName === "IMG") { if (!(cur && src(e) === cur.img)) lastImg = src(e); return; }
        if (e.tagName === "A" && cur) { cur.a = e; return; }
        if (e.tagName !== "P" || !txt(e)) return;
        const b = e.querySelector("strong,b");
        if (b && txt(b) === txt(e)) { cur = { name: txt(b), img: lastImg, role: "", bio: [] }; people.push(cur); lastImg = null; return; }
        if (!cur) { intro.push(e); return; }
        if (!cur.role) cur.role = txt(e); else cur.bio.push(e.innerHTML);
        void i;
      });
      S.push(sec("scm-adv", `<div class="cpp-intro-g"><div class="cpp-intro-l">${head(txt(hd), count(people.length))}</div><div class="cpp-intro-r">${intro.map((x, i) => `<p class="${i ? "ctl-p" : "cpp-lead"}">${x.innerHTML}</p>`).join("")}</div></div>
        <ul class="scm-pp">${people.map((m) => `<li class="scm-pc${m.bio.length ? " has-bio" : ""}">${m.img ? `<span class="scm-pc-m"><img src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy"></span>` : `<span class="scm-pc-m scm-mono">${mono(m.name)}</span>`}
          <div class="scm-pc-b"><h3>${esc(m.name)}</h3><p class="scm-pc-r">${esc(m.role)}</p>${m.a ? link(m.a, "cpp-btn cpp-btn-line") : ""}${m.bio.length ? more(m.name, m.bio.map((x) => `<p>${x}</p>`).join("")) : ""}</div></li>`).join("")}</ul>`));
    }
    /* Reports */
    const hp = h2(f, /Reports$/);
    if (hp) {
      const as = after(hp).flatMap((e) => [...e.querySelectorAll("a")]);
      if (as.length) S.push(sec("scm-reps", `${head(txt(hp))}<ul class="ctl-rep-g scm-rep-g">${as.map((a) => { const y = (txt(a).match(/\d{4}-\d{2}/) || [""])[0]; return `<li><a href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener">${art("doc", "ctl-ic")}${y ? `<span class="ctl-rep-y">${esc(y)}</span>` : ""}<span class="ctl-rep-t">${esc(txt(a))}</span>${icon("arrow")}</a></li>`; }).join("")}</ul>`));
    }
    /* Contact */
    const hk = h2(f, /^Contact$/);
    if (hk) {
      const els = after(hk), map = els.find((e) => e.tagName === "IFRAME") || f.querySelector("iframe");
      const ps = els.filter((e) => e.tagName === "P" && txt(e));
      const intro = ps.find((e) => /queries/i.test(txt(e))), nm = ps.find((e) => e.querySelector("strong") && !e.querySelector("a,img"));
      const addr = ps.find((e) => /Pin Code/i.test(txt(e)));
      const tel = ps.find((e) => /\d{2}-\d{2}-\d{6,}/.test(txt(e))), ma = els.map((e) => e.querySelector && e.querySelector("a[href^='mailto:']")).find(Boolean);
      const telT = tel ? txt(tel) : "";
      S.push(sec("scm-contact", `<div class="cpp-ct-g"><div class="ctl-ct-card">${head(txt(hk))}${intro ? `<p class="ctl-ct-i">${esc(txt(intro))}</p>` : ""}${nm ? `<p class="ctl-ct-n">${esc(txt(nm))}</p>` : ""}${addr ? `<address class="cpp-addr">${addr.innerHTML}</address>` : ""}
        <ul class="ctl-ct">${telT ? `<li>${art("mic", "ctl-ic ctl-ic-sm")}<a href="tel:+${esc(telT.replace(/[^\d]/g, ""))}">${esc(telT)}</a></li>` : ""}${ma ? `<li>${icon("mail")}<a href="${esc(ma.getAttribute("href"))}">${esc(txt(ma))}</a></li>` : ""}</ul></div>
        ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    }
    return S.length ? page(S) : null;
  }

  /* ------------------------------------------------------------------ Corporate Sponsors */
  function sponsors(p) {
    const f = frag(p), hs = kids(f).filter((e) => e.tagName === "H2"), S = [];
    if (hs[0]) {
      const els = after(hs[0]), ps = els.filter((e) => e.tagName === "P" && txt(e)), lis = els.flatMap((e) => e.tagName === "UL" ? [...e.querySelectorAll("li")] : []);
      S.push(sec("scm-sp-i", `${head(txt(hs[0]))}${ps.map((x) => `<p class="cpp-lead">${x.innerHTML}</p>`).join("")}<ol class="ctl-obj-g scm-obj4">${lis.map((li, i) => `<li><span class="ctl-obj-n">${two(i)}</span><p>${li.innerHTML}</p></li>`).join("")}</ol>`));
    }
    if (hs[1]) {
      const list = [];
      after(hs[1]).forEach((e) => { if (e.tagName === "IMG") list.push({ img: src(e), ps: [] }); else if (e.tagName === "P" && txt(e) && list.length) list[list.length - 1].ps.push(e.innerHTML); });
      S.push(sec("scm-sp", `${head(txt(hs[1]), count(list.length))}<ul class="scm-sg">${list.map((s, i) => `<li class="scm-sc${i ? "" : " is-lead"}"><span class="scm-sc-l"><img src="${esc(s.img)}" alt="" loading="lazy"></span><div class="scm-sc-b">${s.ps.length > 1 && s.ps[0].length < 120 ? `<h3>${s.ps[0]}</h3>${s.ps.slice(1).map((x) => `<p>${x}</p>`).join("")}` : s.ps.map((x) => `<p>${x}</p>`).join("")}</div></li>`).join("")}</ul>`));
    }
    return S.length ? page(S) : null;
  }

  /* ------------------------------------------------------------------ Faculty & Research */
  function faculty(p) {
    const f = frag(p), el = kids(f), hs = el.filter((e) => e.tagName === "H2");
    const ho = hs.find((h) => /^Overview$/.test(txt(h))) || hs[1];
    const ps = after(ho).filter((e) => e.tagName === "P" && txt(e) && !e.querySelector("a") && !/View Details/.test(txt(e)));
    const intro = ps.filter((x) => txt(x).length > 120);
    const people = [];
    el.forEach((e, i) => {
      if (e.tagName !== "P") return;
      const a = e.querySelector("a"); if (!a || !/View Details/.test(txt(a))) return;
      const name = txt(e).replace(/^View Details/, "").trim(); if (!name) return;
      let img = null; for (let j = i - 1; j >= 0 && j > i - 6; j--) if (el[j].tagName === "IMG") { img = el[j]; break; }
      const area = el[i + 1] && el[i + 1].tagName === "P" ? txt(el[i + 1]) : "";
      people.push({ name, area, img: src(img), u: a.getAttribute("href") });
    });
    const areas = [...new Set(people.map((x) => x.area))];
    const card = (m) => `<li class="scm-fc"><a href="${esc(m.u)}" target="_blank" rel="noopener"><span class="scm-fc-m">${m.img ? `<img src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy">` : ""}</span><span class="scm-fc-b"><b>${esc(m.name)}</b><span>${esc(m.area)}</span><span class="scm-fc-go">View Details ${icon("arrow-up")}</span></span></a></li>`;
    return page([
      sec("scm-fr", `<div class="cpp-intro-g scm-fr-i"><div class="cpp-intro-l">${head(txt(hs[0]), people.length ? count(people.length) : "")}</div><div class="cpp-intro-r"><p class="ctl-k">${esc(txt(ho))}</p>${intro.map((x, i) => `<p class="${i ? "ctl-p" : "cpp-lead"}">${x.innerHTML}</p>`).join("")}</div></div>${areas.length > 1 ? tabs("scm-ar", areas, areas.map((a) => `<ul class="scm-fg">${people.filter((m) => m.area === a).map(card).join("")}</ul>`), areas.map((a) => people.filter((m) => m.area === a).length)) : `<ul class="scm-fg">${people.map(card).join("")}</ul>`}`)
    ]);
  }

  /* ------------------------------------------------------------------ Research Papers, projects, cases */
  const rows = (tb) => [...tb.querySelectorAll("tr")].map((tr) => [...tr.children].map((td) => ({ t: txt(td), h: td.innerHTML.replace(/<\/?p>/g, " ").trim() })));
  const SHOW = 12;
  const list = (cls, items, label) => { const id = `scm-l-${++uid}`; return `<ul class="${cls}" id="${id}">${items.map((x, i) => i < SHOW ? x : x.replace(/^<li /, "<li hidden data-more ")).join("")}</ul>${items.length > SHOW ? `<button type="button" class="cpp-btn cpp-btn-line scm-show" aria-controls="${id}" aria-expanded="false"><span>${esc(label)}</span> <span class="ctl-tb">${items.length - SHOW}</span></button>` : ""}`; };
  function pubs(p) {
    const f = frag(p), hs = kids(f).filter((e) => e.tagName === "H2"), S = [];
    const showLabel = (() => { const sp = kids(f).find((e) => e.tagName === "P" && /^Show more$/i.test(txt(e))); return sp ? txt(sp) : ""; })();
    hs.forEach((h) => {
      const els = after(h), t = txt(h), tbs = els.filter((e) => e.tagName === "TABLE");
      const intro = els.filter((e) => e.tagName === "P" && txt(e) && !/^Show more$/i.test(txt(e)) && !/^Year \d{4}$/.test(txt(e)));
      if (/^Research Papers/.test(t) && tbs[0]) {
        const r = rows(tbs[0]).filter((c) => c.length >= 4 && c[0].t && !/^Year$/i.test(c[0].t));
        const years = [...new Set(r.map((c) => c[0].t))];
        const card = (c) => `<li class="ctl-case scm-pa"><span class="ctl-case-no">${esc(c[3].t)}</span><p class="ctl-case-t">${esc(c[2].t)}</p><p class="ctl-case-a">${c[1].h}</p>${c[4] && c[4].t ? `<p class="scm-pa-v">${esc(c[4].t)}</p>` : ""}</li>`;
        S.push(sec("scm-pap", `${head(t, count(r.length))}${intro.map((x) => `<p class="cpp-lead ctl-lead-s">${x.innerHTML}</p>`).join("")}
          ${tabs("scm-py", years, years.map((y) => `<ul class="ctl-case-g">${r.filter((c) => c[0].t === y).map(card).join("")}</ul>`), years.map((y) => r.filter((c) => c[0].t === y).length))}`));
      } else if (/Contemporary Concerns/.test(t) && tbs.length) {
        const items = [];
        els.forEach((e, i) => {
          if (e.tagName !== "TABLE") return;
          const prev = els[i - 1], yr = prev && /^Year \d{4}$/.test(txt(prev)) ? txt(prev) : "";
          rows(e).filter((c) => c.length >= 3 && c[2].t && !/^(Title|Project #|Sr)/i.test(c[0].t + c[2].t) && !/Title of the Project/i.test(c[2].t)).forEach((c) => items.push(`<li class="scm-cc"><span class="scm-cc-o">${esc(c[1].t)}</span><p>${esc(c[2].t)}</p>${yr ? `<span class="scm-cc-y">${esc(yr)}</span>` : ""}</li>`));
        });
        S.push(sec("scm-ccs", `${head(t, count(items.length))}${list("scm-cg", items, showLabel)}`));
      } else if (/^Case Studies/.test(t) && tbs[0]) {
        const r = rows(tbs[0]).filter((c) => c.length >= 3 && c[2].t && !/^Year$/i.test(c[0].t));
        S.push(sec("scm-cas", `${head(t, count(r.length))}${list("ctl-case-g scm-csg", r.map((c) => `<li class="ctl-case">${art("case", "ctl-ic ctl-ic-sm")}<span class="ctl-case-no">${esc(c[0].t)}</span><p class="ctl-case-t">${esc(c[2].t)}</p><p class="ctl-case-a">${c[1].h}</p></li>`), showLabel)}`));
      } else if (/^White Paper/.test(t) && tbs[0]) {
        const r = rows(tbs[0]).filter((c) => c.length >= 4 && c[2].t && !/^Month$/i.test(c[0].t));
        S.push(sec("scm-wp", `${head(t, count(r.length))}<ol class="scm-wpl">${r.map((c, i) => `<li><span class="scm-wp-d"><b>${esc(c[0].t)}</b><span class="ctl-n">${two(i)}</span></span><div><p class="scm-wp-t">${esc(c[2].t)}</p><p class="scm-wp-p">${esc(c[1].t)}</p><p class="ctl-case-a">${esc(c[3].t)}</p></div></li>`).join("")}</ol>`));
      } else if (intro.length && !tbs.length) {
        const a = els.flatMap((e) => [...(e.querySelectorAll ? e.querySelectorAll("a") : [])])[0];
        S.push(sec("scm-br", `<div class="scm-br-c">${art("leaf", "ctl-ic ctl-ic-lg")}<div>${head(t)}${intro.map((x, i) => `<p class="${i ? "ctl-p" : "cpp-lead"}">${x.innerHTML.replace(/<a [\s\S]*?<\/a>/g, "")}</p>`).join("")}${a ? outLink(a.getAttribute("href"), txt(a), "cpp-btn cpp-btn-red") : ""}</div></div>`));
      }
    });
    return S.length ? page(S) : null;
  }

  /* ------------------------------------------------------------------ Events and Webinars */
  function events(p) {
    const f = frag(p), hs = kids(f).filter((e) => e.tagName === "H2"), hp = hs.find((h) => /^Past/.test(txt(h)));
    if (!hp) return null;
    const els = after(hp), stories = [];
    let cur = null;
    els.forEach((e) => {
      if (e.tagName === "IMG") { cur = { img: src(e), alt: e.getAttribute("alt") || "", t: "", sub: "", a: null }; stories.push(cur); return; }
      if (e.tagName !== "P" || !cur) return;
      const a = e.querySelector("a");
      if (a && /Read more/i.test(txt(e))) { cur.a = a; return; }
      const i = e.querySelector("i,em");
      cur.sub = i ? txt(i) : ""; cur.t = txt(e).replace(cur.sub, "").trim();
    });
    const rws = els.filter((e) => e.tagName === "TABLE").flatMap((tb) => rows(tb)).filter((c) => c.length >= 2 && c[1].t && !/^Date$/i.test(c[0].t));
    const S = [sec("scm-ev", `${head(txt(hs[0]))}<div class="scm-evh">${art("mic", "ctl-ic ctl-ic-lg")}<h3 class="scm-evh-t">${esc(txt(hp))}</h3>${count(stories.length + rws.length)}</div>
      <ul class="ctl-news-g scm-evg">${stories.map((s, i) => `<li class="ctl-nc${i ? "" : " is-lead"}">${s.a ? `<a href="${esc(s.a.getAttribute("href"))}" target="_blank" rel="noopener">` : `<div class="scm-nl">`}<span class="ctl-nc-m"><img src="${esc(s.img)}" alt="" loading="lazy"></span><span class="ctl-nc-b scm-nc-b"><span class="ctl-nc-t">${esc(s.t || s.alt)}</span>${s.sub ? `<span class="scm-nc-s">${esc(s.sub)}</span>` : ""}${s.a ? `<span class="scm-nc-go">${esc(txt(s.a))} ${icon("arrow-up")}</span>` : ""}</span>${s.a ? "</a>" : "</div>"}</li>`).join("")}</ul>`)];
    if (rws.length) S.push(sec("scm-tl", `<ol class="scm-tll">${rws.map((c) => `<li><span class="scm-tl-d">${esc(c[0].t)}</span><div class="scm-tl-b"><h3>${esc(c[1].t)}</h3>${c[2] && c[2].t ? `<p>${c[2].h.replace(/<\/?strong>/g, "")}</p>` : ""}</div></li>`).join("")}</ol>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Chairperson's Message */
  function chair(p) {
    const f = frag(p), h = kids(f).find((e) => e.tagName === "H2"), ps = after(h).filter((e) => e.tagName === "P" && txt(e));
    const sig = ps.slice(-3), body = ps.slice(0, -3);
    const hp = X.D.pages.find((q) => q.slug === "home"), hf = hp ? frag(hp) : null;
    const hc = hf && h2(hf, /Chairperson/), prev = hc && hc.previousElementSibling, img = prev && prev.tagName === "IMG" ? src(prev) : "";
    return page([sec("scm-msg", `${head(txt(h))}<div class="scm-ch">${img ? `<figure class="scm-ch-f"><img src="${esc(img)}" alt="${esc(txt(sig[0]))}" loading="lazy"><figcaption><b>${esc(txt(sig[0]))}</b><span>${esc(sig.slice(1).map(txt).join(", "))}</span></figcaption></figure>` : ""}
      <div class="scm-ch-b">${body[0] ? `<blockquote class="scm-ch-q"><p>${body[0].innerHTML}</p></blockquote>` : ""}<div class="scm-cols">${body.slice(1).map((x) => `<p>${x.innerHTML}</p>`).join("")}</div>
      <p class="scm-sig"><b>${esc(txt(sig[0]))}</b>${sig.slice(1).map((x) => `<span>${esc(txt(x))}</span>`).join("")}</p></div></div>`)]);
  }

  const R = { home, partnerships: sponsors, "faculty-research": faculty, publications: pubs, "events-webinars": events, "chairperson-message": chair };

  /* long lists open in place */
  document.addEventListener("click", (e) => {
    const s = e.target.closest(".scm-show");
    if (s) {
      const ul = document.getElementById(s.getAttribute("aria-controls")); if (!ul) return;
      ul.querySelectorAll("[data-more]").forEach((li) => { li.hidden = false; });
      s.remove();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
      return;
    }
    const b = e.target.closest(".scm-more"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    b.parentElement.classList.toggle("is-open", open);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  window.CX_DESIGN = window.CX_DESIGN || {};
  /* Chairperson's Message sits right after the Overview */
  const order = (list) => { const i = list.findIndex((x) => x.slug === "chairperson-message"); if (i < 1) return list; const out = list.slice(); const [m] = out.splice(i, 1); out.splice(1, 0, m); return out; };
  window.CX_DESIGN.scmc = { order, render: (p, ctx) => { X = ctx; uid = 0; const fn = R[p.slug]; return fn ? fn(p) : null; } };
})();
