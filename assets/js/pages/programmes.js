/* Programmes — after the second design: carousel, at a glance, degree grid, admission steps, executive education, finder, UG list, calendar, FAQ */
(() => {
  const { I, $, $$, esc, icon, u } = J;
  const FORMATS = [
    { id: "any", t: "Any format" },
    { id: "residential", t: "Full-time, on campus", test: (p) => /full-time/i.test(p.format) },
    { id: "weekend", t: "Weekends, while working", test: (p) => /weekend/i.test(p.format) },
    { id: "flexible", t: "Hybrid, online or short", test: (p) => /hybrid|online|open|custom/i.test(p.format) },
  ];
  const state = { aud: null, fmt: "any", cmp: [], open: new Set(), ps: "pgp" };

  const row = (p) => {
    const on = state.cmp.includes(p.id);
    return `<li class="prog-row" data-key="${p.id}">
      <a class="pr-img" href="${u.prog(p.id)}" tabindex="-1" aria-hidden="true">${J.img(p.img, { want: 1600, sizes: "(min-width: 1000px) 340px, (min-width: 700px) 40vw, 92vw", alt: "" })}</a>
      <div class="pr-body">
        <p class="pr-top"><span class="pr-code">${esc(p.short)}</span><span class="pr-level">${esc(p.level)}</span></p>
        <h3 class="pr-name"><a href="${u.prog(p.id)}">${esc(p.name)}</a></h3>
        <p class="pr-deg">${esc(p.degree)}</p>
        ${lineOf(p) ? `<p class="pr-line">${esc(lineOf(p))}</p>` : ""}
        <dl class="pr-facts">
          <div><dt>Duration</dt><dd>${esc(p.duration)}</dd></div>
          <div><dt>Format</dt><dd>${esc(p.format)}</dd></div>
          <div><dt>Experience</dt><dd>${esc(p.experience === "—" ? "Not applicable" : p.experience)}</dd></div>
        </dl>
        ${eligOf(p) ? `<p class="pr-elig"><span>Eligibility</span>${esc(eligOf(p))}</p>` : ""}
        ${more(p)}
      </div>
      <div class="pr-act">
        <label class="cmp-toggle"><input type="checkbox" data-cmp-id="${p.id}" ${on ? "checked" : ""} ${!on && state.cmp.length >= 3 ? "disabled" : ""}><span class="box">${icon("check")}</span><span>Compare</span></label>
        <a class="pr-go" href="${u.prog(p.id)}"><span>Details</span>${icon("arrow")}</a>
      </div>
    </li>`;
  };

  /* Detailed course information under each finder row, in the order the official Programmes page uses:
     duration, eligibility, the programme in a line, the degree it grants; then curriculum, cohort, fee and the route in. */
  const stepsKey = (id) => (/^bsc-/.test(id) ? "bsc" : id);
  const off = (p) => (I.progOfficial || {})[p.id] || {};
  const lineOf = (p) => off(p).line || p.summary || "";
  const eligOf = (p) => off(p).elig || (/^see /i.test(p.eligibility || "") ? "" : p.eligibility);
  function more(p) {
    const O = (I.progOfficial || {})[p.id] || {}, S = (I.progSteps || {})[stepsKey(p.id)], open = state.open.has(p.id);
    const rows = [["Duration", O.dur || p.duration], ["Degree granted", O.grant ? `The programme leads to the grant of the degree of ${O.grant}.` : p.degree], ["Cohort", p.intake], ["Fee", p.fee], ["Contact", p.contact]].filter(([, v]) => v);
    return `<details class="pr-more" data-more="${p.id}"${open ? " open" : ""}>
      <summary><span>Programme details</span><span class="pr-more-ic" aria-hidden="true"></span></summary>
      <div class="pr-more-in">
        ${O.line && p.summary && p.summary !== O.line ? `<p class="pr-sum">${esc(p.summary)}</p>` : ""}
        <dl class="pr-off">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${(p.curriculum || []).length ? `<div class="pr-cur"><h4 class="meta">The programme</h4><ul>${p.curriculum.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
        ${S ? `<div class="pr-how"><h4 class="meta">How admission works</h4><ol>${S.steps.map(([t]) => `<li>${esc(t)}</li>`).join("")}</ol><button class="text-btn ulink" type="button" data-ps-go="${stepsKey(p.id)}">See the four steps in full</button></div>` : ""}
        ${p.aid ? `<p class="small pr-aid">${esc(p.aid)}</p>` : ""}
        <p class="pr-links"><a class="arrow-link" href="${u.prog(p.id)}"><span>Programme page</span>${icon("arrow")}</a><a class="arrow-link" href="${J.admPage(p.id)}"><span>Admissions</span>${icon("arrow")}</a></p>
      </div>
    </details>`;
  }

  function list() {
    let ps = I.programmes;
    if (state.aud) { const a = I.audiences.find((x) => x.id === state.aud); ps = a.progs.map(J.prog); }
    const f = FORMATS.find((x) => x.id === state.fmt);
    if (f.test) ps = ps.filter(f.test);
    return ps;
  }
  function draw(animate = true) {
    const ps = list(), box = $("[data-prog-list]");
    const doit = () => {
      box.innerHTML = ps.length ? ps.map(row).join("") : `<li class="empty"><p class="h3">No programme matches that combination.</p><p>Try “Any format”, or <button class="text-btn ulink" type="button" data-reset>clear your choices</button>.</p></li>`;
    };
    animate ? J.flip(box, doit) : doit();
    const a = state.aud && I.audiences.find((x) => x.id === state.aud);
    $("[data-count-line]").innerHTML = `<span class="num">${ps.length}</span> ${ps.length === 1 ? "programme" : "programmes"}${a ? ` for someone who is <strong>${esc(a.t)}</strong>` : ""}${state.fmt !== "any" ? `, ${esc(FORMATS.find((x) => x.id === state.fmt).t.toLowerCase())}` : ""}.`;
    const filled = (state.aud ? 1 : 0) + (state.fmt !== "any" ? 1 : 0) + (state.cmp.length ? 1 : 0);
    const fill = $("[data-steps-fill]");
    if (J.gsap) J.gsap.to(fill, { scaleY: filled / 3, duration: 0.8, ease: J.ease }); else fill.style.transform = `scaleY(${filled / 3})`;
    $$("[data-step]").forEach((s) => s.classList.toggle("done", (s.dataset.step === "1" && state.aud) || (s.dataset.step === "2" && state.fmt !== "any") || (s.dataset.step === "3" && state.cmp.length)));
    const qs = new URLSearchParams(); if (state.aud) qs.set("for", state.aud); if (state.fmt !== "any") qs.set("format", state.fmt);
    history.replaceState(null, "", qs.toString() ? `${location.pathname}?${qs}#track` : location.pathname + location.hash.replace(/^#track$/, ""));
  }

  function drawCompare() {
    const tray = $("[data-tray]"), sec = $("[data-compare-sec]");
    $("[data-slots]").innerHTML = state.cmp.map((id) => `<span class="slot">${esc(J.prog(id).short)}<button type="button" data-uncmp="${id}" aria-label="Remove ${esc(J.prog(id).short)} from comparison">${icon("close")}</button></span>`).join("") + (state.cmp.length < 3 ? `<span class="slot mute">${3 - state.cmp.length} more</span>` : "");
    tray.classList.toggle("on", state.cmp.length > 0);
    document.documentElement.classList.toggle("has-tray", state.cmp.length > 0);
    $("[data-tray-go]").setAttribute("aria-disabled", String(state.cmp.length < 2));
    sec.hidden = state.cmp.length < 2;
    if (state.cmp.length < 2) return;
    const ps = state.cmp.map(J.prog);
    const rows = [["Degree", (p) => p.degree], ["Level", (p) => p.level], ["Duration", (p) => p.duration], ["Format", (p) => p.format], ["Eligibility", (p) => p.eligibility], ["Work experience", (p) => p.experience], ["Cohort", (p) => p.intake || "See programme page"], ["Fee", (p) => p.fee || "See programme page"], ["Contact", (p) => p.contact ? `<a class="ulink" href="mailto:${p.contact.includes("@") ? p.contact : ""}">${esc(p.contact)}</a>` : "—"]];
    $("[data-cmp]").innerHTML = `<thead><tr><th scope="col"><span class="sr">Attribute</span></th>${ps.map((p) => `<th scope="col"><span class="cmp-code">${esc(p.short)}</span><a class="ulink" href="${u.prog(p.id)}">${esc(p.name)}</a></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([k, f]) => `<tr><th scope="row">${k}</th>${ps.map((p) => `<td>${k === "Contact" ? f(p) : esc(f(p))}</td>`).join("")}</tr>`).join("")}
      <tr><th scope="row">Apply</th>${ps.map((p) => `<td><a class="btn" href="${J.admPage(p.id)}">Admissions${icon("arrow")}</a></td>`).join("")}</tr></tbody>`;
    if (J.gsap) J.gsap.fromTo("[data-cmp] td, [data-cmp] th", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.008, ease: J.ease });
  }

  const DEGREES = ["pgp", "pgpba", "epgp", "pgpem", "pgppm", "phd"], UG = ["bsc-data-sciences", "bsc-economics", "bba-dbe", "nsr-predoc"];
  const FAQ = [
    ["Which entrance test do I need?", "For the PGP, CAT 2026 (international applicants follow a separate route). For the BSc (Hons) programmes, the national UG Admission Test, scheduled for 15 November 2026 (tentative). Online GMAT/GRE scores are not applicable for the PGPEM 2027 batch."],
    ["Can I study while working?", "Yes. The PGPEM runs on weekends on campus over two to five years; the PGPPM is a 14-month hybrid of online and on-campus modules; executive education offers short, long and custom programmes."],
    ["How much work experience do the executive programmes ask for?", "At least five years after graduation for the EPGP and the PGPPM, and at least six years for the PGPEM."],
    ["Is financial aid available?", "All PGP students with an annual household income below INR 800,000 are eligible to apply for financial aid. The N. S. Ramaswamy Pre-doctoral Fellowship comes with 100 percent financial support."],
    ["What does the PGP cost?", "Rs 26,00,000 for two years (PGP 2026–28, domestic), plus a mess advance of Rs 30,000 each term. Taxes are extra."],
    ["Do the undergraduate programmes have their own admission process?", "Yes. Applicants need a pass in Class XII or equivalent with Mathematics at 60% or above, then sit a national-level entrance examination and a personal interview."],
  ];

  function render() {
    /* carousel, at a glance, degree grid, steps, UG list, FAQ */
    $("[data-pr-ranks]").innerHTML = J.rankFigure();
    $("[data-glance]").innerHTML = [[DEGREES.length, "Degree-granting programmes"], [UG.length, "Undergraduate and certificate programmes"], [11, "Academic areas teaching across them"], [1973, "Teaching management since"]].map(([v, l]) => `<div class="gl-i"><dt class="num" data-count>${v}</dt><dd>${l}</dd></div>`).join("");
    $("[data-degrees]").innerHTML = DEGREES.map(J.prog).map((p, i) => { const D = (I.progDetail || {})[p.id] || {}, img = D.hero && J.photo(D.hero) ? D.hero : p.img; return `<li class="dg-card"><a href="${u.prog(p.id)}">
        <span class="dg-img">${J.img(img, { want: 800, sizes: "(min-width: 1100px) 32vw, (min-width: 700px) 50vw, 100vw", alt: "" })}</span>
        <span class="dg-top"><span class="dg-deg">${esc(p.degree)}</span><span class="dg-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span></span>
        <span class="dg-code">${esc(p.short)}</span>
        <span class="dg-name">${esc(p.name)}</span>
        <span class="dg-meta">${esc(p.duration)} · ${esc(p.format)}</span>
        <span class="dg-go">${icon("arrow-up")}</span></a></li>`; }).join("");
    /* four steps, programme by programme */
    const ORDER = I.progStepsOrder || [];
    const want = new URLSearchParams(location.search).get("route");
    if (want && (I.progSteps || {})[want]) state.ps = want;
    $("[data-ps-tabs]").innerHTML = ORDER.map(([id, t]) => `<button class="ps-tab" type="button" role="tab" id="ps-t-${id}" aria-controls="ps-panel" aria-selected="${id === state.ps}" tabindex="${id === state.ps ? 0 : -1}" data-ps="${id}">${esc(t)}</button>`).join("");
    $("[data-adm]").innerHTML = [0, 1, 2, 3].map((i) => `<li class="adm-step"><span class="adm-dot" aria-hidden="true"></span><span class="adm-num">${String(i + 1).padStart(2, "0")}</span><h3 class="h4" data-ps-t></h3><p data-ps-d></p></li>`).join("");
    fillSteps(false);
    $("[data-ug]").innerHTML = UG.map(J.prog).map((p, i) => `<li><a class="ug-row" href="${u.prog(p.id)}"><span class="ug-n">${String(i + 1).padStart(2, "0")}</span><span class="ug-t"><span class="h4">${esc(p.name)}</span><span class="small mute">${esc(p.level)} · ${esc(p.duration)} · ${esc(p.format)}</span></span>${icon("arrow")}</a></li>`).join("");
    $("[data-faq]").innerHTML = ((I.admissions || {}).faq || FAQ).map(([q, a], i) => `<div class="faq-i"><h3 class="faq-q"><button type="button" aria-expanded="false" aria-controls="faq-a${i}" id="faq-q${i}" data-faq-q><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(a)}</p></div></div></div>`).join("");
    $$("[data-faq-q]").forEach((b) => b.addEventListener("click", () => { const open = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded", String(!open)); b.closest(".faq-i").classList.toggle("open", !open); }));
    $("[data-ex-cap]").innerHTML = J.credit("exec-ed");
    $("[data-ug-cap]").innerHTML = J.credit("ug-students-2");

    const p = new URLSearchParams(location.search);
    state.aud = I.audiences.some((a) => a.id === p.get("for")) ? p.get("for") : null;
    state.fmt = FORMATS.some((f) => f.id === p.get("format")) ? p.get("format") : "any";

    $("[data-aud-list]").innerHTML = I.audiences.map((a) => `<button type="button" role="radio" class="aud" aria-checked="${state.aud === a.id}" data-aud="${a.id}"><span class="aud-t">${esc(a.long)}</span><span class="aud-n num">${a.progs.length}</span></button>`).join("");
    $("[data-format]").innerHTML = FORMATS.map((f) => `<button type="button" class="chip" aria-pressed="${state.fmt === f.id}" data-fmt="${f.id}">${esc(f.t)}</button>`).join("");
    draw(false); drawCompare();

    d.addEventListener("click", (e) => {
      const a = e.target.closest("[data-aud]");
      if (a) { state.aud = state.aud === a.dataset.aud ? null : a.dataset.aud; $$("[data-aud]").forEach((x) => x.setAttribute("aria-checked", String(x.dataset.aud === state.aud))); draw(); return; }
      const f = e.target.closest("[data-fmt]");
      if (f) { state.fmt = f.dataset.fmt; $$("[data-fmt]").forEach((x) => x.setAttribute("aria-pressed", String(x === f))); draw(); return; }
      if (e.target.closest("[data-reset]")) { state.aud = null; state.fmt = "any"; $$("[data-aud]").forEach((x) => x.setAttribute("aria-checked", "false")); $$("[data-fmt]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.fmt === "any"))); draw(); return; }
      const ps = e.target.closest("[data-ps]");
      if (ps) { pickSteps(ps.dataset.ps); return; }
      const go = e.target.closest("[data-ps-go]");
      if (go) { pickSteps(go.dataset.psGo); J.scrollTo("#steps"); return; }
      const un = e.target.closest("[data-uncmp]");
      if (un) { state.cmp = state.cmp.filter((x) => x !== un.dataset.uncmp); draw(false); drawCompare(); return; }
      if (e.target.closest("[data-tray-go]")) { e.preventDefault(); if (state.cmp.length >= 2) J.scrollTo("#compare"); }
    });
    d.addEventListener("change", (e) => {
      const c = e.target.closest("[data-cmp-id]"); if (!c) return;
      const id = c.dataset.cmpId;
      state.cmp = c.checked ? [...new Set([...state.cmp, id])].slice(0, 3) : state.cmp.filter((x) => x !== id);
      $$("[data-cmp-id]").forEach((x) => { x.disabled = !x.checked && state.cmp.length >= 3; });
      drawCompare(); draw(false);
    });
    /* remember which detail panels are open across re-renders; open and close with a height tween */
    d.addEventListener("toggle", (e) => {
      const det = e.target; if (!det.matches || !det.matches(".pr-more")) return;
      det.open ? state.open.add(det.dataset.more) : state.open.delete(det.dataset.more);
      if (det.open && J.gsap) J.gsap.fromTo(J.$(".pr-more-in", det), { height: 0, autoAlpha: 0 }, { height: "auto", autoAlpha: 1, duration: 0.6, ease: J.ease, clearProps: "height", onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
      else if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, true);
    $("[data-ps-tabs]").addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); const bs = $$("[data-ps]"), i = bs.findIndex((b) => b.dataset.ps === state.ps), n = bs[(i + k + bs.length) % bs.length];
      pickSteps(n.dataset.ps); n.focus();
    });
    /* roving arrow keys in the radiogroup */
    $("[data-aud-list]").addEventListener("keydown", (e) => {
      if (!/Arrow(Up|Down|Left|Right)/.test(e.key)) return;
      e.preventDefault(); const bs = $$("[data-aud]"); const i = bs.indexOf(d.activeElement);
      bs[(i + (/Down|Right/.test(e.key) ? 1 : -1) + bs.length) % bs.length].focus();
    });

    /* admissions calendar (published dates only) */
    const dates = [
      ["2026-08-17", "17 Aug 2026", "UG applications open", "BSc (Hons) Data Sciences and Economics", "ugAdm", false],
      ["2026-10-01", "1 Oct 2026", "PGP international applications open", "PGP 2027–28", "pgpIntl", false],
      ["2026-10-17", "17 Oct 2026", "UG applications close, 5 pm IST", "BSc (Hons) programmes", "ugAdm", false],
      ["2026-11-15", "15 Nov 2026", "UG Admission Test", "BSc (Hons) programmes", "ugAdm", true],
      ["2027-01-14", "14 Jan 2027", "PGP international applications close", "PGP 2027–28", "pgpIntl", false],
      ["2027-01-15", "Jan 2027", "UG interviews", "Second and third weeks of January", "ugAdm", true],
      ["2027-02-01", "Feb–Mar 2027", "PGP international interviews", "PGP 2027–28", "pgpIntl", false],
      ["2027-02-20", "Feb 2027", "UG offers and waitlist", "Third week of February", "ugAdm", true],
    ];
    $("[data-dates]").innerHTML = `<div class="tl-rail"><span class="tl-line" data-tl-line></span><ol class="tl-nodes">${dates.map(([dt, label, t, s, src, tent]) => `<li class="tl-node ${dt < J.today ? "past" : ""}"><span class="tl-dot"></span><span class="tl-date num">${label}</span><span class="tl-t">${esc(t)}</span><span class="tl-s small">${esc(s)}${tent ? " · tentative" : ""} · ${J.srcLink(src, "source")}</span></li>`).join("")}</ol></div>`;

    $("[data-off-links]").innerHTML = [
      ["Admissions 2027", "admissions.html", "Every programme's admissions on this site"],
      ["UG Admissions 2027", "https://ug.iimb.ac.in/ug-admissions-2027/", "BSc (Hons) Data Sciences and Economics"],
      ["PGP financial aid and scholarships", "https://www.iimb.ac.in/programmes/pgp/financial-aid-scholarships", "Household income below INR 800,000 can apply"],
      ["PGP 2027 admissions process (PDF)", "https://www.iimb.ac.in/sites/default/files/inline-files/PGP-admissions-process_2027.pdf", "Eligibility and selection"],
      ["Executive Education calendar", "https://eep.iimb.ac.in/all-programs/", "Open and custom programmes"],
      ["Doctoral programme admission", "https://www.iimb.ac.in/doctoral-programme-admission", "PhD and NSR Pre-doctoral Fellowship"],
    ].map(([t, h, s]) => `<li><a class="off-link" href="${h}"><span class="h4">${esc(t)}</span><span class="small mute">${esc(s)}</span>${icon("arrow-up")}</a></li>`).join("");
  }
  const d = document;

  function fillSteps(animate) {
    const S = I.progSteps[state.ps];
    const steps = $$(".adm-step");
    const write = () => {
      steps.forEach((li, i) => { J.$("[data-ps-t]", li).textContent = S.steps[i][0]; J.$("[data-ps-d]", li).textContent = S.steps[i][1]; });
      $("[data-ps-foot]").innerHTML = `${esc(S.t)}. From the official ${`<a class="ulink" href="page.html?id=${S.src}">admission procedure</a>`}; the programme’s <a class="ulink" href="${J.admPage(state.ps === "bsc" ? "bsc-data-sciences" : state.ps)}">admissions page</a> has dates and documents.`;
    };
    const g = J.gsap;
    if (!animate || !g) { write(); return; }
    g.to(steps.map((li) => [J.$("[data-ps-t]", li), J.$("[data-ps-d]", li)]).flat(), { autoAlpha: 0, y: -10, duration: 0.25, stagger: 0.02, ease: "power2.in", onComplete: () => {
      write();
      g.fromTo(steps.map((li) => [J.$("[data-ps-t]", li), J.$("[data-ps-d]", li)]).flat(), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05, ease: J.ease });
      g.fromTo("[data-adm-fill]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    } });
  }
  function pickSteps(id) {
    if (!(I.progSteps || {})[id] || id === state.ps) return;
    state.ps = id;
    $$("[data-ps]").forEach((b) => { const on = b.dataset.ps === id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
    fillSteps(true);
  }

  function hang() {
    J.hangIndex([["glance", "At a glance"], ["rankings", "Rankings"], ["degrees", "Degree programmes"], ["steps", "Admission steps"], ["exec", "Executive education"], ["track", "Find your track"], ["ug", "Undergraduate & certificate"], ["dates", "Admissions calendar"], ["faq", "Questions"], ["official", "Apply officially"]].map(([id, t]) => ({ id, t })), { label: "Programmes · on this page", after: ".pr-keys" });
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    J.rankFigIn();
    g.fromTo(".dg-img", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut", stagger: { each: 0.1, grid: "auto" }, clearProps: "clipPath", scrollTrigger: { trigger: ".dgrid", start: "top 85%", once: true } });
    g.fromTo(".pr-keys li", { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: J.ease, stagger: 0.06, delay: delay + 0.4 });
    /* degree grid: cards rise in a diagonal wave; outline numerals fill on hover (CSS) */
    g.fromTo(".dg-card", { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: J.ease, stagger: { each: 0.08, grid: "auto", from: "start" }, scrollTrigger: { trigger: ".dgrid", start: "top 92%", once: true } });
    /* admission steps: the line draws through the four stops as you scroll */
    g.fromTo("[data-adm-fill]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: "[data-adm-rail]", start: "top 80%", once: true } });
    g.fromTo(".ps-tab", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: J.ease, stagger: 0.04, scrollTrigger: { trigger: "[data-ps-tabs]", start: "top 92%", once: true } });
    $$(".adm-step").forEach((st, i) => ScrollTrigger.create({ trigger: "[data-adm-rail]", start: () => `top ${85 - i * 9}%`, onEnter: () => st.classList.add("on"), onLeaveBack: () => st.classList.remove("on") }));
    g.fromTo(".adm-step", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, stagger: 0.1, scrollTrigger: { trigger: "[data-adm-rail]", start: "top 92%", once: true } });
    g.fromTo(".ug-row", { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: J.ease, stagger: 0.08, scrollTrigger: { trigger: ".ug-list", start: "top 94%", once: true } });
    g.fromTo(".faq-i", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: J.ease, stagger: 0.06, scrollTrigger: { trigger: ".faq", start: "top 94%", once: true } });
    g.fromTo("[data-steps] .step", { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: J.ease, stagger: 0.12, scrollTrigger: { trigger: "[data-steps]", start: "top 92%", once: true } });
    J.batchIn(".prog-row");
    g.fromTo("[data-tl-line]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-dates]", start: "top 80%", end: "bottom 50%", scrub: 0.6 } });
    g.fromTo(".tl-node", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.8, ease: J.ease, scrollTrigger: { trigger: "[data-dates]", start: "top 78%", once: true } });
  }
  J.page(() => { render(); hang(); }, intro);
})();
