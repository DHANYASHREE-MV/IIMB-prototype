/* Admissions 2027 — the separate Admissions section (as on iimb.ac.in): every programme's admissions page, the IIMB Test,
   the four steps, the calendar, questions and the official application. Data: IIMB.admissions (data/admissions.js). */
(() => {
  const { I, $, $$, esc, icon } = J;
  const A = I.admissions;
  const page = (slug) => `page.html?id=${encodeURIComponent(slug)}`;

  function card(pid, i) {
    const a = A.progs[pid], p = J.prog(pid) || {}, D = (I.progDetail || {})[pid] || {};
    const img = D.hero && J.photo(D.hero) ? D.hero : p.img;
    const status = a.open === true ? `<span class="adm-open">Admissions open</span>` : "";
    return `<li class="dg-card adm-card"><a href="${page(a.page)}">
      <span class="dg-img">${img ? J.img(img, { want: 800, sizes: "(min-width: 1100px) 32vw, (min-width: 700px) 50vw, 100vw", alt: "" }) : ""}</span>
      <span class="dg-top"><span class="dg-deg">${esc(a.duration)}</span>${status}</span>
      <span class="dg-code">${esc(a.code)}</span>
      <span class="dg-name">${esc(a.name)}</span>
      <span class="dg-meta">Eligibility: ${esc(a.elig.length > 90 ? a.elig.split(";")[0] : a.elig)}</span>
      <span class="adm-go"><span>Admissions</span>${icon("arrow")}</span></a>
      ${p.id ? `<a class="adm-about" href="${J.u.prog(p.id)}">About the programme</a>` : ""}</li>`;
  }

  function render() {
    $("[data-adm-src]").innerHTML = `From <a class="ulink" href="${esc(A.src)}">IIMB’s admissions pages</a>, read ${esc(A.read)}.`;
    let n = 0;
    $("[data-adm-groups]").innerHTML = A.groups.map((g) => `<div class="adm-group"><h3 class="adm-gh meta">${esc(g.h)}</h3><ol class="dgrid adm-grid">${g.items.map((pid) => card(pid, n++)).join("")}</ol></div>`).join("");
    const T = A.test, ix = I.pageIndex || {};
    const testKids = Object.entries(ix).filter(([, m]) => m.p === T.page).map(([s, m]) => [m.t, page(s), m.k === "html" ? "Page" : "Document"]);
    $("[data-adm-test]").innerHTML = [[T.t, page(T.page), T.d], ...testKids.map(([t, h, k]) => [t, h, k])].map(([t, h, s]) => `<li><a class="off-link" href="${h}"><span class="h4">${esc(t)}</span><span class="small mute">${esc(s)}</span>${icon("arrow")}</a></li>`).join("");
    $("[data-adm]").innerHTML = A.steps.map(([t, d], i) => `<li class="adm-step"><span class="adm-dot" aria-hidden="true"></span><span class="adm-num">${String(i + 1).padStart(2, "0")}</span><h3 class="h4">${esc(t)}</h3><p>${esc(d)}</p></li>`).join("");
    $("[data-dates]").innerHTML = `<div class="tl-rail"><span class="tl-line" data-tl-line></span><ol class="tl-nodes">${A.dates.map(([dt, label, t, s, src, tent]) => `<li class="tl-node ${dt < J.today ? "past" : ""}"><span class="tl-dot"></span><span class="tl-date num">${label}</span><span class="tl-t">${esc(t)}</span><span class="tl-s small">${esc(s)}${tent ? " · tentative" : ""} · ${J.srcLink(src, "source")}</span></li>`).join("")}</ol></div>`;
    $("[data-faq]").innerHTML = A.faq.map(([q, a], i) => `<div class="faq-i"><h3 class="faq-q"><button type="button" aria-expanded="false" aria-controls="faq-a${i}" id="faq-q${i}" data-faq-q><span>${esc(q)}</span><span class="faq-ic" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(a)}</p></div></div></div>`).join("");
    $$("[data-faq-q]").forEach((b) => b.addEventListener("click", () => { const open = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded", String(!open)); b.closest(".faq-i").classList.toggle("open", !open); }));
    $("[data-adm-apply]").innerHTML = [
      ["Online application", A.apply, "IIMB’s application system (official site)", true],
      ["PhD admissions 2027", page("admissions-phd"), "Process, IIMB Test, fellowship and FAQs"],
      ["PGP admissions 2027", page("admissions-pgp"), "Domestic and international admission process"],
      ["UG Admissions 2027", page("admissions-ug"), "BSc (Hons) Economics and Data Sciences"],
      ["All programme details", "programmes.html", "Compare programmes side by side"],
    ].map(([t, h, s, ext]) => `<li><a class="off-link" href="${h}"><span class="h4">${esc(t)}</span><span class="small mute">${esc(s)}</span>${icon(ext ? "arrow-up" : "arrow")}</a></li>`).join("");
    $$('.pr-keys a').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo(a.getAttribute("href")); }));
    J.hangIndex([["choose", "Choose a programme"], ["test", "IIMB Test"], ["steps", "Four steps"], ["dates", "Calendar"], ["faq", "Questions"], ["apply", "Apply"]].map(([id, t]) => ({ id, t })), { label: "Admissions · on this page", after: ".pr-keys" });
  }

  function intro(delay) {
    J.defaultIntro(delay);
    const g = J.gsap; if (!g) return;
    g.fromTo(".pr-keys li", { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: J.ease, stagger: 0.06, delay: delay + 0.4 });
    $$(".adm-grid").forEach((grid) => {
      g.fromTo($$(".dg-card", grid), { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: J.ease, stagger: { each: 0.08, grid: "auto" }, scrollTrigger: { trigger: grid, start: "top 92%", once: true } });
      g.fromTo($$(".dg-img", grid), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut", stagger: { each: 0.1, grid: "auto" }, clearProps: "clipPath", scrollTrigger: { trigger: grid, start: "top 85%", once: true } });
    });
    g.fromTo("[data-adm-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-adm-rail]", start: "top 85%", end: "bottom 55%", scrub: 0.5 } });
    $$(".adm-step").forEach((st, i) => ScrollTrigger.create({ trigger: "[data-adm-rail]", start: () => `top ${85 - i * 9}%`, onEnter: () => st.classList.add("on"), onLeaveBack: () => st.classList.remove("on") }));
    g.fromTo(".adm-step", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: J.ease, stagger: 0.1, scrollTrigger: { trigger: "[data-adm-rail]", start: "top 92%", once: true } });
    g.fromTo(".faq-i", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: J.ease, stagger: 0.06, scrollTrigger: { trigger: ".faq", start: "top 94%", once: true } });
    g.fromTo("[data-tl-line]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-dates]", start: "top 80%", end: "bottom 50%", scrub: 0.6 } });
    g.fromTo(".tl-node", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.8, ease: J.ease, scrollTrigger: { trigger: "[data-dates]", start: "top 78%", once: true } });
  }

  J.page(render, intro);
})();
