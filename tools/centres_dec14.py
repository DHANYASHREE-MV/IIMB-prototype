"""14 Dec 2026 refresh of the Centres of Excellence, matched to https://www.iimb.ac.in/centres-of-excellence as it now
stands: 13 centres (CHEP added, at iimb.ac.in/chep/) and the five initiatives in the official menu.

Pages are NOT downloaded here. They are read in an iimb.ac.in tab of the app's browser and saved into
research/scrape-centres/raw-dec14 (one file per URL, named like centres_dec06's cache). This script works only from
those saved copies, using centres_dec06's extraction unchanged, and writes the URLs it still needs to
research/scrape-centres/missing-dec14.json. Run it until that list is empty.
Run: python tools/centres_dec14.py [id ...]"""
import os, sys, json, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import centres_dec06 as C

C.RAW = os.path.join(C.ROOT, "research", "scrape-centres", "raw-dec14")
MISSING = os.path.join(C.ROOT, "research", "scrape-centres", "missing-dec14.json")
os.makedirs(C.RAW, exist_ok=True)
need = []


def offline_fetch(url, tries=0):
    f = os.path.join(C.RAW, hashlib.md5(url.encode()).hexdigest()[:16] + ".html")
    if os.path.exists(f):
        return open(f, encoding="utf8", errors="replace").read()
    need.append(url)
    return ""


C.fetch = offline_fetch
S = C.S
C.CENTRES = [
    ("ccmrm", "Centre for Capital Markets and Risk Management", "centre", S + "ccmrm/", S + "ccmrm/"),
    ("ccgs", "Centre for Corporate Governance and Sustainability (CCGS)", "centre", S + "ccgs/", S + "ccgs/"),
    ("cencomm", "Centre for Management Communication", "centre", S + "cencomm/", S + "cencomm/"),
    ("cdpg", "Centre for Digital Public Goods (CDPG)", "centre", S + "cdpg/", S + "cdpg/"),
    ("cpp", "Centre for Public Policy", "centre", S + "centres-of-excellence/cpp", S + "centres-of-excellence/cpp"),
    ("csitm", "Centre for Software and Information Technology Management", "centre", S + "centres-of-excellence/csitm", S + "centres-of-excellence/csitm"),
    ("scmc", "Center for Supply Chain Management", "centre", S + "centres-of-excellence/scmc", S + "centres-of-excellence/scmc"),
    ("ctl", "Centre for Teaching and Learning", "centre", S + "centres-of-excellence/ctl", S + "centres-of-excellence/ctl"),
    ("mijsc", "Mizuho India Japan Study Centre", "centre", S + "mijsc/", S + "mijsc/"),
    ("israel-centre", "Israel Centre", "centre", S + "centres-of-excellence/israel-centre", S + "centres-of-excellence/israel-centre"),
    ("nsrcel", "NSRCEL", "centre", "https://www.nsrcel.org/", "https://www.nsrcel.org/__landing_only__"),
    ("tony-james", "Tony James Centre for Private Equity and Venture Capital", "centre", S + "tony-james-centre/", S + "tony-james-centre/"),
    ("chep", "Centre for Health Economics and Policy (CHEP)", "centre", S + "chep/", S + "chep/"),
    ("behavioural-lab", "Behavioural Sciences Lab", "initiative", S + "centres-of-excellence/initiatives/behavioural-lab", S + "centres-of-excellence/initiatives/behavioural-lab"),
    ("consumer-insights", "Consumer Insights", "initiative", S + "centres-of-excellence/initiatives/consumer-insights", S + "centres-of-excellence/initiatives/consumer-insights"),
    ("dcal", "Data Centre & Analytics Lab", "initiative", S + "centres-of-excellence/initiatives/dcal", S + "centres-of-excellence/initiatives/dcal"),
    ("phc4uhc", "PHC4UHC", "initiative", S + "phc4uhc/", S + "phc4uhc/"),
    ("reri", "Real Estate Research", "initiative", S + "reri/", S + "reri/"),
]

if __name__ == "__main__":
    C.main()
    miss = sorted(set(need))
    json.dump(miss, open(MISSING, "w", encoding="utf8"), indent=0)
    print("missing", len(miss))
