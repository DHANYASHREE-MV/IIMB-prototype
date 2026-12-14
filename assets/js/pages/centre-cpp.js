/* Centre for Public Policy — its own design (14 Dec 2026). Every word, heading, date, photo and link comes from the
   official pages under https://www.iimb.ac.in/centres-of-excellence/cpp (data/centres/cpp.js), plus the People lists
   and year tabs kept in data/centres/cpp-extra.js. centre.js calls these renderers instead of its generic prose view;
   if one fails, the generic view is used. */
(() => {
  /* this file loads before core.js, so the shared helpers are looked up when a page is drawn */
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const kids = (f) => [...f.children];
  /* the elements after a heading, up to the next heading of the same or higher rank */
  const after = (h, stop = /^H2$/) => { const out = []; let n = h.nextElementSibling; while (n && !stop.test(n.tagName)) { out.push(n); n = n.nextElementSibling; } return out; };
  const h2 = (f, re) => kids(f).find((e) => e.tagName === "H2" && re.test(txt(e)));
  const ytId = (src) => (String(src).match(/embed\/([\w-]{6,})/) || [])[1];
  const html = (els) => els.map((e) => e.outerHTML).join("");

  let X; /* { href, go, C, D } from centre.js */
  const tabLink = (slug, label, cls = "cpp-btn") => `<a class="${cls}" href="${X.href(slug)}" data-go="${slug}"><span>${esc(label)}</span>${icon("arrow")}</a>`;
  const outLink = (u, label, cls = "cpp-btn") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${icon(/\.pdf(\?|$)/i.test(u) ? "arrow" : "arrow-up")}</a>`;
  /* a link from the official page, sent to the matching page here when there is one */
  const link = (a, cls = "cpp-btn") => {
    if (!a) return "";
    const u = a.getAttribute("href"), pg = X.pageByUrl(u);
    return pg ? tabLink(pg.slug, txt(a), cls) : outLink(u, txt(a), cls);
  };
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const sec = (cls, inner) => ({ cls, inner });
  const page = (list) => list.filter(Boolean).map((s, i) => `<section class="cpp-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"><div class="wrap">${s.inner}</div></section>`).join("");
  const film = (id, title) => `<figure class="cpp-film">${J.filmTile(id, title)}<figcaption>${esc(title)}</figcaption></figure>`;
  const dated = (el) => { /* <h3><b>02nd</b></h3><p>Sep 2026</p><p><a>…</a></p> */
    const out = [];
    el.forEach((e, i) => { if (e.tagName === "H3" && /^\d/.test(txt(e))) { const m = el[i + 1], a = el[i + 2] && el[i + 2].querySelector("a"); if (a) out.push({ d: txt(e), m: txt(m), a }); } });
    return out;
  };
  /* "Name : text", "Name; text" or "Name: text" → [name, text] */
  const who = (s) => {
    const c = s.indexOf(":"), sc = s.indexOf(";");
    if (c > 1 && c < 60) return [s.slice(0, c).trim(), s.slice(c + 1).trim()];
    if (sc > 1 && sc < 100) return [s.slice(0, sc).trim(), s.slice(sc + 1).trim()];
    return ["", s];
  };

  /* line drawings only (no words), picked by the official wording they sit beside */
  const ART = {
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    net: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><circle cx="12" cy="10" r="1.6"/><path d="M6.8 7.2l3.8 2M17.2 7.2l-3.8 2M12 11.6v4.2"/>',
    idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
    gov: '<path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    uni: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    quote: '<path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V13h5v5H4M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V13h5v5h-5"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8l5 3.2-5 3.2z"/>'
  };
  const art = (k, cls = "cpp-ic") => ART[k] ? `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ART[k]}</svg></span>` : "";
  const sentences = (t) => t.split(/(?<=\.)\s+(?=[A-Z‘“'"])/);
  /* "a, b, c and d" → [a, b, c, d] */
  const listOf = (t) => t.split(/,\s*(?:and\s+)?|\s+and\s+(?=[^,]+$)/).map((x) => x.trim()).filter(Boolean);
  const initials = (n) => n.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, "").split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  /* ------------------------------------------------------------------ Overview */
  function home(p) {
    const f = frag(p), S = [];
    const intro = h2(f, /^Introduction$/);
    if (intro) {
      const ps = after(intro).filter((e) => e.tagName === "P");
      const bro = ps.find((e) => /Download Brochure/i.test(txt(e)));
      const body = ps.filter((e) => e !== bro);
      const first = txt(body[0]);
      const m = first.match(/established in (\d{4}) through a partnership agreement between (.+?) [–-] aspires/);
      const partners = m ? m[2].split(/, United Nations Development Programme and /).length === 2 ? [m[2].split(", United Nations Development Programme and ")[0], "United Nations Development Programme", m[2].split(", United Nations Development Programme and ")[1]] : [] : [];
      /* the paragraphs after the first, split where the official text breaks the line, each shown as a card */
      const pieces = body.slice(1).flatMap((e) => e.innerHTML.split(/<br\s*\/?>/i)).map((x) => x.trim()).filter(Boolean);
      const pick = (t) => (/objectives|research/i.test(t) ? "target" : /networks|partnerships/i.test(t) ? "net" : "idea");
      const pillar = (h) => {
        const t = h.replace(/<[^>]+>/g, "").trim(), ss = sentences(t), fm = t.match(/has focused on (.+?)\.(\s|$)/);
        return `<article class="cpp-pillar">${art(pick(t))}<p class="cpp-pillar-t">${esc(ss[0])}</p>${ss.length > 1 ? `<p>${esc(ss.slice(1).join(" "))}</p>` : ""}${fm ? `<ul class="cpp-chips cpp-chips-s">${listOf(fm[1]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</article>`;
      };
      S.push(sec("cpp-intro", `<div class="cpp-intro-g">
          <div class="cpp-intro-l">${head("Introduction")}${bro ? link(bro.querySelector("a"), "cpp-btn cpp-btn-red") : ""}
            ${partners.length === 3 ? `<div class="cpp-found2"><p class="cpp-found2-y" aria-hidden="true">${esc(m[1])}</p><p class="cpp-found2-q">established in ${esc(m[1])} through a partnership agreement between</p><ol>${partners.map((x, i) => `<li>${art(["gov", "globe", "uni"][i])}<span>${esc(x)}</span></li>`).join("")}</ol></div>` : ""}</div>
          <div class="cpp-intro-r"><p class="cpp-lead">${body[0].innerHTML}</p><div class="cpp-pillars">${pieces.map(pillar).join("")}</div></div>
        </div>`));
    }
    const vids = h2(f, /^Videos$/);
    if (vids) {
      const el = after(vids), fl = [];
      el.forEach((e, i) => { const fr = e.querySelector("iframe"); if (fr) fl.push([ytId(fr.getAttribute("src")), txt(el[i + 1])]); });
      const more = el.map((e) => e.querySelector("a")).find((a) => a && /Load More/i.test(txt(a)));
      S.push(sec("cpp-vids", `${head("Videos", more ? link(more, "cpp-btn cpp-btn-line") : "")}<div class="cpp-films">${fl.filter((x) => x[0]).map((x) => film(...x)).join("")}</div>`));
    }
    const jjm = h2(f, /^Jal Jeevan Mission$/), sak = h2(f, /^Saksham$/);
    if (jjm || sak) {
      const card = (h, cls) => {
        const el = after(h), im = el.find((e) => e.tagName === "IMG"), ps = el.filter((e) => e.tagName === "P" || e.tagName === "UL"), a = ps.map((e) => e.querySelector("a")).find(Boolean);
        return `<article class="cpp-feat ${cls}"><div class="cpp-feat-m">${im ? `<img src="${esc(im.getAttribute("src"))}" alt="${esc(im.getAttribute("alt") || "")}" loading="lazy">` : ""}</div>
          <div class="cpp-feat-b"><h3 class="cpp-h3">${esc(txt(h))}</h3>${ps.filter((e) => !e.querySelector("a")).map((e) => (e.tagName === "UL" ? [...e.children].map((li) => `<p>${li.innerHTML}</p>`).join("") : e.outerHTML)).join("")}${a ? link(a) : ""}</div></article>`;
      };
      S.push(sec("cpp-feats", `<div class="cpp-feat-g">${jjm ? card(jjm, "is-jjm") : ""}${sak ? card(sak, "is-sak") : ""}</div>`));
    }
    const conf = h2(f, /^Conferences$/);
    if (conf) {
      const el = after(conf), list = dated(el), more = el.map((e) => e.querySelector("a")).find((a) => a && /View More/i.test(txt(a)));
      S.push(sec("cpp-confs", `${head("Conferences", more ? link(more, "cpp-btn cpp-btn-line") : "")}<ol class="cpp-tl">${list.map((x) => `<li><p class="cpp-tl-d"><span>${esc(x.d)}</span>${esc(x.m)}</p>${link(x.a, "cpp-tl-a")}</li>`).join("")}</ol>`));
    }
    const past = h2(f, /^Past Events$/);
    if (past) {
      const el = after(past), list = dated(el), more = el.map((e) => e.querySelector("a")).find((a) => a && /more past events/i.test(txt(a)));
      S.push(sec("cpp-evs", `${head("Past Events", more ? link(more, "cpp-btn cpp-btn-line") : "")}<ul class="cpp-ev">${list.map((x) => `<li><p class="cpp-ev-d"><span>${esc(x.d)}</span>${esc(x.m)}</p>${link(x.a, "cpp-ev-a")}</li>`).join("")}</ul>`));
    }
    const vp = h2(f, /^Visiting Policy/);
    if (vp) {
      const as = after(vp, /^H[23]$/).map((e) => e.querySelector("a")).filter(Boolean);
      S.push(sec("cpp-vpma", `<div class="cpp-vpma-in"><h2 class="cpp-h" data-split>${esc(txt(vp))}</h2><div class="cpp-acts">${as.map((a, i) => link(a, i ? "cpp-btn cpp-btn-line" : "cpp-btn cpp-btn-red")).join("")}</div></div>`));
    }
    const ct = kids(f).find((e) => e.tagName === "H3" && /^Centre for Public Policy$/.test(txt(e)));
    if (ct) {
      const p0 = ct.nextElementSibling, map = kids(f).find((e) => e.tagName === "IFRAME");
      const lines = p0 ? p0.innerHTML.split(/<br\s*\/?>/i).map((s) => s.replace(/<img[^>]*>/g, "").trim()).filter(Boolean) : [];
      const tel = lines.find((s) => /^\+91/.test(s)), fax = lines.find((s) => /^Fax/.test(s)), mail = lines.find((s) => /mailto:/.test(s));
      const addr = lines.filter((s) => ![tel, fax, mail].includes(s));
      S.push(sec("cpp-contact", `<div class="cpp-ct-g"><div><h2 class="cpp-h" data-split>${esc(txt(ct))}</h2><address class="cpp-addr">${addr.join("<br>")}</address>
        <ul class="cpp-ct">${tel ? `<li><a href="tel:${esc(tel.replace(/[^\d+]/g, ""))}">${tel}</a></li>` : ""}${fax ? `<li>${fax}</li>` : ""}${mail ? `<li class="is-mail">${icon("mail")}${mail}</li>` : ""}</ul></div>
        ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    }
    return page(S);
  }

  /* ------------------------------------------------------------------ People */
  function people(p) {
    const f = frag(p), E = IIMB.cppExtra && IIMB.cppExtra.people, S = [];
    const ps = kids(f).filter((e) => e.tagName === "P").flatMap((e) => e.innerHTML.split(/(?:<br\s*\/?>\s*){2,}/i)).map((s) => s.trim()).filter(Boolean);
    const theme = ps.find((s) => /broad themes/.test(s));
    const tm = theme && theme.match(/^(.*?are:)\s*(.+?)\.?$/s);
    const sh = ps.find((s) => /They include /.test(s));
    const shm = sh && sh.replace(/<[^>]+>/g, "").match(/^(.*?They include)\s+(.+?)\.?$/s);
    const count = (g) => (g.cards || g.bios || g.notes || g.names || []).length;
    const gIcon = (h) => (/Advisory/i.test(h) ? "gov" : /Doctoral|Academic/i.test(h) ? "uni" : /Research/i.test(h) ? "doc" : /Fellow|Officer/i.test(h) ? "idea" : "people");
    S.push(sec("cpp-pintro", `<div class="cpp-intro-g"><div class="cpp-intro-l">${head("People")}
        ${E ? `<nav class="cpp-dir" aria-label="On this page">${E.groups.map((g, i) => `<a href="#cpp-g${i}">${art(gIcon(g.h))}<span class="cpp-dir-h">${esc(g.h)}</span><span class="cpp-dir-n">${count(g)}</span></a>`).join("")}</nav>` : ""}</div>
      <div class="cpp-intro-r"><p class="cpp-lead">${ps[0] || ""}</p><div class="cpp-cols">${ps.slice(1).filter((s) => s !== theme && s !== sh).map((s) => `<p>${s}</p>`).join("")}</div>
      <div class="cpp-pboxes">${tm ? `<div class="cpp-pbox">${art("target")}<p class="cpp-themes-q">${tm[1]}</p><ul class="cpp-chips">${tm[2].split(/,\s*/).map((x) => `<li>${esc(x.trim())}</li>`).join("")}</ul></div>` : ""}
      ${shm ? `<div class="cpp-pbox">${art("net")}<p class="cpp-themes-q">${esc(shm[1])}:</p><ul class="cpp-chips">${listOf(shm[2]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : sh ? `<p>${sh}</p>` : ""}</div></div></div>`));
    if (!E) return page(S);
    E.groups.forEach((g, i) => {
      let body = "";
      if (g.kind === "cards") body = `<ul class="cpp-cards${g.cards.length <= 4 ? " is-few" : ""}">${g.cards.map((c) => `<li class="cpp-card">${c.a ? `<a href="${esc(c.a)}" target="_blank" rel="noopener">` : "<div>"}<span class="cpp-card-ph"><img src="${esc(c.img)}" alt="" loading="lazy"></span><span class="cpp-card-n">${esc(c.n)}</span>${c.r.map((r) => `<span class="cpp-card-r">${esc(r)}</span>`).join("")}${c.a ? `<span class="cpp-card-go">View Details${icon("arrow-up")}</span></a>` : "</div>"}</li>`).join("")}</ul>`;
      if (g.kind === "bios") body = `<div class="cpp-bios">${g.bios.map((b) => `<article class="cpp-bio"><span class="cpp-bio-ph">${b.img ? `<img src="${esc(b.img)}" alt="" loading="lazy">` : ""}</span><div><h3 class="cpp-h3">${esc(b.n)}</h3>${(b.meta || []).map((m) => `<p class="cpp-bio-m">${esc(m)}</p>`).join("")}<p>${esc(b.t)}</p>
        <p class="cpp-bio-act">${b.mail ? `<a class="cpp-mail" href="mailto:${esc(b.mail)}">${icon("mail")}${esc(b.mail)}</a>` : ""}${b.more ? tabLink(b.more, "Read more", "cpp-btn cpp-btn-line") : b.a ? outLink(b.a, "Read more", "cpp-btn cpp-btn-line") : ""}</p></div></article>`).join("")}</div>`;
      if (g.kind === "notes") body = `<ul class="cpp-notes">${g.notes.map((n) => `<li><div class="cpp-notes-h"><span class="cpp-mono" aria-hidden="true">${esc(initials(n.n))}</span><h3 class="cpp-notes-n">${esc(n.n)}</h3></div><p>${esc(n.t)}</p></li>`).join("")}</ul>`;
      if (g.kind === "names") body = `<ul class="cpp-names">${g.names.map((n) => `<li><span class="cpp-mono" aria-hidden="true">${esc(initials(n))}</span><span>${esc(n)}</span></li>`).join("")}</ul>`;
      S.push(sec(`cpp-grp cpp-k-${g.kind}" id="cpp-g${i}`, `${head(g.h)}${body}`));
    });
    S.push(sec("cpp-srcx", `<p class="src">The member lists are from <a href="${esc(E.url)}" target="_blank" rel="noopener">${esc(E.url.replace(/^https:\/\//, ""))}</a>, read 14 December 2026.</p>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Research */
  const items = (els) => els.flatMap((e) => (e.tagName === "UL" || e.tagName === "OL" ? [...e.querySelectorAll(":scope > li")] : e.tagName === "P" && txt(e) ? [e] : []));
  const itemHtml = (li) => { const [n, t] = who(txt(li)); return `<li>${n ? `<p class="cpp-it-n">${esc(n)}</p>` : ""}<p class="cpp-it-t">${esc(t)}</p></li>`; };
  const tabs = (id, names, panes) => `<div class="cpp-tabs" data-cpp-tabs><div class="cpp-tab-row" role="tablist">${names.map((n, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}">${esc(n)}</button>`).join("")}</div>
    ${panes.map((p, i) => `<div class="cpp-pane" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? " hidden" : ""}>${p}</div>`).join("")}</div>`;

  function research(p) {
    const f = frag(p), S = [], H = kids(f).filter((e) => e.tagName === "H2");
    const top = H[0] && after(H[0]).filter((e) => e.tagName === "P");
    if (top && top.length) S.push(sec("cpp-grant", `${head(txt(H[0]))}<div class="cpp-grant-g"><p class="cpp-lead">${top[0].innerHTML}</p><div class="cpp-cols">${html(top.slice(1))}</div></div>`));
    const ra = H.find((h, i) => i > 0 && /^Research Activity$/.test(txt(h)));
    const fo = H.find((h) => /^Fostering/.test(txt(h)));
    if (ra) {
      const inner = after(ra).filter((e) => e.tagName === "H3");
      const yrs = (IIMB.cppExtra && IIMB.cppExtra.researchYears) || [];
      const starts = [0, 1, 2, 3, 5, 7, 9]; /* the official tabs: one per year, from 2025–26 back to 2019-20 */
      const block = (h) => `<h3 class="cpp-h4">${esc(txt(h))}</h3><ul class="cpp-items">${items(after(h, /^H[23]$/)).map(itemHtml).join("")}</ul>`;
      let body;
      if (inner.length === 11 && yrs.length === 7) {
        const panes = starts.map((s, i) => inner.slice(s, starts[i + 1] || inner.length).map(block).join(""));
        body = tabs("cpp-ry", yrs, panes);
      } else body = inner.map(block).join("");
      S.push(sec("cpp-ract", `${head(txt(ra))}${body}`));
    }
    if (fo) {
      const el = after(fo), ims = el.filter((e) => e.tagName === "IMG"), ps = el.filter((e) => e.tagName === "P");
      S.push(sec("cpp-fkil", `${head(txt(fo))}<div class="cpp-fkil-g"><div class="cpp-fkil-m">${ims.map((im) => `<button type="button" class="cx-ph" data-lb><img src="${esc(im.getAttribute("src"))}" alt="" loading="lazy"></button>`).join("")}</div><div class="cpp-cols cpp-cols-1">${html(ps)}</div></div>`));
    }
    return page(S);
  }

  /* ------------------------------------------------------------------ Publications */
  function publications(p) {
    const f = frag(p), S = [], H = kids(f).filter((e) => e.tagName === "H2").slice(1);
    const cats = H.map((h) => {
      const el = after(h), uls = el.filter((e) => e.tagName === "UL");
      let yrs = el.filter((e) => /^H[3-6]$/.test(e.tagName) && /^\d{4}$/.test(txt(e))).map(txt);
      if (!yrs.length && /^Journals$/.test(txt(h))) yrs = (IIMB.cppExtra && IIMB.cppExtra.journalYears) || [];
      return { h: txt(h), uls, yrs: yrs.length === uls.length ? yrs : uls.map(() => "") };
    }).filter((c) => c.uls.length);
    const entry = (li) => {
      const p0 = li.querySelector("p") || li;
      const parts = p0.innerHTML.split(/<br\s*\/?>/i).map((s) => s.trim()).filter(Boolean);
      return `<li class="cpp-pub">${parts.length > 1 ? `<p class="cpp-pub-t">${parts[0]}</p>${parts.slice(1).map((s, i) => `<p class="${i === parts.length - 2 ? "cpp-pub-v" : "cpp-pub-a"}">${s}</p>`).join("")}` : `<p class="cpp-pub-t">${p0.innerHTML}</p>`}</li>`;
    };
    const catPane = (c, ci) => tabs(`cpp-py${ci}`, c.yrs.map((y, i) => y || String(i + 1)), c.uls.map((u) => `<ol class="cpp-pubs">${[...u.querySelectorAll(":scope > li")].map(entry).join("")}</ol>`));
    S.push(sec("cpp-pubsec", `${head("Publications")}${tabs("cpp-pc", cats.map((c) => c.h.replace(/:$/, "")), cats.map(catPane))}`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Degree granting programmes */
  function programmes(p) {
    const f = frag(p), S = [], H = kids(f).filter((e) => e.tagName === "H2");
    const ss = H[1];
    if (!ss) return "";
    const el = after(ss, /^H[24]$/), ims = el.filter((e) => e.tagName === "IMG"), ps = el.filter((e) => e.tagName === "P");
    const coords = ims.map((im) => [im, im.nextElementSibling]).filter(([, q]) => q && q.tagName === "P" && /^Prof\./.test(txt(q)));
    const body = ps.filter((q) => !coords.some(([, c]) => c === q));
    S.push(sec("cpp-ss", `<p class="cpp-kick">${esc(txt(H[0]))}</p>${head(txt(ss))}<div class="cpp-intro-g"><div class="cpp-intro-l"><ul class="cpp-coord">${coords.map(([im, q]) => `<li><span class="cpp-bio-ph"><img src="${esc(im.getAttribute("src"))}" alt="" loading="lazy"></span><span>${esc(txt(q))}</span></li>`).join("")}</ul></div>
      <div class="cpp-intro-r"><p class="cpp-lead">${body[0] ? body[0].innerHTML : ""}</p><div class="cpp-cols">${html(body.slice(1))}</div></div></div>`));
    const proj = kids(f).filter((e) => e.tagName === "H4").map((h) => { const e = after(h, /^(H2|H4|IMG)$/); const [t, ...sub] = h.innerHTML.split(/<br\s*\/?>/i); return `<article class="cpp-proj"><h3 class="cpp-h3">${t.replace(/<[^>]+>/g, "").trim()}</h3>${sub.map((s) => `<p class="cpp-proj-s">${s.replace(/<[^>]+>/g, "").trim()}</p>`).join("")}${e.map((q) => /^Group participants/.test(txt(q)) ? `<p class="cpp-proj-g">${q.innerHTML}</p>` : q.outerHTML).join("")}</article>`; });
    const last = kids(f).filter((e) => e.tagName === "IMG").pop();
    S.push(sec("cpp-projs", `<div class="cpp-proj-g">${proj.join("")}</div>${last && !ims.includes(last) ? `<figure class="cpp-wide"><button type="button" class="cx-ph" data-lb><img src="${esc(last.getAttribute("src"))}" alt="" loading="lazy"></button></figure>` : ""}`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Inequality Conversations */
  function inequality(p) {
    const f = frag(p), el = kids(f), fl = [];
    el.forEach((e, i) => { const fr = e.querySelector("iframe"); if (fr) fl.push([ytId(fr.getAttribute("src")), txt(el[i + 1])]); });
    return page([sec("cpp-ineq", `${head(txt(el[0]))}<div class="cpp-films cpp-films-3">${fl.filter((x) => x[0]).map((x) => film(...x)).join("")}</div>`)]);
  }

  /* ------------------------------------------------------------------ Saksham */
  function saksham(p) {
    const f = frag(p), S = [], el = kids(f), ps = el.filter((e) => e.tagName === "P");
    const all = ps.map(txt).join(" ");
    const fig = [
      [/(100) (Desktop Computers)/], [/(273) (pieces of furniture)/], [/donated to (30) (schools)/], [/built (2) (toilet complexes)/], [/(₹ 1\.2 Crore) (in School Transformation)/],
    ].map(([re]) => all.match(re)).filter(Boolean);
    /* the Saksham page has no picture of its own; the Overview's Saksham card uses the official Saksham banner */
    const homeP = X.D && X.D.pages && X.D.pages.find((q) => q.slug === "home");
    const im = f.querySelector("img") || (homeP && (() => { const hf = frag(homeP), hh = h2(hf, /^Saksham$/); return hh ? after(hh).find((e) => e.tagName === "IMG") : null; })());
    S.push(sec("cpp-sak", `${head(txt(el[0]))}${fig.length ? `<ul class="cpp-figs2">${fig.map((m) => `<li><span class="cpp-fig-n">${esc(m[1])}</span><span>${esc(m[2])}</span></li>`).join("")}</ul>` : ""}
      <div class="cpp-intro-g">${im ? `<div class="cpp-intro-l"><figure class="cpp-sak-m"><img src="${esc(im.getAttribute("src"))}" alt="${esc(im.getAttribute("alt") || "")}" loading="lazy"></figure></div>` : ""}
      <div class="cpp-intro-r"><p class="cpp-lead">${ps[0] ? ps[0].innerHTML : ""}</p><div class="cpp-cols">${html(ps.slice(1).filter((q) => !q.querySelector("a")))}</div></div></div>`));
    const lis = [...f.querySelectorAll("li")], links = ps.map((q) => q.querySelector("a")).filter(Boolean);
    const rows = lis.map((li) => { const a = li.querySelector("a"); const m = txt(li).match(/^([A-Z][a-z]+ \d{4}):\s*(.+)$/); return { a, d: m ? m[1] : "", t: m ? m[2] : txt(li) }; }).filter((r) => r.a);
    S.push(sec("cpp-reps", `<ol class="cpp-reps-l">${rows.map((r) => `<li><a href="${esc(r.a.getAttribute("href"))}" target="_blank" rel="noopener"><span class="cpp-reps-d">${esc(r.d)}</span><span class="cpp-reps-t">${esc(r.t)}</span>${icon("arrow-up")}</a></li>`).join("")}</ol>
      ${links.length ? `<div class="cpp-acts">${links.map((a) => link(a, "cpp-btn cpp-btn-line")).join("")}</div>` : ""}`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Conferences */
  function conferences(p) {
    const f = frag(p), S = [], H = kids(f).filter((e) => e.tagName === "H2");
    const up = H.find((h) => /Upcoming/.test(txt(h))), past = H.find((h) => /Past/.test(txt(h)));
    if (up) { const el = after(up); const a = el.map((e) => e.querySelector("a")).find(Boolean); S.push(sec("cpp-up", `<div class="cpp-up-card"><p class="cpp-kick">${esc(txt(up))}</p><h2 class="cpp-h" data-split>${esc(txt(el[0]))}</h2>${a ? link(a, "cpp-btn cpp-btn-red") : ""}</div>`)); }
    if (past) {
      const lis = [...(after(past).find((e) => e.tagName === "UL") || document.createElement("ul")).querySelectorAll(":scope > li")];
      const rows = lis.map((li) => { const as = [...li.querySelectorAll("a")]; const t = txt(as[0]); const y = (t.match(/\((\d{4})\)/) || t.match(/(\d{4})/) || [])[1] || ""; return `<li><p class="cpp-yr">${esc(y)}</p><div>${link(as[0], "cpp-tl-a")}${as.length > 1 ? `<p class="cpp-acts">${as.slice(1).map((a) => link(a, "cpp-chip-a")).join("")}</p>` : ""}</div></li>`; });
      S.push(sec("cpp-pastc", `${head(txt(past))}<ol class="cpp-years">${rows.join("")}</ol>`));
    }
    return page(S);
  }

  /* ------------------------------------------------------------------ Past events */
  function pastEvents(p) {
    const f = frag(p), el = kids(f).slice(1);
    const out = el.map((e) => {
      if (e.tagName === "UL") return `<ul class="cpp-ev cpp-ev-all">${[...e.querySelectorAll(":scope > li")].map((li) => { const a = li.querySelector("a"); return a ? `<li>${link(a, "cpp-ev-a")}</li>` : ""; }).join("")}</ul>`;
      if (/^H[2-6]$/.test(e.tagName) || (e.tagName === "P" && !e.querySelector("a") && txt(e))) return `<h3 class="cpp-h4">${esc(txt(e))}</h3>`;
      if (e.tagName === "P" && e.querySelector("a")) return `<ul class="cpp-ev cpp-ev-all"><li>${link(e.querySelector("a"), "cpp-ev-a")}</li></ul>`;
      return "";
    }).join("");
    return page([sec("cpp-pev", `${head(txt(kids(f)[0]))}${out}`)]);
  }

  /* ------------------------------------------------------------------ Practice in Public Spaces */
  function practice(p) {
    const f = frag(p), S = [], el = kids(f);
    const intro = el.find((e) => e.tagName === "P");
    const t1 = el.find((e) => e.tagName === "TABLE");
    const talks = t1 ? [...t1.querySelectorAll("tr")].map((tr) => ({ t: txt(tr.querySelector("h3")), d: txt(tr.querySelector("p")) })).filter((x) => x.t) : [];
    S.push(sec("cpp-pps", `${head(txt(el[0]))}<p class="cpp-lead">${intro ? intro.innerHTML : ""}</p><ol class="cpp-talks">${talks.map((x) => `<li><p class="cpp-talk-d">${esc(x.d)}</p><p class="cpp-talk-t">${esc(x.t)}</p></li>`).join("")}</ol>`));
    /* the rest of the page (report, seminar series, earlier events) in the official order */
    const rest = t1 ? el.slice(el.indexOf(t1) + 1) : [];
    const wrap = document.createElement("div"); rest.forEach((e) => wrap.append(e.cloneNode(true)));
    wrap.querySelectorAll("img").forEach((im) => { if (/pdf_2\.png/.test(im.getAttribute("src"))) im.remove(); });
    wrap.querySelectorAll("table").forEach((x) => { const w = document.createElement("div"); w.className = "cx-table"; x.before(w); w.append(x); });
    S.push(sec("cpp-ppsr", `<div class="cx-prose cpp-prose">${wrap.innerHTML}</div>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Senior Fellow */
  function fellows(p) {
    const f = frag(p), el = kids(f).slice(1), groups = [[]];
    el.forEach((e) => { if (/^-{4,}$/.test(txt(e))) groups.push([]); else groups[groups.length - 1].push(e); });
    const S = [sec("cpp-sfh", head(txt(kids(f)[0])))];
    groups.filter((g) => g.length).forEach((g) => {
      const im = g.find((e) => e.tagName === "IMG"), name = g.find((e) => e.tagName === "P" && e.querySelector("strong") && txt(e) === txt(e.querySelector("strong")));
      const meta = g.filter((e) => e.tagName === "P" && e !== name && (/^(Area|Qualification|Email)\b/.test(txt(e)) || /^Chairperson/.test(txt(e))));
      const rest = g.filter((e) => e !== im && e !== name && !meta.includes(e));
      S.push(sec("cpp-sf", `<div class="cpp-sf-g"><aside class="cpp-sf-card">${im ? `<span class="cpp-bio-ph"><img src="${esc(im.getAttribute("src"))}" alt="" loading="lazy"></span>` : ""}<h2 class="cpp-h3">${esc(txt(name))}</h2>${meta.map((m) => `<p class="cpp-bio-m">${m.innerHTML}</p>`).join("")}</aside>
        <div class="cx-prose cpp-prose">${html(rest)}</div></div>`));
    });
    return page(S);
  }

  const R = { home, people, research, publications, programmes, "inequality-conversations": inequality, saksham, conferences, "past-event": pastEvents, "practice-public-spaces": practice, "senior-fellow": fellows };

  /* tabs inside a designed page */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cpp-tabs] > .cpp-tab-row > [role=tab]"); if (!b) return;
    const box = b.closest("[data-cpp-tabs]");
    [...b.parentNode.children].forEach((x) => x.setAttribute("aria-selected", x === b));
    [...box.children].filter((x) => x.classList.contains("cpp-pane")).forEach((x) => { x.hidden = x.id !== b.getAttribute("aria-controls"); });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest && e.target.closest("[data-cpp-tabs] > .cpp-tab-row > [role=tab]"); if (!b || !/^Arrow(Left|Right)$/.test(e.key)) return;
    const all = [...b.parentNode.children], n = all[(all.indexOf(b) + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
    n.focus(); n.click();
  });

  window.CX_DESIGN = window.CX_DESIGN || {};
  /* tab wording: the official all-capitals title "DEGREE GRANTING PROGRAMMES" shown in title case */
  const tab = (s) => (s === s.toUpperCase() && /[A-Z]{3}/.test(s) ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : s);
  /* the hero picture for each section: that section's own official photos; a drawing where the page has none.
     The Overview keeps the photo mosaic (returns null). */
  const HERO_ART = { publications: "doc", conferences: "globe", "past-event": "people" };
  const tile = (src, cls = "") => `<span class="cx-slide cpq-t${cls}"><img src="${esc(src)}" alt=""></span>`;
  const pageImgs = (p) => { const f = frag(p); return [...new Set([...f.querySelectorAll("img")].map((i) => i.getAttribute("src") || "").filter((u) => u && !/\.svg(\?|$)|pdf_2\.png/i.test(u)))]; };
  function hero(p, ctx) {
    X = ctx;
    const s = p.slug;
    if (s === "home") return null;
    let list = [];
    if (s === "people") { const g = IIMB.cppExtra && IIMB.cppExtra.people.groups.find((x) => x.cards); list = g ? g.cards.map((c) => c.img).filter(Boolean).slice(0, 6) : []; }
    else if (s === "programmes") { list = pageImgs(p); list = [...list.filter((u) => /Everyday/i.test(u)), ...list.filter((u) => !/Everyday/i.test(u))].slice(0, 3); }
    else if (s === "inequality-conversations") { const f = frag(p); list = [...f.querySelectorAll("iframe")].map((fr) => ytId(fr.getAttribute("src"))).filter(Boolean).slice(0, 3).map((id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`); }
    else if (s === "saksham") { const homeP = ctx.D && ctx.D.pages.find((q) => q.slug === "home"); list = homeP ? pageImgs(homeP).filter((u) => /WA0031|saksham/i.test(u)).slice(0, 1) : []; }
    else if (s === "senior-fellow") list = pageImgs(p).slice(0, 1);
    else list = pageImgs(p).slice(0, 3);
    if (list.length) return list.map((u, i) => tile(u, s === "people" ? " cpq-face" : i === 0 ? " cpq-main" : "")).join("");
    const k = HERO_ART[s] || "idea";
    return `<span class="cx-slide cpq-t cpq-art" aria-hidden="true"><i class="cpq-ring"></i><i class="cpq-ring cpq-ring2"></i>${art(k, "cpq-art-ic")}</span>`;
  }
  window.CX_DESIGN.cpp = { tab, hero, render: (p, ctx) => { X = ctx; const fn = R[p.slug]; return fn ? fn(p) : null; } };
})();
