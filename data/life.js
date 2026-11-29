/* Campus life content (25 Nov 2026). Text from the official Life @IIMB and Student Life and Activities pages
   (iimb.ac.in/about-institute/life-iimb and .../student-life, read 25 Nov 2026) and the facilities section of the
   iimb.ac.in homepage. Photographs are keys in IIMB.photos (data/life-photos.js and data/photos.js). */
window.IIMB = window.IIMB || {};
IIMB.sources = IIMB.sources || {};
IIMB.sources.lifeIimb = { t: "Life @IIMB", u: "https://www.iimb.ac.in/about-institute/life-iimb" };
IIMB.sources.studentLife = { t: "Student Life and Activities", u: "https://www.iimb.ac.in/about-institute/life-iimb/student-life" };

/* Home page: Campus facilities (Computing Facilities removed at IIMB's request, 25 Nov 2026). */
IIMB.facilitiesHome = [
  { k: "Library", img: "lib-floor", u: "page.html?id=library",
    d: "The library is home to an exceptional collection of world-class books by renowned authors, a rarity in most institutions." },
  { k: "Auditorium", img: "life-audit", u: "campus.html#learn",
    d: "IIM Bangalore boasts one of the finest auditoriums for teaching of all kinds, offering a top-notch learning environment." },
  { k: "Sports Facilities", img: "life-basketball", u: "campus.html#sport",
    d: "With a strong focus on the overall development of the student’s personality, IIMB has robust sporting infrastructure: soccer, cricket, tennis, basketball, volleyball, throwball, badminton and indoor games." },
  { k: "Student Accommodation", img: "life-room", u: "campus.html#living",
    d: "Student accommodation at IIMB offers comfort and community, a nurturing environment that supports every student’s intellectual journey." },
  { k: "Cafeteria", img: "life-dining", u: "campus.html#food",
    d: "The IIMB Cafeteria caters to a diverse spectrum of palates, and student services ensure that every need, academic or personal, is met with care." },
  { k: "Music Room", img: "life-music", u: "campus.html#arts",
    d: "IIMB values music deeply, guiding students in playing instruments and in using music to cultivate calm." }
];

