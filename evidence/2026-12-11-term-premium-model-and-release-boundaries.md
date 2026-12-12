# Treasury decomposition — model and release boundaries

Reviewed 2026-12-11; parent a3fb3ceb3816b14ddb8d9e5f55ccfb5bdad637f8. Extends [December 9 release separation](2026-12-09-fomc-treasury-release-separation.md). Historical model data and a newly displayed CR update, not a new student-loan entitlement or transaction. No prior record overwritten.

## Independently reconciled primary data

- [Board Kim–Wright three-factor table](https://www.federalreserve.gov/data/yield-curve-tables/feds200533_1.html), row 04-12-2026 (day-month-year), columns THREEFY1000.B = 5.00930023193359, THREEFYTP1000.B = 0.904799997806549, THREEFFTP1000.B = 1.59210002422333 (percentage points). The first two are 10-year zero-coupon fitted yield and yield premium; the third is instantaneous forward premium ten years hence, not interchangeable. [FRED THREEFYTP10](https://fred.stlouisfed.org/series/THREEFYTP10) independently retrieved from distribution channel: Dec 4 observation 0.9048%, displayed update Dec 9 at 14:03 CST. This is corroboration of the same underlying series, not an independent model estimate. Exact Board first availability and source bytes unknown. [Board methodology](https://www.federalreserve.gov/data/three-factor-nominal-term-structure-model.htm), Q&A 1, 3, 4, 5: includes convexity premium, survey inputs, parameter vintages and changing latent factors. Inferred expected average short rate = fitted yield minus yield premium, 4.104500234127041%, not observed future rates.
- [Board GSW table](https://www.federalreserve.gov/data/yield-curve-tables/feds200628_1.html), same Dec 4 row: SVENY10 5.0011 (continuous compounding), SVENPY10 5.079 (coupon equivalent). [GSW methodology](https://www.federalreserve.gov/data/nominal-yield-curve.htm), Q&A 1–4: off-the-run coupon-security inputs, weekly dissemination and revisable staff research product. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), Dec 4 historical row 5.01%. Different instruments, compounding and curve construction; difference is not a verified pricing error. Board table retrieval Dec 11, exact first availability unknown.
- [SF Fed CR decomposition](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/), displayed update Dec 11, latest observation Dec 9: 10-year observed zero-coupon yield 4.96%, expected overnight rate 3.70%, term premium including model residual 1.26%. Figure 2 and methodology explain residual inclusion and daily re-estimation. CSV did not resolve; independent numerical replication of the model is unavailable. Separate primary model comparator, not ACM. Prior Dec 9 record reported Dec 8 CR premium 1.25%; this review does not recover the earlier source bytes. No claims about revisions or causality.

## ACM acquisition boundary

[New York Fed model page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) attempted separately; rendered numerical table and workbook not recovered (including direct download attempt). Current primary ACM observation, release and source hash remain null. Secondary representations below are acquisition leads only, not accepted numerical inputs; preserve the exact distinct date labels.

| Source representation | Date label | Value | Release/availability |
|---|---|---:|---|
| [Flash Finance US latest readings](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) | Dec 9 observation | 0.59% | Page reports Dec 11 07:46 ET last check; original publication unknown |
| [yieldcurve.pro 10-year](https://www.yieldcurve.pro/premia/10-year) | Dec 11 as-of | 239 bp | Exact observation/underlying model vintage unknown |
| [Mortgage Rates Today source edition](https://mortgageratestoday.com/research/treasury_term_premium_history) | Through Dec 9 | null for ACMTP10 | Page reports import Dec 11 09:54:31 UTC; edition treasury_term_premium_history-4453f6fe69a555fe49b6ffde; only 1-year expected-rate default table retrieved |

The first secondary page reports Dec 9 fitted yield 4.95% and expected short rate 4.36%; its arithmetic reconciles. The third page confirms a claimed source coverage date, not the first page's premium amount. Its full JSON was inaccessible. The second page uses a different as-of date and gives no recovered original row. No finding of error, no averaging, no attribution of discrepancy to misconduct or even to model revision. The conditional CR-versus-secondary-ACM difference of 67 bp on Dec 9 illustrates model sensitivity only, not a verified ACM/CR differential. Obtain the primary daily sheet ACMTP10, ACMY10 and ACMRNY10 for Dec 9–11, header units, file vintage and timestamps before accepting a numerical ACM input.

## Deterministic checks (JavaScript)

```js
const kw=0.904799997806549,fit=5.00930023193359,forward=1.59210002422333;
const checks=[
 kw.toFixed(4)==="0.9048",
 (fit-kw).toFixed(4)==="4.1045",
 forward.toFixed(4)==="1.5921",
 Math.round((forward-kw)*10000)===6873,
 370+126===496,
 436+59===495,
 126-59===67,
 Math.round((5.079-5.0011)*10000)===779
];
if(!checks.every(Boolean))throw Error("failed");
```

Eight checks passed. The forward-vs-yield premium difference is 68.73 bp (rounded); GSW par minus zero-coupon numerical difference is 7.79 bp, not economically a comparable spread without convention adjustment. Displayed rounded inputs may not recover underlying precision.

HM87/JM76 and Round 7: preserve time and model identity as state variables. No backdating, no substitution of an estimated premium for an executable quote or a borrower obligation; no θ-stripping or operational γ allocation from these rates alone. Actual facility benchmark, reset, spread, cash flow, owner and recourse remain instrument-specific; no security/CUSIP or loss assigned to this model check. GH83/Î_N remains separate. No external action.

Coverage: README, major-answers correction ledger, checkpoint protocol, evidence inventory, recent commits and spot files read. Targeted court, DOJ/SG, FSA, issuer/SEC, OIG/GAO, advocacy and six-state institutional searches did not verify an additional urgent development; not complete docket or registry coverage. Havens Nov 18 opinion is not new; no verified Dec 11 A-6C auction outcome. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 10 4.93%, displayed Dec 11 15:16 CST; [H.15](https://www.federalreserve.gov/releases/H15/) Dec 11 agrees. [Treasury par curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?page=12&type=daily_treasury_yield_curve) indexed Dec 11 4.88%; no new observation. No change to existing spot series: CR and Kim–Wright are comparator evidence only, ACM remains null. Independent tasks unchanged.
