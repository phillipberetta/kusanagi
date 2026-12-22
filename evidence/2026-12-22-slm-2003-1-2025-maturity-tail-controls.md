# SLM 2003-1: historical maturity-tail negative controls
Recovered 2026-12-22; historical measurements, not new issuer events. Extends [2025 negative controls](2026-12-10-slm-2003-1-2025-negative-controls.md), which tested other distributions; no previous values superseded. SLM Student Loan Trust 2003-1, Class A-5C, CUSIP 78442GFM3.

## Source and date ledger
- [SEC 0001140361-25-033815 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036125033815/ef20055053_ex99-1.htm), Annex A composition and maturity distribution (rendered lines 51–65, 167–207): measurement 2025-07-31, furnished 2025-09-03. Previously recovered index acceptance 16:24:14 on filing date; timezone and first public availability not independently resolved here.
- [SEC 0001140361-25-044175 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036125044175/ef20060556_ex99-1.htm), Annex A composition and maturity distribution (48–62, 162–199): measurement 2025-10-31, furnished 2025-12-03; precise acceptance/first availability unrecovered.
- [Original prospectus supplement](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), S-11 and S-51: reset-rate notes final maturity 2032-12-15. [Fitch security listing](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), A-5C, corroborates identifier and date, with rating action 2026-10-21. Rating action is historical, not a new event; original terms and later listing are independent sources for maturity, not independent audits of Annex A. Actual reset/trade/settlement dates and current executed amendments not established here.
- Original exhibit values transcribed below, not inferred corrections. Counts refer to loan segments, not unique borrowers. Both exhibits include interest designated for capitalization ($1,376,581 and $1,522,418 respectively) in reported principal; actual posting and legality unknown.

| Measure | 2025-07-31 | 2025-10-31 |
|---|---:|---:|
| Published balance USD | 178927565 | 174351335 |
| Sum of maturity rows USD | 178927566 | 174351336 |
| Published and recomputed segment count | 5661 | 5412 |
| Published weighted remaining months | 216 | 219 |
| 301–312 month balance USD | 44866524 | 49387021 |
| 301–312 month segments | 636 | 679 |
| Derived >96 month balance USD | 153654632 | 150563295 |

One dollar difference in each row sum is consistent with stated rounding; no inferred replacement of published totals. The 301–312 bucket increases $4,520,497, from 25.08% to 28.33% of disclosed pool (+3.25 percentage points), while the pool declines $4,576,230. The >96 month tail falls $3,091,337 but rises in share (85.88% to 86.36%). Both cutoff dates are less than 96 months before 2032-12-15; the selected tail is a conservative subset of loans whose scheduled end dates exceed the note's final maturity, not the amount of principal due after that date. The 85–96 bucket cannot be allocated exactly from grouped data. No independent reconstruction of published weighted means from exact loan dates.

## Deterministic arithmetic (USD integers; shares rounded to basis points)
Rows in published order: 0–3, 4–12, then 12-month bands 13–24 through 349–360, then 361+.
```js
const j=[31139,205835,1267760,2005158,2073218,2773691,4183945,7186983,5545205,4632012,5434867,8563940,8400850,6568330,5987175,4121031,5871377,4945283,3577609,4279954,3884988,6295670,2946714,2610583,3615793,21652743,44866524,1259932,821575,610213,466950,2240519];
const o=[27761,238472,1175977,1506019,1912809,2903823,4420586,6516438,5086156,4056778,5198924,8947591,7508390,7007838,5322534,4772000,5543769,3434432,3314124,2866598,5283631,5035639,2500934,2120034,4079211,18039552,49387021,1329557,892926,546680,1094248,2280884];
const jc=[33,127,438,298,267,237,305,489,319,216,206,289,245,199,143,115,134,116,94,92,93,78,59,60,57,257,636,14,7,8,4,26];
const oc=[36,143,411,266,241,245,317,446,283,189,194,305,227,179,135,121,127,87,84,77,90,71,56,54,63,225,679,9,8,5,7,32];
const sum=a=>a.reduce((x,y)=>x+y,0),bp=(v,t)=>Math.round(10000*v/t),jt=178927565,ot=174351335;
const tests=[j.length===32,o.length===32,sum(j)===jt+1,sum(o)===ot+1,sum(jc)===5661,sum(oc)===5412,ot-jt===-4576230,o[26]-j[26]===4520497,oc[26]-jc[26]===43,sum(j.slice(9))===153654632,sum(o.slice(9))===150563295,sum(o.slice(9))-sum(j.slice(9))===-3091337,bp(j[26],jt)===2508,bp(o[26],ot)===2833,bp(sum(j.slice(9)),jt)===8588,bp(sum(o.slice(9)),ot)===8636];
if(!tests.every(Boolean)) throw Error("maturity tail reconciliation");
```
16 assertions passed in this checkpoint.

## Interpretive boundary and evidence gate
HPK–GER / HM87 / JM76: the surviving collateral composition can lengthen as balances decline; selection, reweighting, servicing corrections and actual changes to schedules are distinct possible explanations. GH83/Î_N: reported capitalization designation is not an authorized or performed capitalization. Neither a longer scheduled term nor a reset implies cash loss, wrongful extension or delayed borrower remedy. Rights-first Delta Bingo: entitlement and dated notice/authorization → actual loan transition → servicing ledger and trust/guarantor ownership and recourse → trustee waterfall and exact security representation → noteholder/borrower entitlement and remedy. Round 7: no retroactive strike or hypothetical trade. Actual installment cash flows, principal amortization, prepayments, guarantee and support draws, call/auction conditions and note outstanding balances must be recovered before inferring any funding gap. The original prospectus contemplates early repayment and purchase or auction of collateral. No causal loss, fraud, legal standing or security valuation conclusion. Materiality requires contemporaneous total mix and actual transaction evidence. SEC disclosure and Delaware trust/contract review remain distinct from ED FFEL oversight.

Coverage: targeted public court, federal agency, issuer, advocate and six-state searches did not establish a new urgent event; full docket and evidence enumeration incomplete. DGS10 unchanged; primary ACM10 numeric release and December 15 OIG report body unrecovered. No spot or monitoring changes. No external action.
