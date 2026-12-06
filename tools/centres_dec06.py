"""Crawl every official IIMB Centre of Excellence and initiative (the microsites under iimb.ac.in/<centre>/ and the
Drupal pages under iimb.ac.in/centres-of-excellence/<centre>) and keep each page's main content as clean, verbatim HTML.
Writes data/centres/<id>.js (one per centre: every page) and data/centres-index.js (landing summaries, page lists).
Raw HTML cached in research/scrape-centres/raw. Run: python tools/centres_dec06.py [id ...]"""
import os, re, sys, json, time, hashlib, html as H, urllib.request, concurrent.futures as cf
from urllib.parse import urljoin, urlparse, urldefrag
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from research_dec06 import dom, N, one

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "research", "scrape-centres", "raw")
OUT = os.path.join(ROOT, "data", "centres")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
os.makedirs(RAW, exist_ok=True); os.makedirs(OUT, exist_ok=True)
S = "https://www.iimb.ac.in/"

# id, official name, kind, start URL, crawl prefix (pages under it belong to the centre)
CENTRES = [
    ("ccmrm", "Centre for Capital Markets and Risk Management", "centre", S + "ccmrm/", S + "ccmrm/"),
    ("ccgs", "Centre for Corporate Governance and Sustainability (CCGS)", "centre", S + "ccgs/", S + "ccgs/"),
    ("cencomm", "Centre for Management Communication", "centre", S + "cencomm/", S + "cencomm/"),
    ("cdpg", "Centre for Digital Public Goods (CDPG)", "centre", S + "cdpg/", S + "cdpg/"),
    ("cpp", "Centre for Public Policy", "centre", S + "centres-of-excellence/cpp", S + "centres-of-excellence/cpp"),
    ("csitm", "Centre for Software and Information Technology Management", "centre", S + "centres-of-excellence/csitm", S + "centres-of-excellence/csitm"),
    ("scmc", "Center for Supply Chain Management", "centre", S + "centres-of-excellence/scmc", S + "centres-of-excellence/scmc"),
    ("ctl", "Centre for Teaching and Learning", "centre", S + "centres-of-excellence/ctl", S + "centres-of-excellence/ctl"),
    ("mijsc", "Mizuho India Japan Study Centre", "centre", S + "mijsc/", S + "mijsc/"),
    ("israel-centre", "Israel Centre", "centre", S + "centres-of-excellence/israel-centre", S + "centres-of-excellence/israel-centre"),
    ("nsrcel", "NSRCEL", "incubator", "https://www.nsrcel.org/", "https://www.nsrcel.org/__landing_only__"),
    ("tony-james", "Tony James Centre for Private Equity and Venture Capital", "centre", S + "tony-james-centre/", S + "tony-james-centre/"),
    ("behavioural-lab", "Behavioural Sciences Lab", "initiative", S + "centres-of-excellence/initiatives/behavioural-lab", S + "centres-of-excellence/initiatives/behavioural-lab"),
    ("consumer-insights", "Consumer Insights", "initiative", S + "centres-of-excellence/initiatives/consumer-insights", S + "centres-of-excellence/initiatives/consumer-insights"),
    ("dcal", "Data Centre & Analytics Lab", "initiative", S + "centres-of-excellence/initiatives/dcal", S + "centres-of-excellence/initiatives/dcal"),
    ("health-economics-policy", "Health Economics & Policy", "initiative", S + "health-economics-policy/", S + "health-economics-policy/"),
    ("phc4uhc", "PHC4UHC", "initiative", S + "phc4uhc/", S + "phc4uhc/"),
    ("reri", "Real Estate Research", "initiative", S + "reri/", S + "reri/"),
]
MAXP = 90


def fetch(url, tries=4):
    f = os.path.join(RAW, hashlib.md5(url.encode()).hexdigest()[:16] + ".html")
    if os.path.exists(f) and os.path.getsize(f) > 800:
        return open(f, encoding="utf8", errors="replace").read()
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            r = urllib.request.urlopen(req, timeout=60)
            if "html" not in (r.headers.get("Content-Type") or "html"):
                return ""
            s = r.read().decode("utf8", errors="replace")
            open(f, "w", encoding="utf8").write(s)
            return s
        except urllib.error.HTTPError as e:
            if e.code in (403, 404, 410):
                return ""
            time.sleep(2 + 3 * i)
        except Exception:
            time.sleep(2 + 3 * i)
    return ""


