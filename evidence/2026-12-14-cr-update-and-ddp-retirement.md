# CR comparator update and H.15 acquisition continuity

Reviewed 2026-12-14; inspected main at 22c7f6d8e7ba7058eb14ddff7fc1c6fb65a4c111. Extends [Dec 11 model boundaries](2026-12-11-term-premium-model-and-release-boundaries.md). New observation release and historical infrastructure announcement, not an entitlement, facility spread or evidence of borrower loss.

## Original published values (percentage points)

[SF Fed Treasury Yield Premiums](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/), Decomposition of Treasury Yields, 10-year rows, page marked updated December 14, 2026:

| Observation | Zero-coupon yield | Expected overnight rate | CR premium including residual |
|---|---:|---:|---:|
| 2026-12-09 | 4.96 | 3.70 | 1.26 |
| 2026-12-11 | 4.92 | 3.68 | 1.24 |

The Dec 9 row agrees with the earlier Dec 11 evidence record. Independently recalculated changes in displayed values: -4 bp yield, -2 bp expected rate and -2 bp residual-inclusive premium. This is arithmetic, not independent replication of the model. The [alternate indexed page](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/?trk=article-ssr-frontend-pulse_little-text-block) reproduces the updated numbers; an earlier rendered version still showed Dec 11 update with Dec 9 observation. Figure 2 CSV did not resolve. Exact first availability and underlying precision unknown. No causal attribution to student debt or FOMC.

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10) still displayed Dec 10 4.93%, Dec 11 15:16 CST update; [Board H.15](https://www.federalreserve.gov/releases/h15/) Dec 11 release agrees and announces daily posting at 4:15 PM. Dec 14 release not yet recovered at review. [Kim–Wright FRED](https://fred.stlouisfed.org/series/THREEFYTP10) remains Dec 4 0.9048%, update Dec 9 14:03 CST. [Board table](https://www.federalreserve.gov/data/yield-curve-tables/feds200533_1.html), 04-12-2026 row, agrees to displayed precision. [NY Fed ACM page](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) attempted separately; numerical rows not recovered. ACM remains null. Treasury CMT10 prior accepted observation remains Dec 11, 4.88%, not newly verified on this run. No spot replacement: CR remains a comparator as in the preceding evidence record; not the ACM or DGS10 input.

## Acquisition control: DDP retirement (historical discovery)

[Board DDP partnership, November 12 announcement](https://www.federalreserve.gov/data/data-download-fred-information.htm), [retirement FAQ](https://www.federalreserve.gov/data/ddp-retirement-frequently-asked-questions.htm), and [H.15 release feed, November 12 item](https://www.federalreserve.gov/feeds/H15.html) agree:

- November 12, 2026: custom Build Your Package feature removed.
- March 31, 2027: preformatted packages and legacy bookmarked URLs scheduled to cease working.
- July 1, 2027: DDP page removal planned.

The two 2027 milestones are 92 calendar days apart; do not use July as the endpoint continuity deadline. Statistical-release XML and FRED remain designated channels; the H.15 landing page provides its XML link. For future ingestion preserve original release timestamp, series identifier, units, observation date, retrieval date, vintage and source bytes when recoverable; verify dual-channel parity and missing values before retiring legacy routes. No new ingestion code, authentication or API use performed. This announcement predates review; no claim of newly announced deadline or present loss of H.15 access.

## Reproduction

```js
const checks=[368+124===492,370+126===496,492-496===-4,368-370===-2,124-126===-2,(Date.parse("2027-07-01")-Date.parse("2027-03-31"))/86400000===92];
if(!checks.every(Boolean))throw Error("check failed");
```

Six assertions passed in review. HM87/JM76 and Round 7: model identity and availability are separate state variables; no backdating or theta stripping from a proxy. No CUSIP or borrower entitlement attaches to this macro observation, and no operational gamma allocation or GH83 capitalization inference follows.

Coverage: README, major-answers correction ledger, spot.json and spot.html, evidence directory (180 entries) and recent commit history inspected. Targeted public searches for Havens, SAVE, FSA, DOJ, oversight, SEC, advocacy and six-state institutional records yielded no additional verified urgent development. Supreme Court Dec 14 order PDF inaccessible this run; complete appellate, cert, state and other docket coverage not established. No verified Dec 11 A-6C auction outcome. No independent tasks, spot files or previous claims changed. No external action.