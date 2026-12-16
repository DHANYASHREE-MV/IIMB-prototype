// Opening-screen checks in headless Edge (server on :8767). Usage: node tools/leaf_check.mjs pages|clicks [width height]
//   pages:  opens every page and sub-page directly: the screen plays, its words match the page's heading, nothing fails.
//   clicks: clicks every link of the header, menus, contents panel and footer: right words, right page, section found.
import { readFileSync, readdirSync } from "node:fs"; import { launch, sleep } from "./cdp.mjs";
const BASE = process.env.BASE || "http://127.0.0.1:8767/", mode = process.argv[2] || "pages", width = +(process.argv[3] || 1440), height = +(process.argv[4] || 810);
const b = await launch({ width, height }); let fails = 0, n = 0;
const norm = (s) => String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9ऀ-ॿ]+/g, " ").trim();
const bad = (u, why) => { fails++; console.log("FAIL", u, "—", why); };
const errs = []; b.on((m) => { if (m.method === "Runtime.exceptionThrown") errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === "Log.entryAdded" && m.params.entry.level === "error" && /127\.0\.0\.1|github\.io/.test(m.params.entry.url || "")) errs.push(m.params.entry.text + " " + m.params.entry.url); });
const J = async (e) => JSON.parse(await b.evaluate(`JSON.stringify(${e})`, true));
if (mode === "pages") {
  await b.goto(BASE + "page.html?id=library", 6000);
  const ids = await J(`({ w: Object.keys(IIMB.leafWords.w).map((k) => k.replace("?", ".html?")), p: IIMB.programmes.map((x) => "programme.html?id=" + x.id), f: IIMB.faculty.map((x) => "person.html?id=" + x.id), s: [...IIMB.news, ...IIMB.events].map((x) => "story.html?id=" + x.id), t: IIMB.themes.map((x) => "theme.html?id=" + x.id) })`);
  const files = readdirSync(".").filter((x) => x.endsWith(".html") && !x.startsWith("home-design") && !/^(index|page|person|programme|story|theme|centre|research-list)\.html$/.test(x));
  const list = [...files, ...ids.p, ...ids.t, ...ids.s, ...ids.f, ...ids.w].filter((u) => !process.env.ONLY || new RegExp(process.env.ONLY).test(u));
  for (const u of list) {
    errs.length = 0; n++;
    await b.goto(BASE + u, 350);
    let r; for (let i = 0; i < 12; i++) { r = await J(`({ t: document.querySelector(".leaf .ttl")?.textContent, s: document.querySelector(".leaf .sub")?.textContent, h: [...document.querySelectorAll("h1,h2,[data-cx-tabs] a[aria-current],[data-cx-tabs] a[aria-selected=true],[data-cx-tabs] .on")].map((x) => x.textContent).join(" | "), title: document.title, url: location.pathname + location.search + location.hash, over: (() => { const a = document.querySelector(".leaf .inner"); return a ? a.scrollWidth > innerWidth || a.offsetHeight > innerHeight : 0; })(), ready: !document.documentElement.classList.contains("leaf-in") && document.readyState !== "loading", hid: (document.querySelector("main")?.textContent.length || 0) })`); if (r.ready && r.h) break; await sleep(250); }
    if (!r.t) bad(u, "no opening words");
    else if (!norm(r.h + " " + r.title).includes(norm(r.t)) && !norm(r.h + " " + r.title).includes(norm(r.s))) bad(u, `words "${r.t}" / "${r.s}" not on page: ${r.title}`);
    if (/Page not found/.test(r.title)) bad(u, "page not found");
    if (r.over) bad(u, "words do not fit: " + r.t);
    if (errs.length) bad(u, errs.join(" | ").slice(0, 200));
  }
} else {
  const homes = ["index.html", "help.html"], seen = new Set();
  const get = `[...document.querySelectorAll("header a[href], footer a[href], #contents a[href], .utility a[href], .mega a[href]")].map((a, i) => [a.href, a.textContent.replace(/\\s+/g, " ").trim() || a.getAttribute("aria-label")])`;
  await b.goto(BASE + homes[0], 3500); const links = await J(get);
  for (const [href, label] of links) {
    if (seen.has(href) || /^(tel|mailto)/.test(href)) continue; seen.add(href); n++; errs.length = 0;
    const path = href.startsWith(BASE) ? href.slice(BASE.length) : "", from = path.startsWith("help.html") ? "index.html" : "help.html";
    await b.goto(BASE + from, 1700); for (let i = 0; i < 20 && !(await b.evaluate("!!(window.J && J.go)")); i++) await sleep(300);
    const c = await J(`(() => { const a = [...document.querySelectorAll("a[href]")].find((x) => x.href === ${JSON.stringify(href)}); if (!a) return null; a.click(); return { t: document.querySelector(".leaf .ttl").textContent, s: document.querySelector(".leaf .sub").textContent, clip: getComputedStyle(document.querySelector(".leaf")).clipPath, stored: sessionStorage.getItem("j-leaf") }; })()`);
    if (!c) { bad(href, "link not on " + from); continue; }
    if (!path) { console.log("out ", label, "=>", c.t, "/", c.s); if (c.t === "Help") bad(href, "no opening screen: " + label); continue; }
    if (!c.stored) { bad(href, "no opening screen: " + label); continue; }
    await sleep(3200);
    const r = await J(`({ url: location.href, t: document.querySelector(".leaf .ttl").textContent, h: [...document.querySelectorAll("h1,h2")].map((x) => x.textContent).join(" | "), title: document.title, hash: !location.hash || (() => { const e = document.getElementById(location.hash.slice(1)); return e ? Math.round(e.getBoundingClientRect().top) : null; })() })`);
    console.log("ok  ", label, "=>", c.t, "/", c.s, "=>", r.url.slice(BASE.length), r.hash === true ? "" : "section at " + r.hash);
    if (r.hash !== true && r.hash !== null && !(r.hash >= -5 && r.hash < 420)) bad(href, "section not reached: " + r.hash);
    if (r.url !== href) bad(href, "opened " + r.url);
    if (r.hash === null) bad(href, "section missing");
    if (r.t !== c.t) bad(href, `arrived with other words: ${r.t}`);
    if (errs.length) bad(href, errs.join(" | ").slice(0, 200));
  }
}
console.log(`${mode}: ${n} checked, ${fails} failed`); b.close(); process.exit(0);