/* Campus Life page */
IIMB.life = {
  hero: "gal-courtyard",
  dek: "Life at IIMB extends far beyond the classroom. Clubs, festivals, sport and music on a hundred-acre campus of stone and green on Bannerghatta Road.",
  statement: "Our students are encouraged to explore their interests, build networks, develop leadership skills and, in the meantime, form lifelong friendships through an abundance of extracurricular activities.",
  facts: [ { v: "1400+", l: "Students" }, { v: "52+", l: "Student clubs" }, { v: "20+", l: "Annual events" }, { v: "96%", l: "Event participation" } ],
  chapters: [
    { id: "clubs", k: "Clubs and community", photos: ["ug-steps", "life-cafe", "life-art"],
      d: "There is something for everyone, whether you are passionate about finance, entrepreneurship, sports, the arts, or everything in between. More than fifty student-run clubs and committees organise the year.",
      points: ["Over 52 student clubs and organisations", "Clubs for finance, entrepreneurship, sport and the arts", "Networks and friendships that outlast the programme"] },
    { id: "sport", k: "Sport", photos: ["life-basketball", "life-hockey", "life-sangharsh"],
      d: "With a strong focus on the overall development of the student’s personality, IIMB has robust sporting infrastructure, with facilities for soccer, cricket, tennis, basketball, volleyball, throwball, badminton and indoor games.",
      points: ["Soccer, cricket and tennis", "Basketball, volleyball and throwball", "Badminton and indoor games"] },
    { id: "arts", k: "Music, theatre and art", photos: ["life-dhwani", "life-theatre", "life-music"],
      d: "IIMB values music deeply, guiding students in playing instruments and in using music to cultivate calm. Students stage plays in the open air, perform at the institute’s celebrations and fill the walls with their work.",
      points: ["A music room for practice and teaching", "Theatre and performance on open-air stages", "Student musicians at the institute’s celebrations"] },
    { id: "fests", k: "Festivals and annual events", photos: ["unmaad", "life-dance", "life-lamp"],
      d: "More than twenty annual events run through the year, with 96% of students taking part. Unmaad is the student festival; Yamini and Eximius, the entrepreneurship event, are among the annual fixtures.",
      points: ["Unmaad, the student festival", "Yamini, among the annual events", "Eximius, the annual entrepreneurship event"] },
    { id: "living", k: "Living on campus", photos: ["life-room", "life-hostel", "gal-walk"],
      d: "Student accommodation at IIMB offers comfort and community. The institute emphasises a nurturing environment that supports every student’s unique intellectual journey.",
      points: ["Furnished student rooms", "A residential campus of about 100 acres"] },
    { id: "food", k: "Food and the cafeteria", photos: ["life-dining", "life-serve", "life-dosa"],
      d: "The IIMB Cafeteria caters to a diverse spectrum of palates, and student services ensure that every need, academic or personal, is met with care.",
      points: ["A dining hall for everyday meals", "Evening dinners and food counters at events", "Menus for a diverse spectrum of palates"] },
    { id: "learn", k: "Library and learning spaces", photos: ["lib-floor", "life-audit", "gal-stair"],
      d: "IIM Bangalore boasts one of the finest auditoriums for teaching of all kinds. The library is home to an exceptional collection of world-class books by renowned authors, a rarity in most institutions.",
      points: ["The library, with print and digital collections", "An auditorium for teaching of all kinds", "Classrooms and study spaces across the academic blocks"],
      link: { t: "Visit the library pages", u: "page.html?id=library" } }
  ],
  /* 29 Nov 2026 redesign: "A day at IIMB" is an illustrative sequence of official photographs; each line is official text
     (Life @IIMB, Student Life, the homepage facilities section) or the photograph's own description. */
  day: [
    { t: "Morning", k: "Under the pergolas", img: "gal-pergola", d: "Long stone corridors under open pergolas, their edges thick with green planting." },
    { t: "Morning", k: "Between classes", img: "ug-walk", d: "Students on the campus road, between Doshi’s stone blocks and the trees." },
    { t: "Midday", k: "In the classroom", img: "life-audit", d: "One of the finest auditoriums for teaching of all kinds." },
    { t: "Afternoon", k: "At the library", img: "lib-floor", d: "An exceptional collection of world-class books by renowned authors, a rarity in most institutions." },
    { t: "Afternoon", k: "Lunch together", img: "life-dining", d: "The cafeteria caters to a diverse spectrum of palates." },
    { t: "Evening", k: "On the court", img: "life-basketball", d: "Soccer, cricket, tennis, basketball, volleyball, throwball, badminton and indoor games." },
    { t: "Evening", k: "Music and stage", img: "life-dhwani", d: "IIMB values music deeply, guiding students in playing instruments and in using music to cultivate calm." },
    { t: "Night", k: "Food counters at night", img: "life-serve", d: "Evening dinners and food counters at the institute’s events." },
    { t: "Night", k: "Festival nights", img: "life-dance", d: "More than twenty annual events run through the year, with 96% of students taking part." }
  ],
  ticker: ["Over 52 clubs", "Basketball", "Field hockey", "Dhwani", "Theatre in the open air", "Unmaad", "Yamini", "Eximius", "Sangharsh", "The library", "A hundred acres of green"],
  events: ["life-lamp", "life-dance", "life-cohort", "life-sangharsh", "life-feast", "life-theatre"],
  board: ["gal-pergola", "gal-walk", "gal-courtyard", "gal-canopy", "gal-tree", "gal-green", "gal-stair", "gal-lawn", "gal-block", "aerial-top", "corridor", "columns"],
  places: ["gal-pergola", "gal-canopy", "gal-green", "gal-lawn", "gal-block", "gal-tree", "gal-stair", "aerial-top"],
  support: [
    { k: "Student Welfare Office", d: "A dedicated resource for the overall well-being of students, with a spirit of inclusivity and connectedness.", u: "page.html?id=student-welfare-office" },
    { k: "Office of Diversity and Inclusion", d: "Stories and letters from specially abled students among IIM Bangalore’s graduates, and the institute’s work on inclusion.", u: "page.html?id=office-of-diversity-and-inclusion" },
    { k: "Anti-ragging Policy", d: "IIMB assures all students a learning environment free of ragging. The full policy.", u: "page.html?id=anti-ragging-policy" },
    { k: "Policy for a Sexual Harassment-Free Campus", d: "IIMB’s commitment to a campus free of sexual harassment. The full policy.", u: "page.html?id=policy-for-sexual-harassment-free-campus" },
    { k: "Photo Gallery", d: "The official photographs of the campus, in full.", u: "page.html?id=photo-gallery" }
  ],
  green: { img: "gal-canopy",
    lede: "Sustainability lies at the heart of IIMB’s infrastructure: rooftop solar installations, innovative water management and zero-waste initiatives." }
};
