// Functional checks in headless Edge: every route and detail page renders without errors, has one h1,
// internal links resolve, and the main interactions work. Usage: node tools/check.mjs   (server on :8767)
import { readFileSync, existsSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";

const BASE = "http://127.0.0.1:8767/";
const results = []; let fails = 0;
const ok = (name, cond, info = "") => { results.push(`${cond ? "PASS" : "FAIL"}  ${name}${info ? "  — " + info : ""}`); if (!cond) fails++; };

// ids from the data files
const read = (f) => readFileSync("data/" + f, "utf8");
const ids = (src, re) => [...src.matchAll(re)].map((m) => m[1]);
const progIds = ids(read("institute.js"), /\{ id: "([a-z0-9-]+)", short:/g);
const oldCentreIds = ids(read("institute.js"), /\{ id: "([a-z0-9-]+)", name: "[^"]+", abbr:/g);
const centreIds = ids(read("centres-index.js"), /"id":"([a-z0-9-]+)","name"/g);
const OUT = ["ccmrm", "ccgs", "cencomm", "cdpg", "chep", "mijsc", "nsrcel", "tony-james", "dcal", "phc4uhc", "reri"]; // these open their own IIMB website
const themeIds = ids(read("institute.js"), /\{ id: "([a-z]+)", t: "[^"]+", d:/g);
const facIds = ids(read("faculty.js"), /"id": "([a-z0-9-]+)"/g);
const newsIds = ids(read("news.js"), /^"id": "([^"]+)"/gm);
const eventIds = ids(read("events.js"), /^"id": "([^"]+)"/gm);

const pages = ["index.html", "about.html", "programmes.html", "research.html", "research-list.html?id=cases", "faculty.html", "partnerships.html", "news.html", "centres.html", "campus.html", "industry.html", "search.html?q=pgp", "credits.html", "rti.html", "student-verification.html", "tender-notices.html", "media-room.html", "terms-of-use.html", "disclaimer.html", "copyright-policy.html", "accessibility-statement.html", "help.html", "feedback.html", "annual-reports.html", "history-project.html", "alumni-relations-development-report.html", "carbon-footprint-report.html", "thought-leadership-articles.html", "nirf.html", "iimb-digest.html",
  ...progIds.map((i) => `programme.html?id=${i}`), ...centreIds.filter((i) => !OUT.includes(i)).map((i) => `centre.html?id=${i}`), ...themeIds.map((i) => `theme.html?id=${i}`),
  ...facIds.filter((_, i) => i % 9 === 0).map((i) => `person.html?id=${i}`), ...newsIds.filter((_, i) => i % 4 === 0).map((i) => `story.html?id=${i}`), ...eventIds.map((i) => `story.html?id=${i}`)];

const b = await launch({ width: 1440, height: 900 });
const links = new Set();
for (const p of pages) {
  const errs = [];
  const off = b.on((d) => {
    if (d.method === "Runtime.exceptionThrown") errs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === "Log.entryAdded" && d.params.entry.level === "error" && !/youtube|ytimg/.test(d.params.entry.url || "")) errs.push(d.params.entry.text + " " + (d.params.entry.url || ""));
  });
  await b.goto(BASE + p, p === "index.html" ? 4000 : 1600);
  const info = await b.evaluate(`(() => ({ h1: document.querySelectorAll('h1').length, h1t: (document.querySelector('h1')||{}).textContent || '', main: (document.querySelector('main')||{textContent:''}).textContent.replace(/\s+/g,' ').length, note: !!document.querySelector('main .placeholder-note:not(.cm-slot)'), url: location.href, links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => h && !/^(https?:|mailto:|tel:|#)/.test(h)) }))()`);
  info.links.forEach((l) => links.add(l));
  ok(`render ${p}`, !errs.length && info.h1 === 1 && info.main > 400 && !info.note, errs.length ? errs.join(" | ").slice(0, 200) : `h1=${info.h1} "${info.h1t.trim().slice(0, 50)}" chars=${info.main}`);
  off();
}

// internal links: file exists, and id parameters point at real records
const known = { programme: progIds, centre: [...centreIds, ...oldCentreIds], theme: themeIds, person: facIds, story: [...newsIds, ...eventIds] };
let bad = [];
for (const l of links) {
  const [path, query = ""] = l.split("#")[0].split("?");
  const file = path || "index.html";
  if (!existsSync(file)) { bad.push(l); continue; }
  const id = new URLSearchParams(query).get("id"), page = file.replace(".html", "");
  if (id && known[page] && !known[page].includes(id)) bad.push(l);
}
ok(`internal links (${links.size} unique)`, !bad.length, bad.slice(0, 8).join(", "));

// interactions
const ev = (e, aw) => b.evaluate(e, aw);
await b.goto(BASE + "index.html", 3500);
await b.send("Input.dispatchKeyEvent", { type: "keyDown", key: "/", text: "/" }); await sleep(900);
ok("search overlay opens with /", await ev("!document.getElementById('finder').hidden"));
await ev("var qi=document.getElementById('finder-q'); qi.value='csitm'; qi.dispatchEvent(new Event('input'))"); await sleep(300);
ok("search overlay finds CSITM", await ev("[...document.querySelectorAll('#finder-results .res-item')].some(a=>/CSITM|Software and Information/.test(a.textContent))"));
await b.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" }); await sleep(800);
ok("search overlay closes with Esc", await ev("document.getElementById('finder').hidden"));
await ev("document.querySelector('[data-open-contents]').click()"); await sleep(1300);
ok("contents overlay opens with 10 sections", await ev("!document.getElementById('contents').hidden && document.querySelectorAll('.toc > li').length===10"));
ok("contents overlay lists About, Programmes, Admissions and Faculty pages", await ev("['about','programmes','admissions','faculty'].every((k)=>document.querySelectorAll('#toc-sub-'+k+' a').length>5)"));
await b.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" }); await sleep(900);
ok("contents overlay closes with Esc", await ev("document.getElementById('contents').hidden"));
ok("cover film element present", await ev("!!document.querySelector('[data-cover-film] video')"));
await ev("document.querySelector('[data-aud]').value='researcher'; document.querySelector('[data-cover-finder] button').click()"); await sleep(2200);
ok("cover finder routes to programmes for researchers (with page leaf)", await ev("location.pathname.endsWith('programmes.html') && location.search.includes('for=researcher')"), await ev("location.href"));
await sleep(1500);
ok("finder shows 2 researcher programmes", await ev("document.querySelectorAll('.prog-row').length===2"));
await ev("document.querySelector('[data-aud=professional]').click()"); await sleep(1000);
ok("audience switch reflows list (3 programmes)", await ev("document.querySelectorAll('.prog-row').length===3"));
await ev("document.querySelector('[data-fmt=weekend]').click()"); await sleep(900);
ok("format filter narrows to PGPEM", await ev("document.querySelectorAll('.prog-row').length===1 && /PGPEM/.test(document.querySelector('.prog-row').textContent)"));
await ev("document.querySelector('[data-reset]').click()"); await sleep(900);
await ev("document.querySelector('[data-cmp-id=pgp]').click(); document.querySelector('[data-cmp-id=epgp]').click()"); await sleep(900);
ok("compare two programmes shows table + tray", await ev("!document.querySelector('[data-compare-sec]').hidden && document.querySelectorAll('[data-cmp] thead th').length===3 && document.querySelector('[data-tray]').classList.contains('on')"));

await b.goto(BASE + "faculty.html", 3000);
const total = await ev("document.querySelectorAll('.fcard').length");
ok("faculty directory lists 109", total === 109, String(total));
await ev("var qi=document.querySelector('[data-fc-q]'); qi.value='supply chain'; qi.dispatchEvent(new Event('input'))"); await sleep(900);
const nInfl = await ev("document.querySelectorAll('.fcard').length");
ok("faculty search 'supply chain' narrows", nInfl > 0 && nInfl < 20, String(nInfl));
await ev("var qi=document.querySelector('[data-fc-q]'); qi.value='zzzz'; qi.dispatchEvent(new Event('input'))"); await sleep(900);
ok("faculty empty state", await ev("!!document.querySelector('[data-fc-groups] .empty')"));
await ev("document.querySelector('[data-fc-reset]').click()"); await sleep(600);
await ev("document.querySelector('[data-area=information-systems]').click()"); await sleep(900);
ok("faculty area filter: Information Systems = 5", await ev("document.querySelectorAll('.fcard').length") === 5);
await ev("document.querySelector('.fc-groups').scrollIntoView()"); await sleep(1500);
ok("portraits load", await ev("[...document.querySelectorAll('.fcard img')].every(i=>i.complete&&i.naturalWidth>0)"));

await b.goto(BASE + "research.html", 3500);
ok("research landing: 13 official photos, 6 figures, 9 glimpse cards, 11 events, no repeated lists", await ev("document.querySelectorAll('.rh-slide').length===13 && document.querySelector('[data-rh-cap-t]').textContent.length>20 && document.querySelectorAll('.rh-figs li').length===6 && document.querySelectorAll('.rh-glc').length===9 && document.querySelectorAll('.rh-evi').length===11 && !['seminars','workshops','articles','videos','reports','start','collection'].some((id)=>document.getElementById(id))"));
await ev("const q=document.querySelector('#rh-q'); q.value='supply chain'; q.dispatchEvent(new Event('input'))"); await sleep(700);
ok("research hub search finds items across lists", await ev("document.querySelectorAll('.rh-res-l li a').length>0 && document.querySelectorAll('.rh-res-chips a').length>1"));
await b.goto(BASE + "research-list.html?id=working-papers", 3500);
ok("working papers: all 694, 24 shown + load more", await ev("document.querySelector('[data-rl-found]').textContent.startsWith('694') && document.querySelectorAll('[data-rl-list] > *').length===24 && !!document.querySelector('[data-more]')"));
await ev("document.querySelector('.rl-bar[data-y=\"2020\"]').click()"); await sleep(900);
ok("working papers: year bar filters", await ev("/^\\d+ of 694/.test(document.querySelector('[data-rl-found]').textContent)"));
for (const [id, n] of [["journal", 50], ["cases", 332], ["internal", 219], ["external", 3], ["books", 79], ["reports", 13], ["stories", 224], ["videos", 20]]) {
  await b.goto(BASE + "research-list.html?id=" + id, 3000);
  ok(`research list ${id}: ${n} items`, await ev(`document.querySelector('[data-rl-found]').textContent.startsWith('${n} ')`), await ev("document.querySelector('[data-rl-found]').textContent"));
}
await b.goto(BASE + "research-list.html?id=cases", 3500);
ok("research list shows the official intro", await ev("!document.querySelector('[data-rl-intro]').hidden && document.querySelector('[data-rl-intro]').textContent.includes('Harvard Business Publishing')"));
await ev("const s=document.querySelector('select[data-k=pub]'); s.value='IIMB-IVEY'; s.dispatchEvent(new Event('change',{bubbles:true}))"); await sleep(800);
ok("cases filter by IIMB-IVEY", await ev("document.querySelector('[data-rl-found]').textContent.startsWith('13 of 332')"), await ev("document.querySelector('[data-rl-found]').textContent"));
ok("research sub-page: official heading + R&P Links tag, no tab strip", await ev("document.querySelector('[data-rl-oh]').textContent==='Case Studies' && !document.querySelector('.rl-tabs') && document.querySelectorAll('.rl-hang .hang-panel a').length===9"));
await b.goto(BASE + "research.html", 3500);
ok("research menu: R&P Links starts with Journal Publications (no repeated landing link)", await ev(`(() => { const g = [...document.querySelectorAll("ul")].filter((u) => u.previousElementSibling && u.previousElementSibling.textContent.trim() === "R&P Links"); return g.length > 0 && g.every((u) => u.querySelector("li a").getAttribute("href") === "research-list.html?id=journal" && !u.querySelector("a[href='research.html']")); })()`));

await b.goto(BASE + "theme.html?id=markets", 3000);
await ev("document.querySelector('[data-th=digital]').click()"); await sleep(1800);
ok("theme switch in place updates URL + title", await ev("location.search.includes('digital') && /AI, analytics/.test(document.querySelector('[data-th-title]').textContent)"));

await b.goto(BASE + "news.html", 3000);
const before = await ev("document.querySelectorAll('.st').length");
await ev("document.querySelector('[data-m=\"2026-09\"]').click()"); await sleep(900);
const after = await ev("document.querySelectorAll('.st').length");
ok("news month ribbon filters", after > 0 && after < before, `${before} → ${after}`);
await ev("document.querySelector('[data-view=events]').click()"); await sleep(900);
ok("news events view hides stories", await ev("document.querySelector('[data-st-sec]').hidden"));

await b.goto(BASE + "partnerships.html", 3000);
await ev("document.querySelector('[data-enq] button[type=submit]').click()"); await sleep(500);
ok("enquiry form shows validation errors", await ev("!document.getElementById('err-name').hidden && document.activeElement.id==='enq-name'"));

await b.goto(BASE + "centres.html", 3500);
ok("centres landing: the official 13 centres with their summaries, as on iimb.ac.in", await ev("document.querySelectorAll('.cl-card').length===13 && document.querySelectorAll('.cl-s').length===13 && document.querySelectorAll('[data-cl-ov] p').length===2 && [...document.querySelectorAll('.cl-card a')].some((a) => a.getAttribute('href') === 'https://www.iimb.ac.in/chep/')"));
await ev("const i=document.querySelector('[data-cl-q]'); i.value='mizuho'; i.dispatchEvent(new Event('input'))"); await sleep(600);
ok("centres search narrows the list", await ev("document.querySelectorAll('.cl-card').length===1"));
await b.goto(BASE + "centre.html?id=csitm", 4000);
ok("centre page: a tab per official page, content shown", await ev("document.querySelectorAll('[data-cx-tabs] li').length===IIMB.centresIndex.centres.find(c=>c.id==='csitm').n && document.querySelector('[data-cx-page]').textContent.trim().length>200"));
await ev("document.querySelectorAll('[data-cx-tabs] li')[1].querySelector('a,button').click()"); await sleep(1500);
ok("centre page: switching tabs updates the URL", await ev("/[?&]p=/.test(location.search) && document.querySelector('[data-cx-page]').textContent.trim().length>20"));

await b.goto(BASE + "about.html", 3000);
ok("about milestones: one card per official period, and a card opens that period's full timeline", await ev("(() => { const T = IIMB.timelineOfficial, b = document.querySelectorAll('[data-tl-open]'); if (document.querySelectorAll('.tl-item').length !== T.length || !b.length) return false; b[0].click(); const n = document.querySelectorAll('[data-tl-body] .tlv-i').length; document.querySelector('[data-tl-close]').click(); return n === T[0].items.length; })()"));

// reduced motion: content visible without animation, no smooth-scroll
const rm = await launch({ width: 1440, height: 900, reducedMotion: true });
await rm.goto(BASE + "index.html", 5000);
ok("reduced motion: no Lenis, cover title visible", await rm.evaluate("!document.documentElement.classList.contains('lenis') && getComputedStyle(document.querySelector('.cover-qs-t')).visibility==='visible' && !document.documentElement.classList.contains('mp')"));
ok("reduced motion: film not autoplaying", await rm.evaluate("document.querySelector('[data-cover-film] video').paused"));
rm.close();

console.log(results.join("\n"));
console.log(`\n${results.length - fails}/${results.length} passed`);
b.close();
process.exit(fails ? 1 : 0);
