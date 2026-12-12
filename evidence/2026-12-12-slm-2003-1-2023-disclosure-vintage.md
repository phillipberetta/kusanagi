# SLM 2003-1 — October 2023 disclosure vintage and malformed amount control

Reviewed 2026-12-12; historical recovery, not a new issuer event. Parent 6c647358c341fad0ace58ee5b802a52b820b5dc9. Extends [2025 negative controls](2026-12-10-slm-2003-1-2025-negative-controls.md), [April 2026 composition](2026-12-09-slm-2003-1-april-composition-vintage.md), and [July/October 2026 reconciliation](2026-12-07-slm-2003-1-july-october.md). No prior values overwritten.

## Source and dates

SLM Student Loan Trust 2003-1, CIK 1321778, accession 0001140361-23-056415. [Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000114036123056415/ef20015876_8k.htm) indexed text identifies December 5, 2023 report and furnishing date, Navient Solutions LLC as administrator, Class A-5C Reset Rate Notes (CUSIP 78442GFM3 per earlier benchmark record), and October 31 statistical cutoff. [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036123056415/ef20015876_ex99-1.htm), direct rendered Annex A, pp. A-1–A-6 and named guaranty and repayment terms tables, supplies the numbers. Direct 8-K and filing index retrieval failed; exact filing/acceptance, public availability, raw bytes, final memorandum, investor receipt, trade and settlement unrecovered.

Independent arithmetic across distributions, and a separate indexed/rendered SEC exhibit at [CIK 1321767 accession 0001140361-23-056417](https://www.sec.gov/Archives/edgar/data/1321767/000114036123056417/ef20015877_ex99-1.htm) reproduce the same headline, benchmark components and malformed payment-status footnote. A third [indexed exhibit at CIK 1321755](https://www.sec.gov/Archives/edgar/data/1321755/000114036123056419/ef20015878_ex99-1.htm) displays identical selected values; its [cover 8-K](https://www.sec.gov/Archives/edgar/data/1321755/000114036123056419/ef20015878_8k.htm) identifies 2003-7 A-5B, not 2003-1. The direct third exhibit and second cover were unavailable. Treat the repeated text as a source-provenance warning, not independently verified distinct collateral, actual issuer-level duplication or a certified original exhibit comparison. Shared web extraction/index error remains a competing explanation. Do not import those other exhibit values into separate trust ledgers or sum them. Raw complete submissions and independent trustee reports needed. Adjacent July 2023 and April 2024 exhibits were not recovered.

## Arithmetic on 2003-1 rendered text

Headline USD 308647088, expected capitalized accrued interest 2418314, 7764 borrowers, 13826 loan segments, printed mean per borrower 39754. Benchmarks: T-bill 49930617, 30-day Average SOFR 258719471. Printed shares 16.18% and 83.82%.

| Table | Populated rows minus headline USD |
|---|---:|
| Benchmark | +3000 |
| Borrower interest rates | -89 |
| Delinquency | 0 |
| Guaranty | +1 |
| Payment status | +1 |
| Repayment terms | 0 |

The first two differences exceed the conservative whole-dollar rounding envelopes ($1.50 and $7 respectively). $3000 is approximately 0.0972 basis point of the headline stock, not a rate or payment. Both the headline and benchmark sum divided by 7764 round to the printed mean; the two benchmark shares round correctly even against the headline. These tests cannot identify a unique balancing cell. Conditional alternatives (not issuer corrections): if only SOFR balance is wrong, 258716471; if only T-bill balance is wrong, 49927617; if headline alone is wrong, 308650088, which conflicts with the other selected distributions. The $89 residual likewise has no uniquely identified row. Do not aggregate these overlapping residuals or apply them to 2026.

## Malformed forbearance subset

Payment-status footnote (1), A-6, prints approximately 85 loans, amount "$2,710,7648" and share 0.88% of pool principal. Preserve the malformed string; recovered numeric amount is null. Simply stripping commas yields 27107648 (8.78% of headline), inconsistent with 0.88%. Dropping the last digit gives a plausible 2710764 (0.87827%), not a recovered correction. Conditional on conventional nearest-0.01-percentage-point rounding and the printed denominator, all whole-dollar values 2700663 through 2731526 fit 0.88%; no exact figure follows. Total forbearance 40277521 across 1135 segments is a broader category and cannot be added to its subset. No amount of actual payments, unpaid benefits or borrower-level status is established.

## Reproduction (JS)

```js
const sum=a=>a.reduce((x,y)=>x+y,0), T=308647088;
const bench=[49930617,258719471], rate=[29121,11508052,20642467,36162164,48045125,13112305,14370471,24614367,28989151,13533835,33421670,42327564,21890707], del=[277000369,9872428,6843998,4214347,1525942,2857053,1817838,4515113], guar=[4611838,399619,19146906,224623775,8740607,2691191,2915757,12816626,32700770], status=[8949994,40277521,3583320,3655193,5890328,246290733], terms=[122428452,91480087,94738549];
const checks=[sum(bench)-T===3000,sum(rate)-T===-89,sum(del)===T,sum(guar)-T===1,sum(status)-T===1,sum(terms)===T,Math.round(T/7764)===39754,Math.round(sum(bench)/7764)===39754,T-2418314===306228774,Math.ceil(T*875/100000)===2700663,Math.ceil(T*885/100000)-1===2731526,Math.round(2710764/T*10000)===88,Math.round(27107648/T*10000)===878];
if(!checks.every(Boolean))throw Error("arithmetic");
```

13 assertions passed on the rendered transcriptions. Earlier 2025 selected negative controls remain valid on their own cutoffs. The 2023 rendered discrepancies narrow the historical search for disclosure-control inconsistencies, not the first occurrence or a causal attribution. Possible isolated formatting/transcription or shared ingestion errors must be tested against original bytes. Quantitative scale is small; qualitative significance turns on recurrence, control provenance, correction dissemination and what the actual investor received. No materiality, scienter, standing, reliance, purchase/sale, loss causation, fraud or breach finding.

GH83/Î_N: headline less expected capitalization = 306228774, a definitional residual, not verified lawful principal or cash. HPK–GER/HM87/JM76, rights-first Delta Bingo and Round 7: distinguish entitlement and actual account transition, servicer and trustee, separate guaranty/reinsurance and note claims, contemporaneous disclosure/authorization and tender, settlement, recipient and recourse. No backdating or security spread inferred. SEC structured-finance disclosure and Delaware trust-contract review remain separate from ED/FSA guarantor oversight. Next gate: actual SEC submission bytes and attachment hashes from the three accessions, trustee cutoff reports, account aggregates, signed validation, correction lineage and actual final offering/settlement. No external action.

## Other checkpoint coverage

FRED [DGS10](https://fred.stlouisfed.org/series/DGS10) direct series page reconfirmed 4.93% observed Dec 10, updated Dec 11 15:16 CST, next release Dec 14; not live. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately inspected, no numerical observation/release recovered. No spot changes. [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) latest items include previously recorded GEN-26-07 and GENERAL-26-49 update. Targeted Supreme Court, Havens, Missouri/SAVE, SEC, DOJ, OIG/GAO, advocacy and six-state AG searches did not verify a new urgent disposition or A-6C auction outcome; search coverage is not docket completeness, and no fresh six-state enforcement records recovered. Prior records unchanged. No task changes.
