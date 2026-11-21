"""Official PDFs the menus link to (21 Nov 2026) -> readable in-site documents.
Text documents (Regulations, Anti-ragging Policy, POSH Policy): structured HTML (headings, numbered clauses, lists).
Designed documents (IIMB Brochure, Internationalization Brochure, Green Playbook): every page rendered to a JPEG for a
page reader, with the page's own text as its description. Writes research/scrape-nov21/pdfdocs/<slug>.json."""
import html, json, os, re, sys
import pymupdf as fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "research", "scrape-nov21", "pdf")
OUT = os.path.join(ROOT, "research", "scrape-nov21", "pdfdocs")
IMG = os.path.join(ROOT, "assets", "img", "pages")
os.makedirs(OUT, exist_ok=True)
E = html.escape

DESIGNED = {"iimb-brochure", "internationalization-brochure", "the-green-playbook"}
FIRST_PAGE = {"iimb-regulations": 19}          # the English half of the bilingual Gazette starts on page 20
START_AT = {"iimb-regulations": "NOTIFICATION"}
DROP = re.compile(r"^(THE GAZETTE OF INDIA.*|\[PART III.*\]|PAGE \d+ OF \d+|\d{1,3}|_{3,}|\s*)$", re.I)
MARK = re.compile(r"^\(?([0-9]{1,2}|[a-z]{1,2}|[ivxl]{1,5})\)\s*")
ROMAN = re.compile(r"^\(?[ivxl]{1,5}\)")


def lines_of(page):
    """Text lines of a page in reading order, with lines on the same baseline merged (markers sit in their own column)."""
    d = page.get_text("dict")
    rows = []
    for b in d["blocks"]:
        for l in b.get("lines", []):
            spans = [s for s in l["spans"] if s["text"].strip()]
            if not spans: continue
            t = "".join(s["text"] for s in l["spans"]).strip()
            bold = all(("Bold" in s["font"] or s["flags"] & 16) for s in spans)
            size = max(s["size"] for s in spans)
            y = round(l["bbox"][1]); x = l["bbox"][0]
            row = next((r for r in rows if abs(r["y"] - y) <= 3), None)
            if row:
                row["parts"].append((x, t)); row["bold"] = row["bold"] and bold; row["size"] = max(row["size"], size)
            else:
                rows.append({"y": y, "parts": [(x, t)], "bold": bold, "size": size})
    rows.sort(key=lambda r: r["y"])
    out = []
    for r in rows:
        t = " ".join(p for _, p in sorted(r["parts"]))
        t = re.sub(r"\s+", " ", t).strip()
        if t and not DROP.match(t) and not re.search(r"[ऀ-ॿ]", t):
            out.append({"t": t, "bold": r["bold"], "size": r["size"], "y": r["y"]})
    return out


