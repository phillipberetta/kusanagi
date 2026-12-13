# SLM 2003-1 — adjusted-pool boundary and historical capitalization control

Reviewed 2026-12-12 (Central time). Historical source recovery, not a new December transaction. Parent observed 76ce71f8e3cf05869b0a01ca73030e9a835cbd52. Extends [June 2022 waterfall](2026-12-11-slm-2003-1-june-2022-waterfall-control.md) and [reset/auction bridge](2026-12-07-slm-2003-1-reset-auction-bridge.md); no earlier value overwritten.

## Source vintages and independent cross-check

- [Original SEC 424B5](https://www.sec.gov/Archives/edgar/data/949114/000104746903003223/a2100666z424b5.htm), accession 0001047469-03-003223, January 2003, Glossary, Adjusted Pool Balance, and S-60–61 principal/waterfall provisions. The original definition includes the specified reserve in adjusted pool when the pool exceeds 40% of initial pool; at or below 40%, adjusted pool equals pool. This is a contractual representation boundary, distinct from the 12% notice and 10% purchase/auction/acceleration branches. Current conformed indenture/amendments not independently recovered in this run.
- [Issuer December 2013 quarterly report](https://images.navient.com/investors/debtasset/SLM-Loan-Trusts/01-05/2003-1/031QT1113c.pdf), printed pp.2–3, 5, 7–8, 11; collection Sep 1–Nov 30, 2013; distribution Dec 16, prior distribution Sep 16. Parsed original issuer PDF; page image retrieval failed on five attempted pages. Numerical cross-checks below and the separately recovered 2022 report corroborate structure and exact initial denominator, not all 2013 reported performance. Exact publication/first availability and original byte hash unknown.
- [Issuer June 2022 quarterly report](https://images.navient.com/Investors/debtasset/SLM-Loan-Trusts/01-05/2003-1/0301QT0522.pdf), printed p.2 re-opened and visually checked; measurement May 31, distribution Jun 15, 2022. The 2022 report corroborates initial balance and the at-or-below-40% definition. It is a different vintage of the same trust, not independent audit of 2013.

## Distinct stocks and reported performance

USD, cents preserved. Initial pool 2,055,371,512.04 (principal 2,046,987,868.01 plus expected capitalization 8,383,644.03). The 2013 and 2022 reports agree.

| Measure | Aug 31 2013 / Sep 16 distribution | Nov 30 2013 / Dec 16 distribution | May 31 2022 / Jun 15 distribution |
|---|---:|---:|---:|
| Loan principal | 841745929.31 | 828430320.25 | 335950112.92 |
| Expected capitalization | 4245727.99 | 4106548.56 | 2203571.56 |
| Pool | 845991657.30 | 832536868.81 | 338153684.48 |
| Specified reserve for adjusted-pool calculation | 3083057.00 | 3083057.00 | N/A |
| Actual reserve account balance as reported | 3083057.00 | 3083057.00 | 3083057.00 |
| Adjusted pool / total note principal | 849074714.30 | 835619925.81 | 338153684.48 |

Both observed vintages report parity of 1.00000, although pool-definition membership changes. November 2013 pool fraction 40.50542026%; May 2022 16.45219283%. The 2022 reserve remains reported in the account, even though excluded from adjusted pool. Do not equate the exclusion with cash release, loss, payment or extinguishment of support. The exact threshold crossing date is not recovered.

2013 ending note principal: A5A 78442GFK7 227875904.29; A5B 78442GFL5 294563772.27; A5C 78442GFM3 274012811.43; B 78442GFJ0 39167437.82. Sum reconciles to adjusted pool. P.1 names SLM Funding LLC depositor, Sallie Mae Inc. servicer/administrator, Deutsche Bank National Trust Company indenture trustee, Deutsche Bank Trust Company Americas eligible lender trustee and SLM Investment Corp. residual certificateholder. The 2022 report instead identifies Navient Funding as depositor/residual certificateholder and Navient Solutions as servicer/administrator. Dated representations only; actual succession instruments and present entitlements remain separate.

2013 report p.3 total principal receipts 17,659,827.35, including borrower 10,362,540.79, guarantor 5,576,215.38, consolidation 1,557,499.72, servicer reimbursement 922.22 and rejected-claim repurchase 162,649.24. Other principal and seller reimbursement printed dashes. The printed net noncash principal activity (4,344,218.29) uses a cash-flow sign; reversing that sign reconciles the principal stock. P.5 gross capitalization 4,439,451.11 differs from implied net activity by 95,232.82; period loss 92,409.46 differs from that gap by 2,823.36. Cumulative loss movement matches reported period loss exactly in this vintage, unlike the already recorded June 2022 control. Do not add these residuals, treat them as an unexplained payment, or infer unlawful capitalization; other noncash adjustments, vintages or classification may explain the gap.

P.7 reports available funds 25,429,684.70; primary servicing 347,171.27; administration 25,000.00; A interest 1,453,109.69; B interest 85,953.27; A principal 12,824,131.45; B principal 630,657.04; residual certificateholder 10,063,661.98. Other waterfall rows show dashes. These are reported allocations, not bank receipts. P.8 reports no note balance, cumulative default or enhanced senior priority trigger in this period. No actual borrower eligibility or refund follows.

## Boundary test, not exposure

2013 parsed footnote p.2 says reserve inclusion lasts until pool is less than 40%; 2022 image says less than or equal to 40%, consistent with original prospectus. Treat the former as a provisional wording difference pending 2013 page image (could be extraction error). Both observed balances are off the boundary, so neither implies a misapplied equality condition. Exact 40% of initial balance = $822,148,604.816; contractual rounding convention not recovered. Equality is impossible for a whole-cent pool balance on this denominator absent rounding. In a synthetic constant-reserve, cent-denominated example, the transition from $822,148,604.82 to $822,148,604.81 changes adjusted pool by $3,083,057.01 under the original definition. This is a discontinuity in contractual representation, not market gamma, cash loss, borrower burden, facility spread or proof of actual crossing. No backdating, extrapolation or additive exposure.

## Deterministic checks

```js
const initial=205537151204n,p=83253686881n,res=308305700n,prior=84599165730n;
const checks=[
84174592931n-1765982735n+434421829n===82843032025n,
82843032025n+410654856n===p,
84174592931n+424572799n===prior,
204698786801n+838364403n===initial,
22787590429n+29456377227n+27401281143n+3916743782n===p+res,
prior-p===1282413145n+63065704n,
443945111n-434421829n===9523282n,
9523282n-9240946n===282336n,
377403418n-368162472n===9240946n,
1036254079n+557621538n+155749972n+92222n+16264924n===1765982735n,
34717127n+2500000n+145310969n+8595327n+1282413145n+63065704n+1006366198n===2542968470n,
5n*p>2n*initial,5n*33815368448n<2n*initial,2n*initial%5n===3n
];
if(!checks.every(Boolean))throw Error("fixture");
```

Fourteen assertions executed and passed. GH83/Î_N: distinguish expected capitalization, gross capitalization, net noncash principal, reserve inclusion and actual receipts; HPK–GER: representation does not change the lawful underlying claim. HM87 pp.312–313/JM76 Figs.2/4: separate compensation, data classification, authorized performance, monitoring and actual residual allocation. Rights-first Delta Bingo / Round 7: preserve legal constraints, dates, beneficial entitlement and actual settlement; local delta/gamma cannot replace discrete contractual predicate. No finding of fraud, scienter, reliance, purchase/sale, loss causation, statutory breach or current default. SEC disclosure and Delaware trust-contract review remain distinct from ED/FSA oversight. Need intervening trustee reports around 40% crossing, actual reserve movements, conformed agreements, noncash adjustment ledger, 2013 original image and current auction/remedy records.

## Coverage

README, major-answers corrections, evidence listing, recent commits, related records and both spot files inspected. Targeted searches for Supreme Court/circuits, DOJ, Havens (Nov 18 ECF 36 latest recovered opinion), Missouri §1082, professional-degree litigation, ED/FSA, SEC/issuer, GAO/OIG, borrower organizations and six states. FSA index latest visible December 11 GEN-26-07 (existing NSLDS lane); no new material operative change established. Direct Havens docket and current issuer rate report inaccessible. December 3 SLM 2003-1 8-K still recovered; December 2026 actual settlement or corrected exhibit not verified. Not exhaustive docket, state or enforcement coverage. [FRED](https://fred.stlouisfed.org/series/DGS10) directly confirms Dec 10 4.93%, Dec 11 update 15:16 CST, next release Dec 14; H.15 separately corroborates. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached; primary numerical vintage and publication date unavailable; secondary lead not accepted as primary observation. No forward-fill, spot revision, external action or independent task changes.
