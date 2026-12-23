# December 23 benchmark release rollover

Reviewed 2026-12-23; parent 9537ee3cf3f6869df92ab89aa182c6da09741c1d. Public institutional data only. Prior observations preserved in parent and [Dec 22 DGS10](2026-12-22-dgs10-release-2026-12-21.md) / [Treasury record](2026-12-22-treasury-cmt10-observation-rollover.md).

| Series | Prior observation | Current observation | Published | Delta |
|---|---|---|---|---|
| DGS10 | Dec 21 5.02% | Dec 22 5.02% | Dec 23 | 0 bp |
| Treasury CMT10 | Dec 22 5.02% | Dec 23 5.03% | Dec 23 | +1 bp |
| ACM10 | unknown | unknown | unknown | unknown |

- [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), observations Dec 21 and 22, displayed Dec 23 3:16 PM CST (21:16 UTC); next release Dec 28. [Board H.15](https://www.federalreserve.gov/releases/h15/), release dated Dec 23, nominal Treasury constant maturities 10-year row confirms both values. These are two distribution channels for the same observation, not independent measurements. Exact first availability and raw source bytes unknown.
- [Treasury homepage](https://home.treasury.gov/), indexed Data Center panel, Dec 23, 10 Year 5.03%; [indexed annual table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value=2026&field_tdr_date_value_month=10&type=daily_treasury_yield_curve) header effective Dec 23, publication 20:46 UTC. The [direct table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202612&type=daily_treasury_yield_curve) renders a loading shell; exact row bytes, first availability and independent same-date daily CMT reproduction unrecovered. [Tradeweb reporting](https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-12-23-2026/card/treasury-yields-steady-after-data-dump-NHsKXccwz80ESETBKe6n) supports direction only: 5.024% versus 5.010%, a different measure, not confirmation of exact daily par yield. The official dated panel is the source of the updated value.
- [NY Fed term premium](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately retried; workbook inaccessible, no primary numerical data recovered. Retain null. No secondary proxy.

Round 7 / HPK–GER: contemporaneous publication gates distinct from observation dates. 502−502=0 bp; 503−502=1 bp. No forward-fill, intraday substitution, borrower burden, causal Treasury effect, facility spread, security exposure or authorization inferred. Nine deterministic assertions passed (values, changes, dates, nulls, unchanged policy/facility and HTML date-only change). No application engine change or browser test.

Coverage: targeted judicial, agency, advocacy, issuer, OIG/GAO and six priority state searches did not verify a new operative disposition; complete docket and issuer coverage not established. Dec 22 Gillibrand release repeats Dec 17 oversight letter and Jan 17 summary date; see existing [Dec 18 reconciliation](2026-12-18-pslf-congressional-response-date-reconciliation.md). Dec 24 Foster requested response remains a congressional oversight request, not a judicial or borrower deadline. No response recovered. No other task settings changed.
