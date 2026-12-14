# December 14, 2026 — DGS10 and Treasury CMT release rollover

Review date: 2026-12-14. Prior main: b87a25f4af8af67ab40a9ff53f41797ea52e0f3f. This is a dated release update, not a correction to the earlier observations. Preserve prior JSON and HTML in Git history.

| Series | Prior observed | Prior published | Prior percent | New observed | New published | New percent | Change (bp) |
|---|---|---|---:|---|---|---:|---:|
| DGS10 | 2026-12-10 | 2026-12-11 | 4.93 | 2026-12-11 | 2026-12-14 | 4.88 | -5 |
| Treasury CMT10 | 2026-12-11 | 2026-12-11 | 4.88 | 2026-12-14 | 2026-12-14 | 4.86 | -2 |
| ACM10 | unknown | unknown | null | unknown | unknown | null | unknown |

## Sources and availability
- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), Observations, displayed Dec 14 3:16 PM CST (21:16 UTC) update and Dec 11 4.88; [Board H.15](https://www.federalreserve.gov/releases/h15/), Dec 14 release, nominal Treasury constant maturities 10-year row, Dec 7–11 columns (5.01, 5.01, 4.92, 4.93, 4.88). Two delivery channels, shared upstream data, not independent measurements. Indexed FRED copies still displayed the older release; direct current page and Board agree.
- [Treasury December table indexed variant](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasu) and [second indexed variant](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?os=jva&page=3), Daily Treasury Par Yield Curve Rates, Dec 11 and Dec 14 rows, 10 Yr column; both displayed Dec 14 effective date and 20:53 UTC publication metadata. [Canonical page](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?page=22&type=daily_treasury_yield_curve) rendered only a shell with zero loaded rows, XML request failed. Same publisher, two indexed representations; same-day numerical confirmation from another publisher pending. Dec 11 agreement with current H.15 corroborates historical row, not independently the Dec 14 row. First availability and original bytes not recovered.
- [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs), model description accessible through search, direct page did not yield numerical data. No current workbook observation or vintage recovered. Do not substitute CR or KW.

## Reconciliation and limits
Use integer basis points: 488 - 493 = -5; 486 - 488 = -2. The same-date Dec 11 H.15 and earlier Treasury value agree at 488 bp. The 2 bp difference between latest releases is an observation-date difference, not a facility spread or an ACM estimate. No borrower payment, loan-specific contractual reset, CUSIP pricing or Treasury causal incidence inferred. Round 7 no-backdating: do not assign today's release knowledge to Friday. The earlier Treasury snapshot already contained Friday's indicative curve.

No legal entitlement or policy classifications changed. No correction to older source observations asserted. Preserve unknown facility, payment and term-premium branches. Ten deterministic checks: prior embedded/JSON parity, both prior values/dates, two changes, same-date agreement, null branches, unchanged policy, new embedded/JSON parity, and review date. No browser test or independent model reproduction.
