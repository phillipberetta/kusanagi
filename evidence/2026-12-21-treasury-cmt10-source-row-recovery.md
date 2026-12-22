# 2026-12-21 — Treasury CMT10 primary indexed row recovery

Historical correction to the coverage limitation (not a newly occurring market event after the preceding checkpoint). Parent ec818c32cc3b428e432c7e06be680c50313e5703. Retrieval/review date 2026-12-21 (US Central). Public-source only.

## Source and date ledger

- Treasury [indexed primary table rendering](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_t), Daily Treasury Par Yield Curve Rates — December 2026, rows 12/18 and 12/21, column 10 Yr: 4.98 and 5.02 percent. Displayed effective date December 21 and publication December 21 20:49 UTC, 15 rows loaded. [Full-month locator](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202612&type=daily_treasury_yield_curve) separately returned loading shell with no numerical row; [XML attempt](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612) inaccessible. Source bytes, fingerprint and exact first availability unrecovered. Primary evidence is indexed rendering, not downloaded original data.
- [GlobalCharts daily Treasury rates](https://globalcharts.com/markets/bonds/), Dec 21, 10-year note row: 5.02%, prior 4.98%, +4 bp. Independent retrieval of secondary distribution, not independent rate measurement. Exact publication time unknown.
- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observation 2026-12-18 = 4.98%, displayed update Dec 21 15:17 CST (21:17 UTC), next release Dec 22. Older indexed query variants still show Dec 17 4.99%, released Dec 18; not a reversal or current correction. [Board H.15](https://www.federalreserve.gov/releases/h15/) dated Dec 21. No Dec 21 DGS10 observation recovered.
- [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible. ACM10 value, observation and publication remain null.

## Arithmetic and inference boundaries

Integer basis points: 502 - 498 = 4. The cross-date comparison of Treasury Dec 21 with FRED Dec 18 is not a same-date pricing spread. Treasury par curve derives from indicative bid-side quotes near 15:30 ET, not transactions. Do not infer borrower burden, security-specific facility spread, term premium, monetary-policy incidence, capital charge or actual payments. No HPK–GER debt monetization; preserve Î_N and Round 7 contemporaneous authorization. Prior values retained in parent spot files. No other market or policy input updated.

## Coverage and tests

Targeted urgent searches did not verify a new operative development. Havens public docket reproduction last retrieved Nov 18; professional-degree hearing outcome Dec 18 remains unverified; December 15 OIG performance report metadata recovered but body unavailable. No claim of full docket, regulator or issuer coverage. Ten deterministic assertions passed (head, path, prior parity, prior vintage, arithmetic, new parity, unchanged other markets, unchanged policy, unchanged HTML code, null ACM). No application code change or browser/full-suite test. No external action or independent task changes.
