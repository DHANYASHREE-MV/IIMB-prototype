/* Centre for Software and Information Technology Management — its own design (15 Dec 2026). Every word, heading, name,
   date, photo and link comes from the official pages under https://www.iimb.ac.in/centres-of-excellence/csitm
   (data/centres/csitm.js). Drawings, numbering and counts are the only things added.
   centre.js calls these renderers instead of its generic view; if one fails, the generic view is used.
   Styles: the ctl-* card styles (src/css/zz-zz-zctl.css) plus src/css/zz-zz-zycsi.css. */
(() => {
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const frag = (html) => { const t = document.createElement("template"); t.innerHTML = html; t.content.querySelectorAll("br").forEach((b) => b.before(" ")); return t.content; };
  const kids = (f) => [...f.children];
  const after = (h) => { const out = []; let n = h && h.nextElementSibling; while (n && n.tagName !== "H2") { out.push(n); n = n.nextElementSibling; } return out; };
  const h2 = (f, re) => kids(f).find((e) => e.tagName === "H2" && re.test(txt(e)));
  const two = (i) => String(i + 1).padStart(2, "0");
  const pic = (img, alt = "") => `<img src="${esc(img.getAttribute("src"))}" alt="${esc(alt)}" loading="lazy">`;
  const go = (u) => icon(/\.pdf(\?|$)/i.test(u) ? "arrow" : "arrow-up");

  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const count = (n) => `<span class="ctl-count" aria-hidden="true">${n}</span>`;
  const sec = (cls, inner) => ({ cls, inner });
  const page = (list) => list.length ? list.map((s, i) => `<section class="cpp-s ctl-s csi-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"><div class="wrap">${s.inner}</div></section>`).join("") : null;

  /* line drawings only (no words) */
  const P = {
    ai: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/><path d="M10 14.5l2-5 2 5M10.7 13h2.6M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3"/>',
    shift: '<path d="M4 9a8.5 8.5 0 0 1 15-2.5M20 3.5v3.8h-3.8M20 15a8.5 8.5 0 0 1-15 2.5M4 20.5v-3.8h3.8"/><circle cx="12" cy="12" r="2.5"/>',
    box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9M8 5.3l8 4.5"/>',
    law: '<path d="M3.5 9.5L12 4l8.5 5.5zM5 20h14M6.5 9.5V17M10.2 9.5V17M13.8 9.5V17M17.5 9.5V17M4 17h16"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
    cloud: '<path d="M7 18.5h10a4 4 0 0 0 .6-7.95A5.8 5.8 0 0 0 6.5 9.6 4.5 4.5 0 0 0 7 18.5z"/>',
    loop: '<path d="M12 12c-2-2.7-3.6-4-5.4-4a4 4 0 0 0 0 8c1.8 0 3.4-1.3 5.4-4zm0 0c2 2.7 3.6 4 5.4 4a4 4 0 0 0 0-8c-1.8 0-3.4 1.3-5.4 4z"/>',
    layers: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8zM3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
    pay: '<rect x="3" y="6" width="18" height="12.5" rx="1.5"/><path d="M3 10h18M6.5 15h4"/>',
    link: '<rect x="3" y="3.5" width="6" height="6" rx="1"/><rect x="15" y="3.5" width="6" height="6" rx="1"/><rect x="9" y="14.5" width="6" height="6" rx="1"/><path d="M9 6.5h6M6 9.5l4.5 5M18 9.5l-4.5 5"/>',
    spark: '<path d="M11 3.5l1.9 5.6 5.6 1.9-5.6 1.9L11 18.5l-1.9-5.6L3.5 11l5.6-1.9zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    people: '<circle cx="8.5" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M3 19c0-3.2 2.4-5.5 5.5-5.5S14 15.8 14 19M15.5 14.2c3 0 5 1.9 5 4.8"/>',
    flask: '<path d="M9.5 3.5h5M10 3.5v6L4.8 18.2A1.5 1.5 0 0 0 6.1 20.5h11.8a1.5 1.5 0 0 0 1.3-2.3L14 9.5v-6"/><path d="M7.5 14.5h9"/>',
    cap: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"/><path d="M13.5 7l3.5 3.5M12 20h8"/>',
    talk: '<path d="M3.5 5h12v8.5H9L5.5 17v-3.5h-2z"/><path d="M18 9h2.5v8.5h-2V21L15 17.5h-4"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    call: '<path d="M6 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2C10.5 19.3 4.7 13.5 4 5.7A2 2 0 0 1 6 3.5z"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2"/>'
  };
  const art = (k, cls = "ctl-ic") => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k] || P.doc}</svg></span>`;
  const FOCUS = ["ai", "shift", "box", "law", "globe", "cloud", "loop", "layers", "pay", "link", "spark"];
  const ACT = ["mic", "people", "pen", "cap", "doc", "law", "talk", "flask", "shift"];
  /* the circuit drawing behind the red panels */
  const circuit = `<svg class="csi-cir" viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 60h90l40 40h110l40-40h120M0 140h60l40 40h90l30 30h180M0 220h120l30 30h130l30-30h90M130 100v80M240 100v60l40 40M60 0v30l30 30M320 0v40l-40 20M200 300v-50"/>${[[90, 60], [240, 100], [100, 180], [220, 210], [150, 250], [280, 60], [280, 200], [130, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</svg>`;

  /* ------------------------------------------------------------------ Overview */
  function home(p) {
    const f = frag(p.h), S = [];
    const ho = h2(f, /^Overview$/), ps = after(ho).filter((e) => e.tagName === "P" && txt(e));
    S.push(sec("csi-intro", `${head(txt(ho))}<div class="csi-intro-g"><div class="csi-intro-a">${art("globe", "ctl-ic ctl-ic-lg")}<p class="ctl-p">${ps[0].innerHTML}</p></div>${ps.slice(1).map((x) => `<div class="csi-intro-b">${circuit}${art("people", "ctl-ic ctl-ic-lg")}<p class="ctl-p">${x.innerHTML}</p></div>`).join("")}</div>`));
    const hf = h2(f, /^Focus Areas$/), fa = after(hf).filter((e) => e.tagName === "P" && txt(e));
    S.push(sec("csi-focus", `${head(txt(hf), count(fa.length))}<ul class="csi-fa">${fa.map((x, i) => `<li>${art(FOCUS[i], "ctl-ic ctl-ic-lg")}<span class="csi-fa-n" aria-hidden="true">${two(i)}</span><h3>${esc(txt(x))}</h3></li>`).join("")}</ul>`));
    const hr = h2(f, /^Recent Events$/), re = after(hr), im = re.filter((e) => e.tagName === "IMG"), lis = re.flatMap((e) => [...e.querySelectorAll("li")]);
    S.push(sec("csi-rec", `${head(txt(hr))}<div class="csi-rec-g"><div class="csi-rec-m">${im.map((x) => `<figure>${pic(x)}</figure>`).join("")}</div><ol class="csi-rec-l">${lis.map((x, i) => `<li><span class="ctl-n" aria-hidden="true">${two(i)}</span><p>${esc(txt(x))}</p></li>`).join("")}</ol></div>`));
    const hc = h2(f, /^Contact$/), C = after(hc), cp = C.filter((e) => e.tagName === "P"), map = C.find((e) => e.tagName === "IFRAME");
    const nm = cp.find((e) => e.querySelector("strong")), addr = cp.find((e) => /Pin Code/.test(txt(e))), m = C.map((e) => e.querySelector("a[href^='mailto:']")).find(Boolean);
    const tel = (C.map(txt).join(" ").match(/\+91[\d\s-]+\d/) || [""])[0];
    S.push(sec("csi-ct", `<div class="cpp-ct-g"><div class="ctl-ct-card">${head(txt(hc))}<p class="ctl-ct-i">${esc(txt(cp[0]))}</p>${nm ? `<p class="ctl-ct-n">${esc(txt(nm))}</p>` : ""}${addr ? `<address class="cpp-addr">${addr.innerHTML}</address>` : ""}
      <ul class="ctl-ct">${tel ? `<li>${art("call", "ctl-ic ctl-ic-sm")}<a href="tel:${esc(tel.replace(/[^\d+]/g, ""))}">${esc(tel)}</a></li>` : ""}${m ? `<li>${icon("mail")}<a href="${esc(m.getAttribute("href"))}">${esc(m.getAttribute("href").replace(/^mailto:/, ""))}</a></li>` : ""}</ul></div>
      ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ About Us */
  function about(p) {
    const f = frag(p.h), S = [], hv = h2(f, /^Vision$/), hh = h2(f, /^History$/), ha = h2(f, /^Activities$/), hc = h2(f, /^Collaboration$/);
    const ps = (h) => after(h).filter((e) => e.tagName === "P" && txt(e));
    S.push(sec("csi-vis", `<div class="csi-vis-c">${circuit}${art("eye", "ctl-ic ctl-ic-lg")}${head(txt(hv))}${ps(hv).map((x) => `<p>${x.innerHTML}</p>`).join("")}</div>`));
    const img = after(hh).find((e) => e.tagName === "IMG");
    S.push(sec("csi-his", `<div class="csi-his-g">${img ? `<figure>${pic(img, img.getAttribute("alt") || "")}</figure>` : ""}<div>${head(txt(hh))}${ps(hh).map((x) => `<p class="ctl-p">${x.innerHTML}</p>`).join("")}</div></div>`));
    const ac = ps(ha);
    S.push(sec("csi-act", `${head(txt(ha), count(ac.length))}<ol class="csi-ac">${ac.map((x, i) => `<li><div class="ctl-area-h">${art(ACT[i], "ctl-ic ctl-ic-lg")}<span class="ctl-n" aria-hidden="true">${two(i)}</span></div><p>${esc(txt(x))}</p></li>`).join("")}</ol>`));
    S.push(sec("csi-col", `<div class="csi-col-c">${art("link", "ctl-ic csi-col-i")}<div>${head(txt(hc))}${ps(hc).map((x) => { x.querySelectorAll("strong").forEach((b) => b.replaceWith(...b.childNodes)); x.querySelectorAll("a").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; }); return `<p class="ctl-p">${x.innerHTML}</p>`; }).join("")}</div></div>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Research Themes */
  const RART = ["shift", "loop", "globe", "link", "people", "law", "cap", "spark", "eye", "layers", "cloud", "box", "doc"];
  function research(p) {
    const f = frag(p.h);
    return page(kids(f).filter((e) => e.tagName === "H2").map((h, k) => {
      const lis = after(h).flatMap((e) => [...e.querySelectorAll("li")]), hd = head(txt(h), count(lis.length));
      if (!k) return sec("csi-th", `${hd}<ul class="csi-tg">${lis.map((x, i) => `<li>${art(RART[i])}<span>${x.innerHTML}</span></li>`).join("")}</ul>`);
      return sec("csi-pp", `${hd}<ol class="csi-pl${lis.length === 3 ? " is-3" : ""}">${lis.map((x, i) => `<li><span class="ctl-n" aria-hidden="true">${two(i)}</span><p>${x.innerHTML}</p></li>`).join("")}</ol>`);
    }));
  }

  /* ------------------------------------------------------------------ Events */
  /* stories are separated by rules: a title, a line in italics and a Read more link */
  const stories = (els) => {
    const out = []; let c = null;
    els.forEach((e) => {
      if (e.tagName === "HR") { c = null; return; }
      if (e.tagName !== "P" || !txt(e)) return;
      if (!c) { c = { t: "", s: "", a: null }; out.push(c); }
      const x = e.cloneNode(true), a = [...x.querySelectorAll("a")].find((y) => /^Read more/i.test(txt(y)));
      if (a) { c.a = a.getAttribute("href"); c.l = txt(a); a.remove(); }
      x.querySelectorAll("em,i").forEach((y) => { c.s = `${c.s} ${txt(y)}`.trim(); y.remove(); });
      c.t = `${c.t} ${txt(x)}`.trim();
      if (c.a) c = null; /* some stories have no rule after them */
    });
    return out.filter((s) => s.t || s.a);
  };
  const story = (s, i, { hide = false, deco = "" } = {}) => `<li${hide ? " hidden data-more" : ""}>${s.a ? `<a href="${esc(s.a)}" target="_blank" rel="noopener">` : "<div>"}${deco}<span class="ctl-n" aria-hidden="true">${two(i)}</span><h3>${esc(s.t || s.s)}</h3>${s.t && s.s ? `<p>${esc(s.s)}</p>` : ""}${s.a ? `<span class="csi-go">${esc(s.l)} ${go(s.a)}</span></a>` : "</div>"}</li>`;
  /* the official tables: what happened, when, the details and the outcomes */
  const DATE = /^(Date|Month ?\/ ?Year|Timeframe)$/i;
  const table = (tb) => {
    let hd = [], n = 0, out = "", open = false;
    [...tb.querySelectorAll("tr")].map((r) => [...r.children]).forEach((c) => {
      const T = c.map(txt);
      if (!T.some(Boolean)) return;
      if (DATE.test(T[T.length - 1])) { hd = T; return; }
      if (T.filter(Boolean).length === 1) {
        if (open) { out += "</div>"; open = false; }
        out += c.length === 1 ? `<h3 class="csi-sub">${esc(T[0])}</h3>` : `<p class="ctl-p csi-note">${esc(T.find(Boolean))}</p>`;
        return;
      }
      const ti = T.findIndex(Boolean), di = T.length - 1;
      const body = T.map((t, i) => (i > ti && i < di && t) ? `<div><p class="ctl-k">${esc(hd[i] || "")}</p><div class="csi-tx">${c[i].innerHTML}</div></div>` : "").join("");
      const len = T.slice(ti + 1, di).join("").length, top = `<span class="csi-d">${esc(T[di])}</span><span class="csi-t">${esc(T[ti])}</span>`;
      if (!open) { out += `<div class="csi-evl">`; open = true; }
      n++;
      out += len > 110 ? `<details class="csi-ev"><summary>${top}<span class="csi-x" aria-hidden="true"></span></summary><div class="csi-b">${body}</div></details>` : `<div class="csi-ev is-flat"><div class="csi-sm">${top}</div>${body ? `<div class="csi-b">${body}</div>` : ""}</div>`;
    });
    return { n, html: out + (open ? "</div>" : "") };
  };
  const GART = ["law", "people", "pen", "talk", "layers", "flask", "cap"];
  const FIRST = 12;
  function events(p) {
    const f = frag(p.h), S = [];
    const hu = h2(f, /^Upcoming Events$/), up = stories(after(hu));
    S.push(sec("csi-up", `${head(txt(hu), count(up.length))}<ul class="csi-ug">${up.map((s, i) => story(s, i, { deco: circuit + art("cal", "ctl-ic ctl-ic-lg") })).join("")}</ul>`));
    const hp = h2(f, /^Past Events$/), pa = after(hp), note = pa.filter((e) => /^Please find below/i.test(txt(e))), past = stories(pa.filter((e) => !note.includes(e)));
    S.push(sec("csi-past", `${head(txt(hp), count(past.length))}<ul class="csi-pg">${past.map((s, i) => story(s, i, { hide: i >= FIRST })).join("")}</ul>${past.length > FIRST ? `<button type="button" class="csi-more" aria-label="${esc(txt(hp))}"><span aria-hidden="true">${past.length - FIRST}</span>${icon("plus")}</button>` : ""}`));
    const hc = h2(f, /^Conference$/), C = after(hc), ctb = C.find((e) => e.tagName === "TABLE"), cps = C.filter((e) => e.tagName === "P" && txt(e));
    const docs = []; cps.forEach((e, i) => { const a = e.querySelector("a"); if (a) docs.push({ u: a.getAttribute("href"), l: txt(a), t: cps[i - 1] ? txt(cps[i - 1]) : "" }); });
    const ct = ctb ? table(ctb) : null;
    S.push(sec("csi-conf", `${head(txt(hc), ct ? count(ct.n) : "")}${note.map((x) => `<p class="ctl-p csi-note">${esc(txt(x))}</p>`).join("")}${docs.length ? `<ul class="csi-docs">${docs.map((d) => `<li><a href="${esc(d.u)}" target="_blank" rel="noopener">${art("doc", "ctl-ic ctl-ic-lg")}<span><b>${esc(d.t)}</b><span class="csi-go">${esc(d.l)} ${go(d.u)}</span></span></a></li>`).join("")}</ul>` : ""}${ct ? ct.html : ""}`));
    const he = kids(f).filter((e) => e.tagName === "H2" && /^Events$/.test(txt(e))).pop(), G = [];
    after(he).forEach((e) => {
      const b = e.tagName === "P" && e.querySelector("strong"), m = b && txt(b).match(/^(\d+)\.\s*(.+)$/);
      if (m) G.push({ t: m[2], intro: [], tb: null });
      else if (G.length && e.tagName === "TABLE") G[G.length - 1].tb = table(e);
      else if (G.length && txt(e)) G[G.length - 1].intro.push(e.innerHTML);
    });
    if (G.length) S.push(sec("csi-grp", `${head(txt(he), count(G.reduce((s, g) => s + (g.tb ? g.tb.n : 0), 0)))}<div class="cpp-tabs csi-tabs" data-cpp-tabs><div class="cpp-tab-row" role="tablist">${G.map((g, i) => `<button type="button" role="tab" id="csi-t${i}" aria-controls="csi-p${i}" aria-selected="${!i}">${art(GART[i])}<span>${esc(g.t)}</span><span class="ctl-tb">${g.tb ? g.tb.n : 0}</span></button>`).join("")}</div>
      ${G.map((g, i) => `<div class="cpp-pane" role="tabpanel" id="csi-p${i}" aria-labelledby="csi-t${i}"${i ? " hidden" : ""}>${g.intro.map((x) => `<p class="ctl-p">${x}</p>`).join("")}${g.tb ? g.tb.html : ""}</div>`).join("")}</div>`));
    return page(S);
  }

  /* ------------------------------------------------------------------ Faculty Support */
  function faculty(p) {
    const f = frag(p.h), el = kids(f), h = el.find((e) => e.tagName === "H2"), people = [];
    el.forEach((e, i) => {
      if (e.tagName !== "IMG") return;
      const name = e.getAttribute("alt"), a = el.slice(i + 1).find((x) => x.tagName === "A");
      const k = el.findIndex((x, j) => j > i && x.tagName === "P" && txt(x).endsWith(name));
      people.push({ name, img: e, a, area: k > 0 && el[k + 1] ? txt(el[k + 1]) : "" });
    });
    return page([sec("csi-fac", `${head(txt(h), count(people.length))}<ul class="csi-fg">${people.map((m) => `<li><a href="${esc(m.a.getAttribute("href"))}" target="_blank" rel="noopener"><span class="csi-fm">${pic(m.img, m.name)}</span><span class="csi-fb"><b>${esc(m.name)}</b><span>${esc(m.area)}</span><span class="csi-go">${esc(txt(m.a))} ${icon("arrow-up")}</span></span></a></li>`).join("")}</ul>`)]);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".csi-more"); if (!b) return;
    const more = [...b.previousElementSibling.querySelectorAll("[data-more]")];
    more.forEach((li) => { li.hidden = false; });
    b.remove();
    const a = more[0] && more[0].querySelector("a"); if (a) a.focus({ preventScroll: true });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  const R = { home, "about-us": about, research, "past-events": events, "faculty-support": faculty };
  window.CX_DESIGN = window.CX_DESIGN || {};
  window.CX_DESIGN.csitm = { render: (p) => (R[p.slug] ? R[p.slug](p) : null) };
})();
