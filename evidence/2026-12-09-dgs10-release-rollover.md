# DGS10 daily observation rollover — 2026-12-09

New released observation, not a correction or forward fill. Parent b6e150d7bcc74e175de0a331dbf8c41393af2b7e; prior [December 8 rollover](2026-12-08-dgs10-release-rollover.md).

| Field | Prior | New |
|---|---|---|
| Observation date | 2026-12-07 | 2026-12-08 |
| Publication date | 2026-12-08 | 2026-12-09 |
| DGS10 percent | 5.01 | 5.01 |
| ACM10 | null | null |
| Facility spread | null | null |

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations and update timestamp December 9 2026 3:16 PM CST; [Board H.15](https://www.federalreserve.gov/releases/h15/), December 9 release, Treasury constant maturities nominal 10-year row, December 7 and 8 columns; [ALFRED release vintage](https://alfred.stlouisfed.org/release?rd=2026-12-09&rid=18), DGS10 row, one new/revised observation dated December 8. Recovered December 9; exact first availability not independently timestamped. These are presentations of the same source series, not independent model estimates. Integer basis points: 501 - 501 = 0 bp. No inference about intraday prices, borrower burden, funding spread or causal Treasury effects. No new borrower or facility exposure calculated.

[NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately accessed; current numerical observation and publication vintage not recovered. No substitution with other models or a third-party value. Source-byte fingerprints unrecovered.

Seven deterministic assertions passed before writing: prior and new embedded-data parity, zero basis-point difference, changed observation date, unchanged policy, unchanged other market inputs and visible review date. Only the dated spot data, visible review date and this evidence record change; prior state retained in Git history. No executable logic modified.
