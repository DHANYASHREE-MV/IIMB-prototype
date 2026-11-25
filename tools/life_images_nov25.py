"""Campus Life images (25 Nov 2026): the sharpest official photographs, prepared for the home Campus facilities
section and the redesigned Campus Life page.

Sources are official IIMB pages: the Photo Gallery (full-resolution originals, 4,000 to 9,000 px wide), Life @IIMB,
Student Life and Activities, the Programmes page and the library site. Nothing is upscaled: a photograph is saved at
up to three widths (800, 1600, 2400) but never wider than its original, with a light unsharp mask after resizing.
Writes assets/img/life/<key>-<w>.jpg and data/life-photos.js (merged into IIMB.photos).

Usage: python tools/life_images_nov25.py
"""
import json
import os

from PIL import Image, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "research", "scrape-nov21", "imgcache")
LIFE = os.path.join(ROOT, "research", "scrape-nov25", "img")
OUT = os.path.join(ROOT, "assets", "img", "life")

GAL = ("IIM Bangalore, Photo Gallery", "https://www.iimb.ac.in/node/9855")
SL = ("IIM Bangalore, Student Life and Activities", "https://www.iimb.ac.in/about-institute/life-iimb/student-life")
LI = ("IIM Bangalore, Life @IIMB", "https://www.iimb.ac.in/about-institute/life-iimb")
PR = ("IIM Bangalore, Programmes", "https://www.iimb.ac.in/programmes")
LB = ("IIMB Library", "https://library.iimb.ac.in/library")
AD = ("IIM Bangalore, EPGP admissions", "https://www.iimb.ac.in/epgp-admissions")

# key: (file, folder, credit, alt, caption)
PHOTOS = {
    "gal-courtyard": ("01e53e21f6", CACHE, GAL, "Students cross a sunlit courtyard between stone blocks hung with creepers, the lawns and trees beyond.", "A courtyard in the academic block"),
    "gal-pergola": ("85ccdf34de", CACHE, GAL, "A long stone corridor under an open pergola, its edges thick with green planting.", "A pergola corridor"),
    "gal-stair": ("dcd9336202", CACHE, GAL, "A bright concrete hall with stairs and walkways, red lattice screens set into the walls.", "Inside the new academic block"),
    "gal-canopy": ("eb5f66baa1", CACHE, GAL, "Trees in full orange flower over the stone buildings and gardens, under a blue sky.", "The campus in flower"),
    "gal-block": ("e5c3f8974d", CACHE, GAL, "A low stone building with the IIMB sun symbol on its tower, a wide paved forecourt in front.", "A stone block with the IIMB symbol"),
    "gal-green": ("c900f5d6e4", CACHE, GAL, "Stone pergola frames covered in creepers stand over a garden path.", "Green walls of the pergola"),
    "gal-lawn": ("984b256282", CACHE, GAL, "A flagstone path between beds of marigolds leads across a lawn to the long stone main building, palms on either side.", "The main lawn"),
    "gal-walk": ("6ba163447d", CACHE, GAL, "Three students walk out of a shaded stone corridor under a large tree.", "Between classes"),
    "gal-tree": ("455e6cbfc5", CACHE, GAL, "A great tree grows through a stone corridor, its branches spreading over the walkway.", "A tree inside the corridor"),
    "ug-walk": ("bcfc4f3ab2", CACHE, PR, "A group of students walk together along a tree-lined road on the campus.", "Students on the campus road"),
    "ug-steps": ("9c1fba48d3", CACHE, PR, "Students sit and talk on wide stone steps with their laptops and books.", "On the steps"),
    "lib-floor": ("cadfe620d5", CACHE, LB, "The library seen from a gallery: long rows of shelves, reading tables and coloured seats under a skylight.", "The library"),
    "aerial-top": ("69355077d1", CACHE, AD, "The IIMB campus from above: low stone blocks and courtyards in a dense green canopy.", "The campus from the air"),
    "life-basketball": ("8B8A7613_copy.jpg", LIFE, LI, "Players leap for a rebound on an outdoor basketball court ringed by spectators and trees.", "Basketball on the outdoor court"),
    "life-hockey": ("4U4A9437_1.png", LIFE, LI, "Students in team jerseys play field hockey on a dusty pitch.", "Field hockey"),
    "life-dhwani": ("IIMB-Republic_Day-Dhwani_2.jpg", LIFE, LI, "Student musicians with guitars and a keyboard perform on stage.", "Dhwani, the music club, on Republic Day"),
    "life-sangharsh": ("Manasi_Joshi_3.jpg", LIFE, LI, "Two speakers in conversation on the stage of Sangharsh ’24, the inter-IIM sports meet hosted by IIMB students.", "Sangharsh ’24, hosted by IIMB students"),
    "life-theatre": ("image_75.png", LIFE, LI, "Students perform a play on an open-air stage at night.", "Theatre in the open air"),
    "life-audit": ("image_70.png", LIFE, LI, "A packed tiered auditorium faces a speaker on stage.", "The auditorium"),
    "life-art": ("image_58.png", LIFE, SL, "A student pins drawings and prints to a crowded wall of artwork.", "Art on the walls"),
    "life-room": ("image_60.png", LIFE, SL, "A student at the desk of a furnished hostel room with a bed, shelves and a window.", "A student room"),
    "life-hostel": ("image_61.png", LIFE, SL, "A newer stone-and-concrete student residence with balconies.", "Student accommodation"),
    "life-dining": ("image_62.png", LIFE, SL, "Students and families share a meal at long tables in the dining hall.", "The dining hall"),
    "life-dosa": ("image_63.png", LIFE, SL, "A crisp dosa with chutneys and sambar on a steel plate.", "From the cafeteria"),
    "life-feast": ("image_65.png", LIFE, SL, "Students eat at a long table laid with banana leaves at an evening dinner.", "An evening dinner"),
    "life-serve": ("image_66.png", LIFE, SL, "Students help themselves at an outdoor food counter under string lights.", "Food counters at night"),
    "life-cafe": ("image_67.png", LIFE, SL, "Three students laugh at an outdoor cafe table.", "At the cafe"),
    "life-lamp": ("image_84.png", LIFE, SL, "Guests light a ceremonial lamp to open a cultural evening.", "Opening an annual event"),
    "life-dance": ("image_85.png", LIFE, SL, "Dancers in bright costumes perform under stage lights.", "Dance at an annual event"),
    "life-cohort": ("image_86.png", LIFE, SL, "Students and guests in formal dress pose in a hall after an event.", "After an annual event"),
    "life-music": ("image_87.png", LIFE, SL, "Students gather round a keyboard in the music room.", "The music room"),
}


