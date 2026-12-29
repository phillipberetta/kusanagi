# December 29 Treasury par-curve release rollover

Reviewed 2026-12-29. Prior snapshot [26a90e5](https://github.com/phillipberetta/kusanagi/blob/26a90e5433cad97f3fa2d84f38988ef3f724de23/spot.json). New dated Treasury observation, not a correction to the H.15 series.

| Series | Observed | Published | Percent |
|---|---|---|---:|
| Treasury CMT10 prior | 2026-12-28 | 2026-12-28 | 5.04 |
| Treasury CMT10 new | 2026-12-29 | 2026-12-29 | 5.07 |
| FRED DGS10 | 2026-12-28 | 2026-12-29 | 5.04 |
| ACM10 | Unknown | Unknown | Unrecovered |

- [Treasury Data Center](https://home.treasury.gov/), indexed Daily Treasury Par Yield Curve CMT Rates panel dated 12/29/2026, 10 Year: 5.07. The [indexed December table](https://www.treas.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) reports effective date December 29 and publication 20:48 UTC that day. Direct rendered table returned no numerical rows; the timestamp is indexed metadata, not a verified first-availability time.
- [500metrics Treasury yield curve](https://500metrics.com/treasury/yield-curve), December 29 table, independently reproduces December 28 5.04 and December 29 5.07. Same underlying Treasury series, not a second independent measurement.
- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [Board H.15](https://www.federalreserve.gov/releases/h15/) December 29 release confirm December 28 observation 5.04; no December 29 H.15 observation yet. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and workbook retried; numerical primary data unavailable.

Arithmetic: 507 - 504 = +3 bp between successive observed Treasury CMT values. No forward fill, no inferred spread between same-date series, no change to borrower burden, actual facility spread or causal Treasury effect. No raw-byte archive. Four other checks: prior vintage, old and new parsed HTML/JSON parity, unchanged policy and other market inputs. No application code or annex change.
