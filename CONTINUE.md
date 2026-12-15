# Continue here (v3 redesign, paused 24 Oct 2026)

Work in progress on the IIMB meeting-minutes changes ("IIMB Website Redesigning.docx" in Downloads) plus the user's 9 chat requests. The user said: use `/impeccable animate` to the fullest, keep animations at least as good, translate EVERYTHING into Hindi, follow the Color Guide, use the logos and UG photos.

Run: preview config "iimb-journal" in D:\.claude\launch.json (port 8767), or `python tools/serve.py`. Build: `python tools/build_pages.py` (also concatenates src/css/*.css into assets/css/pages.css). Checks: `node tools/check.mjs`, `node tools/audit.mjs <outDir> 1440 <pages>` (scroll-stop screenshots + text-overlap scan; collapsed FAQ answers and Eczar-era glyph boxes give false positives), `python tools/css_collisions.py`.

## Done so far
- PRODUCT.md Brand Commitments rewritten (Color Guide #A92D2D red / #631111 maroon / #E8E3DB cream, sans-serif only, official logos, continuous video, Hindi, v2 programmes layout, natural-colour photos).
- Assets: official logos in assets/brand (iimb-logo-official-480/960, iimb-logo-white-480/960, monogram white/colour, favicon-official). UG photos assets/img/ug-students-1..5-{800,1600}.jpg (registered in data/journal.js photos). QS badge, EQUIS, GNAM pngs in assets/img. Anek Devanagari font. Source zips extracted to research/incoming/.
- tools/migrate_v3.py ran: tokens (burgundy var = #631111, red = #A92D2D, cream = #E8E3DB, blush/gold remapped to cream), Gloock/Eczar removed (all fonts Anek), display weight 650, on-dark/on-burgundy/on-blush classes stripped from templates/scripts.
- core.js: white/cream section alternation (J.alternate, `data-keep-bg` opts out), Hindi engine (J.lang, J.t, J.translate DOM walker + MutationObserver, Hindi dates, lang toggle `[data-lang-toggle]` reloads), J.countUp from 1 (years too, fast), faster/earlier reveals (top 96%, 0.9s lines), J.bgFilm continuous with no controls, shared J.progCard + J.carousel.
- Chrome (tools/chrome_template.txt via tools/chrome_v3.py into build_pages.py): maroon utility row (links, हिन्दी toggle, Admissions), white header with exact official logo, nav About first, contents menu with white logo, footer = original iimb.ac.in sections + 6 social links + copyright row; dictionary loader `data/i18n-hi.js` written via document.write only when lang=hi. CSS in assets/css/journal.css (sections from tools/css_chrome_v3.css, tools/css_footer_v3.css), natural-colour `.duo`, `.bg-white/.bg-cream`, `html.lang-hi` typography.
- data/journal.js: sections reordered (About first), homeRank (QS 2026 "Global 52", only one of two Indian B-schools, source liveHome), advantage stats (1500+ students, 150+ faculty, 5300+ EEP participants, 46800+ EEP days) from live iimb.ac.in (checked 24 Oct).
- Home rebuilt (src/pages/index.html, home.js, src/css/00-home.css): no "In this issue" panel, no chair quote, no marquee; brief text full (line reveal), facts count up; new Rankings section; v2 programme carousel; news filtered to Rankings/Research/Programmes/Partnerships/Centres/Institution; events as red date blocks. Verified in screenshots.
- Programmes rebuilt on v2 layout (src/pages/programmes.html, programmes.js, src/css/programmes-v2.css + old programmes.css): hero + jump list, carousel, at-a-glance count-ups, numbered degree grid (red fill hover, outline numerals), 4 admission steps with drawing line, exec ed, finder+compare kept, UG & certificate list, calendar, FAQ accordion (verified answers), official links. Verified in screenshots (adm-dot fix applied, not re-shot).
- About restructured to original order (tools/about_v3.py): Overview hero, Vision/Mission/Values, Milestones, Architecture, Sun symbol (swatches now Color Guide), NEW Sustainability Report, NEW Accreditation & Rankings, Board (chair + director + deans + board list), NEW IIM Act and Rules, NEW Organisational Structure, International Advisory Committee.

## Status, 24 Oct 2026 (later)
All requested non-Hindi changes are done and verified: light-background colour fixes on every page (tools/light_v3.py), new About sections styled, library film plays continuously (reduced-motion visitors get the poster + play control), UG photos in the campus photo essay, credits page text matches the Color Guide. check.mjs 106/106; audit at 1440 clean apart from known collapsed-FAQ false positives.

## Hindi (paused by the user; resume only when asked)
- Engine: core.js translates text nodes + attributes; exact match, then number templates ("{n} items"), then pattern rules (research/i18n/rx.json), then " · ", " — ", ": " parts. Paper titles/citations carry data-no-i18n and stay English.
- Strings: node tools/i18n_extract.mjs (crawls ~198 pages) -> python tools/i18n_batches.py split -> research/i18n/todo/b000..b044.json ({id: English}).
- Done: research/i18n/done/b000..b010.json + extra.json. Remaining: b011..b044 (mostly long news/event paragraphs and faculty bios). Skip "Name — Faculty — IIM Bangalore" titles, author lists and photo-caption lines (handled by part fallback).
- Build: python tools/i18n_batches.py build -> data/i18n-hi.js. Test: node tools/hi_test.mjs.
- Note: re-running split renumbers ids; only re-split if the content changes, and remap done files if so.

## Still open (optional)
Impeccable finish reviewer + documenter (DESIGN.md), mobile pass, README update.

## Mobile fixes (24 Oct 2026)
- Server now listens on all interfaces (tools/serve.py); phones on the same Wi-Fi use http://<PC LAN IP>:8767/ (printed at start). Windows Firewall may ask to allow Python on private networks.
- All scripts are `defer` (build_pages.py); core boots on DOMContentLoaded. Cold load under phone CPU x4 + 20 Mbps went from ~22 s blank to ~3 s.
- English pages use assets/fonts/anek-devanagari-mini.woff2 (106 KB subset of the motto/हिन्दी glyphs; rebuild with fontTools if new Devanagari text is added: chars in research/deva-mini-chars.txt). Hindi mode uses the full font ("Anek Devanagari Full").
- alternate() uses checkVisibility() instead of offsetHeight (no forced layout).
- Phone test tools: tools/mobile_probe.mjs, mobile_time.mjs, mobile_tap.mjs, mobile_prof.mjs. Note: the first navigation in a fresh headless Edge takes ~4 s; wait longer on the first page.

## Second minutes (26 Oct 2026) — done
- Type: Playfair Display headings, Inter body (assets/fonts, journal.css tokens; --f-serif now = Inter). Lining figures site-wide.
- data/programme-detail.js (loaded on every page): IIMB.progDetail for all 11 programmes (overview, chair message, class profile tables, curriculum by term, global exposure, placements, fees/aid/scholarships, eligibility, dates, FAQ), IIMB.rankCards (11 published rankings, programme-tagged), new sources. Scraped from iimb.ac.in / ug. / eep. on 26 Oct (research/scrape-oct26). BBA DBE site was down; its facts come from the official DBE PDF/FAQ via search (sources dbeAdm, dbeFaq).
- core.js: J.rankCard / J.rankGrid / J.ranksFor, J.tiles, J.genderSplit, J.bars, J.gmatRange, J.series (charts grow on reveal via [data-bars]), J.hangIndex (corner "On this page" index; options label/start/after). Don't name helpers J.split (that is the text line splitter).
- programme.html/js rebuilt as full pages; Programmes: rankings band, corner index, degree cards with photos, underline + zoom hover (no red fill), timeline labels hang from dots, section anchor renamed #finder -> #track (the search overlay owns #finder).
- About: opening figures, Act and Rules as dated document line (6 docs incl. Rules Amendment 2022 and Regulations), IAC cards with full designations, rank cards, corner index. Home: rank cards.
- High-res photos: tools/photos_oct26.py -> assets/img/hr-*.jpg (registered at the end of data/photos.js).
- check.mjs 106/106. Hindi dictionary not updated for the new text (still paused).

## Second pass, 26 Oct 2026 (user feedback)
- No outlined lettering anywhere (prog-code solid cream, dg-n plain, iac monogram removed).
- Rankings: J.rankLedger (standings list + featured QS result; rows slide in, rules draw, figures count). J.rankGrid is an alias.
- Home brief: J.inkReveal (scroll-scrubbed word ink, completes before the next section).
- Programme strip (Home + Programmes): pinned and moved sideways by the scroll on >=1000px wide and >=700px tall (same motion as About milestones), progress line + count, cards come into focus; swipe rail on small screens. Entrance clears its transforms so hover zoom works; underline on name and "Explore programme".
- Removed eyebrows/kickers and 01/02 section numbers on programme pages (craft floor); no thick side borders.
- About Act line fills on scroll and documents light up; degree photos wipe in; programme hero code/photo part on scroll.
- serve.py sends Cache-Control: no-cache; cdp.mjs uses a fresh profile per launch.

## Third pass, 26 Oct 2026
- Home: "Work with IIMB" section removed.
- About + every programme page: IIMB's official rankings graphic (assets/img/accreditation-rankings-2025.jpg, from the About page).
- Programme pages follow the official page order: overview (+ highlights / Why EPGP / We seek), chairperson, batch profile, accreditation and rankings (graphic + rows + EQUIS/GNAM), in the news, student achievements, videos and testimonials (official YouTube films, titles via oEmbed, thumbnails in assets/img/yt), placements, then sub-pages (admission, programme structure, exchange/immersion, fees and aid), FAQs, disability policy (PGP/PGPBA), apply. Data: IIMB.progMedia (tools/progmedia_oct26.py from research/scrape-oct26/news_by_prog.json + videos_by_prog.json).
- Class profile charts: J.ring (composition, sweeps in) and J.columns (experience/age); tiles kept.
- Programmes finder rows redesigned (photo, code + level, name, degree, facts, Compare/Details with underline).

## Fourth pass, 28 Oct 2026 (review list + screenshots in Downloads/new_changes.zip)
- Rankings everywhere = the official graphic only: J.rankFigure() + J.rankFigIn() (core.js). Home and Programmes ledgers replaced; About's repeated ledger removed; programme pages show graphic + EQUIS/GNAM.
- "On this page" index (.hang) now bottom-RIGHT.
- Home: event date in its own fixed box (.ci-date); news = four equal cards (4 / 2 / 1 columns, "Read the story"); footer quick links one per line.
- Programme pages: hero photo credit overlays the photo (no cream bar); section headings and their line stacked; paragraphs share one measure (46rem).
- Chairperson section on EVERY programme page (.pdc): large portrait (assets/img/faculty-hr/*.jpg, 500px originals), message if the programme page publishes one, else the chair's official profile opening. BSc DS/Econ (no chair listed) show Mukta Kulkarni as Officiating Dean, UG Programmes (role verified on her official profile 28 Oct, added to data/faculty.js).
- Student testimonials (the missing "reviews"): IIMB.progVoices in data/programme-detail.js (tools/testimonials_oct28.py -> tools/voices_oct28.py from research/scrape-oct28/*.html). PGP 15 written + 16 video, PGPBA 3 video, PGPEM 11 + 9, PGPPM 8, NSR 8. Photos in assets/img/voices. Tabs "In writing / On video", quotes clamp with Read more. Named testimonial films moved out of "Videos".
- Programme-to-programme nav: hero line "All programmes · Next: X", and a pager section (#more-progs) with previous / All programmes / next + a rail of all 11 codes.
- Faculty directory: role line + red rule only when "Chairpersons and heads" is ticked; LEAD regex = chairperson|dean|officiating dean|director|head (honorary "Research Chair" excluded) -> 34 people.
- Faculty profiles: no drop cap; paragraph centred on its own measure, side boxes in a row below. The 18 profiles with no text were filled from official profiles (tools/bios_oct28.py): 1 Summary, 14 Research/Teaching tab prose verbatim, 3 (Jayadev, Pallathitta, Sarasvathy) list only publications -> plain line from title/area/roles/education, labelled as such. Backup: research/scrape-oct28/faculty.js.bak.
- New CSS lives in src/css/zz-oct28.css (loads last). Tools: grab_html.mjs (full rendered HTML), shots.mjs (many screenshots, one browser), media_probe.mjs (every programme page: broken images, films, quotes, chair, pager).
- check.mjs 106/106; media_probe: all images load on all 11 programme pages. Audit flags left are the known clamp/FAQ false positives (now also .vx-q clamped quotes).

## 25 Nov 2026 — redesign change list (home events/facilities, header, programmes, profiles, Campus Life)
- Home events: every category now uses the seminar style (red outlined tag); news.html events all render as `ev ev-seminar` (kind kept in data-kind for filters).
- Home Campus facilities: Computing removed; now an index (Library, Auditorium, Sports, Accommodation, Cafeteria, Music Room) driving one large photo (tabs, hover/keys, auto-advance 6 s in view). Data: IIMB.facilitiesHome in data/life.js; script fxSetup() in home.js; CSS .fx-* in src/css/zz-nov25.css.
- Header: "News & Events" removed from NAV in tools/build_pages.py (news.html still reachable from Home and the MENU overlay).
- Programmes: "Programme highlights" carousel removed. Four steps are per programme (tabs: PGP, PGPBA, EPGP, PGPEM, PGPPM, PhD, BSc (Hons), NSR Pre-doc; ?route=<id> preselects) from data/prog-steps.js (IIMB.progSteps, written from each 2027 admission procedure). Finder rows show the official programme line + eligibility (IIMB.progOfficial, from iimb.ac.in/programmes) and a "Programme details" disclosure (duration, degree granted, cohort, fee, contact, curriculum, how admission works, links).
- Faculty profiles: Research themes, For journalists, Selected publications and the Previous/Next pager removed (person.html/person.js). Side column hides when the person has no centre.
- Campus Life rebuilt (campus.html/campus.js/campus.css): full-bleed photo opening, statement + figures, sticky chapter bar with scroll-spy, 7 chapters (sticky text + photo mosaic, lightbox), library film full width growing from an inset (pause button), Places rail of official Photo Gallery originals, films, students in the news, Support and wellbeing rows (in-site policy pages), green-campus band. Content in data/life.js.
- Sharper photos: tools/life_images_nov25.py makes assets/img/life/* from official originals (Photo Gallery 4–9k px; Life @IIMB/Student Life ~800 px PNGs, downloaded to research/scrape-nov25/img) at 800/1600/2400 px, never upscaled, unsharp mask; writes data/life-photos.js. Small originals are placed only in small slots.
- New data files are in ALL_DATA: life-photos, life, prog-steps.

## 21 Nov 2026 — every menu page rebuilt in-site + a real Admissions section
- User: "all admissions pages lead to official iimb, i want a redesigned one… even all the regulations etc, scrape
  everything… fully functioning website", and the Admissions tab must open its own page.
- admissions.html (src/pages/admissions.html, assets/js/pages/admissions.js, data/admissions.js): Admissions 2027 hub —
  programme cards (official duration/eligibility/"Admissions open"), IIMB Test, four steps, calendar, FAQ, apply.
  Nav "Admissions", the utility button and the menu's view-all go here. Programmes page reuses its steps/FAQ data.
- page.html?id=<slug> (src/pages/page.html, assets/js/pages/page.js, src/css/zz-nov21.css): one template renders 565
  rebuilt official pages: all 79 menu links (depth 1) + 486 official pages/PDFs linked from inside them (depth 2).
  Kinds: html (tabs, accordions, card rows, gallery + viewer, films, tables), doc (PDF as structured text with
  numbered clauses and "Find in this document"; e.g. IIMB Regulations = English half of the Gazette), pages
  (designed PDFs / the Faculty Profile Book flipbook as a page reader + text version).
  The page's data file is loaded before boot by an inline document.write loader (version = hash of pages-index.js).
- Pipeline: tools/pages_list_nov21.py (targets.json) -> grab_html.mjs (depth 1) + tools/fetch_depth2_nov21.py
  (depth 2, plain HTTP; EEP needs the browser) -> tools/pdfs_nov21.py (menu PDFs) -> tools/prefetch_img_nov21.py ->
  tools/pages_nov21.py (writes data/pages/*.js, data/pages-index.js, data/pages-urls.js, assets/img/pages/x/*).
  Content selectors per site in tools/official_main.py. iimb.ac.in refuses hotlinked images, so images are local
  (resized 820px / 520px cards; library pages keep 12 covers). Raw caches are gitignored.
- data/pages-urls.js + J.internalize (core.js) rewrite any official link that has an in-site page, site-wide (source
  lines, credits and "Download the official PDF" keep the official address). build_pages.py does the same for the
  chrome (footer). Third-level official links (≈1,200, mostly news/library) stay external, marked ↗.
- programme.js: CTAs and the Admissions bar go to the programme's in-site admissions page (J.admPage).
- Checks: node tools/check.mjs (107/107), node tools/pages_check.mjs [n] (static links/images over all 565 + render of
  all menu pages and n second-level pages).

## 20 Nov 2026 — official menus, Home sections, Faculty cover/overview/accomplishments
- Project moved to D:\06_CSITM_IIMB\Website_Prototypes\iimb-journal (D:\.claude\launch.json updated).
- Main-menu dropdowns after the official iimb.ac.in mega menu: tools/menus.py (single source) rendered by tools/build_pages.py
  (page_link/dropdown); behaviour in core.js setupDropdowns (hover with delay, chevron button, Esc, focus-out; Programmes
  flyout shows a programme's official sub-pages). Mobile Menu overlay copies the same links under a toggle per section.
  New top-level "Admissions" (separate from Programmes, as on iimb.ac.in); IIMB.sections gained "admissions".
  Desktop menu shows from 1360px (nine items); 1240–1359 uses the Menu overlay. Styles: src/css/zz-nov20.css.
- Programme pages: "Programme details" vs "Admissions" bar (.pd-pages), links read from the Programmes menu panel.
- Home order now follows iimb.ac.in: Programmes, News, Upcoming events, Ideas in Focus, People and Ideas, Student
  Achievements (3 official items), Campus facilities (Sports, Computing; official text/photos). tools/home_nov20.py.
- Faculty page: official cover photo (assets/img/home/faculty-cover.jpg), official Overview text, Institute Heads and
  faculty resources (tools/faculty_nov20.py); ids #overview #areas #directory; ?area= links scroll to the list.
- Every faculty profile: "Achievements and Accomplishments" tabs from the official profile (data/accomplishments.js,
  426 KB, loaded on person.html only; tools/accomplishments_nov20.py from research/scrape-nov20/fac/*.html).
- EPGP apply link fixed to /epgp-admissions.
- Tools: grab_html.mjs, dd_probe.mjs (menus + header fit per width), nav_links_check.mjs (all menu links; EXTERNAL=1 opens
  official ones). check.mjs 107/107 (contents check now 10 sections + sub-links; portraits check scrolls first).

## 26 Nov 2026 — nav fix, About dropdown, Campus Life rebuilt on the first design (NOT pushed yet)
- Nav was hidden 1240–1359px (user's laptop at 125% zoom ≈1280px). Now shown from 1100px (src/css/zz-nov26.css). Measured 1100–1920: fits.
- About dropdown redesigned (tools/menus.py ABOUT 4-tuples, tools/build_pages.py dropdown() "dd-rich", core.js show/toc): 5 rows (About IIMB, Library, Life @IIMB, Sustainability, Internationalization) + side panel with photo and all sub-pages; mobile Menu lists every About page.
- Campus Life: old design restored (hero columns, facts, photo essay, places, films, stories, festivals+green) and built on: "Find your place" explorer (7 tabs), full-width library film + pause, support rows, lightbox, sharper photos. Backup of the 25 Nov version: scratchpad n26/bak.
- Tests (26 Nov): check.mjs 107/107; nav_links_check 0 problems; pages_check all good (121 pages); page scan 1440 + 390: no errors, overflow or broken images; header checked at 1280.
- Next: push when the user says "push".

## 27 Nov 2026 — Campus Life laid out after Stanford's "Life on the Farm" (IIMB's request)
Files: src/pages/campus.html, assets/js/pages/campus.js, src/css/campus.css (all rewritten).
Order (Stanford's structure, this site's type/colour/motion): split hero (first design's photo columns + burgundy title
panel, pill CTA) · dark "We are IIMB" figures band (counting cards) · "A campus alive" (sticky heading + photo | statement,
official pull quote, student news cards) · "Meet our community" (4 official films) · library film full width, pause pill
at the corner · "The Student Experience" (centred head, jump chips, wide photo, 7 sections with sticky title + pill link |
text, points, 1 big + 2 small photos; ids clubs/sport/arts/fests/living/food/learn keep old hash links) · burgundy
mosaic (12 photos, always visible, zoom-settle on scroll) · festival feature (Unmaad photo + overlapping card) ·
"Resources to help you thrive" (support cards with arched photos) · green campus full-bleed close. Lightbox on every photo.
Removed vs 26 Nov: the tab explorer, the drag-rail essay, the separate Places grid (content folded into the sections).
Tests (fresh server): check.mjs 107/107, nav_links 0 problems, pages_check all good, errs.mjs 1440+390 clean.
Note: python serve.py slows down after long runs — restart it before tests, run tests one at a time.
Next: push when the user says "push".
- 27 Nov (later): user flagged wasted space (empty left column beside tall sections). Sections now: title | text on one row,
  then the 3 photos across the full width (7fr big + 2 stacked; even sections mirrored; row height clamp(340px,30vw,540px)).
  Sticky fix: .cm-alive-l needed align-self:start. Tighter padding on this page's sections. check.mjs 107/107. Not pushed yet.

## 29 Nov 2026 — Campus Life redesigned again: "Life, beyond the classroom" (Dhanya's request, after Stanford/Harvard)
Files: src/pages/campus.html, assets/js/pages/campus.js, src/css/campus.css (rewritten); data/life.js (+ day, ticker, events, board).
Order: full-screen official campus film hero with three floating photo stickers (follow the pointer, drift on scroll) + pause
pill · two-way ticker of campus life (speeds up with scroll) · "We are IIMB" figure cards that reveal a photo on hover ·
"A day at IIMB" — pinned sideways journey (9 stops, morning → night) with the IIMB sun crossing an arc and the band turning
from cream to near-black at night (phones: swipe row; labelled as an illustrative day from official photos) · "Find your
people" — 7 parts of life as a big list + sticky fanned-photo stage (phones: accordion; ids clubs/sport/arts/fests/living/
food/learn still work and open that part) · library film · festival band (maroon glow + string-light dots, Unmaad/Yamini/
Eximius list, drag rail of annual-event photos) · films + story slot · "A campus of stone and green" as a pinned-up
noticeboard of tilted prints (straighten on hover) · students in the news · support cards · green campus · cream closing
call (campus tour, programmes, admissions). Lightbox on every photo. No new facts; all text official or photo captions.
Unmaad (1228 px) is no longer stretched full width. Build needed `python -m pip install lxml` on this PC.
Tests: check.mjs 107/107, nav_links_check 0 problems; headless tours at 1440/1280/390: no errors, no sideways scroll,
no broken images; reduced motion: no Lenis, film paused, nothing hidden, no pinning.

## 29 Nov 2026 (later) — Research page redesigned as a research portal (Dhanya's request: "research focused design & layout")
Files: src/pages/research.html, assets/js/pages/research.js, src/css/research.css (rewritten; tabs/map/feature/chart rules kept,
.idx-tab* is shared with News and .map-head with Centres).
Order: graph-paper hero ("Knowledge for business, government and society." from the official R&P text) with a search box
that drives the index + quick searches, the latest working paper card with its IIMB author portraits, and figures (743 SSRN
papers, 109 faculty / 11 areas, 16 centres, upcoming research events) · "Five research themes" cards (papers/faculty/stories,
newest paper, keywords; derived note kept) · "New papers, and the people behind them" (3 newest WPs + matched IIMB faculty) ·
publication index with a sticky filter sidebar (type tabs, search, theme and year chips, clear) and citation rows with a
"Cite" button that copies a reference · trends (theme bars + papers per year) · research calendar (seminars, workshops,
conferences from IIMB.events; past ones marked "Held") · centres of excellence grid · research in the news · disciplines map
· "For researchers" (SSRN series, R&P Office, library databases, PhD, faculty, publications). "On this page" index added.
Tests: check.mjs 107/107; headless tours 1440/1280/390: no errors, no sideways scroll, no broken images. Not pushed.
- 29 Nov (later): Research page sections reworked on Dhanya's request: trends band now light (no black); research calendar
  is a month-by-month agenda with type filters (All / Seminars / Conferences / Workshops) and day-of-week date blocks;
  centres are a directory grouped by kind (centres of excellence / initiatives and labs / incubator) with a sticky maroon
  detail panel (about, focus, themes, link); "Where disciplines meet" is a three-column network (areas | themes | centres)
  with drawn SVG lines that light up on hover (phones: tap-to-highlight chips, no lines); "For researchers" is a red SSRN
  lead card (743) beside toolkit rows (Read / Find data / Collaborate / Train). check.mjs 107/107. Not pushed.

## 29 Nov 2026 (evening) — menus, faculty tabs, finder photos (Dhanya)
- Faculty profiles: the item counts after the Accomplishments tab names (Research 24, Teaching 1 …) removed (person.js).
- Main menu: About and Programmes now drawn like Faculty and Admissions — plain headed columns, no side panel
  (tools/build_pages.py FLAT_MENUS + dropdown_flat). About lists every page of each section (3 columns); Programmes lists
  the programmes in 4 columns (their sub-pages stay on each programme page). Programmes menu intro text updated.
- Programmes "Which path fits where you are": programme photos larger (320 px at 1440, 4:3; full width 16:10 on phones;
  from 1600 px sources). New dated pass src/css/zz-nov29.css.
- check.mjs 107/107. Not pushed.

## 30 Nov 2026 — Home page pass (Dhanya)
- Ideas in Focus: "Latest working papers" list removed (link "Research at IIMB" instead).
- People and Ideas: the faculty photo strip with "109 faculty, 11 areas" now sits at the top, before the spotlights.
- New "Insights from our Faculty" after People and Ideas: the three journal articles featured on the iimb.ac.in homepage
  (Levasseur, Bellamkonda, Yadav; data IIMB.insights in data/institute.js; portraits from IIMB.portraits; links to the
  official node pages; "View all" -> page.html?id=iimb-research).
- New "Our Priorities" before Campus facilities: the five themes from the iimb.ac.in homepage (text verbatim, IIMB.priorities),
  redesigned as opening panels on a maroon band (desktop: horizontal accordion; phones: stacked, one open). Official
  images; Nation Building downloaded to assets/img/home/priority-nation.jpg; Innovation uses a still of the official
  YouTube film (priority-innovation.jpg). The official carousel has no links; ours go to matching in-site pages.
- Campus facilities: numbers removed from the tabs; Sports now uses the official homepage photo (sport, 1600 px) and
  Music Room the official Dhwani photo (life-dhwani, 1000 px); the official site has no larger versions of the
  auditorium (782 px), cafeteria (1185 px) or room photos. "Explore campus life" button below the section.
- Closing band: "See campus life" button removed.
- Styles in src/css/zz-nov29.css. check.mjs 107/107. Pushed 30 Nov.

## 30 Nov 2026 — Home page, second pass (Dhanya)
- People and Ideas: "Find an expert" search removed. The faculty strip is now large 4:5 portrait cards (4 across on
  desktop, sized like Student Achievements) on a scrolling rail with prev/next arrows; name and area under each.
- Insights from our Faculty: redesigned as three Achievement-style cards (large portrait with name, journal, title,
  "By Prof.", Read on iimb.ac.in). Old .ins styles in zz-nov29.css are now unused (.in2-* replaces them).
- Campus facilities: every tab has an arrow (square box on desktop, red when selected) so the list reads as clickable.
- Styles in src/css/zz-nov30.css. Pushed 30 Nov.
- Later on 30 Nov: the faculty strip ("109 faculty, 11 areas") removed from the home page entirely (markup, script
  and its zz-nov30 styles). People and Ideas is now the heading plus the three spotlights. Pushed 30 Nov.

## 30 Nov 2026 — Footer icons and Campus Life support section (Dhanya)
- Footer social icons: on hover the icon went white on white (.site-footer a:hover overrode .social a:hover). The icon
  is now red on the white circle (assets/css/journal.css, line 295).
- Campus Life "Resources to help you thrive": the arched white cards (too close to IIM Ahmedabad's site) replaced by a
  white band with the heading and one large photograph on the left (sticky) and a list of the five resources on the
  right; pointing at a row swaps the photograph, underlines the row in red and fills its arrow box. On phones each row
  has a small square photo. Styles: .cs-* in src/css/campus.css; script in assets/js/pages/campus.js. Pushed 30 Nov.
- Later on 30 Nov: the list design for "Resources to help you thrive" looked too plain against the rest of the page, so it
  became five colour-block cards in the "We are IIMB" palette (burgundy, red, deep burgundy, black, red, with a faint dot
  pattern), each with a pinned, tilted print like the noticeboard that straightens and lifts on hover, and a round arrow
  that fills white. 5 across on desktop, 2 on tablets, 1 on phones (print beside the text). Pushed 30 Nov.
- Menus (30 Nov): every red column heading in the About, Programmes, Admissions and Faculty menus is .72rem
  (11.5 px) with .06em letter-spacing; columns use CSS subgrid so the headings and their rules sit on one line across a
  row even when one heading wraps ("Degree-Granting Programmes" at 1280 px). Rules at the end of zz-nov30.css. Not pushed.
- Faculty profiles (30 Nov): the academic area under the title is a plain label (.pp-area, cream with a red square),
  no longer a link to the directory, on every person page. Not pushed.
- 30 Nov: a shared redesign of page.html was started and REVERTED at Dhanya's request ("don't change anything existing
  design, only do changes wt i hv asked"): it would have restyled all 565 in-site pages. Any redesign of the 30
  dropdown sub-pages must be scoped to those pages only. Faculty area label + menu heading alignment pushed 30 Nov.
- 30 Nov: the 30 pages linked from the main menus redesigned, scoped to those pages only (page.js sets .pg30 when the
  page's link is in a header dropdown; every rule in src/css/zz-pg30.css starts with .pg30; other in-site pages keep the
  21 Nov design and side list). Maroon hero with dot texture and a framed, tilted photograph (page photo, programme
  photo, or an official campus photo per section); the page's sections as chips; one-column body on white;
  link-only paragraphs/lists as tiles with an arrow box; e-mail/phone lines as a contact card; official card lists as
  a photo grid (Areas) or tiles (Policies); PDFs as cards with a red PDF mark; gallery as prints; Chairperson's
  Message as a letter; admissions-* pages open with colour-block facts (data/admissions.js, progOfficial) and the four
  steps (progSteps) plus buttons; "More in <menu column>" cards with "You are here" replace the side list. Pushed 30 Nov.

- 30 Nov (later): Home "Our Priorities" no longer a maroon band: section joins the page's white/cream alternation
  (data-keep-bg removed), dark heading, neutral charcoal shade on the photo panels, a short red line as the only
  accent. Overrides at the end of zz-nov30.css. Pushed 2 Dec.
- 30 Nov (later): Research redesigned again (Dhanya: "creatively, refer some ivy league colleges"), after Stanford GSB
  Insights, HBS Working Knowledge and Columbia: research.html top half = magazine cover (lead research story, two more,
  latest working paper on ink), a sticky topic bar filtering one "Latest research" feed (working papers, journal
  articles incl. IIMB.insights, Research/Faculty/Centres news, interleaved), a figures strip on ink, the official
  Sai Yayavaram film, and "Research by theme" as an editorial index. Kept below: publication index, trends, calendar,
  centres, disciplines map, for researchers. Removed: old hero, theme cards, "New papers", the empty "Research in the
  news". theme.html/theme.js rebuilt (photo opening per theme from official campus photos, sticky theme bar, figures,
  featured paper, papers by year, portraits, centres + stories, other themes). page.js: the 3 research pages
  (iimb-research, iimb-research-working-papers, publications) get the .pg30 look with Research crumbs/nav and
  "More in Research" cards. Styles: src/css/zz-rx30.css. Calm palette (ink/cream/white, red as accent). Pushed 2 Dec.
- 2 Dec 2026: Home: "Ideas in Focus" and "People and Ideas" removed (markup in src/pages/index.html and their code in
  home.js). Sections now alternate white/cream all the way down: brief W, rankings C, programmes W, news C, events W,
  insights C, achievements W, Our Priorities C, Campus facilities W, closing band C (automatic alternation, nothing
  forced). Priorities and facilities designs unchanged. Pushed 2 Dec.


## 2 Dec 2026 — About page after the official About page (Dhanya)
- New "Overview" section after the opening: the official Overview, all 13 paragraphs word for word (first four shown,
  "Read the full overview" opens the rest). Data: IIMB.about.overviewFull (data/institute.js, end of file).
- Vision: Guiding Principles added (official, 4). The logo section ("Inspiration, Excellence, Achievement" / The sun
  symbol) moved up to directly after Vision, with the official text and the Taittiriya Upanishad invocation.
- Milestones rebuilt from the official timeline (iimb.ac.in/archives/timeline.php, 11 image pages, "IIMB Timeline June
  2026"): transcribed by hand into IIMB.timelineOfficial (14 eras, 132 entries; the 2003 WSJ entry printed twice on
  page 3 is shown once; "17th April 2026" under 2025 kept as printed). 40 archive photos cropped from the pages into
  assets/img/about/tl/ (scratchpad tlcrop2.py). Layout: era chips, each era = sticky side (year, counts, up to 4
  prints) + list; extra prints in a strip below; prints open in a viewer. The old sideways pinned timeline is gone.
- Sustainability Report: "View more" button to the official report PDF. Accreditation: full official EQUIS text.
- About dropdown pages checked against the live official pages: all match except Office of Diversity and Inclusion,
  whose official page now shows different stories (needs a fresh copy; the copy tool rebuilds all 565 pages).
- Styles: src/css/zz-z-about.css. Pushed 2 Dec.
- 2 Dec (later): About — Organisational Structure removed. International Advisory Committee shows the official
  portraits (500 px, from the official About page; assets/img/about/iac/<slug>.jpg). Board redesigned: Chairperson
  (portrait from the official Chairperson's Message) and Director-in-charge as lead cards; Board of Governors as cards
  (faculty portraits where the member is IIMB faculty, initials otherwise; IIMB/Chairperson tags); Special Invitees
  (the four deans) with portraits. Milestones back on the earlier sideways pinned track, one card per official period
  (14), each with its best photograph (1973–1985 uses the sharper archive-inauguration print) and its first entry as
  the headline; the photograph, headline or "N milestones" opens the detailed timeline of that period in a dialog
  (all entries and photographs, previous/next, arrow keys). check.mjs test updated. Pushed 2 Dec.
- 2 Dec (third pass): About — hero title across the page with lede + figures side by side and the official campus
  photo (assets/img/about/off/building.jpg) full width; a sticky section bar mirroring the official About tabs (About
  IIMB, Board, Sustainability, IIMB Archives, Collaborations, Equal Opportunity, Policies). Vision redesigned: vision
  statement over the campus photo with the official motto shloka card, then Mission / Values / Guiding Principles as
  three cards. Milestones heading aligned left. Architecture labelled, with B V Doshi's portrait and the official
  "Walk the talk with Dr. BV Doshi" film. Organisational Structure back, with the official staff photograph and the
  2026 chart PDF. New sections: IIMB Archives, Collaborations (official GNAM/SMU/Exeter/HBP-Ivey/IISc text + CoBS),
  Equal Opportunity (official ODI text), Policies (8 in-site policy pages). Chairperson and Director use the official
  500 px portraits. Official photos in assets/img/about/off/. Pushed 2 Dec.
- 2 Dec (fourth pass): About — the section bar is maroon like the "On this page" tag, and lights the tab of the part
  being read. Hero photo is now the official aerial (aerial-top) so the campus-road photo is not repeated (it stays
  behind the Vision). B V Doshi as one dark panel: portrait | name, his quote, line | the official film.
  Accreditation text runs in two columns across the width. Organisational Structure: heading above the photo.
  Collaborations: official exchange photo (hr-exchange) + the two official graphics (GNAM partners, exchange
  partner universities; assets/img/about/off/gnam.jpg, partners.jpg) opening full size, then the cards. Equal
  Opportunity: heading, then text beside the official diversity photo. Policies: an official Photo Gallery image
  (gal-stair) beside the 8 policy cards (4 x 2). Note: the Architecture collage still uses two Wikimedia photos
  (pergola, corridor) from before. Pushed 2 Dec.
- 2 Dec (fifth pass): Milestones follow Dhanya's document (Documents/timeline.pdf): 28 March 2025 = Dr S. Somanath's
  address at the 50th Convocation; "14th September 2024 Exploring Nature" and "QS World Rankings 2024" removed; the
  2003 WSJ entry appears twice as in the document (131 entries). Photographs are tied to the entry they show (item.ph,
  27 confident matches: banners, screens, covers, the 1973 inauguration); others are "More photographs from this
  period"; the Exploring Nature book photo dropped. A period card shows its matched photo with that entry as the
  headline; periods with none (1985–1991, 1991–1997, 2017–2020) show their first entry as a text card. The detail view
  puts each photo beside its entry. Collaborations rebuilt: GNAM feature (exchange photo, logo, 32 / 2012, official
  text, About GNAM + the two official maps) and the other agreements as rows. Equal Opportunity: ug-steps + diversity
  photos; Policies: gal-block. (Two official ODI event photos returned 403 and were not used.) Pushed 2 Dec.
- 2 Dec (sixth pass): About — the maroon section bar removed (the red "On this page" tag stays, as on every page);
  paragraphs under headings are justified (headings unchanged). All 19 pages under About (dropdown + Policies cards)
  now open with their own official photo (page.js HERO) and end with a band of three official photos (BAND);
  GNAM, CoBS and Internationalization (where Collaborations leads) get features: GNAM logo, 32/2012 and the partners
  map; CoBS membership line + immersion photo; Internationalization photo mosaic + the two official maps + GNAM link.
  The three extra policy pages (POSH Act, Handbook, D&I Grievance Committee) join the .pg30 design with "More in
  Policies". Styles at the end of zz-pg30.css (all .pg30). Pushed 2 Dec.
- 3 Dec: GNAM, CoBS and Internationalization (page.js SECT) laid out section by section: heading + photographs on the
  left (sticky), justified text across the rest; GNAM's tables as table cards (title from the first rows, empty
  columns dropped, dark header row, figures and totals marked); lists as cards. Section photographs: 9 photos cut
  from the in-site Internationalization Brochure page images (assets/img/about/intl/, scratchpad brcrop.py), none
  repeated on a page. Internationalization Brochure and Green Playbook read as a flipbook (spreads with a page-turn,
  slider, arrows/keys; single page on phones), "Text of these pages" for the Playbook; the Internationalization
  brochure has no extractable text in the site data (iimb.ac.in refused a fresh download, 403), so it points to the
  Internationalization page. Pushed 3 Dec.
- 3 Dec (later): the two flipbooks show only the book: the "All pages" grid and the page-text panel are removed
  (Internationalization Brochure, Green Playbook). Other document pages (e.g. IIMB Brochure) unchanged. Pushed 3 Dec.
- 3 Dec (later): pages under About, each with its own layout (page.js PERSON / CUSTOM, styles at the end of
  zz-pg30.css): Chairperson's Message (official portrait card on the left, the letter justified across the page);
  NEW Director-in-charge page (data/pages/director-in-charge.js + a pageIndex entry, from his official faculty profile:
  roles, research, books, awards, positions, appointments, education; About menu now links here, the Faculty menu
  still goes to his profile); Regulations full width, justified; IIMB Brochure is a flipbook too; IIMB Archives in five
  sections with the official archive photographs, one call to write in; Office of Diversity and Inclusion: official
  ODI text + stories/media mentions as cards; IIMB Policies: grouped document cards; Library: bright warm design
  (search to Summon, the 18 databases as book spines on a shelf, journal and e-book covers on a stand, the reading
  room, guides, quick links, address). About > IIMB Archives keeps one button ("Explore the IIMB Archives").
  IIM Act and Rules: the official page lists 5 documents (snapshot research/scrape-oct26/sub2/act.json) and all 5 are
  on About, each readable in-site. iimb.ac.in now answers 403 to scripted requests; nothing was re-fetched. Pushed 3 Dec.
- 3 Dec (later): Library: nothing clickable inside (spines, covers, links are plain); "at a glance" figures; two
  buttons to https://library.iimb.ac.in/library (data-keep so it is not internalised). Every page an IIMB Policies card
  opens (page.js POLX, 19 pages) joins the .pg30 design with "More in IIMB Policies"; the three PDF-image ones are
  flipbooks; all the document ones (and IIMB Regulations) get docUI: sticky Contents with the current part lit,
  reading-progress bar, figures (chapters/sections/clauses/pages), chapter banners, numbered section badges, defined
  terms highlighted, justified text. Note: the IIM Act page's first lines are garbled in the source text (Hindi gazette
  font in the PDF extraction); untouched. Pushed 3 Dec.
- 3 Dec (later): every IIMB Policies page rechecked (20 incl. the hub). Short documents with no contents list now take
  the full width (they had sat in the narrow left column); every policy page body is full width and justified
  (.pg-polx); Internal Committee members as cards; Handbook contents uses its numbered sections; Gazette PDFs' garbled
  Hindi-font lines, empty clauses and bare numerals are left out by docUI (English text complete). Pushed 3 Dec.
- 3 Dec (later): the UGC Regulations 2015 page carried the Rules page's title (so "More in IIMB Policies" showed it
  twice); page.js TITLE_FIX gives it the title the official IIMB Policies page uses. Photo Gallery: a gap-free wall of
  the nine official Photo Gallery photographs (2400 px originals), no text, each opens in the viewer; hero = aerial.
  Student Welfare Office laid out section by section (heading + official photos left, text right; its own Amaha and
  YourDOST posters move beside their section); no new text. Pushed 3 Dec.

## NEXT (started 3 Dec, not built yet) — Dhanya's request
1. Photo Gallery: add ALL official photos — the nine gallery photos plus the best official ones from other pages
   (IIMB.photos entries credited to iimb.ac.in / IIMB Archives: aerial, aerial-top, ug-walk, ug-steps, lib-floor,
   life-*, hr-* programme photos, archive-*; skip Wikimedia ones), grouped (Campus, Students, Library, Events,
   Archives) with filter chips; keep the gap-free wall + viewer (page.js gallery()).
2. Giving: add "Giving" to the main nav (tools/build_pages.py NAV; footer already links the official site) and build a
   full in-site Giving page with photos, best UI/UX, "feel like there are many ways to give".
   Official site https://www.iimb.ac.in/giving/ (iimb.ac.in answers 403 to scripts; read it in the app's browser).
   Read so far (home): title "Giving to IIMB – Investing in the Next Generation of Thinkers and Leaders"; lede "Support
   that shapes the future. Giving to IIMB connects alumni and donors with a mission — advancing education, research, and
   leadership at one of the world’s top management institutes. The impact starts with you."; Our Mission: Empowering
   Students / Fostering Innovation / Driving Social Impact (full texts on the page); IDF in the News (Tata Trusts grant
   to UG campus; Donor Reception 2026; AALP Scholarship; Tony James Centre for PE & VC); "Every gift, at any scale, moves
   this mission forward." Choose Your Cause (scholarships, frontier research, entrepreneurship, campus development);
   IIMB at a glance: 110 faculty, 11 disciplines, 1,505 degree students, 6,000+ Exec Ed a year, 10 Centres of
   Excellence; contact idf@iimb.ac.in, +91-80-2699 3157; Donate Now → https://enidhi.iimb.ac.in/?p_id=9610656ECD94F2F76B720ED6CB235800
   Sub-pages still to read: about-idf.php, why-give.php, giving-causes.php, recognition-contributions.php,
   scholarships.php, donor-wall.php, report.php, donor-messages.php, beneficiary-messages.php, gallery.php, faq.php,
   contact.php (all under https://www.iimb.ac.in/giving/). Photos seen: giving/images/New-Campus2.jpg, DJI_0043.jpg
   (1920x600 banners), Empowering-Students-2026.JPG, Fostering-Innovation-2026.jpg, Driving-Social-Impact-2026.JPG
   (1500x1000).
- 3 Dec (Giving): NEW in-site Giving page (page.html?id=giving; data/pages/giving.js, read from https://www.iimb.ac.in/giving/
  and its 12 sub-pages in the app's browser on 3 Dec). "Giving" added to the main nav (tools/build_pages.py NAV) and the
  top quick link now opens it. page.js giving(): stats + ways-to-give figures, mission photo cards, why give, 20 causes in
  4 groups, recognition, 7 scholarships, Donor Wall tiers + tax + the 9 official donor boards (viewer), 12 donor
  messages, 35 scholars' thank-you notes (shortened quotes; link to the full page), 35-photo gallery (viewer), IDF in the
  news, About IDF, reports, 13 FAQs, Donate now (official eNidhi link). Photos are shown from iimb.ac.in/giving/ itself
  (hotlinked; they load from github.io — checked). Photo Gallery: 61 official photos in 5 themes with filter chips
  (Campus, Students and campus life, Learning spaces, Ceremonies and giving, From the Archives). The NEXT block above
  is done. Pushed 3 Dec.
- 3 Dec (Faculty menu pages): Institute Heads' profiles (u-dinesh-kumar, vasanthi-srinivasan, sourav-mukherji,
  mukta-kulkarni only; person.js adds .pp-wide) show the profile text across the page in two justified columns;
  Faculty Overview paragraphs justified to their column; Faculty Recruitments and Thought Leadership Articles full
  width, justified (.pg-polx); Thought Leadership articles regrouped into cards (photo, author, headline, text, Read
  More), two to a row; Faculty Profile Book is a flipbook (FLIP), page grid gone. Pushed 3 Dec.
- 3 Dec (Areas): the ten area pages behind Faculty > Areas get one designed layout (page.js AREAS + area()), each with
  its own accent and the photo the official Areas page uses: correct area title (TITLE_FIX; "MBA Faculty" etc. fixed),
  figures (faculty count, ranks, chairs/roles) with a rank bar, the official "About the area" text where the official
  page has any (justified, two columns), Chairs and roles cards, Faculty cards (portraits from data/faculty.js), Search
  button to faculty.html?area=, and an "All areas" photo-tile strip (the generic "More in Areas" block is hidden there).
  Lede "&amp;" decoded. Pushed 3 Dec.
- 3 Dec: Faculty menu cut to the official eight links (tools/menus.py): Institute Heads (5) + Faculty List A to Z,
  Faculty List Area-Wise, Areas. Overview, Profile Book, Recruitments, Thought Leadership and the area-wise list left
  the menu; page.js WAS_MENU keeps the designs of the three page.html ones. Pushed 3 Dec.
- 3 Dec: Faculty menu redone per Dhanya: Institute Heads (5) + Faculty (A to Z, Area-Wise, Overview, Areas, Profile
  Book, Recruitments, Thought Leadership Articles); the 11-area column stays out. Pushed 3 Dec.
- 3 Dec (About > Milestones, detailed timeline): the mouse wheel now scrolls inside the timeline window (body has
  data-lenis-prevent; Lenis stops while it is open). Each period is redesigned (about.js era(), zz-z-about.css .tlx*):
  milestone cards in balanced columns (3/2/1), the timeline's own photo on top of its card, then a gap-free wall of the
  period's photographs: the timeline's extra photos plus the IIMB Archives albums (archives/photographs.php: 1973
  inauguration, city campus, early convocations, FPM and sugar programme 1976, 1978 ground-breaking, 1980
  convocation, campus under construction, campus in the 2000s, Doshi 2019, The Making of a Campus, Donor Reception
  2026), shown from iimb.ac.in with the album titles as captions. tools/check.mjs counts .tlx-c now. Pushed 3 Dec.
- 3 Dec (timeline, later): "N milestones · N photos" counts removed (period cards now say "Open the timeline"; the
  window's header has no count). The three periods with no timeline photo take a cover from the IIMB Archives albums
  (1985-91 banneratta-15, 1991-97 banneratta-18, 2017-20 banneratta-5.png), so every card has its own photo; those two
  construction shots and a near-identical one (banneratta-2) left the walls. All timeline photos shown whole (contain,
  masonry columns), no cropping. Note: iimb.ac.in now refuses images to the headless test browser (tools/cdp.mjs) after
  many requests; they load in a normal browser. Pushed 3 Dec.
- 3 Dec (timeline corrections, per Dhanya "correct all mistakes"): data/institute.js timelineOfficial checked against
  all 13 pages of timeline.pdf (131 entries, all present). Fixed: duplicate WSJ 2003 entry removed (130 now);
  BBA second cohort "17th April 2026" -> 17th April 2025 (official iimb.ac.in news: "to open applications for second
  cohort on 17 April 2025") and put in date order; 11 Aug 2025 before 18 Aug; "1991" before "1991-92"; "2009-10" after
  September 2009; "5 Palms" -> "5 Palmes" (Eduniversal's term, as in the 2025 entry); "IT, and Bt" -> "IT, and BT".
  Card leads re-pointed to the same entries. Pushed 3 Dec.
- 3 Dec: all ten area pages now use the Decision Sciences maroon (#7a1f1f) instead of one accent each (page.js AREAS).
  Pushed 3 Dec.
- 4 Dec (Programmes audit + fixes): all 60 Programmes pages checked against iimb.ac.in (sentence comparison run in
  the app's browser; ours carried across via window.name). Sub-pages: every page under a programme now uses the
  designed layout (page.js PROGSUB -> M, .pg-polx full width + justified) with progUI(): chairperson message as
  portrait card + letter; testimonials/news/stories/films as cards. Programme pages: data/prog-official.js (loaded on
  programme.html) = the rest of each official programme landing page, verbatim (PhD testimonials, PGPPM overview,
  PGPEM about/conferences/FAQ, EPGP highlights/testimonials/31 FAQs, PGP about/edge, NSR overview etc.), shown as
  "From the programme page"; chair = full official chairperson message (replaces excerpt); disability = full
  statement for PGP/PGPBA. Batch tables left out (already charts). pgppm-faqs: 12 official questions (was 5);
  phd-events: current event (Ganesh J, 9 Dec 2026). Coverage after: ~98% of official sentences (rest = tables shown
  as charts, obfuscated emails). 60/60 pages no overflow or broken images, desktop + phone. Pushed 4 Dec.
- 4 Dec: NOTE the GitHub repo moved to DHANYASHREE-MV/IIMB-prototype; live site is now
  https://dhanyashree-mv.github.io/IIMB-prototype/ (the old shreyasd2006 address returns 404; pushes still work via
  redirect). Timeline window: every milestone card the same cream (photo cards were dark maroon, every third white);
  about.js balanceCols() puts cards (and wall photos) into even columns, shortest first, and stretches each column's
  last card so all columns end level (0 px gap in all 14 periods); window opens before layout so the first period is
  measured. Official timeline page images (archives/images/IIMB Timeline_June 2026_Page_NN.jpg, 1654x2339) checked
  by image matching: our tl-pNN crops are at the same scale (1.0), so no sharper copies exist there. Pushed 4 Dec.
- 6 Dec: timeline window redone as in the timeline document: full-screen window; one milestone per row (date column,
  text, its photograph up to 26rem wide, uncropped), all cream; column balancing dropped (it squashed the photo wall
  into strips via an old 170px grid row and left empty stretched cards). Photo wall = plain masonry at natural
  proportions. All 14 periods: every milestone shown, no squashed photos, no overflow, desktop + phone. Pushed 6 Dec.
- 6 Dec (later): timeline periods = all milestones as text rows on top (date | text | sub-points, nothing else in
  the row), then every photograph of the period below in a justified gallery (.tg: rows fill the width, photos
  whole, aspect from the file), each named underneath: milestone photos with their date + milestone text, the
  timeline's other photos, then the IIMB Archives albums. Doc re-checked: all 130 entries + 7 sub-points present.
  Pushed 6 Dec.
- 6 Dec (photos): timeline photo rows now justified by script (about.js justify(): each row fills the width exactly;
  a lone/oversized last photo joins the row above, so nothing is stretched; 100% fill in all 14 periods). Sharper
  originals from iimb.ac.in news found by image matching and checked by eye (hotlinked): 2 Jun 2025 Purple Economy,
  6 Aug 2025 Tony James Centre, 21 Nov 2025 SummitUp (1500px), 4 Dec 2025 State of DPI, 30 Jan 2026 fireside chat
  (1500px), 26 May 2026 German Indian Mobility Summit. 2021: COVID photo replaced by two official campus photos
  (Aug 2021 NYT milestone). 2017-2020: Doshi photo replaced by NSR Pre-doc fellows (2017-18 milestone). 2007-2013:
  + EPGP cohort photo (Apr 2009) + 4 Making-of-a-Campus photos. 2014-2016: + 3 photos of the IIM Visakhapatnam
  launch (2014-15 milestone). Photo notes ("Photograph: ... today") say when a photo is not from the year itself.
  Pushed 6 Dec.
- 6 Dec: programme pages (programme.html) and the Programmes page (programmes.html): text under headings justified
  and full width (.pd-p max-width removed), headings/labels/captions/source lines unchanged; narrow cards (dg-card,
  pd-cards, news, achievements, related, admission steps) stay left-aligned to avoid gaps; phones left-aligned.
  Programme sub-pages were already justified (.pg-polx). check.mjs: 107/107 (two runs had one unrelated page time out).
  Pushed 6 Dec.

## Dec 6 — Programme pages: even text and no empty spaces
- Body text under every heading on programme pages and programmes.html is one size (17px Inter, 1.7 line height), justified, including the first overview paragraph, quotes, admission steps and achievement lists.
- Empty "Programme details" box removed when a programme has no official sub-pages (programme.js); Admissions then takes the full row.
- Section intros (.pd-dek), Design/structure blocks (.pd-blocks dd), the programmes finder foot note and intro now run full width (zz-pg30.css).
- Short fact values (degree, duration etc.) are left-aligned so justification does not stretch them; text-wrap: pretty to avoid lone words.
- Tests: 106/107 (centre.html?id=cpp timed out in the run; renders fine on its own).

## Dec 6 — Research & Publications rebuilt (research.html + research-list.html?id=…)
- Scraped every list page ("Load More") and every item page of iimb.ac.in/iimb-research and its 7 sub-pages: tools/research_dec06.py -> data/research-official.js (694 working papers with abstracts and PDFs, 50 journal publications, 319 cases, 219 internal + 3 external projects, 2 books, 13 annual reports); tools/research_hub_dec06.py -> data/research-hub.js (intro, notice, 224 journal-article stories, 12 research + 8 testimonial videos, 11 events, 3 seminars, 3 partners, reports text, contact and R&P committee). Raw HTML cached in research/scrape-dec06/raw.
- Shared helpers data/research-ui.js (collections use the official R&P Links names, cards, citations, lite YouTube, tilt).
- Hub: canvas "ideas network" hero with search across all items, figures band, three ways in for research students, official intro, seminars, events timeline, workshops + testimonial films, stories, R&P Links tiles with year sparklines, videos, partnerships, annual-report shelf, contact.
- Sub-pages: one template, 9 lists (journal, working-papers, cases, internal, external, books, reports, stories, videos): sticky tabs, year chart that filters, search with highlight, area/status/year filters, abstracts in place, copy citation, load more. Project years = year initiated (status line).
- Research dropdown menu added (tools/menus.py RESEARCH, flat "links"). Styles: src/css/zz-rx6.css. Tests updated: 116/116.

## 6 Dec 2026 — Centres of Excellence rebuilt from iimb.ac.in
- tools/centres_dec06.py crawls the 12 centres + 6 initiatives listed on iimb.ac.in/centres-of-excellence (277 official pages, verbatim, sanitised; repeated menu/footer blocks dropped) -> data/centres/<id>.js (IIMB.centrePages) and data/centres-index.js (IIMB.centresIndex: official overview + per-centre page list and photos). NSRCEL: its nsrcel.org main page only, with a link out. Raw HTML cached in research/scrape-centres/raw (ignored).
- centres.html: drifting photo mosaic hero with count-up figures, official overview, Centres/Initiatives filter, search across centre names and all their page titles; cards carry the official summary and photo.
- centre.html?id=X&p=slug: photo hero that cross-fades, sticky tab per official page, on-this-page index + documents + pages sidebar, galleries with lightbox (logos fit, not cropped), embeds, tables; tabs update the URL; "Other Centres" rail. Duplicate official titles fall back to the page address name.
- Centres dropdown menu matches the official menu (tools/menus.py CENTRES). Styles: src/css/zz-cx6.css. Tests updated: 121/121.

## 7 Dec 2026 — Research: alignment, no gaps, complete copy
- Layout (Research pages only): section padding cut from ~134px to clamp(3.2rem, 5.5vw, 5.4rem); odd last event spans both columns; R&P Links tiles fill two rows (4 + 3 wider); hub shows lead story + 4 so the grid closes; card titles wrap with text-wrap: pretty (no early breaks); tab strip no longer scrolls "Overview" half out of view; justified text turns left-aligned on phones.
- Content audit against fresh iimb.ac.in pages found and added: the official intro above every list (working papers incl. SSRN link, journal, cases incl. HBP agreement and CTL links, books, reports, internal, external projects) -> IIMB.researchOfficial.intros; the Books "Archives" (/book-research/all, every year option) -> 79 books (was 2), abstracts in "About this book"; the IIMB-IVEY case list -> 13 more cases (332 total), with a "Published through" filter. Source line shows the scrape date.
- 7 Dec (2): Research sub-pages lose the tab strip; the R&P Links list is the floating bottom-corner tag (same look as the hub's "Research · on this page"; current list, n/10, the others on open). Each sub-page opens like an About section: "From iimb.ac.in", the official page heading (Case Studies, Book Research, …) on the left, the official introduction on the right at About's dek size (23.92px) with further paragraphs at 17px, justified. Card titles weight 600. Hub research videos: all six the same size. Tests 125/125.
- 7 Dec (3): Research landing rebuilt. Hero = the 13 photos of the official iimb.ac.in/iimb-research top slider with their official captions (IIMB.researchHub.slides, read raw so cp1252 captions decode), cross-fading with prev/next and a progress bar. Removed: IIMB Seminar Series, Research Methodology Workshops (+ testimonial films), and everything repeated on the sub-pages (Where to start, Journal Articles, R&P Links tiles, Research Video, Annual Reports shelf). Added "A glimpse · R&P Links": 9 cards (count, years, a cover/photo, newest 3 entries, link). Kept: figures, Research at IIMB, Upcoming events, Partnership, Contact. "Research & Publications" removed from the Research menu's R&P Links group and from the sub-page tag (9 lists). Tests 125/125.

## 7 Dec 2026 (4) — sub-page pictures, project register, no drop cap
- Every R&P sub-page hero now has pictures from iimb.ac.in (IIMB.rxUI.art): covers fanned out (journal, books, reports), photos (stories, videos), or one photo from the official R&P slider with its caption (working papers, cases, internal, external; mapping SLIDE in data/research-ui.js).
- R&P Links glimpse cards on the landing use the same pictures; the number sits over the slider photo (.is-slide).
- Drop cap on "Research at IIMB" removed.
- Internal/External Research Projects: overview box (ongoing/completed/areas/sponsors counts, clickable "Projects by area" bars; external shows its sponsor) and the list as register rows (year + "Initiated in <month>" + status | title + team + abstract | area chips + sponsor + links). Multi-area projects split into separate areas (X.areasOf) for filters.
- 125/125 tests pass. Not pushed yet.

## 7 Dec 2026 (5) — sharper sub-page heroes, no workshop/seminar photos on sub-pages
- Sub-page heroes no longer blow up small covers or use the R&P slider (workshop/seminar) photos. They show "Latest in <list>": the newest three entries as a stack of cream cards (kind/number, title, authors), with the cover, portrait or video thumbnail kept small and sharp.
- Journal Articles cards: portrait is now a 64px circle beside the article; the article leads. The hero no longer shows a year range for stories (those years came from titles).
- The landing page's R&P Links cards still use X.art (slider photos for 4 lists). 125/125 tests pass. Not pushed yet.

## 7 Dec 2026 (6) — a different hero per sub-page, no stretched covers
- Research menu: removed "IIMB Seminar Series", "Upcoming events", "Research Methodology Workshops"; group renamed "Read and watch". The landing page's Upcoming events section is still there.
- Sub-page heroes (research-list.js art()), one design each: journal = ranked journals; working papers = latest paper as a title page; cases = HBP vs IVEY counts + bar; internal = area cloud; external = sponsor; books = shelf of spines; reports = year tiles linking to PDFs; stories = author portrait circles; videos = latest video (maxresdefault, falls back to hqdefault).
- Official covers are tiny (books median 60px, journals 58-113px, reports mostly <120px; detail pages carry the same files). Covers now display at their own size or smaller: books 76px column, journal 64px, reports as row cards with a 96px cover; landing glimpse covers at natural size.
- 125/125 tests pass. Not pushed yet.

## 7 Dec 2026 (7) — new heroes for five sub-pages
- Journal Publications: the newest three articles as a deck of cards (cover at its own size, journal, title, authors); back cards are decorative (aria-hidden).
- Working Papers: the ten newest titles roll upward by number (pauses on hover; still under reduced motion).
- Internal Research Projects: a ring of the top six research areas plus "Other areas", with the total in the middle and a key.
- External Research Projects: all three projects, numbered, under the sponsor's name.
- Research Video: the four newest videos in a 2x2 grid, each opening on YouTube.
- Not pushed yet.

## 8 Dec 2026 — nav trimmed, faculty pages, About timeline like the IIMB archive
- Top nav: Admissions, Partnerships and Giving removed; "Centres" renamed "Centres of Excellence" (tools/build_pages.py NAV). The Admissions dropdown is still rendered, hidden, so the MENU overlay keeps its Admissions pages; the red Admissions button in the top bar stays.
- Faculty profile pages: "Colleagues in <area>" rail and the "Back to all faculty" button under the profile text removed (the one in the hero stays).
- About > Milestones > detailed timeline: set like iimb.ac.in/archives/timeline.php — red bar, date in bold with raised ordinals and a colon, milestone text below; the period's timeline photographs in white frames beside the list (sticky); IIMB Archives albums below as "From the IIMB Archives". check.mjs counts .tlo-i rows now.
- 125/125 tests pass. Not pushed yet.

## 8 Dec (2)
- Home: "The institution, in brief" paragraph centred; names removed from the Insights photos; Campus facilities on institute red with white tabs/caption, "Explore campus life" button on the left (src/css/zz-zz-dec8.css; `section#facilities` beats the script-added `.bg-white`).
- About: colour swatches now Red (#A92D2D) and Black only.
- About timeline period view: red band (period + counts), milestones as white cards on cream with each milestone's photo right after it, split into even columns by `tloCols()` in about.js (last card stretches so columns end level); archives gallery below.
- Board: Chairperson uses the official photo (assets/img/about/off/chairperson.jpg). The official Board page has photos only for the Chairperson and the Director; the 10 external members have none on iimb.ac.in, so they keep initials.
- Bottom tag (J.hangIndex): panel has data-lenis-prevent and overscroll-behavior: contain; wheel/touch on the open tag never scrolls the page.

## 9 Dec: alignment pass
- core.js J.fitAlign(): after layout, fonts, resize and new content, each justified paragraph in <main> is measured; if justification would open gaps wider than 0.4em between words (narrow column, phone, long link on a line) it gets .ta-start (left). Body prose in wide columns stays justified (user's earlier request).
- Faculty profile biographies were centred (11-line paragraphs); now justified, left on phones (src/css/zz-zz-dec9.css).
- Checked in the browser pane at 1440, 820 and 390 px on programmes, programme, centre, page, about, index, research, person: no stretched lines left. (Headless Edge mis-measures offscreen text; use the pane.)

## 9 Dec: Join & Grow @ IIMB
- New nav item after Campus Life, with a dropdown: Faculty Recruitments, Job Opportunities, For Recruiters, Alumni → join.html?id=faculty|jobs|recruiters|alumni.
- Data: data/join.js, built by tools/join_data.py from research/scrape-dec9 (iimb.ac.in pages + iimbaa.com, read 9 Dec 2026).
- Pages: assets/js/pages/join.js + src/css/zz-zz-join.css. Faculty: level staircase, apply panel, opportunities + video, ten reasons with the flipbook slides (assets/img/join). Jobs: filterable job board. Recruiters: chair letter, calendar timelines, news, report library, 13 FAQs, contacts. Alumni: stats, about/vision, 57 awardees by year, events, news, galleries, links.
- Utility bar For Recruiters / Alumni now point to the new pages.
- 9 Dec (2): redesign. Tab bar and "next" link replaced by a corner tag (.jg-hang, bottom right). Each page now has its own hero and layout:
  Faculty split hero, climbing steps, photo rail (flipbook photos cropped free of their printed text), opportunities over a photo, red dossier.
  Jobs: black departures board. Recruiters: news as headline figures, letter, month chart, report bookshelf, FAQ index + reader, contact cards.
  Alumni: portrait-mosaic hero, vision/motto band, awardees by year, ticket events, prints. Repeated eyebrows, links and news items removed;
  prose justified (J.fitAlign falls back to start).
- 9 Dec (3): Join & Grow photos use the Faculty page effect (full colour, scale 1.04 over 1.1s on hover, name turns red); black-and-white hover removed.
- 9 Dec (4): no black on Join & Grow — sections alternate white/cream like About, red accent only. New heroes: Faculty stepped photos, Jobs count + area drawers, Recruiters framed photo + placement figures (news section merged in), Alumni portrait network with red threads. Content re-checked against the live official pages: all text present.
- 9 Dec (5): join.html (no id) is now a Join & Grow landing page with a glimpse of each page; nav + dropdown point to it. Faculty hero = faculty film; apply section on cream. Jobs hero = three steps to apply. Recruiters hero shows what is on the Placement Calendar today and the next event; calendar redesigned as nine month pages (current month marked). Alumni vision on white. Every Join page alternates white/cream, no red or black bands.
- 9 Dec (6): Faculty hero bigger (large title row, wide 21:9 film with caption bar, no offset frame). Recruiters hero = placement results mosaic (four news photos with figures; separate news section removed) + countdown to the next calendar event; hero cream so the page still alternates.
- 9 Dec (7): landing hero = big title + four photo doors (one per page, widen on hover). Corner tag replaced by a dock fixed at the middle of the right edge on every Join page (always visible; slide-in, shine, pulse); its panel lists the pages and the current page's sections, scrolls on its own, and the page behind does not scroll while inside it.
- 9 Dec (8): landing hero redesigned as a large typographic index of the four pages (hover: row turns white, a photo follows the pointer; phones show thumbnails). Page-change loader now says 'Join & Grow @ IIMB — Careers, recruiting and alumni' for join.html (core.js LEAF).
- 9 Dec (9): landing hero redesigned (after a rewind discarded the network version): title + lede + the four pages grouped as Work at IIMB / Hire and connect, beside four framed photos laid on a desk (tilted, taped, drop in on load; pointing at a page name lifts its photo).
- 9 Dec (10): landing hero page list removed (photos only). Tag back to the original box look (kicker, page name, n/4, chevron), fixed at the middle of the right edge; panel opens upward and scrolls. Faculty Recruitments hero = full-width cover photo (classroom, hr-pgpba-class) with breadcrumb and title, like the Faculty section; lede moved under it; faculty film back beside Opportunities.
- 9 Dec (11): removed every large red first letter (drop cap) across the site: faculty profiles, news articles, About/programme letter pages, annual-report and chair letters, Recruiters chair message, About IIMBAA. Paragraphs now start normally.
- 9 Dec (12): Faculty Recruitments cover photo changed to the library hall, title removed from the photo (kept for screen readers). Every 'On this page' / R&P tag across the site now sits at the middle of the right edge, always visible, with the Join tag's shine/pulse effects; its list scrolls on its own and the page stays still while scrolling inside it. Tag lists stop below the site header.
- 9 Dec (13): Faculty Recruitments hero is now a wall of 36 official IIMB faculty portraits (warm toned, colour + name on hover, each links to the profile), breadcrumb over a red fade; credit links to the IIMB faculty list.
- 9 Dec (14): home cover now shows only what the official IIMB home page shows over its campus film: 'QS World University Rankings 2026', the official QS badge, 'Only one of two Indian B-schools featured' (centred; motto/headline/dek removed; finder bar below the film kept). Film checked: our file is byte-identical in size to iimb.ac.in IIMB-campus-video-2.mp4. Brief paragraph left-aligned again; Campus facilities back to white; 'Explore campus life' button is a bigger red pill with a soft pulse.
- 9 Dec (15): home page paragraphs justified (both edges straight, hyphenation on), matching the Overview reference; the brief paragraph uses the full column width. Overrides the 9 Dec .ta-start fallback on the home page only.
- 9 Dec (16): Journal — new page imr.html (IIMB Management Review, official Journal menu → iimb.ac.in/imr): book-cover hero, IMR metrics (count-up), Sept 2026 contents, aims/publication/copyright accordion, milestones year line, list of editors, journal links; data/imr.js. Research menu gets a Journal column. Top bar now as on iimb.ac.in: Faculty Recruitments, Job Opportunities, UG Programmes, For Recruiters, Alumni, IIMBx, Jal Jeevan Mission, Executive Education, Library, Giving | हिन्दी, A- A A+ text size (remembered), CAT 2026, Admissions; wraps to two rows at 900–1365 px. Phone menu carries the same links and text size. Programmes menu: IIMBx under Executive Education, CAT 2026 under Admission tests. Impact Report left in About.
- 10 Dec: Programmes dropdown reordered: Degree-Granting · UG Programmes · Executive Education · Certificate Programmes · Admission tests, one row from 1100 px. Audited all 61 Programmes pages (programmes.html, every programme.html and every programme sub-page): no centred text, no overflow, no missing content. Every longer paragraph on them is now justified like the home page (page.html sub-pages marked .prog-sub by core.js).
- 10 Dec: top bar trimmed to IIMB Impact Report 2025 · IIMBx · Jal Jeevan Mission · Library · Giving | हिन्दी · A- A A+ · CAT 2026 · Admissions (Faculty Recruitments, Job Opportunities, UG Programmes, For Recruiters, Alumni, Executive Education removed from it; still in their menus and the phone menu). Two-row wrap rule removed; one row at every width.
- 10 Dec: home cover rebuilt to match the iimb.ac.in hero (measured at 1440 px): the official film (same file as iimb.ac.in IIMB-campus-video-2.mp4) shown whole at its 1900×800 shape, loads at once and plays from its first frame (no poster, no reveal/zoom, no dark overlay, no parallax); 'QS World University Rankings 2026' centred low on the film, the QS badge at the same place and size hanging over the film's foot, 'Only one of two Indian B-schools featured' beside it. Finder bar kept below. Phones: 4:3 film with the same arrangement.
- 10 Dec: About › detailed timeline rebuilt as a centre-line timeline (reference: alternating cards): line down the middle, each milestone a card on alternate sides, year in a red box on the line joined to its card; a milestone's own photo on top of its card, text-only card otherwise; card heading is day + month (year only in the box); cards packed to the shorter side so no gaps; the period's other timeline photos and IIMB Archives albums once below, de-duplicated. Phones: one column with the line on the left.
- 10 Dec: new archives.html (About › IIMB Archives) — every section of iimb.ac.in/archives scraped (68 pages) into data/archives.js: Home intro + slider photos, Timeline (11 official pages, pop-up viewer, Hindi link), Oral Histories (28 interviewees, each pop-up with bio, record, main interview + all snippets = video stills that load YouTube only on play), Photographs (11 albums, 90 photos with captions), People › IIMB Directors (9), Golden Jubilee › Films / Publications (3 books, read links) / Song / Interviews (6), Silver Jubilee volume, Documents › Annual Reports 1973–2010 (35 PDFs) / Other Documents (6), Snippets (11 months, accordion), In Memoriam, Contact Us. Tag lists sections with sub-sections (J.hangIndex now supports {sub:1}). Old About-menu link and the archives URL map point to archives.html.
- 10 Dec (3): archives.html redesigned — Home plus a page per section (?s=…) and sub-pages: each interviewee (?s=oral&p=…, ?s=golden-jubilee&t=interviews&p=…: portrait, record, interview, snippets as a playlist), each album (?s=photographs&a=…: masonry + lightbox), Golden Jubilee parts (&t=films screening room | publications bookshelf | song with credits | interviews). Home: slideshow with filmstrip, intro lead + columns, bento of sections. Timeline page viewer with thumbnails; Oral Histories decade chips + name search; Directors on a 1973–2026 tenure scale; Silver Jubilee fanned covers + abstract quote; annual reports as spines on decade shelves; Snippets with a sticky month rail; Memoriam framed pages; Contact address card + team initials. J.hangIndex takes {href, here, sub}. Old .ar-* CSS replaced by .ax-* block in zz-zz-join.css.
- 10 Dec (4): Archives menu (.ax-menu) on one row — white bar under a red rule, items spread across, current page red with a red bar on top; scrolls sideways on narrow screens and opens scrolled to the current page.
- 10 Dec (5): footer › Useful Links now open our own pages, scraped from iimb.ac.in (data/useful.js, built by scratchpad ul_build.py; script assets/js/pages/useful.js, styles .ul-* in zz-zz-join.css): rti.html (19-part RTI handbook with sticky numbered index, officer contact cards, Board leaders with photos, committees as rosters, budget table with bars, 2025-26 RTI figures as a chart), student-verification.html (two e-verify panels, programmes with years covered on a 1973–2026 scale, programme-office emails), tender-notices.html (dated cards with PDF documents), media-room.html (467 faculty articles with portraits, year/area/search filters, show more; ?v=news 318 reports grouped by year; media enquiries). Fix: results counters use data-res-count (data-count is the site count-up and froze the number; also on Archives › Oral Histories). check.mjs now 129 tests.
- 10 Dec (6): rti.html re-laid out: hero facts merged (one Act row), a contents grid of the 19 parts in four stages (1–5 How the Institute works, 6–9 Rules, documents and governance, 10–14 Pay, budget and information, 15–19 Getting information and whom to contact), each stage its own band (cream/white), each part a card with its number in its own column; numbered sub-sections (2.1–2.10, pay scales) as boxes two across; 'X - Y' lists as label/value rows; side index removed.
- 10 Dec (7): rti.html split into four tabbed stages (rti.html?stage=1…4) under the Useful Links menu, with in-this-stage chips and previous/next stage links; per-content layouts: label/value tables, programmes table, mission and numbered points as cards, budget as three year cards with stacked bars plus the table, file cards for Click-here links, dense link grid, grievance portal call-out, two-column text; floating Useful Links tag removed on these pages.
- 10 Dec (8): six website-policy pages from iimb.ac.in (data/policies.js, assets/js/pages/policies.js, .po-* CSS): terms-of-use, disclaimer, copyright-policy, accessibility-statement, help, feedback.html, with a shared 'Website policies' menu. Footer Policies links and legal line point to them (Help added to the legal line). Help has working text-size (data-fs) and Hindi buttons; Feedback validates the official form's five fields and opens a mail to info@iimb.ac.in. Source line on .ul pages now aligned to the content.
- 11 Dec: annual-reports.html and nirf.html (data/reports.js, assets/js/pages/reports.js, .rp-* CSS), footer Publications links point to them. Annual Reports: latest as a large cover, a shelf of all 17 (decade filter; lead cover spans 2x2 so rows fill), more IIMB reports. NIRF: rankings from the IIMB timeline, the 5 submission PDFs, and the 2026 Management and SDG submissions as charts (students, placements, research and outreach, spending, accessible campus, sustainable campus). Chart colours use rp-t*/rp-y* classes (bare .t0 clashed with research.css).
- 13 Dec: About timeline: no day/month headings or dates anywhere (cards, rows, captions, period cards); the year box shows the year or academic year (2006–07). No milestone/photograph counts (timeline dialog header, Archives album tiles and album pages). Two-sided timeline packs both sides from the top and shares spare height across a side's cards so both end level, cards grow to reach the last year box. Timeline crops (assets/img/about/tl) re-saved at 2x (Lanczos + light unsharp, q92); originals are the 1x crops from the June 2026 official pages, which are the largest published. Data rechecked against all 11 official pages: matches, apart from the three documented exceptions from Dhanya's document.
- 13 Dec (2): IIMB Archives. Timeline menu/tile go to about.html#timeline (?s=timeline forwards there). Oral Histories: intro beside a 9-portrait wall, the four notes as cards, interview grid 4/2/1 columns (name list not repeated). Photographs: the 11 official albums plus 6 more built in archives.js (MORE) from iimb.ac.in photos already on the site (timeline photos, Archives slideshow, early years, campus today, campus life, programmes), with a photo ribbon. Golden Jubilee landing: red hero with a large 50, photo film, doors, Golden Jubilee year from the timeline, books shelf, song. Silver Jubilee: large 25 behind the fanned covers, facts, abstract on a red band, two pages. Documents: annual reports as a decade ledger of report cards (no spines). Snippets: each month shows portraits of people it names (full-name match only). In Memoriam: tribute to Prof. J. Philip from the March 2026 snippet above the memorial book. CSS block '13 Dec: IIMB Archives' in zz-zz-join.css.
- 13 Dec (3): Archives charts (archives.js 'charts' helpers + CSS '13 Dec (2): Archives charts'). Golden Jubilee: clickable period line of the IIMB timeline 1973–2026 with 25/50 markers, ring of the jubilee collection (films, interviews, books, song). Silver Jubilee: 25-of-50 ring with key years, directors' tenure bars 1973–1998 (official list; 1983–85 has no director listed), period line 1973–2002. Documents: strip of all 35 annual reports sized by years covered (click opens PDF) with dated documents pinned, ring by decade, three facts.
- 13 Dec (4): no pie/ring charts on Archives. donut() now draws a unit chart (one square per item); Silver Jubilee ring is a 50-cell year strip (25 filled); Documents annual reports keep the decade ledger cards (user asked to retain them); Other Documents are file folders (.ax-files, tab per folder, CSS 13 Dec (5)). CSS '13 Dec (3): Archives — unit chart'.
- 13 Dec (5): Director-in-charge hero = pergola, Chairperson's Message hero = aerial (page.js HERO); bottom photo bands removed for both (BAND = []). Bio/letter text justified. Archives home intro: lead (sticky) beside the paragraphs (.ax-intro2), justified. Board Special Invitees: tall portrait cards with 'Special Invitee' kicker and View profile (about.js + CSS '13 Dec (6)').
- 13 Dec (6): whole About section justified (user wants edge-to-edge text): about.html, archives.html, campus.html and page.html pages with sec about (page.js adds body.sec-about). CSS '13 Dec (7)' in zz-zz-join.css also overrides core.js fitAlign's .ta-start there; headings, labels, captions, buttons stay left. Chrome here has no hyphenation, so text-wrap: pretty and smaller leads on phones keep gaps small.
- 13 Dec (7): same justified text for Programmes: programme pages already justified; page.js now adds body.sec-programmes / sec-admissions too, so admissions, rankings and programme sub-pages justify; phone rule '.pg30 p {left !important}' overridden for sec-about/programmes/admissions. Source credit and contact lines stay left.
- 13 Dec (8): Research justified too: research.html, research-list.html, imr.html and page.html research pages (body.sec-research). Author lines (.rx-au), meta, captions stay left; phone rules for .rl-intro/.rx-abs-in overridden.
- 14 Dec: Faculty justified too: faculty.html, person.html (every profile) and page.html faculty pages (body.sec-faculty); phone rules for .pp-lede / .fc-ov-text overridden.
- 14 Dec (2): Centres re-read from iimb.ac.in on 14 Dec and matched to it: tools/centres_dec14.py (works only from pages saved by an iimb.ac.in tab in the app browser into research/scrape-centres/raw-dec14; no direct downloads). 13 centres as on the official page (CHEP added: centre.html?id=chep; old health-economics-policy id now opens CHEP), menu as the official one (Health Economics and Policy in the Centres column, five initiatives). centres.html shows only the official overview and its 13 centres (no counts, no initiatives block, no filter chips); fresh landing wraps Read More in <p> (centres.js parse handles it). Mizuho gained japan–india-functional-foods-journey. Landing text checked equal to the live page; sub-page text spot-checked against live pages.
- 14 Dec (3): Centre for Public Policy has its own design (assets/js/pages/centre-cpp.js + src/css/zz-zz-zcpp.css; centre.js calls CX_DESIGN[id].render per page and falls back to the generic view on any error). Overview, People, Research (official year tabs), Publications (kind + year tabs), Programmes, Inequality Conversations (films), Saksham, Conferences, Past Events, Practice in Public Spaces, Senior Fellow, all from the official pages. The People lists and the year-tab labels are not in data/centres/cpp.js (filled in by script on iimb.ac.in), so they live in data/centres/cpp-extra.js, read 14 Dec.
- 14 Dec (4): Israel Centre has its own design too (assets/js/pages/centre-israel.js + src/css/zz-zz-zisr.css, built on the cpp-* pieces). Overview: Overview with notice, brochure and film, 1992/2016 figures, the two photos, Israel/India complementarity cards and partnership fields, Chairperson's message, Advisory Board (Know More opens each profile), Israel-centric Work, Role, Mission, Objectives, Proposed Activities, Past Events. Also Executive Education Programmes, People, Media (press by date) and Contact. The Media dates and links are not in data/centres/israel-centre.js, so they live in data/centres/israel-extra.js, read 14 Dec. Keep section classes different from card classes (isr-advs / isr-adv).
- 14 Dec (5): Israel Centre graphics: line-drawing icons (FIELD/ACT maps in centre-israel.js, picked by the official wording), red year and objective cards, India–Israel link, icon tiles, ticket-style event, press cards with outlet initials, dot grid on cream sections. Drawings only, no new words.
- 14 Dec (6): removed the "Other Centres of Excellence" strip from the bottom of every centre page (centre.html + centre.js). Its old styles (.cx-oc, .cx-rail in zz-cx6.css) are now unused.
- 14 Dec (7): Public Policy second pass, cpp only (data-cx-id="cpp" set by centre.js; styles in zz-zz-zcpq.css). Hero = burgundy panel + photo mosaic (wide/tall images marked .is-fit and shown whole); tabs in Title Case, no scrollbar; Overview intro as founding card + pillar cards; People intro as a group directory with counts + theme/stakeholder chip boxes, initials badges; Saksham figures band + official banner; card layouts for conferences, events, research, publications, projects, past events; justified text; Practice report cover beside its title.
- 14 Dec (8): Public Policy hero picture per section: CX_DESIGN.cpp.hero(p) returns that section's own official pictures (People = Primary Members faces, Research = project photos, Programmes = Everyday City + coordinators, Inequality = film stills, Saksham = banner, Practice = report cover, Senior Fellow = photo); Publications/Conferences/Past Events have no photos, so a drawing. Overview keeps the mosaic. centre.js sets data-own/data-n on [data-cx-slides] and restores the mosaic on Overview. Below 960px the hero shows the words first, pictures under them.
- 14 Dec (9): Israel Centre second pass (zz-zz-zisr3.css + hero() in centre-israel.js): same hero treatment as Public Policy (Overview = Daniel Carmon banner over the two Israel-centric Work photos, People = the five faculty, EEP/Contact/Media = drawings); tabs grouped left without a scrollbar; words first below 960px; tighter sections, justified text; Proposed Activities full width in three columns; contact address as a card.
- 14 Dec (10): Centre for Teaching and Learning, its own design: assets/js/pages/centre-ctl.js (CX_DESIGN.ctl with render + hero) and src/css/zz-zz-zctl.css. Overview = intro + five numbered mandate cards, 3x2 objective cards, IIMB Advantage with quote card, upcoming ticket, news photo grid, report cards, contact card + map. Upcoming = ticket (date from the Overview). Past Events = 37 cards (duplicates dropped), first one featured. HBPE Cases = case cards with year tabs (counts), Popular Cases year tabs with ranked lists, sales figures + bar chart + styled table. Other Initiatives = Teaching Tips on Tap film cards in three season tabs, expandable descriptions. Resource Centre = four grouped link cards with file-type badges. Hero per section (news photos, film stills, drawings).
- 14 Dec (11): Teaching and Learning uses one hero for every section (the photo mosaic from the Overview), as the user asked; centre-ctl.js no longer exports hero().
- 14 Dec (12): Supply Chain Management Centre (scmc), its own design: assets/js/pages/centre-scmc.js + src/css/zz-zz-zscmc.css; zz-zz-zctl.css scoped rules now cover :is(ctl, scmc). Overview = intro with photo pair, vision/mission cards, mandate cards, five activity cards with ticks, 16 research topics, news card, chairperson letter, COO and research-manager profiles (open in place), Advisory Council cards, report card, contact + map. Sponsors = benefit cards + logo cards. Faculty = 19 photo cards in two area tabs. Research Papers = paper cards in year tabs, 303 CCS projects (Show more), case cards, white papers, BRSR feature. Events = photo grid + timeline. Chairperson's Message = letter with photo. Same photo hero on every section.
- 15 Dec (1): Supply Chain: Chairperson's Message tab moved after Overview (new optional CX_DESIGN[id].order hook in centre.js, used only by scmc); COO and Research Manager as wide cards with full bios wrapping around large portraits; large chairperson portrait with one justified column; every paragraph 1rem Inter and justified (scmc overrides the site's .ta-start).
- 15 Dec (2): one family look for the four designed centres (cpp, israel-centre, ctl, scmc), in src/css/zz-zz-zzfamily.css: the same photo set on every section (the per-section hero() is gone from cpp and israel; Israel names its set through the new optional CX_DESIGN[id].photos hook in centre.js), tabs from the left, body text 1rem Inter justified, running text as panels with a drop cap, no empty side columns. Senior Fellow redesigned, and Gopal Naik's official biography (loose text in the source) now shown. Fixed: Israel's Proposed Activities heading sliding under its cards; "&amp;" shown in Teaching Tips.
- 15 Dec (3): Behavioural Sciences Lab has its own design (assets/js/pages/centre-bsl.js, src/css/zz-zz-zybsl.css) in the family look: photo set, jump tiles, equipment tiles, 11 study cards, past activity, 10 questions that open in place, people, webinars, address. The shared hero and text rules in zz-zz-zctl.css and zz-zz-zzfamily.css now also cover behavioural-lab.
- 15 Dec (4): Consumer Insights has its own design (assets/js/pages/centre-ici.js, src/css/zz-zz-zyici.css) in the family look: photo set, objectives, approach, how we work, activities, 15 initiative cards with the titles set apart, team, contact. The official list of initiatives is shown after the description of the work. The shared hero and text rules now also cover consumer-insights.
- 15 Dec (5): the footer Publications links open five in-site pages with one family design (assets/js/pages/pubs.js, data/pubs.js, src/css/zz-zz-zzpubs.css): annual-reports.html (51 reports back to 1973-76, the older ones from the Archives), history-project.html, alumni-relations-development-report.html, carbon-footprint-report.html, thought-leadership-articles.html (all 326 articles as cards with year chart, authors and search; page.html?id=thought-leadership-articles redirects here). Carbon figures were checked against the three PDFs; each report counts population its own way, so they are never charted together. reports.js now holds NIRF only, with the longer Publications menu.
- 15 Dec (6): Publications pages: the menu strip (also on NIRF) and the closing Publications block are gone, the footer is the way between them. Annual report covers carry IIMB photos (COVERS in pubs.js: campus photos, then Archives photos for the 1980s and 1970s); the latest report stands alone and the other 50 sit in equal rows of five. Cards have a photo (.pb-shot) or portrait (.pb-por) that takes up the height left in the row, so none has an empty foot. Paragraphs are justified everywhere, as in About.
- 15 Dec (7): IIMB Digest is a page here (iimb-digest.html, PAGE "digest" in pubs.js, data/digest.js): the nine stories of December 2026 and all 70 issues since March 2021, each with its cover story and photo, filtered by year; an issue opens on digest.iimb.ac.in. `crop` in the data cuts off the white borders inside the official photos; FIT shows side-by-side portraits whole. To add a month: put it first in `issues` and replace `stories`. Every annual report cover carries one photo (COVER = "pergola"), as the user asked; this replaces the COVERS list of (6).
- 15 Dec (8): only seven centres are pages of this site (cpp, israel-centre, scmc, csitm, ctl, behavioural-lab, consumer-insights). The other 11 open their own IIMB website everywhere, as on iimb.ac.in (user's choice): J.centreOut in core.js is the list, J.u.centre(id) uses it, tools/menus.py has the same addresses, and centre.html?id=<one of the 11> redirects. Software & IT Management got its own design: assets/js/pages/centre-csitm.js + src/css/zz-zz-zycsi.css (all five pages; the official event tables are opening rows grouped in seven tabs). tools/check.mjs skips the 11.
- 15 Dec (9): home, Campus facilities is a 3D ring of the six photographs (facilityRing in home.js, src/css/zz-zz-zzring.css, data still IIMB.facilitiesHome): drag, arrows, or it turns by itself every 4.5 s; the text follows the photo in front. It replaced the tab list; the old .fx-* CSS is unused. home-design-1/2.html and home-designs/ are local home page ideas, not published.
