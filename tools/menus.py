"""Main-menu dropdowns, after the official iimb.ac.in mega menu (read 20 Nov 2026, research/scrape-nov20).
Names follow the official menu. Every link goes to a page of this concept: official pages are rebuilt in-site from the
scrape of 21 Nov 2026 (page.html?id=<slug>, tools/pages_nov21.py). Admissions is its own section, kept apart from the programme details, as on iimb.ac.in.

Each menu: list of groups {h, links: [(label, href)], wide?}. Programme links may carry sub-pages:
(label, href, [(sub-label, sub-href), ...]) — shown in the Programmes flyout."""

O = "https://www.iimb.ac.in"

# About: five sections, each with its pages in a side panel (photo, one line, every page). The page names are the
# official menu's; the five section lines are this concept's summaries of the pages they open.
ABOUT = [
    {"h": "About IIMB", "links": [
        ("About IIMB", "about.html", [
            ("Board", "about.html#leadership"),
            ("Chairperson's Message", "page.html?id=chairperson-s-message"),
            ("Director-in-charge", "page.html?id=director-in-charge"),
            ("IIM Act and Rules", "about.html#act"),
            ("IIMB Regulations", "page.html?id=iimb-regulations"),
            ("IIMB Brochure", "page.html?id=iimb-brochure"),
            ("IIMB Archives", "archives.html"),
            ("IIMB Policies", "page.html?id=iimb-policies"),
        ], {"d": "Mission, history, the B V Doshi campus, the Board and the rules IIMB is governed by.", "img": "gal-courtyard", "first": "About IIMB overview"}),
        ("Library", "page.html?id=library", [], {"d": "The library: collections, databases and reading rooms under Doshi's concrete beams.", "img": "lib-floor", "first": "The Library"}),
    ]},
    {"h": "Life @IIMB", "links": [
        ("Life @IIMB", "campus.html", [
            ("Photo Gallery", "page.html?id=photo-gallery"),
            ("Student Welfare Office", "page.html?id=student-welfare-office"),
            ("Anti-ragging Policy", "page.html?id=anti-ragging-policy"),
            ("Office of Diversity and Inclusion", "page.html?id=office-of-diversity-and-inclusion"),
            ("Policy for Sexual Harassment-Free Campus", "page.html?id=policy-for-sexual-harassment-free-campus"),
            ("Internal Committee", "page.html?id=internal-committee-july-2026"),
        ], {"d": "Clubs, festivals, sport, hostels and food, and the offices that look after students.", "img": "ug-steps", "first": "Campus Life"}),
    ]},
    {"h": "Sustainability and global links", "links": [
        ("Sustainability", "about.html#sustainability", [
            ("The Green Playbook", "page.html?id=the-green-playbook"),
        ], {"d": "The green campus and IIMB's Green Playbook.", "img": "gal-canopy", "first": "Sustainability @ IIMB"}),
        ("Internationalization", "page.html?id=internationalization", [
            ("Internationalization Brochure", "page.html?id=internationalization-brochure"),
            ("Council on Business & Society (CoBS)", "page.html?id=council-on-business-and-society-cobs"),
            ("Global Network for Advanced Management (GNAM)", "page.html?id=global-network-for-advanced-management-gnam"),
        ], {"d": "International programmes and the global business-school networks IIMB belongs to.", "img": "aerial-top", "first": "Internationalization"}),
    ]},
]

