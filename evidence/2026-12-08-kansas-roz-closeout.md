# Kansas ROZ: enrollment sunset, appropriation and payment performance
Recovered 2026-12-08; historical records, not a new legislative event. Parent checkpoint c2199de458fe6c16d153e6fb81042055ba136e1e. Separate state reimbursement program, not federal discharge, FFEL guarantee or security collateral.

## Sources and chronology
- K.S.A. 74-50,223(a)-(d), (f), current 2026 statutory text: https://www.kslegislature.gov/b2025_26/laws/074_000_0000_chapter/074_050_0000_article/074_050_0223_section/074_050_0223_k — county resolution, equal shares, five-year participation subject to appropriations, enrollment ends June 30, 2026; no unconditional benefit guarantee. Subsection (f) annual tax-credit applicant report through January 1, 2027, not a loan-payment report or borrower deadline.
- 2025 SB 69 extension proposal died: https://www.kslegislature.gov/b2025_26/bills/SB69/ ; current Commerce program page confirms closure to new applicants June 30, 2026 and continuation for existing participants conditional on requirements and funding: https://www.kansascommerce.gov/program/taxes-and-financing/rural-opportunity-zones-roz/ (page update date unrecovered).
- 2025 session laws ch.117 §76(b): https://sos.ks.gov/publications/sessionlaws/2025/Chapter-117-SB-125.html ; initial FY26 $1,000,000 account 300-00-1900-1150. 2026 ch.150 HB2513 §§64(c),65(b),206: https://www.sos.ks.gov/publications/sessionlaws/2026/Chapter-150-HB-2513.html ; approved April 8, published/effective May 7, 2026; $115,669 lapse from FY26; FY27 $800,000 plus reappropriation of unencumbered balance above $100 at June 30. Both FY26 and FY27 provisions restrict spending to applicants or uses in counties of <=15,000 population (2020 census). Veto certificate https://sos.ks.gov/publications/Register/Volume-45/Issues/Issue-19A/05-07-26-54150.html (April 10 override, published May 7): neither relevant subsection listed as vetoed. No inference of actual appropriation utilization or individual denial.
- Commerce DA400 FY26–27 narrative, p.63, PDF page image verified: https://budget.kansas.gov/wp-content/uploads/300-Department-of-Commerce-Narrative-FY-2027.pdf#page=63 . Draft filename indicates September 12, 2025; first publication date not recovered. Agency reports 72 counties under the narrower funding criterion; this is not a change to all ROZ designations. Preserve original table:
 
| Metric | FY23 actual | FY24 actual | FY25 actual | FY26 estimate | FY27 estimate |
|---|---:|---:|---:|---:|---:|
| State payments USD | 470190.5 | 474053 | 440499 | 350000 | 350000 |
| New applications | 117 | 127 | 153 | 120 | 0 |
| Cumulative applications | 4205 | 4382 | 5814 | 5934 | 5934 |
| Participants funded | 345 | 295 | 233 | 255 | 255 |
| Pending funding | 102 | 135 | 141 | 135 | 0 |

## Reconciliation
If cumulative counts and annual additions use identical definitions and no revisions, FY24 cumulative difference minus new = 50; FY25 = 1279. FY26 and FY27 estimates reconcile under that assumption. The historical residuals are not additional applicants or errors established as fact: revised counts, backlog inclusion, reclassification or transcription remain possible. No inferred correction replaces published counts. FY27 pending zero is a published projection only; no evidence all pending applicants receive funds. FY26 base appropriation net of identified lapse = $884,331; FY27 base change = -$84,331 before carryovers and other adjustments. No appropriation/payment difference characterized as loss.

- Independent Kansas Legislative Division of Post Audit, August 2023, Student Loan Benefit section: https://www.kslpa.gov/audit-report-library/evaluating-the-rural-opportunity-zones-program/ ; through calendar 2022 about 1,670 approved participants including unfunded, approximately 160 withdrew before funding and 90 waiting; $13.3m aggregate reimbursement ($6.7m state, $6.6m sponsors, rounded). Auditor attributed slight funding imbalance to communication issues; did not verify individual eligibility. Approximate counts do not reconcile with applications without definitions. 
- November 2025 follow-up, ROZ section/Figure 2: https://www.kslpa.gov/audit-report-library/follow-up-audit-reviewing-agencies-implementation-of-selected-performance-audit-recommendations-7/ ; records transmitted February and April 2025; data matching recommendation implemented as of October 2025; effectiveness not evaluated. No individual identifiers or data requested or retained.

## Deterministic reproduction (JS)
```js
console.assert(4382-4205-127===50);
console.assert(5814-4382-153===1279);
console.assert(5934-5814-120===0);
console.assert(5934-5934-0===0);
console.assert(1000000-115669===884331);
console.assert(800000-884331===-84331);
```

## Rights-first / HM87 / Round 7
Statutory conditional eligibility -> dated county resolution, approval and sponsor match -> annual proof of payment/residency -> Commerce reimbursement -> borrower receipt -> separate loan servicer posting. Appropriation, enrollment, payment and loan balance changes are distinct; no security/CUSIP or creditor recourse recovered. Historical data-matching closure is not verified remedy completion. Potential materiality is geographic coverage and continuation of existing commitments; no finding of misconduct or securities liability. Need FY26 actuals, cumulative-count definitions and revision bridge, carryover and county-level aggregate payment/denial/waitlist dispositions, sponsor match reconciliation, interpretation of appropriation restriction for preexisting cohorts, and actual FY27 performance. Kansas Commerce, legislative appropriations committees and Legislative Post Audit have distinct competence. No external action authorized. Source hashes unavailable.
