/* IIMB Archives (archives.html), 10 Dec 2026. Every section and sub-section of https://www.iimb.ac.in/archives/,
   in its order: Introduction · Timeline · Oral Histories · Photographs · People (IIMB Directors) · Golden Jubilee
   (Films, Publications, Song, Interviews) · Silver Jubilee · Documents (Annual Reports, Other Documents) · Snippets ·
   In Memoriam · Contact Us. All text, photographs and videos from the official Archives (data/archives.js).
   Each interview opens with its full record and every snippet; each album opens with all its photographs. Videos
   load only when played. The tag at the right lists every section and sub-section. */
(() => {
  const { I, $, $$, esc, icon } = J;
  const A = I.archives;
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const btn = (u, t, cls = "") => ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`, `btn ${cls}`);
  const n2 = (i) => String(i).padStart(2, "0");
  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  /* a video shows its still and a play button; the player loads only when it is played */
  const vid = (id, label, cls = "") => id ? `<div class="ar-yt ${cls}"><button type="button" class="ar-yt-b" data-yt="${esc(id)}" aria-label="Play video: ${esc(label)}"><img src="${ytThumb(id)}" alt="" loading="lazy" decoding="async"><span class="ar-yt-p" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button></div>` : "";
  let secN = 0;
  const head = (k, t, sub) => `<header class="ar-head"><p class="ar-k"><span class="num">${n2(++secN)}</span>${esc(k)}</p><h2 class="ar-h2" data-split>${esc(t)}</h2>${sub ? `<p class="ar-lede">${esc(sub)}</p>` : ""}</header>`;
  const subHead = (k, t) => `<header class="ar-head ar-head-s"><p class="ar-k">${esc(k)}</p><h3 class="ar-h3">${esc(t)}</h3></header>`;
  const sec = (id, tone, inner, label) => `<section class="ar-sec ar-${tone}" id="${id}" data-keep-bg aria-label="${esc(label)}"><div class="wrap">${inner}</div></section>`;
  const paras = (a, cls = "ar-p") => a.map((p) => `<p class="${cls}">${esc(p)}</p>`).join("");
  const email = `<a class="ulink" href="mailto:${A.contact.email}">${A.contact.email}</a>`;
  const mailText = (t) => esc(t).replace(/archives\[at\]iimb\[dot\]ac\[dot\]in/g, email);

  function render() {
    document.body.classList.add("ar-page");
    /* cover: the Archives' own photographs crossfading, the name, and every section as a chip */
    const NAV = [["intro", "Home"], ["timeline", "Timeline"], ["oral", "Oral Histories"], ["photographs", "Photographs"], ["people", "People"], ["golden-jubilee", "Golden Jubilee"], ["silver-jubilee", "Silver Jubilee"], ["documents", "Documents"], ["snippets", "Snippets"], ["memoriam", "In Memoriam"], ["contact", "Contact Us"]];
    const cover = `<header class="ar-hero" data-keep-bg>
      <div class="ar-hero-film" aria-roledescription="slideshow" aria-label="Photographs from the IIMB Archives">${A.slides.map(([s, a], i) => `<figure class="ar-slide${i ? "" : " on"}"><img src="${esc(s)}" alt="${esc(a)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></figure>`).join("")}
        <p class="ar-slide-cap" aria-live="polite">${esc(A.slides[0][1])}</p></div>
      <div class="wrap ar-hero-in">
        <p class="ar-hero-k">Indian Institute of Management Bangalore</p>
        <h1 class="ar-hero-t">IIMB Archives</h1>
        <nav class="ar-chips" aria-label="Sections of the IIMB Archives">${NAV.map(([id, t]) => `<a href="#${id}" data-ar-go="${id}">${esc(t)}</a>`).join("")}</nav>
      </div></header>`;

    const intro = sec("intro", "white", `${head("Home", "Introduction to IIMB Archives")}
      <div class="ar-intro">${paras(A.intro.slice(0, -1).map((p) => p))}<p class="ar-p">${mailText(A.intro[A.intro.length - 1])}</p></div>`, "Introduction to IIMB Archives");

    const timeline = sec("timeline", "cream", `${head("Timeline", "50 Years of IIMB: Timeline")}
      <ol class="ar-tl" data-rail>${A.timeline.pages.map((s, i) => `<li><button type="button" class="ar-tl-p" data-ar-tl="${i}" aria-label="Open page ${i + 1} of the timeline"><img src="${esc(s)}" alt="50 Years of IIMB: Timeline, page ${i + 1}" loading="lazy" decoding="async"><span class="num">${n2(i + 1)}</span></button></li>`).join("")}</ol>
      <p class="ar-acts">${btn(A.timeline.hindi, "Timeline in Hindi", "ghost")} <a class="btn ghost" href="about.html#timeline"><span>Milestones on About IIMB</span>${icon("arrow")}</a></p>`, "Timeline");

    const pcard = (p, kind) => `<li><button type="button" class="ar-pc" data-ar-person="${kind}:${esc(p.id)}"><span class="ar-pc-img"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async"></span><span class="ar-pc-n">${esc(p.name)}</span><span class="ar-pc-r">${esc(p.role)}</span><span class="ar-pc-s">${p.sn.length} ${p.sn.length === 1 ? "snippet" : "snippets"}${icon("arrow")}</span></button></li>`;
    const [ohLead, ...ohRest] = A.oral.intro;
    const oral = sec("oral", "white", `${head("Oral Histories", "IIMB Oral History Narratives")}
      <div class="ar-2"><div>${paras([ohLead])}${paras(ohRest.slice(0, 2).map((x) => x), "ar-p")}</div><aside class="ar-note">${ohRest.slice(2).map((p) => `<p>${mailText(p)}</p>`).join("")}</aside></div>
      <ul class="ar-people">${A.oral.people.map((p) => pcard(p, "oral")).join("")}</ul>`, "Oral Histories");

    const photos = sec("photographs", "cream", `${head("Photographs", "Photographs")}
      <ul class="ar-albums">${A.albums.map((a, i) => `<li><button type="button" class="ar-al" data-ar-album="${i}"><span class="ar-al-img"><img src="${esc(a.cover)}" alt="" loading="lazy" decoding="async"></span><span class="ar-al-t">${esc(a.t)}</span><span class="ar-al-n">${a.items.length} ${a.items.length === 1 ? "photograph" : "photographs"}${icon("arrow")}</span></button></li>`).join("")}</ul>`, "Photographs");

    const people = sec("people", "white", `${head("People", "People")}
      <div id="directors" class="ar-subsec">${subHead("People", "IIMB Directors")}
        <p class="ar-p ar-span">IIMB Directors &amp; In-charge Directors (${esc(A.directors.span)})</p>
        <ol class="ar-dirs">${A.directors.list.map(([n, t, im]) => `<li><span class="ar-dir-img"><img src="${esc(im)}" alt="${esc(n)}" loading="lazy" decoding="async"></span><span class="ar-dir-n">${esc(n)}</span><span class="ar-dir-t num">${esc(t)}</span></li>`).join("")}</ol>
        <p class="ar-acts">${btn(A.directors.chart, "IIMB Directors list (chart)", "ghost")}</p></div>`, "People");

    const films = `<div id="films" class="ar-subsec">${subHead("Golden Jubilee", "Golden Jubilee Films")}${paras(A.filmsIntro || [])}
      <div class="ar-films">${A.films.map((g) => `<article class="ar-film${g.v.length > 1 ? " is-2" : ""}"><h4 class="ar-h4">${esc(g.h)}</h4>${paras(g.p)}<div class="ar-film-v">${g.v.map(([id, cap]) => `<figure>${vid(id, cap || g.h)}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`).join("")}</div></article>`).join("")}</div></div>`;
    const pubs = `<div id="publications" class="ar-subsec">${subHead("Golden Jubilee", "Golden Jubilee Publications")}
      <div class="ar-pubs">${A.pubs.map((b) => `<article class="ar-pub"><figure class="ar-pub-c"><img src="${esc(b.cover)}" alt="Cover: ${esc(b.t)}" loading="lazy" decoding="async"></figure><div class="ar-pub-b"><h4 class="ar-h4">${esc(b.t)}</h4>${paras(b.p)}<figure class="ar-pub-e"><img src="${esc(b.img)}" alt="${esc(b.t)}: book release" loading="lazy" decoding="async"></figure><p class="ar-acts">${b.read ? btn(b.read, "Read the book", "") : ""}</p></div></article>`).join("")}</div></div>`;
    const song = `<div id="song" class="ar-subsec">${subHead("Golden Jubilee", "Golden Jubilee Song")}
      <div class="ar-2 ar-song"><div>${paras(A.song.p)}<dl class="ar-dl">${A.song.credits.map((c) => { const [k, ...v] = c.split(":"); return `<div><dt>${esc(k.trim())}</dt><dd>${esc(v.join(":").trim())}</dd></div>`; }).join("")}</dl></div>${vid(A.song.v, "Golden Jubilee Song", "ar-yt-lg")}</div></div>`;
    const [giLead, ...giRest] = A.interviews.intro;
    const gi = `<div id="interviews" class="ar-subsec">${subHead("Golden Jubilee", "Golden Jubilee Interviews")}
      <div class="ar-2"><div>${paras([giLead])}</div><aside class="ar-note">${paras(giRest, "")}</aside></div>
      <ul class="ar-people ar-people-gi">${A.interviews.people.map((p) => pcard(p, "gi")).join("")}</ul></div>`;
    const golden = sec("golden-jubilee", "cream", `${head("Golden Jubilee", "Golden Jubilee", "Films, publications, the IIMB Song and interviews from the Golden Jubilee year, 2023.")}${films}${pubs}${song}${gi}`, "Golden Jubilee");

    const silver = sec("silver-jubilee", "white", `${head("Silver Jubilee", "Silver Jubilee Volume")}
      <div class="ar-silver"><div class="ar-silver-c">${A.silver.imgs.map((s) => `<img src="${esc(s)}" alt="Silver Jubilee book cover" loading="lazy" decoding="async">`).join("")}</div><div>${paras(A.silver.p.slice(0, 2))}<blockquote class="ar-abs">${paras(A.silver.p.slice(2))}</blockquote></div></div>`, "Silver Jubilee");

    const documents = sec("documents", "cream", `${head("Documents", "Documents")}
      <div id="annual-reports" class="ar-subsec">${subHead("Documents", "Annual Reports 1973 – 2010")}
        <ul class="ar-reports">${A.reports.map(([y, u]) => `<li>${ext(u, `<span class="num">${esc(y)}</span><span class="ar-rep-k">Annual Report · PDF</span>`, "ar-rep")}</li>`).join("")}</ul></div>
      <div id="other-documents" class="ar-subsec">${subHead("Documents", "Other Documents")}
        <ol class="ar-docs">${A.docs.map(([t, u], i) => `<li>${ext(u, `<span class="num">${n2(i + 1)}</span><span class="ar-doc-t">${esc(t)}</span>${icon("arrow-up")}`, "ar-doc")}</li>`).join("")}</ol></div>`, "Documents");

    const snLink = (t, links) => { let h = esc(t); links.forEach(([lt, u]) => { if (lt && t.includes(lt)) h = h.replace(esc(lt), ext(u, esc(lt), "ulink")); }); if (!links.some(([lt]) => lt && t.includes(lt))) links.forEach(([lt, u]) => { h += " " + ext(u, esc(lt || "Open"), "ulink"); }); return h; };
    const snippets = sec("snippets", "white", `${head("Snippets", "Snippets from the IIMB Archives", A.snipIntro)}
      <div class="ar-snips">${A.snippets.map((m, i) => `<details class="ar-snip"${i ? "" : " open"}><summary><span class="ar-snip-m">${esc(m.m)}</span><span class="ar-snip-i" aria-hidden="true"></span></summary><div class="ar-snip-b">${m.b.map(([t, links, img, v]) => img ? `<figure class="ar-snip-f"><img src="${esc(img)}" alt="" loading="lazy" decoding="async"></figure>` : v ? vid(v, m.m) : /^\d+\.\s/.test(t) && t.length < 90 ? `<h4 class="ar-snip-h">${esc(t)}</h4>` : `<p>${snLink(t, links)}</p>`).join("")}</div></details>`).join("")}</div>`, "Snippets");

    const memoriam = sec("memoriam", "cream", `${head("In Memoriam", "IIMB Memoriam")}
      <div class="ar-mem">${A.memoriam.imgs.map((s) => `<figure><img src="${esc(s)}" alt="IIMB Memoriam" loading="lazy" decoding="async"></figure>`).join("")}</div>
      <p class="ar-acts">${btn(A.memoriam.u, "View Flippable Version", "")}</p>`, "In Memoriam");

    const plist = (a) => `<ul class="ar-plist">${a.map(([n, r]) => `<li><span class="ar-pl-n">${esc(n)}</span><span class="ar-pl-r">${esc(r)}</span></li>`).join("")}</ul>`;
    const contact = sec("contact", "white", `${head("Contact Us", "Contact Us")}
      <div class="ar-contact"><address class="ar-addr">${A.contact.addr.map((l, i) => i ? esc(l) : `<b>${esc(l)}</b>`).join("<br>")}<br>${email}</address>
        <div><h3 class="ar-h4">People</h3>${plist(A.contact.people)}<h3 class="ar-h4">Previous IIMB History &amp; Archives Project Team Members</h3>${plist(A.contact.past)}</div></div>
      <p class="src ar-src">All content from the ${ext(A.src, "IIMB Archives", "ulink")}, Indian Institute of Management Bangalore.</p>`, "Contact Us");

    $("[data-archives]").innerHTML = cover + intro + timeline + oral + photos + people + golden + silver + documents + snippets + memoriam + contact
      + `<dialog class="ar-dlg" data-ar-dlg aria-labelledby="ar-dlg-h"><div class="ar-dlg-bar"><p class="ar-dlg-k" data-ar-dlg-k></p><button type="button" class="ar-dlg-x" data-ar-close aria-label="Close">${icon("close")}</button></div><div class="ar-dlg-body" data-ar-body data-lenis-prevent tabindex="-1"></div></dialog>`;
  }

  /* the pop-up: an interview's full record, an album, or a timeline page */
  function wire() {
    const dlg = $("[data-ar-dlg]"), body = $("[data-ar-body]");
    const open = (k, html) => { $("[data-ar-dlg-k]").textContent = k; body.innerHTML = html; if (!dlg.open) { dlg.showModal(); J.lenis && J.lenis.stop(); } body.scrollTop = 0; body.focus({ preventScroll: true }); };
    dlg.addEventListener("close", () => { if (!dlg.open) { body.innerHTML = ""; J.lenis && J.lenis.start(); } });
    $("[data-ar-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

    const person = (p, kind) => `<article class="ar-iv"><header class="ar-iv-h"><img src="${esc(p.img)}" alt="" decoding="async"><div><h2 class="ar-iv-t" id="ar-dlg-h">${esc(p.h || p.name)}</h2><p class="ar-iv-r">${esc(p.name)} · ${esc(p.role)}</p></div></header>
      <div class="ar-iv-main">${vid(p.main, p.h || p.name, "ar-yt-lg")}<div class="ar-iv-bio">${p.bio.map((x) => `<p>${esc(x)}</p>`).join("")}</div></div>
      ${p.meta.length ? `<dl class="ar-dl ar-iv-meta">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${p.sn.length ? `<h3 class="ar-iv-sh">Snippets from the interview <span class="num">${p.sn.length}</span></h3><ol class="ar-sns">${p.sn.map(([t, d, id], i) => `<li class="ar-sn">${vid(id, t)}<p class="ar-sn-t"><span class="num">${n2(i + 1)}</span>${esc(t)}</p>${d ? `<p class="ar-sn-d">${esc(d)}</p>` : ""}</li>`).join("")}</ol>` : ""}
      <p class="src">From ${ext(p.u, kind === "gi" ? "Golden Jubilee Interviews, IIMB Archives" : "IIMB Oral History Narratives, IIMB Archives", "ulink")}.</p></article>`;
    $$("[data-ar-person]").forEach((b) => b.addEventListener("click", () => {
      const [kind, id] = b.dataset.arPerson.split(":"); const p = (kind === "gi" ? A.interviews : A.oral).people.find((x) => x.id === id);
      open(kind === "gi" ? "Golden Jubilee Interviews" : "Oral History Narratives", person(p, kind));
    }));
    $$("[data-ar-album]").forEach((b) => b.addEventListener("click", () => {
      const a = A.albums[+b.dataset.arAlbum];
      open("Photographs", `<h2 class="ar-iv-t ar-al-h" id="ar-dlg-h">${esc(a.t)}</h2><ul class="ar-gal">${a.items.map(([s, c]) => `<li><figure><img src="${esc(s)}" alt="${esc(c)}" loading="lazy" decoding="async"><figcaption>${esc(c)}</figcaption></figure></li>`).join("")}</ul><p class="src">From ${ext(a.u, "Photographs, IIMB Archives", "ulink")}.</p>`);
    }));
    const tlPage = (i) => open(`Timeline · page ${i + 1} of ${A.timeline.pages.length}`, `<h2 class="jg-vh" id="ar-dlg-h">50 Years of IIMB: Timeline, page ${i + 1}</h2><div class="ar-tlv"><button type="button" class="ar-tlv-n" data-tl-go="${i - 1}" ${i ? "" : "disabled"} aria-label="Previous page">${icon("arrow")}</button><img src="${esc(A.timeline.pages[i])}" alt="50 Years of IIMB: Timeline, page ${i + 1}"><button type="button" class="ar-tlv-n is-next" data-tl-go="${i + 1}" ${i < A.timeline.pages.length - 1 ? "" : "disabled"} aria-label="Next page">${icon("arrow")}</button></div>`);
    $$("[data-ar-tl]").forEach((b) => b.addEventListener("click", () => tlPage(+b.dataset.arTl)));
    body.addEventListener("click", (e) => { const g = e.target.closest("[data-tl-go]"); if (g) tlPage(+g.dataset.tlGo); });

    /* videos: the player replaces the still when played; only one plays at a time */
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-yt]"); if (!b) return;
      $$(".ar-yt iframe").forEach((f) => { const w = f.closest(".ar-yt"); if (w && w._b) { f.replaceWith(w._b); } });
      const w = b.closest(".ar-yt"); w._b = b;
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.title = b.getAttribute("aria-label").replace("Play video: ", "");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.loading = "lazy";
      b.replaceWith(f);
    });

    /* cover slideshow, the caption following the photograph */
    const sl = $$(".ar-slide"), cap = $(".ar-slide-cap"); let k = 0;
    if (sl.length > 1 && !J.rm) setInterval(() => { if (document.hidden) return; sl[k].classList.remove("on"); k = (k + 1) % sl.length; sl[k].classList.add("on"); cap.textContent = A.slides[k][1]; }, 5000);
    $$("[data-ar-go]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#" + a.dataset.arGo); history.replaceState(null, "", "#" + a.dataset.arGo); }));
    J.dragRail && J.dragRail($(".ar-tl"));

    /* the tag: every section, with its sub-sections under it */
    J.hangIndex && J.hangIndex([
      { id: "intro", t: "Home" }, { id: "timeline", t: "Timeline" }, { id: "oral", t: "Oral Histories" }, { id: "photographs", t: "Photographs" },
      { id: "people", t: "People" }, { id: "directors", t: "IIMB Directors", sub: 1 },
      { id: "golden-jubilee", t: "Golden Jubilee" }, { id: "films", t: "Golden Jubilee Films", sub: 1 }, { id: "publications", t: "Golden Jubilee Publications", sub: 1 }, { id: "song", t: "Golden Jubilee Song", sub: 1 }, { id: "interviews", t: "Golden Jubilee Interviews", sub: 1 },
      { id: "silver-jubilee", t: "Silver Jubilee" },
      { id: "documents", t: "Documents" }, { id: "annual-reports", t: "Annual Reports 1973–2010", sub: 1 }, { id: "other-documents", t: "Other Documents", sub: 1 },
      { id: "snippets", t: "Snippets" }, { id: "memoriam", t: "In Memoriam" }, { id: "contact", t: "Contact Us" },
    ], { label: "IIMB Archives" });
  }

  render();
  wire();
  if (location.hash) { const t = $(location.hash); if (t) setTimeout(() => J.scrollTo(location.hash), 300); }
})();
