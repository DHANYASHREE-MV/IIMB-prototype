"""Main-menu dropdowns, after the official iimb.ac.in mega menu (read 20 Nov 2026, research/scrape-nov20).
Names follow the official menu. A link goes to a page of this concept where one exists; otherwise to the official
page (marked external). Admissions is its own section, kept apart from the programme details, as on iimb.ac.in.

Each menu: list of groups {h, links: [(label, href)], wide?}. Programme links may carry sub-pages:
(label, href, [(sub-label, sub-href), ...]) — shown in the Programmes flyout."""

O = "https://www.iimb.ac.in"

ABOUT = [
    {"h": "About IIMB", "links": [
        ("About IIMB", "about.html"),
        ("Board", "about.html#leadership"),
        ("Chairperson's Message", O + "/message-from-the-Chairperson"),
        ("Director-in-charge", "person.html?id=u-dinesh-kumar"),
        ("IIM Act and Rules", "about.html#act"),
        ("IIMB Regulations", O + "/sites/default/files/inline-files/IIMB-Regulations-Gazetted-31.08.2023.pdf"),
        ("IIMB Brochure", O + "/sites/default/files/inline-files/IIMB-Brochure-2024.pdf"),
        ("IIMB Archives", O + "/archives/"),
        ("IIMB Policies", O + "/about-institute/iimb-policy"),
        ("Library", "https://library.iimb.ac.in/library"),
    ]},
    {"h": "Life @IIMB", "links": [
        ("Life @IIMB", "campus.html"),
        ("Photo Gallery", O + "/node/9855"),
        ("Student Welfare Office", O + "/about-institute/life-iimb/swo"),
        ("Anti-ragging Policy", O + "/sites/default/files/inline-files/Anti-ragging-IIMB_1.pdf"),
        ("Office of Diversity and Inclusion", O + "/about-institute/equal-opportunity"),
        ("Policy for Sexual Harassment-Free Campus", O + "/sites/default/files/inline-files/Policy-Sexual-Harassment-Free-Campus-IIMB.pdf"),
        ("Internal Committee", O + "/about-institute/iimb-policy"),
    ]},
    {"h": "Sustainability and global links", "links": [
        ("Sustainability", "about.html#sustainability"),
        ("The Green Playbook", O + "/sites/default/files/inline-files/Green-Events_Playbook.pdf"),
        ("Internationalization", O + "/internationalization"),
        ("Internationalization Brochure", O + "/sites/default/files/inline-files/Internationalization-Brochure-2026.pdf"),
        ("Council on Business & Society (CoBS)", O + "/iimb-joins-cobs"),
        ("Global Network for Advanced Management (GNAM)", O + "/gnam/"),
    ]},
]

P = lambda pid: f"programme.html?id={pid}"
PROGRAMMES = [
    {"h": "Degree-Granting Programmes", "links": [
        ("Doctor of Philosophy (PhD)", P("phd"), [
            ("Programme objectives", O + "/programmes/doctoral-programme/overview"),
            ("Message from the Chairperson", O + "/programmes/doctoral-programme/message_chairperson"),
            ("Specializations", O + "/programmes/doctoral-programme/specializations"),
            ("Students", O + "/programmes/doctoral-programme/students"),
            ("Achievements", O + "/programmes/doctoral-programme/achievements"),
            ("Institute Research Award 2026", O + "/programmes/doctoral-programme/research-award-2026"),
            ("Alumni", O + "/programmes/doctoral-programme/alumni"),
            ("Research Exchange Visit", O + "/programmes/doctoral-programme/rev"),
            ("Research Excellence and Recognition", O + "/programmes/doctoral-programme/in-the-news"),
            ("Joint Brown Bag Seminar series", O + "/programmes/doctoral-programme/joint-bbs-series"),
            ("Events", O + "/programmes/doctoral-programme/phd-events"),
            ("FAQs", O + "/programmes/doctoral-programme/faqs"),
            ("Contact us", O + "/programmes/doctoral-programme/contact-us")]),
        ("Master of Management Studies (Public Policy) – PGPPM", P("pgppm"), [
            ("Programme Structure", O + "/programmes/pgppm/program-structure"),
            ("Policy Talk Series", O + "/programmes/pgppm/policy-speak-series"),
            ("FAQs", O + "/programmes/pgppm/faqs"),
            ("Contact us", O + "/programmes/pgppm/contact")]),
        ("MBA for Working Professionals (PGPEM)", P("pgpem"), [
            ("Programme Structure", O + "/programmes/pgpem/structure-curriculum"),
            ("International Exposure", O + "/programmes/pgpem/pgpem-international-exposure"),
            ("Testimonials", O + "/programmes/pgpem/testimonials"),
            ("Contact us", O + "/programmes/pgpem/contact-us")]),
        ("MBA for Experienced Professionals (EPGP)", P("epgp"), [
            ("Programme Structure", O + "/programmes/epgp/programme-structure"),
            ("International Immersion", O + "/programmes/epgp/epgp-international-immersion"),
            ("Fees and Scholarships", O + "/programmes/epgp/financial-aid-scholarships"),
            ("Placements", O + "/programmes/epgp/placement"),
            ("EPGP in the News", O + "/programmes/epgp/epgp-in-news"),
            ("EPGP Seminar Series", O + "/programmes/epgp/epgp-seminar-series-2025-26")]),
        ("MBA (Business Analytics) – PGPBA", P("pgpba"), [
            ("Programme Structure", O + "/programmes/pgpba/programme-structure"),
            ("Student Exchange Programme", O + "/programmes/pgpba/student-exchange-programme"),
            ("Financial Aid and Scholarships", O + "/programmes/pgpba/financial-aid-scholarships")]),
        ("MBA, Two-year Programme (PGP)", P("pgp"), [
            ("Programme Structure", O + "/programmes/pgp/programme-structure"),
            ("Student Exchange Programme", O + "/programmes/pgp/student-exchange-programme"),
            ("Student Exchange fact sheet", O + "/programmes/pgp/student-exchange-programme/fact-sheet"),
            ("Dual / Double Degree Programmes", O + "/programmes/pgp/dd-programmes"),
            ("Financial Aid and Scholarships", O + "/programmes/pgp/financial-aid-scholarships"),
            ("Student Affairs Council", O + "/programmes/pgp/student-affairs-council"),
            ("Testimonials", O + "/programmes/pgp/pgp-testimonials")]),
    ]},
    {"h": "Certificate Programmes", "links": [
        ("N. S. Ramaswamy Pre-doctoral Fellowship (NSR Pre-doc)", P("nsr-predoc"), [
            ("Current Batch Profile", O + "/programmes/nsrpredoc/batch-profile"),
            ("Testimonials", O + "/programmes/nsrpredoc/testimonials"),
            ("FAQs", O + "/programmes/nsrpredoc/faqs")]),
    ]},
    {"h": "UG Programmes", "links": [
        ("BBA in Digital Business and Entrepreneurship (BBA DBE)", P("bba-dbe"), [
            ("BBA DBE website", "https://dbe.iimb.ac.in/")]),
        ("BSc Honours – Economics", P("bsc-economics"), [
            ("Programme page on ug.iimb.ac.in", "https://ug.iimb.ac.in/programmes/bsc-economics/")]),
        ("BSc Honours – Data Sciences", P("bsc-data-sciences"), [
            ("Programme page on ug.iimb.ac.in", "https://ug.iimb.ac.in/programmes/bsc-honours-data-sciences/")]),
    ]},
    {"h": "Executive Education", "links": [
        ("Executive Education Programmes", P("executive-education"), [
            ("All programmes", "https://eep.iimb.ac.in/all-programs"),
            ("Short Duration Programmes", "https://eep.iimb.ac.in/short-duration-programmes"),
            ("Long Duration Programmes", "https://eep.iimb.ac.in/long-duration-programmes"),
            ("Custom Programmes", "https://eep.iimb.ac.in/custom-programmes"),
            ("EEP Alumni", "https://eep.iimb.ac.in/eep-alumni"),
            ("FAQs", "https://eep.iimb.ac.in/faqs")]),
        ("Compare and find a programme", "programmes.html#track"),
        ("All programmes at a glance", "programmes.html#glance"),
    ]},
]

