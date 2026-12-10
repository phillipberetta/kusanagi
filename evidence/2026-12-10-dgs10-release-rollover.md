# DGS10 daily release rollover — 2026-12-10

New released observation, not a correction. Reviewed December 10, 2026. Parent d6d8781a8e75009f9c2ee6794d4b7ff9ed762c1e; extends [December 9 rollover](2026-12-09-dgs10-release-rollover.md) and [Treasury release separation](2026-12-09-fomc-treasury-release-separation.md).

| Series | Observation | Publication | Value |
|---|---|---|---:|
| DGS10 prior | Dec 8 | Dec 9 | 5.01% |
| DGS10 new | Dec 9 | Dec 10 | 4.92% |
| Treasury CMT10 last recovered | Dec 9 | Dec 9 | 4.92% |
| Treasury CMT10 Dec 10 | Dec 10 | unrecovered | null |
| ACM10 | unrecovered | unrecovered | null |
| Security-specific funding spread | unrecovered | unrecovered | null |

Sources: [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), Observations and update timestamp Dec 10 3:16 PM CST; [Board H.15](https://www.federalreserve.gov/releases/h15/), release date Dec 10, Treasury constant maturities nominal 10-year row and footnote 9. Scheduled posting 4:15 PM Eastern, exact first availability not independently timestamped. FRED and Board are presentations of the same underlying series. [Treasury December table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_m=&page=28&type=daily_treasury_yield_curve), Dec 9 row and displayed publication Dec 9 20:51 UTC, independently corroborates the prior-day observation. [ALFRED requested Dec 10 vintage](https://alfred.stlouisfed.org/release?rd=2026-12-10&rid=18) still displayed Dec 9 release and Dec 8 observation when reviewed; this is a retrieval/vintage limitation, not evidence of revision or contradiction. Treasury current and month-specific pages returned zero rendered rows; Dec 10 Treasury number remains unrecovered. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; numerical observation, publication date and source bytes unrecovered. No third-party substitution.

## Reproducible context, not attribution

H.15 nominal and inflation-indexed constant maturity rows: Dec 8 nominal 10y 501 bp, real 10y 288 bp, 2y nominal 483 bp; Dec 9 nominal 10y 492 bp, real 10y 281 bp, 2y nominal 478 bp. Nominal change -9 bp, real change -7 bp, simple nominal-minus-real difference 213 to 211 bp (-2 bp), and 2s10s 18 to 14 bp. These are arithmetic differences, not a fitted term-premium decomposition or pure inflation expectations. [Independent Reuters Dec 9 market report](https://www.fidelity.com/news/article/us-markets/202612091418RTRSNEWSCOMBINED_L6N47K170_1) corroborates directional decline on a different benchmark/time convention, not exact par-curve level. No inference about borrower burden, actual facility pricing, security exposure, cash transfers or causal Treasury effect. HPK–GER / HM87 / JM76: keep authority, availability and performance distinct. Round 7: no backdating. GH83/Î_N remains separate.

`spot.json` and embedded HTML data updated together. Prior values retained by Git history, not overwritten as historical claims. Treasury last recovered date unchanged; no silent forward-fill; ACM and facility remain null. Fifteen deterministic arithmetic, date and data-preservation assertions passed before writing. No executable logic changed; no browser execution or original-source fingerprints. 
