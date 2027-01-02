# ACM December 31 — secondary vintage and displayed rounding residual

Reviewed January 2, 2027 Central. Base 55156acb6e56038c7c750cebc3b559fbc53f8d96. Supplements [December 30 secondary record](2026-12-31-acm-secondary-dec30-decomposition.md); no prior values replaced.

[Macro DataHub](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337), dated December 31 and December 30 table columns under Term Premium, Risk-Neutral Yield and Model-Based Treasury Yield, displays last update January 1, 2027, 23:02 UTC. [MacroMicro](https://en.macromicro.me/series/20480/us-10-treasury-term-premium), indexed latest stats, separately displays 0.79% for December 31 and 0.71% prior; direct rendering unavailable. Common upstream model, not independent estimates; primary publication, first availability, full precision and secondary update time for MacroMicro unknown.

| Observation | 10Y premium | 5Y premium | 10Y risk-neutral | 10Y fitted |
|---|---:|---:|---:|---:|
| 2026-12-30 | 0.71% | 0.33% | 4.37% | 5.08% |
| 2026-12-31 | 0.79% | 0.40% | 4.45% | 5.25% |

The 10Y premium and previous comparator are corroborated; other values are transcribed from Macro DataHub alone. The displayed fitted yield minus displayed components is +1 bp on December 31, compatible with independently rounded components, not a proven upstream error. The headline rounds the premium change to 0.1 percentage points; table arithmetic gives +8 bp. A [third website](https://www.yieldcurve.pro/premia/10-year) labels its December 31 reading 270 bp, discordant with the 79 bp display; series identity and inputs not recovered, so do not use it as corroboration or substitute. Do not use the date lookup that carries earlier observations forward.

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10/22) continues to show December 30 at 5.06%, updated December 31 15:16 CST, next release January 4. The separately released [Treasury December par curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?data=yield&page=0), 10 Yr column, December 31 5.21%, displays publication December 31 19:38 UTC. The 4 bp difference between displayed December 31 fitted and Treasury par yields is not a facility spread. No December 31 DGS10 imputed.

Reproduce using integer basis points:
```js
const checks=[79-71===8,40-33===7,445-437===8,525-508===17,525-(445+79)===1,508-(437+71)===0,525-521===4];
if(!checks.every(Boolean))throw Error("vintage reconciliation");
```
Seven assertions executed. [NY Fed landing page](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) reached; [primary workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) unavailable. Primary ACM10 remains null in spot; no change to released primary spot inputs, no intraday quote, borrower burden, Treasury causal effect, exposure or realized collection inferred. No source-byte hashes or annex changes; no other monitoring settings changed.
