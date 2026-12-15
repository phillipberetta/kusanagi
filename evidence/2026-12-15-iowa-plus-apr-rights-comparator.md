# Iowa ISL — PLUS APR and rights comparator

Reviewed 2026-12-15; historical reconstruction, not a new event. Parent 71d7b48a97d0ae74f6c20c33a7abd09c5b87dc71. Extends [Iowa bond oversight](2026-12-08-iowa-bond-oversight-vintage.md). No correction to prior numbers or spot.

## Sources and chronology

- [ISL FY2025 annual report](https://www.legis.iowa.gov/docs/publications/DF/1595159.pdf), cover issued 2026-01-15, printed pp.4–5 (page images checked). Fiscal reporting period ended 2025-06-30; rate example expressly refers to the later 2025–26 first-disbursement cohort, not all FY25 loans. Exact first availability unknown.
- [FSA DL-25-03](https://fsapartners.ed.gov/fsa-print/publication/1006580), posted 2025-05-30, rate table: May 6 Treasury auction high yield 4.342%, PLUS statutory add-on 4.60%, fixed 8.94% for first disbursement 2025-07-01 through 2026-06-30.
- [FSA GENERAL-25-20](https://fsapartners.ed.gov/fsa-print/publication/1006552), posted 2025-05-05, Direct Loan Program: 4.228% PLUS fee, $422.80 on $10,000, first-disbursement window 2020-10-01 through 2026-09-30.
- [Iowa Superintendent of Banking FY25 review](https://www.legis.iowa.gov/docs/publications/DF/1595037.pdf), signed 2026-01-12, p.4 (image checked), independently reports preapplication information procedures and comparison disclosures; not a transaction-level delivery audit. [Iowa Code 7C.13(6)(b)](https://www.legis.iowa.gov/docs/code/2026/7C.13.pdf) sets preapplication federal-aid review and annual January 15 reporting. [Regulation Z 1026.47(a)(6), 2024 vintage](https://www.consumerfinance.gov/rules-policy/regulations/1026/2024-01-01/47/) specifies federal alternatives disclosures for covered private education loans; [official commentary](https://www.consumerfinance.gov/rules-policy/regulations/1026/interp-47/) distinguishes the rate at time of disclosure from subsequent vintages. Determine coverage separately for each product, especially refinance.

## Reproduction of issuer's illustrative 9.96% APR

Source p.4 note 1: $10,000, 4.228% fee, 8.94% fixed note rate, 120 months. Model assumes one immediate net advance, equal monthly payments starting one month later, no deferment, no additional fees or interest capitalization; rounding only at display. Derived fee $422.80, net advance $9,577.20, monthly payment $126.35, unrounded total scheduled payments $15,162.15; nominal annualized monthly IRR 9.95998523%, rounds to 9.96%. This validates arithmetic under assumptions, not a legal APR determination, actual loan quote or payment. The May auction input is not December spot.

```js
const p=10000,fee=422.8,n=120,i=.0894/12;
const payment=p*i/(1-(1+i)**-n);
let lo=0,hi=.02;
for(let j=0;j<100;j++){let m=(lo+hi)/2;if(payment*(1-(1+m)**-n)/m>p-fee)lo=m;else hi=m;}
const checks=[Math.round((p-fee)*100)===957720,
Math.round(payment*100)===12635,
Math.round((lo+hi)/2*120000)===996,
Math.round(payment*n*100)===1516215,
Math.round((4.342+4.6)*100)===894];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Five checks passed.

## Nonadditive counterfactual claims

ISL p.4 reports $40m life-of-loan estimated savings vs PLUS for its prior ten-year borrower cohort (1.88 percentage-point estimated weighted average APR difference, immediate ten-year amortization assumption); $110m hypothetical savings for families who actually took federal PLUS had they instead borrowed from ISL; and $62m estimated savings for ISL borrowers vs higher-cost for-profit loans, assuming 2.5-point rate differential and immediate ten-year repayment. The first and third comparisons reuse the ISL borrower population; do not sum the three or describe as paid refunds or measured outcomes. No input tapes, cohort counts, rate distribution, approval probabilities, actual cashflows, tax effects or counterfactual federal benefits recovered. P.5 separately reports warnings about foregone repayment, deferment, forbearance and discharge options on refinancing; actual delivery and comprehension not verified.

HPK–GER/HM87/JM76 rights-first: preserve statutory eligibility and cohort, dated cap and federal alternatives disclosure, institutional and credit underwriting, accepted offer, actual origination/disbursement and refinance payoff, legal owner, servicer/guarantor and collateral security only when mapped. APR is not a lawful entitlement-adjusted PV; a lower APR alone does not establish a better outcome once contingent federal rights are accounted for. Preserve GH83/Î_N and actual payments distinct, theta uncertainty and gamma operational allocation distinct from operative law; no backdating. No securities liability, borrower loss or misconduct established. Iowa Banking Superintendent's next statutory review date Jan 15 2027 already recorded; seek dated disclosure versions, offer mix and performance evidence in that institutional lane. No external action.

Coverage: README, major answers and correction ledger, hourly protocol, evidence directory and related records, both spot files and recent commits inspected. Targeted Supreme Court (order index latest Dec 14), SAVE/Havens/Missouri, FSA (index latest Dec 14), DOJ, GAO, SEC, advocacy and state searches yielded no newly verified urgent development; circuit, OIG, six-state and issuer docket completeness remains unknown. DGS10 Dec 11 4.88% release Dec 14 confirmed by [H.15](https://www.federalreserve.gov/releases/h15/) and [FRED](https://fred.stlouisfed.org/series/DGS10); [ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately inspected, numeric observation and release unrecovered. No spot changes or task changes. Source byte fingerprints not recovered.
