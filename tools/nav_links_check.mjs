// Verify every main-menu dropdown link (and the programme-page bars).
// Internal links: the page renders (h1 present, no error), any #anchor exists, ?id= / ?area= resolve to content.
// External links (official site): with EXTERNAL=1, each is opened in headless Edge and must not be an error page.
// Usage: node tools/nav_links_check.mjs [outJson]
import { writeFileSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";
const BASE = "http://127.0.0.1:8767/";
const b = await launch({ width: 1440, height: 900 });
await b.goto(BASE + "index.html", 7000);
const links = await b.evaluate(`[...new Map([...document.querySelectorAll(".dd a")].map((a) => [a.getAttribute("href"), a.textContent.replace(" (official site)", "").trim()])).entries()]`);
const internal = links.filter(([h]) => !/^https?:/.test(h)), external = links.filter(([h]) => /^https?:/.test(h));
const res = { internal: [], external: [] };
let bad = 0;
for (const [h, t] of internal) {
  await b.goto(BASE + h, 3500);
  const [path, hash] = h.split("#");
  const r = await b.evaluate(`(() => { const h1 = document.querySelector("h1"); const anchor = ${JSON.stringify(hash || "")};
    const extra = location.pathname.endsWith("faculty.html") && location.search.includes("area=") ? document.querySelectorAll(".fcard").length : null;
    return { h1: h1 ? h1.textContent.trim().slice(0, 60) : "", anchorOk: !anchor || !!document.getElementById(anchor), cards: extra,
      progOk: location.pathname.endsWith("programme.html") ? !!document.querySelector(".pdc, #overview") : true,
      personOk: location.pathname.endsWith("person.html") ? !!document.querySelector("[data-pp-name]").textContent.trim() : true }; })()`);
  const ok = r.h1 && r.anchorOk && r.progOk && r.personOk && (r.cards === null || r.cards > 0);
  if (!ok) bad++;
  res.internal.push({ h, t, ok, ...r });
  console.log(ok ? "ok  " : "BAD ", h, "|", t, "|", r.h1, r.cards !== null ? `(${r.cards} faculty)` : "");
}
if (process.env.EXTERNAL) {
  for (const [h, t] of external) {
    let ok = false, title = "", err = "";
    try {
      await b.goto(h, 5000);
      const r = await b.evaluate(`({ t: document.title, u: location.href, txt: (document.body ? document.body.innerText : "").slice(0, 400), pdf: document.contentType })`);
      title = r.t;
      ok = !/page not found|404|not found|error|can.t reach|refused/i.test(r.t + " " + r.txt.slice(0, 200)) || r.pdf === "application/pdf";
    } catch (e) { err = e.message; }
    if (!ok) bad++;
    res.external.push({ h, t, ok, title, err });
    console.log(ok ? "ok  " : "BAD ", h, "|", t, "|", title.slice(0, 70), err);
  }
}
console.log(`${internal.length} internal, ${external.length} external links; ${bad} problems`);
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
b.close();
