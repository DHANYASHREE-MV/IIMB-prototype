/* IIMB Archives (archives.html), 10 Dec 2026, third design. Every section of https://www.iimb.ac.in/archives/ in
   its order, each on its own page, each laid out for what it holds:
     Home ............ archives.html — the slideshow with its photographs as a filmstrip, the introduction, a bento index
     Timeline ........ ?s=timeline — a page viewer: the 11 official pages as thumbnails beside the open page
     Oral Histories .. ?s=oral — interviewees filtered by the decade they joined, with a search; each on its own page
                       (?s=oral&p=…): portrait, record, the full interview and every snippet as a playlist
     Photographs ..... ?s=photographs — a bento of the 11 albums; each album its own page (?s=photographs&a=…),
                       photographs in a masonry with a lightbox
     People .......... ?s=people — the IIMB Directors on a 1973–2026 tenure scale
     Golden Jubilee .. ?s=golden-jubilee — four doors; each part its own page (&t=films | publications | song |
                       interviews): a screening room, a bookshelf, the song, and the interviewees (each with a page)
     Silver Jubilee .. the volume, its covers fanned, the abstract as a quote
     Documents ....... annual reports as spines on decade shelves; other documents as numbered cards
     Snippets ........ a month rail beside the updates
     In Memoriam ..... the memorial pages framed, and the flippable book
     Contact Us ...... the address as a card, the team with their initials
   All text, photographs and videos from the official Archives (data/archives.js). Photographs are shown whole.
   Videos load only when played. The tag lists every section, with the parts of the page you are on under it. */
