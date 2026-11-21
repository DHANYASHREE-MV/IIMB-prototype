"""In-site redesign of every official page the menus link to, and of the official pages and PDFs those pages link to
(21 Nov 2026). Content is kept as published; only the markup is rebuilt into this site's components.

Reads research/scrape-nov21/{targets.json, html/, pdfdocs/, depth2.json, d2/, d2pdf/, flip/config.js}.
Writes data/pages/<slug>.js (one page each, loaded by page.html?id=<slug>), data/pages-index.js (titles, sections,
parents and versions for navigation and search) and assets/img/pages/** (images, downloaded and resized).

Run: python tools/pages_nov21.py [--no-img]"""
import hashlib, html, io, json, os, re, sys, urllib.request, concurrent.futures as cf
from urllib.parse import urlparse, unquote, quote
import lxml.html as LH
from lxml import etree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from official_main import main_of, clean_url, key_of, OFFICIAL_HOSTS
from menus import MENUS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, "research", "scrape-nov21")
OUT = os.path.join(ROOT, "data", "pages")
IMG = os.path.join(ROOT, "assets", "img", "pages")
CACHE = os.path.join(R, "imgcache")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
READ = "21 November 2026"
NO_IMG = "--no-img" in sys.argv
E = lambda s: html.escape(str(s), quote=True)
for d in (OUT, IMG, CACHE):
    os.makedirs(d, exist_ok=True)

TARGETS = json.load(open(os.path.join(R, "targets.json"), encoding="utf-8"))
DEPTH2 = [x for x in json.load(open(os.path.join(R, "depth2.json"), encoding="utf-8"))]
for x in DEPTH2:  # pages fetched afterwards through the browser (EEP sits behind a bot check)
    f = os.path.join(R, "d2", x["slug"] + ".html")
    if x.get("status") != 200 and os.path.exists(f) and os.path.getsize(f) > 5000:
        x["status"] = 200
DEPTH2 = [x for x in DEPTH2 if x.get("status") == 200]

# ------------------------------------------------------------------ URL map: official URL -> page of this site
URLMAP = {}
for t in TARGETS:
    URLMAP[key_of(t["url"])] = f"page.html?id={t['slug']}"
for x in DEPTH2:
    URLMAP.setdefault(key_of(x["url"]), f"page.html?id={x['slug']}")
    if x.get("final"):
        URLMAP.setdefault(key_of(x["final"]), f"page.html?id={x['slug']}")
PROG = {"programmes/pgp": "pgp", "programmes/pgpba": "pgpba", "programmes/epgp": "epgp", "programmes/pgpem": "pgpem",
        "programmes/pgppm": "pgppm", "programmes/doctoral-programme": "phd", "programmes/nsrpredoc": "nsr-predoc",
        "programmes/bsc-economics": "bsc-economics", "programmes/bsc-honours-data-sciences": "bsc-data-sciences"}
for k, v in PROG.items():
    URLMAP["www.iimb.ac.in/" + k] = f"programme.html?id={v}"
URLMAP["ug.iimb.ac.in/programmes/bsc-economics"] = "programme.html?id=bsc-economics"
URLMAP["ug.iimb.ac.in/programmes/bsc-honours-data-sciences"] = "programme.html?id=bsc-data-sciences"
URLMAP["www.iimb.ac.in"] = "index.html"
URLMAP["eep.iimb.ac.in"] = "programme.html?id=executive-education"
URLMAP["dbe.iimb.ac.in"] = "page.html?id=bba-dbe-website"
URLMAP["www.iimb.ac.in/about-institute"] = "about.html"
URLMAP["www.iimb.ac.in/about-institute/life-iimb"] = "campus.html"
URLMAP["www.iimb.ac.in/admissions"] = "admissions.html"
URLMAP["www.iimb.ac.in/campus_tour"] = "campus.html"
URLMAP["www.iimb.ac.in/faculty"] = "faculty.html"
URLMAP["www.iimb.ac.in/centres"] = "centres.html"
# faculty profiles -> person.html
_fac = open(os.path.join(ROOT, "data", "faculty.js"), encoding="utf-8").read()
for fid, furl in re.findall(r'"id": "([a-z0-9-]+)"[^{}]*?"url": "([^"]+)"', _fac):
    URLMAP[key_of(furl)] = f"person.html?id={fid}"
DEAD = set()  # official links that are 404 on iimb.ac.in itself: shown as text, not links
for x in json.load(open(os.path.join(R, "depth2.json"), encoding="utf-8")):
    if x.get("status") == 404:
        DEAD.add(key_of(x["url"]))


def map_url(u):
    if not u:
        return None, False
    if u.startswith(("mailto:", "tel:")):
        return u, False
    k = key_of(u)
    if k in DEAD:
        return None, False
    if k in URLMAP:
        frag = urlparse(u).fragment
        return URLMAP[k] + (("#" + frag) if frag and not frag.startswith("p=") else ""), False
    return u, True


