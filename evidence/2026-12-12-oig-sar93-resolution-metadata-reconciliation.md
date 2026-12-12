# OIG SAR 93 — resolution and reporting metadata reconciliation

Reviewed 2026-12-12. Historical reporting reconciliation, not a new enforcement action. Parent 587dabd92e1764b5fbc3d66d7a68c2403b506c80. Extends [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md), [external audit closure](2026-12-08-ed-external-audit-closure-reconciliation.md) and [Nellie Mae SAP vintages](2026-12-11-nellie-mae-sap-settlement-closure-vintages.md). No prior values overwritten.

## Primary sources and distinct dates

[ED OIG SAR 93 release](https://oig.ed.gov/reports/semiannual-report/semiannual-report-congress-no-93) and [CIGIE Oversight.gov catalog](https://www.oversight.gov/reports/semiannual-report/semiannual-report-congress-no-93) identify issue date December 10, 2026 and period April 1–September 30, 2026. [Full SAR 93](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20SAR%2093%20%2812.10.26%29v100_508_SECURED.pdf), printed pp.33, 37, 41–45: original report text and separately indexed tables recovered; screenshot requests failed and direct catalog render was unavailable. Catalog statements below are indexed snapshots, not a certified current database export. No exact first availability, source-byte hash, or underlying AARTS extract recovered.

## Administrative resolution versus completed corrective action

| Report | Original recommendations | SAR 93 Table 4 resolved-report count | Table 5 unfinished count (September cutoff) |
|---|---:|---:|---:|
| A22DC0105 FSA BPO transitions | 8 | 8 | 4 |
| I23NY0150 repayment performance measures | 3 | not listed | 3 |

[Original BPO audit A22DC0105](https://oig.ed.gov/reports/audit/fsa-transition-plans-business-process-operations-vendors), June 18, 2024: eight recommendations; schedule alignment, lifecycle signoffs and metrics were deficient; non-servicing transition occurred March 2022, but servicing and recovery were repeatedly delayed. Lowered or removed metrics helped vendors achieve passing scores. [Original repayment inspection I23NY0150](https://oig.ed.gov/reports/inspection-evaluation/federal-student-aids-performance-measures-and-indicators-returning), August 14, 2024: three recommendations on measurable objectives, indicators and assessment controls. [BPO recommendation register](https://www.oversight.gov/reports/audit/fsa-transition-plans-business-process-operations-vendors) indexed snapshot crawled about two months before review lists eight open, not four; [repayment recommendation search](https://www.oversight.gov/reports/recommendations?f%5B0%5D=age_rec%3A2024-02-09&page=246) independently lists all three. The BPO register vintage cannot establish a current contradiction, and the SAR does not identify which four remain unfinished. No assumption that the other four were implemented rather than otherwise administratively disposed of.

Table 4's six resolved reports encompass 29 recommendations; this is not 29 completed corrective actions. Four BPO and three repayment recommendations are specifically listed as unfinished in Table 5, seven across these two distinct reports, not seven failed borrower accounts. Zero potential cost savings in both tables is a reported monetary classification, not absence of operational risk. Independent [GAO-26-108534](https://files.gao.gov/reports/GAO-26-108534/index.html), published March 5 and released March 11, 2026, documents a separate cessation of servicer accuracy/call quality assessments; it does not validate individual OIG recommendation status. No current completion rates inferred.

## Monetary metadata comparator (agency-wide, not a federal loan portfolio loss)

SAR 93 Table 1 (p.37) reports $3,889,838 questioned costs including unsupported costs in the second half, and $7,789,838 for FY2026 ($3,900,000 first half). Table 3 (pp.41–43) attributes $15,788 to FSA report I25NY0265 and $3,874,050 to OESE report I25GA0276. Unsupported costs $109,480 are included, not additive (definition p.33). The CIGIE catalog snapshot reports $0 questioned costs for SAR 93; the catalog for [SAR 92, issued May 26](https://www.oversight.gov/reports/semiannual-report/us-department-education-office-inspector-general-semiannual-report-1) also displays zero, versus SAR 93's first-half figure. Treat this as a metadata-versus-content scope mismatch requiring field-definition and update-history recovery, not evidence of suppression; a report-level catalog field may use a different population or default.

[Original Rosedale I25NY0265](https://oig.ed.gov/reports/inspection-evaluation/short-term-program-eligibility-compliance-rosedale-technical-college), July 20, 2026: OIG identifies ineligibility for 2024–25 and recommends return of Direct Loan funds; [original report p.6](https://oig.ed.gov/sites/default/files/reports/2026-08/FY26_I25NY0065%287.20.26%29v101_508_SECURED.pdf#page=11) gives $15,788 disbursed, separate from $44,256 in prior award year. School disputes the placement finding (Results in Brief). No determination of actual return or borrower account adjustment. [Savannah-Chatham I25GA0276 register](https://www.oversight.gov/reports/savannah-chatham-county-public-school-systems-administration-magnet-schools-assistance), September 23, 2026, corroborates approximately $3.9m projected questioned costs, while catalog also displays zero; the sample's $190,189 unallowable and $109,480 unsupported costs are not additional to the projected estimate. This is a K–12 grant comparator, not SLABS. Do not treat the full agency-wide amount as Direct Loan exposure.

Reproduce integer arithmetic (JS):
```js
const checks = [
  15788+3874050===3889838,
  3900000+3889838===7789838,
  3889838+109480===3999318, // prohibited double-counting comparator
  8-4===4, // difference of counts, not verified closures
  4+3===7,
  8+5+7+1+7+1===29,
  4+7+2===13
];
if (!checks.every(Boolean)) throw Error("reconciliation");
```
Seven assertions passed. $3,999,318 would double count the unsupported-cost subset. Neither questioned costs nor potential savings equal established loss, current payable, or realized cash.

## Next gates

HPK–GER/HM87/JM76: authorized management decision -> specific recommendation and corrective action plan -> dated owner/delegation and vendor change/acceptance -> independently tested controls -> actual account adjustment/payment/receipt -> recommendation closure. Preserve lawful contingent claim, market claim and actual payment separately; GH83/Î_N unmeasured; no backdated strikes; no CUSIP linkage or security exposure inferred. Recover recommendation-level AARTS status/date, actual COR appointments, original and amended metric thresholds, change acceptance, actual borrower corrections and receipts; reconcile catalog data definitions and dates. ED FSA COO/CFO, OIG/CIGIE and congressional GAO oversight are separate competence lanes. No allegation of fraud, filing or contact.

Coverage: README, protocol/corrections, evidence listing, recent commits and spot files inspected. FRED DGS10 Dec 10 4.93%, Dec 11 15:16 CST update; next listed release Dec 14. NY Fed ACM independently checked; numerical observation/release unrecovered. No spot input revised. Targeted judicial, ED/FSA, DOJ, OIG/GAO, SEC, advocacy and six-state searches; no new urgent disposition or A-6C auction result verified. FSA index showed already-covered GEN-26-07 as latest DCL. Havens Nov 18 opinion remains the latest recovered order, not proof of no later docket entry. Complete docket, state and issuer coverage unavailable. No changes to other tasks.
