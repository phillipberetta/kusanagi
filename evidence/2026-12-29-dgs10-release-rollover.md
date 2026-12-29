# December 29 DGS10 release rollover

Reviewed December 29, 2026. Prior snapshot: [21daad9](https://github.com/phillipberetta/kusanagi/blob/21daad915ba6a48e8734ef1d7e04de110996f606/spot.json). This is a new observation of the same level, not a correction to December 24 or an intraday price.

| Series | Observation | Release | Value |
|---|---|---|---|
| DGS10 (prior) | 2026-12-24 | 2026-12-28 | 5.04% |
| DGS10 (new) | 2026-12-28 | 2026-12-29 | 5.04% |
| DGS10 (holiday) | 2026-12-25 | 2026-12-29 table | blank |

- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), Observations table and updated stamp: December 29, 3:16 PM CST (21:16 UTC); next release December 30. Exact first availability not independently verified.
- [Board H.15](https://www.federalreserve.gov/releases/h15/), release date December 29, nominal Treasury constant maturities, 10-year row: December 22 5.02, December 23 5.03, December 24 5.04, December 25 blank (markets closed), December 28 5.04. Same underlying series, not a second independent market measurement.
- [Treasury CMT](https://www.treas.gov/), Data Center panel dated December 28 remains 5.04%; [direct table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value=2026&type=daily_treasury_yield_curve) did not expose a December 29 numerical row on review. Retain prior dated Treasury observation, not a new one.
- [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook URL](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xlsx) retried; numerical primary data not recovered. Value, observation and publication dates remain null.

Arithmetic: (504 - 504) = 0 basis points between the two *observed* DGS10 values. No zero assigned to missing data. No implied facility spread, borrower burden, Treasury causal effect or executable quotation. No policy or annex change.

Checks: prior embedded data parity; expected prior observation and release; preserved ACM null fields; unchanged policy; new full parsed HTML/JSON equality; new displayed review date. No application logic changed.
