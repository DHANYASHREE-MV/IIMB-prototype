"""Official iimb.ac.in/iimb-research hub page, its research-video and testimonial-video pages and the journal-article
story feed ("Load More"), into data/research-hub.js. Uses the cached fetch and tiny DOM in research_dec06.py."""
import os, re, json, time, sys, html, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from research_dec06 import fetch, dom, one, clean, absu, has, detail, N, ROOT, BASE, UA


def yt(src):
    m = re.search(r"embed/([A-Za-z0-9_-]{11})", src or "")
    return m.group(1) if m else ""


def vids(d):
    out = []
    for f in d.all(lambda n: n.tag == "iframe" and "youtube" in (n.a.get("src") or "")):
        # title = text of the next <p> after the iframe's <p>, else the iframe's column text
        col = f.parent
        while col is not None and col.tag != "div":
            col = col.parent
        t = one(col.text()) if col is not None else ""
        out.append({"id": yt(f.a.get("src")), "t": t})
    return out


def main():
    H = {"scraped": time.strftime("%Y-%m-%d"), "source": "https://www.iimb.ac.in/iimb-research"}
    s = fetch("/iimb-research")
    d = dom(s)
    art = d.find(lambda n: n.tag == "article" and n.a.get("about") == "/iimb-research")
    body = art.find(lambda n: n.a.get("property") == "schema:text")
    mq = body.find(lambda n: n.tag == "marquee")
    a = mq.find(lambda n: n.tag == "a") if mq else None
    H["ticker"] = {"t": one(mq.text()), "u": absu(a.a.get("href")) if a else ""} if mq else None
    H["intro"] = [one(p.text()) for p in body.els() if p.tag == "p" and one(p.text())]

    # the photo slider at the top of the official page: every photo with its official caption (alt text).
    # Some captions carry Windows-1252 bytes, so the page is read raw here and those bytes decoded one by one.
    raw = urllib.request.urlopen(urllib.request.Request(BASE + "/iimb-research", headers={"User-Agent": UA}), timeout=60).read()
    txt = raw.decode("utf8", errors="surrogateescape")
    txt = re.sub("[\udc80-\udcff]+", lambda m: bytes(ord(c) - 0xdc00 for c in m.group(0)).decode("cp1252", errors="replace"), txt)
    sl = txt[txt.find("field-slider-images-research"):txt.find('id="main-content"')]
    H["slides"] = [{"img": absu(src), "cap": html.unescape(alt).strip()} for src, alt in re.findall(r'<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"', sl)]

    # photo news under the intro (two items with images) — they sit between the article and the journal feed
    news = []
    i0, i1 = s.find("Faculty members at IIMB generate"), s.find("research-details--block-1")
    seg = dom(s[i0:i1])
    for im in seg.all(lambda n: n.tag == "img"):
        box = im.parent
        for _ in range(6):
            if box.parent is None or box.find(lambda n: n.tag == "a" and "/node/" in (n.a.get("href") or "")):
                break
            box = box.parent
        ln = box.find(lambda n: n.tag == "a" and "/node/" in (n.a.get("href") or ""))
        if ln:
            news.append({"img": absu(im.a.get("src")), "t": one(ln.text()) or one(box.text()), "u": absu(ln.a.get("href"))})
    H["news"] = news

    # journal-article stories (photo of the professor), all "Load More" pages
    stories, seen = [], set()
    for p in range(60):
        dd = dom(fetch(f"/iimb-research?page={p}" if p else "/iimb-research"))
        rows = dd.all(lambda n: has(n, "research-iim1-box"))
        new = 0
        for r in rows:
            im = r.find(lambda n: n.tag == "img")
            ln = r.find(lambda n: n.tag == "a" and "/node/" in (n.a.get("href") or ""))
            t = one((r.find(lambda n: has(n, "research-title-text")) or r).text()).replace("Read More", "").strip()
            if t in seen:
                continue
            seen.add(t)
            new += 1
            stories.append({"t": t, "img": absu(im.a.get("src")) if im else "", "alt": im.a.get("alt", "") if im else "",
                            "u": absu(ln.a.get("href")) if ln else "", "_p": ln.a.get("href") if ln else None})
        if not new:
            break
    for st in stories:
        p = st.pop("_p")
        if p and p.startswith("/node/"):
            x = detail(p)
            st["body"] = "\n\n".join(x.get("_free", []))
            if x.get("_links"):
                st["ln"] = x["_links"][0]
    H["stories"] = stories

    # videos on the hub, plus the two "View all" pages
    blk = s[s.find("Research Video"):s.find("UPCOMING EVENTS")]
    hv = vids(dom(blk))
    H["hubVideos"] = hv
    H["videos"] = vids(dom(fetch("/iimb-research/video")))
    H["testimonials"] = vids(dom(fetch("/iimb-research/testimonial-video")))

    # upcoming events
    ev = []
    blk = dom(s[s.find("UPCOMING EVENTS"):s.find("IIMB Seminar Series")])
    for r in blk.all(lambda n: has(n, "home-feature-events")):
        ln = r.find(lambda n: n.tag == "a")
        txt = one(r.text()).replace("Read More", "").strip()
        m = re.match(r"^(\d+)\s*(st|nd|rd|th)\s*([A-Za-z]{3})\s*(.*)$", txt)
        ev.append({"d": m.group(1) if m else "", "m": m.group(3) if m else "", "t": m.group(4) if m else txt,
                   "u": absu(ln.a.get("href")) if ln else ""})
    H["events"] = ev

    # seminar series table
    sem = []
    blk = dom(s[s.find("IIMB Seminar Series"):s.find("Research Partnership")])
    for tr in blk.all(lambda n: n.tag == "tr"):
        tds = [k for k in tr.els() if k.tag == "td"]
        if len(tds) < 6:
            continue
        f = tds[1].find(lambda n: n.tag == "a")
        sp = tds[2].find(lambda n: n.tag == "a")
        af = tds[3].find(lambda n: n.tag == "a")
        tm = tds[4].find(lambda n: n.tag == "time")
        ft = one(f.text()) if f else ""
        size = re.search(r"\(([\d.]+ ?[KM]B)\)", one(tds[1].text()))
        sem.append({"t": one(tds[0].text()), "pdf": absu((f.a.get("href") or "").replace("/index.php", "")) if f else "", "pdfT": ft,
                    "size": size.group(1) if size else "", "sp": one(tds[2].text()), "spU": sp.a.get("href") if sp else "",
                    "aff": one(tds[3].text()), "affU": af.a.get("href") if af else "", "when": one(tds[4].text()),
                    "iso": tm.a.get("datetime") if tm else "", "venue": one(tds[5].text())})
    H["seminars"] = sem

    # partnerships
    blk = dom(s[s.find("Research Partnership"):s.find("<h2 class=\"mt-30\">Annual Reports")])
    ps = [one(p.text()) for p in blk.all(lambda n: n.tag == "p") if len(one(p.text())) > 80]
    H["partnerText"] = ps[0] if ps else ""
    parts = []
    for col in blk.all(lambda n: has(n, "col-sm-6") or has(n, "col-sm-4")):
        im = col.find(lambda n: n.tag == "img")
        ln = col.find(lambda n: n.tag == "a")
        t = one((col.find(lambda n: has(n, "r-and-p")) or col).text()).replace("Read More", "").strip()
        if im and ln:
            x = detail(ln.a.get("href").replace("https://www.iimb.ac.in", ""))
            parts.append({"t": t, "logo": absu(im.a.get("src")), "u": absu(ln.a.get("href")), "body": "\n\n".join(x.get("_free", []))})
    H["partners"] = parts

    blk = dom(s[s.find("<h2 class=\"mt-30\">Annual Reports"):s.find("<h2 class=\"mt-30\">Contact")])
    H["reportsText"] = next((one(p.text()) for p in blk.all(lambda n: n.tag == "p") if len(one(p.text())) > 60), "")

    blk = dom(s[s.find("<h2 class=\"mt-30\">Contact"):s.find("</ul>", s.find("Research &amp; Publications Committee")) + 5])
    ptxt = [one(p.text()) for p in blk.all(lambda n: n.tag == "p")]
    H["contact"] = {"org": ptxt[0] if ptxt else "", "addr": next((t for t in ptxt if "Bengaluru" in t), ""),
                    "phone": next((t for t in ptxt if re.search(r"\d{8}", t)), ""),
                    "mail": [a.a["href"][7:] for a in blk.all(lambda n: n.tag == "a" and (n.a.get("href") or "").startswith("mailto:"))],
                    "committee": [one(li.text()) for li in blk.all(lambda n: n.tag == "li")]}

    out = os.path.join(ROOT, "data", "research-hub.js")
    with open(out, "w", encoding="utf8") as f:
        f.write("/* Generated by tools/research_hub_dec06.py from iimb.ac.in/iimb-research, " + H["scraped"] + ". Do not edit by hand. */\n")
        f.write("window.IIMB=window.IIMB||{};IIMB.researchHub=" + json.dumps(H, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print({k: (len(v) if isinstance(v, (list, dict)) else v) for k, v in H.items() if k not in ("scraped", "source")})


if __name__ == "__main__":
    main()
