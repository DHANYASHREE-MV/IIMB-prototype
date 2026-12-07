"""Scrape the official IIMB Research & Publications section (iimb.ac.in/iimb-research and its 7 sub-pages),
every list page ("Load More") and every item's detail page, into data/research-official.js.
Raw HTML is cached in research/scrape-dec06/raw so reruns do not refetch. Run: python tools/research_dec06.py"""
import os, re, json, html, time, urllib.request, concurrent.futures as cf
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "research", "scrape-dec06", "raw")
BASE = "https://www.iimb.ac.in"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
os.makedirs(RAW, exist_ok=True)


def fetch(path, tries=4):
    key = re.sub(r"[^a-zA-Z0-9]+", "_", path.strip("/")) or "root"
    f = os.path.join(RAW, key + ".html")
    if os.path.exists(f) and os.path.getsize(f) > 5000:
        return open(f, encoding="utf8", errors="replace").read()
    for i in range(tries):
        try:
            req = urllib.request.Request(BASE + path, headers={"User-Agent": UA})
            b = urllib.request.urlopen(req, timeout=60).read()
            s = b.decode("utf8", errors="replace")
            open(f, "w", encoding="utf8").write(s)
            return s
        except Exception as e:
            time.sleep(2 + 3 * i)
    raise RuntimeError("fetch failed " + path)


# --- a tiny DOM -------------------------------------------------------------------------------------------
VOID = {"img", "br", "hr", "meta", "link", "input", "source", "wbr", "col", "area", "base", "embed", "param", "track"}


class N:
    __slots__ = ("tag", "a", "kids", "parent")

    def __init__(s, tag, a=None, parent=None):
        s.tag, s.a, s.kids, s.parent = tag, dict(a or {}), [], parent

    def cls(s):
        return s.a.get("class") or ""

    def els(s):
        return [k for k in s.kids if isinstance(k, N)]

    def walk(s):
        for k in s.kids:
            if isinstance(k, N):
                yield k
                yield from k.walk()

    def find(s, pred):
        return next((k for k in s.walk() if pred(k)), None)

    def all(s, pred):
        return [k for k in s.walk() if pred(k)]

    def text(s, sep=""):
        out = []
        for k in s.kids:
            if isinstance(k, N):
                if k.tag in ("script", "style"):
                    continue
                if k.tag == "br":
                    out.append("\n")
                    continue
                t = k.text(sep)
                out.append(("\n\n" + t + "\n\n") if k.tag in ("p", "li", "h1", "h2", "h3", "h4", "h5", "div", "tr") else t)
            else:
                out.append(k)
        return "".join(out)


class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.root = N("root")
        s.cur = s.root

    def handle_starttag(s, tag, attrs):
        n = N(tag, attrs, s.cur)
        s.cur.kids.append(n)
        if tag not in VOID:
            s.cur = n

    def handle_startendtag(s, tag, attrs):
        s.cur.kids.append(N(tag, attrs, s.cur))

    def handle_endtag(s, tag):
        x = s.cur
        while x is not None and x.tag != tag:
            x = x.parent
        if x is not None and x.parent is not None:
            s.cur = x.parent

    def handle_data(s, d):
        s.cur.kids.append(d)


def dom(s):
    p = P()
    p.feed(s)
    return p.root


def clean(t):
    t = t.replace("\xa0", " ").replace("�", "’")
    paras = [re.sub(r"[ \t\r\f\v\n]+", " ", x).strip() for x in re.split(r"\n\s*\n", t)]
    return "\n\n".join(p for p in paras if p)


def one(t):
    return re.sub(r"\s+", " ", (t or "").replace("\xa0", " ").replace("�", "’")).strip()


def absu(h):
    if not h:
        return ""
    return h if re.match(r"^(https?:|mailto:)", h) else BASE + ("" if h.startswith("/") else "/") + h


def has(n, c):
    return c in n.cls().split()


# --- list pages -------------------------------------------------------------------------------------------
def walk_list(path):
    rows, seen = [], set()
    for p in range(400):
        d = dom(fetch(f"{path}?page={p}" if p else path))
        w = d.find(lambda n: "views-infinite-scroll-content-wrapper" in n.cls())
        if not w:
            break
        rs = w.all(lambda n: has(n, "views-row") or (n.tag == "tr" and n.find(lambda k: k.tag == "td")))
        new = 0
        for r in rs:
            k = one(r.text())
            if k and k not in seen:
                seen.add(k)
                rows.append(r)
                new += 1
        nxt = d.find(lambda n: n.tag == "a" and n.a.get("rel") == "next")
        if not new or not nxt:
            break
    return rows


def node_of(r):
    a = r.find(lambda n: n.tag == "a" and re.match(r"^/node/\d+", n.a.get("href") or ""))
    return (a.a["href"], one(a.text())) if a else (None, None)


