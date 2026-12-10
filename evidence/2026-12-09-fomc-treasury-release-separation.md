# December 9 FOMC and Treasury release separation

Reviewed 2026-12-09. Same-day event newly recovered in this repository, not an event claimed to occur after the preceding checkpoint. Parent ccb74012d01d7af05618d5d53fa7c335c8ba53ca. Extends [DGS10 rollover](2026-12-09-dgs10-release-rollover.md) and [SLM 2006-7 affiliate auction](2026-12-08-slm-2006-7-affiliate-auction.md). No correction to prior values.

## Decision, implementation and separate observations

[Board statement](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm), dated Dec 9, 14:00 EST, records a unanimous 25 bp target increase to 4.00–4.25%; [implementation note](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm), operative Dec 10, sets reserve-balance interest 4.15%, standing repo 4.25%, reverse repo 4.00% and primary credit 4.25%. [Meeting release page](https://www.federalreserve.gov/monetarypolicy/fomcpresconf20261209.htm) confirms 14:00 EST for both publications; [Reuters](https://www.reuters.com/business/fed-poised-unveil-rate-hike-updated-policymaker-projections-2026-12-09/) independently corroborates the decision. Actual effective federal funds and subsequent SOFR observations are not established by these instructions.

| Series | Observation | Publication | Value |
|---|---|---|---|
| DGS10 | Dec 8 | Dec 9, 15:16 CST | 5.01% |
| Treasury daily par curve 10-year | Dec 8 | exact prior first availability unknown | 5.01% |
| Treasury daily par curve 10-year | Dec 9 | Dec 9, 20:51 UTC shown by source | 4.92% |
| Treasury daily par curve 2-year | Dec 8 / Dec 9 | Dec 9 table | 4.83% / 4.78% |
| ACM10 | unrecovered | unrecovered | null |

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations and update timestamp; [H.15 Dec 9](https://www.federalreserve.gov/releases/h15/), nominal ten-year row confirms Dec 8; [Treasury December par curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?data=yield&page=0), Dec 8–9 rows and publication metadata; [Treasury homepage](https://www.ustreas.gov/) independently retrieved same Dec 9 row (same publisher). [Reuters market report](https://www.reuters.com/world/china/global-markets-global-markets-2026-12-09/) independently corroborates falling yields, quoting 4.931% on its different market convention, not an exact check of the par-curve level. Treasury describes its curve as interpolated from indicative bid-side prices around 15:30 trading-day time, not actual transactions. The ten-year daily Treasury rate fell 9 bp and the 2s10s difference narrowed from 18 to 14 bp. Neither movement identifies a causal response to the FOMC decision, a student-debt effect, or a facility spread. DGS10 remains the released Dec 8 observation; a separate Treasury series row avoids silently anticipating the next H.15 vintage or double-counting the same concept.

## Model discrimination, not substitution

[SF Fed Christensen–Rudebusch model](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/), updated Dec 9, table most recent Dec 8: zero-coupon 10-year yield 5.00%, expected overnight path 3.75%, term premium including model residual 1.25%; Oct 28 premium 1.30%. The CR model is re-estimated daily, with a different specification and yield basis from H.15 and ACM. Arithmetic 3.75+1.25=5.00; decline of 5 bp from Oct 28; no independent numerical replication. This is an explicitly separate comparator, not an ACM value. [NY Fed ACM methodology](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) reached; .xls and .xlsx direct retrieval failed. Keep ACM10 null; no substitution from another model or a secondary quote. Exact first availability and source-byte fingerprints not recovered.

## Instrument-specific gate

[SLM 2006-7 Dec 7 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_ex99-1.htm), accession 0001140361-26-047249, reports A-6B (78443GAG0) all $27.05m affiliate-held and Dec 9 hold intention; A-6C (78443GAH8) $27.05m outstanding, Dec 11 buy-bid intention for remainder. Existing evidence distinguishes adjusted 30-day Average SOFR from shorthand SOFR. No result or settlement recovered. A purely hypothetical full one-year 25 bp coupon increase on $27.05m is $67,625, not actual repricing, loss, borrower burden or facility exposure. A policy-target increase is not an observed change in the 30-day average or note coupon; require operative indenture, actual fixing, order, clearing, rate cap, cash distribution and ownership/recourse before assigning incidence. Fixed-rate federal borrower obligations are not mechanically reset by the FOMC target. HPK–GER / HM87 / JM76: authorization, publication, benchmark measurement, operational payment and contingent rights distinct. GH83/Î_N not imputed. Round 7: no backdating. No allegations or external action.

## Deterministic reproduction

```js
const checks=[400-375===25,425-400===25,492-501===-9,
483-478===5,501-483===18,492-478===14,14-18===-4,
375+125===500,130-125===5,27050000*25/10000===67625];
if(!checks.every(Boolean)) throw Error("reconciliation");
```
Ten arithmetic and five data-preservation/parity checks passed before commit. Existing DGS10, ACM10, facility and policy records unchanged. No browser execution. Targeted judicial, FSA, DOJ/SG, OIG/GAO, advocacy, SEC and individual six-state domain searches incomplete; no additional urgent judicial or repayment event verified. [PPSL](https://www.ppsl.org/cases/sweet-v-mcmahon) continues to list Dec 10 hearing, not a new ruling. Full dockets and auction outcome still outstanding. No changes to independent tasks.
