/* Annual Reports and NIRF, as published on iimb.ac.in (fetched 11 Dec 2026).
   ar ......... every annual report on iimb.ac.in/annual-reports; ed (edition) and bi (bilingual) only where the file name says so
   more ....... the other reports listed under Publications on iimb.ac.in
   nirf.docs .. the data submitted to India Rankings, from iimb.ac.in/nirf-india-rankings
   nirf.m ..... figures from "Data submitted to India Rankings 2026" (NIRF Management, IIMB_NIRF_2026.pdf); amounts in rupees
   nirf.s ..... figures from "Data Submitted to India Rankings 2026" (NIRF SDG, nirf-sdg-2026.pdf)
   nirf.facts . from the IIMB timeline on iimb.ac.in (data/institute.js) */
window.IIMB = window.IIMB || {};
IIMB.reports = {
  arSrc: "https://www.iimb.ac.in/annual-reports",
  ar: [
    { y: "2025-26", ed: 51, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/51st-Bilingual-Annual-Report-2025-26.pdf" },
    { y: "2024-25", ed: 50, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/50th-Bilingual-Annual-Report%202024-25.pdf" },
    { y: "2023-24", ed: 49, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/49th-Bilingual-Report-2023-2024.pdf" },
    { y: "2022-23", ed: 48, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/48th-Bilingual-Report-2022-2023.pdf" },
    { y: "2021-22", ed: 47, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/47th-Bilingual-Report-2021-2022.pdf" },
    { y: "2020-21", ed: 46, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/46th-Bilingual-Report-2020-2021.pdf" },
    { y: "2019-20", ed: 45, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/45th-Bilingual-Report-2019-2020.pdf" },
    { y: "2018-19", ed: 44, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/44th-Bilingual-Report.pdf" },
    { y: "2017-18", ed: 43, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/iimb_43nd_bilingual_annual_report.pdf" },
    { y: "2016-17", ed: 42, bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-images/IIMB_42nd_Bilingual_Annual_Report_Final.pdf" },
    { y: "2015-16", ed: 41, hi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/41st%20Hindi%20Annual%20Report%202015-2016.pdf" },
    { y: "2014-15", bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB%20Bilingual%20Annual%20Report%202014-2015%20websize.pdf" },
    { y: "2013-14", bi: 1, u: "https://www.iimb.ac.in/sites/default/files/inline-images/IIMB-Bilingual-Report-2013-14.pdf" },
    { y: "2012-13", u: "https://www.iimb.ac.in/sites/default/files/inline-images/IIMB-annual-report-2012-13.pdf" },
    { y: "2011-12", u: "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-Annual-Report-2011-12.pdf" },
    { y: "2010-11", u: "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-annual-report%202010-11.pdf" },
    { y: "2009-10", u: "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-Annual-Report-2009-10.pdf" }
  ],
  more: [
    ["IIMB Impact Report 2025", "https://www.iimb.ac.in/sites/default/files/IIMB-Impact-Report%202025/"],
    ["IIMB Sustainability Report 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/iimb-sustainability-report-2025.pdf"],
    ["Golden Jubilee Week Report", "https://www.iimb.ac.in/sites/default/files/inline-files/Golden-Jubilee-Week_Report.pdf"],
    ["Alumni Relations and Development Report", "https://www.iimb.ac.in/publications/alumni-relations-development-report"],
    ["Carbon Footprint Report", "https://www.iimb.ac.in/node/13522"],
    ["IIMB Review Committee Report", "https://www.iimb.ac.in/sites/default/files/2022-09/IIMB-Review-Committee-Report-2022.pdf"],
    ["History Project", "https://www.iimb.ac.in/publications/history-project"]
  ],
  nirf: {
    src: "https://www.iimb.ac.in/nirf-india-rankings",
    query: "nirfquery@iimb.ac.in",
    facts: [["#2", "in the Management category of NIRF India Rankings 2025", "4 September 2025"], ["No. 1", "in MHRD's National Institutional Ranking Framework (NIRF) in the inaugural year", "April 2016"]],
    docs: {
      m: [["India Rankings 2026", "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB_NIRF_2026.pdf"], ["India Rankings 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB_NIRF_2025.pdf"], ["India Rankings 2024", "https://www.iimb.ac.in/sites/default/files/inline-files/IIMB-Data-submitted-to-NIRF_2024.pdf"]],
      s: [["India Rankings 2026", "https://www.iimb.ac.in/sites/default/files/inline-files/nirf-sdg-2026.pdf"], ["India Rankings 2025", "https://www.iimb.ac.in/sites/default/files/inline-files/NIRF%20SDG_2025.pdf"]]
    },
    m: {
      intake: [["2024-25", 602], ["2023-24", 598]],
      strength: { total: 1206, male: 797, female: 409, inState: 72, outState: 1122, abroad: 12, ews: 127, sc: 573, feeState: 88, feeInst: 9, feePrivate: 6, feeNone: 597 },
      /* first-year intake year, intake, admitted, graduating year, graduated in time, placed, median salary (Rs), higher studies */
      place: [["2021-22", 528, 502, "2022-23", 502, 502, 3300000, 0], ["2022-23", 525, 525, "2023-24", 517, 517, 3250000, 0], ["2023-24", 598, 604, "2024-25", 589, 588, 3261000, 1]],
      phd: { now: 80, grad: [["2022-23", 16], ["2023-24", 22], ["2024-25", 18]] },
      years: ["2022-23", "2023-24", "2024-25"],
      sponsored: { n: [16, 18, 44], amt: [38324405, 105204229, 159739711] },
      consult: { n: [267, 233, 269], amt: [763829277, 631657932, 746885358] },
      edp: { n: [92, 78, 76], people: [2279, 4278, 2250], amt: [916094257, 985384141, 1029277103] },
      capex: [["Library (books, journals and e-resources)", [110473323, 123015483, 104745719]], ["Setting up or upgrading laboratories", [129913368, 66413464, 129892041]], ["Other capital assets (classrooms, seminar and conference halls)", [122488787, 16450788, 10277933]]],
      opex: [["Salaries (teaching and non-teaching staff)", [1348763225, 1095873016, 1331745923]], ["Academic infrastructure, consumables and running costs", [1511384981, 1198065519, 1454944031]], ["Seminars, conferences and workshops", [18594865, 22694503, 27186264]]],
      pcs: [["Lifts or ramps in buildings", "Yes, more than 80% of the buildings"], ["Walking aids, wheelchairs and transport between buildings", "Yes"], ["Specially designed toilets", "Yes, more than 80% of the buildings"]]
    },
    s: {
      years: ["2022-23", "2023-24", "2024-25"],
      energy: { kwh: [3707117, 3996469, 4175403], kwp: [290, 350, 350], gen: [415442, 466349, 493416], area: 1419269, led: 80,
        acts: ["Timer controlled pathway / Street Lights leading to reduction in energy consumption.", "Replacement of old Air conditioners with star rated inverter units resulting in efficient & minimal use of energy.", "Settling hot water temperature at 50 degree while using heat pumps resulting in optimised, energy-efficient water heating solutions."] },
      water: { treated: [63.58, 62.6, 62.6], taps: 2210, lowFlow: 1860, rwh: 341475, roof: 708159, pump: 290 },
      waste: { cols: ["Dry", "Wet"], rows: [[83, 69], [112, 116], [135, 100]], hort: [150, 180, 200], total: [152, 228, 235], recycled: [48, 50, 49.31], bio: [54, 55, 55.29], ewaste: [87, 90, 93],
        q: [["Waste segregation", "Yes"], ["Composting", "Yes"], ["Hazardous waste handled properly", "Yes"], ["E-waste management system", "No"], ["Reducing single-use plastics", "Yes"]] },
      green: { land: 99.76, area: [58.06, 58.06, 60], trees: [19000, 20000, 21000], saplings: [400, 400, 600] },
      health: { pedestrian: 69.56, sports: 4.94, yoga2: [1007, 1643, 1177], yoga1: [1007, 1643, 1227] },
      community: { initiatives: [6, 10, 10], trees: [600, 679, 685], other: [600, 679, 642], outside: [200, 329, 110], events: [16, 12, 17] }
    }
  }
};