# ------------------------------------------------------------------ images
IMGS = {}


def img_local(src, base, slug, want=820):
    """Download an official image once, resize it, store it under assets/img/pages/<slug>/; returns (path, w, h)."""
    u = clean_url(src, base)
    if not u or u.startswith("data:"):
        return None
    if NO_IMG:
        return (u, 0, 0)
    if u in IMGS:
        return IMGS[u]
    from PIL import Image
    h = hashlib.md5(u.encode()).hexdigest()[:10]
    cache = os.path.join(CACHE, h)
    if not os.path.exists(cache):
        try:
            req = urllib.request.Request(quote(u, safe=":/?=&%#+,;@!$'()*~"), headers={"User-Agent": UA, "Referer": base})
            with urllib.request.urlopen(req, timeout=40) as r:
                open(cache, "wb").write(r.read())
        except Exception as e:
            print("   img fail", u[:100], str(e)[:60]); IMGS[u] = None; return None
    try:
        im = Image.open(cache); im.load()
    except Exception:
        IMGS[u] = None; return None
    if im.width < 40 or im.height < 40 or (im.format in ("PNG", "GIF") and im.width <= 300 and im.height <= 300):
        IMGS[u] = None; return None  # icons and spacers
    alpha = im.mode in ("RGBA", "LA", "P") and ("transparency" in im.info or im.mode in ("RGBA", "LA"))
    if im.width > want:
        im = im.resize((want, round(im.height * want / im.width)), Image.LANCZOS)
    d = os.path.join(IMG, "x"); os.makedirs(d, exist_ok=True)
    if alpha and im.width * im.height < 900_000:
        fn = h + ".png"; im.save(os.path.join(d, fn), "PNG", optimize=True)
    else:
        fn = h + ".jpg"; im.convert("RGB").save(os.path.join(d, fn), "JPEG", quality=68, optimize=True, progressive=True)
    IMGS[u] = (f"assets/img/pages/x/{fn}", im.width, im.height)
    return IMGS[u]


# ------------------------------------------------------------------ tree transforms
def txt(el):
    return re.sub(r"\s+", " ", el.text_content() if el is not None else "").strip()


def cls(el):
    return " " + (el.get("class") or "") + " "


def new(tag, **attrs):
    e = etree.Element(tag)
    for k, v in attrs.items():
        e.set(k.replace("_", "-"), v)
    return e


def transform_tabs(root):
    # Bootstrap: <ul class="nav ..."><li><a data-toggle="tab" href="#id">label</a></li></ul> + .tab-pane#id
    for ul in root.xpath('.//ul[.//a[@data-toggle="tab" or @data-bs-toggle="tab" or @role="tab"]]'):
        tabs = []
        for a in ul.xpath('.//a[@data-toggle="tab" or @data-bs-toggle="tab" or @role="tab"]'):
            pid = (a.get("href") or "").lstrip("#")
            pane = root.xpath(f'.//*[@id="{pid}"]') if pid and re.match(r"^[\w-]+$", pid) else []
            if pane:
                tabs.append((txt(a), pane[0]))
        if len(tabs) < 2:
            continue
        box = new("x-tabs")
        for label, pane in tabs:
            t = new("x-tab", data_t=label or "Section")
            for c in list(pane):
                t.append(c)
            if pane.text and pane.text.strip():
                t.text = pane.text
            box.append(t)
            pane.drop_tree()
        ul.addprevious(box)
        ul.drop_tree()
    # Kingster / Goodlayers tabs (eep.iimb.ac.in): .gdlr-core-tab-item-title[data-tab-id] + .gdlr-core-tab-item-content[data-tab-id]
    for w in root.xpath('.//*[contains(@class,"gdlr-core-tab-item ")]'):
        titles = w.xpath('.//*[contains(@class,"gdlr-core-tab-item-title ") or @class="gdlr-core-tab-item-title"]')
        bodies = {b.get("data-tab-id"): b for b in w.xpath('.//*[contains(@class,"gdlr-core-tab-item-content ") or @class="gdlr-core-tab-item-content"]')}
        pairs = [(txt(ti), bodies.get(ti.get("data-tab-id"))) for ti in titles if ti.get("data-tab-id") in bodies]
        if len(pairs) >= 2:
            box = new("x-tabs")
            for label, bo in pairs:
                t = new("x-tab", data_t=label); [t.append(c) for c in list(bo)]; t.text = bo.text; box.append(t)
            w.addprevious(box); w.drop_tree()
    # Elementor tabs (ug.iimb.ac.in): .elementor-tab-title + .elementor-tab-content inside .elementor-tabs
    for w in root.xpath('.//*[contains(@class,"elementor-tabs")]'):
        titles = w.xpath('.//*[contains(@class,"elementor-tab-desktop-title") or (contains(@class,"elementor-tab-title") and not(contains(@class,"mobile")))]')
        bodies = w.xpath('.//*[contains(@class,"elementor-tab-content")]')
        if len(titles) >= 2 and len(titles) == len(bodies):
            box = new("x-tabs")
            for ti, bo in zip(titles, bodies):
                t = new("x-tab", data_t=txt(ti)); [t.append(c) for c in list(bo)]; t.text = bo.text; box.append(t)
            w.addprevious(box); w.drop_tree()


