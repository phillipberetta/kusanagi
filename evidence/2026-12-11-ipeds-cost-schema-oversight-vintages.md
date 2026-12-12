# IPEDS cost schema, correction paths and oversight vintages

Reviewed December 11, 2026. Parent a49a74d544a44b32684accc7ce06483b7c282c94. Historical control recovery prompted by the December 10 OIG semiannual report; not a new institutional violation, adjudication or pricing event. Supplements [MSN-E cost vintages](2026-12-11-maryland-hearing-and-msne-cost-vintages.md) and [FVT/GE reporting](2026-12-11-fvt-ge-stats-nslds-reporting-vintages.md).

## Source and date perimeter

[ED OIG Semiannual Report No. 93](https://oig.ed.gov/reports/semiannual-report/semiannual-report-congress-no-93) and [Oversight.gov report registry](https://www.oversight.gov/reports/semiannual-report/semiannual-report-congress-no-93) both give issue date December 10, 2026 and activity period April 1–September 30, 2026. Registry metadata alone is not the full report; direct PDF retrieval unsuccessful, exact first availability and byte hash unknown. No claim about unseen tables. The underlying [OIG F25IL0003 report page](https://oig.ed.gov/reports/other/national-center-education-statistics-internal-control-activities-over-its-integrated), issued August 13, 2026, What We Found/Recommend, and [registry entry](https://www.oversight.gov/reports/other/national-center-education-statistics-internal-control-activities-over-its-integrated) establish that NCES had data-quality controls but had not evaluated those controls; two recommendations concern monitoring and review. OIG reports significant errors at three of five inspected institutions. Registry is a reproduction, not a second inspection. Current recommendation implementation, closure and retesting unrecovered.

## Five inspection results, including contrary evidence

All entries from the named original OIG report landing pages, What We Found and What We Recommend; these are selected elements, not census audits or actual individual awards.

| Institution | Reporting period | Issue date | Report | OIG summary |
|---|---|---|---|---|
| NUC University | 2020–21 | 2025-04-04 | [I24IL0174](https://oig.ed.gov/reports/inspection-evaluation/quality-data-reported-through-departments-integrated-postsecondary) | Aid totals and enrollment/completion counts not verifiable; selected price and expense averages verifiable |
| Spring Hill College | 2021–22 | 2025-05-13 | [I24IL0214](https://oig.ed.gov/reports/inspection-evaluation/quality-data-reported-through-departments-integrated-postsecondary-0) | All selected elements supported; no recommendations |
| UT Permian Basin | 2021–22 | 2025-05-28 | [I24IL0213](https://oig.ed.gov/reports/inspection-evaluation/quality-data-reported-through-departments-integrated-postsecondary-1) | All selected elements supported; no recommendations |
| Joliet Junior College | 2021–22 | 2025-09-04 | [I24IL0210](https://oig.ed.gov/reports/inspection-evaluation/quality-data-reported-through-departments-integrated-postsecondary-2) | Aid totals and enrollment/completion counts not verifiable; selected price and expense averages verifiable |
| Southern New Hampshire University | 2021–22 | 2026-01-16 | [I24IL0217](https://oig.ed.gov/reports/inspection-evaluation/quality-data-reported-through-departments-integrated-postsecondary-3) | OIG describes published net price, graduation rate and cost of attendance as unreliable |

Reconciliation: 3 of 5 inspections with reported significant errors matches F25IL0003, 2 of 5 with selected elements supported. Do not generalize these counts to the population of institutions; no representative selection design recovered. An unverified aid numerator or student denominator can compromise net price even where selected tuition figures are verifiable. No inference of intentional misstatement, actual student harm, current defects or unsatisfied recommendations.

## Independent NCES implementation evidence: schema break

[NCES archived 2024–25 changes](https://nces.ed.gov/ipeds/report-your-data/archived-changes/2024-25), Cost section, and [2024–25 fall provisional release memo](https://nces.ed.gov/ipeds/survey-components/release-memo?type=fall&year=2025) (displayed heading 2024–25 despite year query): cost of attendance and tuition fields moved from Institutional Characteristics (IC), and selected aid fields from Student Financial Aid (SFA), into new Cost (CST) component. Fall collects cost inputs; winter reopens CST to collect selected aid inputs for average net price and permit cost corrections. [NCES methodology](https://nces.ed.gov/ipeds/survey-components/ipeds-survey-methodology), Survey Procedures and Fall Collection Edits, confirms CST I/II constitute one component and price change checks flag large differences for follow-up. These are design controls, not independently measured operation. [NCES 2021–22 timing table](https://nces.ed.gov/ipeds/use-the-data/timing-of-ipeds-data-collection), footnote 4, specifies no prior-year revision/final release for old IC student cost data. Do not apply that historical limitation indiscriminately to CST winter corrections. [NCES 2025–26 release index](https://nces.ed.gov/ipeds/survey-components) lists July 28, 2026 fall provisional release; [NCES homepage](https://nces.ed.gov/ipeds/) identifies IC Fall 2025, Completions and 12-month Enrollment 2024–25. No assumption that this release contains final CST II or matched cost and aid values. Exact individual file availability dates, corrected values, data flags and actual releases not recovered.

Implementation rule for future joins: preserve institution identifier, component, field definition, student universe, reporting/measurement year, release vintage and imputation/revision status. IC legacy and CST replacement are not interchangeable merely because both have a tuition field. Neither institution-wide average net price nor a cost estimate is a graduate program's actual COA, loan limit, disbursement or financing demand. No extrapolation to the Maryland MSN-E discrepancy; no link between those institutions inferred.

## Reproduction and gate

```js
const selected=[true,false,false,true,true]; // OIG report summaries above; true = reported error
if(selected.filter(Boolean).length!==3 || selected.filter(x=>!x).length!==2 || selected.length!==5) throw Error("inspection perimeter");
```

HPK–GER / HM87–JM76: information quality and monitoring costs distinct from entitlement and actual payment. GH83/Î_N unchanged; no interest amount or facility spread inferred. Rights-first Delta Bingo: trace authorized aid and actual institutional charge -> dated source ledger -> component-specific aggregate -> release and correction -> actual award/disbursement -> documented financing and any security representation; no backdating under Round 7. Need source-level data, crosswalk, correction receipt and effectiveness review for any specific downstream claim. NCES/ED OIG have competence over controls; FSA and the institution establish actual aid eligibility/performance. No personal records, litigation action or allegation.

## Coverage

README, major-answers and corrections, both spot files, recent commits, evidence listing and targeted prior evidence reviewed. Targeted Supreme Court/DOJ, Havens, FSA, SEC, GAO/OIG, borrower-organisation and six-state AG-domain searches yielded no additional verified urgent disposition. SLM 2006-7 December 7 notice (accession 0001140361-26-047249) remains intent, no December 11 A-6C result verified. No 2003-1 correction recovered. State and court coverage incomplete, full OIG No. 93 PDF and current docket entries unrecovered. [FRED](https://fred.stlouisfed.org/series/DGS10) still shows 4.93% observed Dec 10, released Dec 11 at displayed 15:16 CST; next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached but no numerical observation or release recovered. No new Treasury observation established. No spot, executable code or other task changes.