P = lambda pid: f"programme.html?id={pid}"
PROGRAMMES = [
    {"h": "Degree-Granting Programmes", "links": [
        ("Doctor of Philosophy (PhD)", P("phd"), [
            ("Programme objectives", "page.html?id=phd-programme-objectives"),
            ("Message from the Chairperson", "page.html?id=phd-message-from-the-chairperson"),
            ("Specializations", "page.html?id=phd-specializations"),
            ("Students", "page.html?id=phd-students"),
            ("Achievements", "page.html?id=phd-achievements"),
            ("Institute Research Award 2026", "page.html?id=phd-institute-research-award-2026"),
            ("Alumni", "page.html?id=phd-alumni"),
            ("Research Exchange Visit", "page.html?id=phd-research-exchange-visit"),
            ("Research Excellence and Recognition", "page.html?id=phd-research-excellence-and-recognition"),
            ("Joint Brown Bag Seminar series", "page.html?id=phd-joint-brown-bag-seminar-series"),
            ("Events", "page.html?id=phd-events"),
            ("FAQs", "page.html?id=phd-faqs"),
            ("Contact us", "page.html?id=phd-contact-us")]),
        ("Master of Management Studies (Public Policy) – PGPPM", P("pgppm"), [
            ("Programme Structure", "page.html?id=pgppm-programme-structure"),
            ("Policy Talk Series", "page.html?id=pgppm-policy-talk-series"),
            ("FAQs", "page.html?id=pgppm-faqs"),
            ("Contact us", "page.html?id=pgppm-contact-us")]),
        ("MBA for Working Professionals (PGPEM)", P("pgpem"), [
            ("Programme Structure", "page.html?id=pgpem-programme-structure"),
            ("International Exposure", "page.html?id=pgpem-international-exposure"),
            ("Testimonials", "page.html?id=pgpem-testimonials"),
            ("Contact us", "page.html?id=pgpem-contact-us")]),
        ("MBA for Experienced Professionals (EPGP)", P("epgp"), [
            ("Programme Structure", "page.html?id=epgp-programme-structure"),
            ("International Immersion", "page.html?id=epgp-international-immersion"),
            ("Fees and Scholarships", "page.html?id=epgp-fees-and-scholarships"),
            ("Placements", "page.html?id=epgp-placements"),
            ("EPGP in the News", "page.html?id=epgp-in-the-news"),
            ("EPGP Seminar Series", "page.html?id=epgp-seminar-series")]),
        ("MBA (Business Analytics) – PGPBA", P("pgpba"), [
            ("Programme Structure", "page.html?id=pgpba-programme-structure"),
            ("Student Exchange Programme", "page.html?id=pgpba-student-exchange-programme"),
            ("Financial Aid and Scholarships", "page.html?id=pgpba-financial-aid-and-scholarships")]),
        ("MBA, Two-year Programme (PGP)", P("pgp"), [
            ("Programme Structure", "page.html?id=pgp-programme-structure"),
            ("Student Exchange Programme", "page.html?id=pgp-student-exchange-programme"),
            ("Student Exchange fact sheet", "page.html?id=pgp-student-exchange-fact-sheet"),
            ("Dual / Double Degree Programmes", "page.html?id=pgp-dual-double-degree-programmes"),
            ("Financial Aid and Scholarships", "page.html?id=pgp-financial-aid-and-scholarships"),
            ("Student Affairs Council", "page.html?id=pgp-student-affairs-council"),
            ("Testimonials", "page.html?id=pgp-testimonials")]),
    ]},
    {"h": "UG Programmes", "links": [
        ("BBA in Digital Business and Entrepreneurship (BBA DBE)", P("bba-dbe"), [
            ("BBA DBE website", "page.html?id=bba-dbe-website")]),
        ("BSc Honours – Economics", P("bsc-economics"), [
            ("Programme page on ug.iimb.ac.in", "page.html?id=bsc-economics-ug-page")]),
        ("BSc Honours – Data Sciences", P("bsc-data-sciences"), [
            ("Programme page on ug.iimb.ac.in", "page.html?id=bsc-data-sciences-ug-page")]),
    ]},
    {"h": "Executive Education", "links": [
        ("Executive Education Programmes", P("executive-education"), [
            ("All programmes", "page.html?id=executive-education-all-programmes"),
            ("Short Duration Programmes", "page.html?id=executive-education-short-duration-programmes"),
            ("Long Duration Programmes", "page.html?id=executive-education-long-duration-programmes"),
            ("Custom Programmes", "page.html?id=executive-education-custom-programmes"),
            ("EEP Alumni", "page.html?id=executive-education-eep-alumni"),
            ("FAQs", "page.html?id=executive-education-faqs")]),
        ("IIMBx", "https://iimbx.iimb.ac.in/"),
        ("Compare and find a programme", "programmes.html#track"),
        ("All programmes at a glance", "programmes.html#glance"),
    ]},
    {"h": "Certificate Programmes", "links": [
        ("N. S. Ramaswamy Pre-doctoral Fellowship (NSR Pre-doc)", P("nsr-predoc"), [
            ("Current Batch Profile", "page.html?id=nsr-predoc-current-batch-profile"),
            ("Testimonials", "page.html?id=nsr-predoc-testimonials"),
            ("FAQs", "page.html?id=nsr-predoc-faqs")]),
    ]},
    {"h": "Admission tests", "links": [
        ("CAT 2026", "https://iimcat.ac.in/"),
    ]},
]

