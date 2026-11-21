"""Prefetch every official image the in-site pages use into research/scrape-nov21/imgcache (8 at a time), so
tools/pages_nov21.py can resize them without waiting on the network. Reads the URLs from a --no-img build."""
import glob, hashlib, json, os, re, urllib.request, concurrent.futures as cf
from urllib.parse import quote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "research", "scrape-nov21", "imgcache"); os.makedirs(CACHE, exist_ok=True)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
urls = []
for f in glob.glob(os.path.join(ROOT, "data", "pages", "*.js")):
    t = open(f, encoding="utf-8").read(); r = json.loads(t[t.index(".page = ") + 8:].rstrip().rstrip(";"))
    found = [u for u in re.findall(r'src="(https?://[^"]+)"', r.get("html", "")) if "ytimg" not in u]
    found += [p["img"] for p in r.get("pages", []) if p["img"].startswith("http")]
    cap = 12 if r["s"].startswith("lib") else (999 if r.get("kind") == "pages" else 80)
    urls += [(u, r["src"]) for u in list(dict.fromkeys(found))[:cap]]
flip = re.findall(r'"n":\["([0-9a-f]{32}\.webp)"\]', open(os.path.join(ROOT, "research", "scrape-nov21", "flip", "config.js"), encoding="utf-8").read())
urls += [("https://www.iimb.ac.in/sites/default/files/faculty-profile-2026/files/large/" + n, "https://www.iimb.ac.in/sites/default/files/faculty-profile-2026/") for n in flip]
urls = list(dict(urls).items())
def get(pair):
    u, ref = pair
    out = os.path.join(CACHE, hashlib.md5(u.encode()).hexdigest()[:10])
    if os.path.exists(out): return 1
    try:
        req = urllib.request.Request(quote(u, safe=":/?=&%#+,;@!$'()*~"), headers={"User-Agent": UA, "Referer": ref})
        with urllib.request.urlopen(req, timeout=40) as r: open(out, "wb").write(r.read())
        return 1
    except Exception as e:
        return 0
with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(get, urls))
print(len(urls), "images;", sum(res), "cached")