def acc_item(title, body_el):
    it = new("x-acc-item", data_t=title)
    if body_el is not None:
        it.text = body_el.text
        for c in list(body_el):
            it.append(c)
    return it


def transform_accordions(root):
    # Bootstrap 3 panels
    for g in root.xpath('.//*[contains(concat(" ",@class," ")," panel-group ") or (contains(concat(" ",@class," ")," panel ") and not(ancestor::*[contains(concat(" ",@class," ")," panel-group ")]))]'):
        panels = [g] if " panel " in cls(g) else g.xpath('./*[contains(concat(" ",@class," ")," panel ")] | ./*/*[contains(concat(" ",@class," ")," panel ")]')
        if not panels:
            continue
        box = new("x-acc")
        for p in panels:
            head = p.xpath('.//*[contains(@class,"panel-title") or contains(@class,"panel-heading")]')
            body = p.xpath('.//*[contains(concat(" ",@class," ")," panel-body ")]') or p.xpath('.//*[contains(@class,"panel-collapse")]')
            if head:
                box.append(acc_item(txt(head[0]), body[0] if body else None))
        if len(box):
            g.addprevious(box); g.drop_tree()
    # Drupal FAQ pairs: <div class="drupal_iim_tab">Q</div><div class="iimb_body_tab">A</div>
    heads = root.xpath('.//*[contains(@class,"drupal_iim_tab")]')
    groups = []
    for h in heads:
        nxt = h.getnext()
        body = nxt if nxt is not None and "iimb_body_tab" in cls(nxt) else None
        if groups and groups[-1][-1][0].getnext() in (h, None) or (groups and groups[-1][-1][1] is not None and groups[-1][-1][1].getnext() is h):
            groups[-1].append((h, body))
        else:
            groups.append([(h, body)])
    for grp in groups:
        box = new("x-acc")
        grp[0][0].addprevious(box)
        for h, b in grp:
            box.append(acc_item(txt(h), b))
            if b is not None: b.drop_tree()
            h.drop_tree()
    # Elementor / Kingster accordions and toggles (ug., eep.)
    for item_x, title_x, body_x in [
        ('.//*[contains(@class,"elementor-accordion-item") or contains(@class,"elementor-toggle-item")]', './/*[contains(@class,"elementor-tab-title")]', './/*[contains(@class,"elementor-tab-content")]'),
        ('.//*[contains(@class,"gdlr-core-accordion-item-tab") or contains(@class,"gdlr-core-toggle-box-item-tab")]', './/*[contains(@class,"item-title")]', './/*[contains(@class,"item-content")]'),
        ('.//details', './summary', '.'),
    ]:
        items = root.xpath(item_x)
        for it in items:
            if it.getparent() is None:
                continue
            ti, bo = it.xpath(title_x), it.xpath(body_x)
            if not ti:
                continue
            if body_x == ".":
                ti[0].drop_tree(); bo = [it]
            x = acc_item(txt(ti[0]) if body_x != "." else txt(ti[0]), bo[0] if bo else None)
            prev = it.getprevious()
            if prev is not None and prev.tag == "x-acc":
                prev.append(x); it.drop_tree()
            else:
                box = new("x-acc"); box.append(x); it.addprevious(box); it.drop_tree()


def yt_id(src):
    m = re.search(r"(?:youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=)|youtu\.be/)([\w-]{11})", src or "")
    return m.group(1) if m else None


def transform_media(root):
    for f in root.xpath(".//iframe"):
        vid = yt_id(f.get("src") or f.get("data-src"))
        if vid:
            f.addprevious(new("x-yt", data_id=vid, data_t=f.get("title") if (f.get("title") or "").lower() not in ("", "youtube video player") else ""))
        f.drop_tree()
    for v in root.xpath(".//video"):
        v.drop_tree()


def col_children(row):
    return [c for c in row if isinstance(c.tag, str) and re.search(r"\bcol-(xs|sm|md|lg|xl)-\d+\b|\bcol\b|elementor-column|gdlr-core-pbf-column", cls(c))]


