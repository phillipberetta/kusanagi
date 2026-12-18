# H.15 — DDP retirement and vintage-preserving retrieval controls

Reviewed December 17, 2026. Historical source recovery and preventive coverage improvement, not a new rate movement or a newly announced retirement. Base 77777b3b6acb2d0ba5317a9e775dc80c2a410132. Supplements [December 17 H.15](2026-12-17-dgs10-release-rollover.md) and [separate Treasury release](2026-12-17-treasury-cmt10-separate-rollover.md). No prior input revised.

## Source identity and transition

[Board announcement](https://www.federalreserve.gov/data/data-download-fred-information.htm), July 16 and November 12, 2026 entries; [retirement FAQ](https://www.federalreserve.gov/data/ddp-retirement-frequently-asked-questions.htm), last updated November 12; [H.15 December 17 release](https://www.federalreserve.gov/releases/h15/), introductory notice. July 16 announcement, actual reported removal of custom package building November 12, scheduled removal of preformatted packages and bookmarked DDP endpoints March 31, 2027, scheduled DDP page removal July 1, 2027 (92 calendar days later). The latter dates are planned changes, not completed operations. [St. Louis Fed March 26, 2024 partnership announcement](https://fred.stlouisfed.org/news/2024/03/fred-ddp-partnership) independently confirms migration scope and archival capability; not an independent confirmation of future endpoint retirement.

[Board DDP series preview](https://www.federalreserve.gov/datadownload/Preview.aspx?pi=400&preview=H15%2FH15%2FRIFLGFCY10_N.B&rel=H15), Unique ID H15/H15/RIFLGFCY10_N.B, description nominal ten-year constant-maturity yield, percent per year, multiplier 1. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), [ALFRED DGS10](https://alfred.stlouisfed.org/series?seid=DGS10), and Board H.15 nominal ten-year row agree on Dec 14–16 observations 4.86, 4.84, 4.90 percent, FRED displayed update Dec 17 15:16 CST. Source identity supported by matching title, unit, frequency and observations; official [crosswalk CSV](https://www.federalreserve.gov/data/documents/DDP-FRED%20Data%20Series%20Crosswalk.csv) (landing page identifies July 6, 2026 update) could not be retrieved, so exact mapping row and source bytes remain unrecovered. DDP preview also displays Nov 26 as ND, not zero. Search index initially displayed Dec 15 as latest, but directly opened preview reached Dec 16; index freshness not a publication timestamp.

## Retrieval discrepancy and reproducible control

The Board FAQ question on replicating Last N observations recommends ascending observation-date sort with limit N. The [St. Louis Fed observations API documentation](https://fred.stlouisfed.org/docs/api/fred/series_observations.html#sort_order) describes ascending/descending date order, default ascending, zero offset and earliest default start. Its example begins in 1929 before later observations. Absent a restricted observation window or nonzero offset, ascending + limit retrieves earliest rows, not latest. Proposed control: use sort_order=desc, limit=N, offset=0, explicit observation cutoff and explicit as-of vintage; validate returned date and missingness, never treat the first row as an executable quote. Do not automatically skip missing rows or silently substitute a prior value. This is a documentation-level inconsistency, not an observed API failure; no authenticated API request, account registration or endpoint change made.

Board FAQ explicitly says release XML is overwritten as releases update and earlier release XML vintages are not provided there. [ALFRED real-time period documentation](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html) distinguishes as-of vintages from observation dates. Two date-specific ALFRED CSV retrieval attempts (Dec 16 and Dec 17 vintages) failed; day-specific archival availability and precise first availability remain unknown, current ALFRED series view alone does not reconstruct past information sets. Preserve dated release snapshots and retrieval metadata prospectively; no backdating, no claim that historical data bytes were stored.

```js
const rows=[["2026-12-14",486],["2026-12-15",484],["2026-12-16",490]];
const sample=[["2026-11-26","ND"],["2026-12-14","4.86"],["2026-12-15","4.84"],["2026-12-16","4.90"]];
const parse=s=>s==="ND"||s==="."||s===""?null:Number(s);
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[rows[2][1]-rows[1][1]===6,rows[1][1]-rows[0][1]===-2,
sample.slice().sort((a,b)=>a[0].localeCompare(b[0])).slice(0,1)[0][0]==="2026-11-26",
sample.slice().sort((a,b)=>b[0].localeCompare(a[0])).slice(0,1)[0][0]==="2026-12-16",
parse("ND")===null,parse(".")===null,parse("")===null,parse("0")===0,
d("2027-03-31","2027-07-01")===92];
if(!checks.every(Boolean))throw Error("fixture");
```

Nine assertions executed. Sorting fixture uses a selected subset of published dates, not actual API response. Rates in integer bp. HPK–GER / HM87 / JM76 / Round 7: distinguish recorded observation, release, authorized strike and delivery; do not infer legal claims, capitalized interest GH83/Î_N, facility spread, asset exposure or borrower burden. Rights-first Delta Bingo unchanged. Next gate: official crosswalk row, authenticated or publicly downloadable date-specific vintage data, source bytes/hash, release-specific XML parser tests and date-validated migration before March 31. No production ingestion code changed; no evidence current spot workflow depends on DDP endpoints.

Coverage: main, README, major-answers corrections, evidence inventory, recent commits, related evidence, spot JSON/HTML inspected. Fresh targeted federal docket, FSA, SEC, OIG/GAO, DOJ, advocacy and six-state institutional/AG searches did not establish another urgent operative change; incomplete direct docket and issuer coverage. Missouri 4:24-cv-01316 derivative feed and RECAP retrieval failed; Havens reproduction last retrieved Nov 18. OIG Dec 15 report body still unavailable. ACM landing page reached separately, daily workbook inaccessible; ACM value/date remain null. No spot changes, independent monitoring settings unchanged, no external action.