# --- detail pages: label/value pairs inside article > .content ------------------------------------------------
def detail(path):
    d = dom(fetch(path))
    art = d.find(lambda n: n.tag == "article")
    if not art:
        return {}
    c = art.find(lambda n: has(n, "content")) or art
    out, free, files, links = {}, [], [], []
    for ch in c.els():
        if ch.tag == "h1":
            continue
        kids = ch.els()
        lab = None
        if len(kids) == 2 and kids[0].tag == "div" and not kids[0].els():
            lab = one(kids[0].text())
            val = kids[1]
        if lab:
            v = clean(val.text())
            for a in val.all(lambda n: n.tag == "a"):
                h = absu(a.a.get("href"))
                if re.search(r"\.pdf($|\?)", h, re.I) or "/files/" in h:
                    files.append({"t": one(a.text()), "u": h})
                elif h:
                    links.append(h)
            out[lab] = v
        else:
            im = ch.find(lambda n: n.tag == "img") if ch.tag != "img" else ch
            if im is not None and not one(ch.text()):
                out.setdefault("_img", absu(im.a.get("src")))
                continue
            t = clean(ch.text())
            if t:
                free.append(t)
            for a in ch.all(lambda n: n.tag == "a"):
                h = absu(a.a.get("href"))
                if re.search(r"\.pdf($|\?)", h, re.I) or "/files/" in h:
                    files.append({"t": one(a.text()), "u": h})
                elif h:
                    links.append(h)
    for tr in art.all(lambda n: n.tag == "tr"):
        tds = [k for k in tr.els() if k.tag == "td"]
        if len(tds) == 2:
            lab = one(tds[0].text()).rstrip(" :")
            if lab and not out.get(lab):
                out[lab] = clean(tds[1].text())
    if free:
        out["_free"] = free
    if files:
        out["_files"] = files
    if links:
        out["_links"] = list(dict.fromkeys(links))
    return out


def pick(D, *keys):
    for k in keys:
        for kk in D:
            if kk.lower().strip(" :") == k.lower():
                return D[kk]
    return ""


def par(path):
    with cf.ThreadPoolExecutor(6) as ex:
        return dict(zip(path, ex.map(lambda p: detail(p) if p else {}, path)))


def intro_html(path):
    """The official introduction above a list, word for word: its paragraphs, keeping links and bold."""
    s = fetch(path)
    i = s.find('id="main-content"')
    j = min([k for k in (s.find("views-infinite-scroll-content-wrapper", i), s.find("<form", i)) if k > 0] or [len(s)])
    out = []
    for p in re.findall(r"<p[^>]*>(.*?)</p>", s[i:j], re.S):
        p = re.sub(r"<a [^>]*href=\"([^\"]+)\"[^>]*>", lambda m: '<a href="' + absu(html.unescape(m.group(1))) + '">', p)
        p = re.sub(r"<(?!/?(a|strong)\b)[^>]+>", "", p)
        p = re.sub(r"<(strong|a)\b[^>]*>\s*</\1>", "", p)
        p = " ".join(html.unescape(p).replace(chr(0xfffd), chr(0x2019)).split())
        if re.sub(r"<[^>]+>", "", p).strip():
            out.append(p)
    return out


