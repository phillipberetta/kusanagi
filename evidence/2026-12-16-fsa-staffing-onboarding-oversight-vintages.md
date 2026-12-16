# FSA staffing, onboarding and oversight — measurement vintages

Reviewed December 16, 2026. Historical source recovery, not a new staffing event. Base 8da1744f2e92f7c5ce0980761d09c57e9bfc6f47. Extends [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md), [VFA performance controls](2026-12-14-vfa-performance-and-outsourcing-controls.md) and [USDS funding clause](2026-12-15-usds-variable-quantity-funding-clause-reconciliation.md). No earlier values overwritten.

## Original record and scope

[ED OIG F25DC0245](https://oig.ed.gov/sites/default/files/reports/2026-06/FY26%20F25DC0245%20%286.22.26%29v100_508_SECURED.pdf), final transmittal June 22, 2026; printed pp.16–18, 60–63 (original page images checked), Figure 4 and Table 12. [ERIC ED681415](https://files.eric.ed.gov/fulltext/ED681415.pdf) separately hosted copy and [ERIC catalog](https://eric.ed.gov/?id=ED681415) corroborate identity; [Oversight.gov agency index](https://www.oversight.gov/agencies/department-education?page=2) corroborates issue date. Review period January 20–March 31, 2025; RIF initiated March 11, 2025. Results discussed with ED January 15, 2026 (p.61). Exact first availability and source byte hashes unrecovered.

| FSA suboffice (selected Table 12 rows, pp.62–63) | Jan 20 | RIF | Other separation | Mar 31 remaining | Printed remaining % |
|---|---:|---:|---:|---:|---:|
| Financial Institution Oversight Services, Chicago | 6 | 6 | 0 | 0 | 0 |
| Financial Institution Oversight Services, New York | 6 | 5 | 1 | 0 | 0 |
| Financial Institution Oversight Services, Dallas | 5 | 2 | 3 | 0 | 0 |
| Kansas City School Participation | 19 | 17 | 2 | 0 | 0 |
| Vendor and Program Oversight | 60 | 43 | 12 | 5 | 8 |
| Program Contract Management | 6 | 3 | 2 | 1 | 17 |
| Extended Workforce Onboarding | 41 | 24 | 7 | 10 | 24 |

The three financial-institution divisions reconcile to 17 initially, 13 RIF, 4 other separations, zero remaining; p.17 n.21 confirms all three were affected. No claim these counts identify CORs or individual authorized actors. Do not sum selected rows into an exposure denominator. Kansas City is an office location, not a state borrower population.

Figure 4: 1,446 initial FSA employees, 411 RIF, approximately 174 other separations and approximately 861 remaining. 72 of 136 suboffices directly impacted; 55 of 72 had at most half remaining (32 zero and 23 some). Methodology p.61: ED supplied January 20 roster but not March 31 roster; OIG reconstructed departures using internal systems and reviewed other separations only in RIF-affected units. These are operational staffing estimates, not payroll termination dates or current headcount. Printed p.4 n.6 explains administrative leave and deferred resignation could preserve employment/pay after March 31. No private individual records accessed in this checkpoint.

## Independent performance comparator and contrary evidence

[GAO-26-108534](https://files.gao.gov/reports/GAO-26-108534/index.html), published March 5 and released March 11, 2026, records ED's January 2025 1,433 and December 2025 777 staff figures, a decrease of 656. OIG's Jan 20 starting count differs by 13 from GAO's reported January count. Definitions, dates, coverage and data sources need reconciliation; do not interpolate between 861 and 777 or call the 13 a misstatement. GAO independently documents cessation of accuracy and call-quality assessments in February 2025, before the March RIF announcement; do not attribute that event solely to March separations. Other metrics continued. GAO notes four of five servicers failed accuracy in at least one assessed quarter and about $850,000 penalties; same evidence already recorded December 7, not additive.

OIG pp.17–18 distinguish former oversight functions and functions of offices not directly impacted, including COD, enforcement authority and accounting. No inference of loss of statutory power or universal halt. ED's response p.60 cites litigation and court-order risks, asserts continuing performance through existing or alternate arrangements. OIG reports it received neither an explanation of specific noncompliance risks nor corroborating evidence of continued performance and disputes the justification under 5 USC 406(a)(1)(B). Preserve both accounts and OIG scope limitation; not a judicial determination of access rights. [SAR 93 Table 3, printed p.43](https://www.oversight.gov/sites/default/files/documents/reports/2026-12/FY27%20SAR%2093%20%2812.10.26%29v100_508_SECURED.pdf#page=50) lists flash report closed with zero recommendations; cataloged closure is not restoration of oversight. SAR table independently indexed, page image not recovered in this run.

## Deterministic check

```js
const rows=[[6,6,0,0],[6,5,1,0],[5,2,3,0],[19,17,2,0],[60,43,12,5],[6,3,2,1],[41,24,7,10]];
const checks=[...rows.map(([a,b,c,d])=>a-b-c===d),
1446-411-174===861,72+64===136,32+23===55,
6+6+5===17,6+5+2===13,0+1+3===4,1433-777===656,1446-1433===13];
if(!checks.every(Boolean))throw Error("arithmetic failure");
```
15 assertions passed. Arithmetic checks transcription, not underlying staffing accuracy.

## Accountability and missing records

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: authority and information availability are separate from effort and realized performance. Rights-first Delta Bingo: entitlement → dated input/notice → specific delegated or contracting authority → onboarding/access and acceptance → actual control performance → affected account, ownership/guarantee/recourse and remedy. Obtain dated successor organization charts, reconciled staffing/payroll definitions, actual COR appointments, onboarding completion, delegated authority, review samples, waiver and penalty records, actual correction/refund posting. Distinguish lawful contingent claims, market claims and operational payments; theta uncertainty and gamma allocation cannot replace legal constraints. GH83/Î_N and Round 7 no-backdating: no imputed capitalization, no authorization retroactively inferred. No CUSIP, loss, unauthorized collection, scienter or private-person attribution established. FSA contracting/financial partner oversight, ED OIG and congressional GAO oversight have separate competence. No referral made.

Coverage: README, major-answers corrections, evidence inventory, related records, spot files and recent commits inspected. Fresh targeted public judicial, agency, issuer, advocacy and six-state searches returned no additional urgent operative event verified; direct docket, SG, issuer and state coverage incomplete. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) reconfirm Dec 14 observation 4.86%, Dec 15 release; FRED next release Dec 16. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; numerical source workbook and release vintage unrecovered, secondary estimate excluded. Dec 15 FY2026 OIG performance report catalogs located but report body inaccessible. No spot changes, other task changes or external action.
