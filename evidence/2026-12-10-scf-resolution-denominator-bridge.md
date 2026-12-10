# SCF 2025 resolution and denominator bridge

Reviewed 2026-12-10; historical source recovery, not a new December balance or a new rule. Parent b8a031c9cff22d0d18d2c018bdb1fd3e87ef507e. Extends the population/measurement boundaries in [major answers](../docs/major-answers.md); no replacement of prior federal administrative data.

## Sources and vintage

- [Board SCF report](https://www.federalreserve.gov/publications/files/scf26.pdf#page=31), printed pp.25–28, Table 4 and Box 5 Figures A/B, notes 2, 5, 6. Text and rendered pp.26–28 inspected. Survey years 2022 and 2025, real 2025 dollars. [Board release](https://www.federalreserve.gov/newsevents/pressreleases/other20261009a.htm), October 9, 2026 at 10:00 EDT, establishes publication; survey dates are not availability dates.
- [SCF index](https://www.federalreserve.gov/econres/scfindex.htm), historic tables and summary extract, lists October 9 release and November 18 updated extract files. 4,367 interviewed families, 4,360 in public data, five imputations per family (21,800 public rows). Do not treat imputed records as independent families. Exact chartbook vintage/values and replicate-weight computations not recovered.
- [Protect Borrowers, December 1](https://protectborrowers.org/student-debt-appears-to-be-shrinking-but-there-is-a-catch/), first paragraph, independently reports direction of decline from the Board chartbook ($8,630, 16.8%). This is a secondary interpretation of the same survey, not an independent measurement. Its figure differs from the October printed table ($8,000 based on displayed means; 16% printed). [Chartbook](https://www.federalreserve.gov/econres/scf/dataviz/scf/chart/) landing page inspected, numeric data not recovered. Preserve both values, no rounding-only explanation assumed; exact chartbook series, underlying data and vintage need reconciliation. October release versus the article's description of last month's SCF also requires vintage distinction.

## Reproducible population identity

| Survey | Share holding student debt (published) | Conditional median (published) | Conditional mean (published) | Implied unconditional mean (derived from rounded inputs) |
|---|---:|---:|---:|---:|
| 2022 | 21.8% | $26,800 | $51,000 | $11,118 |
| 2025 | 20.0% | $25,600 | $43,000 | $8,600 |

Change in implied mean across all families: -$2,518 (-22.6%); exact accounting decomposition using baseline conditional mean and final prevalence: -$918 prevalence term, -$1,600 conditional mean term. This ordering is an analytic choice, not a causal attribution, cohort transition or actual paid principal. Values are approximate because source inputs are rounded. Not federal portfolio totals; no family count multiplication.

Box 5 p.28 reports top quintile 61% ever borrowed, 19% currently holding, bottom quintile 25% and 11%, respectively. From the rounded percentages, implied shares of ever-borrowing families with no outstanding student debt are approximately 68.9% and 56.0% (12.9 percentage points apart). Source note 6 reports 12 percentage points; preserve source value, do not infer error from rounded ratios. Past debt can coexist with current debt; subtract current from the union, not from the past-only series. Resolution includes repayment, forgiveness, discharge and loans paid for others; no allocation among these pathways recovered. Current usual income is not income at origination. Not a longitudinal hazard or a causal income effect.

```js
const p0=218,p1=200,m0=51000,m1=43000;
const u0=p0*m0/1000,u1=p1*m1/1000;
const checks=[u0===11118,u1===8600,u0-u1===2518,
(p1-p0)*m0/1000===-918,p1*(m1-m0)/1000===-1600,
61-19===42,25-11===14,
Math.abs((42/61-14/25)*100-12.85245901639344)<1e-9,
Math.abs((u1/u0-1)*100+22.648)<.01,4360*5===21800];
if(!checks.every(Boolean))throw Error("fixture");
```
Ten assertions executed. Not a statistical significance test.

## HPK–GER / HM87 / JM76 / GH83 / rights-first

Survey stock and resolution status do not establish legal entitlement, notice, authorized transition, balance correction, operational cash, asset owner, support, recourse, security or actual remedy. Î_N cannot be extracted from survey balance alone. Selection on outstanding balances can conceal both successful resolutions and unresolved distress. Preserve federal/private split, θ uncertainty, γ allocation and legal constraints; Round 7 no backdating. No liability, facility spread, security exposure or borrower-specific finding. Next gate: exact chartbook series and publication vintage, survey design/replicate-weight estimates, FSA cohort-level stock-flow identity with actual payments, interest, new origination, cancellation and corrections separated. Federal Reserve survey methodology and ED/FSA administrative performance are distinct competencies. Original bytes/fingerprints not recovered.

## Coverage

README, review protocol/corrections, both spot files, evidence directory and recent commits inspected. Targeted Supreme Court, Missouri/Havens, DOJ, FSA, OIG/GAO, SEC, borrower advocacy and six state AG web searches, not complete docket or institution checks. PPSL still lists December 10 Sweet hearing without disposition; December 7 SLM 2006-7 8-K reports intentions only, December 9 auction outcome unrecovered. December 10 NCLC affordability roadmap is advocacy, not operative change. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) separately confirm December 8 5.01% released December 9, FRED 15:16 CST; H.15 daily release at 4:15 ET, December 10 edition not recovered. [Treasury CMT](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?data=yield&page=0) December 10 row not recovered; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) primary numeric observation and publication vintage unrecovered. No spot revision, no forward fill. No other task changes.
