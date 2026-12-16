# ACM acquisition — secondary distribution and vintage reconciliation

Reviewed December 16, 2026; parent 62b1a50a966cdc1130b30351e442c65b790f726e. Extends [December 11 model and release boundaries](2026-12-11-term-premium-model-and-release-boundaries.md) and [December 16 separate CMT release](2026-12-16-treasury-cmt10-separate-rollover.md). Historical corroboration and acquisition leads, not a newly verified primary ACM release.

## Same-observation secondary corroboration

[Macro DataHub](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337), latest reading and table first column, identifies December 9 and reports a 0.59% ten-year premium, 4.36% risk-neutral yield and 4.95% fitted yield. Its displayed update is December 10, 22:50 UTC; this is the distributor's update, not original NY Fed release. All three match the December 9 row of [Flash Finance US](https://flashfinanceusa.com/data/treasury/treasury-term-premium/), retrieved December 16, whose earlier December 11 representation was recorded in the prior evidence. Macro DataHub's rounded summary of the daily change says 0.0 percentage points whereas the table reports 0.61% for December 8 and 0.59% for December 9; the two descriptions are consistent with rounding the change to one decimal place. Not independent model estimates.

[FinObservatory](https://www.finobservatory.org/rates), opened page, term premium decomposition section, identifies December 4 with premium 0.63% and expected short rate 4.35%, both matching Flash Finance's dated row (fitted yield 4.98%). Its search-index representation retrieved today instead identifies December 14 with premium 0.54% and expected short rate 4.34%; these match Flash Finance's December 14 row, but the opened FinObservatory page is older and cannot serve as direct December 14 verification. Preserve the two representations separately; publication times and source bytes unknown.

## Latest leads, not accepted spot inputs

| Representation | Date label | Premium | Expected rate | Fitted yield |
|---|---|---:|---:|---:|
| Flash Finance dated row | Dec 14 observation | 0.54% | 4.34% | 4.87% |
| FinObservatory indexed excerpt only | Dec 14 observation | 0.54% | 4.34% | null |
| yieldcurve.pro opened page | Dec 16 as-of | 247 bp | null | null |

[Flash Finance source metadata](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) displays last checked December 16, 11:48 AM ET in opened page; indexed representation reports 8:46 AM ET. Neither is original publication. [yieldcurve.pro](https://www.yieldcurve.pro/premia/10-year) gives no recovered same-date primary row or workbook vintage; do not infer contradiction between distinct as-of and observation dates or average values. NY Fed [methodology landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked separately; workbook inaccessible. Primary numerical value, observation, publication, first availability and hash remain null. The two secondary sites may share a data pipeline; agreement verifies reported rounded fields, not original data authenticity. Do not forward-fill.

## Reproduction

Integer bp checks: December 9 matching fields 59, 436, 495 (three equality checks); 436 + 59 = 495; December 4 435 + 63 = 498; December 14 absolute rounded decomposition residual |487 - 434 - 54| = 1 bp, within 1.5 bp for three independently rounded fields; December 11 to December 14 reported premium decline 56 - 54 = 2 bp. Seven deterministic assertions passed. No full-model replication or source-byte check. No executable changes.

Round 7 / HPK–GER / HM87–JM76: model fitted yield and expected path are not executable prices or observed future short rates; no backdated authorization. No inference about borrower entitlement, GH83/Î_N capitalized interest, actual collections, security spread, Treasury causal effect, payment or liability. No security or CUSIP assigned. No changes to spot files or prior evidence.

Coverage: README, major-answers correction ledger, evidence inventory, eight recent commits and spot pair inspected. Targeted indexed court, DOJ, agency, issuer, advocacy and six-state searches did not verify an additional urgent operative change; incomplete docket and state/issuer coverage. DGS10 separately verified unchanged at 4.84% observed Dec 15 and displayed update Dec 16 15:16 CST ([FRED](https://fred.stlouisfed.org/series/DGS10)); next release Dec 17. [OIG report index](https://oig.ed.gov/reports/list) and [Oversight.gov mirror metadata](https://www.oversight.gov/reports/other/fy2026-performance-results-report) identify FY2026 Performance Results Report issued Dec 15; neither report body recovered. No inference from index metadata about performance. No external action or independent task changes.
