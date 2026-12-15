/* Behavioural Sciences Lab: its own design (15 Dec 2026), in the same family look as the other designed centres.
   Every word, name, date, photo and link comes from the official page
   https://www.iimb.ac.in/centres-of-excellence/initiatives/behavioural-lab (data/centres/behavioural-lab.js).
   Drawings, numbering and counts are the only things added. If the renderer fails, centre.js shows the generic view.
   Styles: ctl-* and scm-* cards plus src/css/zz-zz-zybsl.css. */
(() => {
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const two = (i) => String(i + 1).padStart(2, "0");
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const src = (im) => (im ? im.getAttribute("src") || "" : "");
  const after = (h) => { const out = []; let n = h && h.nextElementSibling; while (n && n.tagName !== "H2") { out.push(n); n = n.nextElementSibling; } return out; };
  const out = (u, label, cls = "cpp-btn cpp-btn-line") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(label)}</span>${icon("arrow-up")}</a>`;
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const count = (n) => `<span class="ctl-count" aria-hidden="true">${n}</span>`;
  const sec = (cls, inner, id) => ({ cls, inner, id });
  const page = (list) => list.map((s, i) => `<section class="cpp-s ctl-s bsl-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"${s.id ? ` id="${s.id}"` : ""}><div class="wrap">${s.inner}</div></section>`).join("");

  /* line drawings only (no words) */
  const P = {
    screen: '<rect x="3" y="4.5" width="18" height="12" rx="1.2"/><path d="M9 20h6M12 16.5V20"/>',
    camera: '<rect x="3" y="7" width="12.5" height="10.5" rx="1.5"/><path d="M15.5 11l5.5-3v9l-5.5-3"/>',
    app: '<rect x="3" y="4.5" width="18" height="15" rx="1.2"/><path d="M3 8.5h18M9.5 12l-2 2 2 2M14.5 12l2 2-2 2"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    tablet: '<rect x="4.5" y="3" width="15" height="18" rx="1.8"/><path d="M11 18h2"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    flask: '<path d="M9.5 3.5h5M10 3.5v6L4.8 18.2A1.5 1.5 0 0 0 6.1 20.5h11.8a1.5 1.5 0 0 0 1.3-2.3L14 9.5v-6"/><path d="M7.5 14.5h9"/>',
    ask: '<path d="M4 5h16v11.5h-8L7.5 20v-3.5H4z"/><path d="M10 9.2a2 2 0 1 1 2.6 1.9c-.5.2-.6.5-.6 1M12 14v.1"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    call: '<path d="M5 4h4l1.6 4.4-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>'
  };
  const art = (k, cls = "ctl-ic") => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg></span>`;

  /* "Title. Principal Investigator - Name (…); co-investigator - Name (…)" → the title and each role with its people */
  const study = (e) => {
    const bits = txt(e).split(/((?:Principal|[Cc]o-?)\s*-?\s*[Ii]nvestigators?)\s*[-–]\s*/);
    const who = [];
    for (let i = 1; i < bits.length; i += 2) who.push({ r: bits[i], n: bits[i + 1].trim().replace(/[;,]\s*$/, "") });
    /* a closing remark after the last name stands on its own line */
    const z = who[who.length - 1], m = z && z.n.match(/^(.+\))\.\s+([A-Z].+)$/);
    if (m) z.n = m[1];
    return { note: m ? m[2] : "", t: bits[0].trim().replace(/\.$/, ""), who };
  };

  function home(p) {
    const f = frag(p), S = [];
    const hs = [...f.children].filter((e) => e.tagName === "H2"), find = (re) => hs.find((h) => re.test(txt(h)));
    const hr = find(/^Research Activities/), hq = find(/^Frequently Asked/), hp = find(/^People/), he = find(/^Seminars/);

    /* the lab */
    const els = after(hs[0]), im = els.filter((e) => e.tagName === "IMG"), ps = els.filter((e) => e.tagName === "P" && txt(e));
    const eqH = ps.findIndex((e) => e.querySelector("strong") && txt(e) === txt(e.querySelector("strong")));
    const intro = eqH < 0 ? ps : ps.slice(0, eqH), eq = eqH < 0 ? [] : ps.slice(eqH + 1);

    /* research, with the past activity set apart */
    const re = after(hr), pastAt = re.findIndex((e) => e.tagName === "P" && /^Past activities$/i.test(txt(e)));
    const now = pastAt < 0 ? re : re.slice(0, pastAt), past = pastAt < 0 ? [] : re.slice(pastAt + 1);
    const studies = now.filter((e) => e.tagName === "P" && txt(e)).map(study), rImg = now.find((e) => e.tagName === "IMG");

    /* questions */
    const qs = [];
    after(hq).forEach((e) => { if (e.tagName === "H4") qs.push({ q: txt(e), a: "" }); else if (qs.length) qs[qs.length - 1].a += e.outerHTML; });

    /* events: a date, a portrait, the text and its link; what follows the last one is the address */
    const ev = [], rest = [];
    let moreEv = null;
    after(he).forEach((e) => {
      const last = ev[ev.length - 1], a = e.querySelector("a");
      if (e.tagName === "P" && /^[A-Z][a-z]+ \d{1,2}, \d{4}$/.test(txt(e))) ev.push({ d: txt(e) });
      else if (!rest.length && e.tagName === "IMG" && last && !last.img) last.img = src(e);
      else if (!rest.length && a && /^Read more$/i.test(txt(e))) { if (last && !last.a) last.a = a; else moreEv = a; }
      else if (!rest.length && last && !last.h && e.querySelector("strong")) last.h = e.innerHTML;
      else rest.push(e);
    });

    const jump = [[hr, "bsl-research", "flask", studies.length], [hq, "bsl-faq", "ask", qs.length], [hp, "bsl-people", "people", 0], [he, "bsl-events", "mic", ev.length]].filter((x) => x[0]);
    S.push(sec("bsl-intro", `${head(txt(hs[0]))}<div class="scm-intro-g"><div>${intro.map((x, i) => `<p class="${i ? "ctl-p" : "cpp-lead"}">${x.innerHTML}</p>`).join("")}
        <nav class="bsl-jump" aria-label="On this page">${jump.map(([h, id, k, n]) => `<a href="#${id}">${art(k, "ctl-ic ctl-ic-lg")}<span class="bsl-jump-t">${esc(txt(h))}</span>${n ? `<span class="bsl-jump-n" aria-hidden="true">${n}</span>` : ""}</a>`).join("")}</nav></div>
        ${im.length ? `<div class="scm-ph scm-ph-${Math.min(im.length, 2)}">${im.slice(0, 2).map((x) => `<figure><img src="${esc(src(x))}" alt="${esc(x.getAttribute("alt") || "")}" loading="lazy"></figure>`).join("")}</div>` : ""}</div>`));

    /* equipment: the items the two paragraphs name, then the paragraphs */
    if (eq.length) {
      const all = eq.map(txt).join(" ");
      const items = [["six computers", "screen"], ["cameras and audio-video devices", "camera"], ["Media Lab and Direct RT", "app"], ["eye tracker", "eye"], ["tablets", "tablet"], ["smartphones", "phone"]].filter(([t]) => all.includes(t));
      S.push(sec("bsl-eq", `${head(txt(ps[eqH]))}<ul class="bsl-kit">${items.map(([t, k]) => `<li>${art(k, "ctl-ic ctl-ic-lg")}<span>${esc(t)}</span></li>`).join("")}</ul>
        <div class="bsl-panel">${eq.map((e) => `<p>${e.innerHTML}</p>`).join("")}</div>`));
    }

    /* the studies, each a card; the official photo takes the first place */
    S.push(sec("bsl-rs", `${head(txt(hr), count(studies.length))}<ol class="bsl-st">${rImg ? `<li class="bsl-st-m"><img src="${esc(src(rImg))}" alt="${esc(rImg.getAttribute("alt") || "")}" loading="lazy"></li>` : ""}${studies.map((s, i) => `<li class="bsl-st-c"><div class="bsl-st-h">${art("flask", "ctl-ic")}<span class="ctl-n" aria-hidden="true">${two(i)}</span></div><h3>${esc(s.t)}</h3>${s.who.length ? `<dl>${s.who.map((w) => `<div><dt>${esc(w.r)}</dt><dd>${esc(w.n)}</dd></div>`).join("")}</dl>` : ""}${s.note ? `<p class="bsl-st-x">${esc(s.note)}</p>` : ""}</li>`).join("")}</ol>`, "bsl-research"));

    if (past.length) {
      const pi = past.find((e) => e.tagName === "IMG"), pp = past.filter((e) => e.tagName === "P" && txt(e));
      const d = pp.map(txt).join(" ").match(/\b(\d{1,2}) ([A-Z][a-z]+ \d{4})\b/);
      S.push(sec("bsl-past", `${head(txt(re[pastAt]))}<article class="bsl-pa">${pi ? `<figure class="bsl-pa-m"><img src="${esc(src(pi))}" alt="${esc(pi.getAttribute("alt") || "")}" loading="lazy">${d ? `<span class="bsl-date" aria-hidden="true"><b>${d[1]}</b>${d[2]}</span>` : ""}</figure>` : ""}<div class="bsl-pa-b">${art("people", "ctl-ic ctl-ic-lg")}${pp.map((e) => `<p>${e.innerHTML}</p>`).join("")}</div></article>`));
    }

    if (qs.length) {
      const item = (x, i) => `<details class="bsl-q"${i === 1 || i === Math.ceil(qs.length / 2) ? " open" : ""}><summary><span class="bsl-q-n" aria-hidden="true">${two(i)}</span><h3>${esc(x.q)}</h3>${icon("plus")}</summary><div class="bsl-q-a">${x.a}</div></details>`;
      const half = Math.ceil(qs.length / 2), L = qs.map(item);
      S.push(sec("bsl-fq", `${head(txt(hq), count(qs.length))}<div class="bsl-qs"><div>${L.slice(0, half).join("")}</div><div>${L.slice(half).join("")}</div></div>`, "bsl-faq"));
    }

    if (hp) {
      const pe = after(hp), k = pe.find((e) => e.tagName === "P"), img = pe.find((e) => e.tagName === "IMG"), q = pe.find((e) => e.tagName === "P" && e.querySelector("a"));
      const a = q && q.querySelector("a"), lines = q ? q.innerHTML.split(/<br\s*\/?>/i).map((x) => { const t = document.createElement("template"); t.innerHTML = x; return txt(t.content).replace(a ? txt(a) : "", "").trim(); }).filter(Boolean) : [];
      S.push(sec("bsl-ppl", `${head(txt(hp))}<article class="bsl-pr">${img ? `<span class="bsl-pr-m"><img src="${esc(src(img))}" alt="${esc(img.getAttribute("alt") || "")}" loading="lazy"></span>` : ""}<div class="bsl-pr-b"><p class="bsl-pr-k">${esc(txt(k))}</p><h3>${a ? `<a href="centre.html?id=cpp&amp;p=senior-fellow">${esc(txt(a))}${icon("arrow")}</a>` : esc(txt(q))}</h3>${lines.map((x) => `<p>${esc(x)}</p>`).join("")}</div></article>`, "bsl-people"));
    }

    if (ev.length) S.push(sec("bsl-ev", `${head(txt(he), moreEv ? out(moreEv.getAttribute("href"), txt(moreEv)) : "")}<ul class="bsl-evs">${ev.map((x) => { const m = x.d.match(/^(\w+) (\d+), (\d+)$/); return `<li class="bsl-e">${x.img ? `<span class="bsl-e-m"><img src="${esc(x.img)}" alt="" loading="lazy"></span>` : ""}<div class="bsl-e-b"><p class="bsl-e-d" aria-label="${esc(x.d)}"><b>${m[2]}</b><span>${m[1]} ${m[3]}</span></p><p>${x.h || ""}</p>${x.a ? out(x.a.getAttribute("href"), txt(x.a), "cpp-btn cpp-btn-red") : ""}</div></li>`; }).join("")}</ul>`, "bsl-events"));

    /* where the lab is */
    if (rest.length) {
      const map = rest.find((e) => e.tagName === "IFRAME"), R = rest.filter((e) => e.tagName === "P" && txt(e));
      const loc = R.find((e) => /located/i.test(txt(e))), addr = R.find((e) => /Pin Code/i.test(txt(e))), tel = R.find((e) => /^\+91/.test(txt(e)));
      const mails = R.flatMap((e) => [...e.querySelectorAll("a[href^='mailto:']")]), dir = R.map((e) => e.querySelector("a")).find((a) => a && /Maps and Directions/i.test(txt(a)));
      S.push(sec("bsl-ct", `<div class="cpp-ct-g"><div class="ctl-ct-card">${head(X.C.name)}${loc ? `<p class="bsl-loc">${loc.innerHTML}</p>` : ""}${addr ? `<address class="cpp-addr">${addr.innerHTML}</address>` : ""}
        <ul class="ctl-ct">${tel ? `<li>${art("call", "ctl-ic ctl-ic-sm")}<a href="tel:${esc(txt(tel).replace(/[^\d+]/g, ""))}">${esc(txt(tel))}</a></li>` : ""}${mails.map((a) => `<li>${icon("mail")}<a href="${esc(a.getAttribute("href"))}">${esc(a.getAttribute("href").replace(/^mailto:/, ""))}</a></li>`).join("")}</ul>${dir ? out(dir.getAttribute("href"), txt(dir)) : ""}</div>
        ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    }
    return page(S);
  }

  let X;
  /* the photo set: the lab's own photos, with the research photo in the large (sixth) tile */
  const photos = (D) => {
    const hp = D && D.pages.find((q) => q.slug === "home"); if (!hp) return null;
    const L = [...new Set([...frag(hp).querySelectorAll("img")].map(src).filter((u) => u && !/\.svg(\?|$)/i.test(u)))];
    const i = L.findIndex((u) => /research_activities/i.test(u));
    if (i >= 0 && L.length > 5) { const [b] = L.splice(i, 1); L.splice(5, 0, b); }
    return L;
  };
  window.CX_DESIGN = window.CX_DESIGN || {};
  window.CX_DESIGN["behavioural-lab"] = { photos, render: (p, ctx) => { X = ctx; return p.slug === "home" ? home(p) : null; } };
})();
