# SoFi Exhibit K — signed monthly and lifetime savings

Historical recovery 2026-12-14; extends [2017 OCC / FTC compliance chronology](2026-12-13-sofi-occ-ftc-compliance-clock.md), not a new violation. Reviewed main head daba0cae0e8ec80816a6082c019aa93d2e9b9aea.

## Source and date lineage

- [FTC matter 162-3197, Exhibit K, PDF p.40](https://www.ftc.gov/system/files/documents/cases/social_finance_162_3197_combined_exhibits_2-27-18_to_outside_counsel_0.pdf#page=40), source page image inspected against extracted text. Exhibit published with proposed complaint October 29, 2018 and listed again February 25, 2019 in [FTC case chronology](https://www.ftc.gov/legal-library/browse/cases-proceedings/162-3197-social-finance-inc-sofi-lending-corp-matter). Underlying screen capture date and first availability not recovered. Personal identifiers omitted; no evidence whether these input values relate to a real completed transaction.
- [Final administrative complaint](https://www.ftc.gov/system/files/documents/cases/162_3197_sofi_complaint_02-22-19.pdf#page=8), issued February 22, 2019, paras. 15–16 and Count I: explicitly describes the zero-savings treatment in this exhibit. [Federal Register November 6, 2018, 83 FR 55541](https://www.govinfo.gov/content/pkg/FR-2018-11-06/pdf/2018-24226.pdf) corroborates the agency's description; not an independent borrower-level measurement.
- [Final consent order C-4673](https://www.ftc.gov/system/files/documents/cases/162_3197_sofi_decision_and_order.pdf#page=3), I.A–C, p.3 image checked: prohibits misleading zero savings and requires reliable contemporaneous substantiation. Issued February 22, 2019, published final February 25 per chronology; exact timestamp unknown. Respondents neither admitted nor denied allegations except as specified; no present breach inferred. No source bytes hashed.

## Deterministic exhibit reconciliation

Baseline input $25,000, 7.00%, ten years; displayed monthly $290.27, lifetime $34,832.40. Rates include 25 bp autopay discount; not evidence of activation. Displayed amounts are reproduced as cents, no recalculation of amortization assumptions. Signed savings are baseline minus option cost; positive means reduction, negative means additional expense. Each row is a mutually exclusive quote, not additive exposure.

| Term (years) | Display monthly | Display lifetime | Display monthly savings | Display lifetime savings | Inferred signed monthly savings | Inferred signed lifetime savings |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 457.60 | 27456.00 | 0.00 | 7376.40 | -167.33 | 7376.40 |
| 7 | 344.60 | 28946.40 | 0.00 | 5886.00 | -54.33 | 5886.00 |
| 10 | 263.52 | 31622.40 | 26.75 | 3210.00 | 26.75 | 3210.00 |
| 15 | 202.62 | 36471.60 | 87.65 | 0.00 | 87.65 | -1639.20 |
| 20 | 173.74 | 41697.60 | 116.53 | 0.00 | 116.53 | -6865.20 |

Variable-rate options display initial monthly savings only; lifetime cost and savings vary, thus numerical lifetime fields are null, not zero.

| Term | Display initial monthly | Display initial monthly savings | Inferred signed initial monthly savings |
|---:|---:|---:|---:|
| 5 | 445.78 | 0.00 | -155.51 |
| 7 | 325.85 | 0.00 | -35.58 |
| 10 | 243.60 | 46.67 | 46.67 |
| 15 | 179.52 | 110.75 | 110.75 |
| 20 | 149.07 | 141.20 | 141.20 |

The zero floor fits every displayed fixed and variable savings cell for which the numeric inputs are available. That is an observational fit, not proof of the original code path. For example the 20-year option lowers monthly payment $116.53 while increasing displayed nominal lifetime outlay $6,865.20; the 5-year option reduces nominal lifetime outlay $7,376.40 while increasing monthly obligation $167.33. Neither is an estimate of actual payment, loss, or discounted economic welfare. The agency's stated selection concerns for advertised average monthly and lifetime figures are consistent with these distinct dimensions; missing cohort counts and source data prevent recalculating population averages.

```js
const baseM=29027,baseT=3483240;
const rows=[[5,45760,2745600,737640,0],[7,34460,2894640,588600,0],[10,26352,3162240,321000,2675],[15,20262,3647160,0,8765],[20,17374,4169760,0,11653]];
const vars=[[5,44578,0],[7,32585,0],[10,24360,4667],[15,17952,11075],[20,14907,14120]];
const checks=[baseM*120===baseT,...rows.flatMap(([n,m,t,ds,ms])=>[m*n*12===t,Math.max(0,baseT-t)===ds,Math.max(0,baseM-m)===ms]),...vars.map(([n,m,s])=>Math.max(0,baseM-m)===s)];
if(!checks.every(Boolean))throw Error("check failed");
```
21 integer-cent assertions passed in JavaScript; no CI claim.

## Rights-first and attribution

HPK–GER, HM87/JM76: signs and selection are part of observability. GH83/Î_N: display totals do not determine capitalized interest, lawful federal payment schedule, private refinancing payoff or entitlement foregone. Round 7: no backdating of the quoted input, eligibility or actual agreement. Trace entitlement → dated input → authorized originator → signed agreement and payoff → asset ownership, servicing/recourse, security representation → beneficiary and liability bearer. No actual origination/disbursement, servicing transfer, ABS/CUSIP, actual borrower loss, scienter, purchase/sale, reliance or loss causation mapped. FTC Bureau of Consumer Protection has order-specific oversight; SEC materiality remains distinct. Actual compliance records, executed loan documents and historic license Exhibit 12 remain unresolved.

## Fresh-source screen

[SoFi Technologies DEFA14A, accession 0001818874-26-000075](https://www.sec.gov/Archives/edgar/data/1818874/000181887426000075/sofidefa14a2026svi.htm), [index](https://www.sec.gov/Archives/edgar/data/1818874/000181887426000075/0001818874-26-000075-index.htm), filed December 11, 2026, accepted 16:21:03 as displayed, describes optional standing board-aligned retail voting instructions with two coverage alternatives. Governance solicitation, not proof of vote, capital raise, facility repricing or loan performance. Exact participation and revocation performance unrecovered; no conclusion of improper governance. [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) latest Dec 11, FVT/GE and distance reporting previously covered. Targeted public search for urgent judicial/agency/issuer and six-state matters found no verified fresh urgent disposition; not exhaustive or direct PACER/state-registry coverage; professional-degree docket reproduction unavailable. DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) latest Dec 10 observation 4.93%, Dec 11 update 15:16 CST, next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; numerical release not exposed, dates and value null. No spot changes. Evidence-directory listing failed; prior SoFi record, recent commits and protocol corrections inspected. No external action or task settings changed.
