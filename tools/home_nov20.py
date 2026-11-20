"""One-off (20 Nov 2026): Home follows the official iimb.ac.in homepage order — Programmes, News, Upcoming events,
Ideas in Focus, People and Ideas, Student Achievements, campus facilities — and gains the Student Achievements and the
Sports / Computing Facilities sections (official text, photographs and links, read 20 Nov 2026)."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, "src", "pages", "index.html")
s = open(p, encoding="utf-8").read()

def block(cls):
    i = s.index(f'<section class="section {cls}"')
    j = s.index("</section>", i) + len("</section>")
    # a section may contain nested sections? (not on Home) — keep simple and assert
    assert s.count("<section", i, j) == 1, cls
    return i, j

order_from = ["essay", "people", "calendar", "newsroom"]
spans = {c: block(c) for c in order_from}
start = min(a for a, _ in spans.values()); end = max(b for _, b in spans.values())
text = {c: s[a:b] for c, (a, b) in spans.items()}

ACH = """<section class="section achievements" id="achievements" aria-labelledby="ach-h">
  <div class="wrap">
    <div class="cal-head">
      <h2 class="h1" id="ach-h" data-split>Student Achievements</h2>
      <a class="arrow-link" href="https://www.iimb.ac.in/student-achievement"><span>View all achievements</span><svg class="ico"><use href="#i-arrow-up"/></svg></a>
    </div>
    <ul class="ach-grid" data-stagger>
      <li class="ach"><a class="ach-a" href="https://www.iimb.ac.in/phd-joel-win-best-paper-award-icfmcf-2026">
        <span class="ach-img"><img src="assets/img/home/ach-joel.jpg" width="400" height="250" alt="M. Joel Christopher, PhD scholar at IIM Bangalore" loading="lazy"></span>
        <p class="ach-meta"><span class="ach-tag">Doctoral Programme</span><span>9 July 2026</span></p>
        <h3 class="ach-t"><span>PhD scholar M. Joel Christopher and IIMB faculty win Best Paper Award at ICFMCF 2026</span></h3>
        <p class="ach-d">Award-winning research examines how political alignment influences corporate lending and credit allocation in India.</p>
        <span class="ach-go">Read on iimb.ac.in<svg class="ico"><use href="#i-arrow-up"/></svg></span></a></li>
      <li class="ach"><a class="ach-a" href="https://www.iimb.ac.in/madhurya-pgppm-student-selected-unog">
        <span class="ach-img"><img src="assets/img/home/ach-madhurya.jpg" width="400" height="250" alt="Madhurya Tarafder, PGPPM student" loading="lazy"></span>
        <p class="ach-meta"><span class="ach-tag">PGPPM</span><span>7 July 2026</span></p>
        <h3 class="ach-t"><span>PGPPM student selected for 64th UN Graduate Study Programme in Geneva</span></h3>
        <p class="ach-d">Madhurya Tarafder joins 57 graduate students from around the world for the United Nations’ flagship programme on AI, emerging technologies and global policy.</p>
        <span class="ach-go">Read on iimb.ac.in<svg class="ico"><use href="#i-arrow-up"/></svg></span></a></li>
      <li class="ach"><a class="ach-a" href="https://www.iimb.ac.in/node/9860">
        <span class="ach-img"><img src="assets/img/home/ach-indu.jpg" width="400" height="250" alt="Indu Poornima, doctoral scholar at IIM Bangalore" loading="lazy"></span>
        <p class="ach-meta"><span class="ach-tag">Doctoral Programme</span><span>22 June 2026</span></p>
        <h3 class="ach-t"><span>IIMB doctoral scholar Indu Poornima awarded Fulbright-Nehru Doctoral Fellowship 2026-27</span></h3>
        <p class="ach-d">Fellowship to support continuation of dissertation research at Saxena Center for Contemporary South Asia, Brown University.</p>
        <span class="ach-go">Read on iimb.ac.in<svg class="ico"><use href="#i-arrow-up"/></svg></span></a></li>
    </ul>
    <p class="src">Student Achievements as featured on the <a class="ulink" href="https://www.iimb.ac.in/">iimb.ac.in homepage</a> (checked 20 November 2026).</p>
  </div>
</section>

<section class="section facilities" id="facilities" aria-labelledby="fac-h">
  <div class="wrap">
    <div class="cal-head">
      <h2 class="h1" id="fac-h" data-split>Campus facilities</h2>
      <a class="arrow-link" href="campus.html"><span>Campus and student life</span><svg class="ico"><use href="#i-arrow"/></svg></a>
    </div>
    <div class="fac-grid" data-stagger>
      <figure class="facility fac-sports">
        <img src="assets/img/home/sports.jpg" width="1920" height="1000" alt="Students playing sport on the IIM Bangalore campus" loading="lazy">
        <figcaption>
          <h3>Sports Facilities</h3>
          <p>With a strong focus on the overall development of the student’s personality, IIMB has robust sporting infrastructure. This includes facilities for soccer, cricket, tennis, basketball, volleyball, throw ball, badminton, indoor games etc.</p>
          <a href="https://www.iimb.ac.in/about-institute/life-iimb/student-life">Read more<svg class="ico"><use href="#i-arrow-up"/></svg></a>
        </figcaption>
      </figure>
      <figure class="facility fac-computing">
        <img src="assets/img/home/computing.jpg" width="1300" height="950" alt="A student working at a computer at IIM Bangalore" loading="lazy">
        <figcaption>
          <h3>Computing Facilities</h3>
          <p>IIMB boasts state-of-the-art technology infrastructure, equipped with the latest computers and devices that are continuously updated to maintain cutting-edge standards.</p>
          <a href="https://www.iimb.ac.in/about-institute/life-iimb">Read more<svg class="ico"><use href="#i-arrow-up"/></svg></a>
        </figcaption>
      </figure>
    </div>
    <p class="src">Text and photographs from the facilities section of the <a class="ulink" href="https://www.iimb.ac.in/">iimb.ac.in homepage</a> (checked 20 November 2026).</p>
  </div>
</section>"""

new = "\n\n".join([text["newsroom"], text["calendar"], text["essay"], text["people"], ACH])
s = s[:start] + new + s[end:]
open(p, "w", encoding="utf-8", newline="\n").write(s)
print("home reordered: programmes, news, events, ideas in focus, people and ideas, achievements, facilities")
