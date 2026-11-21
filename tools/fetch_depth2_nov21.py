"""Fetch the official pages and PDFs linked from inside the 79 menu pages (depth 2), 21 Nov 2026.
Plain HTTP with a browser user agent (iimb.ac.in pages are server-rendered); 8 at a time.
Input research/scrape-nov21/depth2-raw.json; output d2/<slug>.html, d2pdf/<slug>.pdf and depth2.json."""
import json, os, re, sys, urllib.request, concurrent.futures as cf
from urllib.parse import urlparse, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, "research", "scrape-nov21")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
os.makedirs(os.path.join(R, "d2"), exist_ok=True); os.makedirs(os.path.join(R, "d2pdf"), exist_ok=True)
items = json.load(open(os.path.join(R, "depth2-raw.json"), encoding="utf-8"))
targets = {t["slug"] for t in json.load(open(os.path.join(R, "targets.json"), encoding="utf-8"))}


def slug_for(u):
    p = urlparse(u)
    host = {"www.iimb.ac.in": "", "iimb.ac.in": "", "ug.iimb.ac.in": "ug-", "eep.iimb.ac.in": "eep-", "dbe.iimb.ac.in": "dbe-", "library.iimb.ac.in": "lib-"}.get(p.netloc, "x-")
    path = unquote(p.path).strip("/")
    path = re.sub(r"^sites/default/files/(inline-files/)?", "", path)
    path = re.sub(r"\.(pdf|html?|php)$", "", path, flags=re.I)
    if p.query and not path: path = p.query
    s = re.sub(r"[^a-z0-9]+", "-", (host + path.split("/")[-1] if len(path) > 60 else host + path).lower()).strip("-")
    return s[:70].strip("-") or "page"


used = set(targets)
for it in items:
    s = base = slug_for(it["url"]); n = 2
    while s in used: s = f"{base}-{n}"; n += 1
    used.add(s); it["slug"] = s
    it["kind"] = "pdf" if urlparse(it["url"]).path.lower().endswith(".pdf") else "html"


def get(it):
    out = os.path.join(R, "d2pdf" if it["kind"] == "pdf" else "d2", it["slug"] + (".pdf" if it["kind"] == "pdf" else ".html"))
    if os.path.exists(out) and os.path.getsize(out) > 2000:
        it["status"] = 200; it["bytes"] = os.path.getsize(out); return it
    try:
        req = urllib.request.Request(it["url"], headers={"User-Agent": UA, "Accept-Language": "en"})
        with urllib.request.urlopen(req, timeout=40) as r:
            body = r.read(); it["status"] = r.status; it["final"] = r.geturl(); it["ctype"] = r.headers.get("Content-Type", "")
        if it["kind"] == "html" and "pdf" in it["ctype"]:
            it["kind"] = "pdf"; out = os.path.join(R, "d2pdf", it["slug"] + ".pdf")
        open(out, "wb").write(body); it["bytes"] = len(body)
    except Exception as e:
        it["status"] = getattr(e, "code", 0) or 0; it["err"] = str(e)[:120]
    return it


with cf.ThreadPoolExecutor(8) as ex:
    done = list(ex.map(get, items))
json.dump(done, open(os.path.join(R, "depth2.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
ok = [d for d in done if d.get("status") == 200]
print(len(ok), "of", len(done), "fetched;", sum(d["kind"] == "pdf" for d in ok), "pdf")
for d in done:
    if d.get("status") != 200: print("FAIL", d.get("status"), d["url"], d.get("err", ""))
