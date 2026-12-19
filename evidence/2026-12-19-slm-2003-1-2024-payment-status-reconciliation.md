# SLM 2003-1 — January 2024 payment-status discrepancy and adjacent controls

Reviewed 2026-12-19; historical discovery, not new issuer event. Parent 93aa41be0b08f67afbfa60f5eaea42b15ce5fd57. Recovers three exhibits previously explicitly unrecovered in [October 2024 reconciliation](2026-12-12-slm-2003-1-2024-maturity-punctuation.md); extends [October 2023 record](2026-12-12-slm-2003-1-2023-disclosure-vintage.md). No prior record overwritten.

## Source and dates

SLM Student Loan Trust 2003-1, CIK 1321778, A-5C Reset Rate Notes (CUSIP 78442GFM3 per earlier instrument crosswalk). Navient Solutions LLC administrator furnished preliminary memoranda to the remarketing agent for distribution to QIBs, per Item 8.01 in each cover. Statistical dates and furnishing/report dates are distinct.

| Cutoff | Furnishing/report date | Accession | Exhibit |
|---|---|---|---|
| 2024-01-31 | 2024-03-05 | 0001140361-24-011478 | [99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036124011478/ef20023225_ex99-1.htm) |
| 2024-04-30 | 2024-06-05 | 0001140361-24-029030 | [99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036124029030/ef20030632_ex99-1.htm) |
| 2024-07-31 | 2024-09-04 | 0001140361-24-040088 | [99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036124040088/ef20035359_ex99-1.htm) |