def transform_grids(root):
    """Rows of columns: photo-only columns -> gallery; photo + short text -> cards; title + document link -> doc cards."""
    for row in root.xpath('.//*[contains(concat(" ",@class," ")," row ") or contains(@class,"display-flex")]'):
        if row.getparent() is None:
            continue
        cols = col_children(row)
        if len(cols) < 2 or len(cols) != len([c for c in row if isinstance(c.tag, str)]):
            continue
        kinds = []
        for c in cols:
            imgs, words, links = c.xpath(".//img"), txt(c), c.xpath(".//a[@href]")
            if c.xpath(".//x-yt"):
                kinds.append("film")
            elif imgs and len(words) < 3:
                kinds.append("photo")
            elif imgs and len(words) < 420:
                kinds.append("card")
            elif not imgs and links and len(words) < 260:
                kinds.append("doc")
            else:
                kinds.append("other")
        kind = kinds[0] if len(set(kinds)) == 1 else None
        if kind in ("photo", "card", "doc", "film"):
            # merge consecutive rows of the same kind into one grid
            prev = row.getprevious()
            tag = {"photo": "x-gallery", "card": "x-cards", "doc": "x-docs", "film": "x-films"}[kind]
            box = prev if prev is not None and prev.tag == tag else None
            if box is None:
                box = new(tag); row.addprevious(box)
            for c in cols:
                item = new("x-item")
                for ch in list(c):
                    item.append(ch)
                item.text = c.text
                box.append(item)
            row.drop_tree()


def transform_misc(root, base):
    # official page title duplicates the hero
    for h in root.xpath('.//h1'):
        h.drop_tree()
    # listing widgets: result counters, pagination, search/filter forms
    for el in root.xpath('.//*[contains(@class,"gv-widget-pagination") or contains(@class,"gv-widget-page-links") or contains(@class,"page-numbers") or contains(@class,"pagination") or contains(@class,"gv-search")]'):
        if el.getparent() is not None:
            el.drop_tree()
    for el in root.xpath('.//*[@style]'):
        st = el.get("style").replace(" ", "").lower()
        if "display:none" in st and not el.xpath(".//img") and not txt(el):
            el.drop_tree()


# ------------------------------------------------------------------ serialisation (whitelist)
BLOCK = {"p", "ul", "ol", "li", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "blockquote", "h2", "h3", "h4", "hr", "figure", "figcaption", "dl", "dt", "dd"}
INLINE = {"strong": "strong", "b": "strong", "em": "em", "i": "em", "sup": "sup", "sub": "sub", "br": "br", "a": "a", "small": "small", "code": "code"}
HMAP = {}


def norm_text(s):
    s = (s or "").replace("\xa0", " ").replace("​", "").replace("﻿", "")
    return re.sub(r"[ \t\r\n]+", " ", s)