def text_doc(slug, doc):
    lines = []
    for i in range(FIRST_PAGE.get(slug, 0), doc.page_count):
        lines += lines_of(doc[i])
    if slug in START_AT:
        k = next(i for i, l in enumerate(lines) if l["t"].startswith(START_AT[slug]))
        lines = lines[k:]
    body = sorted(l["size"] for l in lines)[len(lines) // 2]
    # group into paragraphs: a new paragraph starts at a heading, a clause marker, or after a sentence end + gap
    paras, cur = [], None
    for l in lines:
        t = l["t"]
        is_head = (l["bold"] or l["size"] > body * 1.12 or (t.isupper() and len(t) < 90)) and len(t) < 120 and not MARK.match(t)
        is_chap = re.match(r"^(chapter|schedule)\b", t, re.I)
        starts = is_head or is_chap or MARK.match(t) or re.match(r"^\d{1,2}\.?\s+[A-Z]", t) or re.match(r"^[•●▪◦■\uf0b7\uf0a7]\s*", t)
        if cur and not starts and not (cur["head"]) and not re.search(r"[.:;]$", cur["t"]):
            cur["t"] += " " + t
            continue
        if cur and not starts and not cur["head"] and re.search(r"[.:;]$", cur["t"]) and t[:1].islower():
            cur["t"] += " " + t
            continue
        cur = {"t": t, "head": bool(is_head or is_chap), "chap": bool(is_chap)}
        paras.append(cur)
    # merge a lone section number ("1") or chapter word with the line after it; chapter + title on one heading
    out, i = [], 0
    while i < len(paras):
        p = paras[i]
        if p["chap"] and i + 1 < len(paras) and len(paras[i + 1]["t"]) < 80 and not MARK.match(paras[i + 1]["t"]):
            out.append(("h2", f'{p["t"]} · {paras[i + 1]["t"]}')); i += 2; continue
        if p["head"]:
            out.append(("h3" if out else "h2", p["t"])); i += 1; continue
        m = re.match(r"^(\d{1,2})\.?\s+(.{3,90}?)(?:\s*[–—]+\s*|\s+-+\s+)(.*)$", p["t"])
        if m and not MARK.match(p["t"]):
            out.append(("h3", f"{m.group(1)}. {m.group(2).rstrip(':- ')}"))
            if m.group(3).strip(): out.append(("p", m.group(3).strip()))
            i += 1; continue
        out.append(("p", p["t"])); i += 1
    # clause markers -> indented clause lines
    res, last_letter = [], ""
    for k, t in out:
        if k != "p":
            caps = ' class="caps"' if re.sub(r"[^A-Za-z]", "", t).isupper() and len(t) > 3 else ""
            res.append(f"<{k}{caps}>{E(t)}</{k}>"); continue
        b = re.match(r"^[•●▪◦■\uf0b7\uf0a7]\s*", t)
        if b:
            res.append(f'<p class="cl l2"><span class="mk">•</span> {E(t[b.end():])}</p>'); continue
        n = re.match(r"^(\d{1,2})\.\s+", t)
        if n:
            res.append(f'<p class="cl l1"><span class="mk">{n.group(1)}.</span> {E(t[n.end():])}</p>'); continue
        m = MARK.match(t)
        if not m:
            res.append(f"<p>{E(t)}</p>"); continue
        mk = m.group(1)
        if mk.isdigit(): lvl = 1
        elif ROMAN.match("(" + mk + ")") and not (len(mk) == 1 and last_letter and ord(mk) == ord(last_letter) + 1): lvl = 3
        else: lvl = 2; last_letter = mk
        res.append(f'<p class="cl l{lvl}"><span class="mk">({E(mk)})</span> {E(t[m.end():])}</p>')
    return "\n".join(res)


def page_images(slug, doc, width=1100, limit=None):
    d = os.path.join(IMG, slug); os.makedirs(d, exist_ok=True)
    pages = []
    for i, p in enumerate(doc):
        if limit and i >= limit: break
        zoom = width / p.rect.width
        pix = p.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        fn = f"p{i + 1:02d}.jpg"
        im.save(os.path.join(d, fn), "JPEG", quality=74, optimize=True, progressive=True)
        txt = re.sub(r"\s+", " ", p.get_text()).strip()
        pages.append({"img": f"assets/img/pages/{slug}/{fn}", "w": pix.width, "h": pix.height, "text": txt})
    return pages


if __name__ == "__main__":
    for f in sorted(os.listdir(SRC)):
        slug = f[:-4]
        doc = fitz.open(os.path.join(SRC, f))
        rec = {"slug": slug, "pages_n": doc.page_count, "bytes": os.path.getsize(os.path.join(SRC, f))}
        if slug in DESIGNED:
            rec["kind"] = "pages"; rec["pages"] = page_images(slug, doc)
        else:
            rec["kind"] = "text"; rec["html"] = text_doc(slug, doc)
        json.dump(rec, open(os.path.join(OUT, slug + ".json"), "w", encoding="utf-8"), ensure_ascii=False)
        print(slug, rec["kind"], doc.page_count, "pages", len(rec.get("html", "")) or len(rec.get("pages", [])))
