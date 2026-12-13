# Direct Loan disbursement allocation — annual ceiling versus dated liquidity

Reviewed December 13, 2026 (Central time). Parent observed b01f51ee55ab42e47b6aa209691d89348326f6c6. Extends [Volume 8 loan-limit reconciliation](2026-12-10-fsa-handbook-loan-limit-text-reconciliation.md) and [subscription-period bridge](2026-12-10-subscription-period-loan-limit-bridge.md); neither replaced. Historical rule and guidance recovery, not a new December entitlement, payment or adjudication.

## Source and version predicates

- [FR Doc 2026-08556](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), filed April 30, 2026, 8:45 am as printed; published May 1; relevant amendments effective July 1. Preamble 91 FR 23829–30 and amendatory instruction 20, 91 FR 23900–01, 34 CFR 685.303(d)(5): limited exception to substantially equal installments and the half-loan ceiling for borrowers subject to 685.203(m). Not a general removal of disbursement timing or eligibility rules. [LII reproduction of 685.303](https://www.law.cornell.edu/cfr/text/34/685.303) and [685.203](https://www.law.cornell.edu/cfr/text/34/685.203) are codification comparators, not evidence of actual award calculation or payment.
- [FSA Handbook Volume 8 PDF index](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/pdf/2026-2027) records December 9 posting; [ANN-26-27](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2026-12-09/2026-27-federal-student-aid-handbook-volume-8-now-available) header December 10 (URL path December 9). Exact first availability and original source-byte hashes unknown. Inspected HTML, not PDF images.
- [Chapter 3, Requirement for Substantially Equal Disbursements](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8/ch3-direct-loan-origination-loan-periods-and-disbursements): the school should apply its selected allocation method consistently within the same annual calculation, across loans and periods. [Chapter 4, Equal Disbursement Method / Proportional Distribution Method, examples 8–11](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8/ch4-annual-aggregate-and-lifetime-loan-limits): account for prior disbursements if enrollment changes; independently establish payment-period eligibility. Under proportional allocation an ineligible period's allocated amount cannot simply be reassigned to another period by that method. Parent PLUS not subject to this enrollment-based reduction. The preamble independently supports the allocation distinction; the detailed implementation guidance is not proof of production behavior.

## Reconciliation of published examples (USD, whole-dollar display)

| Example/method | Fall subsidized | Fall unsubsidized | Spring subsidized | Spring unsubsidized | Summer subsidized | Summer unsubsidized |
|---|---:|---:|---:|---:|---:|---:|
| 8 equal | 1540 | 880 | 1540 | 880 | N/A | N/A |
| 10 proportional | 1320 | 754 | 1760 | 1006 | N/A | N/A |
| 9 equal | 875 | 500 | 875 | 500 | 875 | 500 |
| 11 proportional | 583 | 333 | 875 | 500 | 1167 | 667 |

Examples 8/10: 9 and 12 credits, 24-credit annual full-time standard, displayed 88% limit, annual amounts 3080 and 1760. Both methods total 4840; proportional fall funding is 346 lower and spring 346 higher than equal. Examples 9/11: 6,9,12 credits, 36 annual full-time credits, 75% limit, annual amounts 2625 and 1500; both methods total 4125, with 459 less in fall and 459 more in summer under proportional allocation. These are source illustrations, not observed borrowers. The displayed rounding is retained; no rounding of underlying allocation fractions implied.

## Conditional ineligible-period stress fixture

Synthetic professional Direct Unsubsidized student, no interim exception, otherwise applicable annual limit 50000, sufficient COA and aggregate/lifetime headroom, 12 credits full-time each of three terms, actual enrollment 9,12,3 credits; assume last term is below half-time and no applicable exception, all 24 credits counted in annual reduction, other eligibility established separately for first two periods. This is a hypothetical input combination, not a claim that any particular credential qualifies or that actual disbursements must occur.

Annual reduction percentage = round(24/36 * 100) = 67%; reduced ceiling 33500. Conditional proportional shares: 12562.50, 16750.00, 4187.50. Last share is not authorized by the calculation; eligible-period shares total 29312.50, conditional residual 4187.50. Do not simply renormalize denominator to 21 or assign residual to earlier periods. Equal distribution over the two eligible periods, if all other disbursement conditions permit and that method was consistently selected, would allocate 16750 each. These are distinct conditional paths, not permission to change the selected method retrospectively. No actual amount due, refused, paid, refunded or privately financed is inferred; those inputs are unrecovered.

## Reproduction

```js
const checks=[
 1540*2===3080,880*2===1760,1320+1760===3080,754+1006===1760,
 1540+880-1320-754===346,1760+1006-1540-880===346,
 583+875+1167===2625,333+500+667===1500,875+500-583-333===459,
 1167+667-875-500===459,
 Math.round(24*100/36)===67,50000*67/100===33500,
 3350000*9/24===1256250,3350000*12/24===1675000,
 3350000*3/24===418750,1256250+1675000+418750===3350000
];
if(!checks.every(Boolean))throw Error("fixture");
```

16 assertions executed and passed. First ten use printed dollar amounts, last six use hypothetical percent and cents. This is a liquidity timing and eligibility comparison, not a market gamma or verified loss. The same annual face amount need not produce the same dated opportunity set (HCI). Athey–Dynarski causal analysis would need actual allocation policy, enrollment selection, dated award/cash receipts and educational outcomes, not mere differences in model paths. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: observable award ceiling differs from authorized dated delivery. GH83/Î_N: neither annual eligibility nor model allocation establishes principal actually disbursed, interest accrued or capitalized. Rights-first Delta Bingo / Round 7: preserve dated enrollment evidence, institution/CIP/credential, method election, applicable rule, COA, prior disbursements, COD origination and adjustment, ledger credit, actual cash delivery, corrections and any independently evidenced private financing. No inferred security, CUSIP, liability, misconduct, or actual affected population. FSA and institutional Title IV oversight are the appropriate verification lanes; no external action.

## Coverage

README, protocol and corrections, both spot files, evidence inventory and recent main commits inspected. Targeted federal court, DOJ, FSA, SEC, GAO/OIG, borrower-organization and six-state searches yielded no verified new urgent disposition; direct Havens docket inaccessible, November 18 opinion not new; SEC Dec 7 A-6C intention not a recovered Dec 11 auction settlement. Not comprehensive docket/state coverage. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) displayed Dec 10 4.93%, Dec 11 15:16 CST update, next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; numerical observation and publication remain null. No spot changes, no independent task changes.
