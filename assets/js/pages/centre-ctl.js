/* Centre for Teaching and Learning — its own design (14 Dec 2026). Every word, heading, date, number, photo, film and
   link comes from the official pages under https://www.iimb.ac.in/centres-of-excellence/ctl (data/centres/ctl.js).
   Drawings, numbering, counts and the bar lengths of the sales chart are the only things added. centre.js calls these
   renderers instead of its generic prose view; if one fails, the generic view is used. Styles: src/css/zz-zz-zctl.css. */
(() => {
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const kids = (f) => [...f.children];
  const after = (h, stop = /^H2$/) => { const out = []; let n = h.nextElementSibling; while (n && !stop.test(n.tagName)) { out.push(n); n = n.nextElementSibling; } return out; };
  const h2 = (f, re) => kids(f).find((e) => e.tagName === "H2" && re.test(txt(e)));
  const ytId = (src) => (String(src).match(/embed\/([\w-]{6,})/) || [])[1];
  const two = (i) => String(i + 1).padStart(2, "0");

  let X;
  const tabLink = (slug, label, cls = "cpp-btn") => `<a class="${cls}" href="${X.href(slug)}" data-go="${slug}"><span>${esc(label)}</span>${icon("arrow")}</a>`;
  const outLink = (u, label, cls = "cpp-btn") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${icon(/\.(pdf|docx?|xlsx?)(\?|$)/i.test(u) ? "arrow" : "arrow-up")}</a>`;
  const link = (a, cls = "cpp-btn", label) => { if (!a) return ""; const u = a.getAttribute("href"), pg = X.pageByUrl(u); return pg ? tabLink(pg.slug, label || txt(a), cls) : outLink(u, label || txt(a), cls); };
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const count = (n) => `<span class="ctl-count" aria-hidden="true">${n}</span>`;
  const sec = (cls, inner) => ({ cls, inner });
  const page = (list) => list.filter(Boolean).map((s, i) => `<section class="cpp-s ctl-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"><div class="wrap">${s.inner}</div></section>`).join("");
  const tabs = (id, names, panes, badges = []) => `<div class="cpp-tabs ctl-tabs" data-cpp-tabs><div class="cpp-tab-row" role="tablist">${names.map((n, i) => `<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}">${esc(n)}${badges[i] != null ? ` <span class="ctl-tb">${badges[i]}</span>` : ""}</button>`).join("")}</div>
    ${panes.map((p, i) => `<div class="cpp-pane" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? " hidden" : ""}>${p}</div>`).join("")}</div>`;

  /* line drawings only (no words) */
  const P = {
    case: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/>',
    cap: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    gov: '<path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
    book: '<path d="M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5zM20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17.5h3"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8l5 3.2-5 3.2z"/>',
    idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    school: '<path d="M3 10l9-5 9 5-9 5z"/><path d="M6 12v6h12v-6M10 18v-4h4v4"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    tool: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17l3 3 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>'
  };
  const art = (k, cls = "ctl-ic") => P[k] ? `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg></span>` : "";
  /* a drawing that suits an event or area, picked by its own official wording */
  const pick = (t) => /Doctoral|PhD/i.test(t) ? "cap" : /Leadership/i.test(t) ? "gov" : /Foundations|grade XII|certificate/i.test(t) ? "book" : /school|principal|CBSE/i.test(t) ? "school" : /webinar|talk|panel|discussion/i.test(t) ? "mic" : /case/i.test(t) ? "case" : /Sri Lanka|Bhutan|Birmingham|international/i.test(t) ? "globe" : /Faculty Development|workshop|FDP|Orientation/i.test(t) ? "tool" : "people";

  /* ------------------------------------------------------------------ Overview */
  function home(p) {
    const f = frag(p), S = [];
    /* Introduction, the five areas of the mandate */
    const hi = h2(f, /^Introduction$/);
    if (hi) {
      const els = after(hi), ps = els.filter((e) => e.tagName === "P"), ul = els.find((e) => e.tagName === "UL");
      const areas = ul ? [...ul.querySelectorAll(":scope > li")].map((li) => {
        const pp = [...li.querySelectorAll("p")], b = pp[0] && pp[0].querySelector("b,strong");
        const t = b ? txt(b).replace(/\s*:\s*$/, "") : "";
        const first = b ? pp[0].innerHTML.replace(b.outerHTML, "").trim() : pp[0] ? pp[0].innerHTML : "";
        return { t, ps: [first, ...pp.slice(1).map((x) => x.innerHTML)].filter(Boolean) };
      }) : [];
      S.push(sec("ctl-intro", `${head(txt(hi))}<div class="ctl-intro-g"><p class="cpp-lead">${ps[0] ? ps[0].innerHTML : ""}</p><div class="ctl-intro-r">${ps.slice(1).map((x) => `<p>${x.innerHTML}</p>`).join("")}</div></div>
        <ol class="ctl-areas">${areas.map((a, i) => `<li class="ctl-area"><div class="ctl-area-h">${art(pick(a.t + " " + a.ps.join(" ").slice(0, 200)), "ctl-ic ctl-ic-lg")}<span class="ctl-n">${two(i)}</span></div><h3>${esc(a.t)}</h3>${a.ps.map((x) => `<p>${x}</p>`).join("")}</li>`).join("")}</ol>`));
    }
    /* Objectives */
    const ho = h2(f, /^Objectives/);
    if (ho) {
      const lis = after(ho).flatMap((e) => (e.tagName === "UL" ? [...e.querySelectorAll("li")] : []));
      S.push(sec("ctl-objs", `${head(txt(ho), count(lis.length))}<ol class="ctl-obj-g">${lis.map((li, i) => `<li><span class="ctl-obj-n">${two(i)}</span><p>${li.innerHTML}</p></li>`).join("")}</ol>`));
    }
    /* The IIMB Advantage */
    const ha = h2(f, /Advantage/);
    if (ha) {
      const ps = after(ha).filter((e) => e.tagName === "P");
      const last = ps.length > 2 ? ps[ps.length - 1] : null, body = last ? ps.slice(0, -1) : ps;
      S.push(sec("ctl-adv", `<div class="cpp-intro-g"><div class="cpp-intro-l">${head(txt(ha))}${last ? `<blockquote class="ctl-quote">${art("star", "ctl-ic ctl-ic-q")}<p>${last.innerHTML}</p></blockquote>` : ""}</div>
        <div class="cpp-intro-r">${body[0] ? `<p class="cpp-lead">${body[0].innerHTML}</p>` : ""}${body.slice(1).map((x) => `<p class="ctl-p">${x.innerHTML}</p>`).join("")}</div></div>`));
    }
    /* Upcoming Events */
    const hu = h2(f, /^Upcoming/);
    if (hu) S.push(sec("ctl-up", `${head(txt(hu), tabLink("upcoming-events", txt(hu), "cpp-btn cpp-btn-line"))}${ticket(after(hu))}`));
    /* CTL in the News: each photo sits above its story */
    const hn = h2(f, /in the News/);
    if (hn) {
      const els = after(hn, /^H2$(?!.)/), list = [];
      let n = hn.nextElementSibling, all = null;
      while (n && !(n.tagName === "H2" && !n.querySelector("a"))) {
        if (n.tagName === "IMG") { const nx = n.nextElementSibling, a = nx && nx.querySelector("a"); if (a) list.push({ img: n.getAttribute("src"), a }); }
        else if (n.tagName === "P" && /View All/i.test(txt(n))) all = n.querySelector("a");
        n = n.nextElementSibling;
      }
      void els;
      S.push(sec("ctl-news", `${head(txt(hn), all ? link(all, "cpp-btn cpp-btn-line") : "")}<ul class="ctl-news-g">${list.map((x, i) => `<li class="ctl-nc${i === 0 ? " is-lead" : ""}"><a href="${esc(x.a.getAttribute("href"))}" target="_blank" rel="noopener"><span class="ctl-nc-m"><img src="${esc(x.img)}" alt="" loading="lazy"></span><span class="ctl-nc-b">${art(pick(txt(x.a)), "ctl-ic ctl-ic-sm")}<span class="ctl-nc-t">${esc(txt(x.a))}</span>${icon("arrow-up")}</span></a></li>`).join("")}</ul>`));
    }
    /* CTL Reports */
    const hr = h2(f, /Reports/);
    if (hr) {
      const as = after(hr).map((e) => e.querySelector("a")).filter(Boolean);
      S.push(sec("ctl-reps", `${head(txt(hr))}<ul class="ctl-rep-g">${as.map((a) => { const y = (txt(a).match(/\d{4}-\d{2}/) || [""])[0]; return `<li><a href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener">${art("doc", "ctl-ic ctl-ic-lg")}${y ? `<span class="ctl-rep-y">${esc(y)}</span>` : ""}<span class="ctl-rep-t">${esc(txt(a))}</span>${icon("arrow")}</a></li>`; }).join("")}</ul>`));
    }
    /* Contact */
    const hc = h2(f, /^Contact$/);
    if (hc) {
      const els = after(hc), map = els.find((e) => e.tagName === "IFRAME") || f.querySelector("iframe");
      const ps = els.filter((e) => e.tagName === "P" && txt(e));
      const intro = ps.find((e) => /queries/i.test(txt(e))), nm = ps.find((e) => e.querySelector("strong") && !e.querySelector("a,img"));
      const addr = ps.find((e) => /Pin Code/i.test(txt(e)));
      const tel = ps.find((e) => /\d{2}-\d{2}-\d{6,}/.test(txt(e))), mail = ps.find((e) => /@/.test(txt(e)));
      const mailT = mail ? txt(mail) : "", telT = tel ? txt(tel) : "";
      S.push(sec("ctl-contact", `<div class="cpp-ct-g"><div class="ctl-ct-card">${head(txt(hc))}${intro ? `<p class="ctl-ct-i">${esc(txt(intro))}</p>` : ""}${nm ? `<p class="ctl-ct-n">${esc(txt(nm))}</p>` : ""}${addr ? `<address class="cpp-addr">${addr.innerHTML}</address>` : ""}
        <ul class="ctl-ct">${telT ? `<li>${art("mic", "ctl-ic ctl-ic-sm")}<a href="tel:+${esc(telT.replace(/[^\d]/g, ""))}">${esc(telT)}</a></li>` : ""}${mailT ? `<li>${icon("mail")}<a href="mailto:${esc(mailT)}">${esc(mailT)}</a></li>` : ""}</ul></div>
        ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    }
    return page(S);
  }

  /* an upcoming programme as a ticket: <h3>2-6</h3><p>Nov 2026</p><p><a>title<br><i>details</i></a></p> */
  function ticket(els) {
    const out = [];
    els.forEach((e, i) => {
      if (e.tagName !== "H3") return;
      const m = els[i + 1], a = els[i + 2] && els[i + 2].querySelector("a");
      if (!a) return;
      const it = a.querySelector("i"), t = it ? txt(a).replace(txt(it), "").trim() : txt(a);
      out.push(`<a class="ctl-tk" href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener"><span class="ctl-tk-d"><b>${esc(txt(e))}</b><span>${esc(txt(m))}</span>${art("cal", "ctl-ic ctl-ic-w")}</span><span class="ctl-tk-b"><span class="ctl-tk-t">${esc(t)}</span>${it ? `<span class="ctl-tk-i">${esc(txt(it))}</span>` : ""}</span><span class="ctl-tk-go">${icon("arrow-up")}</span></a>`);
    });
    return out.join("");
  }

  /* ------------------------------------------------------------------ Upcoming Programmes */
  function upcoming(p) {
    const f = frag(p), el = kids(f), hp = X.D.pages.find((q) => q.slug === "home");
    /* the date of the same programme is given on the Overview page */
    let tk = "";
    if (hp) { const hf = frag(hp), hu = h2(hf, /^Upcoming/); if (hu) tk = ticket(after(hu)); }
    if (!tk) tk = el.filter((e) => e.tagName === "P").map((e) => `<div class="ctl-tk"><span class="ctl-tk-b"><span class="ctl-tk-t">${e.innerHTML}</span></span></div>`).join("");
    return page([sec("ctl-upp", `${head(txt(el[0]))}${tk}`)]);
  }

  /* ------------------------------------------------------------------ Past Events */
  function pastEvents(p) {
    const f = frag(p), el = kids(f), seen = new Set(), list = [];
    el.forEach((e, i) => {
      if (e.tagName !== "B") return;
      const t = txt(e); let n = e.nextElementSibling; const body = []; let a = null;
      while (n && n.tagName !== "B") { const x = n.querySelector && n.querySelector("a"); if (x && /Read More/i.test(txt(n))) a = x; else if (txt(n)) body.push(n.innerHTML); n = n.nextElementSibling; }
      const key = t + "|" + body.join("");
      if (seen.has(key)) return; seen.add(key);
      list.push({ t, body, a });
      void i;
    });
    return page([sec("ctl-pev", `${head(txt(el[0]), count(list.length))}<ol class="ctl-ev-g">${list.map((x, i) => `<li class="ctl-ev${i === 0 ? " is-lead" : ""}"><div class="ctl-ev-h">${art(pick(x.t), "ctl-ic")}<span class="ctl-n">${two(i)}</span></div><h3>${esc(x.t)}</h3>${x.body.map((b) => `<p>${b}</p>`).join("")}${x.a ? link(x.a, "cpp-btn cpp-btn-line", txt(x.a)) : ""}</li>`).join("")}</ol>`)]);
  }

  /* ------------------------------------------------------------------ IIMB-HBPE Teaching Cases */
  const rows = (tb) => [...tb.querySelectorAll("tr")].map((tr) => [...tr.children]);
  function cases(p) {
    const f = frag(p), S = [], tables = [...f.querySelectorAll("table")];
    /* Teaching Cases: the complete list, by year */
    const ht = h2(f, /^Teaching Cases$/);
    if (ht && tables[0]) {
      const lead = after(ht).find((e) => e.tagName === "P");
      const R = rows(tables[0]), H = R[0].map(txt), body = R.slice(1).filter((r) => r.length >= 5);
      const byY = {};
      body.forEach((r) => { const y = txt(r[4]); (byY[y] = byY[y] || []).push(r); });
      const years = Object.keys(byY).sort((a, b) => b - a);
      const card = (r) => { const a = r[1].querySelector("a"); const t = txt(r[1]); return `<li class="ctl-case"><span class="ctl-case-no">${esc(txt(r[3]))}</span>${a ? `<a class="ctl-case-t" href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener">${esc(t)}${icon("arrow-up")}</a>` : `<p class="ctl-case-t">${esc(t)}</p>`}<p class="ctl-case-a">${r[2].innerHTML}</p></li>`; };
      S.push(sec("ctl-cases", `${head(txt(ht), count(body.length))}${lead ? `<p class="cpp-lead ctl-lead-s">${lead.innerHTML}</p>` : ""}
        <p class="ctl-k">${esc(H[4] || "")}</p>${tabs("ctl-y", years, years.map((y) => `<ul class="ctl-case-g">${byY[y].map(card).join("")}</ul>`), years.map((y) => byY[y].length))}`));
    }
    /* Popular Cases: one tab a year */
    const hp = h2(f, /^Popular/);
    if (hp) {
      const caps = after(hp).filter((e) => e.tagName === "P" && /\d{4}/.test(txt(e)));
      const panes = caps.map((c) => { let n = c.nextElementSibling; while (n && n.tagName !== "TABLE") n = n.nextElementSibling; const R = n ? rows(n).slice(1) : []; return `<p class="ctl-k">${esc(txt(c))}</p><ol class="ctl-pop">${R.map((r) => `<li><span class="ctl-pop-n">${esc(txt(r[0]))}</span><div><p class="ctl-pop-t">${esc(txt(r[1]))}</p><p class="ctl-case-a">${r[2] ? r[2].innerHTML : ""}</p></div></li>`).join("")}</ol>`; });
      const names = caps.map((c) => (txt(c).match(/\b(?:19|20)\d{2}\b/g) || [""]).pop());
      S.push(sec("ctl-pops", `${head(txt(hp))}${tabs("ctl-pp", names, panes)}`));
    }
    /* Publication and Sale Information: the yearly table, its latest row as figures, total sales as bars */
    const hs = h2(f, /^Publication and Sale/);
    if (hs) {
      const els = after(hs), tb = els.find((e) => e.tagName === "TABLE"), ps = els.filter((e) => e.tagName === "P");
      const R = tb ? rows(tb) : [], H = R[0] ? R[0].map(txt) : [], body = R.slice(1);
      const num = (s) => +String(s).replace(/[^\d]/g, "") || 0;
      const latest = body[0] || [];
      const sold = body.filter((r) => num(txt(r[3]))).slice().reverse();
      const max = Math.max(...sold.map((r) => num(txt(r[3]))), 1);
      S.push(sec("ctl-sale", `${head(txt(hs))}<div class="ctl-sale-g"><div>${ps[0] ? `<p class="cpp-lead">${ps[0].innerHTML}</p>` : ""}
          ${latest.length ? `<p class="ctl-k">${esc(txt(latest[0]))}</p><ul class="ctl-figs">${[1, 2, 3].map((k) => `<li><b>${esc(txt(latest[k]))}</b><span>${esc(H[k] || "")}</span></li>`).join("")}</ul>` : ""}</div>
        <figure class="ctl-bars"><figcaption class="ctl-k">${esc(H[3] || "")}</figcaption><ol>${sold.map((r) => `<li><span class="ctl-bar-y">${esc(txt(r[0]))}</span><span class="ctl-bar"><i style="--w:${(num(txt(r[3])) / max * 100).toFixed(1)}%"></i></span><span class="ctl-bar-v">${esc(txt(r[3]))}</span></li>`).join("")}</ol></figure></div>
        ${ps[1] ? `<p class="ctl-tbl-h">${esc(txt(ps[1]))}</p>` : ""}${tb ? `<div class="cx-table ctl-tbl">${tb.outerHTML}</div>` : ""}${ps.slice(2).map((x) => `<p class="ctl-note">${esc(txt(x))}</p>`).join("")}`));
    }
    return page(S);
  }

  /* ------------------------------------------------------------------ Other Initiatives: Teaching Tips on Tap */
  function others(p) {
    const f = frag(p), el = kids(f), S = [];
    const top = el.find((e, i) => i > 0 && e.tagName === "H2");
    const seasons = el.filter((e) => e.tagName === "H2" && e !== el[0] && e !== top);
    const panes = seasons.map((h, si) => {
      const els = after(h), intro = [];
      let k = 0; while (els[k] && els[k].tagName === "P") { intro.push(els[k]); k++; }
      const vids = [];
      els.forEach((e, i) => {
        if (e.tagName !== "H4") return;
        const rest = []; let j = i + 1; while (els[j] && els[j].tagName !== "H4") { rest.push(els[j]); j++; }
        const fr = rest.map((x) => x.querySelector && x.querySelector("iframe")).find(Boolean);
        const id = fr && ytId(fr.getAttribute("src"));
        const by = rest.find((x) => x.tagName === "P" && x.querySelector("strong") && /<br/i.test(x.innerHTML));
        const who = by ? by.innerHTML.split(/<br\s*\/?>/i).slice(1).join(" ").replace(/<[^>]+>/g, "").trim() : "";
        const li = rest.findIndex((x) => /Favourite Links/i.test(txt(x)));
        const desc = rest.filter((x, xi) => x.tagName === "P" && x !== by && !x.querySelector("iframe") && txt(x) && (li < 0 || xi < li));
        const linksH = li >= 0 ? rest[li] : null, ul = li >= 0 ? rest.slice(li + 1).find((x) => x.tagName === "UL") : null;
        vids.push({ t: txt(e), id, who, desc, linksH, ul });
      });
      return `${intro.map((x) => `<p class="ctl-tip-i">${x.innerHTML}</p>`).join("")}<ol class="ctl-tips">${vids.map((v, i) => `<li class="ctl-tip">
        ${v.id ? `<div class="ctl-tip-f">${J.filmTile(v.id, v.t)}</div>` : ""}<div class="ctl-tip-b"><span class="ctl-n">${two(i)}</span><h3>${esc(v.t)}</h3>${v.who ? `<p class="ctl-tip-w"><span class="ctl-mono" aria-hidden="true">${esc(v.who.split(",")[0].replace(/^(Prof\.?|Professor|Dr\.?)\s+/i, "").split(/\s+/).filter((w) => /^\p{L}/u.test(w)).map((w) => w[0]).slice(0, 2).join(""))}</span>${esc(v.who.replace(/&amp;/g, "&"))}</p>` : ""}
        <div class="ctl-tip-d" id="ctl-d-${si}-${i}">${v.desc.map((x) => `<p>${x.innerHTML}</p>`).join("")}${v.ul ? `<p class="ctl-k">${esc(txt(v.linksH))}</p><ul class="ctl-tip-l">${[...v.ul.querySelectorAll("a")].map((a) => `<li><a href="${esc(a.getAttribute("href"))}" target="_blank" rel="noopener">${esc(txt(a))}</a></li>`).join("")}</ul>` : ""}</div>
        ${v.desc.length || v.ul ? `<button type="button" class="ctl-more" aria-expanded="false" aria-controls="ctl-d-${si}-${i}" aria-label="${esc(v.t)}">${icon("plus")}</button>` : ""}</div></li>`).join("")}</ol>`;
    });
    S.push(sec("ctl-tipsec", `${head(txt(top || el[0]), count(f.querySelectorAll("iframe").length))}${tabs("ctl-s", seasons.map(txt), panes, seasons.map((h) => after(h).filter((e) => e.tagName === "H4").length))}`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Resource Centre */
  function resources(p) {
    const f = frag(p), el = kids(f);
    const groups = el.filter((e, i) => i > 0 && e.tagName === "H2").map((h) => {
      const els = after(h), items = [], more = [];
      els.forEach((e, i) => {
        const a = e.querySelector("a");
        if (!a) { const nx = els[i + 1], na = nx && nx.querySelector("a"); if (txt(e)) items.push({ t: txt(e), a: na && !/^(Load More|Download more)$/i.test(txt(na)) ? na : null, more: na && /^(Load More|Download more)$/i.test(txt(na)) ? na : null }); return; }
        const prev = els[i - 1];
        if (prev && !prev.querySelector("a") && txt(prev)) return; /* the "Read More..." of the item above */
        if (/^(Load More|Download more)$/i.test(txt(a))) more.push(a); else items.push({ t: txt(a), a, self: true });
      });
      items.forEach((x) => { if (x.more) { more.push(x.more); x.a = x.more; x.more = null; x.dl = true; } });
      return { h: txt(h), items, more: more.filter((m) => !items.some((x) => x.a === m)) };
    });
    const gi = (h) => (/Student/i.test(h) ? "cap" : /Faculty/i.test(h) ? "people" : /Guidelines|Templates/i.test(h) ? "doc" : "book");
    const ext = (a) => ((a && a.getAttribute("href").match(/\.(pdf|docx?|xlsx?)(\?|$)/i)) || [])[1];
    return page([sec("ctl-res", `${head(txt(el[0]))}<div class="ctl-res-g">${groups.map((g) => `<section class="ctl-rg"><header class="ctl-rg-h">${art(gi(g.h), "ctl-ic ctl-ic-lg")}<h3>${esc(g.h)}</h3>${count(g.items.length)}</header>
      <ul class="ctl-rl">${g.items.map((x) => x.a ? `<li><a href="${esc(x.a.getAttribute("href"))}" ${X.pageByUrl(x.a.getAttribute("href")) ? "" : 'target="_blank" rel="noopener"'}><span class="ctl-rl-t">${esc(x.t)}</span>${ext(x.a) ? `<span class="ctl-ext">${esc(ext(x.a).toUpperCase())}</span>` : ""}${!x.self ? `<span class="ctl-rl-m">${esc(txt(x.a))}</span>` : ""}${icon("arrow-up")}</a></li>` : `<li><span class="ctl-rl-t">${esc(x.t)}</span></li>`).join("")}</ul>
      ${g.more.map((a) => link(a, "cpp-btn cpp-btn-line")).join("")}</section>`).join("")}</div>`)]);
  }

  const R = { home, "upcoming-events": upcoming, "past-events": pastEvents, "iimb-hbpe-cases": cases, "other-initiatives": others, "resource-centre": resources };

  /* the hero picture for each section: that section's own official pictures (Overview: the centre's photo set) */
  const HERO_ART = { "upcoming-events": "cal", "iimb-hbpe-cases": "case", "resource-centre": "book" };
  const hTile = (u, cls = "") => `<span class="cx-slide cpq-t${cls}"><img src="${esc(u)}" alt=""></span>`;
  function hero(p, ctx) {
    X = ctx;
    const s = p.slug;
    if (s === "home") return null;
    if (s === "past-events") {
      const hp = ctx.D.pages.find((q) => q.slug === "home");
      const L = hp ? [...frag(hp).querySelectorAll("img")].map((i) => i.getAttribute("src")).filter((u) => u && !/\.svg/i.test(u)) : [];
      if (L.length) return L.slice(0, 3).map((u, i) => hTile(u, i ? "" : " cpq-main")).join("");
    }
    if (s === "other-initiatives") {
      const ids = [...frag(p).querySelectorAll("iframe")].map((x) => ytId(x.getAttribute("src"))).filter(Boolean).slice(0, 3);
      if (ids.length) return ids.map((id, i) => hTile(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, i ? "" : " cpq-main")).join("");
    }
    return `<span class="cx-slide cpq-t cpq-art" aria-hidden="true"><i class="cpq-ring"></i><i class="cpq-ring cpq-ring2"></i>${art(HERO_ART[s] || "idea", "cpq-art-ic")}</span>`;
  }

  /* a teaching tip's full description opens in place */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ctl-more"); if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    b.closest(".ctl-tip").classList.toggle("is-open", open);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  window.CX_DESIGN = window.CX_DESIGN || {};
  /* one hero for every section: the centre's photo set, as on the Overview (per-section pictures not used here) */
  void hero;
  window.CX_DESIGN.ctl = { render: (p, ctx) => { X = ctx; const fn = R[p.slug]; return fn ? fn(p) : null; } };
})();
