# Maximus USDS O&M — option exercise and obligation vintage

Reviewed December 31, 2026; parent 56e1adbe650c5983b4d775caff574e18f712a5b5. Historical procurement metadata recovery; actions dated December 21–22, not new actions on the review date. Extends [USDS funding clause reconciliation](2026-12-15-usds-variable-quantity-funding-clause-reconciliation.md) and [training and contracting authority](2026-12-27-usds-training-attestation-and-co-authority.md). Parent PIID 91003123D0001; delivery order 91003126F0018, Maximus Education LLC. No individual account data.

## Records and provenance

- [USAspending award](https://www.usaspending.gov/award/CONT_AWD_91003126F0018_9100_91003123D0001_9100/), Award History / Transaction History: indexed government text reports 19 actions and initial March 31, 2026 obligation of $164,825,610. Direct rendering returned the application shell; latest individual action rows not recovered directly.
- [WhatGovBuys action table](https://whatgovbuys.com/contracts/usds-maximus-the-purpose-of-this-modification-is-to-replace-option-period-one-1cba2b1ebe2d), updated December 24, all 19 monetary rows from USAspending, exact cents. [HigherGov transaction history](https://www.highergov.com/contract/91003123D0001-91003126F0018/), rows P00017 and P00018, corroborates action numbers, dates and rounded amounts, and reports revised potential end date. [Insider award reproduction](https://www.theinsiderterminal.com/terminal/government/award/CONT_AWD_91003126F0018_9100_91003123D0001_9100), obligation timeline P00018, last modified December 22 and marked verified December 30, corroborates option exercise description and rounded amount. These are common government metadata inputs, not independent observations of contractual execution or cash. Signed instruments, continuation page, first availability and original-byte fingerprints unrecovered.

| Action | Date | Reported obligation USD |
|---|---|---:|
| Original award | 2026-03-31 | 164,825,610.00 |
| P00017 | 2026-12-21 | 1,104,861.55 |
| P00018 | 2026-12-22 | 51,711,986.53 |
| All 19 actions through P00018 | | 225,643,353.14 |

The P00018 metadata describes replacing option-period-one line items and funding and exercising that option. The current end date remains March 31, 2027; the potential end date is December 31, 2027 in the reproduced award details. HigherGov reports a potential award of $379,233,137, distinct from the obligated amount. The $153,589,783.86 arithmetic difference is not an unconditional obligation, actual backlog of borrower applications, revenue or cash receipt. The December 21 and 22 obligations total $52,816,848.08; no incremental payment inferred. Do not assign the entire P00017 amount to any particular change request. No assertion concerning underlying change-order text or operative scope of work is made without the actual signed modification.

## Reproduction (integer cents, chronological action order)

```js
const a=[16482561000,2311177,28179873,3184429,99493971,0,5814580,7156705,289890696,166339491,111066835,6197537,69740286,964500,0,448799,9300627,110486155,5171198653];
const s=a.reduce((x,y)=>x+y,0);
const checks=[a.length===19,s===22564335314,s-a[17]-a[18]===17282650506,
 a[17]+a[18]===5281684808,37923313700-s===15358978386];
if(!checks.every(Boolean))throw Error("award reconciliation");
```

Five checks on transcribed metadata passed. Next: signed P00017 and P00018, continuation-page CLIN replacement and applicable funding terms, actual contracting officer direction, receipt, authorized implementation, invoice acceptance and cash/outlay reconciliation, and separate borrower-level performance. No evidence closes the existing CONTRACT trace (which concerns a different Nelnet instrument). HPK–GER/HM87/JM76: distinguish procurement commitment, authorized action, actual performance and beneficiary correction; GH83/Î_N and Round 7 no-backdating preserved. No portfolio-wide exposure, security linkage, borrower loss or misconduct inferred. ED/FSA contracting oversight and OIG/GAO competence remain distinct from borrower entitlement. No referral or external action. No spot or annex change.
