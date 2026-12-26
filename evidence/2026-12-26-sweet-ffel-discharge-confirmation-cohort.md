# Sweet — commercial FFEL confirmation cohort and GA follow-through

Review date 2026-12-26 (Central); historical source recovery, not a new filing or a Dec 26 performance observation. Expected parent 01e8969ac785d41e1d0d484d1530fc3bbc3260d8. Extends [December 8 relief-state reconciliation](2026-12-08-sweet-relief-state-reconciliation.md) and fills the declaration gap in [December 11 hearing record](2026-12-11-sweet-dec10-hearing-performance-posture.md); no earlier record overwritten.

## Source and dated observations

- [N.D. Cal. 4:19-cv-03674-HSG, ECF 571-1](https://storage.courtlistener.com/recap/gov.uscourts.cand.344091/gov.uscourts.cand.344091.571.1.pdf), filed Dec 9, 2026, pp.2–4, paragraphs 2–8 and n.1 (extracted text retrieved Dec 26; PDF page-image retrieval failed; exact first public availability, signature timestamp and source-byte fingerprint unrecovered). Sworn ED representation, not an adjudication.
- Motion ECF 552 cohort: 1,051 individuals. May baseline: 209 ED-held loans with discharge unconfirmed; 771 individuals with ED-held refund unconfirmed; 296 commercial FFEL loans with discharge unconfirmed. These are different units, potentially overlapping.
- ED says servicers confirmed all 209 discharges and 769 of the 771 refund cases by Sep 30; MOHELA subsequently confirmed the remaining two by the Dec 9 declaration. Independent beneficiary receipt not established. Paragraph 4 n.1 identifies temporary NSLDS balances during reconciliation as a possible source of incomplete-status overcounting.
- Paragraphs 5–6: GA/lender relationship differs from ED-held servicing. Updated lists sent January 2026; July 7 follow-up for the 296 loans. By October, 62 confirmed discharges and four loans transferred to the federal portfolio with disability discharge and zero balances were reported; remaining count 230 loans/146 people.
- Paragraphs 7–8: following Nov 5 hearing and ECF 566, FSA reports Nov 18 instructions to GA directors and file-access instructions to GA subject-matter experts, encompassing ARG and DG1–5. That scope is wider than the motion cohort (ARG/DG1–4). Weekly loan-level progress reports requested. NSLDS Dec 7 snapshot: 175 still unconfirmed loans/112 individuals. ECMC reportedly held the largest unresolved GA count and expected significant progress around Dec 10; actual subsequent performance remains unknown. No ECMC-specific count given.
- [Separate dated report](https://classactiondesk.com/sweet-v-mcmahon-settlement), published Dec 13 and checked Dec 24 per page, FAQ on remaining class members, independently reproduces 296/175/112 from the same filing, not a second measurement. [PPSL Dec 10 hearing coverage](https://www.ppsl.org/news/judge-shelves-penalties-for-department-of-education-in-student-loan-debt-case) corroborates deferred compliance/contempt decision, not delivery of relief.

## Reconciliation and limits

| Field | May | October | Dec 7 |
|---|---:|---:|---:|
| Commercial FFEL loans in reported outstanding/confirmation category | 296 | 230 | 175 |
| Individuals corresponding to that loan category | unknown | 146 | 112 |

Paragraph 8 refers to the 296 as unconfirmed on Sep 30 while paragraphs 3 and 6 identify May; preserve both stated date predicates, rather than inferring a distinct September count. Exact matched schedule and status definitions needed. October count arithmetic: 296 - 62 - 4 = 230. Dec 7 net count change versus October: -55 loans and -34 individuals. Baseline net count change: -121 loans (40.9% of 296). These are changes in reported category counts, not verified gross discharge flows; do not add persons to loans or treat the 1,051 as all unresolved class members. No imputed payment, borrower loss, principal/interest split, CUSIP, recourse or compensation amount.

Reproduce in integer counts:
```js
const checks = [296-62-4===230, 230-175===55, 146-112===34,
  296-175===121, (100*121/296).toPrecision(3)==="40.9",
  771-2===769, 769+2===771];
if (!checks.every(Boolean)) throw Error("reconciliation");
```

## Rights and performance

HPK–GER / HM87 / JM76 / GH83 and rights-first Delta Bingo: preserve settlement entitlement, dated request and receipt, delegated authority, actual GA/lender discharge or transfer, claim payment and ED reimbursement, servicing/NSLDS and credit correction, actual refund delivery, and independent beneficiary confirmation. Keep VFA collection authority separate from Sweet discharge instructions. No inference of Î_N, new authority to capitalize, market claim, fraud, exhaustion or final remedy from status flags. Round 7 ATM/no-backdating: Dec 26 recovery is not Dec 9 availability. Missing original Nov 18 instructions, weekly reports, subsequent ECMC matched results, ECF 559-1 supporting tables, current orders and performance evidence. Relevant institutional competence: N.D. Cal. settlement enforcement, FSA GA/servicer oversight, PPSL class counsel. No outreach or account access.

AutoPay: Dec 31 2026 23:59 ET cutoff and June 30 2028 duration remain as previously recorded ([ED Sep 29 extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction); [Aidvantage](https://aidvantage.studentaid.gov/federal-loan-repayment-center); [FSA](https://studentaid.gov/articles/faqs-idr-plan/)); no verified further extension or delayed-processing cure. No spot change: [DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 release; [Treasury CMT](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_t) Dec 24 5.04%; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separate workbook inaccessible, numerical value/vintage unknown. Targeted court, federal program, SEC/issuer, oversight, advocacy and six-state searches, not exhaustive. No application changes or independent task changes.
