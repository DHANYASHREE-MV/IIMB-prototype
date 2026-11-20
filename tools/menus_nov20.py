"""One-off (20 Nov 2026): read the official iimb.ac.in main mega menu from a saved homepage and write it as a tree:
[{top, href, groups: [{h, links: [[text, url], ...]}]}] to research/scrape-nov20/menu.json.
Usage: python -I tools/menus_nov20.py research/scrape-nov20/home.html"""
import html, json, os, re, sys

p = sys.argv[1]
s = open(p, encoding="utf-8").read()
s = re.sub(r"<script.*?</script>|<style.*?</style>|<!--.*?-->", "", s, flags=re.S)
i = s.find('class="tb-megamenu-nav nav level-0')
j = s.find("</section>", s.find('id="block-mainnavigation"'))
nav = s[i:j]

def clean(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip()

def absu(u):
    u = html.unescape(u).strip()
    return "https://www.iimb.ac.in" + u if u.startswith("/") else u

tree, top, group = [], None, None
for m in re.finditer(r'<li class="tb-megamenu-item level-(\d)[^"]*"[^>]*?(?:data-label="([^"]*)")?[^>]*>\s*(?:<a[^>]*href="([^"]*)"[^>]*>(.*?)</a>|<span[^>]*>(.*?)</span>)?'
                     r'|<(h[2-4])[^>]*class="[^"]*(?:block-title|title)[^"]*"[^>]*>(.*?)</\6>'
                     r'|<a[^>]*href="([^"]*)"[^>]*>(.*?)</a>', nav, re.S):
    lvl, label, href, atext, stext, hx, htext, ahref, alink = m.groups()
    if lvl == "1":
        top = {"top": clean(atext or stext or label or ""), "href": absu(href or ""), "groups": []}
        tree.append(top); group = None
        continue
    if top is None:
        continue
    if hx:
        group = {"h": clean(htext), "links": []}; top["groups"].append(group); continue
    if lvl:
        t, u = clean(atext or stext or ""), absu(href or "")
        if not t: continue
        if group is None:
            group = {"h": "", "links": []}; top["groups"].append(group)
        group["links"].append([t, u, int(lvl)])
        continue
    if ahref and group is not None:
        t = clean(alink)
        if t and [t, absu(ahref)] not in [l[:2] for l in group["links"]]:
            group["links"].append([t, absu(ahref), 9])

json.dump(tree, open(os.path.join(os.path.dirname(p), "menu.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for t in tree:
    print("==", t["top"], t["href"])
    for g in t["groups"]:
        print("  --", g["h"] or "(no heading)")
        for l in g["links"]:
            print("     ", "  " * max(0, l[2] - 2) if l[2] < 9 else "*", l[0], "|", l[1])
