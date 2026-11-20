"""One-off (20 Nov 2026): every faculty member's "Accomplishments" tabs (Research, Teaching, Consulting, Service,
Awards, Education, Professional appointments, Editorial position, External grants ...) from their official
iimb.ac.in profile, saved 20 Nov 2026 in research/scrape-nov20/fac/<id>.html. Text is kept as published; only the
markup is simplified. Writes data/accomplishments.js -> IIMB.accomplishments[id] = [{t, blocks: [...]}, ...]
where a block is ["h", text] | ["p", text] | ["li", text, url|null]."""
import html, json, os, re, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "research", "scrape-nov20", "fac")

def clean(x):
    x = re.sub(r"<br\s*/?>", " ", x)
    x = re.sub(r"<[^>]+>", " ", x)
    x = html.unescape(x).replace("\xa0", " ").replace("​", "").replace("﻿", "")
    x = re.sub(r"\s+", " ", x).strip()
    return re.sub(r"\s+([,.;:)\]])", r"\1", x).replace("( ", "(").replace("[ ", "[")

def url_of(fragment):
    m = re.search(r'href="([^"]+)"', fragment)
    if not m: return None
    u = html.unescape(m.group(1))
    j = re.search(r"confirmDeletee\('([^']+)'\)", u)
    if j: u = j.group(1)
    if u.startswith("/"): u = "https://www.iimb.ac.in" + u
    return u if u.startswith("http") else None

def title(t):
    t = clean(t).lower()
    return t[:1].upper() + t[1:]

def blocks(body):
    """Walk a tab pane in document order: headings, paragraphs and list items (nested lists flattened)."""
    out = []
    body = re.sub(r"<script.*?</script>|<style.*?</style>", "", body, flags=re.S)
    # <p><ul>…</ul></p>: the list is the content, not a paragraph
    body = re.sub(r"<p[^>]*>\s*(<(?:ul|ol))", r"", body)
    body = re.sub(r"(</(?:ul|ol)>)\s*</p>", r"", body)
    # list items first become markers so paragraphs inside them are not counted twice
    for m in re.finditer(r"<(h[2-6])[^>]*>(.*?)</\1>|<li[^>]*>(.*?)</li>|<p[^>]*>(.*?)</p>|<div[^>]*>([^<]{25,})</div>", body, re.S):
        h, ht, li, p, dv = m.groups()
        if h:
            t = clean(ht)
            if t: out.append(["h", t])
        elif li is not None:
            inner = re.sub(r"<(ul|ol)[^>]*>.*", "", li, flags=re.S)  # nested list items are visited on their own
            t = clean(inner)
            if t and t.endswith(":") and len(t) < 90: out.append(["h", t.rstrip(": ")])
            elif t: out.append(["li", t, url_of(inner)])
        elif p is not None:
            t = clean(p)
            if not t: continue
            parts = [x for x in re.split(r"<br\s*/?>", p) if clean(x)]
            if len(parts) >= 3:  # several items set as lines of one paragraph
                out += [["li", clean(x), url_of(x)] for x in parts]
                continue
            # a short paragraph that is wholly bold works as a heading on the official pages
            if re.fullmatch(r"\s*<(strong|b)>.*?</\1>\s*:?\s*", p, re.S) and len(t) < 90:
                out.append(["h", t.rstrip(":")])
            else:
                out.append(["p", t])
        elif dv:
            out.append(["p", clean(dv)])
    # drop paragraphs that only repeat a list item (some panes wrap <li><p>…</p></li>)
    lis = {b[1] for b in out if b[0] == "li"}
    return [b for b in out if not (b[0] == "p" and b[1] in lis)]

res, stats = {}, {}
for f in sorted(glob.glob(os.path.join(SRC, "*.html"))):
    fid = os.path.basename(f)[:-5]
    s = open(f, encoding="utf-8").read()
    i = s.find(">Accomplishments<")
    if i < 0:
        res[fid] = []; continue
    seg = s[i: s.find("<footer", i)]
    tabs = re.findall(r'<a href="#(\w+)"[^>]*data-toggle="tab"[^>]*>(.*?)</a>', seg, re.S)
    panes = dict(re.findall(r'<div class="tab-pane[^"]*" id="(\w+)">(.*?)(?=<div class="tab-pane|</div>\s*</div>\s*</div>\s*</div>\s*</div>\s*<div class="container")', seg, re.S))
    out = []
    for pid, name in tabs:
        b = blocks(panes.get(pid, ""))
        if b: out.append({"t": title(name), "blocks": b})
    res[fid] = out
    stats[fid] = [(x["t"], len(x["blocks"])) for x in out]

have = sum(1 for v in res.values() if v)
print(f"{have} of {len(res)} profiles have accomplishments")
for fid, st in list(stats.items())[:8]:
    print(fid, st)
print("empty:", [k for k, v in res.items() if not v])

js = ("/* Achievements and Accomplishments: each faculty member's official iimb.ac.in profile tabs, read 20 Nov 2026\n"
      "   (tools/accomplishments_nov20.py). Text as published; blocks are [kind, text, link]. */\n"
      "IIMB.accomplishments = " + json.dumps(res, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(ROOT, "data", "accomplishments.js"), "w", encoding="utf-8", newline="\n").write(js)
print("data/accomplishments.js", round(len(js.encode()) / 1024), "KB")
