# Default prevention pilot — two USDS order funding and performance gates

Reviewed 2026-12-28; historical procurement metadata recovery, not a new December award or a finding that the pilot worked. Parent d37be88aff82588190c48b3f48e9c016978b497e. Supplements [USDS training and authority](2026-12-27-usds-training-attestation-and-co-authority.md) and [staffing/oversight vintages](2026-12-16-fsa-staffing-onboarding-oversight-vintages.md). Scope is two distinct delivery orders, not the entire pilot or federal loan portfolio.

## Source and measurement

- [USAspending Nelnet award](https://www.usaspending.gov/award/CONT_AWD_91003126F0055_9100_91003123D0005_9100), award summary, award history/transaction table, parent PIID 91003123D0005, order 91003126F0055. [HigherGov transaction history](https://www.highergov.com/contract/91003123D0005-91003126F0055/) corroborates order, dates, rounded amount, and the P00001 description.
- [USAspending Central Research award](https://www.usaspending.gov/award/CONT_AWD_91003126F0057_9100_91003123D0002_9100), same locators, parent PIID 91003123D0002, order 91003126F0057. [SpendQuery action table](https://spendquery.com/award?id=CONT_AWD_91003126F0057_9100_91003123D0002_9100), data vintage December 15, 2026, and [GovSpendTrail](https://govspendtrail.com/awards/ed-91003126f0057-central-research-inc) corroborate action dates, description and amount.
- The two primary award pages were recovered as indexed production text; direct rendering supplied only the application shell. Secondary indexes reproduce common government procurement inputs, not independent cash observations. The two P00001 descriptions are recovered in full from the separate indexes; the primary indexed rows truncate them. Signed order, signed modification, exact effective dates of the modifications, date of first publication and source bytes were not recovered. No private or individual account information.

| Order | Original action | Performance period as displayed | Reported obligation USD | Reported outlay field USD | P00001 action / obligation change |
|---|---|---|---:|---:|---|
| Nelnet F0055 (NE) | 2026-09-22 | 2026-09-25 to 2027-11-01 | 3234101.21 | 0.00 | 2026-09-29 / 0 |
| Central Research F0057 (AR) | 2026-09-22 | 2026-09-25 to 2027-11-28 | 3339009.94 | 0.00 | 2026-09-29 / 0 |
| Two-order arithmetic only | | | 6573111.15 | 0.00 | 0 |

Both actions are described as 2026 default-prevention pilot orders. The indexed P00001 descriptions specify removal of the availability-of-funds clause FAR 52.232-18, with no incremental obligation recorded. [FAR 52.232-18](https://www.acquisition.gov/far/52.232-18) (April 1984 clause) makes payment liability contingent on funds becoming available to the contracting officer and contractor receipt of notification confirmed in writing. [FAR 32.706-1(a)](https://www.acquisition.gov/far/32.706-1) describes advance-of-funds contracting. Clause removal in award metadata is not the signed instrument, the date of funding availability, a receipt record or authorization for a specific borrower transition. The zero outlay display is a reported field at an unknown underlying accounting cutoff; actual cash, invoice approval, and borrower outcomes remain null, not zero. Do not add parent ceilings or count the zero-dollar modifications as new commitments.

[GAO-26-108534](https://www.gao.gov/products/gao-26-108534), recommendation 1 (published March 5, publicly released March 11, 2026), separately concerns accuracy and call-quality assessments; the pilot award does not establish restoration of those metrics. A third order, Edfinancial F0056, is a lead from [HigherGov](https://www.highergov.com/contract/91003123D0003-91003126F0056/); primary amount not recovered, excluded from the sum.

## Reproduction, integer cents

```js
const a=323410121,b=333900994;
const checks=[a+b===657311115,b-a===10490873,
 new Set(["91003126F0055","91003126F0057"]).size===2,
 a+0===a,b+0===b];
if(!checks.every(Boolean))throw Error("award controls");
```

Five checks passed on transcribed values. Next: signed task orders and modifications, funding notice and contractor receipt, pilot population assignment and baseline, applicable deliverables and measures, inspection/acceptance, invoice/outlay reconciliation, and observed default prevention and borrower correction. ED/FSA contracting oversight and ED OIG competence are distinct from borrower entitlement. HPK–GER / HM87 / JM76: actor, authority, receipt, performance and beneficiary correction separate; GH83 / Î_N unaffected; rights-first Delta Bingo and Round 7 no backdating. No CUSIP, security exposure, actual default prevented, cash loss or wrongdoing inferred. This is distinct from CONTRACT's training and change event in the annex; no existing open step closed. No spot input or application code change.