class Ser:
    def __init__(self, slug, base):
        self.slug, self.base, self.out = slug, base, []
        self.imgs = []
        self.want = 820

    def text(self, s):
        return E(norm_text(s))

    def children(self, el):
        parts = []
        if el.text:
            parts.append(self.text(el.text))
        for c in el:
            parts.append(self.node(c))
            if c.tail:
                parts.append(self.text(c.tail))
        return "".join(parts)

    def img(self, el, cls_=""):
        src = el.get("data-src") or el.get("src") or el.get("data-lazy-src") or ""
        if not src or src.startswith("data:"):
            ss = el.get("srcset") or el.get("data-srcset") or ""
            src = ss.split(",")[-1].strip().split(" ")[0] if ss else src
        for anc in el.iterancestors():
            if anc.tag == "a":
                if txt(anc):
                    return ""  # an image beside link text is a button graphic
                break
        cap = 12 if self.slug.startswith("lib") else 80
        if len(self.imgs) >= cap:
            return ""
        loc = img_local(src, self.base, self.slug, want=self.want)
        if not loc:
            return ""
        p, w, h = loc
        self.imgs.append(p)
        alt = norm_text(el.get("alt") or "").strip()
        if alt.lower() in ("iimb", "image", "img", "photo", "logo"):
            alt = ""
        return f'<img src="{E(p)}"{f" width={w} height={h}" if w else ""} alt="{E(alt)}" loading="lazy" decoding="async"{f" class={cls_}" if cls_ else ""}>'

    def link(self, el, inner):
        u = clean_url(el.get("href"), self.base)
        if not u and (el.get("href") or "").startswith(("mailto:", "tel:")):
            u = el.get("href")
        href, ext = map_url(u)
        if not href or not inner.strip():
            return inner
        pdf = urlparse(href).path.lower().endswith(".pdf")
        c = ' class="ext"' if ext and not pdf else (' class="pdf"' if pdf else "")
        return f'<a href="{E(href)}"{c}>{inner}</a>'

    def node(self, el):
        if not isinstance(el.tag, str):
            return ""
        t = el.tag.lower()
        if t in ("script", "style", "noscript", "svg", "form", "button", "input", "select", "iframe", "video", "audio", "object", "link", "meta"):
            return ""
        if t == "x-tabs":
            return '<div class="pg-tabs">' + "".join(f'<section class="pg-tab" data-t="{E(c.get("data-t"))}">{self.blocks(c)}</section>' for c in el if c.tag == "x-tab") + "</div>"
        if t == "x-acc":
            return '<div class="pg-acc">' + "".join(f'<details><summary>{E(c.get("data-t"))}</summary><div class="pg-acc-b">{self.blocks(c)}</div></details>' for c in el if c.tag == "x-acc-item") + "</div>"
        if t == "x-acc-item":
            return f'<div class="pg-acc"><details><summary>{E(el.get("data-t"))}</summary><div class="pg-acc-b">{self.blocks(el)}</div></details></div>'
        if t == "x-yt":
            return f'<div class="pg-film"><button class="film" type="button" data-yt="{E(el.get("data-id"))}" aria-label="Play film: {E(el.get("data-t") or "IIMB film")} (loads YouTube)"><img src="https://i.ytimg.com/vi/{E(el.get("data-id"))}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="play"><i><svg class="ico" aria-hidden="true"><use href="#i-play"/></svg></i><span>{E(el.get("data-t") or "Play film")}</span></span></button></div>'
        if t in ("x-gallery", "x-cards", "x-docs", "x-films"):
            return self.grid(el, t[2:])
        if t == "img":
            return self.img(el)
        if t in ("h1", "h2", "h3", "h4", "h5", "h6"):
            lv = HMAP.get(t, "h4")
            inner = self.children(el).strip()
            return f"<{lv}>{inner}</{lv}>" if re.sub(r"<[^>]+>|\s", "", inner) else ""
        if t == "a":
            return self.link(el, self.children(el))
        if t in INLINE:
            if t == "br":
                return "<br>"
            inner = self.children(el)
            return f"<{INLINE[t]}>{inner}</{INLINE[t]}>" if inner.strip() else inner
        if t in ("table",):
            return f'<div class="pg-table" data-overflow-ok><table>{self.children(el)}</table></div>'
        if t in ("td", "th"):
            span = "".join(f' {a}="{E(el.get(a))}"' for a in ("colspan", "rowspan") if el.get(a) and el.get(a) != "1")
            return f"<{t}{span}>{self.children(el).strip()}</{t}>"
        if t == "hr":
            return "<hr>"
        if t in BLOCK:
            inner = self.children(el)
            if t in ("p", "li", "blockquote", "figcaption", "dd", "dt") and not re.sub(r"<(?!img)[^>]+>|\s|&nbsp;", "", inner):
                return ""
            return f"<{t}>{inner.strip()}</{t}>"
        # div/span/section/article/center/font/...: unwrap; a div of inline content becomes a paragraph
        inner = self.children(el)
        if t in ("div", "section", "article", "center", "header", "aside", "main") and inner.strip():
            if not re.search(r"<(p|ul|ol|h\d|div|table|figure|blockquote|details|section|hr|dl)\b", inner):
                return f"<p>{inner.strip()}</p>"
        return inner

    def blocks(self, el):
        return self.children(el)

    def grid(self, el, kind):
        items = [c for c in el if c.tag == "x-item"]
        if kind == "gallery":
            figs = "".join(f"<figure>{self.children(c)}</figure>" for c in items)
            return f'<div class="pg-gallery">{figs}</div>'
        if kind == "films":
            return f'<div class="pg-films">{"".join(f"<div>{self.children(c)}</div>" for c in items)}</div>'
        out = []
        self.want = 520
        for c in items:
            links = c.xpath(".//a[@href]")
            href = None
            for a in links:
                h, ext = map_url(clean_url(a.get("href"), self.base))
                if h:
                    href = (h, ext); break
            # drop "Read more" style links inside the card; the whole card links
            for a in c.xpath(".//a[@href]"):
                if re.match(r"^(read\s*more|more|know more|view more|click here|details)\W*$", txt(a), re.I):
                    a.drop_tree()
            body = self.children(c)
            body = re.sub(r"</?a\b[^>]*>", "", body) if href else body
            body = re.sub(r"<p>\s*</p>", "", body)
            tag_open = f'<a class="pg-card{" ext" if href and href[1] else ""}" href="{E(href[0])}">' if href else '<div class="pg-card">'
            tag_close = "</a>" if href else "</div>"
            out.append(f"<li>{tag_open}{body}{tag_close}</li>")
        self.want = 820
        return f'<ul class="pg-{kind}">{"".join(out)}</ul>'


def heading_map(root):
    lv = sorted({int(h.tag[1]) for h in root.xpath(".//h2|.//h3|.//h4|.//h5|.//h6")})
    HMAP.clear()
    names = ["h2", "h3", "h4", "h4", "h4"]
    for i, n in enumerate(lv):
        HMAP[f"h{n}"] = names[i]
    HMAP["h1"] = "h2"


