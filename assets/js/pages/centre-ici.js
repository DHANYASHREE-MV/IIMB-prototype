/* Consumer Insights: its own design (15 Dec 2026), in the same family look as the other designed centres.
   Every word, name, photo and link comes from the official page
   https://www.iimb.ac.in/centres-of-excellence/initiatives/consumer-insights (data/centres/consumer-insights.js).
   Drawings, numbering and counts are the only things added; the official list of initiatives sits after the
   description of the work. If the renderer fails, centre.js shows the generic view.
   Styles: ctl-*, scm-* and bsl-* pieces plus src/css/zz-zz-zyici.css. */
(() => {
  const esc = (s) => J.esc(s), icon = (n) => J.icon(n);
  const txt = (e) => String((e && e.textContent) || "").replace(/\s+/g, " ").trim();
  const two = (i) => String(i + 1).padStart(2, "0");
  const frag = (p) => { const t = document.createElement("template"); t.innerHTML = p.h; return t.content; };
  const head = (h, extra = "") => `<header class="cpp-hd"><h2 class="cpp-h" data-split>${esc(h)}</h2>${extra}</header>`;
  const count = (n) => `<span class="ctl-count" aria-hidden="true">${n}</span>`;
  const sec = (cls, inner, id) => ({ cls, inner, id });
  const page = (list) => list.map((s, i) => `<section class="cpp-s ctl-s bsl-s ${i % 2 ? "cpp-cream" : "cpp-white"} ${s.cls}"${s.id ? ` id="${s.id}"` : ""}><div class="wrap">${s.inner}</div></section>`).join("");

  /* line drawings only (no words) */
  const P = {
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    heart: '<path d="M12 20s-7.5-4.7-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.3 12 20 12 20z"/>',
    mind: '<path d="M9 20.5v-3H7.5A2.5 2.5 0 0 1 5 15v-2L3.5 12 5 9.6A6.8 6.8 0 1 1 15.8 15.4l-.8 1.6v3.5"/><path d="M9.5 9.5a2 2 0 1 1 2.6 1.9c-.4.1-.6.4-.6.8"/>',
    star: '<path d="M12 4l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z"/>',
    cart: '<path d="M3 4.5h2.5L8 15h9.5l2-7.5H6.2"/><circle cx="9.3" cy="19" r="1.4"/><circle cx="16.3" cy="19" r="1.4"/>',
    hand: '<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11l5.6 1.2a2 2 0 0 1 1.5 2.3L17.2 20H10l-4.4-5.2a1.4 1.4 0 0 1 2-2z"/>',
    data: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
    net: '<circle cx="12" cy="5.5" r="2.3"/><circle cx="5.5" cy="17.5" r="2.3"/><circle cx="18.5" cy="17.5" r="2.3"/><path d="M10.9 7.5l-4.2 8M13.1 7.5l4.2 8M7.8 17.5h8.4"/>',
    link: '<path d="M3 13.5l4-4 4 1.5 3-2.5 3.5 1 3.5 4"/><path d="M7 9.5l5 5.5M9.5 16.5l2 2M12 14.5l2.5 2.5M14.5 12.5l2.5 2.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>',
    chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
    doc: '<path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12h7M9 15.5h7M9 19h4"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/>',
    news: '<path d="M4 5h13v14.5H5.5A1.5 1.5 0 0 1 4 18zM17 9h3v9a1.5 1.5 0 0 1-3 0"/><path d="M7 8.5h7M7 12h7M7 15.5h4"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15 14.3c3.2 0 6 2.1 6 5.7"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.6L17 21l-1.5-7.5"/>',
    shop: '<path d="M4 9.5V20h16V9.5M3 9.5L5 4h14l2 5.5a2.6 2.6 0 0 1-4.5 1 3 3 0 0 1-4.5 0 3 3 0 0 1-4.5 0 2.6 2.6 0 0 1-4.5-1z"/><path d="M9.5 20v-5h5v5"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M9 8h6M9 11h6M13.5 8c0 4-4 3.5-4 3.5l4 4.5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    bed: '<path d="M3 19V6M3 15.5h18V19M21 15.5V12a2 2 0 0 0-2-2h-8v5.5"/><circle cx="7" cy="11.5" r="1.8"/>',
    cross: '<path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"/>',
    pill: '<rect x="2.8" y="8.3" width="18.4" height="7.4" rx="3.7" transform="rotate(-40 12 12)"/><path d="M9.6 9.4l4.8 5.6"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3.5 3.5v3h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    call: '<path d="M5 4h4l1.6 4.4-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/>'
  };
  const art = (k, cls = "ctl-ic") => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg></span>`;
  /* tiles for items the official paragraph itself names; an item no longer in the text is not shown */
  const tiles = (t, items, cls = "") => { const L = items.filter(([w]) => t.includes(w)); return L.length ? `<ul class="bsl-kit ici-kit ${cls}" style="--n:${L.length}">${L.map(([w, k]) => `<li>${art(k, "ctl-ic ctl-ic-lg")}<span>${esc(w)}</span></li>`).join("")}</ul>` : ""; };
  const card = (e, k, i) => `<article class="ici-c">${i == null ? art(k, "ctl-ic ctl-ic-lg") : `<div class="bsl-st-h">${art(k, "ctl-ic ctl-ic-lg")}<span class="ctl-n" aria-hidden="true">${two(i)}</span></div>`}<p>${e.innerHTML}</p></article>`;

  /* the titles inside the official references, set apart in place (the words and their order do not change) */
  const TITLES = ["Service marketing mix &amp; customer engagement – A meta analysis’,", '"Conceptualizing Customer Experience in Multi-Actor Platforms".', "‘Studying Heterogeneity in the Subsistence Consumer Market: A Context-Sensitive Approach’,", "What frugal products are and why they matter: A cross-national multi-method study.", "Can Technology Be Leveraged for Bridging the Rural-Urban Divide?.", '"Snubbing the old to embrace the new: the impact of cross-buying on the usage of existing services",', "Arvind Eye Care’s Vision Centers – Reaching out to the Rural Poor.", "‘An Approach to Prioritize Customer-Based, Cost-Effective Service Enhancements’,", "‘Bridging the Service Divide Through Digitally Enabled Service Innovations: Evidence from Indian Healthcare Service Providers',", "‘The KIDROP model of combining strategies for providing retinopathy of prematurity screening in underserved areas in India using wide-field imaging, tele-medicine, non-physician graders and smart phone reporting'."];
  const ref = (li) => {
    let h = li.innerHTML.replace(/<\/?(p|strong|b)>/g, "").replace(/<em>G<\/em><em>/g, "<em>G ").replace(/\s+/g, " ").trim();
    const t = TITLES.find((x) => h.includes(x));
    if (t) h = h.replace(t, `<b class="ici-t">${t}</b>`);
    else if (li.querySelector("a")) h = h.replace(/<a [^>]*>[\s\S]*?<\/a>/, (m) => `<b class="ici-t">${m}</b>`);
    else h = `<b class="ici-t">${h}</b>`;
    /* web addresses printed as plain text in the references become links */
    h = h.replace(/(^|[\s>])(https:\/\/(?:tinyurl\.com|rdcu\.be)\/[\w-]+)/g, '$1<a href="$2">$2</a>');
    return h.replace(/<a href/g, '<a target="_blank" rel="noopener" href');
  };
  const kind = (t) => (/prize/i.test(t) ? "award" : /symposium|workshop/i.test(t) ? "people" : /Varsity/i.test(t) ? "globe" : /Case Study/.test(t) ? "case" : "doc");

  function home(p) {
    const f = frag(p), el = [...f.children], S = [];
    const hs = el.filter((e) => e.tagName === "H2"), ul = el.find((e) => e.tagName === "UL"), team = hs.find((h) => /Research Team/i.test(txt(h)));
    /* Objectives, Approach, How we work, Activities: plain one-line labels on the official page */
    const G = {}; let cur = null;
    el.slice(el.indexOf(ul) + 1, el.indexOf(team)).forEach((e) => { const t = txt(e); if (/^(Objectives|Approach|How we work|Activities)$/.test(t)) { cur = G[t] = []; } else if (cur && t) cur.push(e); });
    const lis = [...ul.children];

    /* the team: each photo with the name and area that follow it */
    const people = [], tail = el.slice(el.indexOf(team) + 1);
    let end = tail.findIndex((e) => /For further information/i.test(txt(e))); if (end < 0) end = tail.length;
    tail.slice(0, end).forEach((e, i) => { if (e.tagName !== "IMG") return; const nx = tail.slice(i + 1, end), j = nx.findIndex((x) => x.tagName === "P" && /^view\S*\s*\S/.test(txt(x))); const a = nx.find((x) => x.tagName === "A"); people.push({ img: e.getAttribute("src"), n: e.getAttribute("alt"), area: j >= 0 && nx[j + 1] ? txt(nx[j + 1]) : "", u: a ? a.getAttribute("href") : "", go: a ? txt(a) : "" }); });

    const ob = G.Objectives || [], ot = ob.map(txt).join(" ");
    const jump = [["Approach", "ici-approach", "target", 0], ["How we work", "ici-work", "link", 0], ["Activities", "ici-acts", "chart", 0], [txt(hs[0]), "ici-list", "doc", lis.length], [txt(team), "ici-team", "people", people.length]].filter((x) => G[x[0]] || x[3]);
    const val = ["customers", "employees", "businesses", "the society"].filter((x) => ot.includes(x));
    S.push(sec("ici-ob", `${head("Objectives")}<div class="ici-ob-g"><div>${ob.map((x) => `<p class="cpp-lead">${x.innerHTML}</p>`).join("")}${tiles(ot, [["attitudes", "mind"], ["preferences", "heart"], ["beliefs", "star"], ["purchase", "cart"], ["use", "hand"]])}</div>
        ${/create value for/.test(ot) && val.length ? `<aside class="ici-val">${art("target", "ctl-ic ctl-ic-lg")}<p>create value for</p><ul>${val.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></aside>` : ""}</div>
      <nav class="bsl-jump ici-jump" aria-label="On this page">${jump.map(([h, id, k, n]) => `<a href="#${id}">${art(k, "ctl-ic ctl-ic-lg")}<span class="bsl-jump-t">${esc(h)}</span>${n ? `<span class="bsl-jump-n" aria-hidden="true">${n}</span>` : ""}</a>`).join("")}</nav>`));

    if (G.Approach) { const A = G.Approach, t = A.map(txt).join(" "); S.push(sec("ici-ap", `${head("Approach")}<div class="ici-g">${A.map((e, i) => card(e, ["data", "net"][i] || "doc")).join("")}</div>${tiles(t, [["purchases", "cart"], ["preferences", "heart"], ["usage", "hand"], ["satisfaction levels", "star"]])}`, "ici-approach")); }

    if (G["How we work"]) { const W = G["How we work"], t = W.map(txt).join(" "); S.push(sec("ici-wk", `${head("How we work")}<div class="ici-g ici-g2">${W.map((e, i) => card(e, ["link", "globe", "data", "grid"][i] || "doc", i)).join("")}</div>${tiles(t, [["retailing", "shop"], ["financial services", "coin"], ["telecom", "phone"], ["hospitality", "bed"], ["healthcare", "cross"], ["pharmaceuticals", "pill"], ["transportation", "truck"]])}`, "ici-work")); }

    if (G.Activities) {
      const long = G.Activities.filter((e) => /^(ICI-IIMB|One of our)/.test(txt(e))), short = G.Activities.filter((e) => !long.includes(e)), t = long.map(txt).join(" ");
      S.push(sec("ici-ac", `${head("Activities")}<div class="ici-g">${long.map((e, i) => card(e, ["chart", "globe"][i] || "doc")).join("")}</div>${tiles(t, [["journal articles", "doc"], ["working papers", "news"], ["case studies", "case"], ["newsletters", "news"], ["conferences", "people"], ["roundtables", "net"]])}
        ${short.length ? `<ol class="ici-sh">${short.map((e, i) => `<li><span class="ctl-obj-n" aria-hidden="true">${two(i)}</span><p>${e.innerHTML.replace(/<\/?strong>/g, "")}</p></li>`).join("")}</ol>` : ""}`, "ici-acts"));
    }

    S.push(sec("ici-in", `${head(txt(hs[0]), count(lis.length))}<ol class="ici-refs">${lis.map((li) => { const t = txt(li), y = (t.replace(/https?:\S+/g, "").match(/\b20[12]\d\b/) || [""])[0]; return `<li>${`<div class="bsl-st-h">${art(kind(t))}${y ? `<span class="ctl-n" aria-hidden="true">${y}</span>` : ""}</div>`}<div class="ici-ref">${ref(li)}</div></li>`; }).join("")}</ol>`, "ici-list"));

    if (people.length) S.push(sec("ici-tm", `${head(txt(team), count(people.length))}<ul class="ici-ppl">${people.map((m) => `<li><a href="${esc(m.u)}" target="_blank" rel="noopener"><span class="ici-ph"><img src="${esc(m.img)}" alt="" loading="lazy"></span><span class="ici-pb"><b>${esc(m.n)}</b><span>${esc(m.area)}</span><span class="ici-go">${esc(m.go)}${icon("arrow-up")}</span></span></a></li>`).join("")}</ul>`, "ici-team"));

    /* contact */
    const C = tail.slice(end), map = C.find((e) => e.tagName === "IFRAME"), who = C[0];
    if (who) {
      const [k, n] = who.innerHTML.split(/<br\s*\/?>/i).map((x) => { const t = document.createElement("template"); t.innerHTML = x; return txt(t.content); });
      const addr = C.find((e) => /Pin Code/i.test(txt(e))), tel = C.find((e) => /^\+91/.test(txt(e))), m = C.map((e) => e.querySelector && e.querySelector("a[href^='mailto:']")).find(Boolean);
      S.push(sec("ici-ct", `<div class="cpp-ct-g"><div class="ctl-ct-card"><p class="ctl-k">${esc(k)}</p>${head(n || "")}${addr ? `<address class="cpp-addr">${addr.innerHTML}</address>` : ""}
        <ul class="ctl-ct">${tel ? `<li>${art("call", "ctl-ic ctl-ic-sm")}<a href="tel:${esc(txt(tel).replace(/[^\d+]/g, ""))}">${esc(txt(tel))}</a></li>` : ""}${m ? `<li>${icon("mail")}<a href="${esc(m.getAttribute("href"))}">${esc(m.getAttribute("href").replace(/^mailto:/, ""))}</a></li>` : ""}</ul></div>
        ${map ? `<div class="cpp-map"><iframe src="${esc(map.getAttribute("src"))}" title="Indian Institute of Management Bangalore on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ""}</div>`));
    }
    return page(S);
  }

  window.CX_DESIGN = window.CX_DESIGN || {};
  window.CX_DESIGN["consumer-insights"] = { render: (p) => (p.slug === "home" ? home(p) : null) };
})();
