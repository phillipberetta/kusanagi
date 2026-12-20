# ACM December 17 secondary decomposition — source vintage gate

Reviewed December 20, 2026. Base 107f67740e1940e7d1367a59d4e8be2050982de5. Extends [December 16 secondary reconciliation](2026-12-16-acm-secondary-vintage-reconciliation.md). New dated distributor observations, not recovery of a primary release.

## Source observations (percent, displayed to two decimal places)

| Observation | 10Y premium | 5Y premium | 10Y risk-neutral | 10Y fitted |
|---|---:|---:|---:|---:|
| 2026-12-15 | 0.54 | 0.20 | 4.30 | 4.85 |
| 2026-12-16 | 0.61 | 0.25 | 4.31 | 4.92 |
| 2026-12-17 | 0.65 | 0.29 | 4.36 | 5.02 |

Both [Flash Finance US, Latest readings](https://flashfinanceusa.com/data/treasury/treasury-term-premium/) and [Macro DataHub, dated table, 5/10-year term premium, risk-neutral and model-based rows](https://macrodatahub.com/data/us-treasury-term-premium-acm-daily-1337) display these same twelve fields. Flash displays last checked Dec 20 08:28 ET; Macro displays last updated Dec 19 00:35 UTC. Neither is original publication or first availability. Separate distributors may share a pipeline. Flash reports Dec 17 change +0.05 percentage point, while the displayed endpoints differ by +0.04; Macro's summary says unchanged (0.0 pp at one decimal precision). Those rounded descriptions need not conflict with underlying unrounded estimates. Preserve them; do not infer exact changes from rounded endpoints.

NY Fed [methodology](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [original workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) checked independently of FRED. Original workbook retrieval failed via browser retrieval and direct download. [Mortgage Rates Today historical series](https://mortgageratestoday.com/research/treasury_term_premium_history) displays a Dec 17 ACM Daily row for ACMRNY01 (not ACMTP10), import Dec 19 12:42:45 UTC, edition f20e3fa5f2007f17c770b6cf. Its linked [edition JSON](https://mortgageratestoday.com/data/research/treasury_term_premium_history/source-edition.json) as retrieved instead reports a Dec 15 import and period end Dec 11. Do not splice editions or equate reported fingerprints with independently verified bytes. Place JSON inaccessible. No third numerical corroboration of ACMTP10 from this route.

## Reproduction
Integer bp, 19 assertions passed in JS:
```js
const flash=[[54,20,430,485],[61,25,431,492],[65,29,436,502]];
const macro=[[54,20,430,485],[61,25,431,492],[65,29,436,502]];
const checks=[...flash.flatMap((r,i)=>r.map((v,j)=>v===macro[i][j])),
  ...flash.map(([tp,t5,rn,y])=>Math.abs(y-rn-tp)<=1.5),
  65-61===4,502-492===10,436-431===5,502-499===3];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Residuals for the three days are +1, 0, +1 bp; within joint rounding tolerance. Dec 17 fitted yield differs by +3 bp from same-observation H.15 DGS10 (4.99%, published Dec 18 15:16 CST, next release Dec 21; [FRED download page](https://fred.stlouisfed.org/series/DGS10/download)). These are different model/measurement objects. No attribution of the difference to facility spread or policy effects. No borrower burden, GH83/Î_N, lawful entitlement, security, cash payment or liability inferred. Round 7 no backdating. Primary ACM value, date, release and original hash remain unknown; spot unchanged.

Coverage: README, review protocol/corrections, evidence tree, prior ACM/OIG/Missouri records, recent commit list and spot files inspected at parent. Targeted federal court, Supreme Court 26A734, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and six-state searches yielded no further verified urgent change; not full docket, appellate, issuer or state coverage. Missouri §1082 current full docket and professional-degree reply bodies remain unrecovered. Dec 15 OIG FY2026 report body inaccessible via OIG and CIGIE catalog pages. No external contact or changes to other monitoring settings. No original source bytes or hashes recovered. No application changes or full-suite run.