def bold_paras_to_headings(root):
    """A short paragraph that is wholly bold works as a heading on the official pages."""
    for p in root.xpath(".//p"):
        kids = [c for c in p if isinstance(c.tag, str)]
        t = txt(p)
        if not t or len(t) > 140 or p.xpath(".//img") or (p.text or "").strip():
            continue
        if kids and all(k.tag in ("strong", "b") for k in kids if k.tag != "br") and not any((k.tail or "").strip() for k in kids):
            if p.xpath(".//a") and len(p.xpath(".//a")) == 1 and txt(p.xpath(".//a")[0]) == t:
                continue  # a bold link stays a link
            h = new("h3"); h.text = t
            p.addprevious(h); p.drop_tree()


def faq_from_headings(h):
    """Three or more question headings at one level -> an accordion (question = summary, the text after it = answer)."""
    for lv in ("h2", "h3", "h4"):
        qs = re.findall(rf"<{lv}>([^<]{{6,240}}\?)</{lv}>", h)
        if len(qs) < 3:
            continue
        stop = {"h2": "h2", "h3": "h[23]", "h4": "h[234]"}[lv]
        pat = re.compile(rf"<{lv}>([^<]{{6,240}}\?)</{lv}>(.*?)(?=<{stop}>|<div class=\"pg-|$)", re.S)
        h = pat.sub(lambda m: f'<details><summary>{m.group(1)}</summary><div class="pg-acc-b">{m.group(2).strip()}</div></details>', h)
        h = re.sub(r"((?:<details><summary>.*?</details>\s*)+)", lambda m: f'<div class="pg-acc">{m.group(1)}</div>' if not m.group(1).startswith('<details><summary>') or True else m.group(1), h, flags=re.S)
        h = h.replace('<div class="pg-acc"><div class="pg-acc">', '<div class="pg-acc">')
        break
    return h


def tidy(h):
    h = re.sub(r"<(h[234])>\s*<strong>(.*?)</strong>\s*</>", r"<></>", h)
    h = re.sub(r"<p>\s*(<br>\s*)*</p>", "", h)
    h = re.sub(r"(<br>\s*){3,}", "<br><br>", h)
    h = re.sub(r"<p>\s*(?:-{3,}|_{3,}|\*{3,})\s*</p>", "<hr>", h)
    h = re.sub(r"<p>\s*(<br>\s*)+", "<p>", h)
    h = re.sub(r"(\s*<br>)+\s*</p>", "</p>", h)
    h = re.sub(r"(<hr>\s*){2,}", "<hr>", h)
    h = re.sub(r"<(strong|em)>\s*</\1>", "", h)
    h = re.sub(r"\s+</(p|li|h\d|td|th)>", r"</\1>", h)
    h = re.sub(r"<(p|li|h\d|td|th)>\s+", r"<\1>", h)
    return h.strip()


def convert_html(slug, raw, url):
    d, el = main_of(raw, url)
    if el is None:
        return None
    off_title = ""
    h1 = el.xpath(".//h1")
    if h1:
        off_title = txt(h1[0])
    else:
        tt = d.findtext(".//title") or ""
        off_title = re.split(r"\s+[|\-–]\s+", tt.strip())[0]
    transform_misc(el, url)
    transform_media(el)
    transform_tabs(el)
    transform_accordions(el)
    transform_grids(el)
    bold_paras_to_headings(el)
    heading_map(el)
    s = Ser(slug, url)
    body = tidy(s.children(el))
    if 'class="pg-acc"' not in body:
        body = faq_from_headings(body)
    return {"official": off_title, "html": body, "imgs": s.imgs}


# ------------------------------------------------------------------ records
SECTION_NAMES = {"about": "About", "programmes": "Programmes", "admissions": "Admissions", "faculty": "Faculty"}
PROG_NAME = {}
_inst = open(os.path.join(ROOT, "data", "institute.js"), encoding="utf-8").read()
for pid, short in re.findall(r'\{ id: "([a-z0-9-]+)", short: "([^"]+)"', _inst):
    PROG_NAME[pid] = short


def lede_of(body):
    m = re.match(r"\s*<p>(.*?)</p>", body, re.S)
    if not m:
        return "", body
    plain = re.sub(r"<[^>]+>", "", m.group(1)).strip()
    if 60 <= len(plain) <= 420 and "<img" not in m.group(1) and "<a " not in m.group(1):
        return plain, body[m.end():].strip()
    return "", body


def write_page(rec):
    js = "/* " + rec["t"].replace("*/", "") + " — from " + rec["src"] + ", read " + READ + " (tools/pages_nov21.py) */\n" \
         "(window.IIMB = window.IIMB || {}).page = " + json.dumps(rec, ensure_ascii=False, separators=(",", ":")) + ";\n"
    open(os.path.join(OUT, rec["s"] + ".js"), "w", encoding="utf-8", newline="\n").write(js)
    return hashlib.md5(js.encode()).hexdigest()[:8], len(js)


