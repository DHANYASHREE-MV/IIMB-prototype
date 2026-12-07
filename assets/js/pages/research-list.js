/* Research sub-pages — 6 Dec 2026. One template for the nine R&P lists (research-list.html?id=…): every item from the
   official list and its detail page (IIMB.researchOfficial / IIMB.researchHub). Search, filters by year, area and status,
   a year chart that filters on click, abstracts that open in place, copy-ready citations and "load more". */
(() => {
  const { $, $$ } = J;
  const X = IIMB.rxUI, { esc, ico, COLS, col, items, yearOf } = X;
  const P = new URLSearchParams(location.search);
  const c = col(P.get("id")) || col("working-papers");
  const ALL = items(c).map((x, i) => ({ x, i, y: yearOf(x), t: X.text(c, x) }));
  const PAGE = c.id === "videos" || c.id === "reports" ? 999 : 24;
  const st = { q: P.get("q") || "", y: "all", area: "all", status: "all", pub: "all", shown: PAGE };
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  /* the heading each list has on iimb.ac.in */
  const OFFH = { "working-papers": "Working Papers", journal: "Journal Publications", cases: "Case Studies", books: "Book Research", reports: "Annual Reports", internal: "Research Projects", external: "External Research Projects" };

  /* the R&P Links as the floating tag the hub uses (bottom corner): the current list, n/total, the others on open */
  function tag() {
    const L = (COLS.map((k) => ({ id: k.id, t: k.short || k.t, n: items(k).length, u: `research-list.html?id=${k.id}` })));
    const at = L.findIndex((k) => k.id === c.id);
    const nav = document.createElement("nav");
    nav.className = "hang rl-hang"; nav.setAttribute("aria-label", "R&P Links");
    nav.innerHTML = `<div class="hang-panel" id="hang-list" hidden><p class="hang-h">Research · R&amp;P Links</p><ol>${L.map((k, i) => `<li><a href="${k.u}"${i === at ? ' class="on" aria-current="page"' : ""}><span class="num">${String(i + 1).padStart(2, "0")}</span><span>${esc(k.t)}${k.n != null ? ` <em>${k.n}</em>` : ""}</span></a></li>`).join("")}</ol></div>
      <button class="hang-btn" type="button" aria-expanded="false" aria-controls="hang-list"><span class="hang-k">Research · R&amp;P Links</span><span class="hang-cur">${esc(c.short || c.t)}</span><span class="hang-n num">${at + 1}/${L.length}</span><svg class="ico hang-ch" aria-hidden="true"><use href="#i-chev-r"/></svg><i class="hang-prog" data-hang-prog></i></button>`;
    document.body.appendChild(nav);
    const btn = $(".hang-btn", nav), panel = $(".hang-panel", nav), foot = $(".site-footer");
    const set = (open) => { panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); };
    btn.addEventListener("click", () => set(panel.hidden));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target)) set(false); });
    let raf = 0;
    const tick = () => { raf = 0;
      const shown = !foot || foot.getBoundingClientRect().top > innerHeight * 0.85;
      nav.classList.toggle("show", shown); if (!shown && !panel.hidden) set(false);
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      $("[data-hang-prog]", nav).style.transform = `scaleX(${Math.min(1, scrollY / max)})`; };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener("resize", tick); tick();
  }

  const areas = uniq(ALL.flatMap((o) => X.areasOf(o.x))).sort();
  const isPj = c.id === "internal" || c.id === "external";
  const stats = uniq(ALL.map((o) => (c.id === "internal" || c.id === "external") ? X.statusOf(o.x) : "")).sort();
  const groups = c.id === "videos" ? uniq(ALL.map((o) => o.x.grp)) : [];
  const pubs = c.id === "cases" ? uniq(ALL.map((o) => "IIMB-" + (o.x.pub || "HBP"))) : [];

  function filtered() {
    const words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
    return ALL.filter((o) => (st.y === "all" || String(o.y) === st.y)
      && (st.area === "all" || X.areasOf(o.x).includes(st.area) || o.x.grp === st.area)
      && (st.status === "all" || X.statusOf(o.x) === st.status)
      && (st.pub === "all" || "IIMB-" + (o.x.pub || "HBP") === st.pub)
      && words.every((w) => o.t.includes(w)));
  }

  function years() {
    const ys = ALL.map((o) => o.y).filter(Boolean);
    const el = $("[data-rl-years]");
    if (ys.length < 6) { el.hidden = true; return; }
    const lo = Math.min(...ys), hi = Math.max(...ys), cnt = {};
    ys.forEach((y) => (cnt[y] = (cnt[y] || 0) + 1));
    const mx = Math.max(...Object.values(cnt));
    el.innerHTML = `<p class="rl-yh">${esc(c.short || c.t)} by year${c.id === "internal" || c.id === "external" ? " initiated" : ""} <span class="mute">— select a year to filter</span></p><div class="rl-bars" role="group" aria-label="Filter by year">${Array.from({ length: hi - lo + 1 }, (_, k) => lo + k).map((y) => `<button type="button" class="rl-bar${String(y) === st.y ? " is-on" : ""}" data-y="${y}" aria-pressed="${String(y) === st.y}" title="${y}: ${cnt[y] || 0}"><i data-grow="y" style="height:${cnt[y] ? Math.max(6, (cnt[y] / mx) * 100) : 0}%"></i><span>${(y === lo || y === hi || (y % 5 === 0 && y - lo > 2 && hi - y > 2)) ? y : ""}</span></button>`).join("")}</div>`;
  }

  /* pictures in the hero: covers or photos from the list itself, else a photo from the official R&P slider with its caption */
  /* the hero shows the newest three entries of the list itself as a small stack of cards: what the page is about.
     Covers and portraits stay at their own small size so they are never blown up and blurred. */
  function art() {
    const el = $("[data-rl-art]");
    const top = (c.id === "stories" || c.id === "videos" ? ALL.slice() : ALL.slice().sort((a, b) => (b.y || 0) - (a.y || 0) || a.i - b.i)).slice(0, 3); /* stories and videos: the official order, newest first */
    if (!top.length) return;
    const one = ({ x }) => {
      const s = c.id === "stories" ? X.story(x) : null;
      const t = s ? s.title : c.id === "reports" ? X.reportTitle(x) : x.t;
      const by = s ? s.by : x.au || x.team || "";
      const m = String(x.status || "").match(/Initiated in ([A-Za-z]+ \d{4})/);
      const k = c.id === "working-papers" ? `WP No. ${x.no}` : c.id === "journal" ? x.journal : c.id === "cases" ? `IIMB-${x.pub || "HBP"}${x.y ? " · " + x.y : ""}`
        : m ? `Initiated in ${m[1]}` : c.id === "stories" ? s.kind : c.id === "videos" ? x.grp : yearOf(x) || "";
      const im = c.id === "videos" ? `https://i.ytimg.com/vi/${x.id}/mqdefault.jpg` : x.cover || x.img || "";
      return `<li class="rl-sc${im ? " has-im" : ""}${c.id === "videos" ? " is-vid" : ""}">${im ? `<img src="${esc(im)}" alt="" loading="eager">` : ""}<span class="rl-sc-tx">${k ? `<span class="rl-sc-k">${esc(k)}</span>` : ""}<span class="rl-sc-t">${esc(t)}</span>${by ? `<span class="rl-sc-a">${esc(by)}</span>` : ""}</span></li>`;
    };
    el.hidden = false; el.classList.add("is-stack");
    el.innerHTML = `<p class="rl-sc-h">Latest in ${esc(c.short || c.t)}</p><ol class="rl-stack">${top.map(one).join("")}</ol>`;
  }

  /* research projects: where they stand and the areas they cover, counted from the official list; an area filters on click */
  function projects() {
    const el = $("[data-rl-pjx]"); if (!isPj) return;
    const by = (f) => { const m = {}; ALL.forEach((o) => f(o.x).forEach((k) => (m[k] = (m[k] || 0) + 1))); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
    const sts = by((x) => [X.statusOf(x)].filter((v) => v === "Ongoing" || v === "Completed"));
    const ar = by(X.areasOf), sp = by((x) => [x.sponsor].filter(Boolean)), mx = ar.length ? ar[0][1] : 1;
    const fig = (n, l) => `<li><span class="num">${n}</span><span>${esc(l)}</span></li>`;
    el.hidden = false;
    el.innerHTML = `<ul class="rl-pjx-figs">${sts.map(([k, n]) => fig(n, k)).join("")}${fig(ar.length, ar.length === 1 ? "Research area" : "Research areas")}${fig(sp.length, sp.length === 1 ? "Sponsor" : "Sponsors")}</ul>
      ${ar.length > 2 ? `<div class="rl-pjx-ar"><p class="rl-yh">Projects by area <span class="mute">— select an area to filter</span></p><div class="rl-pjx-bars" role="group" aria-label="Filter by area">${ar.map(([a, n]) => `<button type="button" data-area="${esc(a)}" aria-pressed="false"><span class="rl-pjx-l">${esc(a)}</span><span class="rl-pjx-b"><i style="width:${Math.max(3, (n / mx) * 100)}%"></i></span><span class="rl-pjx-n num">${n}</span></button>`).join("")}</div></div>`
      : `<div class="rl-pjx-ar"><p class="rl-yh">Sponsored by</p><ul class="rl-pjx-sp">${sp.map(([s, n]) => `<li><span>${esc(s)}</span><span class="num">${n}</span></li>`).join("")}</ul><p class="rl-yh">Area</p><p>${ar.map(([a]) => `<span class="rx-chip">${esc(a)}</span>`).join(" ")}</p></div>`}`;
  }

  function selects() {
    const sel = (key, label, opts) => opts.length > 1 ? `<label class="rl-s"><span>${label}</span><select data-k="${key}"><option value="all">All</option>${opts.map((o) => `<option${st[key] === String(o) ? " selected" : ""}>${esc(o)}</option>`).join("")}</select></label>` : "";
    const ys = uniq(ALL.map((o) => o.y)).sort((a, b) => b - a);
    $("[data-rl-sel]").innerHTML = sel("y", "Year", ys) + sel("area", c.id === "videos" ? "Series" : "Area", c.id === "videos" ? groups : areas) + sel("status", "Status", stats) + sel("pub", "Published through", pubs);
  }

  function list(animate) {
    const F = filtered(), show = F.slice(0, st.shown);
    $("[data-rl-found]").textContent = F.length === ALL.length ? `${ALL.length} ${c.verb}` : `${F.length} of ${ALL.length} ${c.verb}`;
    const box = $("[data-rl-list]");
    const draw = () => { box.className = `rl-list rl-${c.id}`; box.innerHTML = show.map((o) => X.card(c, o.x, o.i)).join("") || `<p class="rl-none">Nothing matches. <button type="button" class="ulink" data-reset>Clear the filters</button></p>`; };
    if (animate && J.flip) J.flip(box, draw); else draw();
    if (st.q) hilite(box, st.q);
    $("[data-rl-more]").innerHTML = F.length > st.shown ? `<button type="button" class="btn rl-morebtn" data-more>Load more <span class="mute">(${Math.min(PAGE, F.length - st.shown)} of ${F.length - st.shown} left)</span></button>` : "";
    $$("[data-area]").forEach((b) => { const on = b.dataset.area === st.area; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    $$(".rl-bar").forEach((b) => { const on = b.dataset.y === st.y; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const u = new URL(location.href); st.q ? u.searchParams.set("q", st.q) : u.searchParams.delete("q"); history.replaceState(null, "", u);
  }

  /* mark the search words in titles and authors */
  function hilite(root, q) {
    const words = q.split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return;
    const re = new RegExp(`(${words.join("|")})`, "gi");
    $$(".rx-t a, .rx-t, .rx-au", root).forEach((el) => { if (el.children.length && el.tagName !== "A") return; el.innerHTML = el.textContent.replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch])).replace(re, "<mark>$1</mark>"); });
  }

  function render() {
    document.title = `${c.t} — Research & Publications — IIM Bangalore`;
    $("[data-rl-crumb]").textContent = c.t;
    const h = $("[data-rl-title]"); h.textContent = c.t; h.setAttribute("data-intro", ""); h.setAttribute("data-split", "");
    $("[data-rl-n]").textContent = ALL.length;
    $("[data-rl-verb]").textContent = c.verb;
    const ys = ALL.map((o) => o.y).filter(Boolean);
    if (ys.length > 1 && c.id !== "stories") $("[data-rl-range]").textContent = ` · ${Math.min(...ys)}–${Math.max(...ys)}`;
    $("[data-rl-src]").innerHTML = `Source: <a href="${esc(c.src)}">${esc(c.t)}, iimb.ac.in</a>, every item and its page read ${new Date(IIMB.researchOfficial.scraped).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.`;
    /* the official page's own heading and introduction, set like the About page: heading left, introduction right */
    const intro = (IIMB.researchOfficial.intros || {})[c.id] || [];
    $("[data-rl-oh]").textContent = OFFH[c.id] || c.t;
    $("[data-rl-intro]").innerHTML = intro.map((p, i) => `<p class="${i ? "rl-body" : "dek"}" data-fade>${p}</p>`).join("");
    $("[data-rl-head]").hidden = !intro.length;
    $("[data-rl-q]").value = st.q;
    art(); projects(); years(); selects(); list(false);

    const tools = $("[data-rl-tools]");
    let tm;
    tools.addEventListener("submit", (e) => e.preventDefault());
    $("[data-rl-q]").addEventListener("input", (e) => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); st.shown = PAGE; list(true); }, 160); });
    tools.addEventListener("change", (e) => { const k = e.target.dataset.k; if (!k) return; st[k] = e.target.value; st.shown = PAGE; list(true); });
    $("main").addEventListener("click", (e) => {
      const b = e.target.closest("[data-y]");
      const ab = e.target.closest("[data-area]");
      if (ab) { st.area = st.area === ab.dataset.area ? "all" : ab.dataset.area; st.shown = PAGE; const s = $("select[data-k=area]"); if (s) s.value = st.area; list(true); return; }
      if (b) { st.y = st.y === b.dataset.y ? "all" : b.dataset.y; st.shown = PAGE; const s = $("select[data-k=y]"); if (s) s.value = st.y; list(true); return; }
      if (e.target.closest("[data-more]")) { const before = st.shown; st.shown += PAGE; list(false); reveal(before); return; }
      if (e.target.closest("[data-reset]")) { Object.assign(st, { q: "", y: "all", area: "all", status: "all", pub: "all", shown: PAGE }); $("[data-rl-q]").value = ""; selects(); list(true); }
    });
    tag();
    X.wire($("main"));
    hero();
  }

  /* newly loaded cards rise in, one after another */
  function reveal(from) {
    const g = J.gsap; if (!g || J.rm) return;
    g.fromTo($$("[data-rl-list] > *").slice(from), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.03, ease: J.ease });
  }

  /* the same drifting network as the hub, smaller */
  function hero() {
    const cv = $("[data-rh-net]"); if (!cv) return;
    const cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2); let W, Hh, Pp = [], on = true, raf;
    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; Hh = r.height; cv.width = W * dpr; cv.height = Hh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      Pp = Array.from({ length: Math.round(Math.min(70, (W * Hh) / 12000)) }, () => ({ x: Math.random() * W, y: Math.random() * Hh, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 })); };
    const draw = () => { cx.clearRect(0, 0, W, Hh);
      for (const p of Pp) { if (!J.rm) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > Hh) p.vy *= -1; } }
      for (let i = 0; i < Pp.length; i++) for (let j = i + 1; j < Pp.length; j++) { const a = Pp[i], b = Pp[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { cx.strokeStyle = `rgba(232,227,219,${(1 - d / 130) * 0.2})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); } }
      cx.fillStyle = "rgba(232,227,219,.55)"; for (const p of Pp) { cx.beginPath(); cx.arc(p.x, p.y, 1.4, 0, 6.283); cx.fill(); }
      if (on && !J.rm) raf = requestAnimationFrame(draw); };
    size(); draw(); addEventListener("resize", () => { size(); if (J.rm) draw(); });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on && !J.rm) raf = requestAnimationFrame(draw); }).observe(cv);
  }

  function intro(delay) {
    const tl = J.defaultIntro(delay); const g = J.gsap; if (!g) return;
    g.fromTo(".rh-net", { autoAlpha: 0 }, { autoAlpha: 1, duration: 2, delay });
    const nEl = $("[data-rl-n]"); if (nEl) J.countUp(nEl, null);
    g.fromTo(".rl-art", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4, ease: J.ease, delay: delay + 0.3 });
    g.fromTo(".rl-sc", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.12, ease: J.ease, delay: delay + 0.45, clearProps: "transform,opacity,visibility" });
    g.fromTo(".rl-pjx-b i", { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 1.1, ease: "expo.out", stagger: 0.03, scrollTrigger: { trigger: ".rl-pjx", start: "top 85%", once: true } });
    $$(".rl-pjx-figs .num").forEach((n) => J.countUp(n, null));
    g.fromTo(".rl-bar i", { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 1, ease: "expo.out", stagger: { each: 0.012 }, delay: delay + 0.5 });
    g.fromTo("[data-rl-list] > *", { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.045, ease: J.ease, delay: delay + 0.55, clearProps: "transform" });
    return tl;
  }
  J.page(render, intro);
})();
