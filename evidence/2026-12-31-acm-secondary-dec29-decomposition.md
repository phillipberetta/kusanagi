# ACM December 29 — secondary observation vintage, primary release unresolved

Reviewed 2026-12-31 Central; parent 7919d49b456c9a0af6c423ab4341c2ab36ada6f7. Extends [December 20 reconciliation](2026-12-20-acm-secondary-dec17-decomposition.md) with seven subsequent observation dates. Not a new primary release, quote, or borrower-level event.

## Source reconciliation

[Flash Finance US](https://flashfinanceusa.com/data/treasury/treasury-term-premium/), Latest readings, Dec 18–29 rows; page displays last checked Dec 31 07:48 ET. [Macro DataHub](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337), dated columns and 5/10-year term premium, risk-neutral and model-based yield rows; displayed update Dec 30 22:44 UTC. Both attribute the estimates to NY Fed; pipelines may share inputs. Neither timestamp establishes original release or first availability. Displayed percentages, not underlying full precision:

| Observation | 10Y premium | 5Y premium | 10Y risk-neutral | 10Y fitted |
|---|---:|---:|---:|---:|
| 2026-12-18 | 0.64 | 0.28 | 4.37 | 5.01 |
| 2026-12-21 | 0.65 | 0.29 | 4.40 | 5.05 |
| 2026-12-22 | 0.66 | 0.30 | 4.39 | 5.05 |
| 2026-12-23 | 0.66 | 0.30 | 4.40 | 5.06 |
| 2026-12-24 | 0.66 | 0.29 | 4.39 | 5.05 |
| 2026-12-28 | 0.67 | 0.30 | 4.39 | 5.06 |
| 2026-12-29 | 0.70 | 0.33 | 4.39 | 5.09 |

No December 25 row; no imputed observation. Macro summary describes the last change as unchanged at one decimal percentage-point precision; Flash displays +0.03 pp. Preserve both presentations; the dated table values agree. Macro's date lookup can forward-fill; use explicit dated columns only.

The [NY Fed methodology](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [original workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) were retried separately from H.15; workbook inaccessible, alternate .xlsx URL also inaccessible. Primary ACM value, vintage, publication and original bytes remain unresolved. No substitution into spot.json or spot.html.

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10/22), Dec 29 observation 5.07%, published/updated Dec 30 15:16 CST, next release Dec 31; [H.15](https://www.federalreserve.gov/releases/H15/), Dec 30 release, nominal constant maturities. Dec 29 fitted 5.09% is 2 bp above the same-observation released DGS10; different measurement objects, not facility spread or policy impact. December 30 Treasury direct table rendered zero numerical rows; no new primary Treasury observation established.

## Reproduction

Integer bp on displayed values, newest first:
```js
const f=[[70,33,439,509],[67,30,439,506],[66,29,439,505],[66,30,440,506],[66,30,439,505],[65,29,440,505],[64,28,437,501]];
const m=[[70,33,439,509],[67,30,439,506],[66,29,439,505],[66,30,440,506],[66,30,439,505],[65,29,440,505],[64,28,437,501]];
const checks=[...f.flatMap((r,i)=>r.map((v,j)=>v===m[i][j])),
 ...f.map(([tp,t5,rn,y])=>Math.abs(y-rn-tp)<=1.5),
 70-67===3,509-507===2,70-65===5];
if(!checks.every(Boolean))throw Error("vintage reconciliation");
```
38 checks passed. Dec 29 versus Dec 17 displayed premium +5 bp; not a causal estimate. No Î_N, lawful cash flow, security-specific incidence, actual payment, liability or loss inferred. Round 7 no backdating. Primary release recovery remains next.

No change to annex or spot; no evidence closes any of the existing open trace steps. No external action.