index, sizes, problems = {}, {}, []


def add_index(rec, ver):
    index[rec["s"]] = {"t": rec["t"], "sec": rec["sec"], "g": rec.get("grp", ""), "p": rec.get("par") or "", "k": rec["kind"], "v": ver,
                       "d": (rec.get("lede") or re.sub(r"<[^>]+>", " ", rec.get("html", ""))[:200]).strip()[:160], "dep": rec["dep"]}


def pdf_record(slug, path, url, title, sec, grp, par, dep):
    """A PDF: structured text when it has a text layer, else page images."""
    import pymupdf as fitz
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    doc = fitz.open(path)
    rec = {"s": slug, "t": title, "sec": sec, "grp": grp, "par": par, "src": url, "read": READ, "dep": dep,
           "pdf": {"u": url, "n": doc.page_count, "kb": round(os.path.getsize(path) / 1024)}}
    pre = os.path.join(R, "pdfdocs", slug + ".json")
    if os.path.exists(pre):
        pd = json.load(open(pre, encoding="utf-8"))
        if pd["kind"] == "pages":
            rec["kind"] = "pages"; rec["pages"] = pd["pages"]
        else:
            rec["kind"] = "doc"; rec["html"] = pd["html"]
        return rec
    import pdfs_nov21_lib as P
    txtlen = sum(len(p.get_text()) for p in doc)
    html_ = None
    if txtlen > 400 * doc.page_count * 0.3 and txtlen > 300:
        try: html_ = P.text_html(doc)
        except Exception: html_ = None
    if html_ and len(re.sub(r"<[^>]+>", "", html_)) > 200:
        rec["kind"] = "doc"; rec["html"] = html_
    else:
        rec["kind"] = "pages"; rec["pages"] = P.page_images(slug, doc, width=1000, limit=40)
    return rec


GENERIC = re.compile(r"process|dates?|brochure|read\s*more|click|here|download|details|information|apply|faqs?|notice|policy|form|guidelines|schedule|calendar|fees?|result|list", re.I)
CONTEXT = {}


def build_context():
    """For each link inside a menu page: the heading it sits under, to name pages that share a link text."""
    for t in TARGETS:
        f = os.path.join(R, "html", t["slug"] + ".html")
        if t["kind"] != "html" or not os.path.exists(f):
            continue
        d, el = main_of(open(f, encoding="utf-8", errors="replace").read(), t["url"])
        if el is None:
            continue
        head = ""
        for node in el.iter():
            if not isinstance(node.tag, str):
                continue
            if node.tag in ("h2", "h3", "h4", "h5", "h6") or (node.tag == "p" and node.xpath("./strong|./b") and len(txt(node)) < 90 and not node.xpath(".//a")):
                head = txt(node)
            elif node.tag == "a" and node.get("href"):
                u = clean_url(node.get("href"), t["url"])
                if u:
                    CONTEXT.setdefault(key_of(u), head)


def titled(text, url, siblings_texts):
    head = CONTEXT.get(key_of(url), "")
    t = re.sub(r"\s+", " ", text or "").strip()
    if head and re.match(r"^(read\s*more|click\s*here|here|more|download|view|details|know more)\W*$", t, re.I):
        return head
    if head and head.lower() not in t.lower() and (siblings_texts.count(t) > 1 or (len(t) < 30 and GENERIC.search(t))):
        return f"{t} — {head}"
    return t


