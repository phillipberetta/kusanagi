# December 31 released daily yield observations

Reviewed 2026-12-31 Central; parent 0477f8d4c68e2075f1299d39ab204c80908c4f4e. Prior values retained in Git. This is a release rollover, not a same-observation revision, borrower-rate change or Treasury-effect estimate.

| Series | Prior observation / release / percent | New observation / release / percent | Change |
|---|---|---|---|
| DGS10 | 2026-12-29 / 2026-12-30 / 5.07 | 2026-12-30 / 2026-12-31 / 5.06 | −1 bp |
| Treasury CMT10 | 2026-12-30 / 2026-12-30 / 5.06 | 2026-12-31 / 2026-12-31 / 5.21 | +15 bp |

- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations and update Dec 31 15:16 CST (21:16 UTC); [Board H.15](https://www.federalreserve.gov/releases/h15/), Dec 31 release, nominal constant maturities 10-year row. Both confirm Dec 30 5.06 and Dec 29 5.07. Same underlying series, not independent measurements. Dec 25 blank; next release Jan 4, 2027.
- [Treasury indexed December table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?page=0&type=daily_treasury_yield_curve), Dec 30 and 31 rows, 10 Yr column; indexed release metadata Dec 31 19:38 UTC. [Treasury homepage](https://home.treasury.gov/), indexed daily CMT table, Dec 31 10 Year 5.21 corroborates the same source. Direct dynamic table returned zero numerical rows. [WSJ Dec 31](https://www.wsj.com/finance/treasury-yields-jump-as-oil-prices-rise-73b94106) reports a year-end benchmark near 5.208%; independent directional corroboration, not an identical measurement. No assumption about precise first availability or transaction prices.
- [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked independently; original [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) and alternate xlsx inaccessible. Primary value, observation and publication dates remain null. Do not promote secondary estimates to primary.

Deterministic reproduction in integer bp: 506−507=−1; 521−506=15. Seven spot checks passed (prior and new parsed JSON/HTML parity, policy unchanged, both differences, other market entries unchanged, heading and observation dates; prior parity checked separately). Original source bytes and first availability unrecovered. No policy, facility spread, account, funding, or security-level inference; no annex step closed by this market update. No external action.
