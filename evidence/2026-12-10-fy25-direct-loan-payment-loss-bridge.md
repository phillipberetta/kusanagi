# FY25 Direct Loan payment integrity — loss, payer and control axes

Reviewed 2026-12-10; historical recovery, not a new December event. Extends [December 8 improper-payment estimation](2026-12-08-fsa-improper-payment-estimation.md) and [December 10 handbook reconciliation](2026-12-10-fsa-handbook-loan-limit-text-reconciliation.md). No revision to either earlier record.

## Primary source and independent check

- [ED FY25 AFR index](https://www.ed.gov/about/ed-overview/annual-performance-reports/fy-2025-agency-financial-report-afr), report dated January 22, 2026, index last reviewed March 19. [ERIC ED679266 reproduction](https://files.eric.ed.gov/fulltext/ED679266.pdf), printed pp. 147, 149–152, 154 (PDF pages 149, 151–154, 156; one-based), figures 11–13 and 16, tables 1 and 3. Visually checked page images against ED's separately indexed payment-integrity extracts. Same underlying report, not independent measurement. FY25 measurement period; exact first availability and unrounded input values unknown. This section is labeled unaudited.
- Independent oversight: [OIG A26DC0288](https://www.oversight.gov/reports/us-department-educations-compliance-payment-integrity-information-reporting-requirements), issued August 4, 2026, and [Recommendation 2.1](https://www.oversight.gov/reports/us-department-educations-compliance-payment-integrity-information-reporting-requirements-1), currently shown open. OIG accepts the annual point-estimate representation but finds confidence intervals unreliable because some underlying student samples were nonrandom. ED's December 8 [GENERAL-26-76](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-08/auditor-submission-requirements-omb-information-collection-improper-payment-estimation) changes the reporting channel; no validated new confidence interval or completed corrective action inferred. OIG full report and source-byte hashes not recovered.

## Original amounts (USD millions)

| Category | Pell | Direct Loan |
|---|---:|---:|
| Outlays, figs 11–12 | 39,934.40 | 90,202.94 |
| Proper | 39,507.82 | 89,309.93 |
| Improper plus unknown, figures 11–12 | 426.58 | 893.01 |
| Made directly by ED, fig 13 | 0.00 | 53.09 |
| Made by recipients, fig 13 | 426.58 | 839.92 |
| Monetary loss, table 1 | 337.67 | 208.27 |
| Nonmonetary loss, table 1 | 83.01 | 681.34 |
| Unknown, table 1 | 5.91 | 3.40 |
| Total, table 1 | 426.59 | 893.01 |
| Monetary loss within agency control, table 1 | 0.00 | 12.22 |
| Monetary loss outside agency control, table 1 | 337.67 | 196.05 |
| Statutory requirements not met, fig 16 | 76.88 | 669.83 |
| Failure to access data, fig 16 | 343.79 | 219.78 |
| Unable to determine proper/improper, fig 16 | 5.91 | 3.40 |

All categories above are source estimates or source outlay totals, not independently observed borrower-level events. Source zeros are preserved; actual recovery, actual borrower refunds, actual underpayment component, and security exposure remain null. Pell's table 1 total exceeds figures 11/13 by 0.01 million ($10,000), consistent with displayed rounding precision; preserve both, no forced correction. Its unknown share is displayed as 1.38% in table 1 versus 1.39% in figure 16.

## Deterministic checks and non-additivity

Use integers in units of $10,000 (0.01 million). The following JavaScript expressions all evaluate true:
```js
[
3950782+42658===3993440,
8930993+89301===9020294,
5309+83992===89301,
20827+68134+340===89301,
1222+19605===20827,
66983+21978+340===89301,
33767+8301+591===42659,
7688+34379+591===42658,
42659-42658===1,
Math.round(20827/9020294*10000)===23,
Math.max(0,83992+20827-89301)===15518
].every(Boolean)
```
Eleven assertions executed. Direct Loan estimated monetary loss is about 23.1 basis points of FY25 outlays, not a funding spread, borrower burden, expected credit loss or Treasury effect. The 893.01 million headline is about 99.0 bp of outlays, not additive to its constituent axes. The 53.09 million direct-payer category and the 12.22 million within-control monetary-loss category are not interchangeable. If the payer and loss margins describe the same nonnegative dollar allocation, the recipient-paid monetary-loss intersection is bounded by max(0,839.92+208.27-893.01)=155.18 and min(839.92,208.27)=208.27 million, subject to source rounding and estimate limitations. This is an algebraic identification bound on reported margins, not a confidence interval or liability attribution; actual joint cells unknown.

## Rights-first Delta Bingo / HPK–GER / HM87 / JM76 / Round 7

Printed p.149 distinguishes overpayments potentially recoverable from underpayments or correct-amount payments with procedural defects. Thus the 681.34 million nonmonetary category is not necessarily harmless to students and is not an underpayment total. Printed p.151 includes eligibility-limit errors and untimely notices among example root causes, not quantified subcategories. No cross-vintage inference that the December handbook wording caused FY25 estimates.

Trace applicable entitlement and dated eligibility/notice inputs → school or ED authorized decision → COD/FMS posting → audit finding and final determination → receivable or student correction → actual cash recovery or make-whole. Table 3 describes FY25 oversight and pursuit of collectible receivables, not amount received or timing of individual refunds. Do not identify a securitization, security, owner, guarantor, recourse, GH83/Î_N component or market exposure without matched records. Operational control categories are not adjudicated responsibility, scienter, reliance or loss causation. No backdated knowledge, attribution or blanket capital weight.

Next gate: detailed audit samples, signed determination letters, underpayment/technical split, joint allocation, receivable and cash recovery vintage, recipient refunds, corrective-action verification and OIG closure. ED/FSA CFO and institutional oversight, OIG for independent review. No external action.

Coverage this run: targeted Havens/Sweet/Missouri, Supreme Court/DOJ, FSA index, SEC issuer notices, six-state AG and borrower organization searches; no new urgent disposition established; not exhaustive. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 8 observation 5.01%, Dec 9 15:16 CST update. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page checked separately; current numeric observation unrecovered. No spot change.