def run():
    build_context()
    by_parent = {}
    for x in DEPTH2:
        by_parent.setdefault(x["from"][0], []).append(re.sub(r"\s+", " ", x.get("text") or "").strip())
    # flipbook (Faculty Profile Book): page images hosted with the flipbook
    flip = re.findall(r'"n":\["([0-9a-f]{32}\.webp)"\]', open(os.path.join(R, "flip", "config.js"), encoding="utf-8").read())
    base_flip = "https://www.iimb.ac.in/sites/default/files/faculty-profile-2026/files/large/"
    pending = []
    for t in TARGETS:
        pending.append(("t", t))
    for x in DEPTH2:
        pending.append(("d", x))
    first_ref = {}
    for x in DEPTH2:
        first_ref[x["slug"]] = x["from"][0]
    tmeta = {t["slug"]: t for t in TARGETS}
    for kind, t in pending:
        slug = t["slug"]
        if kind == "t":
            sec, grp, par, title, url, dep = t["menu"], t["group"], t.get("parent"), t["label"], t["url"], 1
        else:
            ref = tmeta.get(first_ref[slug]) or {}
            sec, grp, par, url, dep = ref.get("menu", "about"), ref.get("group", ""), first_ref[slug], t["url"], 2
            title = titled(t.get("text") or "", t["url"], by_parent.get(first_ref[slug], []))
        try:
            if slug == "faculty-profile-book":
                rec = {"s": slug, "t": title, "sec": sec, "grp": grp, "par": par, "src": "https://www.iimb.ac.in/sites/default/files/faculty-profile-2026/", "read": READ, "dep": dep,
                       "kind": "pages", "pages": []}
                for i, n in enumerate(flip):
                    loc = img_local(base_flip + n, rec["src"], slug, want=700)
                    if loc:
                        rec["pages"].append({"img": loc[0], "w": loc[1], "h": loc[2], "text": f"Faculty Profile Book 2026, page {i + 1}"})
            elif t["kind"] == "pdf":
                path = os.path.join(R, "pdf" if kind == "t" else "d2pdf", slug + ".pdf")
                if not os.path.exists(path):
                    problems.append((slug, "no pdf")); continue
                rec = pdf_record(slug, path, url, title, sec, grp, par, dep)
                if kind == "d":
                    rec["t"] = clean_title(title, rec, url)
            else:
                path = os.path.join(R, "html" if kind == "t" else "d2", slug + ".html")
                if not os.path.exists(path):
                    problems.append((slug, "no html")); continue
                c = convert_html(slug, open(path, encoding="utf-8", errors="replace").read(), url)
                if not c or len(re.sub(r"<[^>]+>", "", c["html"])) < 30 and not c["imgs"]:
                    problems.append((slug, "empty")); continue
                rec = {"s": slug, "t": title, "official": c["official"], "sec": sec, "grp": grp, "par": par, "src": url, "read": READ, "dep": dep, "kind": "html"}
                if kind == "d":
                    rec["t"] = clean_title(c["official"] if c["official"] and not re.search(r"\b(iim|iimb|indian institute)\b.*\|", c["official"], re.I) and len(c["official"]) > 6 else title, rec, url)
                rec["lede"], rec["html"] = lede_of(c["html"])
                rec["img"] = next((p for p in c["imgs"]), "")
            ver, size = write_page(rec)
            sizes[slug] = size
            add_index(rec, ver)
        except Exception as e:
            import traceback; traceback.print_exc()
            problems.append((slug, repr(e)[:120]))


def clean_title(t, rec, url):
    t = re.sub(r"\s+", " ", (t or "")).strip(" -|:")
    if not t or re.match(r"^(read\s*more|more|click here|here|link|download|view|details|pdf)\W*$", t, re.I) or len(t) < 4:
        p = unquote(urlparse(url).path).rstrip("/").split("/")[-1]
        p = re.sub(r"\.(pdf|html?)$", "", p, flags=re.I)
        t = re.sub(r"[-_]+", " ", p).strip().capitalize()
    return t[:140]


if __name__ == "__main__":
    run()
    # pages that turned out empty are not pages: links to them go back to the official address, then build again
    gone = {s for s, _ in problems}
    dead = [k for k, v in URLMAP.items() if v.startswith("page.html?id=") and v[13:] in gone]
    if dead:
        print(f"re-linking {len(dead)} addresses of empty pages to the official site and rebuilding")
        for k in dead:
            del URLMAP[k]
        index.clear(); sizes.clear(); problems.clear()
        run()
    js = ("/* In-site pages (21 Nov 2026): every official page the menus link to, and the official pages and PDFs those link to.\n"
          "   slug -> t title, sec menu section, g group, p parent (page slug or programme id), k kind, v version, d description, dep depth.\n"
          "   Built by tools/pages_nov21.py. */\nIIMB.pageIndex = " + json.dumps(index, ensure_ascii=False, separators=(",", ":")) + ";\n")
    open(os.path.join(ROOT, "data", "pages-index.js"), "w", encoding="utf-8", newline="\n").write(js)
    live = {k: v for k, v in URLMAP.items() if not v.startswith("page.html?id=") or v[13:] in index}
    json.dump(live, open(os.path.join(R, "urlmap.json"), "w", encoding="utf-8"), indent=0, ensure_ascii=False)
    open(os.path.join(ROOT, "data", "pages-urls.js"), "w", encoding="utf-8", newline="\n").write(
        "/* Official iimb.ac.in address -> the page of this site that rebuilds it (21 Nov 2026, tools/pages_nov21.py).\n"
        "   core.js rewrites matching links after each page renders (J.internalize). Keys: host + lower-case path + query. */\n"
        "IIMB.pageUrls = " + json.dumps(live, ensure_ascii=False, separators=(",", ":")) + ";\n")
    tot = sum(sizes.values())
    print(f"{len(index)} pages written ({tot // 1024} KB of page data); index {len(js) // 1024} KB; images {len(IMGS)}")
    big = sorted(sizes.items(), key=lambda kv: -kv[1])[:6]
    print("largest:", [(k, v // 1024) for k, v in big])
    print("problems:", problems)