ADMISSIONS = [
    {"h": "Degree Programmes", "links": [
        ("PhD admissions 2027", O + "/doctoral-programme-admission"),
        ("PGP admissions", O + "/admissions/pgp-admissions"),
        ("PGPBA admissions", O + "/admissions/pgpba-admissions"),
        ("EPGP admissions", O + "/epgp-admissions"),
        ("PGPEM admissions", O + "/admissions/pgpem-admissions"),
        ("PGPPM admissions", O + "/admissions/pgppm-admissions"),
    ]},
    {"h": "UG and Certificate Programmes", "links": [
        ("UG Admissions 2027 (BSc Honours)", "https://ug.iimb.ac.in/ug-admissions-2027/"),
        ("BBA DBE admissions", "https://dbe.iimb.ac.in/"),
        ("NSR Pre-doc admission", O + "/admissions/nsrpredoc-admission"),
    ]},
    {"h": "Plan your application", "links": [
        ("Admissions 2027 overview", O + "/admissions"),
        ("Information on appearing for IIMB Test", O + "/node/11966"),
        ("Four steps from interest to offer", "programmes.html#steps"),
        ("Admissions calendar", "programmes.html#dates"),
        ("Admissions FAQs", "programmes.html#faq"),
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
        ("Areas", O + "/areas"),
        ("Faculty Profile Book", O + "/sites/default/files/faculty-profile-2026/#p=1"),
        ("Faculty Recruitments", O + "/faculty-recruitments"),
        ("Thought Leadership Articles", O + "/iimb-faculty-write-thought-leadership-articles"),
    ]},
    {"h": "Faculty List Area-Wise", "links": [
        ("Decision Sciences", A("decision-sciences")),
        ("Economics", A("economics")),
        ("Entrepreneurship", A("entrepreneurship")),
        ("Finance & Accounting", A("finance-accounting")),
        ("Information Systems", A("information-systems")),
        ("Management Communication", A("management-communication")),
        ("Marketing", A("marketing")),
        ("Organizational Behavior & Human Resources Management", A("organisational-behaviour-hrm")),
        ("Production & Operations Management", A("production-operations-management")),
        ("Public Policy", A("public-policy")),
        ("Strategy", A("strategy")),
    ]},
]

# nav key -> (menu, intro line shown in the panel, where the panel's "view all" goes)
MENUS = {
    "about": (ABOUT, "The institution: governance, policies, life on campus and IIMB's global links.", ("About IIMB", "about.html")),
    "programmes": (PROGRAMMES, "Programme details. Hover or focus a programme to see its pages; admissions are a separate menu.", ("All programmes", "programmes.html")),
    "admissions": (ADMISSIONS, "Admissions 2027: each programme's official admissions page, and help planning your application.", ("Admission steps", "programmes.html#steps")),
    "faculty": (FACULTY, "109 faculty across 11 academic areas, the institute heads, and faculty resources.", ("Faculty List A to Z", "faculty.html")),
}
