# SLM 2003-1 — 2021 disaster-forbearance complement and duration

Reviewed December 21, 2026 (Central); base 6e40d244f1701c28bafea27cfd87220c21be2927. Historical follow-through, not a new issuer event. Extends [October 2020 vintage](2026-12-21-slm-2003-1-2020-maturity-and-disaster-forbearance-vintage.md) and [pre-pandemic baseline](2026-12-21-slm-2003-1-2020-pre-pandemic-capitalization-bridge.md). April 2021 forbearance and disaster subset already recorded in the former; do not count again as independent recovery. July 2021 comparison adds the residual and duration controls.

## Sources and time boundaries

- [June 3, 2021 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121004108/sl20210603-8k_20031.htm), Item 8.01, accession 0000914121-21-004108; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412121004108/sl20210603-ex99_1.htm), Annex A introduction, composition, payment status footnote (1), repayment terms footnote (2). Statistical date April 30; report and furnishing June 3. [Independent archive index](https://getfilings.com/sec-filings/210603/) corroborates filing date, not underlying numbers; exhibit mirror inaccessible. April status amounts also recovered separately via indexed and opened SEC representations.
- [September 2, 2021 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121005937/sl56606710-8k_20031.htm), Item 8.01, accession 0000914121-21-005937; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412121005937/sl56606710-ex99_1.htm), A-1/A-2, A-6 and A-10. Statistical date July 31; report/furnishing September 2. [Independent 8-K reproduction](https://getfilings.com/sec-filings/210902/SLM-Student-Loan-Trust-2003-1_8-K/) and [exhibit reproduction](https://getfilings.com/sec-filings/210902/SLM-Student-Loan-Trust-2003-1_8-K/sl56606710-ex99_1.htm) agree on composition, capitalization, payment status, disaster footnote and repayment terms. Same underlying filing, not independent servicing audit. Exact acceptance clocks and first availability unknown; original submission bytes/hashes and final memorandum delivery unrecovered.
- Both memoranda furnished by Navient Solutions LLC as administrator for Class A-5C reset-rate notes. CUSIP 78442GFM3 cross-referenced to [Fitch directory](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409) and prior evidence, not a newly verified holder or execution.

## Published stocks and derived complements (USD unless otherwise indicated)

| Metric | April 30 | July 31 |
|---|---:|---:|
| Pool (includes designated interest) | 386601516 | 377857841 |
| Designated accrued interest for capitalization | 2803549 | 2595084 |
| Forbearance balance | 52276115 | 49038540 |
| Forbearance segments | 1232 | 1115 |
| Coronavirus disaster subset balance | 13440929 | 7335985 |
| Coronavirus disaster subset segments (approximate) | 333 | 159 |
| Derived complement balance | 38835186 | 41702555 |
| Derived complement segments (approximate) | 899 | 956 |
| IDR category balance | 138488345 | 137705586 |
| IDR category segments | 2912 | 2862 |
| Printed IDR share | 35.8% | 36.4% |
| Weighted average remaining scheduled maturity (months) | 192 | 194 |

Disaster subset falls $6,104,944, total forbearance falls only $3,237,575: residual outside the designated subset rises $2,867,369 and approximately 57 segments. This is an arithmetic complement, not proof of non-COVID reasons, reclassification, cohort-level flows or new authorizations. Disaster share of total forbearance drops from 25.7% to 15.0%. Both current subset footnotes differ from the repeated July/October 2020 disclosure; later updated observations do not correct the earlier vintage. IDR balance drops $782,759 while its pool share rises 0.622 percentage point (unrounded calculation); footnote combines income-sensitive and income-based repayment, not today's federal SAVE/PAYE/RAP cohorts. Weighted remaining maturity rises two months despite a three-month elapsed period: prepayment selection, reweighting, changes in scheduled terms and status composition are alternatives to any inference of actual extensions. Not a projected note weighted average life. April and July status row sums agree with their pool totals exactly and within one dollar respectively (rounding control); counts agree exactly, and segments are not unique borrowers. Neither validates underlying account tapes.

Designated interest decreases $208,465; subtracting designation from pool yields a $8,535,210 decline in the residual, not collections or lawful principal. Designation is not actual posting and is already included in pool; no addition to exposure. No inference of capitalization in the disaster cohort.

## Deterministic reproduction

```js
const a={p:386601516,c:2803549,f:52276115,n:1232,d:13440929,dn:333,idr:138488345,idrn:2912,term:192,rows:[11113871,52276115,6924007,9391274,8639124,298257125],counts:[385,1232,95,119,146,12877]},b={p:377857841,c:2595084,f:49038540,n:1115,d:7335985,dn:159,idr:137705586,idrn:2862,term:194,rows:[11577270,49038540,8024876,8009664,8460365,292747127],counts:[384,1115,122,88,133,12384]};
const sum=x=>x.reduce((s,v)=>s+v,0);
const checks=[sum(a.rows)===a.p,sum(b.rows)-b.p===1,sum(a.counts)===14854,sum(b.counts)===14226,b.p-a.p===-8743675,b.c-a.c===-208465,b.f-a.f===-3237575,b.d-a.d===-6104944,a.f-a.d===38835186,b.f-b.d===41702555,(b.f-b.d)-(a.f-a.d)===2867369,(b.n-b.dn)-(a.n-a.dn)===57,b.idr-a.idr===-782759,b.idr/b.p>a.idr/a.p,b.term-a.term===2,(b.p-b.c)-(a.p-a.c)===-8535210];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Sixteen assertions passed on transcribed source figures. No application code change or full regression suite run.

## Accountability and coverage

Trace FFEL entitlement and dated program request/notice to authorized servicer transition, eligible lender trustee and separate guarantor/reinsurance agreements, trust asset, A-5C representation, beneficiary/liability bearer and correction. Still require dated status codes, individual authorization and capitalization journals, payoff/claim/transfer/reversal bridge, executed terms, final remarketing and distribution records. Potential duration and cash-flow sensitivity is relevant to the total mix; no material misstatement, scienter, purchase/sale, reliance, loss causation, standing, injury or misconduct established. SEC structured finance and ED FFEL oversight remain separate. HPK–GER nonmonetization, HM87/JM76, GH83/Î_N, rights-first Delta Bingo, theta uncertainty, gamma steering, operative legal constraints and Round 7 ATM/no backdating preserved. Lawful claims, market claims and actual payments distinct; unknowns remain unknown.

Fresh targeted indexed court/DOJ, ED/FSA, OIG/GAO, issuer/SEC, Protect Borrowers/PPSL/NCLC/Debt Collective and six-state AG searches did not recover a further urgent operative development; not exhaustive docket or state coverage. FSA Dec 21 notices already logged. OIG [December 15 FY2026 performance report metadata](https://oig.ed.gov/reports/other/fy2026-performance-results-report) recovered, body unrecovered. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 18 4.98%, displayed update Dec 21 15:17 CST, next release Dec 22; unchanged. [NY Fed methodology](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately accessed; [original workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible, primary ACM numerical value/observation/publication unknown. No proxy, spot change, external action or independent task change.
