# ECMC — FSB monetary recovery and cost-allocation provenance

Reviewed 2026-12-12; historical source recovery, not a new collection event or a finding about present management. Parent dd5bc8aac637eb3825164d5331bf417b23d73e25. Extends [GAFR compensation reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md), [VFA authority](2026-12-07-ecmc-vfa-authority-bridge.md) and [private nondelegation/VFA notice](2026-12-12-private-nondelegation-vfa-notice.md). No prior value replaced.

## Primary evidence and chronology

[ED-OIG A05K0001](https://oig.ed.gov/sites/default/files/reports/2023-06/a05k0001.pdf), issued March 3, 2011, pp.1–11 and attachment 5 (ECMC response November 4, 2010). Audit scope calendar year 2008, selected terms of June 29, 2006 agreement; certain receivable and correction dates outside that period. Draft October 22, 2010. OIG describes three separate funds: FSB Federal Reserve Fund and guarantor Federal Fund (federal property), guarantor Operating Fund (ECMC property). The FSB's assigned functions include bankruptcy processing and specialty federal services. Do not identify these three funds with a single security reserve or with current Form 2000 agency codes.

OIG reported that a clearing-account affiliate receivable reached $520,183 in July 2007; $139,730 remained when an interfund correction was made in December 2009. The peak is a stock, not an additional loss. The audit reported the following reimbursements to the FSB fund (pp.5–6, footnote 6):

| Performance date (month precision) | Item | USD | Nature reported |
|---|---|---:|---|
| 2009-12 | Outstanding affiliate receivable | 139730 | Transfer from guarantor Operating Fund |
| 2009-12 | Interest | 72454 | Same transfer; OIG reviewed interest calculation |
| 2010-03 | Membership cost | 529 | Reclassification |
| 2010-04 | Insurance allocation | 12829 | Reclassification |
| | Total | 225542 | Audit-period monetary recovery, not new outstanding debt |

The insurance original cost is printed as $31,715 and the later reclassification base as $31,714. Allocations 18,885 + 6,411 + 6,418 reconcile to the latter. Keep both printed bases and the $1 discrepancy; no unique correction inferred. Do not treat all reclassifications as external cash payments. Underlying vouchers and bank entries unrecovered.

[OIG SAR 63, November 2011](https://www.oversight.gov/sites/default/files/documents/reports/2023-08/Department%20of%20Education%20OIG%20Semiannual%20Report%20to%20Congress%20Number%2063.pdf), printed pp.42, 50 n.1, 51, separately corroborates $225,542 as recovery made during the audit, not additional funds still owed. As of the September 30, 2011 reporting cutoff it listed 10 recommendations and FSA's determination letter still in process. Later determination, recommendation-level closure and completion records not recovered. These are two OIG records, not independent audits of the same payments. Exact first availability, original PDF byte hashes and page images unrecovered (screenshot attempts failed; parsed text cross-checked across reports).

## Allocation controls and contrary evidence

A05K0001 pp.8–9: ECMC's applied Board of Directors project-code allocation was FSB/guarantor/group = 15/75/10%; later recreated support based on CY2007 hours indicated 22/71/7%. Difference (recreated minus applied) +7/-4/-3 percentage points. Both sum to 100%; neither proves the contemporaneously authorized allocation. The report found that 3 reviewed codes did not precisely match recreated support; $256,212 in 2008 FSB costs via 17 codes is not a denominator for extrapolating the Board-specific difference. A separate 2007 change to allocation basis reportedly reduced FSB administrative costs by more than $123,000 in CY2008; do not add that countervailing amount to reimbursements. OIG's 30 non-personnel expenditures were judgmentally sampled, not representative; no population projection.

ECMC disputed parts of the draft and asserted prudent investment authority and misunderstanding of clearing mechanics. The final OIG report withdrew its objection to use of the guarantor Operating Fund as a general checking account based on ECMC's representations about eligible activities, but retained its objection to FSB funding of other activities and its concerns regarding affiliate financing. ECMC agreed to the recommendations; described the clearing-function relocation in November 2010 and planned review/report by June 30, 2011. Actual review report not recovered. Neither agreement to implement nor repayment of identified items establishes completion of all corrective action. OIG also reported general compliance with the agreement's fund-return and repurchase-interest provisions. Its p.2 reports $438m return directed February 5, 2010 from September 30, 2009 FSB balance of $538m, whereas no return was required of the September 30, 2008 $252m balance. Direction and balance are not proof of the actual settlement date. No extrapolation to 2026.

## Deterministic checks (integer dollars / percentage points)

```js
const checks=[
139730+72454===212184,
212184+12829+529===225542,
18885+6411+6418===31714,
31715-31714===1,
15+75+10===100,22+71+7===100,
22-15===7,71-75===-4,7-10===-3,
538000000-438000000===100000000,3+7===10
];
if(!checks.every(Boolean))throw Error("reconciliation");
```

Eleven assertions executed and passed. The $100m difference is conditional on the reported balance and direction, not a later measured fund balance.

## Next gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: preserve the original allocation, later reconstructed documentation, approvals and independent attestation; no backdating. GH83/Î_N: interest reimbursing a federal fund is not borrower capitalized interest. Rights-first Delta Bingo: no borrower refund, lawful entitlement change, security/CUSIP exposure, guarantee breach or actual contemporary collection inferred from historical interfund correction. Need FSA determination/closure records, attested expense review and CAP approval vintage, actual vouchers and remittance, then any link to later VFA compensation/collection authorization and a specific trust/recourse agreement. FSA/OIG oversight first; no allegation of present fraud or securities loss, no external action.

Coverage: README, major-answers correction ledger, both spot files, evidence inventory, related historical records and recent commits inspected. Targeted searches for Supreme Court, Havens, Missouri, FSA, DOJ, SEC, GAO, borrower organizations and six-state institutional updates did not verify a fresh urgent disposition or A-6C auction result; not exhaustive or full docket reads. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) directly confirms Dec 10 4.93%, displayed update Dec 11 15:16 CST and next release Dec 14. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately reached; current primary numerical observation and publication date unrecovered. No spot change; no independent tasks changed.