SKIP_EXT = re.compile(r"\.(css|js|png|jpe?g|gif|svg|ico|webp|woff2?|ttf|pdf|docx?|xlsx?|pptx?|zip|mp4|mp3)(\?|$)", re.I)
DROP_TAGS = {"script", "style", "noscript", "form", "input", "button", "select", "textarea", "svg", "header", "footer", "nav", "head", "link", "meta", "marquee"}
DROP_CLS = re.compile(r"(^|[\s_-])(nav|navbar|navigation|menu|mega-?menu|header|footer|breadcrumbs?|sidebar|side-bar|social|cookie|modal|offcanvas|top-?bar|search|skip|copyright|back-to-top|scroll-?top|preloader|mobile-menu|block-robotic-main-menu|region-sidebar)([\s_-]|$)", re.I)
KEEP = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "li", "table", "thead", "tbody", "tr", "td", "th", "img", "a", "iframe",
        "strong", "b", "em", "i", "br", "blockquote", "figure", "figcaption", "dl", "dt", "dd", "video", "source", "hr"}
BLOCK = {"h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "table", "blockquote", "figure", "dl", "iframe", "img", "video", "hr"}


def dropped(n):
    if n.tag in DROP_TAGS:
        return True
    c = (n.a.get("class") or "") + " " + (n.a.get("id") or "")
    if DROP_CLS.search(c):
        return True
    if (n.a.get("role") or "") in ("navigation", "banner", "contentinfo", "search"):
        return True
    st = (n.a.get("style") or "").replace(" ", "").lower()
    if "display:none" in st:
        return True
    return False


def ser(n, base, out):
    """Serialise n into a safe, verbatim subset of HTML."""
    for k in n.kids:
        if not isinstance(k, N):
            t = k.replace("\xa0", " ").replace("�", "’")
            out.append(H.escape(t, quote=False))
            continue
        if dropped(k):
            continue
        t = k.tag
        if t in ("h1", "h2", "h3", "h4", "h5", "h6"):
            lvl = {"h1": "h2", "h2": "h2", "h3": "h3", "h4": "h4", "h5": "h4", "h6": "h4"}[t]
            inner = []; ser(k, base, inner); s = "".join(inner).strip()
            if re.sub(r"<[^>]+>|\s", "", s):
                out.append(f"<{lvl}>{s}</{lvl}>")
            continue
        if t == "img":
            src = k.a.get("data-src") or k.a.get("src") or ""
            if not src or src.startswith("data:"):
                continue
            src = urljoin(base, src)
            if re.search(r"(icon|logo-white|arrow|loader|spinner|pixel|blank)\.", src, re.I) and not re.search(r"logo", k.a.get("alt", ""), re.I):
                pass
            w = k.a.get("width") or ""
            out.append(f'<img src="{H.escape(src)}" alt="{H.escape(k.a.get("alt") or "")}"{f' width="{H.escape(w)}"' if w.isdigit() else ""} loading="lazy">')
            continue
        if t == "iframe":
            src = urljoin(base, k.a.get("src") or k.a.get("data-src") or "")
            if re.search(r"youtube|youtu\.be|vimeo|google\.com/maps|slideshare|spotify", src):
                out.append(f'<iframe src="{H.escape(src)}" title="{H.escape(k.a.get("title") or "Embedded media")}" loading="lazy" allowfullscreen></iframe>')
            continue
        if t == "a":
            href = k.a.get("href") or ""
            inner = []; ser(k, base, inner); s = "".join(inner).strip()
            if not s:
                continue
            if href and not href.startswith(("javascript:", "#")):
                href = urljoin(base, href)
                out.append(f'<a href="{H.escape(href)}">{s}</a>')
            else:
                out.append(s)
            continue
        if t == "video":
            srcs = [urljoin(base, x.a.get("src")) for x in [k] + k.all(lambda z: z.tag == "source") if x.a.get("src")]
            if srcs:
                out.append(f'<video controls preload="none" src="{H.escape(srcs[0])}"></video>')
            continue
        if t in KEEP and t not in ("source",):
            inner = []; ser(k, base, inner); s = "".join(inner)
            if t in ("br", "hr"):
                out.append(f"<{t}>"); continue
            if not s.strip() and t not in ("td", "th"):
                continue
            attrs = ""
            if t in ("td", "th"):
                for a in ("colspan", "rowspan"):
                    if (k.a.get(a) or "").isdigit():
                        attrs += f' {a}="{k.a[a]}"'
            out.append(f"<{t}{attrs}>{s}</{t}>")
            continue
        # unwrap containers (div, span, section, article…), but keep block boundaries
        inner = []; ser(k, base, inner); s = "".join(inner)
        if not s.strip():
            continue
        if t in ("div", "section", "article", "main", "aside", "center"):
            # loose text directly inside a div becomes a paragraph
            if not re.match(r"\s*<(h\d|p|ul|ol|table|blockquote|figure|dl|iframe|img|video|div|hr)\b", s) and re.sub(r"<[^>]+>|\s", "", s):
                s = f"<p>{s.strip()}</p>" if not re.search(r"<(h\d|p|ul|ol|table|blockquote|figure|dl|iframe|video)\b", s) else s
            out.append(f"\n{s}\n")
        else:
            out.append(s)


def tidy(h):
    h = re.sub(r"[ \t\r\f\v]+", " ", h)
    h = re.sub(r"\s*\n\s*", "\n", h)
    h = re.sub(r"<p>\s*(<br>\s*)*</p>", "", h)
    h = re.sub(r"(<br>\s*){3,}", "<br><br>", h)
    h = re.sub(r"<p>\s*(<img [^>]+>)\s*</p>", r"\1", h)
    return h.strip()


def blocks(h):
    """split into top-level blocks (by line, after tidy) for boilerplate detection"""
    return [b for b in h.split("\n") if b.strip()]


def main_node(d, drupal):
    if drupal:
        art = d.find(lambda n: n.tag == "article")
        if art:
            return art
    for sel in (lambda n: n.tag == "main", lambda n: n.a.get("id") in ("main", "content", "main-content"), lambda n: n.tag == "body"):
        x = d.find(sel)
        if x:
            return x
    return d


def title_of(d, fallback):
    h1 = d.find(lambda n: n.tag == "h1" and one(n.text()))
    if h1:
        return one(h1.text())
    t = d.find(lambda n: n.tag == "title")
    return one(t.text()).split("|")[0].strip() if t else fallback


def crawl(cid, start, prefix):
    drupal = "/centres-of-excellence/" in prefix
    seen, order, pages = {start}, [start], {}
    i = 0
    while i < len(order) and len(order) <= MAXP:
        url = order[i]; i += 1
        s = fetch(url)
        if not s:
            continue
        pages[url] = s
        for h in re.findall(r'href="([^"]+)"', s):
            u = urldefrag(urljoin(url, H.unescape(h)))[0]
            u = u.replace("http://", "https://").replace("https://iimb.ac.in", "https://www.iimb.ac.in").replace("/index.php/", "/")
            if not u.startswith(prefix) or SKIP_EXT.search(u) or u in seen:
                continue
            if re.search(r"[?&](page|sort|order|search|q)=|/feed|/rss|mailto:|/user/|sitemap", u):
                continue
            seen.add(u); order.append(u)
    return [(u, pages[u]) for u in order if u in pages]


def files_of(h):
    return sorted(set(re.findall(r'href="([^"]+\.(?:pdf|docx?|pptx?|xlsx?))"', h, re.I)))


def run(c):
    cid, name, kind, start, prefix = c
    raw = crawl(cid, start, prefix) if not prefix.endswith("__landing_only__") else [(start, fetch(start))]
    drupal = "/centres-of-excellence/" in prefix
    pages = []
    for url, s in raw:
        d = dom(s)
        m = main_node(d, drupal)
        out = []; ser(m, url, out)
        h = tidy("".join(out))
        t = title_of(m, "") or title_of(d, name)
        pages.append({"url": url, "t": t, "h": h})
    # boilerplate: blocks on most pages of this centre
    common = []
    if len(pages) >= 4:
        cnt = {}
        for p in pages:
            for b in set(blocks(p["h"])):
                cnt[b] = cnt.get(b, 0) + 1
        boiler = {b for b, k in cnt.items() if k >= max(3, 0.6 * len(pages)) and len(re.sub(r"<[^>]+>", "", b).strip()) > 0}
        landing_blocks = blocks(pages[0]["h"])
        common = [b for b in landing_blocks if b in boiler]
        for p in pages:
            p["h"] = "\n".join(b for b in blocks(p["h"]) if b not in boiler)
    # drop exact duplicate pages (same content under two URLs)
    uniq, seenh = [], set()
    for p in pages:
        k = hashlib.md5(re.sub(r"\s+", "", p["h"]).encode()).hexdigest()
        if k in seenh or not re.sub(r"<[^>]+>|\s", "", p["h"]):
            continue
        seenh.add(k); uniq.append(p)
    for p in uniq:
        p["slug"] = re.sub(r"[^a-z0-9]+", "-", urlparse(p["url"]).path.lower().replace(urlparse(prefix).path.lower(), "")).strip("-").replace("-php", "") or "home"
        p["files"] = files_of(p["h"])
        p["chars"] = len(re.sub(r"<[^>]+>", "", p["h"]))
    imgs = []
    for p in uniq:
        for src, w in re.findall(r'<img src="([^"]+)" alt="[^"]*"(?: width="(\d+)")?', p["h"]):
            if not re.search(r"logo|icon|arrow|pdf|download|svg$", src, re.I):
                imgs.append(src)
    data = {"id": cid, "name": name, "kind": kind, "url": start, "pages": uniq, "common": "\n".join(common),
            "scraped": time.strftime("%Y-%m-%d")}
    with open(os.path.join(OUT, cid + ".js"), "w", encoding="utf8") as f:
        f.write(f"/* Generated by tools/centres_dec06.py from {start}, {data['scraped']}. Do not edit by hand. */\n")
        f.write("window.IIMB=window.IIMB||{};(IIMB.centrePages=IIMB.centrePages||{})[" + json.dumps(cid) + "]=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    return {"id": cid, "name": name, "kind": kind, "url": start, "n": len(uniq), "chars": sum(p["chars"] for p in uniq),
            "pages": [{"slug": p["slug"], "t": p["t"]} for p in uniq], "img": imgs[0] if imgs else "", "imgs": imgs[:8]}


def landing():
    s = fetch(S + "centres-of-excellence")
    d = dom(s)
    art = d.find(lambda n: n.tag == "article")
    out = []; ser(art, S + "centres-of-excellence", out)
    return tidy("".join(out))


def main():
    only = set(sys.argv[1:])
    todo = [c for c in CENTRES if not only or c[0] in only]
    with cf.ThreadPoolExecutor(4) as ex:
        res = list(ex.map(run, todo))
    for r in res:
        print(f'{r["id"]:24} pages {r["n"]:3}  chars {r["chars"]:7}  img {"y" if r["img"] else "-"}')
    idxf = os.path.join(ROOT, "data", "centres-index.js")
    prev = {}
    if only and os.path.exists(idxf):
        txt = open(idxf, encoding="utf8").read()
        prev = {c["id"]: c for c in json.loads(txt[txt.index("=", txt.index("centresIndex")) + 1:].rstrip(";\n"))["centres"]}
    for r in res:
        prev[r["id"]] = r
    idx = {"landing": landing(), "source": S + "centres-of-excellence", "scraped": time.strftime("%Y-%m-%d"),
           "centres": [prev[c[0]] for c in CENTRES if c[0] in prev]}
    with open(idxf, "w", encoding="utf8") as f:
        f.write("/* Generated by tools/centres_dec06.py. Do not edit by hand. */\n")
        f.write("window.IIMB=window.IIMB||{};IIMB.centresIndex=" + json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + ";\n")


if __name__ == "__main__":
    main()
