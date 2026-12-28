# SLM 2012-2 — July 2026 pool display and distribution control

Reviewed 2026-12-28; historical recovery, not a new transaction, amended filing, or default. Supplements [September–October cash bridge](2026-12-16-slm-2012-2-guarantor-receipts-capitalization-bridge.md) and [contractual gates](2026-12-28-slm-2012-2-guarantee-claim-and-remittance-terms.md). Parent a18f063602c77edca92f2a9683b279e4079db5e0. This July collection period is distinct from the annex TRUST October collection period.

## Source-to-source control

- [August 25, 2026 distribution exhibit](https://www.sec.gov/Archives/edgar/data/1540960/000114036126035754/ef20081012_ex99-1.htm), accession 0001140361-26-035754, July 1–31 collection, p.1 §I.A, §I.D, §IV, p.7 waterfall triggers A–I, p.9 §VIII.A. [Parent 10-D](https://www.sec.gov/Archives/edgar/data/1540960/000114036126035754/ef20081012_10d.htm), Items 1 and 4, signed September 4, 2026: reports distribution and no senior-security default. Signature is not acceptance date.
- [September 25, 2026 distribution exhibit](https://www.sec.gov/Archives/edgar/data/1540960/000114036126039076/ef20082751_ex99-1.htm), accession 0001140361-26-039076, August 1–31 collection, p.1 §I.A July 31 comparative column and §IV comparative column. [Parent 10-D](https://www.sec.gov/Archives/edgar/data/1540960/000114036126039076/ef20082751_10d.htm), signed October 8, 2026.
- Both original SEC exhibits inspected in extracted HTML. Separate subsequent issuer report and within-report controls corroborate the arithmetic, not independently audited cash. Acceptance timestamps and first public availability not recovered; source bytes not archived. No 10-D/A recovered.

## Preserve original and inferred values (USD)

| July 31, 2026 field | Amount |
|---|---:|
| Principal (§I.A) | 134405425.46 |
| Interest awaiting capitalization (§I.A) | 2011349.03 |
| Printed pool balance (§I.A) | 136426774.49 |
| Adjusted pool (§I.A), pool (§IV), waterfall F, §VIII.A | 136416774.49 |
| Inferred pool from components | 136416774.49 |
| Printed minus inferred | 10000.00 |
| August report's July comparative pool | 136416774.49 |

The later report repeats the component values but displays the inferred total in the July comparative column. This is consistent with an isolated display discrepancy; no formal correction notice or causal explanation verified. Relative difference is 0.733 bp of the inferred pool, not a change in yield or borrower interest rate. Do not restate the original row as if the later information were available at its first publication.

The original report's distribution reconciliation uses adjusted pool of 136416774.49, beginning notes of 136007769.67, and target overcollateralization of 2000000.00, yielding reported principal distribution amount and reported paid amount of 1590995.18 each. Ending notes of 134416774.49 reconcile to the target. Had the inconsistent display been used mechanically instead of the reported adjusted pool, the same formula would yield 1580995.18; this is a counterfactual, not an actual missed payment. Reported Class A balance after distribution is 109416774.49; waterfall F exceeds it by 27000000.00, and trigger H/I are reported N. Neither displayed pool flips the numerical G>F test. Reserve funds utilized and reinstated are printed 0.00; the capitalized-interest account balance is a dash, not a measured zero.

Class A 78446YAA1; B 78446YAB9. Navient Solutions reported as administrator/master servicer; Deutsche Bank National Trust Company indenture trustee, Deutsche Bank Trust Company Americas eligible lender trustee. This is a reporting reconciliation, not proof of actual loan-level capitalization, guarantee approval, cash settlement, holder receipt or corrective posting. GH83 / Î_N: pending capitalization is a stock, not cash. HPK–GER and rights-first Delta Bingo / Round 7: separate entitlement, allocation and performance; no backdating. Quantitative size, consistent distribution controls and the subsequent comparative row favor a narrow display explanation; qualitative materiality, cumulative contemporaneous errors, control provenance and any investor or borrower effect require separate evidence. No fraud, scienter, loss, default or liability inferred.

## Reproduction (integer cents)

```js
const p=13440542546,i=201134903,printed=13642677449,adjusted=13641677449;
const notes0=13600776967,notes1=13441677449,oc=200000000,reported=159099518,a=10941677449;
const checks=[p+i===adjusted,printed-adjusted===1000000,
 notes0-adjusted+oc===reported,notes0-reported===notes1,
 adjusted-notes1===oc,notes0-printed+oc===reported-1000000,
 a<adjusted&&a<printed];
if(!checks.every(Boolean))throw Error('reconciliation failed');
console.log(checks.length+' checks passed');
```

7/7 checks passed on transcribed values. Next records: original reporting tape, calculation and review logs, source correction/recipient delivery, dated trustee and loan journals. No inference of actual settlement or source correction. No annex step closure, spot input change or application code change.
