/* Israel Centre — its own design (14 Dec 2026). Every word, heading, date, photo and link comes from the official
   pages under https://www.iimb.ac.in/centres-of-excellence/israel-centre (data/centres/israel-centre.js), plus the
   Media page's date groups and links kept in data/centres/israel-extra.js. It shares the Public Policy building
   blocks (cpp-* classes, tabs) and adds its own pieces (isr-*). centre.js falls back to the generic view on error. */
(() => {
  /* this file loads before core.js, so the shared helpers are looked up when a page is drawn */
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const kids = (f) => [...f.children];
  const after = (h, stop = /^H2$/) => { const out = []; let n = h.nextElementSibling; while (n && !stop.test(n.tagName)) { out.push(n); n = n.nextElementSibling; } return out; };
  const h2 = (f, re) => kids(f).find((e) => e.tagName === "H2" && re.test(txt(e)));
  const ytId = (src) => (String(src).match(/embed\/([\w-]{6,})/) || [])[1];
  const src = (im) => esc(im.getAttribute("src"));
  const n2 = (i) => String(i + 1).padStart(2, "0");

  let X;
  const outLink = (u, label, cls = "cpp-btn") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${icon(/\.pdf(\?|$)/i.test(u) ? "arrow" : "arrow-up")}</a>`;
  const link = (a, cls = "cpp-btn", label) => {
    if (!a) return "";
    const u = a.getAttribute("href"), pg = X.pageByUrl(u);
    return pg ? `<a class="${cls}" href="${X.href(pg.slug)}" data-go="${pg.slug}"><span>${esc(label || txt(a))}</span>${icon("arrow")}</a>` : outLink(u, label || txt(a), cls);
  };
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const sec = (cls, inner) => ({ cls, inner });
  const page = (list) => list.filter(Boolean).map((s, i) => `<section class="cpp-s isr-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"><div class="wrap">${s.inner}</div></section>`).join("");
  /* line drawings only (no words): picked by the official wording they sit beside */
  const P = {
    leaf: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l7-7"/>',
    health: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M7.5 11h2.5l1.5-2 2 4 1.5-2h1.5"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.6c-.5-.9-1.4-1.4-2.5-1.4-1.4 0-2.5.8-2.5 1.9s1.1 1.6 2.5 1.9 2.5.8 2.5 1.9-1.1 1.9-2.5 1.9c-1.1 0-2-.5-2.5-1.4M12 6.6v1.6M12 15.8v1.6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12.8 10l-2 4h2.6l-2 4"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    swap: '<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8M8.5 11h5M11 8.5v5"/>',
    rocket: '<path d="M12 15l-3-3c1.5-5 5-8.5 11-8.5 0 6-3.5 9.5-8 11.5z"/><path d="M9 12l-4.5 1 2.5-4.5h3.5M12 15l-1 4.5 4.5-2.5v-3.5"/><circle cx="15" cy="9" r="1.3"/>',
    quote: '<path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V13h5v5H4M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V13h5v5h-5"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
  };
  const art = (k, cls = "isr-ic") => P[k] ? `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg></span>` : "";
  const pickArt = (s, list) => (list.find(([re]) => re.test(s)) || [])[1];
  const FIELD = [[/agri/i, "leaf"], [/health/i, "health"], [/fin/i, "coin"], [/Industry/i, "gear"], [/mobile|telecom/i, "phone"], [/water|energy/i, "drop"]];
  const ACT = [[/Executive Education/i, "case"], [/course/i, "book"], [/exchange/i, "swap"], [/seminars|conferences/i, "people"], [/research|case studies/i, "search"], [/entrepreneurial|start-up/i, "rocket"]];
  /* outlet initials for the press cards, e.g. The Times of India → TI */
  const mono = (o) => o.replace(/^The\s+/i, "").split(/\s+/).filter((w) => !/^(of|on|with|the|and)$/i.test(w)).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const tabs = (id, names, panes) => `<div class="cpp-tabs" data-cpp-tabs><div class="cpp-tab-row" role="tablist">${names.map((n, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}">${n}</button>`).join("")}</div>
    ${panes.map((p, i) => `<div class="cpp-pane" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? " hidden" : ""}>${p}</div>`).join("")}</div>`;

  /* ------------------------------------------------------------------ Overview */
  function home(p) {
    const f = frag(p), S = [];
    const ov = h2(f, /^Overview$/);
    if (ov) {
      const el = after(ov), ims = el.filter((e) => e.tagName === "IMG");
      const ps = el.filter((e) => e.tagName === "P" && !e.querySelector("iframe,a") && !e.querySelector("em"));
      const note = el.find((e) => e.tagName === "P" && e.querySelector("em"));
      const bro = el.map((e) => e.querySelector && e.querySelector("a")).find((a) => a && /Brochure/i.test(txt(a)));
      const fr = el.map((e) => e.querySelector && e.querySelector("iframe")).find(Boolean);
      const comp = ps.find((e) => /fundamental complementarity/.test(txt(e)));
      const sect = ps.find((e) => /These include /.test(txt(e)));
      const rest = ps.filter((e) => e !== comp && e !== sect);
      const y92 = txt(rest[0]).match(/since (1992) when (formal diplomatic relations were established)/);
      const agr = ps.map(txt).join(" ").match(/in (November 2016), (more than 20 agreements were signed between the heads of Israeli and Indian universities)/);
      S.push(sec("isr-ov", `<div class="cpp-intro-g">
          <div class="cpp-intro-l">${head("Overview")}
            ${note ? `<p class="isr-note">${note.querySelector("em").innerHTML}</p>` : ""}
            ${bro ? `<div class="cpp-acts">${link(bro, "cpp-btn cpp-btn-red")}</div>` : ""}
            ${fr && ytId(fr.getAttribute("src")) ? `<figure class="cpp-film isr-film">${J.filmTile(ytId(fr.getAttribute("src")), "Israel Centre at IIMB")}</figure>` : ""}</div>
          <div class="cpp-intro-r"><p class="cpp-lead">${rest[0] ? rest[0].innerHTML : ""}</p><div class="cpp-cols">${rest.slice(1).map((e) => e.outerHTML).join("")}</div></div>
        </div>
        ${y92 || agr ? `<div class="isr-years">${y92 ? `<div class="isr-yr"><p class="isr-yr-n" aria-hidden="true">${y92[1]}</p><p class="isr-yr-t">${esc(y92[2])}</p></div>` : ""}${agr ? `<div class="isr-yr"><p class="isr-yr-n" aria-hidden="true">${agr[1].replace(/^November /, "")}</p><p class="isr-yr-t">${esc(agr[1])}: ${esc(agr[2])}</p></div>` : ""}</div>` : ""}`));
      /* the two photos, then the India-Israel complementarity and the new fields of partnership */
      const ct = comp ? txt(comp).split(/(?<=\.)\s+/) : [];
      const pick = (re) => ct.find((s) => re.test(s)) || "";
      const sm = sect && txt(sect).match(/^(.*?)These include (.+?)\.?$/);
      S.push(sec("isr-comp", `${ims.length ? `<div class="isr-photos">${ims.map((im) => `<figure><img src="${src(im)}" alt="${esc(im.getAttribute("alt") || "")}" loading="lazy"></figure>`).join("")}</div>` : ""}
        ${ct.length ? `<p class="isr-comp-q">${esc(ct[0])}</p>
        <div class="isr-pair">
          <article class="isr-side"><p class="isr-side-k">Israel</p><p class="isr-side-t">${esc(pick(/^Israel offers/))}</p><p class="isr-side-g">${icon("arrow")}<span>${esc(pick(/^India seeks/))}</span></p></article>
          <span class="isr-link" aria-hidden="true"><span class="isr-link-l"></span>${art("swap", "isr-link-c")}<span class="isr-link-l"></span></span>
          <article class="isr-side"><p class="isr-side-k">India</p><p class="isr-side-t">${esc(pick(/^India offers/))}</p><p class="isr-side-g">${icon("arrow")}<span>${esc(pick(/^Israel seeks/))}</span></p></article>
        </div>` : ""}
        ${sm ? `<div class="isr-sect"><p>${esc(sm[1].trim())} These include:</p><ul class="isr-fields">${sm[2].split(/,\s*/).map((x) => x.replace(/^and\s+/, "").trim()).filter(Boolean).map((x) => `<li>${art(pickArt(x, FIELD))}<span>${esc(x)}</span></li>`).join("")}</ul></div>` : ""}`));
    }
    /* Message from the Chairperson */
    const msg = h2(f, /^Message from the Chairperson$/);
    if (msg) {
      const im = msg.previousElementSibling && msg.previousElementSibling.tagName === "IMG" ? msg.previousElementSibling : null;
      const el = after(msg).filter((e) => e.tagName === "P");
      const nm = el[0], role = el[1], sig = el.find((e, i) => i > 1 && e.querySelector("strong"));
      const body = el.filter((e) => e !== nm && e !== role && e !== sig);
      S.push(sec("isr-msg", `<div class="isr-msg-g">
          <aside class="isr-msg-who">${im ? `<span class="isr-msg-ph"><img src="${src(im)}" alt="${esc(im.getAttribute("alt") || "")}" loading="lazy"></span>` : ""}<p class="isr-msg-n">${esc(txt(nm).replace(/,$/, ""))}</p><p class="isr-msg-r">${esc(txt(role))}</p></aside>
          <div>${head(txt(msg))}<blockquote class="isr-quote">${art("quote", "isr-qm")}${body.map((e, i) => `<p${i ? "" : ` class="is-first"`}>${e.innerHTML}</p>`).join("")}</blockquote>${sig ? `<p class="isr-sig">${sig.querySelector("strong").innerHTML}</p>` : ""}</div>
        </div>`));
    }
    /* Advisory Board: photo, name, and the full profile behind Know More */
    const adv = h2(f, /^Advisory Board$/);
    if (adv) {
      const people = [];
      let n = adv.nextElementSibling;
      while (n && n !== msg && !(n.tagName === "IMG" && n.nextElementSibling === msg)) {
        if (n.tagName === "H2") people.push({ n: txt(n), img: n.previousElementSibling && n.previousElementSibling.tagName === "IMG" ? n.previousElementSibling : null, bio: [] });
        else if (n.tagName === "P" && people.length) people[people.length - 1].bio.push(n);
        n = n.nextElementSibling;
      }
      S.push(sec("isr-advs", `${head(txt(adv))}<ul class="isr-adv-g">${people.map((x, i) => `<li class="isr-adv">
          <span class="isr-adv-ph">${x.img ? `<img src="${src(x.img)}" alt="" loading="lazy">` : ""}</span>
          <h3 class="cpp-h3">${esc(x.n)}</h3><p class="isr-adv-s">${esc((txt(x.bio[0]).match(/^.+?\.(?=\s|$)/) || [txt(x.bio[0])])[0])}</p>
          <details class="isr-more"><summary><span>Know More</span>${icon("plus")}</summary><div class="isr-more-b">${x.bio.map((b) => `<p>${b.innerHTML}</p>`).join("")}</div></details>
        </li>`).join("")}</ul>`));
    }
    /* Israel-centric Work at IIMB */
    const work = h2(f, /^Israel-centric Work/);
    if (work) {
      const el = after(work), ims = el.filter((e) => e.tagName === "IMG"), ps = el.filter((e) => e.tagName === "P");
      S.push(sec("isr-work", `<div class="isr-work-g"><div class="isr-work-m">${ims.map((im) => `<figure><img src="${src(im)}" alt="" loading="lazy"></figure>`).join("")}</div>
        <div>${head(txt(work))}<ol class="isr-num">${ps.map((e, i) => `<li><span class="isr-num-n">${n2(i)}</span><p>${e.innerHTML}</p></li>`).join("")}</ol></div></div>`));
    }
    /* Role, Mission, Objectives */
    const role = h2(f, /^Role of Israel Centre/);
    if (role) {
      const ps = after(role).filter((e) => e.tagName === "P");
      S.push(sec("isr-role", `<div class="cpp-intro-g"><div class="cpp-intro-l">${head(txt(role))}</div><div class="cpp-intro-r"><p class="cpp-lead">${ps[0] ? ps[0].innerHTML : ""}</p><div class="cpp-cols cpp-cols-1">${ps.slice(1).map((e) => e.outerHTML).join("")}</div></div></div>`));
    }
    const mis = h2(f, /^Mission of Israel Centre/);
    if (mis) {
      const el = after(mis), items = [];
      el.forEach((e, i) => { if (e.tagName === "P") items.push({ p: e, im: el[i - 1] && el[i - 1].tagName === "IMG" ? el[i - 1] : null }); });
      S.push(sec("isr-miss", `${head(txt(mis))}<div class="isr-mis-g">${items.map((x) => `<article class="isr-mis">${x.im ? `<span class="isr-mis-ic"><img src="${src(x.im)}" alt="" loading="lazy"></span>` : ""}<p>${x.p.innerHTML}</p></article>`).join("")}</div>`));
    }
    const obj = h2(f, /^Objectives$/);
    if (obj) {
      const ps = after(obj).filter((e) => e.tagName === "P");
      S.push(sec("isr-obj", `${head(txt(obj))}<ol class="isr-obj-g">${ps.map((e, i) => `<li><span class="isr-obj-n">${n2(i)}</span><p>${e.innerHTML}</p></li>`).join("")}</ol>`));
    }
    /* Proposed Activities: the last item's two places sit under it, as on the official list */
    const act = h2(f, /^Proposed Activities$/);
    if (act) {
      const ul = after(act).find((e) => e.tagName === "UL"), lis = ul ? [...ul.children].map((li) => li.innerHTML.trim()) : [];
      const k = lis.findIndex((s) => /:\s*$/.test(s));
      const main = k >= 0 ? lis.slice(0, k + 1) : lis, subs = k >= 0 ? lis.slice(k + 1) : [];
      S.push(sec("isr-act", `<div class="cpp-intro-g"><div class="cpp-intro-l">${head(txt(act))}</div><div class="cpp-intro-r"><ol class="isr-acts">${main.map((s, i) => `<li${i === k ? ' class="is-wide"' : ""}>${art(pickArt(s, ACT))}<span class="isr-num-n">${n2(i)}</span><div><p>${s}</p>${i === k && subs.length ? `<ul class="isr-sub">${subs.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div></li>`).join("")}</ol></div></div>`));
    }
    /* Past Events */
    const past = h2(f, /^Past Events$/);
    if (past) {
      const ps = after(past).filter((e) => e.tagName === "P");
      const t = ps.find((e) => e.querySelector("strong") && txt(e) === txt(e.querySelector("strong")));
      const when = ps.find((e) => /is scheduled during/.test(txt(e)));
      const m = when && txt(when).match(/during (.+?) on (\w+) (\d{1,2}), (\d{4}) at (.+?)\.?$/);
      const body = ps.filter((e) => e !== t && e !== when);
      const talk = body.map(txt).join(" ").match(/titled, ‘(.+?)’/);
      S.push(sec("isr-past", `${head(txt(past))}<article class="isr-ev">
          <div class="isr-ev-d">${m ? `<p class="isr-ev-day">${esc(m[3])}</p><p class="isr-ev-my">${esc(m[2])} ${esc(m[4])}</p><p class="isr-ev-at">${art("clock", "isr-ev-ic")}${esc(m[1])}</p><p class="isr-ev-at">${art("pin", "isr-ev-ic")}${esc(m[5])}</p>` : ""}</div>
          <div class="isr-ev-b">${t ? `<h3 class="cpp-h3">${esc(txt(t))}</h3>` : ""}${talk ? `<p class="isr-ev-talk">‘${esc(talk[1])}’</p>` : ""}${body.map((e) => e.outerHTML).join("")}${when ? `<p class="isr-ev-when">${when.innerHTML}</p>` : ""}</div>
        </article>`));
    }
    return page(S);
  }

  /* ------------------------------------------------------------------ Executive Education Programmes */
  function eep(p) {
    const f = frag(p), hs = kids(f).filter((e) => e.tagName === "H3");
    return page([sec("isr-eeps", `${head(txt(kids(f)[0]))}<div class="isr-eep-g">${hs.map((h, i) => {
      const ps = after(h, /^H[23]$/).filter((e) => e.tagName === "P"), a = ps.map((e) => e.querySelector("a")).find(Boolean);
      return `<article class="isr-eep"><p class="isr-eep-n">${n2(i)}</p><h3 class="cpp-h3">${esc(txt(h))}</h3>${ps.filter((e) => !e.querySelector("a")).map((e) => e.outerHTML).join("")}${a ? `<div class="cpp-acts">${link(a, "cpp-btn cpp-btn-red", "Read More")}</div>` : ""}</article>`;
    }).join("")}</div>`)]);
  }

  /* ------------------------------------------------------------------ People */
  function people(p) {
    const f = frag(p), el = kids(f), out = [];
    el.forEach((im, i) => {
      if (im.tagName !== "IMG") return;
      /* the name is the text after the "view" link (the photo's alt text is sometimes only the surname) */
      const a = el[i - 1] && el[i - 1].tagName === "A" ? el[i - 1].getAttribute("href") : "";
      const j = el.findIndex((e, k) => k > i && e.tagName === "P" && /^view.+/.test(txt(e)));
      const n = j > 0 ? txt(el[j]).replace(/^view/, "").trim() : im.getAttribute("alt") || "";
      out.push({ n, a, img: im.getAttribute("src"), r: j > 0 && el[j + 1] ? txt(el[j + 1]) : "" });
    });
    return page([sec("isr-people", `${head(txt(el[0]))}<ul class="cpp-cards isr-cards">${out.map((c) => `<li class="cpp-card">${c.a ? `<a href="${esc(c.a)}" target="_blank" rel="noopener">` : "<div>"}<span class="cpp-card-ph"><img src="${esc(c.img)}" alt="" loading="lazy"></span><span class="cpp-card-n">${esc(c.n)}</span>${c.r ? `<span class="cpp-card-r">${esc(c.r)}</span>` : ""}${c.a ? `<span class="cpp-card-go">View${icon("arrow-up")}</span></a>` : "</div>"}</li>`).join("")}</ul>`)]);
  }

  /* ------------------------------------------------------------------ Media: press coverage by date */
  function media(p) {
    const f = frag(p), E = IIMB.israelExtra && IIMB.israelExtra.media;
    if (!E) return null;
    const card = (x) => `<li class="isr-press"><div class="isr-press-h"><span class="isr-mono" aria-hidden="true">${esc(mono(x.o))}</span><p class="isr-press-o">${esc(x.o)}</p></div>${art("quote", "isr-press-q")}<h3 class="isr-press-t">${esc(x.t)}</h3>
      ${x.a || x.clip ? `<p class="isr-press-a">${x.a ? outLink(x.a, "Read more", "cpp-btn cpp-btn-line") : ""}${x.clip ? outLink(x.clip, "Scanned Clip", "cpp-btn cpp-btn-line") : ""}</p>` : ""}</li>`;
    return page([sec("isr-media", `${head(txt(kids(f)[0]))}${tabs("isr-md", E.groups.map((g) => `${esc(g.d)} <span class="isr-cnt">${g.items.length}</span>`), E.groups.map((g) => `<ul class="isr-press-g">${g.items.map(card).join("")}</ul>`))}`)]);
  }

  /* ------------------------------------------------------------------ Contact */
  function contact(p) {
    const f = frag(p), el = kids(f), org = el.find((e, i) => i && e.tagName === "H2"), ps = el.filter((e) => e.tagName === "P"), map = el.find((e) => e.tagName === "IFRAME");
    const lines = ps.flatMap((e) => e.innerHTML.split(/<br\s*\/?>/i)).map((s) => s.replace(/<img[^>]*>/g, "").trim()).filter(Boolean);
    const tels = lines.filter((s) => /^\+91/.test(s)), mail = lines.find((s) => /mailto:/.test(s)), addr = lines.filter((s) => !tels.includes(s) && s !== mail);
    return page([sec("cpp-contact isr-contact", `<div class="cpp-ct-g"><div><p class="cpp-kick">${esc(txt(el[0]))}</p><h2 class="cpp-h" data-split>${esc(txt(org))}</h2><address class="cpp-addr">${addr.join("<br>")}</address>
      <ul class="cpp-ct">${tels.map((t, i) => `<li>${i === 0 ? `<a href="tel:${esc(t.split("/")[0].replace(/[^\d+]/g, ""))}">${t}</a>` : t}</li>`).join("")}${mail ? `<li class="is-mail">${icon("mail")}${mail}</li>` : ""}</ul></div>
      ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`)]);
  }

  const R = { home, eep, people, media, contact };
  window.CX_DESIGN = window.CX_DESIGN || {};
  /* the hero picture for each section: the section's own official photos; a drawing where the page has none */
  const HERO_ART = { eep: "case", media: "quote", contact: "pin" };
  const hTile = (u, cls = "") => `<span class="cx-slide cpq-t${cls}"><img src="${J.esc(u)}" alt=""></span>`;
  const hImgs = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return [...new Set([...t.content.querySelectorAll("img")].map((i) => i.getAttribute("src") || "").filter((u) => u && !/\.svg(\?|$)/i.test(u)))]; };
  function hero(p, ctx) {
    X = ctx;
    const s = p.slug;
    if (s === "home") {
      const L = hImgs(p), wide = L.filter((u) => /Daniel%20Carmon|Daniel Carmon/i.test(u)), ph = L.filter((u) => /\/israel1?\.png/i.test(u));
      if (wide.length) return hTile(wide[0], " cpq-wide") + ph.slice(0, 2).map((u) => hTile(u, " cpq-half")).join("");
    }
    if (s === "people") { const L = hImgs(p).slice(0, 6); if (L.length) return L.map((u) => hTile(u, " cpq-face")).join(""); }
    const k = HERO_ART[s] || "people";
    return `<span class="cx-slide cpq-t cpq-art" aria-hidden="true"><i class="cpq-ring"></i><i class="cpq-ring cpq-ring2"></i>${art(k, "cpq-art-ic")}</span>`;
  }
  window.CX_DESIGN["israel-centre"] = { hero, render: (p, ctx) => { X = ctx; const fn = R[p.slug]; return fn ? fn(p) : null; } };
})();
