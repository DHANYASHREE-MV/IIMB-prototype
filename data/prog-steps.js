/* Programmes page (25 Nov 2026).
   progOfficial: each programme as the official Programmes page lists it (iimb.ac.in/programmes, read 21 Nov 2026):
   duration, eligibility, the descriptive line and the degree granted.
   progSteps: four steps from interest to offer, per programme, from each programme's 2027 admission procedure
   (the scraped official documents, in-site at page.html?id=<src>). Dates marked tentative are tentative there too. */
window.IIMB = window.IIMB || {};

IIMB.progOfficial = {
  "pgp": { dur: "Two-year fulltime", elig: "Bachelor’s Degree", line: "The programme revolves around the principle that world-class business leaders are not mass-produced; they are nurtured in a practical application-oriented, user-friendly environment.", grant: "Master of Business Administration" },
  "pgpba": { dur: "Two-year fulltime", elig: "Bachelor’s Degree", line: "Students learn to define business problems using analytical tools and techniques to identify patterns, gain insights, develop strategies and make better decisions.", grant: "Master of Business Administration (Business Analytics)" },
  "epgp": { dur: "One-year fulltime", elig: "Bachelor’s Degree, Minimum 5 Years of work experience after graduation", line: "Designed for experienced professionals, this one-year MBA prepares them for senior management roles.", grant: "Master of Business Administration" },
  "pgpem": { dur: "Two-year Programme for Working Professionals", elig: "Bachelor’s Degree, Minimum 6 Years of work experience after graduation", line: "Designed for working professionals, the programme helps them strengthen their network with on-campus weekend sessions.", grant: "Master of Business Administration" },
  "pgppm": { dur: "14 Months Programme for Working Professionals offered in a hybrid-format with online and on-campus components", elig: "Bachelor’s Degree, Minimum 5 Years of work experience after graduation", line: "Designed for working professionals from the civil services, social, infrastructural, CSR, consulting, and other service sectors.", grant: "Master of Management Studies (Public Policy)" },
  "phd": { dur: "Five-year fulltime", elig: "Master’s Degree", line: "We train individuals who will excel in their area of research through publication of high-quality work of international standard.", grant: "Doctor of Philosophy" },
  "bsc-data-sciences": { dur: "Four-year fulltime residential programme", elig: "A pass in Class XII or equivalent from a recognized board. Mathematics in Class XII with a minimum of 60% marks. Admission is contingent upon qualifying a national-level entrance examination and a personal interview.", line: "A full-time undergraduate Data Sciences programme (with an Economics minor), the degree blends rigorous training in stochastic processes, algorithms, data structures, and psychology with applied business learning.", grant: "Bachelor of Science (Honours) in Data Sciences" },
  "bsc-economics": { dur: "Four-year fulltime residential programme", elig: "A pass in Class XII or equivalent from a recognized board. Mathematics in Class XII with a minimum of 60% marks. Admission is contingent upon qualifying a national-level entrance examination and a personal interview.", line: "A full-time undergraduate Economics programme (with a Data Science minor), the degree combines economic theory with statistical inference, econometrics, and behavioural insights, underpinned by data mining and applied business learning.", grant: "Bachelor of Science (Honours) in Economics" },
  "bba-dbe": { line: "This is an online, innovative, market-aligned three-year degree programme." },
  "nsr-predoc": { line: "The N. S. Ramaswamy Pre-doctoral Fellowship is a highly selective programme instituted with the aim to increase social diversity of management academia in India." }
};