def save(key, im, w, q):
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im = im.filter(ImageFilter.UnsharpMask(radius=0.8, percent=55, threshold=2))
    fn = f"{key}-{im.width}.jpg"
    im.save(os.path.join(OUT, fn), "JPEG", quality=q, optimize=True, progressive=True, subsampling="4:2:0" if im.width > 1200 else "4:4:4")
    return im.width, f"assets/img/life/{fn}", im.height


def main():
    os.makedirs(OUT, exist_ok=True)
    out = {}
    for key, (f, folder, (credit, source), alt, caption) in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(folder, f))).convert("RGB")
        cap = min(im.width, 2400, round(2400 * im.width / im.height))  # long edge at most 2400 px
        widths = [w for w in (800, 1600, 2400) if w < cap] + [cap]
        src, W, H = {}, 0, 0
        for w in sorted(set(widths)):
            ww, path, hh = save(key, im, w, 76 if w > 1700 else 82)
            src[str(ww)] = path
            if ww >= W:
                W, H = ww, hh
        out[key] = {"src": src, "w": W, "h": H, "alt": alt, "caption": caption, "credit": credit, "source": source}
        print(f"{key:16} {im.width}x{im.height} -> {', '.join(src)}")
    js = "/* Generated by tools/life_images_nov25.py from official IIMB photographs (25 Nov 2026). Do not edit by hand. */\n"
    js += "window.IIMB = window.IIMB || {};\nObject.assign(IIMB.photos = IIMB.photos || {}, " + json.dumps(out, ensure_ascii=False, indent=0) + ");\n"
    open(os.path.join(ROOT, "data", "life-photos.js"), "w", encoding="utf-8", newline="\n").write(js)


if __name__ == "__main__":
    main()
