"""List every menu link that still leaves the site (21 Nov 2026) with a page id for its in-site redesign.
Writes research/scrape-nov21/targets.json: [{slug, label, url, menu, group, parent, kind: html|pdf}]."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from menus import MENUS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "research", "scrape-nov21")
os.makedirs(OUT, exist_ok=True)


def slugify(s):
    s = s.lower().replace("&", "and").replace("@", "at ")
    s = re.sub(r"\([^)]*\)", lambda m: m.group(0) if len(m.group(0)) < 12 else "", s)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


PROG_OF = lambda href: (re.search(r"programme\.html\?id=([\w-]+)", href) or [None, None])[1]
targets, seen = [], {}


def add(label, url, menu, group, parent=None, slug=None):
    if not url.startswith("http"):
        return
    key = url.split("#")[0].rstrip("/")
    if key in seen:  # the same official page under two labels (e.g. Internal Committee -> Policies)
        seen[key]["also"].append(label)
        return
    slug = slug or slugify(label)
    base, n = slug, 2
    while any(t["slug"] == slug for t in targets):
        slug = f"{base}-{n}"; n += 1
    t = {"slug": slug, "label": label, "url": url, "menu": menu, "group": group, "parent": parent,
         "kind": "pdf" if key.lower().endswith(".pdf") else "html", "also": []}
    targets.append(t); seen[key] = t


ADM_SLUG = {"PhD": "phd", "PGP": "pgp", "PGPBA": "pgpba", "EPGP": "epgp", "PGPEM": "pgpem", "PGPPM": "pgppm",
            "NSR": "nsr-predoc", "BBA DBE": "bba-dbe", "UG Admissions": "ug"}
for key, (groups, _intro, _all) in MENUS.items():
    for g in groups:
        for link in g["links"]:
            label, href = link[0], link[1]
            if key == "admissions":
                pid = next((v for k, v in sorted(ADM_SLUG.items(), key=lambda kv: -len(kv[0])) if label == k or label.startswith(k + " ")), None)
                add(label, href, key, g["h"], slug=f"admissions-{pid}" if pid else None)
            else:
                add(label, href, key, g["h"])
            for sub in (link[2] if len(link) > 2 else []):
                pid = PROG_OF(href)
                sl = slugify(sub[0]).replace(pid + "-", "", 1)
                sl = {"programme-page-on-ug-iimb-ac-in": "ug-page", "bba-dbe-website": "website"}.get(sl, sl)
                add(sub[0], sub[1], key, g["h"], parent=pid, slug=f"{pid}-{sl}")

json.dump(targets, open(os.path.join(OUT, "targets.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(len(targets), "pages:", sum(t["kind"] == "html" for t in targets), "html,", sum(t["kind"] == "pdf" for t in targets), "pdf")
for t in targets:
    print(f'{t["slug"]:48} {t["kind"]:4} {t["url"]}  {"(also: " + ", ".join(t["also"]) + ")" if t["also"] else ""}')
