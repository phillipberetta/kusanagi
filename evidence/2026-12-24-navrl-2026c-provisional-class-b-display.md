# NAVRL 2026-C — provisional Class B display and tranche-vintage integrity

Reviewed 2026-12-24. Historical source recovery, not a new rating action. Supplements [December 7 frequency/size bridge](2026-12-07-navrl-frequency-bridge.md) and [December 18 coupon/enhancement perimeter](2026-12-18-navrl-coupon-and-enhancement-perimeters.md); their aggregate upsizing observation is not new and must not be counted twice. No prior values changed.

## Sources and reconciliation

- [Morningstar DBRS provisional announcement](https://dbrs.morningstar.com/research/493329/morningstar-dbrs-assigns-provisional-credit-ratings-to-navient-refinance-loan-trust-2026-c), November 12, 2026, rating rationale/class list, indexed original-domain text (direct page retrieval failed). Published A $630,300,000; B literal `$23,800,00` (malformed grouping); C $28,700,000. The B string is retained, not treated as an authenticated numerical principal.
- [KBRA preliminary announcement](https://www.kbra.com/publications/jDdqyJTp/kbra-assigns-preliminary-ratings-to-navient-refinance-loan-trust-2026-c), November 12, three classes totaling $682.80m, approximately $742m collateral at October 5. Independent publisher corroborates the aggregate, not an exact B class amount.
- [DBRS final announcement](https://dbrs.morningstar.com/research/494487/morningstar-dbrs-finalizes-provisional-credit-ratings-on-navient-refinance-loan-trust-2026-c), November 25, class list A $841,850,000; B $31,850,000; C $38,280,000. [KBRA final announcement](https://www.kbra.com/publications/HNrmSXPn/kbra-assigns-ratings-to-navient-refinance-loan-trust-2026-c?format=web), November 25, confirms $911.98m notes, same October 5 cutoff, ~$991.07m collateral. [Issuer closing announcement](https://www.globenewswire.com/news-release/2026/12/01/3412961/30821/en/navient-completes-912-million-securitization-backed-by-refinance-student-loans.html), December 1, rounded $912m, previously recorded. Exact first availability, preliminary term sheet, actual CUSIPs, source bytes and closing ledger remain unrecovered.

Removing commas permissively yields $2,380,000; that is a parser output, not a source-confirmed amount. The three such parsed provisional rows total $661,380,000, $21,420,000 below KBRA's aggregate. Conditional on the two publishers describing the same preliminary structure and A and C being accurate, the residual B is $23,800,000. That is an inferred correction, not a publisher correction. A missing terminal zero is consistent with the evidence; an indexing/transcription error or differing preliminary structure is not excluded. Final B less the inferred preliminary B is $8,050,000; not an actual cash flow or additional exposure. The final class sum is $911,980,000, independently corroborated.

## Reproduction (integer USD, Node or browser console)

```js
const raw = "23,800,00", A = 630300000, C = 28700000, total = 682800000;
const parsed = Number(raw.replace(/,/g, "")), inferredB = total-A-C;
const final = [841850000,31850000,38280000];
const checks = [
  !/^\d{1,3}(,\d{3})+$/.test(raw), parsed===2380000,
  A+parsed+C===661380000, total-(A+parsed+C)===21420000,
  inferredB===23800000, inferredB===10*parsed,
  final.reduce((a,b)=>a+b,0)===911980000, final[1]-inferredB===8050000
];
if (!checks.every(Boolean)) throw Error("reconciliation");
```

Eight assertions executed successfully at review. Reject malformed grouping before numeric conversion; retain the original string and an explicitly conditional residual. No global parser or application change.

## Attribution and remedy boundary

[SEC accession 0000929638-26-004239 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/2057701/000092963826004239/exhibit99-1.htm), pp. 1, 3–5: AUP cutoff Oct 5, file delivery Oct 16, report Nov 6; 11,357 intended collateral loans, 359 sampled. The AUP concerns specified loan-level attributes, not note principal. Do not attribute the provisional rating text to the accountants or treat their no-exception result as verification of the capital structure. Originator Earnest, responsible party Navient Refinance Funding, LLC, issuer NAVRL 2026-C; security-level executed rights and waterfall remain unverified. Distinguish preliminary/final publication from funding, asset transfer and actual collections. HPK–GER, rights-first Delta Bingo and Round 7: no retrospective strike authorization, no borrower burden or loss inferred, no double count of collateral and notes; preserve unknown recourse, actual payment and correction branches. Materiality depends on distribution of the preliminary display, investor-facing terms and contemporaneous competing sources. No finding of issuer misstatement, scienter, purchase/sale, reliance, loss causation or misconduct. Next gate: original DBRS release bytes and revision history, preliminary/final executed class schedules and CUSIP-specific allocation; SEC/NRSRO disclosure competence if a distributed error is verified.

No spot input changed; FRED Dec 22 observation 5.02% released Dec 23 still displayed; ACM daily workbook could not be recovered. No private data, application changes, external contact or other monitoring-task changes.