ADMISSIONS = [
    {"h": "Degree Programmes", "links": [
        ("PhD admissions 2027", "page.html?id=admissions-phd"),
        ("PGP admissions", "page.html?id=admissions-pgp"),
        ("PGPBA admissions", "page.html?id=admissions-pgpba"),
        ("EPGP admissions", "page.html?id=admissions-epgp"),
        ("PGPEM admissions", "page.html?id=admissions-pgpem"),
        ("PGPPM admissions", "page.html?id=admissions-pgppm"),
    ]},
    {"h": "UG and Certificate Programmes", "links": [
        ("UG Admissions 2027 (BSc Honours)", "page.html?id=admissions-ug"),
        ("BBA DBE admissions", "page.html?id=bba-dbe-website"),
        ("NSR Pre-doc admission", "page.html?id=admissions-nsr-predoc"),
    ]},
    {"h": "Plan your application", "links": [
        ("Admissions 2027 overview", "admissions.html"),
        ("Information on appearing for IIMB Test", "page.html?id=information-on-appearing-for-iimb-test"),
        ("Four steps from interest to offer", "admissions.html#steps"),
        ("Admissions calendar", "admissions.html#dates"),
        ("Admissions FAQs", "admissions.html#faq"),
        ("Find your programme", "programmes.html#track"),
    ]},
]

A = lambda slug: f"faculty.html?area={slug}"
FACULTY = [
    {"h": "Institute Heads", "links": [
        ("Director-in-charge", "person.html?id=u-dinesh-kumar"),
        ("Dean Administration", "person.html?id=venkatesh-panchapagesan"),
        ("Dean Alumni Relations & Development", "person.html?id=vasanthi-srinivasan"),
        ("Dean Faculty", "person.html?id=sourav-mukherji"),
        ("Dean Programmes", "person.html?id=mukta-kulkarni"),
    ]},
    {"h": "Faculty", "links": [
        ("Faculty List A to Z", "faculty.html#directory"),
        ("Faculty List Area-Wise", "faculty.html#areas"),
        ("Faculty Overview", "faculty.html#overview"),
        ("Areas", "page.html?id=areas"),
        ("Faculty Profile Book", "page.html?id=faculty-profile-book"),
        ("Faculty Recruitments", "page.html?id=faculty-recruitments"),
        ("Thought Leadership Articles", "thought-leadership-articles.html"),
    ]},
]

