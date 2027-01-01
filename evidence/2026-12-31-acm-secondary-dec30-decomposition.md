# ACM December 30 — secondary vintage, not a primary release

Reviewed December 31, 2026 Central, after the December 31 H.15 release. Base 03ef32996c1b816c8e86e7437ef80fc446ae90ec. Supplements [December 29 secondary reconciliation](2026-12-31-acm-secondary-dec29-decomposition.md); no prior values replaced.

[Macro DataHub](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337), explicitly dated December 30 column, displays last update December 31, 22:42 UTC. [MacroMicro](https://en.macromicro.me/series/20480/us-10-treasury-term-premium), latest stats December 30, independently reproduces the displayed 10-year premium and December 29 comparator; update time not recovered. Common upstream NY Fed model, not independent estimates. [Flash Finance](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) still displays December 29 as its latest observation. First public availability and full precision unknown.

| Observation | 10Y premium | 5Y premium | 10Y risk-neutral | 10Y fitted |
|---|---:|---:|---:|---:|
| 2026-12-29 | 0.70% | 0.33% | 4.39% | 5.09% |
| 2026-12-30 | 0.71% | 0.33% | 4.37% | 5.08% |

Only 10Y premium and previous comparator corroborated by MacroMicro; other December 30 inputs are original displayed values from Macro DataHub alone. Macro DataHub headline rounds the premium change to 0.0 percentage points; table precision implies +1 bp. Do not use its forward-filling date lookup. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), 5.06% observed December 30, updated December 31 at 15:16 CST, next release January 4, 2027; [Board H.15](https://www.federalreserve.gov/releases/H15/) December 31 release nominal 10-year row corroborates. The 2 bp fitted-vs-CMT difference is a comparison of different measurement objects, not a facility spread or a policy effect.

Reproduce on displayed integer basis points:
```js
const checks=[71-70===1,437+71===508,508-506===2,508-509===-1,437-439===-2];
if(!checks.every(Boolean))throw Error("vintage reconciliation");
```
Five assertions executed. [NY Fed landing page](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) independently retried; numeric primary workbook unavailable, including xlsx alternative. No primary ACM value, observation date or publication time admitted to spot. No forward fill. No estimate of student debt burden, capitalized interest, actual settlement or policy effect. No source-byte fingerprint; no annex step closed. No other monitoring settings changed.
