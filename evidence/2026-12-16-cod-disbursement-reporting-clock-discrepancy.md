# COD disbursement reporting clock — 2025–26 notice discrepancy

Reviewed 2026-12-16. Historical documentary recovery, not a newly promulgated deadline. Parent 7cfd295f67dad770e6f65dba6aa3fc31647cd855. Extends [Direct Loan allocation](2026-12-13-direct-loan-disbursement-allocation.md) and [FSA oversight](2026-12-07-fsa-oversight-cod-transition.md). No existing values overwritten.

## Original dates and corroboration

[FR Doc 2025-22377, 90 FR 57186–90](https://www.govinfo.gov/content/pkg/FR-2025-12-10/pdf/2025-22377.pdf), filed Dec 9, 2025 at 8:45 am as printed on p.57190, published Dec 10, 2025; [FSA index](https://fsapartners.ed.gov/fsa-print/publication/1006870) posted Dec 11. Exact first availability unknown. Page images 57187, 57189 and 57190 individually inspected; [GPO HTML](https://www.govinfo.gov/content/pkg/FR-2025-12-10/html/2025-22377.htm) agrees. Preserve both printed dates, neither silently corrected.

| Source locator | Original date floor or distinct deadline |
|---|---|
| p.57187 middle column, introductory Table B prose | November 30, 2026 or event +15 days, later date |
| p.57189 Table B Pell/TEACH and Direct Loan origination/disbursement rows | November 30, 2025 or disbursement +15 calendar days, later date |
| p.57189 Pell/TEACH ordinary submission outer deadline | September 30, 2026 |
| p.57189 Direct Loan ordinary submission outer deadline | July 30, 2027 |

The one-year difference is in the original publication, not merely text extraction. The prose date also postdates the ordinary Pell/TEACH outer deadline by 61 days. No correction located in targeted searches; not an exhaustive Federal Register correction history. Likely year error in prose is an inference only. Do not apply either version as permission to defer reporting or to make an otherwise ineligible disbursement.

Independent operational corroboration: [GENERAL-26-02](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-01-08/title-iv-aid-disbursement-reporting-excess-cash-and-reconciliation-requirements), Jan 8, 2026, specifies a general 15-day report/adjustment rule, not a new November date. [2025–26 Direct Loan Handbook ch.6](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2025-2026/vol4/ch6-reconciliation-direct-loan-program) confirms July 30, 2027 closeout and earlier cash/reporting controls. [TEACH July 1 instructions](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-07-01/teach-grant-closeout-information-2025-26-award-year) and [Pell Sept 10 instructions](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-09-10/pell-grant-2025-26-award-year-processing-deadline) confirm Sept 30, 2026 ordinary closeout, with distinct extended-processing provisions. These support the operational timing distinction but are not a formal correction of the notice.

## Separate clocks and accounting

P.57190 Table B: post-deadline downward TEACH/Direct Loan adjustments within 15 calendar days after awareness, no deadline extension required; Pell additionally has Sept 30, 2031 outer limit. Upward/new records have distinct extension/approval and reconciliation conditions; the Direct Loan Handbook explains reopening after closeout. Footnote 2 requires completed and accepted transmission before designated processing time, not merely initiation. Origination acceptance precedes disbursement acceptance. Under 34 CFR 668.164(a) the actual disbursement event is school ledger credit or direct payment, even if financed initially by the school. GENERAL-26-02 and [2026–27 Handbook ch.6](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol4/ch6-reconciliation-direct-loan-program) independently distinguish G5 drawdown, COD record, acknowledgments and monthly reconciliation. The Dec 2, 2026 [GENERAL-26-74](https://fsapartners.ed.gov/fsa-print/publication/1007739) warns that initial quarterly disbursement totals may understate activity because of reporting lags and later award-year activity. No amount of such underreporting inferred.

## Deterministic comparisons (hypothetical event dates)

```js
const dates=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const add=(a,n)=>new Date(Date.parse(a)+n*86400000).toISOString().slice(0,10);
const later=(a,b)=>a>b?a:b;
const checks=[dates("2025-11-30","2026-11-30")===365,
dates("2026-09-30","2026-11-30")===61,
add("2026-03-01",15)==="2026-03-16",
later("2025-11-30",add("2026-03-01",15))==="2026-03-16",
later("2026-11-30",add("2026-03-01",15))==="2026-11-30",
add("2026-12-01",15)==="2026-12-16",
new Date("2027-07-30").getUTCDay()===5];
if(!checks.every(Boolean))throw Error("fixture");
```

Seven assertions passed. The hypothetical March 1 date gives March 16 under table floor and November 30 under prose floor, before considering any other operative constraints. A Dec 1 awareness date gives Dec 16 under a 15-day rule if the specific post-deadline downward-adjustment branch applies; no actual deadline assigned to any institution. No disbursement, refund, interest, security-level exposure or injury quantified.

HPK–GER / HM87 / JM76 / rights-first Delta Bingo / Round 7: date eligibility and lawful award before actual ledger credit, distinguish data acceptance and subsequent correction from entitlement or payment, retain original and corrected records with contemporaneous authorization. GH83/Î_N: no inference of capitalized interest from booking. No extrapolation to commercial FFEL or private refinance, no CUSIP or recourse assigned absent actual asset mapping. Materiality depends on actual late or rejected submissions, correction consequences and operative interpretation; no misconduct or scienter inferred. Next gate: formal correction or authoritative clarification, applicable award-year-specific instructions, accepted and rejected COD records, G5/SAS and school ledger reconciliation, actual beneficiary correction. ED/FSA Title IV and OIG oversight are appropriate federal lanes; no contact or referral made.

Coverage: README, major-answers correction ledger, both spot files, evidence inventory, related prior records and twelve recent commits inspected. Targeted public court, DOJ, SEC, agency, oversight, advocacy and six-state searches; incomplete direct docket and institutional coverage. Havens Nov 18 order not new; no newly verified urgent operative change. FSA announced 2027 training dates Dec 16, not a change in repayment rights. OIG Dec 15 performance report body unavailable. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 14 4.86%, release Dec 15; FRED displayed 15:16 CST, next release Dec 16. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; daily workbook unavailable, value and dates null. No source-byte hashes, spot changes or independent task changes.
