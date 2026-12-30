# December 30 released daily yield observations

Reviewed 2026-12-30, parent c1635317f9396c7dc205960e98d9340cda45a770. Prior values preserved in Git. No intraday, borrower burden, facility spread or Treasury causal estimate inferred.

| Series | Prior observation / release / percent | New observation / release / percent | Change |
|---|---|---|---|
| DGS10 | 2026-12-28 / 2026-12-29 / 5.04 | 2026-12-29 / 2026-12-30 / 5.07 | +3 bp |
| Treasury CMT10 | 2026-12-29 / 2026-12-29 / 5.07 | 2026-12-30 / 2026-12-30 / 5.06 | −1 bp |

- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations table, update Dec 30 3:16 PM CST, and [Board H.15](https://www.federalreserve.gov/releases/h15/), Dec 30 release, nominal constant maturities 10-year row, confirm DGS10. Same underlying series, not independent measurements. Dec 25 blank, not zero. Next FRED release Dec 31.
- [Treasury indexed December table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_t), 10 Yr column, Dec 29 and Dec 30 rows; indexed publication metadata Dec 30 20:44 UTC. [GlobalCharts reproduction](https://globalcharts.com/markets/bonds/), daily par yield table Dec 30, independently retrieved corroboration of the same Treasury series. Direct [December table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202612&type=daily_treasury_yield_curve) did not render numerical rows in the retrieval tool. Exact first availability and raw source bytes unknown.
- [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page recovered, workbook unavailable. No value or vintage assigned, no other model substituted.

Deterministic checks: prior and updated parsed spot JSON/HTML equality, unchanged policy, both basis-point differences, null ACM and revised heading. No loan/account, security-specific or policy change inferred.
