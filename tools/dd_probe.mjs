// Main-menu dropdowns: open each one, screenshot it, list its links, and check the menu fits at several widths.
// Usage: node tools/dd_probe.mjs <outDir>
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { launch, sleep } from "./cdp.mjs";
const out = process.argv[2] || "dd-shots";
mkdirSync(out, { recursive: true });
const report = {};
for (const w of (process.env.WIDTHS || "1240,1280,1360,1366,1440,1536,1600,1920").split(",").map(Number)) {
  const b = await launch({ width: w, height: 900 });
  await b.goto("http://127.0.0.1:8767/about.html", 8000);
  for (let k = 0; k < 20 && !(await b.evaluate(`!!(document.querySelector(".nav ul") && document.querySelector(".site-header .tools") && document.querySelector(".brand"))`)); k++) await sleep(500);
  console.log("loaded", w, await b.evaluate("location.href + ' ' + document.readyState"));
  report["fit@" + w] = await b.evaluate(`(() => { const n = document.querySelector(".nav ul"), t = document.querySelector(".site-header .tools"), br = document.querySelector(".brand");
    const nr = n.getBoundingClientRect(), tr = t.getBoundingClientRect(), bb = br.getBoundingClientRect();
    const lis = [...n.children].map((li) => li.getBoundingClientRect());
    return { navVisible: getComputedStyle(document.querySelector(".nav")).display !== "none", overlapTools: nr.right > tr.left + 1, overlapBrand: nr.left < bb.right - 1, toolsOffscreen: tr.right > innerWidth + 1, wraps: new Set(lis.map((r) => Math.round(r.top))).size > 1 }; })()`);
  if (w === 1440) {
    for (const key of (process.env.KEYS || "about,programmes,admissions,faculty").split(",")) {
      await b.evaluate(`document.querySelector('.has-dd[data-dd="${key}"] .dd-btn').click()`);
      await sleep(700);
      if (key === "programmes") { await b.evaluate(`(() => { const a = [...document.querySelectorAll('#dd-programmes [data-dd-sub]')][5]; a.dispatchEvent(new PointerEvent("pointerenter")); })()`); await sleep(300); }
      writeFileSync(join(out, `dd-${key}.jpg`), await b.shot({ quality: 70 }));
      report[key] = await b.evaluate(`(() => { const p = document.querySelector("#dd-${key}"); const r = p.getBoundingClientRect(); const cs = getComputedStyle(p);
        return { visible: cs.visibility === "visible" && +cs.opacity > 0.9, height: Math.round(r.height), groups: [...p.querySelectorAll(".dd-col")].map((c) => c.querySelector(".dd-h").textContent + " (" + c.querySelectorAll("li").length + ")"), links: p.querySelectorAll("a").length,
          expanded: document.querySelector('.has-dd[data-dd="${key}"] .dd-btn').getAttribute("aria-expanded") }; })()`);
      await b.evaluate(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); document.querySelector('.has-dd[data-dd="${key}"]').dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
      await sleep(400);
    }
    report.allLinks = await b.evaluate(`[...document.querySelectorAll(".dd a")].map((a) => a.getAttribute("href"))`);
  }
  b.close();
}
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 1));
const { allLinks, ...rest } = report;
console.log(JSON.stringify(rest, null, 1));
console.log("links in panels:", allLinks.length);
