# FSA institutional nonpayment — contradictory August vintage

Historical cross-document recovery, reviewed 2026-12-09. Parent 74317c949e288bdcca08a2cbdf1ba79bb42c9876. Extends [SAVE notice and PSLF remedy](2026-12-07-save-notice-pslf-remedy-bridge.md) and [SAIG report provenance](2026-12-09-saig-access-disbursement-report-bridge.md). No prior claims overwritten.

## Published representations

All four notices describe the institutional nonpayment indicator for Direct Loan borrowers entering repayment January 2020–May 2025 whose loans were more than 90 days delinquent. Counts are approximate, not row-level data. Threshold is at least 25%.

| Publication | Measurement vintage | Reported institutions | Reported change |
|---|---|---:|---:|
| [GENERAL-26-57](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-09-22/federal-student-aid-posts-updated-reports-fsa-data-center), Sep 22 | August 2026 | ~2,100 | ~+100 since May |
| [LOANS-26-07](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-09-29/distribution-fy-2023-official-cohort-default-rates-and-appeal-timeline), Sep 29 | August 2026 (explicit reference to Sep 22 release) | ~1,800 | not stated |
| [LOANS-26-08](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-09-30/fy-2023-official-national-student-loan-cohort-default-rate-briefing), Sep 30 | August 2026 (same reference) | ~1,800 | not stated |
| [GENERAL-26-74](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-02/federal-student-aid-posts-updated-reports-fsa-data-center), Dec 2 | November 2026 | ~2,200 | ~+100 since August |

Pinpoints: GENERAL notices, Nonpayment Rates by Institution; LOANS notices, introductory discussion before action items. Sep 29 and Sep 30 notices each link back to GENERAL-26-57, not to a separately identified August data set. The [Sep 29 print reproduction](https://fsapartners.ed.gov/fsa-print/publication/1007558) and [Sep 30 print reproduction](https://fsapartners.ed.gov/fsa-print/publication/1007559) confirm the conflicting text; both share publisher and are not independent underlying measurements. [ACA International Dec 7 report](https://www.acainternational.org/news/federal-student-loan-defaults-reach-9-8-million-recipients/) separately corroborates the December reported count and change, based on FSA, not independent row-level validation. Exact first availability, revision history and source-byte hashes unknown.

Reported August summaries differ by about 300 institutions, about 14.3% of the higher headline. December's reported comparison implies ~2,100, consistent with the September 22 notice rather than the September 29/30 notices. Using the latter implies a ~400 increase rather than ~100. Approximate headline growth rates 4.8% versus 22.2% are alternative calculations, not exact counts or verified transitions. Retain both August representations; neither an authoritative correction nor missing institutions established. Reused February headline is a possible explanation: [GENERAL-26-12](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-02-18/request-institutions-update-and-maintain-default-management-and-prevention-plans-publication-updated-nonpayment-rates-institution) reported more than 1,800 institutions. Changes in filters, institutional identifiers, suppression, revised data, or simple text error also remain possible. No adjudication or scienter inference.

## Rights-first Delta Bingo: indicator vs operative threshold

[FSA Handbook 2026–27 Vol 2 Ch 4](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol2/ch4-audits-standards-limitations-cohort-default-rates), Time Frames for Cohort Default Rates and Consequences of High Cohort Default Rates, distinguishes the statutory CDR (Direct/FFEL repayment entrants in one fiscal year tracked through the second following fiscal year) from the nonpayment indicator. Under 34 CFR 668.206 and 668.217, subject to applicable adjustments/appeals/exceptions, one CDR >=30% triggers prevention-plan requirements, three consecutive such years can affect Direct Loan/Pell eligibility, and one CDR >40% can affect Direct Loan eligibility. A nonpayment rate >=25% is not that sanction trigger. LOANS-26-07 reports FY2023 CDR distribution Sep 28, public release Sep 30, appeal period beginning Oct 6; schools without qualifying cohort data have no CDR, not zero. Draft FY2024 CDR anticipated early 2027, not a verified date or sanction. These announcements do not establish any school's actual outreach, correction, aid termination, borrower default or collection.

HM87/JM76: recover August/November original institution-level workbook versions, OPEID deduplication and aggregation, denominator definitions and missing/suppressed rows, release metadata, recalculation and any erratum before linking to school oversight or student financing. Preserve notice, data manager (guaranty agency/servicer for CDR), FSA decision, appeal, authorized transition and actual disbursement separately. No individual records accessed. HPK–GER: prospective eligibility and actual Direct Loan funding not equivalent; no identified private refi, security, CUSIP, capital incidence or remedy. GH83/Î_N and lawful capitalization, payment and exposure all unresolved, not zero. Round 7 no backdating. ED/FSA institutional oversight and OIG data-quality review are the relevant channels; no external action.

## Reproduction

```js
const checks=[2100-1800===300,2200-2100===100,2200-1800===400,
400-100===300,2200-100===2100,
Math.round(1000*300/2100)/10===14.3,
Math.round(1000*100/2100)/10===4.8,
Math.round(1000*400/1800)/10===22.2];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Eight assertions passed on published approximate headline values. Data Center link reached a JavaScript shell; source workbooks and school-level counts unrecovered. No spot change: [DGS10](https://fred.stlouisfed.org/series/DGS10) reconfirmed Dec 8 5.01%, updated Dec 9 15:16 CST; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached but no numerical vintage recovered. Targeted court, DOJ, ED, oversight, advocacy, SEC and six-state institutional searches incomplete. [PPSL](https://www.ppsl.org/cases/sweet-v-mcmahon) still lists Dec 10 hearing; SLM 2006-7 Dec 9 auction outcome not recovered. No changes to independent monitoring tasks.
