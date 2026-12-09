/* Join & Grow @ IIMB — 9 Dec 2026. Four pages, each laid out for what it holds (join.html?id=…):
   faculty    Faculty Recruitments: the three positions as a rising staircase, how to apply, the opportunities, and the
              ten reasons from the official flipbook (a list that turns the slides)
   jobs       Job Opportunities: a job board by area, every open position with its date, job description and apply link
   recruiters For Recruiters: the CDS chairperson's message, the placement calendar as timelines, placement news, the
              report library, the FAQs and the CDS contacts
   alumni     Alumni: the IIM Bangalore Alumni Association (iimbaa.com): its figures, purpose, the Distinguished Alumni
              Awardees by year, events, news, galleries and ways to connect
   All text from iimb.ac.in and iimbaa.com (data/join.js, tools/join_data.py). */
(() => {
  const { I, $, $$, esc, icon } = J;
  const D = I.join;
  const PAGES = [
    { id: "faculty", t: "Faculty Recruitments", k: "Work at IIMB", photo: "columns" },
    { id: "jobs", t: "Job Opportunities", k: "Work at IIMB", photo: "corridor" },
    { id: "recruiters", t: "For Recruiters", k: "Hire and connect", photo: "hr-recruiters" },
    { id: "alumni", t: "Alumni", k: "Hire and connect", photo: null },
  ];
  const id = new URLSearchParams(location.search).get("id");
  const P = PAGES.find((p) => p.id === id) || PAGES[0];
  const AA = "https://d1h684srpghjti.cloudfront.net/assets/images/gallary_photos/";
  const aaImg = (k, w) => `${AA}${k}.jpg?w=${w}&format=webp`;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const mail = (m) => `<a class="ulink" href="mailto:${esc(m)}" data-keep>${esc(m)}</a>`;
  const src = (html) => `<p class="src jg-src">${html}</p>`;
  const sec = (cls, inner, label) => `<section class="section jg-sec ${cls}" data-keep-bg${label ? ` aria-label="${esc(label)}"` : ""}><div class="wrap">${inner}</div></section>`;
  const head = (k, h, dek = "") => `<header class="jg-head"><p class="jg-eyebrow" data-fade>${esc(k)}</p><h2 class="h1" data-split>${esc(h)}</h2>${dek ? `<p class="dek jg-dek" data-fade>${dek}</p>` : ""}</header>`;
  const btn = (u, t, cls = "") => `<a class="btn ${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep><span>${esc(t)}</span>${icon("arrow-up")}</a>`;

  /* ---------------------------------------------------------------- Faculty Recruitments */
  function faculty() {
    const F = D.faculty;
    const stairs = sec("jf-pos", `${head("Positions", "Faculty positions in all Areas, at three levels")}
      <ol class="jf-stairs" data-stagger>${F.levels.map(([t, d], i) => `<li class="jf-step" style="--i:${i}"><span class="jf-step-n num">0${i + 1}</span><h3 class="jf-step-t">${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
      <p class="jf-all" data-fade>${esc(F.all)}</p>`);
    const apply = sec("jf-apply", `<div class="jf-apply-in">
        <div class="jf-apply-l"><p class="jg-eyebrow">How to apply</p><h2 class="h1" data-split>Interested candidates may please apply online</h2>
          <p class="jf-apply-btns">${btn(F.apply, "Apply online", "btn-light")}</p>
          <p class="jf-q">${esc(F.emailNote.split(":")[0])}:</p><p class="jf-q-m">${icon("mail")} ${mail(F.email)}</p><p class="jf-q-who">Dean Faculty, IIM Bangalore</p></div>
        <div class="jf-apply-r"><p class="jf-pack-h">Application should include</p>
          <ol class="jf-pack" data-stagger>${F.pack.map((x) => `<li>${icon("check")}<span>${esc(x[0].toUpperCase() + x.slice(1))}</span></li>`).join("")}</ol></div>
      </div>
      <p class="jf-equity" data-fade>${esc(F.equity)}</p>`, "How to apply");
    const opp = sec("jf-opp", `${head("Opportunities", "Opportunities for Faculty at IIM Bangalore")}
      <div class="jf-opp-in">
        <dl class="jf-figs" data-stagger>${F.figs.map(([v, l]) => `<div><dt class="num">${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>
        <div class="jf-opp-tx">${F.opp.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="jf-vid"><button type="button" class="jf-vid-b" data-yt="${esc(F.video)}" aria-label="Play the IIM Bangalore faculty video"><img src="https://i.ytimg.com/vi/${esc(F.video)}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(F.video)}/hqdefault.jpg'"><span class="jf-vid-p">${icon("play")}</span></button></div>
      </div>`);
    const ten = sec("jf-ten", `${head("Ten reasons", "Ten Reasons to make IIM Bangalore your career destination")}
      <div class="jf-ten-in">
        <ol class="jf-ten-l" role="tablist" aria-label="Ten reasons">${F.reasons.map((r, i) => `<li><button type="button" role="tab" id="jf-r${i}" aria-selected="${i === 0}" aria-controls="jf-slide" data-r="${i}"><span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(r)}</span></button></li>`).join("")}</ol>
        <figure class="jf-slide" id="jf-slide" role="tabpanel" aria-live="polite">${F.reasons.map((r, i) => `<img src="assets/img/join/reason-${i + 1}.jpg" width="698" height="800" alt="${esc(r)}" loading="${i ? "lazy" : "eager"}" class="${i ? "" : "on"}" data-ri="${i}">`).join("")}
          <figcaption><span class="num" data-r-n>01</span> / 10 · from the IIMB flipbook ${ext(F.flipbook, "View Flipbook", "ulink")}</figcaption></figure>
      </div>`);
    return stairs + apply + opp + ten + sec("jg-srcs", src(`Text from ${ext(F.src, "Faculty Recruitments", "ulink")} on iimb.ac.in and its flipbook (read ${esc(D.read)}).`));
  }
  function facultyWire() {
    const pick = (i) => {
      $$(".jf-ten-l [role=tab]").forEach((b, k) => b.setAttribute("aria-selected", String(k === i)));
      $$(".jf-slide img").forEach((im, k) => im.classList.toggle("on", k === i));
      $("[data-r-n]").textContent = String(i + 1).padStart(2, "0");
    };
    $$(".jf-ten-l [role=tab]").forEach((b) => {
      b.addEventListener("click", () => pick(+b.dataset.r));
      b.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover)").matches) pick(+b.dataset.r); });
      b.addEventListener("keydown", (e) => { const i = +b.dataset.r; const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null; if (n == null) return; e.preventDefault(); const j = (n + 10) % 10; pick(j); $(`#jf-r${j}`).focus(); });
    });
    const v = $(".jf-vid-b");
    v && v.addEventListener("click", () => { v.parentElement.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(v.dataset.yt)}?autoplay=1" title="IIM Bangalore faculty video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; });
  }

  /* ---------------------------------------------------------------- Job Opportunities */
  function jobs() {
    const B = D.jobs, total = B.areas.reduce((n, a) => n + a.posts.length, 0);
    const day = (d) => { const [dd, mm, yy] = d.split(" "); return `<span class="jj-date"><b class="num">${esc(dd)}</b><span>${esc(mm.slice(0, 3))}</span><span class="num">${esc(yy)}</span></span>`; };
    const board = `<div class="jj-board">
      <div class="jj-filter" role="group" aria-label="Show positions by area"><button type="button" class="on" data-area="all"><span>All areas</span><b class="num">${total}</b></button>${B.areas.map((a) => `<button type="button" data-area="${a.id}"><span>${esc(a.t)}</span><b class="num">${a.posts.length}</b></button>`).join("")}</div>
      ${B.areas.map((a) => `<section class="jj-area" data-a="${a.id}" aria-labelledby="jj-${a.id}"><h3 class="jj-area-h" id="jj-${a.id}">${esc(a.t)} <span class="num">${a.posts.length}</span></h3>
        ${a.posts.length ? `<ul class="jj-list">${a.posts.map((p) => `<li class="jj-post">${day(p.d)}<div class="jj-post-m"><p class="jj-post-k">${esc(a.t.replace(/ Positions$/, ""))}</p><h4 class="jj-post-t">${esc(p.t)}</h4><p class="jj-post-d">Posted ${esc(p.d)}</p></div>
          <div class="jj-post-a">${ext(p.jd, `<span>Job description</span>${icon("arrow-up")}`, "jj-jd")}${ext(p.apply, `<span>Apply</span>${icon("arrow-up")}`, "btn")}</div></li>`).join("")}</ul>`
          : `<p class="jj-none">No positions are listed on the official ${ext(a.src, esc(a.t), "ulink")} page at present.</p>`}</section>`).join("")}
      </div>`;
    const side = `<aside class="jj-side" aria-label="How to apply">
        <div class="jj-card jj-portal"><p class="jg-eyebrow">How to apply</p><p>${esc(B.portalLine)}</p>${btn(B.portal, "IIMB careers portal", "btn-light")}</div>
        <div class="jj-card"><p class="jj-card-h">Reservation policy</p><ul class="jj-eq">${B.equity.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="jj-card"><p class="jj-card-h">Need help?</p><p>If you face any issue, please reach out to:</p><p class="jj-m">${icon("mail")} ${mail(B.help)}</p><p>If you have trouble accessing this page, please write to:</p><p class="jj-m">${icon("mail")} ${mail(B.it)}</p></div>
      </aside>`;
    return sec("jj-sec", `<div class="jj-in">${board}${side}</div>`, "Open positions")
      + sec("jg-srcs", src(`Positions from ${B.areas.map((a) => ext(a.src, esc(a.t), "ulink")).join(", ")} and ${ext(B.src, "Job Opportunities", "ulink")} on iimb.ac.in (read ${esc(D.read)}).`));
  }
  function jobsWire() {
    $$(".jj-filter button").forEach((b) => b.addEventListener("click", () => {
      $$(".jj-filter button").forEach((x) => x.classList.toggle("on", x === b));
      $$(".jj-area").forEach((s) => (s.hidden = b.dataset.area !== "all" && s.dataset.a !== b.dataset.area));
    }));
  }

  /* ---------------------------------------------------------------- For Recruiters */
  function recruiters() {
    const R = D.recruiters;
    const msg = sec("jr-msg", `<div class="jr-msg-in">
        <figure class="jr-chair"><img src="${esc(R.chair.img)}" alt="${esc(R.chair.name)}" loading="lazy"><figcaption><b>${esc(R.chair.name)}</b><span>${esc(R.chair.role)}</span></figcaption></figure>
        <div class="jr-letter"><p class="jg-eyebrow" data-fade>Message from the Chairperson</p><span class="jr-q" aria-hidden="true">“</span>${R.chair.paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </div>`, "Message from the Chairperson");
    const cal = sec("jr-cal", `${head("Placement Calendar", "Placement Calendar 2026-27")}
      ${R.cal.map((c) => `<div class="jr-line"><h3 class="jr-line-h">${esc(c.h)}</h3><ol class="jr-stops" style="--n:${c.rows.length}" data-stagger>${c.rows.map(([t, w], i) => `<li><span class="jr-dot num">${i + 1}</span><span class="jr-when">${esc(w)}</span><span class="jr-what">${esc(t)}</span></li>`).join("")}</ol></div>`).join("")}
      <div class="jr-notes">${R.notes.map((n) => `<div class="jr-note" data-fade><h3>${esc(n.k)}</h3><p>${esc(n.t)}</p></div>`).join("")}</div>`);
    const [n0, ...ns] = R.news;
    const news = sec("jr-news", `${head("In the news", "Placement in the News")}
      <div class="jr-news-in">
        ${ext(n0.u, `<span class="jr-n-img">${n0.img ? `<img src="${esc(n0.img)}" alt="" loading="lazy">` : ""}</span><span class="jr-n-t">${esc(n0.t)}</span><span class="jr-n-go">Read on iimb.ac.in ${icon("arrow-up")}</span>`, "jr-n jr-n-lead")}
        <div class="jr-news-r">${ns.map((n) => ext(n.u, `<span class="jr-n-img">${n.img ? `<img src="${esc(n.img)}" alt="" loading="lazy">` : ""}</span><span class="jr-n-t">${esc(n.t)}</span>`, "jr-n")).join("")}</div>
      </div>`);
    const lib = sec("jr-lib", `${head("Reports", "Placement Reports")}
      <div class="jr-lib-in">
        <div class="jr-tabs" role="tablist" aria-label="Placement reports">${R.reports.map((g, i) => `<button type="button" role="tab" id="jr-t${i}" aria-selected="${i === 0}" aria-controls="jr-p${i}"><span>${esc(g.h)}</span><b class="num">${g.items.length}</b></button>`).join("")}</div>
        <div class="jr-panels">${R.reports.map((g, i) => `<ul class="jr-docs" id="jr-p${i}" role="tabpanel" aria-labelledby="jr-t${i}"${i ? " hidden" : ""}>${g.items.map(([t, u]) => `<li>${ext(u, `<span class="jr-doc-y num">${esc((t.match(/\d{4}(-\d{2})?(?!.*\d{4})/) || [""])[0])}</span><span class="jr-doc-t">${esc(t)}</span>${icon("arrow-up")}`, "jr-doc")}</li>`).join("")}</ul>`).join("")}</div>
        ${ext(R.past, `<span class="jg-eyebrow">List of Past Recruiters</span><span class="jr-past-t">Every organisation that has recruited at IIMB</span><span class="jr-past-go">View (PDF) ${icon("arrow-up")}</span>`, "jr-past")}
      </div>`);
    const faq = sec("jr-faq", `${head("FAQs", "FAQs: how IIMB connects with industry")}
      <div class="jr-faq-l">${R.faqs.map((f, i) => `<details class="jr-f"${i ? "" : " open"}><summary><span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(f.h)}</span>${icon("plus")}</summary><div class="jr-f-b">${f.html}</div></details>`).join("")}</div>`);
    const staff = R.contacts.filter((c) => !/Representatives/.test(c.g));
    const reps = [...new Set(R.contacts.filter((c) => /Representatives/.test(c.g)).map((c) => c.g))];
    const ct = sec("jr-ct", `${head("Contact Us", "Contact Us")}
      <ul class="jr-staff" data-stagger>${staff.map((c) => `<li><p class="jr-role">${esc(c.role)}</p><p class="jr-name">${esc(c.name).replace(/\s{2,}/g, "<br>")}</p>${c.phone ? `<p class="jr-ph num">${esc(c.phone)}</p>` : ""}<p class="jr-em">${mail(c.email)}</p></li>`).join("")}</ul>
      <div class="jr-reps">${reps.map((g) => { const L = R.contacts.filter((c) => c.g === g), grp = L.find((c) => c.role === "Group email"); return `<div class="jr-rep"><h3>${esc(g)}</h3>${grp ? `<p class="jr-rep-m">${icon("mail")} ${mail(grp.email)}</p>` : ""}<table><thead><tr><th scope="col">Name</th><th scope="col">Phone</th><th scope="col">Email</th></tr></thead><tbody>${L.filter((c) => c !== grp).map((c) => `<tr><td>${esc(c.name)}</td><td class="num">${esc(c.phone)}</td><td>${mail(c.email)}</td></tr>`).join("")}</tbody></table></div>`; }).join("")}</div>`);
    return msg + cal + news + lib + faq + ct + sec("jg-srcs", src(`Text, calendar, reports and contacts from ${ext(R.src, "Recruiters", "ulink")} on iimb.ac.in (read ${esc(D.read)}).`));
  }
  function recruitersWire() {
    const tabs = $$(".jr-tabs [role=tab]");
    const pick = (i) => { tabs.forEach((b, k) => b.setAttribute("aria-selected", String(k === i))); $$(".jr-docs").forEach((p, k) => (p.hidden = k !== i)); };
    tabs.forEach((b, i) => { b.addEventListener("click", () => pick(i)); b.addEventListener("keydown", (e) => { const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null; if (n == null) return; e.preventDefault(); const j = (n + tabs.length) % tabs.length; pick(j); tabs[j].focus(); }); });
    $$(".jr-f-b a[href]").forEach((a) => { if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; } a.classList.add("ulink"); });
  }

  /* ---------------------------------------------------------------- Alumni */
  function alumni() {
    const A = D.alumni;
    const years = [...new Set(A.daa.map((x) => x[1]).filter(Boolean))];
    const about = sec("ja-about", `<div class="ja-about-in">
        <div class="ja-about-tx"><p class="jg-eyebrow" data-fade>About IIMBAA</p>${A.about.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <figure class="ja-vision" data-fade><p class="jg-eyebrow">Our vision statement</p><blockquote>${esc(A.vision)}</blockquote><figcaption>${esc(A.motto)}</figcaption></figure>
      </div>`, "About IIMBAA");
    const daa = sec("ja-daa", `${head("Distinguished Alumni Awardees", "Distinguished alumni awardees", `${A.daa.length} awardees named by the IIM Bangalore Alumni Association.`)}
      <div class="ja-yrs" role="group" aria-label="Show awardees by year"><button type="button" class="on" data-y="all">All</button>${years.map((y) => `<button type="button" data-y="${esc(y)}">${esc(y)}</button>`).join("")}</div>
      <ul class="ja-wall">${A.daa.map(([n, y, d, k]) => `<li data-y="${esc(y)}"><span class="ja-face"><img src="${aaImg(k, 320)}" alt="${esc(n)}" loading="lazy" decoding="async"></span><span class="ja-n">${esc(n)}</span>${y ? `<span class="ja-y num">${esc(y)}</span>` : ""}<span class="ja-d">${esc(d)}</span></li>`).join("")}</ul>
      <p class="ja-more">${ext("https://iimbaa.com/page/Distinguished-Alumni-456", `<span>All Distinguished Alumni Awardees on iimbaa.com</span>${icon("arrow-up")}`, "arrow-link")}</p>`);
    const dt = (s) => { const m = s.match(/^(\w{3}) (\d{2}), (\d{4})/); return m ? `<span class="ja-cal"><b class="num">${m[2]}</b><span>${m[1]}</span><span class="num">${m[3]}</span></span>` : ""; };
    const ev = sec("ja-ev", `<div class="ja-ev-in">
        <div class="ja-ev-l">${head("Events", "Upcoming events")}<ul class="ja-evs">${A.events.map(([t, w, u]) => `<li>${ext(u, `${dt(w)}<span class="ja-ev-t">${esc(t)}</span><span class="ja-ev-w">${esc(w)}</span>${icon("arrow-up")}`, "ja-ev")}</li>`).join("")}</ul>
          <p>${ext("https://iimbaa.com/events", `<span>All events</span>${icon("arrow-up")}`, "arrow-link")}</p></div>
        <div class="ja-ev-r"><div class="ja-feed"><h3>Alumni in news</h3><ul>${A.news.map(([d, t, u]) => `<li>${ext(u, `<span class="ja-fd">${esc(d)}</span><span class="ja-ft">${esc(t)}</span>`)}</li>`).join("")}</ul></div>
          <div class="ja-feed"><h3>L-Square digest</h3><ul>${A.lsquare.map(([d, t, u]) => `<li>${ext(u, `<span class="ja-fd">${esc(d)}</span><span class="ja-ft">${esc(t)}</span>`)}</li>`).join("")}</ul></div></div>
      </div>`, "Events and news");
    const gal = sec("ja-gal", `${head("Gallery", "Event galleries")}
      <ul class="ja-albums" data-stagger>${A.gallery.map(([t, n, u, k]) => `<li>${ext(u, `<span class="ja-al-img"><img src="${aaImg(k, 800)}" alt="" loading="lazy"></span><span class="ja-al-t">${esc(t)}</span><span class="ja-al-n">${esc(n)}</span>`, "ja-al")}</li>`).join("")}</ul>
      <p>${ext("https://iimbaa.com/galleries", `<span>All galleries</span>${icon("arrow-up")}`, "arrow-link")}</p>`);
    const groups = sec("ja-con", `${head("Get connected", "Stay connected with IIMBAA", `Alumni groups include ${A.groups.map(esc).join(", ")}.`)}
      <div class="ja-menu">${A.menu.map(([h, L]) => `<div class="ja-mcol"><h3>${esc(h)}</h3><ul>${L.map(([t, u]) => `<li>${ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`)}</li>`).join("")}</ul></div>`).join("")}</div>`);
    return about + daa + ev + gal + groups + sec("jg-srcs", src(`From the ${ext(A.src, "IIM Bangalore Alumni Association", "ulink")} (iimbaa.com, the Alumni link on iimb.ac.in), read ${esc(D.read)}; photographs from iimbaa.com.`));
  }
  function alumniWire() {
    $$(".ja-yrs button").forEach((b) => b.addEventListener("click", () => {
      $$(".ja-yrs button").forEach((x) => x.classList.toggle("on", x === b));
      $$(".ja-wall li").forEach((li) => (li.hidden = b.dataset.y !== "all" && li.dataset.y !== b.dataset.y));
    }));
  }

  /* ---------------------------------------------------------------- page */
  const BUILD = { faculty: [faculty, facultyWire], jobs: [jobs, jobsWire], recruiters: [recruiters, recruitersWire], alumni: [alumni, alumniWire] };
  const LEDE = {
    faculty: D.faculty.lede.replace(/:$/, "."),
    jobs: D.jobs.lede.replace(/ in the below mentioned Areas:$/, "."),
    recruiters: "From the Career Development Services Chair's Desk: the placement calendar, reports and the people to contact.",
    alumni: "IIMBAA: the IIM Bangalore Alumni Association, the official community of IIM Bangalore.",
  };

  function render() {
    document.body.classList.add("jg-" + P.id);
    document.title = `${P.t} — Join & Grow @ IIMB — IIM Bangalore`;
    $("[data-jg-crumb]").textContent = P.t;
    $("[data-jg-k]").textContent = P.k;
    $("[data-jg-title]").textContent = P.t;
    $("[data-jg-lede]").textContent = LEDE[P.id];
    const img = $("[data-jg-img]");
    if (P.photo) img.innerHTML = J.img(P.photo, { lazy: false, sizes: "100vw", alt: "" });
    else img.innerHTML = `<img src="${aaImg(D.alumni.gallery[0][3], 1600)}" alt="" fetchpriority="high">`;
    if (P.id === "alumni") $("[data-jg-x]").innerHTML = `<dl class="ja-stats">${D.alumni.stats.map(([v, l, d]) => `<div><dt class="num">${esc(v)}</dt><dd><b>${esc(l)}</b><span>${esc(d)}</span></dd></div>`).join("")}</dl>`;
    if (P.id === "jobs") { const n = D.jobs.areas.reduce((s, a) => s + a.posts.length, 0); $("[data-jg-x]").innerHTML = `<p class="jj-count"><b class="num">${n}</b> open positions listed on iimb.ac.in</p>`; }
    if (P.id === "faculty") $("[data-jg-x]").innerHTML = `<p class="jg-hero-a">${btn(D.faculty.apply, "Apply online", "btn-light")}</p>`;
    $("[data-jg-tabs]").innerHTML = PAGES.map((p) => `<li><a href="join.html?id=${p.id}"${p.id === P.id ? ' aria-current="page"' : ""}><span class="jg-tab-k">${esc(p.k)}</span><span class="jg-tab-t">${esc(p.t)}</span></a></li>`).join("");
    const [build, wire] = BUILD[P.id];
    $("[data-jg-body]").innerHTML = build();
    wire();
    const i = PAGES.indexOf(P), nx = PAGES[(i + 1) % PAGES.length];
    $("[data-jg-next]").innerHTML = `<a class="jg-next-a" href="join.html?id=${nx.id}"><span class="jg-eyebrow">Next in Join &amp; Grow @ IIMB</span><span class="jg-next-t">${esc(nx.t)}</span>${icon("arrow")}</a>`;
  }
  J.page(render);
})();