IIMB.progSteps = {
  "pgp": { src: "pgp-admissions-process-2027", t: "PGP 2027–29", steps: [
    ["Take CAT 2026", "A bachelor’s degree with at least 50% (45% for SC, ST and PwBD), or a completed CA, CS, ICWA (CMA) or FIAI, and a CAT score valid on the day you apply."],
    ["Apply online", "Transcripts, a statement of purpose and two online references. The first shortlist needs a positive raw score and the cut-off percentile in every CAT section."],
    ["Writing test and interview", "Shortlisted candidates write a note in a Written Ability Test of about 30 minutes and have a Personal Interview, on the same day and at the same place."],
    ["Offer", "Offers in each category go strictly by the post-interview score: interview 40, CAT 25, writing test 10, work experience 10, and 5 each for Class 10, Class 12 and the degree."] ] },
  "pgpba": { src: "pgpba-admissions-process-2027", t: "PGPBA 2027–29", steps: [
    ["Take CAT 2026", "A bachelor’s degree with at least 50% (45% for SC, ST and PwBD), or CA, ICWA or CS after Class XII with the same minimum, and a valid CAT score."],
    ["Apply online", "The shortlist weighs the quantitative sections most: of the 55 CAT points before the interview, QA carries 22, DILR 20 and VARC 13."],
    ["Writing test and interview", "A 30-minute Written Ability Test and a Personal Interview on the same day. Shortlisted for both PGP and PGPBA? You attend one common interview."],
    ["Offer", "Offers in each category are made on the post-interview composite score, in which the interview carries the most weight."] ] },
  "epgp": { src: "admissions-epgp-admissions-admission-process", t: "EPGP 2027–28", steps: [
    ["Take the GMAT or GRE", "A bachelor’s degree with at least 50% (45% for SC, ST and PwD), at least five years’ work experience (preferably under twelve) by 31 March 2027, and a valid GMAT or GRE score. At-home online scores are not accepted."],
    ["Apply in one of two rounds", "The online application with transcripts, a statement of purpose, work-experience letters and two online references, one preferably from your current employer."],
    ["Interview", "Complete applications that meet the criteria are shortlisted; shortlisted candidates are called for an interview, with a writing ability test."],
    ["Offer", "A composite score of academics, GMAT or GRE, quality of work experience, the writing test and the interview decides offers, which depend on the seats available."] ] },
  "pgpem": { src: "admissions-pgpem-admissions-admission-process", t: "PGPEM 2027–29", steps: [
    ["Choose a test", "CAT, GMAT, GRE or the IIMB Test (25 October 2026 or 31 January 2027). You need a bachelor’s degree with at least 50% and six years’ full-time work experience by 31 March 2027."],
    ["Apply in Round 1 or Round 2", "One round only: applying in both disqualifies you. The application fee is Rs 1,500, with two online references, one preferably from your employer."],
    ["Interview and writing test", "Complete applications that meet the criteria are shortlisted, and shortlisted candidates are called for an interview and a writing ability test."],
    ["Offer", "Offers are made on a composite score of several factors, subject to the seats available and the minimum cut-offs set by the Admissions Committee."] ] },
  "pgppm": { src: "pgppm-open-candidates-admissions-process-2027", t: "PGPPM 2027 (open route)", steps: [
    ["Choose a test", "CAT 2026, GMAT, GRE or the IIMB Test on 31 January 2027, with at least five years’ full-time work experience by 31 July 2027, preferably in public policy. Government officers apply through the DoPT route."],
    ["Apply online", "Applications run from 2 November 2026 to 27 January 2027, 5 pm IST. The fee is Rs 2,000, plus Rs 1,200 for those taking the IIMB Test."],
    ["Interview and case analysis", "Shortlisting weighs academics, work experience, test scores and aptitude in public systems. Interviews are in Bengaluru or New Delhi, with a case analysis on the same day."],
    ["Offer", "Offers depend on the seats available and a minimum cut-off on the composite score."] ] },
  "phd": { src: "phd-overall-admission-process-2027", t: "PhD 2027", steps: [
    ["Take an accepted test", "A master’s degree or an accepted equivalent, and a valid score from a test accepted for your area, such as GMAT, GRE or the IIMB Test, valid on 25 January 2027."],
    ["Apply to an area", "Submit the online application to your area of specialisation. Each area sets its own process from here."],
    ["Area test and technical interview", "Economics tests every eligible applicant before shortlisting; Public Policy tests its shortlist; Strategy has no area test, only the technical interview."],
    ["Offer", "Offer letters on 20 March 2027, to be accepted by 26 March 2027, followed by the PhD prep programme from the last week of May."] ] },
  "bsc": { src: "ug-wp-content-uploads-2026-10-ug-admissions-process-2026", t: "BSc (Hons) 2027–31", steps: [
    ["Take the UG Admission Test", "A pass in Class XII with Mathematics in Classes XI and XII at the marks the notification sets, and an age of 20 or under on 1 August 2027. The test is computer-based, with 60 multiple-choice questions."],
    ["Apply online", "The first shortlist needs a positive score and the cut-off percentile in all three sections. The pre-interview score: test 70, Class 10 overall 15, Class 10 Mathematics 10, gender diversity 5."],
    ["Personal interview", "Shortlisted candidates are interviewed in selected cities in the second and third weeks of January 2027 (tentative)."],
    ["Offer", "Offers are made strictly on the post-interview score; offers and the waitlist follow in the third week of February 2027 (tentative)."] ] },
  "nsr-predoc": { src: "pre-doc-admission-process-2027", t: "NSR Pre-doc 2027", steps: [
    ["Check you are eligible", "Meet the minimum marks or CGPA; applicants holding or pursuing a doctorate cannot apply. Pick up to two areas of specialisation."],
    ["Apply online", "Applications run from 16 November 2026 to 8 February 2027, 5 pm IST. The fee is Rs 500."],
    ["Online interview", "Applications are evaluated and a shortlist is called for a personal interview, held online on 15–17 March 2027."],
    ["Fellowship offer", "Offers on 26 March 2027 (tentative), to be accepted by 2 April 2027. Each fellow is mentored by a full-time IIMB faculty member."] ] }
};
IIMB.progStepsOrder = [["pgp", "PGP"], ["pgpba", "PGPBA"], ["epgp", "EPGP"], ["pgpem", "PGPEM"], ["pgppm", "PGPPM"], ["phd", "PhD"], ["bsc", "BSc (Hons)"], ["nsr-predoc", "NSR Pre-doc"]];
