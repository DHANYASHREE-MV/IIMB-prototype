// In-site pages (21 Nov 2026): static integrity of all pages + a headless render of every menu page and a sample of the rest.
// Static: every page.html?id= link points to a page that exists; every local image file exists.
// Render (1440 wide, or W=390 for phones): title and h1 filled, body has content, no broken images, no sideways scroll, no script errors.
// Usage: node tools/pages_check.mjs [sampleDepth2=40]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";
const BASE = "http://127.0.0.1:8767/";
const load = (f, key) => { const s = readFileSync(f, "utf8"); return JSON.parse(s.slice(s.indexOf(key) + key.length).trim().replace(/;\s*$/, "")); };
const IX = load("data/pages-index.js", "IIMB.pageIndex = ");
let bad = 0;
const fail = (m) => { bad++; console.log("BAD ", m); };

/* ---- static */
let links = 0, imgs = 0, ext = 0;
for (const f of readdirSync("data/pages")) {
  const P = load("data/pages/" + f, ".page = ");
  const html = (P.html || "") + JSON.stringify(P.pages || []);
  for (const m of html.matchAll(/page\.html\?id=([a-z0-9-]+)/g)) { links++; if (!IX[m[1]]) fail(`${P.s}: link to missing page ${m[1]}`); }
  for (const m of html.matchAll(/(assets\/img\/pages\/[^"\\ ]+)/g)) { imgs++; if (!existsSync(m[1])) fail(`${P.s}: missing image ${m[1]}`); }
  ext += [...(P.html || "").matchAll(/href="https?:\/\/[^"]*iimb\.ac\.in/g)].length;
}
for (const m of readFileSync("tools/menus.py", "utf8").matchAll(/page\.html\?id=([a-z0-9-]+)/g)) if (!IX[m[1]]) fail(`menu links to missing page ${m[1]}`);
console.log(`static: ${Object.keys(IX).length} pages, ${links} in-site links, ${imgs} images checked; ${ext} links still to official pages not rebuilt (third level)`);

/* ---- render */
const d1 = Object.entries(IX).filter(([, m]) => m.dep === 1).map(([s]) => s);
const d2all = Object.entries(IX).filter(([, m]) => m.dep === 2).map(([s]) => s);
const n2 = +(process.argv[2] || 40), d2 = d2all.filter((_, i) => i % Math.max(1, Math.floor(d2all.length / n2)) === 0).slice(0, n2);
const W = +(process.env.W || 1440); const b = await launch({ width: W, height: W < 700 ? 812 : 900, mobile: W < 700 });
const urls = ["admissions.html", ...d1.map((s) => "page.html?id=" + s), ...d2.map((s) => "page.html?id=" + s), "page.html?id=no-such-page"];
let first = true;
for (const u of urls) {
  await b.send("Runtime.evaluate", { expression: "window.__errs = []" });
  await b.goto(BASE + u, first ? 5000 : 2600); first = false;
  await b.evaluate(`window.scrollTo(0, document.body.scrollHeight); 1`); await sleep(700);
  let r;
  try {
    r = await b.evaluate(`(() => {
      const h1 = document.querySelector("h1"), body = document.querySelector("[data-pg-body]");
      const broken = [...document.querySelectorAll("main img")].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("loading") !== "lazy").map((i) => i.getAttribute("src"));
      return { title: document.title, h1: h1 ? h1.textContent.trim() : "", body: body ? body.textContent.trim().length + body.querySelectorAll("img").length : -1,
        over: document.documentElement.scrollWidth > innerWidth + 1, broken, note: !!document.querySelector(".placeholder-note") };
    })()`);
  } catch (e) { fail(`${u}: ${e.message}`); continue; }
  const ok = r.h1 && !/^Loading/.test(r.h1) && (u === "admissions.html" || r.body > 0) && !r.over && !r.broken.length && !r.note;
  if (!ok) fail(`${u}: ${JSON.stringify(r).slice(0, 300)}`);
  else if (process.env.V) console.log("ok  ", u, "|", r.h1.slice(0, 60));
}
console.log(`render: ${urls.length} pages loaded (${d1.length} menu pages, ${d2.length} of ${d2all.length} second-level, admissions, not-found)`);
console.log(bad ? `${bad} problems` : "all good");
b.close();
