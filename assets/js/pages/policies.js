/* Website policies (footer › Policies and the legal line), 10 Dec 2026: Terms of Use, Disclaimer, Copyright Policy,
   Accessibility Statement, Help and Feedback — the Institute's own text (data/policies.js), each laid out for what it is:
     Terms ........... the four clauses as numbered cards, the linking rule as a call-out
     Disclaimer ...... eight points, each a titled card, with a contents list beside them
     Copyright ....... the rule, then what you may and may not do, and the three things an infringement claim needs
     Accessibility ... the commitment, four promises as cards, and whom to write to
     Help ............ eight topics with a jump list; working text-size and Hindi buttons; plug-ins as a table
     Feedback ........ the official form's five fields; it opens your e-mail app addressed to info@iimb.ac.in */
(() => {
  const { I, $, $$, esc, icon } = J;
  const P = I.policies, PAGE = $("[data-policy]").dataset.policy;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const rich = (s) => esc(s).replace(/\[\[(.*?)\|(.*?)\]\]/g, (_, t, u) => (u.startsWith("mailto:") ? `<a class="ulink" href="${esc(u)}">${esc(t)}</a>` : ext(u.replace(/&amp;/g, "&"), t, "ulink")));
  const kick = (t) => `<p class="ax-k">${esc(t)}</p>`;
  const band = (tone, inner, attrs = "") => `<section class="ax-band ax-${tone}" ${attrs}><div class="wrap">${inner}</div></section>`;
  const n2 = (i) => String(i).padStart(2, "0");
  const MAIL = "info@iimb.ac.in";
  const mailBtn = (t = `Write to ${MAIL}`, cls = "") => `<a class="btn ${cls}" href="mailto:${MAIL}">${icon("mail")}<span>${esc(t)}</span></a>`;
  const MENU = [["Terms of Use", "terms-of-use.html", "terms"], ["Disclaimer", "disclaimer.html", "disclaimer"], ["Copyright Policy", "copyright-policy.html", "copyright"], ["Accessibility Statement", "accessibility-statement.html", "accessibility"], ["Help", "help.html", "help"], ["Feedback", "feedback.html", "feedback"]];

  const top = (title, line, photo, extra = "") => `<header class="ul-top" data-keep-bg><div class="wrap ul-top-in">
      <div class="ul-top-t"><p class="ax-crumbs"><a href="index.html">Home</a><span aria-hidden="true">/</span>Website policies</p>
        <h1 class="ax-title">${esc(title)}</h1>${line ? `<p class="ul-lead">${line}</p>` : ""}${extra}</div>
      <figure class="ul-top-img">${J.img(photo, { want: 1600, lazy: false, sizes: "(min-width: 900px) 45vw, 100vw" })}</figure></div>
      <div class="wrap"><nav class="ax-menu ul-menu" aria-label="Website policies">${MENU.map(([t, h, k]) => `<a href="${h}"${k === PAGE ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav></div></header>`;
  const src = (u) => `<p class="wrap src ax-src">As published on ${ext(u, "iimb.ac.in", "ulink")}, Indian Institute of Management Bangalore.</p>`;
  const cards = (items, cls = "") => `<ol class="po-cards ${cls}">${items.map(([h, t], i) => `<li class="po-card"><p class="po-card-n num" aria-hidden="true">${n2(i + 1)}</p><h3>${esc(h)}</h3><p>${rich(t)}</p></li>`).join("")}</ol>`;
  const ask = (h, t, b) => `<aside class="po-ask"><div><p class="po-ask-k">${esc(h)}</p><p class="po-ask-t">${t}</p></div>${b}</aside>`;

  /* ---------------- Terms of Use ---------------- */
  function terms() {
    const T = P.terms;
    return `${top("Terms of Use", esc(T.lead), "main-block")}
      ${band("white", `<div class="ax-sec-h">${kick("Four terms")}<h2 class="ax-h2">What applies when you use this website</h2></div>${cards(T.clauses, "is-two")}`)}
      ${band("cream", `<div class="po-callout"><p class="po-callout-k">Linking to IIMB</p><p class="po-callout-t">${rich(T.note)}</p><p class="po-callout-s">Read with the <a class="ulink" href="disclaimer.html">Disclaimer</a> and the <a class="ulink" href="copyright-policy.html">Copyright Policy</a>.</p></div>`)}
      ${src(T.src)}`;
  }

  /* ---------------- Disclaimer ---------------- */
  function disclaimer() {
    const D = P.disclaimer;
    return `${top("Disclaimer", "This website is for information only. Here is what IIMB does and does not take responsibility for.", "main-gate")}
      ${band("white", `<div class="po-split"><nav class="po-toc" aria-label="On this page"><p class="ax-k">On this page</p><ol>${D.paras.map(([h], i) => `<li><a href="#d-${i + 1}"><span class="num">${n2(i + 1)}</span>${esc(h)}</a></li>`).join("")}</ol></nav>
        <div class="po-list">${D.paras.map(([h, t], i) => `<section class="po-item" id="d-${i + 1}"><p class="po-card-n num" aria-hidden="true">${n2(i + 1)}</p><div><h2 class="po-item-h">${esc(h)}</h2><p>${rich(t)}</p></div></section>`).join("")}</div></div>`)}
      ${src(D.src)}`;
  }

  /* ---------------- Copyright Policy ---------------- */
  function copyright() {
    const C = P.copyright;
    return `${top("Copyright Policy", esc(C.lead), "library-hall", `<p class="ax-acts">${mailBtn("Ask permission to reuse")}</p>`)}
      ${band("white", `<div class="ax-sec-h">${kick("Using material from this website")}<h2 class="ax-h2">The rules at a glance</h2></div>${cards(C.rules)}`)}
      ${band("cream", `<div class="po-claim"><div><p class="ax-k">Reporting an infringement</p><h2 class="ax-h2">What to include in a claim</h2><p class="po-claim-t">${rich(C.claim)}</p></div>
        <ol class="po-steps">${C.claimItems.map((x, i) => `<li><span class="num">${i + 1}</span><p>${esc(x)}</p></li>`).join("")}</ol></div>
        <p class="po-law"><span class="po-law-k">Governing law</span>${esc(C.law)}</p>`)}
      ${src(C.src)}`;
  }

  /* ---------------- Accessibility Statement ---------------- */
  function accessibility() {
    const A = P.accessibility;
    return `${top("Accessibility Statement", esc(A.lead), "library-commons", `<p class="ax-acts"><a class="btn ghost" href="help.html"><span>Help with using the site</span>${icon("arrow")}</a></p>`)}
      ${band("white", `<div class="ax-sec-h">${kick("Our commitment")}<h2 class="ax-h2">A website for every visitor</h2></div>${cards(A.points, "is-two")}`)}
      ${band("cream", ask("Found a problem?", rich(A.contact), mailBtn("Report an accessibility problem")))}
      ${src(A.src)}`;
  }

  /* ---------------- Help ---------------- */
  function help() {
    const H = P.help;
    const T = [["Sections of this website", `<p>${esc(H.sections.replace(/:.*$/, ":"))}</p><ul class="po-tags">${H.sectionList.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`],
      ["Text size", `<p>${esc(H.textSize)}</p><div class="ul-table po-table"><table><thead><tr><th scope="col">Icon</th><th scope="col">Option</th><th scope="col">What it does</th><th scope="col"><span class="jg-vh">Try it</span></th></tr></thead><tbody>${H.textIcons.map(([g, n, d, v]) => `<tr><td><span class="po-glyph">${esc(g)}</span></td><td>${esc(n)}</td><td>${esc(d)}</td><td><button class="po-try" type="button" data-fs="${v}">Try it</button></td></tr>`).join("")}</tbody></table></div>`],
      ["Accessibility options", `<p>To change the text size using the Accessibility Options page:</p><ol class="po-steps is-inline">${H.optionsSteps.map((x, i) => `<li><span class="num">${i + 1}</span><p>${esc(x)}</p></li>`).join("")}</ol>`],
      ["Change content language", `<p>${rich(H.language)}</p><p class="ax-acts"><button class="btn ghost" type="button" data-lang-toggle><span>हिन्दी / English</span></button></p>`],
      ["Search facility", `<p>${esc(H.search)}</p><p class="po-sub">Searching tips</p><ul class="po-tips">${H.searchTips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="ax-acts"><a class="btn ghost" href="search.html"><span>Search this site</span>${icon("arrow")}</a></p>`],
      ["Viewing information in various file formats", `<p>${esc(H.formats)}</p><div class="ul-table po-table"><table><thead><tr><th scope="col">Document type</th><th scope="col">Download</th></tr></thead><tbody>${H.formatTable.map(([t, ls]) => `<tr><th scope="row">${esc(t)}</th><td>${ls.map(([l, u]) => ext(u, `${esc(l)}${icon("arrow-up")}`, "po-dl")).join("")}</td></tr>`).join("")}</tbody></table></div><p class="po-note">External websites that open in a new window.</p>`],
      ["Changing the contrast scheme", `<p>${esc(H.contrast)}</p><div class="po-opts">${H.contrastOpts.map(([h, t]) => `<div class="po-opt"><h4>${esc(h)}</h4><p>${esc(t)}</p></div>`).join("")}</div>`],
      ["Promotional banners", `<p>${esc(H.banners.replace(/ File format:.*$/, ""))}</p><ul class="po-tags">${["GIF", "JPEG", "PNG"].map((x) => `<li>${x}</li>`).join("")}</ul>`]];
    return `${top("Help", esc(H.lead), "lawn", `<p class="ul-lead po-lead2">${esc(H.lead2)}</p>`)}
      ${band("white", `<div class="po-split"><nav class="po-toc" aria-label="Help topics"><p class="ax-k">Help topics</p><ol>${T.map(([h], i) => `<li><a href="#h-${i + 1}"><span class="num">${n2(i + 1)}</span>${esc(h)}</a></li>`).join("")}</ol></nav>
        <div class="po-list">${T.map(([h, b], i) => `<section class="po-item is-help" id="h-${i + 1}"><p class="po-card-n num" aria-hidden="true">${n2(i + 1)}</p><div><h2 class="po-item-h">${esc(h)}</h2>${b}</div></section>`).join("")}</div></div>`)}
      ${band("cream", ask("Still stuck?", "Tell us what was hard to find or use.", `<a class="btn" href="feedback.html"><span>Send feedback</span>${icon("arrow")}</a>`))}
      ${src(H.src)}`;
  }

  /* ---------------- Feedback ---------------- */
  function feedback() {
    const F = P.feedback, inst = I.institute || {};
    const field = ([id, label, type, ac]) => `<div class="po-f${type === "textarea" ? " is-wide" : ""}"><label for="fb-${id}">${esc(label)} <span class="po-req" aria-hidden="true">*</span></label>${type === "textarea" ? `<textarea id="fb-${id}" name="${id}" rows="6" required></textarea>` : `<input id="fb-${id}" name="${id}" type="${type}" autocomplete="${ac}" required>`}<p class="po-err" id="fb-${id}-e" hidden></p></div>`;
    return `${top("Feedback", "Share a comment, question or suggestion about IIM Bangalore or this website.", "amphitheatre")}
      ${band("white", `<div class="po-fb"><form class="po-form" novalidate data-fb><p class="po-form-k">All fields are required <span class="po-req" aria-hidden="true">*</span></p><div class="po-fields">${F.fields.map(field).join("")}</div>
          <div class="po-form-f"><button class="btn" type="submit"><span>Send feedback</span>${icon("arrow")}</button><p class="po-note">Opens your e-mail app with this message addressed to ${esc(F.to)}. You can also use the ${ext(F.src, "form on iimb.ac.in", "ulink")}.</p></div>
          <p class="po-ok" role="status" hidden></p></form>
        <aside class="po-reach"><p class="ax-k">Other ways to reach IIMB</p>
          <div class="po-reach-b"><h3>Write</h3><p><a class="ulink" href="mailto:${F.to}">${esc(F.to)}</a></p></div>
          <div class="po-reach-b"><h3>Call</h3><p><a class="ulink" href="tel:+918026993000">+91-80-26993000</a><br><a class="ulink" href="tel:+918026582450">+91-80-26582450</a></p></div>
          <div class="po-reach-b"><h3>Visit</h3><address>Indian Institute of Management Bangalore<br>Bannerghatta Road, Bengaluru<br>India - 560076</address></div></aside></div>`)}
      ${src(F.src)}`;
  }

  const R = { terms, disclaimer, copyright, accessibility, help, feedback };
  $("[data-policy]").innerHTML = R[PAGE]();

  /* in-page jumps; the contents list follows the reading */
  $$('a[href^="#"]').forEach((x) => x.addEventListener("click", (e) => { const t = x.getAttribute("href"); if (t.length > 1 && $(t)) { e.preventDefault(); J.scrollTo(t); } }));
  const toc = $$(".po-toc a");
  if (toc.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) toc.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
    $$(".po-item").forEach((s) => io.observe(s));
  }

  /* feedback: check each field, then hand the message to the visitor's e-mail app */
  const form = $("[data-fb]");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    let first = null;
    $$("input, textarea", form).forEach((f) => {
      const err = $(`#${f.id}-e`), v = f.value.trim();
      const msg = !v ? `Please enter your ${f.previousElementSibling.firstChild.textContent.trim().toLowerCase()}.` : f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Please enter a valid e-mail address." : f.type === "tel" && !/^[+\d][\d\s-]{6,}$/.test(v) ? "Please enter a valid phone number." : "";
      err.textContent = msg; err.hidden = !msg; f.setAttribute("aria-invalid", String(!!msg)); if (msg) f.setAttribute("aria-describedby", err.id); else f.removeAttribute("aria-describedby");
      if (msg && !first) first = f;
    });
    if (first) { first.focus(); return; }
    const v = (n) => form.elements[n].value.trim();
    const body = `${v("comment")}\n\n${v("name")}\n${v("email")}\n${v("phone")}`;
    location.href = `mailto:${P.feedback.to}?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(body)}`;
    const ok = $(".po-ok", form); ok.hidden = false; ok.textContent = `Your e-mail app should now open with your message to ${P.feedback.to}. Press send there to deliver it.`;
  });
})();
