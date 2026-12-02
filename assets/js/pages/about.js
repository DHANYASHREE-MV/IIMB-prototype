/* About — The Institutional Story */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const A = I.about;

  /* Official About and IIM Act pages, 26 Oct 2026 */
  const F = "https://www.iimb.ac.in/sites/default/files/";
  const ACT = [
    ["2017", "Act", "Indian Institutes of Management Act, 2017", F + "inline-files/IIM-ACT.pdf", "Makes IIMB an Institute of National Importance"],
    ["2018", "Rules", "Indian Institutes of Management Rules, 2018", F + "inline-files/IIM-Rules-Gazette-Notification.pdf", ""],
    ["2022", "Amendment", "Indian Institutes of Management Rules Amendment 2022", F + "inline-files/IIM-Rules-Amendment-2022.pdf", ""],
    ["2023", "Amendment", "Indian Institutes of Management Act Amendment 2023", F + "inline-files/IIM-Act-Amendment%202023_16th%20August%202023-GazetteNotification.pdf", "Gazette notification, 16 August 2023"],
    ["2023", "Amendment", "Indian Institutes of Management Rules Amendment 2023", F + "inline-files/IIMB-Rules_Amendment-2023.pdf", ""],
    ["2023", "Regulations", "IIMB Regulations", F + "2023-09/IIMB-Regulations-Gazetted_31.08.2023.pdf", "Gazetted 31 August 2023"],
  ];
  const IAC = [
    ["Ruth Aguilera", "Darla and Frederick Brodsky Trustee Professor in Global Business; Distinguished Professor, International Business and Strategy", "Northeastern University"],
    ["Bharat Anand", "Richard R. West Dean of NYU Stern and Professor of Business Administration", "NYU Stern"],
    ["David Bach", "President of IMD and Nestlé Professor of Strategy and Political Economy", "IMD"],
    ["Gerry George", "Tamsen and Michael Brown Family Professor of Entrepreneurship and Innovation; Academic Advisor to the Georgetown Entrepreneurship Initiative", "Georgetown University"],
    ["Krishna Rajagopal", "William A. M. Burden Professor of Physics; Margaret MacVicar Faculty Fellow", "MIT"],
    ["Raghu Sundaram", "Senior Vice Chancellor and Chief Global Officer, New York University; Dean Emeritus, NYU Stern; Edward I. Altman Professor of Credit and Debt Markets; Professor of Finance", "New York University"],
    ["Lin Zhou", "Dean of The Chinese University of Hong Kong (CUHK) Business School and Choh-Ming Li Professor of Economics", "CUHK Business School"],
  ];

  function render() {
    $("[data-ab-lede]").textContent = A.overview[0];
    $("[data-ab-cap]").innerHTML = J.credit("archive-inauguration");
    $("[data-vision]").textContent = A.overview[1].replace(/^Our vision is to be/, "To be");
    $("[data-mission]").innerHTML = A.mission.map((m) => `<li>${esc(m)}</li>`).join("");
    $("[data-values]").innerHTML = A.values.map((v) => `<li>${esc(v)}</li>`).join("");
    $("[data-guide]").innerHTML = (A.guiding || []).map((v) => `<li>${esc(v)}</li>`).join("");
    $("[data-vis-src]").innerHTML = `Vision, mission, values and guiding principles from ${J.srcLink("about", "About IIMB")}.`;

    /* overview: the official text in full; the first four paragraphs show, the rest open on request */
    const OV = A.overviewFull || A.overview;
    $("[data-ov]").innerHTML = OV.map((p, i) => `<p${i === 0 ? ' class="ab-ov-lead"' : ""}${i >= 4 ? " hidden data-ov-x" : ""}>${esc(p)}</p>`).join("");
    $("[data-ov-src]").innerHTML = `From ${J.srcLink("about", "About IIMB")}, the official site.`;
    const more = $("[data-ov-more]");
    if (OV.length <= 4) more.remove();
    else more.addEventListener("click", () => {
      const open = more.getAttribute("aria-expanded") !== "true";
      $$("[data-ov-x]").forEach((x) => (x.hidden = !open));
      more.setAttribute("aria-expanded", String(open));
      more.firstChild.textContent = open ? "Show less" : "Read the full overview";
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });

    /* the logo: official text and the invocation */
    $("[data-logo-tab]").textContent = A.logoTab || "";
    $("[data-logo-text]").innerHTML = (A.logoText || [A.logoNote]).map((p) => `<p>${esc(p)}</p>`).join("");
    if (A.invocation) $("[data-logo-inv]").innerHTML = `<p>${esc(A.invocation.t)}</p><footer>${esc(A.invocation.by)}</footer>`;
    $("[data-logo-src]").innerHTML = `From ${J.srcLink("about", "About IIMB")}.`;

    /* milestones: one card per period of the official timeline (the earlier sideways design); the photograph or the
       headline opens the detailed timeline of that period, with all its entries and photographs */
    const TL = I.timelineOfficial || [];
    const best = (e) => [...e.photos].sort((x, y) => y.w * y.h - x.w * x.h)[0];
    const HERO = { "1973-1985": "archive-inauguration" };   // the sharper print of the 1973 inauguration in IIMB.photos
    const yr = (t) => esc(t.replace("-", "–")).replace("–", "<span class='en'>–</span>");
    $("[data-tl-track]").innerHTML = TL.map((e, i) => { const ph = best(e), key = HERO[e.era] && J.photo(HERO[e.era]) ? HERO[e.era] : null; const lead = e.items[0]; return `<li class="tl-item${ph || key ? " has-img" : ""}" data-i="${i}">
      <span class="tl-mark" aria-hidden="true"></span>
      <p class="tl-year num">${yr(e.era)}</p>
      ${key ? `<button type="button" class="tl-img plate tl-open" data-tl-open="${i}" aria-label="Open the detailed timeline, ${esc(e.era)}">${J.img(key, { want: 1600, sizes: "(min-width: 1000px) 34vw, 90vw", alt: "" })}</button>`
        : ph ? `<button type="button" class="tl-img plate tl-open" data-tl-open="${i}" aria-label="Open the detailed timeline, ${esc(e.era)}"><img src="${esc(ph.src)}" width="${ph.w}" height="${ph.h}" alt="" loading="lazy" decoding="async"></button>` : ""}
      <button type="button" class="tl-text tl-open tl-head-b" data-tl-open="${i}">${lead.d ? `<span class="tl-d">${esc(lead.d)}</span>` : ""}${esc(lead.t)}</button>
      <button type="button" class="tl-more tl-open" data-tl-open="${i}"><span>${e.items.length} ${e.items.length === 1 ? "milestone" : "milestones"}${e.photos.length ? ` · ${e.photos.length} ${e.photos.length === 1 ? "photo" : "photos"}` : ""}</span>${icon("arrow")}</button>
    </li>`; }).join("");
    $("[data-tl-src]").innerHTML = `Milestones and photographs from ${J.srcLink("timelineOfficial", "50 Years of IIMB: Timeline, IIMB Archives")} (June 2026 edition, read 2 December 2026).`;
    const dlg = $("[data-tl-dlg]");
    let cur = 0;
    const era = (e) => `<header class="tl-dlg-h"><h3 class="ab-era-y" id="tl-dlg-h">${esc(e.era.replace("-", "–"))}</h3><p class="ab-era-n">${e.items.length} ${e.items.length === 1 ? "milestone" : "milestones"}${e.photos.length ? ` · ${e.photos.length} ${e.photos.length === 1 ? "photograph" : "photographs"}` : ""}</p></header>
      <div class="tl-dlg-in">
        <ol class="ab-era-list">${e.items.map((it) => `<li class="ab-ms">${it.d ? `<span class="ab-ms-d">${esc(it.d)}</span>` : ""}<span class="ab-ms-t">${esc(it.t)}</span>${it.sub ? `<ul class="ab-ms-sub">${it.sub.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol>
        ${e.photos.length ? `<div class="tl-dlg-ph">${e.photos.map((ph) => `<figure><img src="${esc(ph.src)}" width="${ph.w}" height="${ph.h}" alt="Archive photograph, ${esc(e.era)}, from the IIMB timeline" loading="lazy" decoding="async"></figure>`).join("")}</div>` : ""}
      </div>`;
    const showEra = (i) => {
      cur = (i + TL.length) % TL.length;
      $("[data-tl-body]").innerHTML = era(TL[cur]);
      $("[data-tl-body]").scrollTop = 0;
      $("[data-tl-prev]").setAttribute("aria-label", `Previous period: ${TL[(cur - 1 + TL.length) % TL.length].era}`);
      $("[data-tl-next]").setAttribute("aria-label", `Next period: ${TL[(cur + 1) % TL.length].era}`);
    };
    $$("[data-tl-open]").forEach((b) => b.addEventListener("click", () => { showEra(+b.dataset.tlOpen); if (!dlg.open) dlg.showModal(); }));
    $("[data-tl-prev]").addEventListener("click", () => showEra(cur - 1));
    $("[data-tl-next]").addEventListener("click", () => showEra(cur + 1));
    $("[data-tl-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") showEra(cur + 1); if (e.key === "ArrowLeft") showEra(cur - 1); });

    /* architecture */
    const ar = I.architecture;
    $("[data-arch-lede]").textContent = ar.lede;
    $("[data-arch-quote]").innerHTML = `<p class="pullquote"><span class="mark">“</span>${esc(ar.quote.text)}<span class="mark">”</span></p><footer class="small">${esc(ar.quote.by)} · ${J.srcLink(ar.quote.src, "Architecture, iimb.ac.in")}</footer>`;
    $("[data-arch-pass]").innerHTML = ar.passages.map((p) => `<p>${esc(p)}</p>`).join("");
    $("[data-arch-els]").innerHTML = ar.elements.map((e) => `<li><h3 class="h4">${esc(e.k)}</h3><p class="small">${esc(e.d)}</p></li>`).join("");
    $("[data-arch-cap]").innerHTML = `Above: ${J.credit("pergola")} Right: ${J.credit("corridor")}`;

    /* leadership */
    const L = I.leadership;
    const person = (name, role, id) => { const f = id && J.fac(id); return `<article class="lead-p">${f ? `<a href="${u.person(id)}" class="lead-face">${J.face(id)}</a>` : `<span class="lead-face lead-mono mono">${J.initials(name)}</span>`}<h3 class="h4">${f ? `<a class="draw" href="${u.person(id)}">${esc(name)}</a>` : esc(name)}</h3><p class="small mute">${esc(role)}</p></article>`; };
    const fid = (name) => { const f = I.faculty.find((x) => name.replace(/^(Professor|Prof\.|Dr\.)\s+/, "").split(" ").filter((w) => w.length > 1).every((w) => x.name.includes(w))); return f ? f.id : null; };
    const mono = (name) => `<span class="bd-mono" aria-hidden="true">${J.initials(name.replace(/^(Professor|Dr\.|Mr\.|Ms\.)\s+/, ""))}</span>`;
    $("[data-lead]").innerHTML = `<article class="bd-l chair">
        <a class="bd-l-img" href="page.html?id=chairperson-s-message"><img src="assets/img/pages/x/b7ea44b8f7.jpg" width="250" height="300" alt="Dr. Devi Prasad Shetty" loading="lazy"></a>
        <div class="bd-l-t"><p class="ab-k">Chairperson</p><h3 class="bd-l-n">${esc(L.chair.name)}</h3><p class="bd-l-r">${esc(L.chair.org)}</p>
          <blockquote class="bd-l-q">“${esc(L.chair.quote)}”</blockquote>
          <p class="bd-l-links"><a class="arrow-link" href="page.html?id=chairperson-s-message"><span>Message from the Chairperson</span>${icon("arrow")}</a><a class="ulink small" href="mailto:${esc(L.chair.email)}">${esc(L.chair.email)}</a></p></div>
      </article>
      <article class="bd-l dir">
        <a class="bd-l-img" href="${u.person(L.director.facultyId)}">${J.face(L.director.facultyId)}</a>
        <div class="bd-l-t"><p class="ab-k">Director-in-charge</p><h3 class="bd-l-n">${esc(L.director.name)}</h3>
          <p class="bd-l-links"><a class="arrow-link" href="${u.person(L.director.facultyId)}"><span>Profile</span>${icon("arrow")}</a><a class="ulink small" href="mailto:${esc(L.director.email)}">${esc(L.director.email)}</a></p></div>
      </article>`;
    $("[data-board-note]").textContent = L.boardNote;
    $("[data-board]").innerHTML = L.board.map(([n, r]) => { const id = fid(n); const ext = !/IIMB/.test(r); return `<li class="bd-c${ext ? "" : " in"}">
        ${id ? `<a class="bd-face" href="${u.person(id)}">${J.face(id)}</a>` : mono(n)}
        <div class="bd-c-t"><span class="bd-c-n">${id ? `<a href="${u.person(id)}">${esc(n)}</a>` : esc(n)}</span><span class="bd-c-r">${esc(r)}</span></div>
        ${n.includes("Shetty") ? `<span class="bd-tag">Chairperson</span>` : !ext ? `<span class="bd-tag">IIMB</span>` : ""}
      </li>`; }).join("");
    $("[data-invitees]").innerHTML = L.deans.map((d) => `<li><a class="bd-inv-a" href="${u.person(d.facultyId)}"><span class="bd-face">${J.face(d.facultyId)}</span><span class="bd-c-t"><span class="bd-c-n">${esc(d.name)}</span><span class="bd-c-r">${esc(d.role)}, IIMB</span></span></a></li>`).join("");
    $("[data-iac]").innerHTML = IAC.map(([n, t, org]) => `<li class="iac-card"><span class="iac-ph"><img src="assets/img/about/iac/${J.slug(n)}.jpg" width="500" height="500" alt="Professor ${esc(n)}" loading="lazy" decoding="async"></span><p class="iac-org">${esc(org)}</p><h3 class="iac-n">Professor ${esc(n)}</h3><p class="iac-t">${esc(t)}</p></li>`).join("");

    $("[data-accred]").textContent = A.accreditation;
    // official About page, "International Accreditation" (read 2 Dec 2026)
    $("[data-equis]").textContent = "The EFMD Quality Improvement System is a leading international system of quality assessment, improvement and accreditation of business schools, run by the European Foundation for Management Development (EFMD). EQUIS has accredited some 202 institutions in 45 countries around the world. EQUIS accreditation ensures a rigorous quality control and benchmarking of a business school against international standards in terms of governance, programmes, students, faculty, research, internationalisation, ethics, responsibility and sustainability, as well as engagement with the world of practice.";
    $("[data-gnam]").insertAdjacentHTML("beforebegin", `<p>${esc("The five-year accreditation, the highest that EQUIS confers, is a testimony to the fact that the evaluating team was confident of IIMB’s ability to sustain its efforts undertaken to achieve international standards of excellence in research and management education.")}</p>`);
    $("[data-gnam]").textContent = A.gnam;
    const C = I.campus;
    $("[data-su-lede]").textContent = "Central to the Institute’s vision is a deep emphasis on creating a greener, more sustainable future.";
    $("[data-su-facts]").innerHTML = C.sustainability.map((x) => `<div><dt class="num">${esc(x.v)}</dt><dd>${esc(x.l)}</dd></div>`).join("");
    $("[data-su-docs]").innerHTML = [["IIMB Sustainability Report 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/iimb-sustainability-report-2025.pdf"], ["Carbon Footprint Report 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-Carbon-Footprint-Report_2025.pdf"]].map(([t, h]) => `<li><a class="off-link" href="${h}"><span class="h4">${esc(t)}</span><span class="small mute">PDF · iimb.ac.in</span>${icon("arrow-up")}</a></li>`).join("");
    $("[data-su-cap]").innerHTML = `${J.credit("sustainability")} ${esc(C.sustainabilityNote)}`;
    $("[data-act]").innerHTML = ACT.map(([y, kind, t, h, note]) => `<li><a class="act-doc" href="${h}"><span class="act-y num">${y}</span><span class="act-kind">${esc(kind)}</span><span class="act-t">${esc(t)}</span>${note ? `<span class="act-note">${esc(note)}</span>` : ""}<span class="act-pdf">PDF · iimb.ac.in ${icon("arrow-up")}</span></a></li>`).join("");
    $("[data-ab-figs]").innerHTML = [["105", "full-time faculty members"], ["1,200", "students across degree programmes (about)"], ["5,000", "Executive Education participants a year (nearly)"]].map(([v, l]) => `<div><dt class="num" data-count>${v}</dt><dd>${l}</dd></div>`).join("") + `<p class="src">From ${J.srcLink("about", "About IIMB")}.</p>`;
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    const mm = g.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const sec = $("[data-tl-sec]"), track = $("[data-tl-track]");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth + 120);
      const tw = g.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => g.set("[data-tl-progress]", { scaleX: s.progress }) } });
      $$(".tl-item").forEach((it) => {
        ScrollTrigger.create({ trigger: it, containerAnimation: tw, start: "left 62%", end: "right 38%", toggleClass: "on" });
        const img = it.querySelector(".tl-img img");
        if (img) g.fromTo(img, { scale: 1.25, filter: "sepia(.6) contrast(.9)" }, { scale: 1, filter: "sepia(0) contrast(1)", ease: "none", scrollTrigger: { trigger: it, containerAnimation: tw, start: "left right", end: "center center", scrub: true } });
      });
      return () => g.set(track, { clearProps: "transform" });
    });
    mm.add("(max-width: 999px)", () => {
      g.fromTo("[data-tl-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-tl-track]", start: "top 70%", end: "bottom 70%", scrub: true } });
      $$(".tl-item").forEach((it) => ScrollTrigger.create({ trigger: it, start: "top 70%", end: "bottom 30%", toggleClass: "on" }));
    });
    J.batchIn(".bd-c");
    g.fromTo(".arch-b img", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".arch-collage", start: "top bottom", end: "bottom top", scrub: true } });
    g.fromTo("[data-act-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".act-docs", start: "top 70%", end: "bottom 55%", scrub: 0.4 } });
    $$(".act-docs li").forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 62%", end: "bottom top", toggleClass: "lit" }));
    g.fromTo(".iac-card", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: J.ease, stagger: { each: 0.07, grid: "auto" }, clearProps: "transform", scrollTrigger: { trigger: ".iac-grid", start: "top 85%", once: true } });
    g.fromTo(".id-logo img", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".id-logo", start: "top 80%", once: true } });
  }
  J.page(() => {
    render();
    J.hangIndex([["overview", "Overview"], ["vision", "Vision and mission"], ["identity", "The sun symbol"], ["timeline", "Milestones"], ["architecture", "Architecture"], ["sustainability", "Sustainability"], ["accreditation", "Accreditation and rankings"], ["leadership", "Board"], ["act", "IIM Act and Rules"], ["iac", "Advisory committee"]].map(([id, t]) => ({ id, t })), { label: "About · on this page", after: ".ab-hero" });
  }, intro);
})();
