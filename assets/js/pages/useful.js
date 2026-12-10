/* Useful Links pages (footer › Useful Links), 10 Dec 2026: Right to Information (rti.html), Student Verification
   (student-verification.html), Tender Notices (tender-notices.html) and Media Room (media-room.html; ?v=news for
   IIMB in the News). Everything as published on iimb.ac.in (data/useful.js), laid out for what each page holds:
     RTI ............. the full 19-part handbook with a numbered index; officers as contact cards, the Board leaders
                       with their photos, committees as rosters, the budget with bars, the year's RTI figures as a chart
     Verification .... the two e-verification links as large panels; each programme with the years it covers
     Tenders ......... each notice as a dated card with its documents
     Media Room ...... faculty articles with portraits (filter by year and area, search) and IIMB in the News by year */
(() => {
  const { I, $, $$, esc, icon } = J;
  const U = I.useful, PAGE = $("[data-useful]").dataset.useful, Q = new URLSearchParams(location.search);
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const btn = (u, t, cls = "", ico = "arrow-up") => ext(u, `<span>${esc(t)}</span>${icon(ico)}`, `btn ${cls}`);
  const mailBtn = (e, t = e) => `<a class="ul-mail" href="mailto:${esc(e)}">${icon("mail")}<span>${esc(t)}</span></a>`;
  const kick = (t) => `<p class="ax-k">${esc(t)}</p>`;
  const band = (tone, inner, attrs = "") => `<section class="ax-band ax-${tone}" ${attrs}><div class="wrap">${inner}</div></section>`;
  const n2 = (i) => String(i).padStart(2, "0");
  const plural = (n, a, b) => `${n.toLocaleString("en-IN")} ${n === 1 ? a : b}`;
  /* the official pages mark links as [[text|url]]; e-mail addresses written as name[at]host[dot]in show as the address */
  const rich = (s) => esc(s).replace(/\[\[(.*?)\|(.*?)\]\]/g, (_, t, u) => {
    u = u.replace(/&amp;/g, "&");
    if (u.startsWith("mailto:")) return `<a class="ulink" href="${esc(u)}">${esc(u.slice(7))}</a>`;
    return ext(u, t, "ulink");
  }).replace(/\n/g, "<br>");
  const plain = (s) => s.replace(/\[\[(.*?)\|(.*?)\]\]/g, "$1");
  const linkOf = (s) => { const m = s.match(/\[\[(.*?)\|(.*?)\]\]/); return m ? [m[1], m[2]] : null; };
  const isPdf = (u) => /\.pdf($|\?)/i.test(u);
  const LINKS = [["Right to Information", "rti.html", "rti"], ["Student Verification", "student-verification.html", "sv"], ["Tender Notices", "tender-notices.html", "tn"], ["Media Room", "media-room.html", "media"]];

  /* top of every page: crumbs, title, line, a photograph shown whole, and the four Useful Links as a menu */
  const top = (title, line, photo, extra = "") => `<header class="ul-top" data-keep-bg><div class="wrap ul-top-in">
      <div class="ul-top-t"><p class="ax-crumbs"><a href="index.html">Home</a><span aria-hidden="true">/</span>Useful Links</p>
        <h1 class="ax-title">${esc(title)}</h1>${line ? `<p class="ul-lead">${line}</p>` : ""}${extra}</div>
      ${photo ? `<figure class="ul-top-img">${J.img(photo, { want: 1600, lazy: false, sizes: "(min-width: 900px) 45vw, 100vw" })}</figure>` : ""}</div>
      <div class="wrap"><nav class="ax-menu ul-menu" aria-label="Useful Links">${LINKS.map(([t, h, k]) => `<a href="${h}"${k === PAGE ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav></div></header>`;
  const src = (u) => `<p class="wrap src ax-src">As published on ${ext(u, "iimb.ac.in", "ulink")}, Indian Institute of Management Bangalore.</p>`;
  const card = (p) => `<li class="ul-person"><span class="ax-ini" aria-hidden="true">${esc(J.initials(p.n))}</span><span class="ul-person-b"><span class="ul-person-r">${esc(p.r)}</span><span class="ul-person-n">${esc(p.n)}</span>${p.s ? `<span class="ul-person-s">${esc(p.s)}</span>` : ""}${p.e ? mailBtn(p.e) : ""}</span></li>`;

  /* ================= Right to Information =================
     The handbook in four stages, each its own view (rti.html?stage=1…4) reached from a tab bar; inside, every part a
     card, laid out for what it holds: label/value rows, tables for hours and programmes, the budget as charts and a
     table, numbered points as cards, links as a grid, officers as contact cards. */
  function rti() {
    const R = U.rti, S = R.sections, cpio = R.people.find((p) => /CPIO \(Institute/.test(p.r));
    const ST = [["How the Institute works", 1, 5], ["Rules, documents and governance", 6, 9], ["Pay, budget and information", 10, 14], ["Getting information and whom to contact", 15, 19]];
    const cur = Math.min(ST.length, Math.max(1, parseInt(Q.get("stage"), 10) || 1));
    const stageOf = (n) => ST.findIndex(([, x, z]) => n >= x && n <= z) + 1;
    const href = (n) => (stageOf(n) === cur ? `#rti-${n}` : `rti.html?stage=${stageOf(n)}#rti-${n}`);
    const num = (x) => parseFloat(String(x).replace(/,/g, ""));
    const fmt = (x) => num(x).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const tableHtml = (rows, n) => {
      if (n === 15) return chart(R.stats);
      if (rows.every((r) => r.length <= 2) && rows.some((r) => r[0].includes("{{span"))) {   // committees: one roster per group
        const groups = []; let g = { h: "", rows: [] }; groups.push(g);
        rows.forEach((r) => { if (r[0].includes("{{span")) { g = { h: r[0].split("{{")[0], rows: [] }; groups.push(g); } else g.rows.push(r); });
        return `<div class="ul-rosters">${groups.filter((x) => x.rows.length).map((x) => `<div class="ul-roster"><h4>${esc(x.h || "Directorate")}</h4><dl>${x.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v ? esc(v) : "—"}</dd></div>`).join("")}</dl></div>`).join("")}</div>`;
      }
      const head = /^(sl|name|quarters)/i.test(rows[0][0]) || /^(sl|name)/i.test(rows[0][1] || "") ? rows[0] : null, body = head ? rows.slice(1) : rows;
      const budget = n === 11, max = budget ? Math.max(...body.filter((r) => r[0] === "").map((r) => num(r[4]) || 0)) : 0;
      const t = `<div class="ul-table${budget ? " is-budget" : ""}"><table>${head ? `<thead><tr>${head.map((c) => `<th scope="col">${rich(c)}</th>`).join("")}</tr></thead>` : ""}<tbody>${body.filter((r) => r.some((c) => c)).map((r) => {
        const total = /^total/i.test(r[1] || ""), group = budget && (/^[ab]\)$/.test(r[0]) || (!r[0] && !r[2] && !r[4]));
        const span = r.find((c) => c.includes("{{span")); if (span) { const [tx, n2s] = span.split("{{span"); return `<tr class="is-group"><td colspan="${parseInt(n2s, 10)}">${rich(tx)}</td></tr>`; }
        return `<tr class="${total ? "is-total" : group ? "is-group" : ""}">${r.map((c, i) => `<td${/^[\d,.]+$/.test(c) ? ' class="num"' : ""}>${rich(c)}${budget && i === 4 && !group && !total && r[0] === "" && num(c) ? `<i class="ul-bar" style="width:${(num(c) / max) * 100}%"></i>` : ""}</td>`).join("")}</tr>`;
      }).join("")}</tbody></table></div>`;
      return budget ? budgetCharts(head, body) + t : t;
    };
    /* the budget: total for each year, split into courses (a) and other expenses (b) */
    const budgetCharts = (head, body) => {
      const yrs = head.slice(2), A = body.find((r) => r[0] === "a)"), B = body.find((r) => r[0] === "b)"), T = body.find((r) => /^total/i.test(r[1]));
      const top = Math.max(...yrs.map((_, i) => num(T[i + 2])));
      return `<div class="ul-budget">${yrs.map((y, i) => { const a = num(A[i + 2]), b2 = num(B[i + 2]), t = num(T[i + 2]); return `<div class="ul-budget-y"><p class="ul-budget-k">${esc(y.replace("RE ", "Revised estimate "))}</p><p class="ul-budget-t num">${fmt(t)}</p>
          <div class="ul-stack" style="width:${(t / top) * 100}%"><i class="is-a" style="width:${(a / t) * 100}%"></i><i class="is-b" style="width:${(b2 / t) * 100}%"></i></div>
          <p class="ul-budget-s"><span><i class="is-a"></i>${esc(A[1])} ${fmt(a)}</span><span><i class="is-b"></i>${esc(B[1])} ${fmt(b2)}</span></p></div>`; }).join("")}</div>`;
    };
    /* "Click here" links become a document card; the rest of the sentence names it */
    const fileCard = (line) => {
      const [, u] = linkOf(line), t = plain(line).replace(/^Click here\s*/i, "").replace(/^(to view the|for)\s+/i, "").replace(/\.$/, "");
      const [name, note] = t.split(/\s*\((.*)\)\s*$/);
      return `<a class="ul-file" href="${esc(u)}" target="_blank" rel="noopener" data-keep><span class="ul-doc-ico" aria-hidden="true">${isPdf(u) ? "PDF" : "LINK"}</span><span class="ul-file-b"><span class="ul-file-t">${esc(name.charAt(0).toUpperCase() + name.slice(1))}</span>${note ? `<span class="ul-file-s">${esc(note)}</span>` : ""}</span>${icon("arrow-up")}</a>`;
    };
    const kv = (lines) => `<div class="ul-table ul-kv"><table><tbody>${lines.map((l) => { const m = l.match(/^(.+?)(?::\s*| - )(.+)$/); return `<tr><th scope="row">${esc(m[1])}</th><td>${esc(m[2].replace(/^\((.*)\)$/, "$1"))}</td></tr>`; }).join("")}</tbody></table></div>`;
    const nums = (items) => `<ol class="ul-nums">${items.map((x, k) => `<li><span class="num">${n2(k + 1)}</span><p>${rich(x.replace(/^\d+\.\s*/, ""))}</p></li>`).join("")}</ol>`;
    const isLabel = (v) => (plain(v).length < 60 && !/[.,]/.test(v.replace(/\.$/, ",")) && !linkOf(v) && !/^\d/.test(v)) || /[:\-]$/.test(v.trim());
    const persons = { 16: 1, 17: 1, 18: 1 };

    const body = (s) => {
      const out = []; const b = s.b; let i = 0;
      while (i < b.length) {
        const [k, v] = b[i];
        if (s.n === 1 && k === "p" && /^(Institute|Act|Status):/m.test(v)) { i++; continue; }   // shown at the top of the page
        if (s.n === 1 && k === "p" && /^(Ms|Mr|Prof|Dr)\./.test(v)) {      // the contact persons are listed in full under 16
          while (i < b.length && b[i][0] === "p" && /^(Ms|Mr|Prof|Dr)\./.test(b[i][1])) i++;
          out.push(`<p class="ul-see"><a href="${href(16)}">${icon("arrow")}<span>See 16. Chief Public Information Officers</span></a></p>`); continue;
        }
        if (persons[s.n] && k === "p" && !/Applications/.test(v)) {
          const list = []; while (i < b.length && b[i][0] === "p") { list.push(R.people.find((p) => b[i][1].startsWith(p.n))); i++; }
          out.push(`<ul class="ul-people">${list.filter(Boolean).map(card).join("")}</ul>`); continue;
        }
        if (k === "img") {                                                // Board leaders: photo, role, name, e-mail
          const lead = []; while (i < b.length && b[i][0] === "img") { const [, srcU] = b[i], h = b[i + 1][1], p = b[i + 2][1]; const m = p.match(/mailto:([^\]]+)/); lead.push(`<li class="ul-lead-c"><figure><img src="${esc(srcU)}" alt="${esc(p.split("\n")[0])}" loading="lazy" decoding="async"></figure><span class="ul-person-r">${esc(h)}</span><span class="ul-person-n">${esc(p.split("\n")[0])}</span>${m ? mailBtn(m[1]) : ""}</li>`); i += 3; }
          out.push(`<ul class="ul-leaders">${lead.join("")}</ul>`); continue;
        }
        if (k === "h4") {                                                 // numbered sub-sections: one box each, side by side
          const subs = []; while (i < b.length) { if (b[i][0] === "h4") subs.push({ h: b[i][1], b: [] }); else subs[subs.length - 1].b.push(b[i]); i++; }
          out.push(`<div class="ul-subs">${subs.map((x) => `<div class="ul-sub${x.b.some(([kk]) => kk === "table" || kk === "ul") ? " is-wide" : ""}"><h4 class="ul-sub-h">${esc(x.h)}</h4>${body({ n: s.n, b: x.b })}</div>`).join("")}</div>`); continue;
        }
        if (k === "p" && /^\d+\.\s/.test(v)) {                             // numbered points as cards
          const items = []; while (i < b.length && b[i][0] === "p" && /^\d+\.\s/.test(b[i][1])) { items.push(b[i][1]); i++; }
          out.push(nums(items)); continue;
        }
        if (k === "p" && /^Mission$/i.test(v.trim())) {                    // the mission's three statements
          const items = []; i++; while (i < b.length && b[i][0] === "p" && !isLabel(b[i][1])) { items.push(b[i][1]); i++; }
          out.push(`<p class="ul-label">Mission</p>${nums(items)}`); continue;
        }
        if ((k === "ul" || k === "ol") && v.every((x) => linkOf(x))) {   // run of link lists
          let items = [...v]; i++; while (i < b.length && b[i][0] === "ul" && b[i][1].every((x) => linkOf(x))) { items = items.concat(b[i][1]); i++; }
          const progs = s.n === 2 && items.every((x) => /programme|BBA|BSc/i.test(x));
          if (progs) out.push(`<div class="ul-table ul-progtab"><table><thead><tr><th scope="col">Programme</th><th scope="col">Format</th></tr></thead><tbody>${items.map((x) => { const [t, u] = linkOf(x), m = t.match(/^(.*?),\s*((?:One|Two|Five)-year.*)$/i); return `<tr><td>${ext(u, esc(m ? m[1] : t), "ulink")}</td><td>${m ? esc(m[2].charAt(0).toUpperCase() + m[2].slice(1)) : ""}</td></tr>`; }).join("")}</tbody></table></div>`);
          else out.push(`<ul class="ul-links${items.length > 8 ? " is-dense" : ""}">${items.map((x) => { const [t, u] = linkOf(x); return `<li>${ext(u, `<span class="ul-links-k">${isPdf(u) ? "PDF" : "Link"}</span><span class="ul-links-t">${esc(t.charAt(0) + (t === t.toUpperCase() && t.length > 4 ? t.slice(1).toLowerCase() : t.slice(1)))}</span>${icon("arrow-up")}`, "ul-link")}</li>`; }).join("")}</ul>`);
          continue;
        }
        if (k === "h3") out.push(`<h3 class="ul-h3">${esc(v)}</h3>`);
        else if (k === "table") out.push(tableHtml(v, s.n));
        else if (k === "ul" || k === "ol") {
          if (v.filter((x) => / - /.test(x)).length >= 3) out.push(`<dl class="ul-dl">${v.filter((x) => !/\s-\s*$/.test(x)).map((x) => { const [kk, ...r] = x.split(" - "); return `<div><dt>${esc(kk)}</dt><dd>${rich(r.join(" - "))}</dd></div>`; }).join("")}</dl>`);
          else if (v.every((x) => plain(x).length < 40)) out.push(`<ul class="ul-tags">${v.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>`);
          else out.push(`<ul class="ul-list">${v.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>`);
        } else if (k === "p") {
          const lines = v.split("\n");
          if (/Applications Received/.test(v)) { const [h, ...rest] = lines; out.push(`<h3 class="ul-h3">${esc(h)}</h3><p class="ul-p">${rich(rest.join("\n"))}</p>`); }
          else if (lines.length >= 3 && lines.every((l) => /^(.{2,40}?)(?::\s*| - )\S/.test(l))) out.push(kv(lines));
          else if (lines.length >= 3 && /India$/.test(lines[lines.length - 1].trim())) out.push(`<address class="ul-addr">${lines.map((l) => esc(l.replace(/,$/, ""))).join("<br>")}</address>`);
          else if (/\[\[Click here\|/i.test(v)) { const keep = lines.filter((l) => !/\[\[Click here\|/i.test(l)); if (keep.length) out.push(`<p class="ul-p">${rich(keep.join("\n"))}</p>`); lines.filter((l) => /\[\[Click here\|/i.test(l)).forEach((l) => out.push(fileCard(l))); }
          else if (/pgportal/.test(v)) { const [t, u] = linkOf(v); out.push(`<div class="ul-cta"><p>${esc(plain(v).replace(/\s*-\s*\S+$/, ""))}</p>${btn(u, t)}</div>`); }
          else if (isLabel(v)) out.push(`<p class="ul-label">${rich(v.replace(/\s*[:\-]$/, ""))}</p>`);
          else out.push(`<p class="ul-p">${rich(v)}</p>`);
        }
        i++;
      }
      /* a part of plain long paragraphs reads in two columns */
      const allText = b.length >= 4 && b.every(([kk, vv]) => kk === "p" && !linkOf(vv));
      return allText ? `<div class="ul-cols">${out.join("")}</div>` : out.join("");
    };
    const defs = {}; S[0].b.filter(([k, v]) => k === "p" && /^(Institute|Act|Status):/m.test(v)).flatMap(([, v]) => v.split("\n")).forEach((l) => { const [k, ...v] = l.split(":"); (defs[k.trim()] = defs[k.trim()] || []).push(v.join(":").trim()); });
    const part = (s) => `<section class="ul-part" id="rti-${s.n}"><p class="ul-part-n num" aria-hidden="true">${n2(s.n)}</p><div class="ul-part-b"><h3 class="ul-h2"><span class="jg-vh">${s.n}. </span>${esc(s.t)}</h3>${body(s)}</div></section>`;
    const [ct, ca, cz] = ST[cur - 1], parts = S.filter((s) => s.n >= ca && s.n <= cz);
    const tabs = `<nav class="ax-menu ul-menu ul-stages" aria-label="Parts of the RTI handbook">${ST.map(([t, x, z], k) => `<a href="rti.html?stage=${k + 1}"${k + 1 === cur ? ' aria-current="page"' : ""}><span class="num">${n2(x)}–${n2(z)}</span>${esc(t)}</a>`).join("")}</nav>`;
    const prev = cur > 1 ? [ST[cur - 2][0], `rti.html?stage=${cur - 1}`] : null, next = cur < ST.length ? [ST[cur][0], `rti.html?stage=${cur + 1}`] : null;
    if (cur > 1) document.title = `${ct} — Right to Information — IIM Bangalore`;
    return `${top("Right to Information", esc(R.lead), "main-block", `<dl class="ul-facts">${Object.entries(defs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.map(esc).join("<br>")}</dd></div>`).join("")}</dl>
        <p class="ax-acts">${cpio ? `<a class="btn" href="mailto:${cpio.e}">${icon("mail")}<span>Write to the CPIO</span></a>` : ""}<a class="btn ghost" href="${href(16)}"><span>Officers to contact</span>${icon("arrow")}</a></p>`)}
      <section class="ul-stagebar" aria-label="The RTI handbook"><div class="wrap">${kick("The RTI handbook · 19 parts in four stages")}${tabs}</div></section>
      ${band("cream", `<header class="ul-ch"><p class="ul-ch-k">Stage ${cur} of ${ST.length} · Parts ${n2(ca)}–${n2(cz)}</p><h2 class="ax-h2">${esc(ct)}</h2>
          <ol class="ul-inthis">${parts.map((s) => `<li><a href="#rti-${s.n}"><span class="num">${n2(s.n)}</span>${esc(s.short)}</a></li>`).join("")}</ol></header>
        <div class="ul-parts">${parts.map(part).join("")}</div>`, `id="stage-${cur}"`)}
      <nav class="ax-pn wrap" aria-label="Previous and next stage">${prev ? `<a class="ax-pn-a" href="${prev[1]}"><span class="ax-pn-k">Previous stage</span><span class="ax-pn-t">${esc(prev[0])}</span></a>` : "<span></span>"}${next ? `<a class="ax-pn-a is-next" href="${next[1]}"><span class="ax-pn-k">Next stage</span><span class="ax-pn-t">${esc(next[0])}</span></a>` : ""}</nav>
      ${src(R.src)}`;
  }
  /* RTI applications and appeals disposed, quarter by quarter */
  function chart(st) {
    const max = Math.max(...st.q.map((q) => q[1]));
    return `<div class="ul-chart"><div class="ul-chart-tot"><p><span class="num">${st.total[0]}</span>RTI applications disposed</p><p><span class="num">${st.total[1]}</span>RTI appeals disposed</p><p class="ul-chart-y">${esc(st.year)} · online and postal</p></div>
      <ol class="ul-bars">${st.q.map(([q, a, b]) => `<li><span class="ul-bars-v"><i class="is-a" style="height:${(a / max) * 100}%"><b class="num">${a}</b></i><i class="is-b" style="height:${Math.max(2, (b / max) * 100)}%"><b class="num">${b}</b></i></span><span class="ul-bars-q">${esc(q)}</span></li>`).join("")}</ol>
      <p class="ul-key"><span class="is-a"></span>Applications <span class="is-b"></span>Appeals</p></div>`;
  }

  /* ================= Student Verification ================= */
  function sv() {
    const V = U.sv, shows = (V.intro.match(/such as (.+)\.$/) || [])[1];
    const items = shows ? shows.replace(/ and /, ", ").split(/,\s*/) : [];
    const Y0 = 1973, Y1 = 2026, pct = (y) => ((y - Y0) / (Y1 - Y0)) * 100;
    return `${top("Student Verification", esc(V.intro.replace(/ The link provides.*$/, "")), "hr-pgp-batch")}
      ${band("white", `<div class="ax-sec-h">${kick("e-Verification")}<h2 class="ax-h2">${esc(V.how.replace(/:$/, ""))}</h2></div>
        <div class="ul-doors">${V.links.map(([t, u], i) => `<a class="ul-door" href="${esc(u)}" target="_blank" rel="noopener" data-keep><span class="ul-door-n num">${n2(i + 1)}</span><span class="ul-door-t">${esc(t.replace(/^For students who have /, "Graduated "))}</span><span class="ul-door-go">Open e-verification ${icon("arrow-up")}</span></a>`).join("")}</div>
        <div class="ul-note">${icon("plus")}<p>${esc(V.note)}</p></div>
        ${items.length ? `<div class="ul-shows">${kick("The e-verification shows")}<ul>${items.map((x) => `<li>${esc(x.trim())}</li>`).join("")}</ul></div>` : ""}`)}
      ${band("cream", `<div class="ax-sec-h">${kick(V.head.toLowerCase().replace(/^./, (c) => c.toUpperCase()))}<h2 class="ax-h2">Which years can be verified online</h2></div>
        <p class="ul-p">${esc(V.older)}</p>
        <div class="ul-scale" aria-hidden="true">${[1973, 1983, 1993, 2003, 2013, 2023].map((y) => `<span class="num" style="left:${pct(y)}%">${y}</span>`).join("")}</div>
        <ol class="ul-progs">${V.progs.map((p) => `<li class="ul-prog"><div class="ul-prog-b"><h3>${esc(p.p)}</h3><p class="ul-prog-d">${esc(p.d)}</p></div>
          <div class="ul-prog-y"><div class="ul-track" aria-hidden="true"><i style="left:${pct(p.from)}%;width:${100 - pct(p.from)}%"></i></div><p>${esc(p.y)}</p></div>
          <div class="ul-prog-e">${p.e ? mailBtn(p.e) : ""}</div></li>`).join("")}</ol>
        <div class="ul-note is-red">${icon("mail")}<p>To verify participants of the Executive Education certificate programmes, please email <a class="ulink" href="mailto:${esc(V.eep)}">${esc(V.eep)}</a>.</p></div>`)}
      ${src(V.src)}`;
  }

  /* ================= Tender Notices ================= */
  function tn() {
    const T = U.tn.items, kind = (t) => /e-Tender/i.test(t) ? "e-Tender" : /Request for proposal/i.test(t) ? "Request for proposal" : "Notice";
    return `${top("Tender Notices", `${plural(T.length, "notice", "notices")} from IIM Bangalore; the latest dated ${esc(T[0].date)}.`, "aerial")}
      ${band("cream", `<ol class="ul-tenders">${T.map((t, i) => { const [d, m, y] = t.date.replace(",", "").split(/\s+/); return `<li class="ul-tender${i ? "" : " is-new"}"><div class="ul-date"><span class="num">${esc(d)}</span><span>${esc(m)}</span><span class="num">${esc(y)}</span></div>
        <div class="ul-tender-b">${i ? "" : `<span class="ul-flag">Latest</span>`}${kick(kind(t.t))}<p class="ul-tender-t">${esc(t.t)}</p>
          <ul class="ul-docs">${t.docs.map(([n, u]) => `<li>${ext(u, `<span class="ul-doc-ico" aria-hidden="true">PDF</span><span>${esc(n)}</span>${icon("arrow-up")}`, "ul-doc")}</li>`).join("")}</ul></div></li>`; }).join("")}</ol>`)}
      ${src(U.tn.src)}`;
  }

  /* ================= Media Room ================= */
  const M = U.media, VIEW = Q.get("v") === "news" ? "news" : "articles";
  function media() {
    const yrs = (a, k) => [...new Set(a.map((r) => r[k].slice(0, 4)))].sort().reverse();
    const areas = [...new Set(M.fa.map((r) => r[2]).filter(Boolean))].sort();
    const [role, unit, phone] = M.enq;
    const tel = (phone || "").replace(/^.*?:\s*/, "");
    const tabs = `<nav class="ul-tabs" aria-label="Media Room">${[["articles", "IIMB Faculty Articles", M.fa.length], ["news", "IIMB in the News", M.news.length]].map(([k, t, n]) => `<a href="media-room.html${k === "news" ? "?v=news" : ""}"${VIEW === k ? ' aria-current="page"' : ""}><span class="num">${n}</span>${t}</a>`).join("")}</nav>`;
    const enq = `<aside class="ul-enq">${kick("Media Enquiries")}<p class="ul-person-n">${esc(role)}</p><p class="ul-person-s">${esc(unit)}</p>${tel ? `<a class="ul-mail" href="tel:${tel.replace(/[^\d+]/g, "")}">${icon("arrow")}<span>${esc(tel)}</span></a>` : ""}</aside>`;
    const list = VIEW === "articles" ? M.fa : M.news, Y = yrs(list, VIEW === "articles" ? 4 : 2);
    const controls = `<div class="ul-ctrl" data-ctrl><div class="ax-chips" role="group" aria-label="Year">${["All", ...Y].map((y, i) => `<button type="button" class="ax-chip${i ? "" : " on"}" data-y="${y === "All" ? "" : y}" aria-pressed="${i ? "false" : "true"}">${y}</button>`).join("")}</div>
      <div class="ul-ctrl-r">${VIEW === "articles" ? `<label class="ul-sel"><span class="jg-vh">Area</span><select data-area><option value="">All areas</option>${areas.map((a) => `<option>${esc(a)}</option>`).join("")}</select></label>` : ""}<label class="ax-search"><span class="jg-vh">Search</span><input type="search" placeholder="Search titles, ${VIEW === "articles" ? "faculty, " : ""}publications" data-q></label></div></div>
      <p class="ax-count" data-res-count aria-live="polite"></p><div data-results></div><p class="ax-acts ax-center"><button type="button" class="btn ghost" data-more hidden><span>Show more</span>${icon("arrow")}</button></p>`;
    return `${top("Media Room", `${plural(M.fa.length, "article", "articles")} by IIMB faculty in the press since ${yrs(M.fa, 4).slice(-1)[0]}, and ${plural(M.news.length, "report", "reports")} of IIMB in the News since ${yrs(M.news, 2).slice(-1)[0]}.`, "library-commons", enq)}
      ${band("white", tabs + controls)}${src(M.src)}`;
  }
  const date = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const artCard = ([t, who, area, pub, d, pdf, link, id], big) => `<li class="ul-art${big ? " is-big" : ""}">
      <div class="ul-art-who">${id ? `<a href="${J.u.person(id)}" class="ul-art-face">${J.face(id, { duo: false })}</a>` : `<span class="ul-art-face"><span class="mono">${esc(J.initials(who))}</span></span>`}<span><span class="ul-art-n">${id ? `<a href="${J.u.person(id)}">${esc(who)}</a>` : esc(who)}</span><span class="ul-art-a">${esc(area)}</span></span></div>
      <h3 class="ul-art-t">${esc(t)}</h3><p class="ul-art-m"><b>${esc(pub)}</b> · ${date(d)}</p>
      <p class="ul-art-l">${pdf ? ext(pdf, `PDF ${icon("arrow-up")}`, "ul-chip") : ""}${link ? ext(link, `Read online ${icon("arrow-up")}`, "ul-chip") : ""}</p></li>`;
  const newsCard = ([t, pub, d, pdf, link]) => `<li class="ul-news"><p class="ul-news-p">${esc(pub)}</p><h3 class="ul-news-t">${esc(t)}</h3><p class="ul-art-m">${date(d)}</p><p class="ul-art-l">${link ? ext(link, `Read online ${icon("arrow-up")}`, "ul-chip") : ""}${pdf ? ext(pdf, `PDF ${icon("arrow-up")}`, "ul-chip") : ""}</p></li>`;

  /* ================= render ================= */
  document.body.classList.add("ar-page", "ul-page");
  $("[data-useful]").innerHTML = { rti, sv, tn, media }[PAGE]();
  if (PAGE === "media" && VIEW === "news") document.title = "IIMB in the News — Media Room — IIM Bangalore";

  /* media room: filters, search and "show more" */
  const ctrl = $("[data-ctrl]");
  if (ctrl) {
    const STEP = 24; let y = "", a = "", q = "", shown = STEP;
    const res = $("[data-results]"), more = $("[data-more]");
    const draw = () => {
      const rows = VIEW === "articles"
        ? M.fa.filter((r) => (!y || r[4].startsWith(y)) && (!a || r[2] === a) && (!q || `${r[0]} ${r[1]} ${r[3]}`.toLowerCase().includes(q)))
        : M.news.filter((r) => (!y || r[2].startsWith(y)) && (!q || `${r[0]} ${r[1]}`.toLowerCase().includes(q)));
      $("[data-res-count]").textContent = rows.length ? plural(rows.length, VIEW === "articles" ? "article" : "report", VIEW === "articles" ? "articles" : "reports") : "Nothing matches";
      const vis = rows.slice(0, shown);
      if (VIEW === "articles") res.innerHTML = `<ol class="ul-arts">${vis.map((r, i) => artCard(r, i === 0 && !q)).join("")}</ol>`;
      else {   // grouped by year
        const g = {}; vis.forEach((r) => (g[r[2].slice(0, 4)] = g[r[2].slice(0, 4)] || []).push(r));
        res.innerHTML = Object.keys(g).sort().reverse().map((k) => `<section class="ul-year"><h2 class="ul-year-h num">${k}</h2><ol class="ul-newss">${g[k].map(newsCard).join("")}</ol></section>`).join("");
      }
      more.hidden = rows.length <= shown;
    };
    $$(".ax-chip", ctrl).forEach((c) => c.addEventListener("click", () => { y = c.dataset.y; shown = STEP; $$(".ax-chip", ctrl).forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", String(x === c)); }); draw(); }));
    const sel = $("[data-area]", ctrl); if (sel) sel.addEventListener("change", () => { a = sel.value; shown = STEP; draw(); });
    $("[data-q]", ctrl).addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); shown = STEP; draw(); });
    more.addEventListener("click", () => { shown += STEP; draw(); });
    draw();
  }

  /* RTI: the index follows the reading */
  const toc = [];
  if (toc.length) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) toc.forEach((x) => x.classList.toggle("on", x.dataset.toc === en.target.id)); }), { rootMargin: "-25% 0px -65% 0px" });
    $$(".ul-part").forEach((s) => io.observe(s));
  }
  $$('a[href^="#"]').forEach((x) => x.addEventListener("click", (e) => { const t = x.getAttribute("href"); if (t.length > 1 && $(t)) { e.preventDefault(); J.scrollTo(t); } }));

  /* arriving at a part from another stage */
  if (location.hash && $(location.hash)) setTimeout(() => J.scrollTo(location.hash), 300);
})();