(() => {
  const { I, $, $$, esc, icon } = J;
  const A = I.archives;
  const Q = new URLSearchParams(location.search);
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener" data-keep>${t}</a>`;
  const btn = (u, t, cls = "") => ext(u, `<span>${esc(t)}</span>${icon("arrow-up")}`, `btn ${cls}`);
  const go = (h, t, cls = "btn") => `<a class="${cls}" href="${esc(h)}"><span>${esc(t)}</span>${icon("arrow")}</a>`;
  const n2 = (i) => String(i).padStart(2, "0");
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  /* a video shows its still and a play button; the player loads only when it is played */
  const vid = (id, label, cls = "") => id ? `<div class="ar-yt ${cls}"><button type="button" class="ar-yt-b" data-yt="${esc(id)}" aria-label="Play video: ${esc(label)}"><img src="${thumb(id)}" alt="" loading="lazy" decoding="async"><span class="ar-yt-p" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button></div>` : "";
  const email = `<a class="ulink" href="mailto:${A.contact.email}">${A.contact.email}</a>`;
  const mail = (t) => esc(t).replace(/archives\[at\]iimb\[dot\]ac\[dot\]in/g, email);
  const paras = (a, cls = "ax-p") => a.map((p) => `<p class="${cls}">${mail(p)}</p>`).join("");
  const band = (tone, inner, attrs = "") => `<section class="ax-band ax-${tone}" ${attrs}><div class="wrap">${inner}</div></section>`;
  const kick = (t) => `<p class="ax-k">${esc(t)}</p>`;
  const yearOf = (s) => +((String(s).match(/\b(19|20)\d{2}\b/) || [0])[0]);

  /* the sections, in the official order */
  const S = [
    { id: "timeline", t: "Timeline", h: "50 Years of IIMB: Timeline", img: A.timeline.pages[0], pos: "top", n: "The Milestones, 1973 – 2026" },
    { id: "oral", t: "Oral Histories", h: "IIMB Oral History Narratives", img: A.oral.people[0].img, n: plural(A.oral.people.length, "interview", "interviews") },
    { id: "photographs", t: "Photographs", h: "Photographs", img: A.albums[0].cover, n: plural(A.albums.length, "album", "albums") },
    { id: "people", t: "People", h: "IIMB Directors", img: A.directors.list[0][2], n: plural(A.directors.list.length, "director", "directors") },
    { id: "golden-jubilee", t: "Golden Jubilee", h: "Golden Jubilee", img: A.pubs[0].img, n: "Films · Publications · Song · Interviews" },
    { id: "silver-jubilee", t: "Silver Jubilee", h: "Silver Jubilee Volume", img: A.silver.imgs[1], n: "Management Perspectives, 1999" },
    { id: "documents", t: "Documents", h: "Documents", n: `${plural(A.reports.length, "annual report", "annual reports")} · ${plural(A.docs.length, "document", "documents")}` },
    { id: "snippets", t: "Snippets", h: "Snippets from the IIMB Archives", n: plural(A.snippets.length, "update", "updates") },
    { id: "memoriam", t: "In Memoriam", h: "IIMB Memoriam", img: A.memoriam.imgs[0], pos: "top", n: "Flippable book" },
    { id: "contact", t: "Contact Us", h: "Contact Us", n: "Address, email and the Archives team" },
  ];
  const GJ = [
    { id: "films", t: "Golden Jubilee Films", img: thumb(A.films[0].v[0][0]), n: plural(A.films.reduce((a, g) => a + g.v.length, 0), "film", "films") },
    { id: "publications", t: "Golden Jubilee Publications", img: A.pubs[1].cover, pos: "top", n: plural(A.pubs.length, "book", "books") },
    { id: "song", t: "Golden Jubilee Song", img: thumb(A.song.v), n: "The IIMB Song" },
    { id: "interviews", t: "Golden Jubilee Interviews", img: A.interviews.people[0].img, n: plural(A.interviews.people.length, "interview", "interviews") },
  ];
  // the Timeline now lives as the Milestones on About IIMB: the menu goes there, and the old address forwards there
  const url = (s, extra = "") => (s === "timeline" && !extra ? "about.html#timeline" : s ? `archives.html?s=${s}${extra}` : "archives.html");
  if (Q.get("s") === "timeline") { location.replace("about.html#timeline"); return; }

  /* more photographs, beside the 11 official albums: every photograph already on this site that comes from
     iimb.ac.in, grouped as albums (the timeline's own photographs, the Archives slideshow, and the official campus,
     campus-life and programme photographs) */
  const biggest = (p) => p.src[Object.keys(p.src).sort((a, b) => b - a)[0]];
  const fromKeys = (keys) => keys.map((k) => J.photo(k)).filter(Boolean).map((p) => [biggest(p), p.caption || p.alt]);
  const cut = (t) => (t.length > 140 ? t.slice(0, t.lastIndexOf(" ", 137)) + "…" : t);
  const TLP = [];
  (I.timelineOfficial || []).forEach((e) => {
    const era = e.era.replace("-", "–");
    e.items.forEach((it) => (it.ph || []).forEach((ph) => TLP.push([ph.src, `${era}: ${cut(it.t)}`])));
    e.photos.forEach((ph) => TLP.push([ph.src, `From the IIMB timeline, ${era}`]));
  });
  const MORE = [
    { id: "timeline-photos", t: "From the 50 Years timeline", items: TLP, u: "https://www.iimb.ac.in/archives/timeline.php" },
    { id: "slideshow", t: "The IIMB Archives slideshow", items: A.slides, u: A.src },
    { id: "early-years", t: "The early years", items: fromKeys(["archive-inauguration", "archive-groundbreaking", "archive-class", "archive-site", "archive-construction", "archive-plaque", "doshi"]), u: A.src },
    { id: "campus-today", t: "The campus today", items: fromKeys(["aerial", "pergola", "stone-bougainvillea", "main-block", "main-gate", "lawn", "library-hall", "library-commons", "amphitheatre", "corridor", "columns", "pergola-light", "hr-ee-avenue", "hr-ee-corridor", "hr-about-avenue", "auditorium"]), u: "https://www.iimb.ac.in/" },
    { id: "campus-life", t: "Campus life", items: fromKeys(["sport", "hockey", "music", "unmaad", "cafeteria", "art", "pgp-cohort", "ug", "hr-recruiters", "hr-exchange", "diversity", "sustainability"]), u: "https://www.iimb.ac.in/" },
    { id: "programmes", t: "Programmes and cohorts", items: fromKeys(["hr-pgp-batch", "hr-pgp-group", "hr-pgpba-class", "hr-epgp-batch", "hr-epgp-group", "hr-epgp-paris", "hr-epgp-essec", "hr-pgpem-batch", "hr-pgpem-steps", "hr-pgppm-class", "hr-pgppm-batch", "hr-predoc-steps", "hr-predoc-walk", "phd", "exec-ed", "pgppm", "predoc", "women-leadership"]), u: "https://www.iimb.ac.in/" },
  ].filter((a) => a.items.length).map((a) => ({ ...a, cover: a.items[0][0], more: 1 }));
  const ALBUMS = A.albums.concat(MORE);
  const si = S.findIndex((x) => x.id === Q.get("s"));
  const here = si >= 0 ? S[si] : null;

  /* the band at the top of a page: crumbs, the title, a line, and the official menu (the page you are on in red) */
  const menu = `<nav class="ax-menu" aria-label="IIMB Archives"><a href="${url()}"${here ? "" : ' aria-current="page"'}>Home</a>${S.map((x) => `<a href="${url(x.id)}"${here === x ? ' aria-current="page"' : ""}>${esc(x.t)}</a>`).join("")}</nav>`;
  const top = (crumbs, title, line, extra = "") => `<header class="ax-top" data-keep-bg><div class="wrap">
      <p class="ax-crumbs"><a href="${url()}">IIMB Archives</a>${crumbs.map(([t, h]) => `<span aria-hidden="true">/</span>${h ? `<a href="${h}">${esc(t)}</a>` : esc(t)}`).join("")}</p>
      <h1 class="ax-title">${esc(title)}</h1>${line ? `<p class="ax-line">${esc(line)}</p>` : ""}${extra}${menu}</div></header>`;
  const pn = (prev, next) => `<nav class="ax-pn wrap" aria-label="Previous and next">${prev ? `<a class="ax-pn-a" href="${prev[1]}"><span class="ax-pn-k">Previous</span><span class="ax-pn-t">${esc(prev[0])}</span></a>` : "<span></span>"}${next ? `<a class="ax-pn-a is-next" href="${next[1]}"><span class="ax-pn-k">Next</span><span class="ax-pn-t">${esc(next[0])}</span></a>` : ""}</nav>`;
  const secPn = () => pn(si > 0 ? [S[si - 1].t, url(S[si - 1].id)] : ["Home", url()], si < S.length - 1 ? [S[si + 1].t, url(S[si + 1].id)] : null);

  /* ================= Home ================= */
  function home() {
    const slides = `<div class="ax-show" data-show aria-roledescription="slideshow" aria-label="Photographs from the IIMB Archives">
        <div class="ax-show-stage">${A.slides.map(([s, a], i) => `<figure class="ax-slide${i ? "" : " on"}"><img src="${esc(s)}" alt="${esc(a)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" width="1920" height="800"></figure>`).join("")}
          <p class="ax-show-cap" data-show-cap aria-live="polite">${esc(A.slides[0][1])}</p></div>
        <div class="ax-strip" role="tablist" aria-label="Choose a photograph">${A.slides.map(([s, a], i) => `<button type="button" role="tab" class="ax-strip-b${i ? "" : " on"}" data-show-i="${i}" aria-selected="${i ? "false" : "true"}" aria-label="${esc(a)}"><img src="${esc(s)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div></div>`;
    const [lead, ...rest] = A.intro;
    /* bento: big tiles for the sections with most to see */
    const SIZE = { timeline: "tall", oral: "wide", photographs: "big", "golden-jubilee": "wide" };
    const tiles = S.map((x, i) => `<li class="ax-tile ax-tile-${SIZE[x.id] || "std"}${x.img ? "" : " no-img"}"><a href="${url(x.id)}">${x.img ? `<span class="ax-tile-img${x.pos ? " pos-" + x.pos : ""}"><img src="${esc(x.img)}" alt="" loading="lazy" decoding="async"></span>` : ""}<span class="ax-tile-b"><span class="ax-tile-n num">${n2(i + 1)}</span><span class="ax-tile-t">${esc(x.t)}</span><span class="ax-tile-s">${esc(x.n)}</span></span>${icon("arrow")}</a></li>`).join("");
    return `<header class="ax-home-top" data-keep-bg>${slides}<div class="wrap ax-home-in"><div><p class="ax-crumbs">Indian Institute of Management Bangalore</p><h1 class="ax-title ax-title-xl">IIMB Archives</h1></div>${menu}</div></header>
      ${band("cream", `<div class="ax-intro ax-intro2"><div class="ax-intro-l">${kick("Home · Introduction to IIMB Archives")}<p class="ax-lead">${esc(lead)}</p></div><div class="ax-intro-cols">${paras(rest)}</div></div>`, 'id="intro"')}
      ${band("white", `<div class="ax-sec-h">${kick("The Archives")}<h2 class="ax-h2">Explore the Archives</h2></div><ul class="ax-bento">${tiles}</ul>`, 'id="explore"')}`;
  }

  /* ================= Timeline: a page viewer ================= */
  const timeline = () => `${top([["Timeline"]], here.h, here.n)}
    ${band("cream", `<div class="ax-viewer" data-viewer>
      <ol class="ax-thumbs" aria-label="Pages">${A.timeline.pages.map((s, i) => `<li><button type="button" class="ax-thumb${i ? "" : " on"}" data-page="${i}" aria-label="Page ${i + 1}"${i ? "" : ' aria-current="true"'}><img src="${esc(s)}" alt="" loading="lazy" decoding="async"><span class="num">${n2(i + 1)}</span></button></li>`).join("")}</ol>
      <figure class="ax-page"><div class="ax-page-bar"><button type="button" class="ax-round" data-page-step="-1" aria-label="Previous page">${icon("chev-l")}</button><p class="num" data-page-n>Page 01 of ${n2(A.timeline.pages.length)}</p><button type="button" class="ax-round" data-page-step="1" aria-label="Next page">${icon("chev-r")}</button></div>
        <button type="button" class="ax-page-img" data-page-zoom aria-label="Open this page full size"><img data-page-img src="${esc(A.timeline.pages[0])}" alt="50 Years of IIMB: Timeline, page 1" width="1654" height="2339"></button></figure></div>
      <p class="ax-acts">${btn(A.timeline.hindi, "Timeline in Hindi", "ghost")} ${go("about.html#timeline", "Milestones on About IIMB", "btn ghost")}</p>`)}
    ${secPn()}`;

  /* ================= Oral Histories ================= */
  const decade = (p) => { const y = yearOf(p.role); return y ? `${String(y).slice(0, 3)}0s` : ""; };
  const pcard = (p, href) => `<li class="ax-pc" data-dec="${decade(p)}" data-name="${esc(p.name.toLowerCase())}"><a href="${href}"><span class="ax-pc-img"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async" width="650" height="350"><span class="ax-pc-badge num">${plural(p.sn.length, "snippet", "snippets")}</span></span><span class="ax-pc-n">${esc(p.name)}</span><span class="ax-pc-r">${esc(p.role)}</span></a></li>`;
  function oral() {
    const decs = [...new Set(A.oral.people.map(decade))].filter(Boolean).sort();
    /* the introduction beside a wall of the interviewees' portraits; the four notes as a row of cards (the list of
       names on iimb.ac.in is the grid of interviews below, so it is not repeated) */
    const [l1, l2, ...rest] = A.oral.intro;
    const notes = rest.filter((p) => !/^(Prof\.|B\. K\.)/.test(p));
    const NI = ["+", "●", "“", "♪"];
    const NK = ["An ongoing project", "About the recordings", "Memory, not record", "Listening"];
    const wall = A.oral.people.slice(0, 9);
    return `${top([["Oral Histories"]], here.h, "Former faculty, directors and colleagues remember the Institute, in their own words")}
      ${band("white", `<div class="ax-oh"><div class="ax-oh-t">${kick("The project")}<p class="ax-lead">${mail(l1)}</p><p class="ax-p">${mail(l2)}</p>
          <p class="ax-acts"><a class="btn" href="#interviews"><span>Browse the interviews</span>${icon("arrow")}</a></p></div>
        <ul class="ax-oh-wall" aria-label="Some of the interviewees">${wall.map((p, i) => `<li class="w${i}"><a href="${url("oral", "&p=" + p.id)}" title="${esc(p.name)}"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" decoding="async"></a></li>`).join("")}</ul></div>
        <ul class="ax-oh-notes">${notes.map((p, i) => `<li><span class="ax-oh-i" aria-hidden="true">${NI[i] || "•"}</span><p class="ax-oh-k">${esc(NK[i] || "")}</p><p>${mail(p)}</p></li>`).join("")}</ul>`)}
      ${band("cream", `<div class="ax-filter" id="interviews" data-filter><div class="ax-chips" role="group" aria-label="Joined IIMB in">${["All", ...decs].map((d, i) => `<button type="button" class="ax-chip${i ? "" : " on"}" data-dec="${d === "All" ? "" : d}" aria-pressed="${i ? "false" : "true"}">${d === "All" ? "All" : "Joined in the " + d}</button>`).join("")}</div>
        <label class="ax-search"><span class="jg-vh">Find a name</span><input type="search" placeholder="Find a name" data-q></label></div>
        <p class="ax-count num" data-res-count aria-live="polite">${plural(A.oral.people.length, "interview", "interviews")}</p>
        <ul class="ax-people" data-people>${A.oral.people.map((p) => pcard(p, url("oral", "&p=" + p.id))).join("")}</ul>`)}
      ${secPn()}`;
  }
  /* an interviewee's page: portrait and record at the side, the story, the interview, then the snippets as a playlist */
  function person(p, list, crumbs, hrefOf, kindLabel) {
    const i = list.indexOf(p), prev = list[i - 1], next = list[i + 1];
    const playlist = p.sn.length ? band("cream", `<div class="ax-sec-h">${kick("Snippets from the interview")}<h2 class="ax-h2">${plural(p.sn.length, "snippet", "snippets")}</h2></div>
      <div class="ax-play" data-play><div class="ax-play-stage"><div data-play-stage>${vid(p.sn[0][2], p.sn[0][0], "ar-yt-lg")}</div><p class="ax-play-now"><span class="num" data-play-n>01</span><span data-play-t>${esc(p.sn[0][0])}</span></p></div>
        <ol class="ax-play-list">${p.sn.map(([t, d, id], k) => `<li><button type="button" class="ax-play-i${k ? "" : " on"}" data-play-i="${k}" data-id="${esc(id)}" data-t="${esc(t)}"><img src="${thumb(id)}" alt="" loading="lazy" decoding="async"><span class="ax-play-b"><span class="ax-play-t"><span class="num">${n2(k + 1)}</span>${esc(t)}</span>${d ? `<span class="ax-play-d num">${esc(d)}</span>` : ""}</span></button></li>`).join("")}</ol></div>`) : "";
    return `${top(crumbs, p.name, p.role)}
      ${band("white", `<div class="ax-person"><aside class="ax-person-side"><figure class="ax-person-img"><img src="${esc(p.img)}" alt="${esc(p.name)}" width="650" height="350"></figure>
          ${p.meta.length ? `<dl class="ax-record">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}</aside>
        <div class="ax-person-main">${kick(p.h || kindLabel)}${p.main ? vid(p.main, p.h || p.name, "ar-yt-lg") : ""}<div class="ax-person-bio">${paras(p.bio)}</div>
          <p class="src">From ${ext(p.u, kindLabel + ", IIMB Archives", "ulink")}.</p></div></div>`)}
      ${playlist}
      ${pn(prev ? [prev.name, hrefOf(prev)] : null, next ? [next.name, hrefOf(next)] : null)}`;
  }

  /* ================= Photographs ================= */
  /* albums as a bento: the first large; in the official set one more album spans two columns, so every row is full */
  const albumGrid = (list, wide) => `<ul class="ax-albums${list.length % 2 ? "" : " is-odd"}">${list.map((a, i) => `<li class="ax-al${i === 0 ? " is-big" : ""}${i === wide ? " is-wide" : ""}"><a href="${url("photographs", "&a=" + a.id)}"><span class="ax-al-img"><img src="${esc(a.cover)}" alt="" loading="lazy" decoding="async"></span><span class="ax-al-b"><span class="ax-al-t">${esc(a.t)}</span></span></a></li>`).join("")}</ul>`;
  function photographs() {
    const film = [].concat(...MORE.map((a) => a.items.slice(0, 3))).slice(0, 14);
    return `${top([["Photographs"]], here.h, "The albums of the IIMB Archives, and more photographs of IIMB from iimb.ac.in")}
      ${band("cream", `<div class="ax-sec-h">${kick("From the IIMB Archives")}<h2 class="ax-h2">The Archives albums</h2></div>${albumGrid(A.albums, 7)}`)}
      <section class="ax-ribbon" aria-hidden="true" data-keep-bg><div class="ax-ribbon-in">${film.concat(film).map(([s]) => `<img src="${esc(s)}" alt="" loading="lazy" decoding="async">`).join("")}</div></section>
      ${band("white", `<div class="ax-sec-h">${kick("More photographs")}<h2 class="ax-h2">IIMB through the years</h2></div>${albumGrid(MORE, -1)}`)}
      ${secPn()}`;
  }
  function album(a) {
    const i = ALBUMS.indexOf(a), prev = ALBUMS[i - 1], next = ALBUMS[i + 1];
    return `${top([["Photographs", url("photographs")], [a.t]], a.t, "")}
      ${band("cream", `<ul class="ax-masonry">${a.items.map(([s, c], k) => `<li><button type="button" class="ax-ph" data-lb="${k}" aria-label="Open photograph: ${esc(c)}"><img src="${esc(s)}" alt="${esc(c)}" loading="lazy" decoding="async"></button><p class="ax-ph-c">${esc(c)}</p></li>`).join("")}</ul>
        <p class="src">From ${ext(a.u, a.more ? (a.u === A.src ? "the IIMB Archives" : /timeline/.test(a.u) ? "50 Years of IIMB: Timeline, IIMB Archives" : "iimb.ac.in") : "Photographs, IIMB Archives", "ulink")}.</p>`)}
      ${pn(prev ? [prev.t, url("photographs", "&a=" + prev.id)] : ["All albums", url("photographs")], next ? [next.t, url("photographs", "&a=" + next.id)] : null)}`;
  }

  /* ================= People: directors on a tenure scale ================= */
  function people() {
    const Y0 = 1973, Y1 = 2026, pct = (y) => ((y - Y0) / (Y1 - Y0)) * 100;
    const ticks = [1973, 1983, 1993, 2003, 2013, 2023];
    return `${top([["People"]], here.h, `IIMB Directors & In-charge Directors (${A.directors.span})`)}
      ${band("white", `<div class="ax-scale" aria-hidden="true">${ticks.map((y) => `<span class="num" style="left:${pct(y)}%">${y}</span>`).join("")}</div>
        <ol class="ax-dirs">${A.directors.list.map(([n, t, im], i) => { const [a, b] = t.split("–").map(yearOf); return `<li class="ax-dir"><figure class="ax-dir-img"><img src="${esc(im)}" alt="${esc(n)}" loading="lazy" decoding="async" width="650" height="350"></figure>
          <div class="ax-dir-b"><span class="ax-dir-i num">${n2(i + 1)}</span><h2 class="ax-dir-n">${esc(n)}</h2><p class="ax-dir-t num">${esc(t)}</p>
          <div class="ax-track" aria-hidden="true"><i style="left:${pct(a)}%;width:${Math.max(1.2, pct(b) - pct(a))}%"></i></div></div></li>`; }).join("")}</ol>
        <p class="ax-acts">${btn(A.directors.chart, "IIMB Directors list (chart)", "ghost")}</p>`)}
      ${secPn()}`;
  }

  /* ================= Golden Jubilee ================= */
  const gjDoors = (cur) => `<ul class="ax-doors${cur ? " is-mini" : ""}">${GJ.map((g, i) => `<li><a class="ax-door${cur === g.id ? " on" : ""}" href="${url("golden-jubilee", "&t=" + g.id)}"${cur === g.id ? ' aria-current="page"' : ""}><span class="ax-door-img${g.pos ? " pos-" + g.pos : ""}"><img src="${esc(g.img)}" alt="" loading="lazy" decoding="async"></span><span class="ax-door-b"><span class="ax-door-i num">${n2(i + 1)}</span><span class="ax-door-t">${esc(g.t.replace("Golden Jubilee ", ""))}</span><span class="ax-door-n">${esc(g.n)}</span></span></a></li>`).join("")}</ul>`;
  function golden(t) {
    const g = GJ.find((x) => x.id === t);
    if (!g) {
      /* a grand opening: the 50 in red, the year's photographs as a ribbon, the four parts as large doors, the
         books on a shelf and the song */
      const T = (I.timelineOfficial || []).filter((e) => /^202[23]/.test(e.era));
      const shots = [].concat(...T.map((e) => [].concat(...e.items.map((it) => (it.ph || []).map((p) => p.src)), e.photos.map((p) => p.src))), A.pubs.map((b) => b.img));
      const gjItems = [].concat(...T.map((e) => e.items)).filter((it) => /Golden Jubilee|50th Foundation|Foundation Week/i.test(it.t)).slice(0, 4);
      return `${top([["Golden Jubilee"]], here.h, "Films, publications, the IIMB Song and interviews from the Golden Jubilee year, 2023")}
        <section class="ax-gj" data-keep-bg><div class="wrap ax-gj-in">
          <p class="ax-gj-50" aria-hidden="true"><span>50</span></p>
          <div class="ax-gj-t"><p class="ax-gj-k">Golden Jubilee · 1973 – 2023</p><h2 class="ax-gj-h">Fifty years of IIM Bangalore</h2>${paras(A.filmsIntro || [], "ax-gj-p")}
            <p class="ax-acts"><a class="btn ax-gj-btn ax-gj-jump" href="#gj-parts"><span>Explore the Golden Jubilee</span>${icon("arrow")}</a></p></div></div>
          <div class="ax-gj-film" aria-hidden="true"><div class="ax-gj-film-in">${shots.concat(shots).map((s) => `<img src="${esc(s)}" alt="" loading="lazy" decoding="async">`).join("")}</div></div></section>
        ${band("cream", `<div class="ax-sec-h" id="gj-parts">${kick("The Golden Jubilee")}<h2 class="ax-h2">Films, books, a song and fifty years of memories</h2></div>${gjDoors("")}`)}
        ${band("white", `<div class="ax-sec-h">${kick("From the IIMB timeline")}<h2 class="ax-h2">Fifty years on one line</h2><p class="ax-p ax-chart-note">Each band is a period of the IIMB timeline, as long as its years. Choose one to read its headline.</p></div>
          ${eraLine(1973, 2027, [[1998, "25", "Silver Jubilee"], [2023, "50", "Golden Jubilee"]], [1973, 1983, 1993, 2003, 2013, 2023])}
          <div class="ax-gj-stats">${donut([["Films", A.films.reduce((a, f) => a + f.v.length, 0)], ["Interviews", A.interviews.people.length], ["Books", A.pubs.length], ["Song", 1]], String(A.films.reduce((a, f) => a + f.v.length, 0) + A.interviews.people.length + A.pubs.length + 1), "works in the Golden Jubilee collection")}
            ${gjItems.length ? `<div>${kick("The Golden Jubilee year")}<ol class="ax-gj-moments">${gjItems.map((it) => `<li><span class="ax-gj-d num">${esc(((it.d || "").match(/\b(19|20)\d{2}\b/) || ["2023"])[0])}</span><p>${esc(cut(it.t))}</p></li>`).join("")}</ol></div>` : ""}</div>`)}
        ${band("cream", `<div class="ax-gj-books"><div>${kick("Golden Jubilee Publications")}<h2 class="ax-h2">Three books for fifty years</h2>
            <ul class="ax-gj-titles">${A.pubs.map((b, i) => `<li><a href="${url("golden-jubilee", "&t=publications")}#book-${i}"><span class="num">${n2(i + 1)}</span>${esc(b.t)}</a></li>`).join("")}</ul></div>
          <div class="ax-gj-shelf">${A.pubs.map((b) => `<a href="${url("golden-jubilee", "&t=publications")}" class="ax-gj-book"><img src="${esc(b.cover)}" alt="Cover: ${esc(b.t)}" loading="lazy" decoding="async"></a>`).join("")}</div></div>`)}
        ${band("white", `<div class="ax-song">${vid(A.song.v, "Golden Jubilee Song", "ar-yt-lg")}<div class="ax-song-b">${kick("The IIMB Song")}${paras(A.song.p)}<p class="ax-acts">${go(url("golden-jubilee", "&t=song"), "Song and credits")}</p></div></div>`)}
        ${secPn()}`;
    }
    const crumbs = [["Golden Jubilee", url("golden-jubilee")], [g.t]];
    const k = GJ.indexOf(g), prev = GJ[k - 1], next = GJ[k + 1];
    const nav = pn(prev ? [prev.t, url("golden-jubilee", "&t=" + prev.id)] : ["Golden Jubilee", url("golden-jubilee")], next ? [next.t, url("golden-jubilee", "&t=" + next.id)] : [S[si + 1].t, url(S[si + 1].id)]);
    let body = "";
    if (t === "films") {
      const all = A.films.flatMap((f) => f.v.map(([id, cap], j) => ({ id, h: f.h, cap, p: j ? [] : f.p })));
      body = band("white", paras(A.filmsIntro || [])) + band("cream", `<div class="ax-cinema" data-cinema><div class="ax-cinema-stage" data-cinema-stage>${vid(all[0].id, all[0].h, "ar-yt-lg")}</div>
        <div class="ax-cinema-info"><p class="ax-k" data-cinema-k>${esc(all[0].h)}</p><h2 class="ax-h3" data-cinema-h>${esc(all[0].cap || all[0].h)}</h2><div data-cinema-p>${paras(all[0].p)}</div></div></div>
        <ol class="ax-reel">${all.map((f, i) => `<li><button type="button" class="ax-reel-b${i ? "" : " on"}" data-film="${i}"><img src="${thumb(f.id)}" alt="" loading="lazy" decoding="async"><span class="ax-reel-t"><span class="num">${n2(i + 1)}</span>${esc(f.cap || f.h)}</span></button></li>`).join("")}</ol>
        <script type="application/json" data-films>${JSON.stringify(all).replace(/</g, "\\u003c")}</script>`);
    } else if (t === "publications") {
      body = band("cream", `<div class="ax-shelf">${A.pubs.map((b, i) => `<a href="#book-${i}" class="ax-book" aria-label="${esc(b.t)}"><img src="${esc(b.cover)}" alt="" loading="lazy" decoding="async"></a>`).join("")}</div>`)
        + A.pubs.map((b, i) => band(i % 2 ? "cream" : "white", `<article class="ax-pub${i % 2 ? " is-flip" : ""}" id="book-${i}"><figure class="ax-pub-c"><img src="${esc(b.cover)}" alt="Cover: ${esc(b.t)}" loading="lazy" decoding="async"></figure>
          <div class="ax-pub-b">${kick("Golden Jubilee Publications · " + n2(i + 1))}<h2 class="ax-h3">${esc(b.t)}</h2>${paras(b.p)}${b.read ? `<p class="ax-acts">${btn(b.read, "Read the book")}</p>` : ""}
          <figure class="ax-pub-e"><img src="${esc(b.img)}" alt="${esc(b.t)}: the book release" loading="lazy" decoding="async"></figure></div></article>`)).join("");
    } else if (t === "song") {
      body = band("white", `<div class="ax-song">${vid(A.song.v, "Golden Jubilee Song", "ar-yt-lg")}<div class="ax-song-b">${paras(A.song.p)}<dl class="ax-credits">${A.song.credits.map((c) => { const [kk, ...v] = c.split(":"); return `<div><dt>${esc(kk.trim())}</dt><dd>${esc(v.join(":").trim())}</dd></div>`; }).join("")}</dl></div></div>`);
    } else {
      const [l1, ...notes] = A.interviews.intro;
      body = band("white", `<div class="ax-split"><div>${paras([l1])}</div><aside class="ax-note">${notes.map((p) => `<p>${esc(p)}</p>`).join("")}</aside></div>`)
        + band("cream", `<ul class="ax-people">${A.interviews.people.map((p) => pcard(p, url("golden-jubilee", "&t=interviews&p=" + p.id))).join("")}</ul>`);
    }
    return `${top(crumbs, g.t, g.n, `<div class="ax-top-doors">${gjDoors(t)}</div>`)}${body}${nav}`;
  }

  /* ================= charts, drawn only from the Archives and timeline data ================= */
  // "1973-76" → [1973, 1976]; "1999-00" → [1999, 2000]; "2021" → [2021, 2022]
  const span = (y) => { const [a, b] = String(y).split(/[-–]/).map((x) => x.trim()); const s = +a.slice(0, 4); let e = b ? +(a.slice(0, 4 - b.length) + b) : s + 1; if (e <= s) e += 100; return [s, e]; };
  const pc = (y, y0, y1) => (((y - y0) / (y1 - y0)) * 100).toFixed(3);
  const TONES = ["var(--red)", "#b65a50", "#d3968b", "#e9c6bc", "#f4e2db"];
  /* a ring chart: parts [[label, n]], with the total in the middle and a key beside it */
  /* a unit chart: one square for every item, a row for each part, the total above */
  const donut = (parts, big, small) => `<div class="ax-units" role="img" aria-label="${esc(big + " " + small + ": " + parts.map(([l, n]) => `${l} ${n}`).join(", "))}">
      <p class="ax-units-h"><b class="num">${esc(big)}</b><span>${esc(small)}</span></p>
      <ul class="ax-units-l">${parts.map(([l, n], i) => `<li><span class="ax-units-n">${esc(l)}</span><span class="ax-units-q">${Array.from({ length: n }, (_, j) => `<i style="--d:${(j * 0.04).toFixed(2)}s"></i>`).join("")}</span><b class="num">${n}</b></li>`).join("")}</ul></div>`;
  /* the timeline's periods on one line, each a segment as long as its years; a period opens its headline entry below */
  const ERAS = (I.timelineOfficial || []).map((e) => { const [s, en] = span(e.era); const L = e.items[e.lead != null ? e.lead : 0]; return { era: e.era.replace("-", "–"), s, e: en, t: L ? L.t : "" }; });
  ERAS.forEach((x, i) => { const nx = ERAS[i + 1]; if (nx) x.e = nx.s; });  // a period runs until the next one starts
  const eraLine = (y0, y1, marks, ticks) => { const list = ERAS.map((x, i) => ({ ...x, i })).filter((x) => x.s < y1);
    return `<div class="ax-era" data-era>
      <div class="ax-era-track">${list.map((x) => { const w = pc(y0 + Math.min(x.e, y1) - x.s, y0, y1); return `<button type="button" class="ax-era-s${x.i % 2 ? " alt" : ""}${x.s >= 2024 ? " is-after" : ""}${w > 7 ? " has-l" : ""}${x.i === list[0].i ? " on" : ""}" style="left:${pc(x.s, y0, y1)}%;width:${w}%" data-era-i="${x.i}" aria-label="${esc(x.era)}"><span class="num">${esc(x.era)}</span></button>`; }).join("")}
        ${marks.map(([y, big, lab]) => `<span class="ax-era-m" style="left:${pc(y, y0, y1)}%"><b class="num">${esc(big)}</b><i>${esc(lab)}</i></span>`).join("")}</div>
      <div class="ax-era-axis" aria-hidden="true">${ticks.map((y) => `<span class="num" style="left:${pc(y, y0, y1)}%">${y}</span>`).join("")}</div>
      <div class="ax-era-out" data-era-out aria-live="polite"><p class="ax-era-y num">${esc(list[0].era)}</p><p class="ax-era-t">${esc(cut(list[0].t))}</p><a class="ulink" href="about.html#timeline">Open the Milestones</a></div></div>`; };

  /* ================= Silver Jubilee ================= */
  /* a grand volume: the 25 in silver-grey outline behind the fanned covers, the abstract's question as a red band, and
     the two halves of the book's promise as facing pages */
  const silver = () => { const [a0, , ab, p3, p4] = A.silver.p;
    return `${top([["Silver Jubilee"]], here.h, here.n)}
    <section class="ax-sj" data-keep-bg><div class="wrap ax-sj-in">
      <div class="ax-sj-stage"><p class="ax-sj-25" aria-hidden="true">25</p><div class="ax-fan">${A.silver.imgs.map((s, i) => `<img class="ax-fan-${i}" src="${esc(s)}" alt="Silver Jubilee volume, cover" loading="lazy" decoding="async">`).join("")}</div></div>
      <div class="ax-sj-t"><p class="ax-gj-k">Silver Jubilee · Published 1999</p><h2 class="ax-sj-h">Management Perspectives</h2><p class="ax-sj-s">Essays on Managerial Priorities and Management Education</p>
        <dl class="ax-sj-facts"><div><dt>Edited by</dt><dd>Professor N. Balasubramanian</dd></div><div><dt>Published</dt><dd class="num">1999</dd></div><div><dt>Marks</dt><dd>25 years of IIMB</dd></div></dl>
        <p class="ax-p">${esc(a0)}</p></div></div></section>
    ${band("cream", `<div class="ax-sec-h">${kick("Twenty-five years at a glance")}<h2 class="ax-h2">Halfway to fifty</h2></div>
      <div class="ax-sj-charts"><div class="ax-sj-ring"><div class="ax-yrs" role="img" aria-label="50 years from 1973 to 2023: the first 25 up to the Silver Jubilee in 1998 are filled">
            <p class="ax-yrs-h"><b class="num">25</b><span>of 50 years</span></p>
            <ol class="ax-yrs-c">${Array.from({ length: 50 }, (_, i) => `<li class="${i < 25 ? "on" : ""}${i === 24 ? " is-25" : ""}" style="--d:${(i * 0.02).toFixed(2)}s" title="${1973 + i}"></li>`).join("")}</ol>
            <div class="ax-yrs-a" aria-hidden="true"><span class="num">1973</span><span class="num is-mid">1998</span><span class="num">2023</span></div></div>
          <ol class="ax-ring-l"><li><b class="num">1973</b>IIMB inaugurated</li><li><b class="num">1998</b>Silver Jubilee, 25 years</li><li><b class="num">1999</b>Management Perspectives published</li><li><b class="num">2023</b>Golden Jubilee, 50 years</li></ol></div>
        <div class="ax-gantt">${kick("Directors in the first twenty-five years")}${(() => { const Y0 = 1973, Y1 = 1999, d = A.directors.list.map(([n, t, img]) => { const [a, b] = t.split("–").map(yearOf); return { n, img, a, b }; }).filter((x) => x.a < Y1);
          return `<ol>${d.map((x) => `<li><span class="ax-gantt-n"><img src="${esc(x.img)}" alt="" loading="lazy" decoding="async">${esc(x.n)}</span><span class="ax-gantt-t"><i style="left:${pc(x.a, Y0, Y1)}%;width:${pc(Y0 + Math.min(x.b, Y1) - x.a, Y0, Y1)}%"><span class="num">${x.a}–${x.b}</span></i></span></li>`).join("")}</ol>
            <div class="ax-gantt-axis" aria-hidden="true">${[1973, 1978, 1983, 1988, 1993, 1998].map((y) => `<span class="num" style="left:${pc(y, Y0, Y1)}%">${y}</span>`).join("")}<b style="left:${pc(1998, Y0, Y1)}%">25</b></div>`; })()}</div></div>
      <div class="ax-sec-h ax-sj-era-h">${kick("The first twenty-five years in the IIMB timeline")}</div>${eraLine(1973, 2002, [[1998, "25", "Silver Jubilee"]], [1973, 1980, 1985, 1991, 1997, 2002])}`)}
    <section class="ax-sj-q" data-keep-bg><div class="wrap"><p class="ax-gj-k">The abstract of the book</p><blockquote><p>${esc(ab)}</p></blockquote></div></section>
    ${band("cream", `<div class="ax-sj-pages">${[p3, p4].filter(Boolean).map((p, i) => `<article class="ax-sj-page"><span class="ax-sj-no num">${n2(i + 1)}</span><p>${esc(p)}</p></article>`).join("")}</div>`)}
    ${secPn()}`; };

  /* ================= Documents ================= */
  function documents() {
    const shelves = {};
    A.reports.forEach(([y, u]) => { const d = `${y.slice(0, 3)}0s`; (shelves[d] = shelves[d] || []).push([y, u]); });
    const order = Object.keys(shelves).sort();
    return `${top([["Documents"]], here.h, here.n, `<p class="ax-jump"><a href="#annual-reports">Annual Reports 1973 – 2010</a><a href="#other-documents">Other Documents</a></p>`)}
      ${band("white", (() => {
        /* every report on one line of years: a block as long as the years it covers; the dated documents pinned above */
        const Y0 = 1973, Y1 = 2010, R = A.reports.map(([y, u]) => { const [s, e] = span(y); return { y, u, s, e }; }).sort((a, b) => a.s - b.s);
        const yearly = R.slice(1).every((r, i) => r.s === R[i].e);
        const pins = A.docs.map(([t, u]) => { const m = t.match(/\b(19|20)\d{2}\b/); return m ? { t: t.replace(/\s*[-–]\s*\d{1,2} \w+ \d{4}$/, ""), u, y: +m[0] } : null; }).filter(Boolean);
        const dec = order.map((d) => [`The ${d}`, shelves[d].length]);
        return `<div class="ax-sec-h">${kick("Documents at a glance")}<h2 class="ax-h2">Thirty-seven years of annual reports</h2><p class="ax-p ax-chart-note">Each block is one annual report, as long as the years it covers. Choose a block to open the report.</p></div>
          <div class="ax-cov"><div class="ax-cov-pins">${pins.map((p, i) => `<a class="ax-cov-pin${i % 2 ? " up" : ""}" style="left:${pc(p.y + .5, Y0, Y1)}%" href="${esc(p.u)}" target="_blank" rel="noopener" data-keep><b class="num">${p.y}</b><span>${esc(p.t)}</span></a>`).join("")}</div>
            <ol class="ax-cov-bars">${R.map((r) => `<li class="d${String(r.s).slice(2, 3)}" style="left:${pc(r.s, Y0, Y1)}%;width:${pc(Y0 + r.e - r.s, Y0, Y1)}%">${ext(r.u, `<span class="jg-vh">Annual Report ${esc(r.y)}</span><span class="ax-cov-y num" aria-hidden="true">${r.e - r.s > 1 ? esc(r.y.replace("-", "–")) : "’" + String(r.e).slice(2)}</span>`, "ax-cov-b")}<span class="ax-cov-tip num" aria-hidden="true">${esc(r.y.replace("-", "–"))}</span></li>`).join("")}</ol>
            <div class="ax-cov-axis" aria-hidden="true">${[1973, 1980, 1990, 2000, 2010].map((y) => `<span class="num" style="left:${pc(y, Y0, Y1)}%">${y}</span>`).join("")}</div></div>
          <div class="ax-cov-row">${donut(dec, String(R.length), "annual reports, 1973 – 2010")}
            <ul class="ax-cov-facts"><li><b class="num">${esc(R[0].y.replace("-", "–"))}</b><span>The first report covers the first ${R[0].e - R[0].s} years, from the inauguration in 1973.</span></li>
              ${yearly ? `<li><b class="num">${esc(R[1].y.replace("-", "–"))} to ${esc(R[R.length - 1].y.replace("-", "–"))}</b><span>From then on, one report for every year, without a gap.</span></li>` : ""}
              <li><b class="num">${A.docs.length}</b><span>Other documents, among them the Prime Minister’s inaugural address of 1973 and the IIMB Long Term Vision.</span></li></ul></div>`; })())}
      ${band("cream", `<div class="ax-sec-h" id="annual-reports">${kick("Documents")}<h2 class="ax-h2">Annual Reports 1973 – 2010</h2></div>
        <div class="ax-ledger">${order.map((d, k) => `<section class="ax-ledger-row"><h3 class="ax-ledger-d"><span class="num">${esc(d.slice(0, 4))}</span><span>s</span></h3><ul class="ax-reports">${shelves[d].slice().reverse().map(([y, u]) => { const [a, b] = y.split("-"); return `<li>${ext(u, `<span class="ax-rep-k">Annual Report</span><span class="ax-rep-y num">${esc(a)}<em>–${esc(b || "")}</em></span><span class="ax-rep-f">PDF ${icon("arrow-up")}</span>`, "ax-rep" + (k % 2 ? " is-alt" : ""))}</li>`; }).join("")}</ul></section>`).join("")}</div>`)}
      ${band("white", `<div class="ax-sec-h" id="other-documents">${kick("Documents")}<h2 class="ax-h2">Other Documents</h2></div>
        <ol class="ax-files">${A.docs.map(([t, u], i) => { const yr = (t.match(/\b(19|20)\d{2}(\s*[–-]\s*\d{2})?\b/) || [""])[0]; const tt = t.replace(/\s*[-–]\s*\d{1,2} \w+ \d{4}$/, "");
          return `<li class="ax-file f${i % 3}">${ext(u, `<span class="ax-file-tab num">Document ${n2(i + 1)}</span><span class="ax-file-p"><span class="ax-file-k">IIMB Archives</span><span class="ax-file-t">${esc(tt)}</span>${yr ? `<span class="ax-file-y num">${esc(yr.replace("-", "–"))}</span>` : ""}<span class="ax-file-go">Open the document ${icon("arrow-up")}</span></span>`, "ax-file-a")}</li>`; }).join("")}</ol>`)}
      ${secPn()}`;
  }

  /* ================= Snippets: a month rail beside the updates ================= */
  function snippets() {
    const slug = (m) => "m-" + m.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const link = (t, links) => { let h = esc(t); const inT = links.filter(([lt]) => lt && t.includes(lt)); inT.forEach(([lt, u]) => { h = h.replace(esc(lt), ext(u, esc(lt), "ulink")); }); if (!inT.length) links.forEach(([lt, u]) => { h += " " + ext(u, esc(lt || "Open"), "ulink"); }); return h; };
    /* each month's photographs: the people it speaks of (their portraits from the oral histories, the Golden Jubilee
       interviews and the directors), and an Archives photograph where it names the inauguration, the Archives launch,
       the People page or the campus book */
    const norm = (s) => s.toLowerCase().replace(/^(prof\.|professor|dr\.)\s*/, "").replace(/[^a-z]/g, "");
    const pool = [].concat(
      A.oral.people.map((p) => ({ n: p.name, img: p.img, h: url("oral", "&p=" + p.id) })),
      A.interviews.people.map((p) => ({ n: p.name, img: p.img, h: url("golden-jubilee", "&t=interviews&p=" + p.id) })),
      A.directors.list.map(([n, , img]) => ({ n, img, h: url("people") })));
    // full names only (a surname alone would match an interviewer such as "Professor K. Kumar"); one alias where the
    // snippets drop a middle initial
    const ALIAS = { vinodktewari: ["vinodtewari"] };
    const facesOf = (m) => {
      const raw = m.m + " " + m.b.map((b) => b[0]).join(" "), flat = norm(raw), seen = new Set(), out = [];
      pool.forEach((p) => { const k = norm(p.n); const hit = [k].concat(ALIAS[k] || []).some((x) => flat.includes(x));
        if (hit && !seen.has(k)) { seen.add(k); out.push(p); } });
      const ex = [];
      if (/Indira Gandhi/.test(raw)) ex.push({ n: "Inauguration of IIMB, 28 October 1973", img: A.albums[0].cover, h: url("photographs", "&a=" + A.albums[0].id) });
      if (/Launch of IIMB Archives/.test(raw)) ex.push({ n: "The IIMB Archives", img: A.slides[0][0], h: url() });
      if (/‘People’/.test(raw)) A.directors.list.slice(0, 3).forEach(([n, , img]) => ex.push({ n, img, h: url("people") }));
      return ex.concat(out).slice(0, 6);
    };
    const faces = (m) => { const f = facesOf(m); return f.length ? `<ul class="ax-snip-faces${f.length === 1 ? " is-1" : ""}">${f.map((p) => `<li><a href="${p.h}"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async"><span>${esc(p.n)}</span></a></li>`).join("")}</ul>` : ""; };
    return `${top([["Snippets"]], here.h, A.snipIntro)}
      ${band("white", `<div class="ax-snips"><nav class="ax-rail" aria-label="Months"><ol>${A.snippets.map((m) => `<li><a href="#${slug(m.m)}" data-rail="${slug(m.m)}">${esc(m.m)}</a></li>`).join("")}</ol></nav>
        <div class="ax-snip-list">${A.snippets.map((m) => `<article class="ax-snip" id="${slug(m.m)}"><h2 class="ax-snip-m">${esc(m.m)}</h2>${m.b.some((b) => b[2]) ? "" : faces(m)}${m.b.map(([t, links, img, v]) => img ? `<figure class="ax-snip-f"><img src="${esc(img)}" alt="" loading="lazy" decoding="async"></figure>` : v ? vid(v, m.m) : /^\d+\.\s/.test(t) && t.length < 90 ? `<h3 class="ax-snip-h">${esc(t)}</h3>` : `<p>${link(t, links)}</p>`).join("")}</article>`).join("")}</div></div>`)}
      ${secPn()}`;
  }

  /* ================= In Memoriam ================= */
  /* the Archives' own tribute (Snippets, March 2026) to Professor J. Philip, Director 1985–1991: his photograph, the
     dates, the record of his years and the words of his colleagues; then the memorial book */
  const memoriam = () => {
    const M = A.snippets.find((m) => /In Memoriam/.test(m.m)), B = M ? M.b.map((b) => b[0]) : [];
    const find = (re) => B.find((t) => re.test(t)) || "";
    const photo = M && (M.b.find((b) => b[2]) || [])[2];
    const dir = A.directors.list.find(([n]) => /Philip/.test(n));
    const gj = A.interviews.people.find((p) => /Philip/.test(p.name));
    const life = find(/^\(\d/), role = find(/^Director, IIM Bangalore/);
    const record = [find(/^Professor Philip was Director of IIM Bangalore/), find(/^Educated at XLRI/), find(/^He was the recipient/)].filter(Boolean);
    const q = find(/^“NSR/);
    const tribute = M ? band("white", `<div class="ax-mem"><figure class="ax-mem-ph">${photo ? `<img src="${esc(photo)}" alt="Professor J. Philip" loading="lazy" decoding="async">` : ""}${dir ? `<img class="ax-mem-dir" src="${esc(dir[2])}" alt="" loading="lazy" decoding="async">` : ""}</figure>
        <div class="ax-mem-t">${kick("In memoriam")}<h2 class="ax-h2">Professor J. Philip</h2><p class="ax-mem-life num">${esc(life.replace(/[()]/g, "").replace(/\s*--\s*/, " – "))}</p><p class="ax-mem-role">${esc(role)}</p>
          ${record.map((t) => `<p class="ax-p">${esc(t)}</p>`).join("")}
          ${q ? `<blockquote class="ax-mem-q"><p>${esc(q)}</p><footer>Professor V. Nagadevara, IIMB Oral History Narratives</footer></blockquote>` : ""}
          <p class="ax-acts">${go(url("snippets") + "#m-in-memoriam-professor-j-philip-march-2026", "Read the full tribute")}${gj ? " " + go(url("golden-jubilee", "&t=interviews&p=" + gj.id), "His Golden Jubilee interview", "btn ghost") : ""}</p></div></div>`) : "";
    return `${top([["In Memoriam"]], here.h, "The IIMB Memoriam book, and the Archives' tribute to Professor J. Philip")}
    ${tribute}
    ${band("cream", `<div class="ax-sec-h">${kick("IIMB Memoriam")}<h2 class="ax-h2">The memorial book</h2></div><div class="ax-frames">${A.memoriam.imgs.map((s, i) => `<figure class="ax-frame ax-frame-${i}"><img src="${esc(s)}" alt="IIMB Memoriam, page ${i + 1}" loading="lazy" decoding="async"></figure>`).join("")}</div>
      <p class="ax-acts ax-center">${btn(A.memoriam.u, "View Flippable Version")}</p>`)}
    ${secPn()}`; };

  /* ================= Contact Us ================= */
  function contact() {
    const ini = (n) => n.replace(/^(Prof\.|Dr\.)\s*/, "").split(/[\s.]+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
    const team = (a) => `<ul class="ax-team">${a.map(([n, r]) => `<li><span class="ax-ini" aria-hidden="true">${esc(ini(n))}</span><span class="ax-team-b"><span class="ax-team-n">${esc(n)}</span><span class="ax-team-r">${esc(r)}</span></span></li>`).join("")}</ul>`;
    return `${top([["Contact Us"]], here.h, "")}
      ${band("white", `<div class="ax-post"><address class="ax-post-a">${kick("Write to us")}${A.contact.addr.map((l, i) => (i ? `<span>${esc(l)}</span>` : `<b>${esc(l)}</b>`)).join("")}<a class="ax-post-mail" href="mailto:${A.contact.email}">${icon("mail")}<span>${A.contact.email}</span></a></address>
        <div class="ax-post-b">${kick("People")}${team(A.contact.people)}</div></div>`)}
      ${band("cream", `<div class="ax-sec-h">${kick("Previous IIMB History & Archives Project Team Members")}</div>${team(A.contact.past)}`)}
      ${secPn()}`;
  }

  /* ================= render ================= */
  let sub = [];   // the parts of this page, for the tag
  function render() {
    document.body.classList.add("ar-page");
    let html = "", title = "";
    if (!here) html = home();
    else if (here.id === "timeline") html = timeline();
    else if (here.id === "oral") { const p = A.oral.people.find((x) => x.id === Q.get("p")); html = p ? person(p, A.oral.people, [["Oral Histories", url("oral")], [p.name]], (x) => url("oral", "&p=" + x.id), "IIMB Oral History Narratives") : oral(); title = p ? p.name : ""; }
    else if (here.id === "photographs") { const a = ALBUMS.find((x) => x.id === Q.get("a")); html = a ? album(a) : photographs(); title = a ? a.t : ""; }
    else if (here.id === "people") html = people();
    else if (here.id === "golden-jubilee") {
      const t = Q.get("t"), p = t === "interviews" && A.interviews.people.find((x) => x.id === Q.get("p"));
      html = p ? person(p, A.interviews.people, [["Golden Jubilee", url("golden-jubilee")], ["Interviews", url("golden-jubilee", "&t=interviews")], [p.name]], (x) => url("golden-jubilee", "&t=interviews&p=" + x.id), "Golden Jubilee Interviews") : golden(t);
      title = p ? p.name : (GJ.find((x) => x.id === t) || {}).t || "";
      sub = GJ.map((g) => ({ t: g.t.replace("Golden Jubilee ", ""), href: url("golden-jubilee", "&t=" + g.id), here: t === g.id, sub: 1 }));
    }
    else if (here.id === "silver-jubilee") html = silver();
    else if (here.id === "documents") { html = documents(); sub = [{ id: "annual-reports", t: "Annual Reports 1973 – 2010", sub: 1 }, { id: "other-documents", t: "Other Documents", sub: 1 }]; }
    else if (here.id === "snippets") html = snippets();
    else if (here.id === "memoriam") html = memoriam();
    else html = contact();
    if (here) document.title = `${title ? title + " — " : ""}${here.t} — IIMB Archives — IIM Bangalore`;
    $("[data-archives]").innerHTML = html + `<p class="wrap src ax-src">All content from the ${ext(A.src, "IIMB Archives", "ulink")}, Indian Institute of Management Bangalore.</p>
      <dialog class="ax-lb" data-lb-dlg aria-label="Photograph"><button type="button" class="ax-lb-x ax-round" data-lb-close aria-label="Close">${icon("close")}</button><button type="button" class="ax-lb-n ax-round" data-lb-step="-1" aria-label="Previous">${icon("chev-l")}</button><figure><img data-lb-img alt=""><figcaption data-lb-cap></figcaption></figure><button type="button" class="ax-lb-n is-next ax-round" data-lb-step="1" aria-label="Next">${icon("chev-r")}</button></dialog>`;
  }

  /* ================= behaviour ================= */
  function wire() {
    /* videos: the player replaces the still when played; only one plays at a time */
    const stop = () => $$(".ar-yt iframe").forEach((f) => { const w = f.closest(".ar-yt"); if (w && w._b) f.replaceWith(w._b); });
    const play = (b) => { stop(); const w = b.closest(".ar-yt"); w._b = b; const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.title = b.getAttribute("aria-label").replace("Play video: ", ""); f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; b.replaceWith(f); };
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-yt]"); if (b) play(b); });

    /* lightbox for album photographs and timeline pages */
    const dlg = $("[data-lb-dlg]"); let set = [], li = 0;
    const show1 = () => { $("[data-lb-img]").src = set[li][0]; $("[data-lb-img]").alt = set[li][1]; $("[data-lb-cap]").textContent = set[li][1]; $$("[data-lb-step]").forEach((b) => (b.hidden = set.length < 2)); };
    const lb = (items, i) => { set = items; li = i; show1(); if (!dlg.open) { dlg.showModal(); J.lenis && J.lenis.stop(); } };
    $$("[data-lb-step]").forEach((b) => b.addEventListener("click", () => { li = (li + +b.dataset.lbStep + set.length) % set.length; show1(); }));
    $("[data-lb-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { li = (li + 1) % set.length; show1(); } if (e.key === "ArrowLeft") { li = (li - 1 + set.length) % set.length; show1(); } });
    dlg.addEventListener("close", () => { J.lenis && J.lenis.start(); });
    const al = ALBUMS.find((x) => x.id === Q.get("a"));
    if (al) $$("[data-lb]").forEach((b) => b.addEventListener("click", () => lb(al.items, +b.dataset.lb)));

    /* Home slideshow with its filmstrip */
    const show = $("[data-show]");
    if (show) {
      const sl = $$(".ax-slide", show), sb = $$("[data-show-i]", show), cap = $("[data-show-cap]", show); let k = 0, timer;
      const to = (i) => { sl[k].classList.remove("on"); sb[k].classList.remove("on"); sb[k].setAttribute("aria-selected", "false"); k = (i + sl.length) % sl.length; sl[k].classList.add("on"); sb[k].classList.add("on"); sb[k].setAttribute("aria-selected", "true"); cap.textContent = A.slides[k][1]; };
      const run = () => { clearInterval(timer); if (!J.rm) timer = setInterval(() => { if (!document.hidden) to(k + 1); }, 5000); };
      sb.forEach((b) => b.addEventListener("click", () => { to(+b.dataset.showI); run(); }));
      run();
    }

    /* timeline page viewer */
    const vw = $("[data-viewer]");
    if (vw) {
      let cur = 0; const P = A.timeline.pages, img = $("[data-page-img]", vw), th = $$("[data-page]", vw);
      const set1 = (i) => { cur = Math.max(0, Math.min(P.length - 1, i)); img.src = P[cur]; img.alt = `50 Years of IIMB: Timeline, page ${cur + 1}`; $("[data-page-n]", vw).textContent = `Page ${n2(cur + 1)} of ${n2(P.length)}`; th.forEach((b, j) => { b.classList.toggle("on", j === cur); if (j === cur) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); const list = th[cur].closest("ol"); list.scrollTo({ top: th[cur].offsetTop - list.clientHeight / 2 + th[cur].offsetHeight / 2, left: th[cur].offsetLeft - list.clientWidth / 2 + th[cur].offsetWidth / 2, behavior: "smooth" }); };
      th.forEach((b) => b.addEventListener("click", () => set1(+b.dataset.page)));
      $$("[data-page-step]", vw).forEach((b) => b.addEventListener("click", () => set1(cur + +b.dataset.pageStep)));
      $("[data-page-zoom]", vw).addEventListener("click", () => lb(P.map((s, i) => [s, `50 Years of IIMB: Timeline, page ${i + 1}`]), cur));
      vw.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") set1(cur + 1); if (e.key === "ArrowLeft") set1(cur - 1); });
    }

    /* oral histories: decade chips and the name search */
    const flt = $("[data-filter]");
    if (flt) {
      let dec = "", q = "";
      const apply = () => { let n = 0; $$("[data-people] .ax-pc").forEach((li2) => { const on = (!dec || li2.dataset.dec === dec) && (!q || li2.dataset.name.includes(q)); li2.hidden = !on; if (on) n++; }); $("[data-res-count]").textContent = n ? plural(n, "interview", "interviews") : "No interview matches"; };
      $$(".ax-chip", flt).forEach((c) => c.addEventListener("click", () => { dec = c.dataset.dec; $$(".ax-chip", flt).forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", String(x === c)); }); apply(); }));
      $("[data-q]", flt).addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); apply(); });
    }

    /* an interview's playlist */
    const pl = $("[data-play]");
    if (pl) $$("[data-play-i]", pl).forEach((b) => b.addEventListener("click", () => {
      stop(); $("[data-play-stage]", pl).innerHTML = vid(b.dataset.id, b.dataset.t, "ar-yt-lg");
      $("[data-play-t]", pl).textContent = b.dataset.t; $("[data-play-n]", pl).textContent = n2(+b.dataset.playI + 1);
      $$("[data-play-i]", pl).forEach((x) => x.classList.toggle("on", x === b));
      play($("[data-play-stage] [data-yt]", pl));
      pl.scrollIntoView({ behavior: J.rm ? "auto" : "smooth", block: "start" });
    }));

    /* screening room */
    const cin = $("[data-cinema]");
    if (cin) {
      const all = JSON.parse($("[data-films]").textContent);
      $$("[data-film]").forEach((b) => b.addEventListener("click", () => {
        const f = all[+b.dataset.film]; stop();
        $("[data-cinema-stage]").innerHTML = vid(f.id, f.h, "ar-yt-lg"); $("[data-cinema-k]").textContent = f.h; $("[data-cinema-h]").textContent = f.cap || f.h; $("[data-cinema-p]").innerHTML = paras(f.p);
        $$("[data-film]").forEach((x) => x.classList.toggle("on", x === b));
        play($("[data-cinema-stage] [data-yt]")); cin.scrollIntoView({ behavior: J.rm ? "auto" : "smooth", block: "start" });
      }));
    }

    /* the period line: a period shows its headline entry below the line */
    $$("[data-era]").forEach((box) => $$("[data-era-i]", box).forEach((b) => b.addEventListener("click", () => {
      const x = ERAS[+b.dataset.eraI]; $$("[data-era-i]", box).forEach((o) => o.classList.toggle("on", o === b));
      $("[data-era-out]", box).innerHTML = `<p class="ax-era-y num">${esc(x.era)}</p><p class="ax-era-t">${esc(cut(x.t))}</p><a class="ulink" href="about.html#timeline">Open the Milestones</a>`;
    })));

    /* snippets month rail follows the reading */
    const rail = $$("[data-rail]");
    if (rail.length) {
      const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) rail.forEach((a) => a.classList.toggle("on", a.dataset.rail === en.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
      $$(".ax-snip").forEach((s) => io.observe(s));
      rail.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo("#" + a.dataset.rail); }));
    }
    $$('.ax-jump a, .ax-shelf a, .ax-oh a[href^="#"], a.ax-gj-jump').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); J.scrollTo(a.getAttribute("href")); }));

    /* the one-row menu scrolls sideways on narrow screens: start it at the page you are on */
    const mn = $(".ax-menu"), cur = mn && $('[aria-current="page"]', mn);
    if (cur && mn.scrollWidth > mn.clientWidth) mn.scrollLeft = cur.offsetLeft - mn.clientWidth / 2 + cur.offsetWidth / 2;

    /* the tag: every section (a page each), and under the page you are on, its parts */
    const items = [{ t: "Home", href: url(), here: !here }];
    S.forEach((x) => { items.push({ t: x.t, href: url(x.id), here: here === x }); if (here === x) items.push(...sub); });
    J.hangIndex && J.hangIndex(items, { label: "IIMB Archives" });
  }

  render();
  wire();
  if (location.hash) { const t = $(location.hash); if (t) setTimeout(() => J.scrollTo(location.hash), 300); }
})();
