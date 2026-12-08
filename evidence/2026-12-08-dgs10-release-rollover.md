# DGS10 daily observation rollover — 2026-12-08

New released observation, not a correction or forward fill. Prior branch 5b7233cb05eb51666348fa8a1dc34ad6ecf961ee; prior rollover evidence [December 7](2026-12-07-dgs10-release-rollover.md).

| Field | Prior | New |
|---|---|---|
| Observation date | 2026-12-04 | 2026-12-07 |
| Publication date | 2026-12-07 | 2026-12-08 |
| DGS10 percent | 5.01 | 5.01 |
| ACM10 | null | null |
| Facility spread | null | null |

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations and update timestamp December 8 2026 3:16 PM CST; [Board H.15](https://www.federalreserve.gov/releases/h15/), December 8 release, Treasury constant maturities nominal 10-year row, December 4 and 7 columns. Scheduled release 4:15 PM Eastern; exact first availability not independently timestamped. Two presentations of the same source series, not independent estimates. Integer basis points: 501 - 501 = 0 bp. No inference about intraday prices, borrower burden, funding spread, or causal Treasury effects. 

[NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately accessed; current numerical observation and publication vintage not recovered. No substitution of CR term premium or third-party value. Source-byte fingerprints unrecovered.

Both spot files updated atomically with prior state in Git history. Six deterministic assertions passed: prior/new embedded data parity, zero basis-point difference, changed observation date, unchanged policy, unchanged other market inputs. No executable logic modified.