# nav key -> (menu, intro line shown in the panel, where the panel's "view all" goes)
CENTRES = [
    # 14 Dec: grouped and ordered exactly as the iimb.ac.in Centres of Excellence menu
    {"h": "Centres of Excellence (With Fulltime Faculty)", "links": [
        ("Management Communication", "https://www.iimb.ac.in/cencomm/"),
        ("Public Policy", "centre.html?id=cpp"),
    ]},
    {"h": "Centres of Excellence", "links": [
        ("Capital Markets & Risk Management", "https://www.iimb.ac.in/ccmrm/"),
        ("Corporate Governance & Sustainability", "https://www.iimb.ac.in/ccgs/"),
        ("Digital Public Goods", "https://www.iimb.ac.in/cdpg/"),
        ("Health Economics and Policy", "https://www.iimb.ac.in/chep/"),
        ("Israel", "centre.html?id=israel-centre"),
        ("Mizuho India Japan Study Centre", "https://www.iimb.ac.in/mijsc/"),
        ("NSRCEL", "https://www.nsrcel.org/"),
        ("Software & IT Management", "centre.html?id=csitm"),
        ("Supply Chain Management", "centre.html?id=scmc"),
        ("Teaching & Learning", "centre.html?id=ctl"),
        ("Tony James Centre for Private Equity and Venture Capital", "https://www.iimb.ac.in/tony-james-centre/"),
    ]},
    {"h": "IIMB Initiatives", "links": [
        ("Behavioural Sciences Lab", "centre.html?id=behavioural-lab"),
        ("Consumer Insights", "centre.html?id=consumer-insights"),
        ("Data Centre & Analytics Lab", "https://www.iimb.ac.in/centres-of-excellence/initiatives/dcal"),
        ("PHC4UHC", "https://www.iimb.ac.in/phc4uhc/"),
        ("Real Estate Research", "https://www.iimb.ac.in/reri/"),
    ]},
]

RESEARCH = [
    {"h": "R&P Links", "links": [
        ("Journal Publications", "research-list.html?id=journal"),
        ("Books", "research-list.html?id=books"),
        ("Annual Reports", "research-list.html?id=reports"),
        ("Working Papers", "research-list.html?id=working-papers"),
        ("Management Cases (HBP, IVEY)", "research-list.html?id=cases"),
    ]},
    {"h": "Research Projects", "links": [
        ("Internal Research Projects", "research-list.html?id=internal"),
        ("External Research Projects", "research-list.html?id=external"),
    ]},
    {"h": "Read and watch", "links": [
        ("Journal Articles", "research-list.html?id=stories"),
        ("Research Video", "research-list.html?id=videos"),
    ]},
    {"h": "Journal", "links": [
        ("IIMB Management Review", "imr.html"),
    ]},
]

# Join & Grow @ IIMB (9 Dec 2026): the four links of the official top bar for people who want to work with IIMB or
# stay part of it, each a page of join.html
JOIN = [
    {"h": "Work at IIMB", "links": [
        ("Faculty Recruitments", "join.html?id=faculty"),
        ("Job Opportunities", "join.html?id=jobs"),
    ]},
    {"h": "Hire and connect", "links": [
        ("For Recruiters", "join.html?id=recruiters"),
        ("Alumni", "join.html?id=alumni"),
    ]},
]

MENUS = {
    "about": (ABOUT, "The institution: governance, policies, life on campus and IIMB's global links.", ("About IIMB", "about.html")),
    "programmes": (PROGRAMMES, "Programme details: degree, undergraduate, certificate and executive programmes. Admissions are a separate menu.", ("All programmes", "programmes.html")),
    "admissions": (ADMISSIONS, "Admissions 2027: every programme's admissions, the IIMB Test, dates and help planning your application.", ("Admissions 2027", "admissions.html")),
    "centres": (CENTRES, "Centres of Excellence and initiatives at IIMB.", ("Centres of Excellence", "centres.html")),
    "research": (RESEARCH, "Research & Publications at IIMB: journal publications, books, annual reports, working papers, cases and research projects.", ("Research & Publications", "research.html")),
    "join": (JOIN, "Careers at IIMB, hiring IIMB graduates, and the IIMB Alumni Association.", ("Join & Grow @ IIMB", "join.html")),
    "faculty": (FACULTY, "109 faculty across 11 academic areas, the institute heads, and faculty resources.", ("Faculty List A to Z", "faculty.html")),
}