Covers: [March](https://www.sec.gov/Archives/edgar/data/1321778/000114036124011478/ef20023225_8k.htm), [June](https://www.sec.gov/Archives/edgar/data/1321778/000114036124029030/ef20030632_8k.htm), [September](https://www.sec.gov/Archives/edgar/data/1321778/000114036124040088/ef20035359_8k.htm). January exhibit directly rendered and separately indexed by web search with identical malformed amount and selected surrounding values; not independent source bytes. Independent within-document benchmark, borrower-rate and delinquency reconciliations, plus separate April/July filings as temporal controls. Complete January submission and filing index inaccessible; exact acceptance, first availability, raw bytes, investor receipt, final memorandum, trade and actual settlement unknown.

## January payment status: original rendered amounts and printed shares

Annex A p. A-6, rendered lines 207–219. Headline 250861654 USD. The malformed first-year amount is retained literally, numeric source value null.

| Status | Segments | Original amount USD | Printed % | Computed % rounded to one decimal |
|---|---:|---:|---:|---:|
| Deferment | 195 | 5837193 | 2.3 | 2.3 |
| Forbearance | 777 | 42991043 | 16.7 | 17.1 |
| First year | 59 | 4.721.482 (malformed) | 1.6 | null (1.9 conditional) |
| Second year | 59 | 4846755 | 1.8 | 1.9 |
| Third year | 85 | 5494964 | 2.5 | 2.2 |
| More than 3 years | 6702 | 199774330 | 75.2 | 79.6 |
| Printed total | 7877 | 250861654 | 100.0 | — |

The five unambiguously formatted amounts alone exceed the headline by $8082631 (3.22% of headline). Conditional punctuation normalization to 4721482 produces a $12804113 excess (5.10% of headline), not a corrected source amount. A balancing first-year value would have to be negative (-8082631) if all five other amounts and the headline were exact, incompatible with ordinary nonnegative principal distribution. Therefore punctuation alone cannot resolve this table. Counts reconcile; printed shares sum to 100.1%, consistent with rounding in aggregate, but four well-formed rows individually fail nearest-0.1-point share checks. No unique allocation or cause established. Jan composition benchmark sum exactly equals headline (Annex A A-2); borrower-rate rows A-3 sum to headline minus $1; delinquency rows A-4 exactly equal headline. These cross-checks favor the headline as working denominator, not independently audited tape validation. April and July payment-status amounts sum exactly and all six shares round to printed values (April named table, July A-7). October payment-status sum was exact per prior record; distinct maturity-table issue survives. Later cutoffs are controls, not corrected January disclosure.

| Cutoff | Headline | Included interest to be capitalized | Conditional residual excluding that component |
|---|---:|---:|---:|
| Jan | 250861654 | 3268780 | 247592874 |
| Apr | 234125932 | 4403184 | 229722748 |
| Jul | 201176243 | 3311105 | 197865138 |

GH83/Î_N: these are definitional residuals, not verified lawful principal, realized capitalization or cash. Do not count residuals across tables or cutoffs as independent losses. No inferred cohort flow from changing balances. The 5.10% is a stock-distribution inconsistency conditional on normalization, not a rate spread, security price effect or injury.

## Reproduction

```js
const T=250861654, sum=a=>a.reduce((s,v)=>s+v,0);
const jan=[5837193,42991043,null,4846755,5494964,199774330];
const shares=[23,167,16,18,25,752], counts=[195,777,59,59,85,6702];
const known=jan.filter(v=>v!==null), candidate=4721482;
const rates=[19172,1240547,13861505,31713423,58312784,15602220,43897809,69085704,17128489];
const del=[228665804,6840650,4428151,2552959,1479816,1864708,992625,4036941];
const apr=[6710102,45566084,3837929,2460070,5435235,170116512];
const jul=[4358465,44820592,3428154,2071448,5220635,141276949];
const tenths=(x,t)=>Math.round(1000*x/t);
const checks=[
38441647+212420007===T, sum(rates)-T===-1, sum(del)===T,
sum(counts)===7877, jan[2]===null, sum(known)-T===8082631,
sum(known)+candidate-T===12804113, T-sum(known)===-8082631,
jan.map((v,i)=>v===null?null:tenths(v,T)===shares[i]).join(",")==="true,false,,false,false,false",
tenths(candidate,T)===19, sum(apr)===234125932, sum(jul)===201176243,
apr.map(v=>tenths(v,234125932)).join(",")==="29,195,16,11,23,727",
jul.map(v=>tenths(v,201176243)).join(",")==="22,223,17,10,26,702",
T-3268780===247592874,234125932-4403184===229722748,201176243-3311105===197865138];
if(!checks.every(Boolean))throw Error("reconciliation");
```

17 deterministic assertions executed on transcribed values. No application code changed or full suite run.

## Accountability / unresolved

HPK–GER/HM87 pp.312–313/JM76 Figs.2/4; rights-first Delta Bingo, Round 7 ATM and no backdating. Trace lawful borrower repayment status and dated notice/input through servicer/administrator, actual account posting, trust asset, separate FFEL guaranty/reinsurance and noteholder claim, final disclosure, actual agreement and cash settlement. No implied actual payment, purchase/sale, standing, reliance, loss causation, scienter, breach or fraud. Materiality inquiry: magnitude and repayment-status relevance to expected cash flow matter, but assess contemporaneous total mix including final memorandum, other distributions and correction notices; formatting, stale rows, denominator or extraction differences remain alternatives. SEC disclosure competence distinct from Delaware trust-contract recourse and ED/FSA servicing/guarantor authority. Need original submission and signed tape validation, same-cutoff trustee totals, actual final memorandum and corrected dissemination, trade and settlement records. Preserve unknown branches.

## Other coverage

[DGS10](https://fred.stlouisfed.org/series/DGS10) reconfirmed 4.99% observed Dec 17, displayed update Dec 18 15:16 CST, next release Dec 21. [NY Fed ACM landing page](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately inspected; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible, primary numerical input and release remain null. No secondary proxy substituted. No spot change. Targeted Supreme Court, appellate, AliKhan/Havens/Missouri, FSA, DOJ, OIG/GAO, issuer/SEC, advocacy and six-state AG searches did not verify a new urgent development; not comprehensive docket or source coverage. [D.D.C. 26-1780 reproduced docket](https://dockets.justia.com/docket/district-of-columbia/dcdce/1%3A2026cv01780/292690) still retrieved Nov 12 and shows Dec 18 reply due, actual filing unrecovered. FSA index shows Dec 16 announcements. Direct court coverage incomplete. No external action or independent monitoring setting changes.
