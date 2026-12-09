"""Join & Grow @ IIMB (9 Dec 2026): data/join.js for join.html?id=faculty|jobs|recruiters|alumni.

Sources, read 9 December 2026:
  https://www.iimb.ac.in/faculty-recruitments (and its flipbook, sites/default/files/opportunities-slideshow/)
  https://www.iimb.ac.in/job-opportunities, /jobs-administrative-positions, /academic-associate-positions, /research-positions
  https://www.iimb.ac.in/recruiters (parsed to research/scrape-dec9/rec.json)
  https://iimbaa.com/ and https://iimbaa.com/page/about_iimbaa-539 (research/scrape-dec9/alumni.json)
All text is the official wording; nothing is written new except headings that name a section."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, "research", "scrape-dec9")
O = "https://www.iimb.ac.in"

faculty = {
    "src": O + "/faculty-recruitments",
    "lede": "The Indian Institute of Management Bangalore (IIMB) invites applications from eligible candidates for faculty positions in all Areas at multiple levels:",
    "levels": [
        ["Assistant Professor", "Candidates applying for this position must demonstrate capability for carrying out high quality research and should have completed or be at the final stages of completing their PhD."],
        ["Associate Professor", "Candidates applying for this position should have a credible track record of research and teaching."],
        ["Professor", "Candidates applying for this position are expected to provide academic leadership in addition to the above capabilities."],
    ],
    "all": "All candidates are expected to contribute to the Institute's Postgraduate, Doctoral, and Executive Programmes.",
    "equity": "IIM Bangalore strongly encourages applications from qualified women and reserved category candidates. The Institute follows the Reservation Policy of the Government of India for candidates belonging to OBC (Other Backward Classes), SC/ST (Scheduled Caste, Scheduled Tribe), EWS (Economically Weaker Sections), and PwD (Persons with Disability). Indian Nationals or those with OCI/Dual Citizenship need to indicate the category (General/OBC/ SC/ST/ EWS /PwD) they belong to, in their application.",
    "apply": "https://faculty-recruitment.iimb.ac.in/login",
    "email": "dean.faculty@iimb.ac.in",
    "emailNote": "Any queries related to submitting applications or faculty recruitment may please be addressed to: dean.faculty@iimb.ac.in (Dean Faculty, IIM Bangalore).",
    "pack": ["a cover letter", "latest CV", "teaching statement", "list of three references", "an academic paper (or sample academic work)", "certificate if belonging to any reserved category"],
    "packLine": "Application should include a cover letter, latest CV, teaching statement, list of three references, an academic paper (or sample academic work) and certificate if belonging to any reserved category.",
    "opp": [
        "The Indian Institute of Management Bangalore (IIMB) is one of the top research-focused business schools in India, with 110 full-time faculty members, 1200 students, and more than 5000 Executive Education professionals. Our faculty and students benefit from a supportive environment and a tradition of fostering excellence in research, teaching, training, and consulting. We aim to advance ideas in business, government, and society in the areas of management, innovation, and entrepreneurship.",
        "IIM Bangalore campus has been listed as the 17th most significant post-war building in The New York Times Style Magazine. The city of Bangalore has a multi-ethnic, multi-religious cosmopolitan character, as well as a pleasant climate all year round and a vibrant entrepreneurial culture. Write to IMB's Dean of Faculty Professor U Dinesh Kumar for more information about opportunities at IIM Bangalore.",
    ],
    "figs": [["110", "full-time faculty members"], ["1200", "students"], ["5000+", "Executive Education professionals"]],
    "video": "GeAqPAqNzsY",
    # the flipbook's ten slides, their text as printed on each slide
    "reasons": [
        "IIM Bangalore is committed to attract and retain world class faculty talent. The school offers faculty academic freedom, adequate time for research and recognition of the work done and opportunities for professional development.",
        "IIMB has Faculty Chairs for both young and senior researchers, with generous grant support and salary supplements.",
        "Grants include a fully funded global conference and a domestic conference every year, seed funding for exploratory and case-based research apart from research project funding and Challenge grant for large-scale projects up to INR 15 lakh. There is also a Visiting Research Scholar Program.",
        "IIMB faculty can spend one day a week on consulting assignments.",
        "Members of the faculty who complete six years of service are entitled to a year's Sabbatical with full pay.",
        "IIMB offers substantial monetary incentives for publishing in top-tier journals.",
        "IIMB has campus housing with wireless connectivity and round the clock maintenance support.",
        "IIMB has excellent sports facilities, a state of the art gym and a green campus that promotes healthy living.",
        "IIMB provides medical coverage, which includes full hospitalization expenses for faculty and their dependents.",
        "IIMB is strategically located in the tech capital of India with ample career opportunities for your partner or spouse.",
    ],
    "flipbook": O + "/sites/default/files/opportunities-slideshow/",
}

CX = "https://fa-erno-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1"
jobs = {
    "src": O + "/job-opportunities",
    "lede": "The Indian Institute of Management Bangalore (IIMB) invites applications from eligible candidates for positions in the below mentioned Areas:",
    "portal": CX,
    "portalLine": "Interested candidates may fill the application on the specific jobs under the mentioned sections in the link below:",
    "equity": [
        "IIM Bangalore strongly encourages applications from qualified women and reserved category candidates.",
        "The Institute follows the Reservation Policy of the Government of India for candidates belonging to OBC (Other Backward Classes), SC/ST (Scheduled Caste, Scheduled Tribe), EWS (Economically Weaker Sections), and PwD (Persons with Disability).",
        "Indian Nationals or those with OCI/Dual Citizenship need to indicate the category (General/OBC/ SC/ST/ EWS /PwD) they belong to, in their application.",
    ],
    "help": "hrrecruitment@iimb.ac.in",
    "it": "ithelpdesk@iimb.ac.in",
    "areas": [
        {"id": "admin", "t": "Administrative Positions", "src": O + "/jobs-administrative-positions", "posts": [
            {"d": "07 December 2026", "t": "Head – Career Development Services", "jd": O + "/Dec-2026/web/sites/default/files/JD-Head-CDS-2026.pdf", "apply": CX + "/jobs/preview/325"}]},
        {"id": "aa", "t": "Academic Associate Positions", "src": O + "/academic-associate-positions", "posts": []},
        {"id": "research", "t": "Research Positions", "src": O + "/research-positions", "posts": [
            {"d": "26 November 2026", "t": "Research Associate - Macroeconomics and Applied Econometrics", "jd": O + "/sites/default/files/inline-files/JD-RA-Macroeconomics-Applied-Econometrics-2026.pdf", "apply": CX + "/jobs/preview/323"},
            {"d": "26 November 2026", "t": "Research Associate – The Tony James Centre for Private Equity and Venture Capital", "jd": O + "/sites/default/files/inline-files/JD-RA%E2%80%93Tony-James-Centre-2026.pdf", "apply": CX + "/jobs/preview/324"}]},
    ],
}

with open(os.path.join(R, "rec.json"), encoding="utf-8") as f:
    recruiters = json.load(f)
# the CDS Office cell lists two people on two lines; the parser joined them
for c in recruiters["contacts"]:
    if c["name"] == "Aruna Jaipal Asma Khanum":
        c["name"] = "Aruna Jaipal" + chr(10) + "Asma Khanum"
with open(os.path.join(R, "alumni.json"), encoding="utf-8") as f:
    alumni = json.load(f)

data = {"read": "9 December 2026", "faculty": faculty, "jobs": jobs, "recruiters": recruiters, "alumni": alumni}
out = os.path.join(ROOT, "data", "join.js")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("/* Join & Grow @ IIMB — built by tools/join_data.py from iimb.ac.in and iimbaa.com, read 9 December 2026 */\n")
    f.write("(window.IIMB = window.IIMB || {}).join = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("wrote", out, os.path.getsize(out))