def main():
    R = {"scraped": time.strftime("%Y-%m-%d"), "source": BASE + "/iimb-research"}
    R["intros"] = {k: intro_html(v) for k, v in (("working-papers", "/iimb-research/working-papers"), ("journal", "/iimb-research/journal-publications"),
                   ("cases", "/iimb-research/case-studies"), ("books", "/iimb-research/book-research"), ("reports", "/iimb-research/annual-reports"),
                   ("internal", "/sponsored-research-projects/comp"), ("external", "/research-projects/external"))}

    # Working papers
    rows = walk_list("/iimb-research/working-papers")
    wps = []
    for r in rows:
        href, t = node_of(r)
        meta = one((r.find(lambda n: "field-working-paper-year" in n.cls()) or N("x")).text())
        no = one((r.find(lambda n: "field-working-paper-no" in n.cls()) or N("x")).text())
        m = re.match(r"^(.*?),\s*(\d{4})$", meta)
        wps.append({"t": t, "au": m.group(1) if m else meta, "y": int(m.group(2)) if m else None,
                    "no": int(re.sub(r"\D", "", no) or 0) or None, "u": absu(href), "_p": href})
    D = par([w["_p"] for w in wps])
    for w in wps:
        x = D.get(w.pop("_p"), {})
        w["ab"] = pick(x, "Body", "Abstract")
        if x.get("_files"):
            w["pdf"] = x["_files"][0]["u"]
        if x.get("_links"):
            w["ln"] = x["_links"][0]
    R["workingPapers"] = wps
    print("working papers", len(wps), sum(1 for w in wps if w["ab"]), "with abstract")

    # Journal publications
    rows = walk_list("/iimb-research/journal-publications")
    jps = []
    for r in rows:
        href, t = node_of(r)
        im = r.find(lambda n: n.tag == "img")
        col = r.find(lambda n: "col-md-10" in n.cls())
        au = one(col.text()).replace(t, "", 1).strip() if col else ""
        jps.append({"t": t, "au": au, "cover": absu(im.a.get("src")) if im else "", "u": absu(href), "_p": href})
    D = par([j["_p"] for j in jps])
    for j in jps:
        x = D.get(j.pop("_p"), {})
        j["journal"] = pick(x, "Journal Name")
        j["area"] = pick(x, "Journal Publications Functional Area")
        j["kind"] = pick(x, "Journal Publication")
        j["pub"] = pick(x, "Publication Date")
        j["ab"] = pick(x, "Abstract")
        j["ln"] = pick(x, "External Link")
        y = re.findall(r"(?:19|20)\d\d", j["pub"])
        j["y"] = int(y[0]) if y else None
    R["journalArticles"] = jps
    print("journal", len(jps))

    # Books: "Recent Books Published" plus the whole "Archives" (/book-research/all), one year option at a time
    def book_rows(path):
        out = []
        for r in walk_list(path):
            cols = r.all(lambda n: has(n, "views-col")) or [r]
            out += [c for c in cols if node_of(c)[0]]
        return out
    arch = fetch("/book-research/all")
    sel = re.search(r'<select[^>]*name="publish_years".*?</select>', arch, re.S).group(0)
    years = [(v, html.unescape(l).strip()) for v, l in re.findall(r'value="(\d+)"[^>]*>\s*([^<]+)</option>', sel)]
    srcs = [("/iimb-research/book-research", "")] + [(f"/book-research/all?publish_years={v}", l) for v, l in years]
    bks, seen_b = [], set()
    for path, ylab in srcs:
        for r in book_rows(path):
            href, t = node_of(r)
            if href in seen_b:
                continue
            seen_b.add(href)
            im = r.find(lambda n: n.tag == "img")
            au = one((r.find(lambda n: "field-author-name" in n.cls()) or N("x")).text())
            au = re.sub(r"\s*URL\s*:.*$", "", au)
            x = detail(href) if href else {}
            bks.append({"t": t, "au": au, "cover": absu(im.a.get("src")) if im else "", "u": absu(href),
                        "ln": (x.get("_links") or [""])[0], "ab": "\n\n".join(p for p in x.get("_free", []) if not p.startswith("http") and p != au),
                        "y": pick(x, "Published Year") or ylab, "recent": path.startswith("/iimb-research")})
    R["books"] = bks
    print("books", len(bks))

    # Annual reports
    rows = walk_list("/iimb-research/annual-reports")
    ars = []
    for r in rows:
        for col in r.all(lambda n: has(n, "views-col")):
            href, t = node_of(col)
            im = col.find(lambda n: n.tag == "img")
            pdf = col.find(lambda n: n.tag == "a" and "pdf-download" in n.cls())
            x = detail(href) if href else {}
            ars.append({"t": t, "cover": absu(im.a.get("src")) if im else "", "pdf": absu(pdf.a.get("href")) if pdf else "",
                        "u": absu(href), "ab": "\n\n".join(x.get("_free", [])),
                        "size": next((f["t"] for f in x.get("_files", [])), "")})
    R["annualReports"] = list({a["t"]: a for a in ars}.values())
    print("annual reports", len(ars))

    # Cases (table; link out to HBP / Ivey)
    cs = []
    for pub, path in (("HBP", "/iimb-research/case-studies"), ("IVEY", "/iimb-research/case-studies/IIMB-IVEY")):
      for r in walk_list(path):
          td = r.els()
          tds = [k for k in td if k.tag == "td"]
          if len(tds) < 3:
              continue
          a = tds[0].find(lambda n: n.tag == "a")
          y = one(tds[2].text())
          cs.append({"t": one(tds[0].text()), "au": one(tds[1].text()), "y": int(y) if y.isdigit() else y,
                     "ln": absu(a.a.get("href")) if a else "", "pub": pub})
    R["cases"] = cs
    print("cases", len(cs))

    # Projects
    for key, path in (("internalProjects", "/sponsored-research-projects/comp"), ("externalProjects", "/research-projects/external")):
        rows = walk_list(path)
        ps = []
        for r in rows:
            href, t = node_of(r)
            ps.append({"t": t, "u": absu(href), "_p": href})
        D = par([p["_p"] for p in ps])
        for p in ps:
            x = D.get(p.pop("_p"), {})
            p["team"] = pick(x, "Project Team")
            p["sponsor"] = pick(x, "Sponsor")
            p["status"] = pick(x, "Project Status")
            p["area"] = pick(x, "Funded Projects Functional Area")
            p["type"] = pick(x, "Select Project Type")
            p["ab"] = pick(x, "Abstract", "Abstract_ext", "Body") or "\n\n".join(x.get("_free", []))
            p["team"] = p["team"] or pick(x, "Project Team")
            if x.get("_files"):
                p["pdf"] = x["_files"][0]["u"]
                p["pdfT"] = x["_files"][0]["t"]
        R[key] = ps
        print(key, len(ps))

    out = os.path.join(ROOT, "data", "research-official.js")
    with open(out, "w", encoding="utf8") as f:
        f.write("/* Generated by tools/research_dec06.py from iimb.ac.in/iimb-research and its sub-pages, " + R["scraped"] + ". Do not edit by hand. */\n")
        f.write("window.IIMB=window.IIMB||{};IIMB.researchOfficial=" + json.dumps(R, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print("wrote", out, os.path.getsize(out))


if __name__ == "__main__":
    main()
