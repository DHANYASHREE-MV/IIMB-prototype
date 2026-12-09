/* Join & Grow @ IIMB — 9 Dec 2026 (redesign, same day). Four pages, each with its own hero and layout (join.html?id=…):
   faculty    split hero with a campus photograph · the three positions as climbing steps · the ten reasons as a
              photo rail (the flipbook's photographs, cropped free of their printed text) · opportunities over a
              full-bleed photograph, with the film · the application dossier on red
   jobs       a black departures board: every open position by area, with date, job description and apply ·
              the portal, help and reservation policy as three plain cards
   recruiters photo hero · placement news as four headline figures · the chairperson's letter · the placement
              calendar as a month chart · reports as a bookshelf · the FAQs as an index and reader · contacts
   alumni     a hero woven from the awardees' portraits, with the association's figures · vision and motto ·
              about · awardees year by year · events as tickets · news · albums as prints · links
   The four pages are reached from a tag in the bottom corner. All text from iimb.ac.in and iimbaa.com
   (data/join.js, tools/join_data.py). */
(() => {
  const { I, $, $$, esc, icon } = J;
  const D = I.join;
  const PAGES = [
    { id: "faculty", t: "Faculty Recruitments", k: "Work at IIMB" },
    { id: "jobs", t: "Job Opportunities", k: "Work at IIMB" },
    { id: "recruiters", t: "For Recruiters", k: "Hire and connect" },
    { id: "alumni", t: "Alumni", k: "Hire and connect" },
  ];
  const id = new URLSearchParams(location.search).get("id");
  const HOME = { id: "home", t: "Join & Grow @ IIMB", k: "" };
  const P = PAGES.find((p) => p.id === id) || HOME;
  const AA = "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/";
  const aaImg = (k, w) => `${AA}${k}.jpg?w=${w}&format=webp`;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const mail = (m) => `<a class="ulink" href="mailto:${esc(m)}" data-keep>${esc(m)}</a>`;
  const btn = (u, t, cls = "") => ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`, `btn ${cls}`);
  const sec = (cls, inner, label, wrap = true) => `<section class="jg-sec ${cls}" data-keep-bg${label ? ` aria-label="${esc(label)}"` : ""}>${wrap ? `<div class="wrap">${inner}</div>` : inner}</section>`;
  const h2 = (t, cls = "") => `<h2 class="jg-h2 ${cls}" data-split>${esc(t)}</h2>`;
  const pad = (n) => String(n).padStart(2, "0");
  const kicker = `<p class="jg-k" data-intro><a href="join.html">Join &amp; Grow @ IIMB</a><span aria-hidden="true">·</span>${esc(P.k)}</p>`;
  const srcLine = (html) => `<p class="src jg-src">${html}</p>`;

  /* ================================================================ Faculty Recruitments */
  function faculty() {
    const F = D.faculty;
    /* a wall of official IIMB faculty portraits, in a fixed mixed order */
    const who = (I.faculty || []).filter((f) => (I.portraits || {})[f.id]);
    const wall = who.map((f, i) => [f, (i * 37) % 101]).sort((a, b) => a[1] - b[1]).slice(0, 36).map(([f]) => f);
    const hero = `<header class="jf-wall" data-keep-bg>
        <ul class="jf-wall-g" aria-label="Faculty at IIM Bangalore">${wall.map((f, i) => `<li style="--i:${i}"><a href="${J.u.person(f.id)}">${J.face(f.id, { cls: "jf-wall-f", lazy: i > 11 })}<span class="jf-wall-n">${esc(f.name)}</span></a></li>`).join("")}</ul>
        <div class="wrap jf-wall-in">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="join.html">Join &amp; Grow @ IIMB</a><span aria-hidden="true">/</span><span>Faculty Recruitments</span></nav>
          <h1 class="jg-vh">Faculty Recruitments</h1>
        </div>
        <p class="caption">Faculty portraits: <a class="ulink" href="https://www.iimb.ac.in/faculty-list-area-wise" target="_blank" rel="noopener">IIM Bangalore</a></p>
      </header>`;
    const steps = sec("jf-pos", `<p class="jg-lede jf-intro" data-intro>${esc(F.lede.replace(/:$/, "."))}</p>${h2("Three levels of appointment")}
      <ol class="jf-climb">${F.levels.map(([t, d], i) => `<li class="jf-rung" style="--i:${i}" data-fade><span class="jf-rung-n" aria-hidden="true">${pad(i + 1)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>
      <p class="jf-all" data-fade>${esc(F.all)}</p>`);
    const ten = sec("jf-ten", `<div class="wrap jf-ten-head">${h2("Ten Reasons to make IIM Bangalore your career destination")}
        <div class="jf-ten-ctl"><span class="num" data-ten-n>01 / 10</span><button type="button" class="jf-arw" data-ten="-1" aria-label="Previous reason">${icon("chev-l")}</button><button type="button" class="jf-arw" data-ten="1" aria-label="Next reason">${icon("chev-r")}</button></div></div>
      <ol class="jf-rail" data-ten-rail tabindex="0" aria-label="Ten reasons">${F.reasons.map((r, i) => `<li class="jf-card"><figure><img src="assets/img/join/reason-${i + 1}.jpg" alt="" loading="lazy" decoding="async"><span class="jf-card-n" aria-hidden="true">${pad(i + 1)}</span></figure><p>${esc(r)}</p></li>`).join("")}</ol>
      <p class="wrap jf-ten-src">Photographs and text from the IIMB faculty flipbook. ${ext(F.flipbook, "View Flipbook", "ulink")}</p>`, "Ten reasons", false);
    const opp = sec("jf-opp", `<div class="jf-opp-bg">${J.img("amphitheatre", { sizes: "100vw", alt: "" })}</div>
      <div class="wrap jf-opp-in"><article class="jf-opp-card">${h2("Opportunities for Faculty at IIM Bangalore")}${F.opp.map((p) => `<p>${esc(p)}</p>`).join("")}</article>
        <figure class="jf-film2"><div class="jf-vid"><button type="button" class="jf-vid-b" data-yt="${esc(F.video)}" aria-label="Play the film: Opportunities for Faculty at IIM Bangalore"><img src="https://i.ytimg.com/vi/${esc(F.video)}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(F.video)}/hqdefault.jpg'"><span class="jf-vid-p">${icon("play")}</span></button></div>
          <figcaption><span class="jf-film-k">Watch</span>Opportunities for Faculty at IIM Bangalore</figcaption></figure></div>`, "Opportunities", false);
    const apply = sec("jf-apply", `<div class="jf-apply-in">
        <div class="jf-apply-l">${h2("Interested candidates may please apply online")}
          <p class="jf-apply-b">${btn(F.apply, "Apply online")}</p>
          <p class="jf-q">${esc(F.emailNote.split(":")[0])}:</p><p class="jf-q-m">${icon("mail")} ${mail(F.email)}</p><p class="jf-q-who">Dean Faculty, IIM Bangalore</p></div>
        <div class="jf-apply-r"><p class="jf-pack-h">Application should include</p>
          <ol class="jf-dossier">${F.pack.map((x, i) => `<li data-fade><span class="jf-dn num" aria-hidden="true">${i + 1}</span><span>${esc(x[0].toUpperCase() + x.slice(1))}</span></li>`).join("")}</ol></div>
      </div>
      <p class="jf-equity">${esc(F.equity)}</p>
      ${srcLine(`From ${ext(F.src, "Faculty Recruitments", "ulink")} on iimb.ac.in and its flipbook, read ${esc(D.read)}.`)}`, "How to apply");
    return hero + steps + ten + opp + apply;
  }
  function facultyWire() {
    const rail = $("[data-ten-rail]"), cards = $$(".jf-card", rail), n = $("[data-ten-n]");
    const at = () => { const x = rail.scrollLeft; let k = 0; cards.forEach((c, i) => { if (c.offsetLeft - rail.offsetLeft <= x + 10) k = i; }); return k; };
    const go = (i) => { const c = cards[Math.max(0, Math.min(cards.length - 1, i))]; rail.scrollTo({ left: c.offsetLeft - rail.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
    $$("[data-ten]").forEach((b) => b.addEventListener("click", () => go(at() + +b.dataset.ten)));
    rail.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(at() + (e.key === "ArrowRight" ? 1 : -1)); } });
    let raf = 0;
    rail.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; const k = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4 ? cards.length - 1 : at(); n.textContent = `${pad(k + 1)} / ${pad(cards.length)}`; }); }, { passive: true });
    J.dragRail && J.dragRail(rail);
    const v = $(".jf-vid-b");
    v && v.addEventListener("click", () => { v.parentElement.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(v.dataset.yt)}?autoplay=1" title="IIM Bangalore faculty film" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; });
  }

  /* ================================================================ Job Opportunities */
  function jobs() {
    const B = D.jobs, total = B.areas.reduce((n, a) => n + a.posts.length, 0);
    const hero = `<header class="jj-hero" data-keep-bg><div class="wrap">
        <div class="jj-hero-top">${kicker}<h1 class="jg-title" data-split>Job Opportunities</h1><p class="jg-lede" data-intro>${esc(B.lede.replace(/ in the below mentioned Areas:$/, "."))}</p></div>
        <ol class="jj-path" data-intro>
          <li class="jj-step"><span class="jj-step-n num">1</span><h2>Choose a position</h2><p class="jj-step-k"><b class="num">${total}</b> open positions on iimb.ac.in, ${esc(D.read)}</p>
            <ul class="jj-drawers">${B.areas.map((a) => `<li><a href="#jj-${a.id}"><b class="num">${a.posts.length}</b><span>${esc(a.t)}</span>${icon("arrow")}</a></li>`).join("")}</ul></li>
          <li class="jj-step"><span class="jj-step-n num">2</span><h2>Apply on the careers portal</h2><p>${esc(B.portalLine.replace(/ in the link below:$/, "."))}</p>${btn(B.portal, "Open the careers portal")}</li>
          <li class="jj-step"><span class="jj-step-n num">3</span><h2>Need help?</h2><p>If you face any issue, please reach out to:</p><p class="jj-m">${icon("mail")} ${mail(B.help)}</p><p>If you have trouble accessing this page, please write to:</p><p class="jj-m">${icon("mail")} ${mail(B.it)}</p></li>
        </ol>
      </div></header>`;
    const board = sec("jj-board", `<div class="jj-cols" aria-hidden="true"><span>Posted</span><span>Position</span><span></span></div>
      ${B.areas.map((a) => `<section class="jj-area" aria-labelledby="jj-${a.id}"><h2 class="jj-area-h" id="jj-${a.id}">${ext(a.src, esc(a.t), "")}</h2>
        ${a.posts.length ? `<ul class="jj-rows">${a.posts.map((p) => `<li class="jj-row"><span class="jj-when num">${esc(p.d)}</span><h3 class="jj-what">${esc(p.t)}</h3><span class="jj-act">${ext(p.jd, `<span>Job description</span>${icon("arrow-up")}`, "jj-jd")}${ext(p.apply, `<span>Apply</span>${icon("arrow-up")}`, "jj-go")}</span></li>`).join("")}</ul>`
          : `<p class="jj-row jj-none"><span class="jj-when">—</span><span>No positions listed at present.</span></p>`}</section>`).join("")}`, "Open positions");
    const help = sec("jj-help", `<div class="jj-policy"><h2 class="jg-h2">Reservation policy</h2><div class="jj-policy-l">${B.equity.map((x, i) => `<p data-fade><span class="num">${pad(i + 1)}</span>${esc(x)}</p>`).join("")}</div></div>
      ${srcLine(`From ${ext(B.src, "Job Opportunities", "ulink")} and its ${B.areas.map((a) => ext(a.src, esc(a.t), "ulink")).join(", ")} pages on iimb.ac.in, read ${esc(D.read)}.`)}`, "How to apply");
    return hero + board + help;
  }

  /* ================================================================ For Recruiters */
  const MON = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  /* the placement year runs September 2026 to May 2027: month → column 0..8 */
  const col = (m) => (m >= 8 ? m - 8 : m + 4);
  const span = (txt) => {
    const t = txt.toLowerCase(), ms = MON.map((m, i) => [t.indexOf(m), i]).filter((x) => x[0] >= 0).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const days = (t.match(/(\d{1,2})(st|nd|rd|th)/g) || []).map((d) => parseInt(d, 10));
    if (!ms.length) return null;
    if (days.length === 2 && ms.length === 1) return [col(ms[0]) + (days[0] - 1) / 31, col(ms[0]) + days[1] / 31];
    return [col(ms[0]), col(ms[ms.length - 1]) + 1];
  };
  /* every calendar row as real dates: month columns 0..8 are September 2026 .. May 2027 */
  const calEvents = (R) => R.cal.flatMap((c) => c.rows.map(([t, w]) => {
    const sp = span(w); if (!sp) return null;
    const dd = (w.match(/(\d{1,2})(st|nd|rd|th)/g) || []).map((x) => parseInt(x, 10)), exact = dd.length === 2;
    const m0 = Math.floor(sp[0]), eM = Math.ceil(sp[1]) - 1, yr = (m) => (m <= 3 ? 2026 : 2027);
    const a = exact ? new Date(yr(m0), (m0 + 8) % 12, dd[0]) : new Date(yr(m0), (m0 + 8) % 12, 1);
    const b = exact ? new Date(yr(m0), (m0 + 8) % 12, dd[1]) : new Date(yr(eM), (eM + 8) % 12 + 1, 0);
    return { g: c.h, t, w, a, b, m0, m1: eM, exact };
  }).filter(Boolean));
  function recruiters() {
    const R = D.recruiters;
    const EV = calEvents(R), now = new Date(), day = 864e5;
    const next = EV.filter((e) => e.a > now).sort((x, y) => x.a - y.a)[0];
    const fig = (n) => (n.t.match(/\d+%/) || n.t.match(/(\d+\+?) offers/) || n.t.match(/(\d+) students/) || [""]).slice(-1)[0];
    const hero = `<header class="jr-hero" data-keep-bg><div class="wrap jr-hero-in">
        <div class="jr-hero-tx">${kicker}<h1 class="jg-title" data-split>For Recruiters</h1><p class="jg-lede" data-intro>From the Career Development Services Chair's Desk: placements, reports and the people to contact.</p>
          ${next ? `<a class="jr-next" href="#jr-cal" data-intro><span class="jr-next-n"><b class="num">${Math.ceil((next.a - now) / day)}</b><span>days</span></span><span class="jr-next-t"><span class="jr-tag">Next on the Placement Calendar 2026-27</span><b>${esc(next.t)}</b><span>${esc(next.g)}, ${esc(next.w)}</span></span></a>` : ""}</div>
        <div class="jr-mosaic-w"><p class="jr-mosaic-h">Placement in the News</p>
          <ul class="jr-mosaic">${R.news.map((n, i) => `<li style="--i:${i}">${ext(n.u, `${n.img ? `<img src="${esc(n.img)}" alt="" fetchpriority="${i < 2 ? "high" : "auto"}">` : ""}<span class="jr-mo-l"><b class="num">${esc(fig(n))}</b><span>${esc(n.t)}</span></span>`, "jr-mo")}</li>`).join("")}</ul></div>
      </div></header>`;
    const msg = sec("jr-msg", `<div class="jr-msg-in">
        <figure class="jr-chair"><img src="${esc(R.chair.img)}" alt="${esc(R.chair.name)}" loading="lazy"></figure>
        <div class="jr-letter">${h2("Message from the Chairperson")}${R.chair.paras.map((p) => `<p>${esc(p)}</p>`).join("")}
          <p class="jr-sign"><b>${esc(R.chair.name)}</b><span>${esc(R.chair.role)}</span></p></div>
      </div>`);
    const MON9 = ["September", "October", "November", "December", "January", "February", "March", "April", "May"];
    const nowM = now.getFullYear() === 2026 ? now.getMonth() - 8 : now.getFullYear() === 2027 ? now.getMonth() + 4 : -1;
    const grp = (g) => (R.cal.findIndex((c) => c.h === g) ? "is-b" : "is-a");
    const cal = sec("jr-cal\" id=\"jr-cal", `<div class="jr-cal-head">${h2("Placement Calendar 2026-27")}
        <ul class="jr-key" aria-label="Programmes">${R.cal.map((c) => `<li class="${grp(c.h)}"><i aria-hidden="true"></i>${esc(c.h)}</li>`).join("")}</ul></div>
      <ol class="jr-months">${MON9.map((m, i) => { const L = EV.filter((e) => e.m0 <= i && i <= e.m1); const st = i === nowM ? " is-now" : i < nowM ? " is-past" : "";
        return `<li class="jr-month${st}${L.length ? "" : " is-empty"}"><p class="jr-mh"><b>${m}</b><span class="num">${i <= 3 ? 2026 : 2027}</span>${i === nowM ? `<em>Now</em>` : ""}</p>
          ${L.length ? `<ul class="jr-ev">${L.map((e) => `<li class="${grp(e.g)}${e.exact ? " is-exact" : ""}"><span class="jr-ev-g">${esc(e.g)}</span><b>${esc(e.t)}</b><span class="jr-ev-w">${e.m0 === i ? esc(e.w) : `continues from ${MON9[e.m0]}`}</span></li>`).join("")}</ul>` : `<p class="jr-ev-none">No placement events listed</p>`}</li>`; }).join("")}</ol>
      <div class="jr-notes">${R.notes.map((n) => `<div class="jr-note"><h3>${esc(n.k)}</h3><p>${esc(n.t)}</p></div>`).join("")}</div>`);
    const shelf = sec("jr-shelf", `${h2("Placement Reports")}
      <div class="jr-sh-tabs" role="tablist" aria-label="Placement reports">${R.reports.map((g, i) => `<button type="button" role="tab" id="jr-t${i}" aria-selected="${i === 0}" aria-controls="jr-p${i}">${esc(g.h)}</button>`).join("")}</div>
      ${R.reports.map((g, i) => `<ul class="jr-books" id="jr-p${i}" role="tabpanel" aria-labelledby="jr-t${i}"${i ? " hidden" : ""}>${g.items.map(([t, u], k) => { const y = (t.match(/\d{4}(-\d{2})?/) || [""])[0]; return `<li style="--k:${k % 4};--h:${[0, 2, 1, 3][k % 4]}">${ext(u, `<span class="jr-bk-t">${esc(y ? t.replace(y, "").replace(/\s{2,}/g, " ").trim() : t)}</span><b class="jr-bk-y num">${esc(y)}</b>`, "jr-bk")}</li>`; }).join("")}</ul>`).join("")}
      ${ext(R.past, `<span class="jr-past-t">List of Past Recruiters</span><span class="jr-past-go">View the PDF ${icon("arrow-up")}</span>`, "jr-past")}`);
    const faq = sec("jr-faq", `${h2("FAQs")}
      <div class="jr-faq-in">
        <ol class="jr-faq-ix" role="tablist" aria-orientation="vertical" aria-label="FAQ topics">${R.faqs.map((f, i) => `<li><button type="button" role="tab" id="jr-q${i}" aria-selected="${i === 0}" aria-controls="jr-a${i}"><span class="num">${pad(i + 1)}</span><span>${esc(f.h)}</span></button></li>`).join("")}</ol>
        <div class="jr-faq-rd">${R.faqs.map((f, i) => `<article class="jr-faq-a" id="jr-a${i}" role="tabpanel" aria-labelledby="jr-q${i}" tabindex="0"${i ? " hidden" : ""}><h3>${esc(f.h)}</h3><div class="jr-f-b">${f.html}</div></article>`).join("")}</div>
      </div>`);
    const staff = R.contacts.filter((c) => !/Representatives/.test(c.g));
    const reps = [...new Set(R.contacts.filter((c) => /Representatives/.test(c.g)).map((c) => c.g))];
    const ini = (n) => n.replace(/^Professor\s+/, "").split("\n")[0].split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
    const ct = sec("jr-ct", `${h2("Contact Us")}
      <ul class="jr-cards">${staff.map((c) => `<li class="jr-card"><span class="jr-mono" aria-hidden="true">${esc(ini(c.name))}</span><p class="jr-role">${esc(c.role)}</p><p class="jr-name">${c.name.split("\n").map(esc).join("<br>")}</p>${c.phone ? `<p class="jr-ph num">${esc(c.phone)}</p>` : ""}<p class="jr-em">${mail(c.email)}</p></li>`).join("")}</ul>
      <div class="jr-reps">${reps.map((g) => { const L = R.contacts.filter((c) => c.g === g), grp = L.find((c) => c.role === "Group email"); return `<div class="jr-rep"><h3>${esc(g)}</h3>${grp ? `<p class="jr-rep-m">${icon("mail")} ${mail(grp.email)}</p>` : ""}<table><thead><tr><th scope="col">Name</th><th scope="col">Phone</th><th scope="col">Email</th></tr></thead><tbody>${L.filter((c) => c !== grp).map((c) => `<tr><td>${esc(c.name)}</td><td class="num">${esc(c.phone)}</td><td>${mail(c.email)}</td></tr>`).join("")}</tbody></table></div>`; }).join("")}</div>
      ${srcLine(`From ${ext(R.src, "Recruiters", "ulink")} on iimb.ac.in, read ${esc(D.read)}.`)}`);
    return hero + msg + cal + shelf + faq + ct;
  }
  const tabs = (sel, panels) => {
    const T = $$(sel);
    const pick = (i, focus) => { T.forEach((b, k) => b.setAttribute("aria-selected", String(k === i))); $$(panels).forEach((p, k) => (p.hidden = k !== i)); if (focus) T[i].focus(); };
    T.forEach((b, i) => {
      b.addEventListener("click", () => pick(i));
      b.addEventListener("keydown", (e) => { const n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); pick((i + n + T.length) % T.length, true); });
    });
    return pick;
  };
  function recruitersWire() {
    tabs(".jr-sh-tabs [role=tab]", ".jr-books");
    const pick = tabs(".jr-faq-ix [role=tab]", ".jr-faq-a");
    $$(".jr-faq-ix [role=tab]").forEach((b, i) => b.addEventListener("click", () => { pick(i); if (matchMedia("(max-width: 899px)").matches) J.scrollTo ? J.scrollTo("#jr-a" + i) : $("#jr-a" + i).scrollIntoView(); }));
    $$(".jr-f-b a[href]").forEach((a) => { if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; } a.classList.add("ulink"); });
  }

  /* ================================================================ Alumni */
  function alumni() {
    const A = D.alumni;
    const linked = new Set(["https://iimbaa.com/page/Distinguished-Alumni-456", "https://iimbaa.com/events", "https://iimbaa.com/galleries", "https://iimbaa.com/page/about_iimbaa-539"]);
    const newsU = new Set(A.news.map((x) => x[2]));
    const ring = A.daa.slice(0, 16).map(([n, , , k], i, L) => {
      const a = (i / L.length) * Math.PI * 2 - Math.PI / 2 + (i % 2 ? 0.12 : -0.08), r = i % 3 === 0 ? 1 : i % 3 === 1 ? 0.86 : 0.94;
      return { k, n, x: 50 + Math.cos(a) * 45 * r, y: 50 + Math.sin(a) * 42 * r, s: [92, 64, 78][i % 3] };
    });
    const threads = ring.map((p, i) => { const q = ring[(i + 1) % ring.length], o = ring[(i + 5) % ring.length]; return `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>${i % 2 ? "" : `<line class="far" x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${o.x.toFixed(1)}" y2="${o.y.toFixed(1)}"/>`}`; }).join("");
    const hero = `<header class="ja-hero" data-keep-bg><div class="wrap">
        <div class="ja-net">
          <svg class="ja-threads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${threads}</svg>
          <ul class="ja-nodes" aria-hidden="true">${ring.map((p, i) => `<li style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%;--s:${p.s}px;--d:${(i * 0.06).toFixed(2)}s"><img src="${aaImg(p.k, 200)}" alt="" decoding="async"></li>`).join("")}</ul>
          <div class="ja-hero-in">${kicker}<h1 class="jg-title" data-split>Alumni</h1><p class="jg-lede" data-intro>The IIM Bangalore Alumni Association (IIMBAA).</p></div>
        </div>
        <dl class="ja-stats">${A.stats.map(([v, l, d]) => `<div><dt class="num">${esc(v)}</dt><dd><b>${esc(l)}</b><span>${esc(d)}</span></dd></div>`).join("")}</dl>
      </div></header>`;
    const motto = A.motto.replace(/!$/, "").split(/,\s*/);
    const vision = sec("ja-vis", `<p class="ja-vis-k">Our vision statement</p><blockquote class="ja-vis-q" data-fade>${esc(A.vision)}</blockquote>
      <p class="ja-motto" aria-label="${esc(A.motto)}">${motto.map((w, i) => `<span style="--i:${i}" data-fade>${esc(w)}${i === motto.length - 1 ? "!" : ","}</span>`).join("")}</p>`, "Vision");
    const about = sec("ja-about", `<div class="ja-about-in">${h2("About IIMBAA")}<div class="ja-about-tx">${A.about.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>`);
    const years = [...new Set(A.daa.map((x) => x[1]))];
    const daa = sec("ja-daa", `<div class="ja-daa-head">${h2("Distinguished Alumni Awardees")}${ext("https://iimbaa.com/page/Distinguished-Alumni-456", `<span>On iimbaa.com</span>${icon("arrow-up")}`, "arrow-link")}</div>
      <ol class="ja-years">${years.map((y) => { const L = A.daa.filter((x) => x[1] === y); return `<li class="ja-yr"><h3 class="ja-yr-h num">${esc(y || "—")}</h3><ul class="ja-faces">${L.map(([n, , d, k]) => `<li><span class="ja-face"><img src="${aaImg(k, 320)}" alt="" loading="lazy" decoding="async"></span><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join("")}</ul></li>`; }).join("")}</ol>`);
    const mon = (s) => { const m = s.match(/^(\w{3}) (\d{2}), (\d{4})/); return m ? { d: m[2], m: m[1], y: m[3] } : null; };
    const events = sec("ja-ev", `<div class="ja-daa-head">${h2("Upcoming events")}${ext("https://iimbaa.com/events", `<span>All events</span>${icon("arrow-up")}`, "arrow-link")}</div>
      <ul class="ja-tix">${A.events.map(([t, w, u]) => { const m = mon(w); return `<li>${ext(u, `<span class="ja-tix-d">${m ? `<b class="num">${m.d}</b><span>${m.m} ${m.y}</span>` : ""}</span><span class="ja-tix-b"><span class="ja-tix-t">${esc(t)}</span><span class="ja-tix-w">${esc(w)}</span></span>`, "ja-tick")}</li>`; }).join("")}</ul>`);
    const feed = (h, L) => `<div class="ja-feed"><h3>${esc(h)}</h3><ul>${L.map(([d, t, u]) => `<li>${ext(u, `<span class="ja-fd num">${esc(d)}</span><span class="ja-ft">${esc(t)}</span>`)}</li>`).join("")}</ul></div>`;
    const news = sec("ja-news", `<div class="ja-feeds">${feed("Alumni in news", A.news)}${feed("L-Square digest", A.lsquare.filter((x) => !newsU.has(x[2])))}</div>`, "News");
    const gal = sec("ja-gal", `<div class="ja-daa-head">${h2("Event galleries")}${ext("https://iimbaa.com/galleries", `<span>All galleries</span>${icon("arrow-up")}`, "arrow-link")}</div>
      <ul class="ja-prints">${A.gallery.map(([t, n, u, k], i) => `<li style="--r:${[-2.5, 1.5, -1][i % 3]}deg">${ext(u, `<span class="ja-pr-img"><img src="${aaImg(k, 800)}" alt="" loading="lazy"></span><span class="ja-pr-t">${esc(t)}</span><span class="ja-pr-n">${esc(n)}</span>`, "ja-print")}</li>`).join("")}</ul>`);
    const menu = A.menu.map(([h, L]) => [h, L.filter(([, u]) => !linked.has(u))]).filter(([, L]) => L.length);
    const con = sec("ja-con", `${h2("Stay connected")}<p class="ja-groups">Interest groups include ${A.groups.map(esc).join(", ")}.</p>
      <div class="ja-menu">${menu.map(([h, L]) => `<div class="ja-mcol"><h3>${esc(h)}</h3><ul>${L.map(([t, u]) => `<li>${ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`)}</li>`).join("")}</ul></div>`).join("")}</div>
      ${srcLine(`From the ${ext(A.src, "IIM Bangalore Alumni Association", "ulink")} (iimbaa.com, the Alumni link on iimb.ac.in), read ${esc(D.read)}; photographs from iimbaa.com.`)}`);
    return hero + vision + about + daa + events + news + gal + con;
  }

  /* ================================================================ Landing: a glimpse of each page */
  function home() {
    const F = D.faculty, B = D.jobs, R = D.recruiters, A = D.alumni;
    const total = B.areas.reduce((n, a) => n + a.posts.length, 0);
    const latest = B.areas.flatMap((a) => a.posts.map((x) => ({ ...x, area: a.t })))[0];
    const EV = calEvents(R), now = new Date(), next = EV.filter((e) => e.a > now).sort((x, y) => x.a - y.a)[0];
    const fig = (n) => (n.t.match(/\d+%/) || n.t.match(/(\d+\+?) offers/) || n.t.match(/(\d+) students/) || [""]).slice(-1)[0];
    const more = (id, t) => `<a class="jh-go" href="join.html?id=${id}"><span>${esc(t)}</span>${icon("arrow")}</a>`;
    const pic = {
      faculty: `<img src="assets/img/join/reason-2.jpg" alt="">`,
      jobs: J.img("main-block", { lazy: false, sizes: "(min-width: 1000px) 26vw, 50vw", alt: "" }),
      recruiters: R.news[0] && R.news[0].img ? `<img src="${esc(R.news[0].img)}" alt="">` : "",
      alumni: A.gallery[0] ? `<img src="${aaImg(A.gallery[0][3], 800)}" alt="">` : `<img src="${aaImg(A.daa[0][3], 800)}" alt="">`,
    };
    const hero = `<header class="jh-hero jh-desk" data-keep-bg><div class="wrap jh-desk-in">
        <div class="jh-desk-tx">
          <h1 class="jh-desk-t" data-split>Join &amp; Grow <span>@ IIMB</span></h1>
          <p class="jg-lede" data-intro>Careers at IIMB, hiring IIMB graduates, and the IIMB Alumni Association.</p>
        </div>
        <ul class="jh-prints" aria-hidden="true">${PAGES.map((x, i) => `<li class="jh-pr jh-pr-${i}" data-pic="${i}" style="--i:${i}"><a href="join.html?id=${x.id}" tabindex="-1"><span class="jh-pr-img">${pic[x.id]}</span><span class="jh-pr-cap"><span class="num">${pad(i + 1)}</span>${esc(x.t)}</span></a></li>`).join("")}</ul>
      </div></header>`;
    const g1 = sec("jh-g jh-fac\" id=\"jh-faculty", `<div class="jh-row">
        <div class="jh-tx"><p class="jh-k"><span class="num">01</span>Work at IIMB</p><h2 class="jg-h2">Faculty Recruitments</h2><p>${esc(F.lede.replace(/:$/, "."))}</p>
          <ul class="jh-chips">${F.levels.map(([t]) => `<li>${esc(t)}</li>`).join("")}</ul>${more("faculty", "Faculty Recruitments")}</div>
        <ul class="jh-reasons">${F.reasons.slice(0, 3).map((r, i) => `<li data-fade style="--i:${i}"><img src="assets/img/join/reason-${i + 1}.jpg" alt="" loading="lazy"><p><span class="num">${pad(i + 1)}</span>${esc(r)}</p></li>`).join("")}</ul>
      </div>`, "Faculty Recruitments");
    const g2 = sec("jh-g jh-job\" id=\"jh-jobs", `<div class="jh-row jh-flip">
        <div class="jh-tx"><p class="jh-k"><span class="num">02</span>Work at IIMB</p><h2 class="jg-h2">Job Opportunities</h2><p>${esc(B.lede.replace(/ in the below mentioned Areas:$/, "."))}</p>${more("jobs", "Job Opportunities")}</div>
        <div class="jh-jobs"><p class="jh-big"><b class="num">${total}</b><span>open positions on iimb.ac.in, ${esc(D.read)}</span></p>
          <ul>${B.areas.map((a) => `<li><b class="num">${a.posts.length}</b>${esc(a.t)}</li>`).join("")}</ul>
          ${latest ? `<p class="jh-latest"><span>Latest: ${esc(latest.d)}</span>${esc(latest.t)}</p>` : ""}</div>
      </div>`, "Job Opportunities");
    const g3 = sec("jh-g jh-rec\" id=\"jh-recruiters", `<div class="jh-row">
        <div class="jh-tx"><p class="jh-k"><span class="num">03</span>Hire and connect</p><h2 class="jg-h2">For Recruiters</h2><p>From the Career Development Services Chair's Desk: placements, reports and the people to contact.</p>
          ${next ? `<p class="jh-next"><span>Next on the Placement Calendar 2026-27</span><b>${esc(next.t)}</b>${esc(next.g)}, ${esc(next.w)}</p>` : ""}${more("recruiters", "For Recruiters")}</div>
        <ul class="jh-figs">${R.news.map((n) => `<li data-fade><b class="num">${esc(fig(n))}</b><span>${esc(n.t)}</span></li>`).join("")}</ul>
      </div>`, "For Recruiters");
    const g4 = sec("jh-g jh-alu\" id=\"jh-alumni", `<div class="jh-row jh-flip">
        <div class="jh-tx"><p class="jh-k"><span class="num">04</span>Hire and connect</p><h2 class="jg-h2">Alumni</h2><p>The IIM Bangalore Alumni Association (IIMBAA).</p>
          <dl class="jh-stats">${A.stats.map(([v, l]) => `<div><dt class="num">${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>${more("alumni", "Alumni")}</div>
        <ul class="jh-faces" aria-hidden="true">${A.daa.slice(0, 9).map(([, , , k], i) => `<li style="--i:${i}"><img src="${aaImg(k, 240)}" alt="" loading="lazy" decoding="async"></li>`).join("")}</ul>
      </div>`, "Alumni");
    return hero + g1 + g2 + g3 + g4;
  }

  /* ================================================================ the tag: docked at the middle of the right edge on every Join page */
  function tag() {
    const at = PAGES.indexOf(P);
    const secs = at < 0 ? [] : $$("[data-jg] > section").map((el, i) => { const h = $("h2", el); const t = (h ? h.textContent : el.getAttribute("aria-label") || "").trim(); if (!el.id) el.id = "jg-s" + i; return t ? { el, t } : null; }).filter(Boolean);
    const nav = document.createElement("nav");
    nav.className = "jg-dock"; nav.setAttribute("aria-label", "Join & Grow @ IIMB");
    nav.innerHTML = `<button class="jg-dock-btn" type="button" aria-expanded="false" aria-controls="jg-dock-panel">
        <span class="jg-dock-dot" aria-hidden="true"></span>
        <span class="jg-dock-lab"><span class="jg-dock-k">${at < 0 ? "All four pages" : "Join &amp; Grow @ IIMB"}</span><span class="jg-dock-cur">${esc(at < 0 ? "Join & Grow @ IIMB" : P.t)}</span></span>
        <span class="jg-dock-n num">${at < 0 ? "" : `${at + 1}/${PAGES.length}`}</span>
        <i class="jg-dock-prog" aria-hidden="true"><i data-dock-prog></i></i></button>
      <div class="jg-dock-panel" id="jg-dock-panel" data-lenis-prevent tabindex="-1" hidden>
        <a class="jg-dock-home${at < 0 ? " on" : ""}" href="join.html"${at < 0 ? ' aria-current="page"' : ""}>Join &amp; Grow @ IIMB</a>
        <p class="jg-dock-h">Pages</p>
        <ol class="jg-dock-pages">${PAGES.map((x, i) => `<li style="--i:${i}"><a href="join.html?id=${x.id}"${i === at ? ' class="on" aria-current="page"' : ""}><span class="num">${pad(i + 1)}</span><span>${esc(x.t)}<em>${esc(x.k)}</em></span></a></li>`).join("")}</ol>
        ${secs.length ? `<p class="jg-dock-h">On this page</p><ol class="jg-dock-secs">${secs.map((x, i) => `<li style="--i:${i + PAGES.length}"><a href="#${x.el.id}">${esc(x.t)}</a></li>`).join("")}</ol>` : ""}
      </div>`;
    document.body.appendChild(nav);
    const b = $(".jg-dock-btn", nav), panel = $(".jg-dock-panel", nav);
    const set = (open) => { panel.hidden = !open; b.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); };
    b.addEventListener("click", () => set(panel.hidden));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); b.focus(); } });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target)) set(false); });
    $$(".jg-dock-secs a", nav).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); set(false); J.scrollTo ? J.scrollTo(a.getAttribute("href")) : $(a.getAttribute("href")).scrollIntoView(); }));
    /* the panel scrolls on its own; the page behind does not move while the pointer or finger is inside it */
    const stuck = (dy) => panel.scrollHeight <= panel.clientHeight + 1 || (dy < 0 && panel.scrollTop <= 0) || (dy > 0 && panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1);
    panel.addEventListener("wheel", (e) => { e.stopPropagation(); if (stuck(e.deltaY)) e.preventDefault(); }, { passive: false });
    let ty = 0;
    panel.addEventListener("touchstart", (e) => { ty = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener("touchmove", (e) => { const dy = ty - e.touches[0].clientY; e.stopPropagation(); if (stuck(dy)) e.preventDefault(); }, { passive: false });
    const links = $$(".jg-dock-secs a", nav);
    let raf = 0;
    const tick = () => { raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      $("[data-dock-prog]", nav).style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
      let k = -1; secs.forEach((x, i) => { if (x.el.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
      links.forEach((a, i) => a.classList.toggle("on", i === k)); };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener("resize", tick); tick();
    requestAnimationFrame(() => nav.classList.add("in"));
  }

  function homeWire() {
    /* pointing at a page name lifts its photograph on the desk, and the other way round */
    const prints = $$(".jh-pr"), links = $$(".jh-dl");
    const lift = (k) => { prints.forEach((p) => p.classList.toggle("up", p.dataset.pic === k)); links.forEach((l) => l.classList.toggle("up", l.dataset.pic === k)); $(".jh-prints").classList.toggle("has-up", k != null); };
    [...prints, ...links].forEach((el) => {
      el.addEventListener("pointerenter", () => lift(el.dataset.pic));
      el.addEventListener("pointerleave", () => lift(null));
      el.addEventListener("focusin", () => lift(el.dataset.pic));
      el.addEventListener("focusout", () => lift(null));
    });
  }

  const BUILD = { home: [home, homeWire], faculty: [faculty, facultyWire], jobs: [jobs], recruiters: [recruiters, recruitersWire], alumni: [alumni] };
  function render() {
    document.body.classList.add("jg-page", "jg-" + P.id);
    document.title = P === HOME ? "Join & Grow @ IIMB — IIM Bangalore" : `${P.t} — Join & Grow @ IIMB — IIM Bangalore`;
    const [build, wire] = BUILD[P.id];
    $("[data-jg]").innerHTML = build();
    wire && wire();
    tag();
  }
  J.page(render);
})();
