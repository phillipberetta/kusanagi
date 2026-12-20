# SLM 2003-1 — 2016 cutoff qualification and loan-type comparator

Reviewed 2026-12-20; historical discovery and repository correction, not a new issuer correction. Parent 3d8f85e28164fdcdd3d66015d4a4b4e673420874. CIK 1321778, Class A-5C reset-rate notes, CUSIP 78442GFM3 (instrument crosswalk: [Fitch](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), as in prior record). 

## Primary sources and cross-document checks

- July 31, 2016 cutoff: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412116001443/sl35826169-8k_20031.htm), report/signature and stated furnishing September 2, 2016, Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412116001443/sl35826169-ex99_1.htm), Annex A pp. A-1/A-2/A-10, accession 0000914121-16-001443. Heading and statistical-date prose both July 31.
- October 31, 2016 cutoff: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412116001710/sl20161205-8k_20031.htm), report/signature and stated furnishing December 5, 2016, Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412116001710/sl20161205-ex99_1.htm), Annex A pp. A-1/A-2/A-10, accession 0000914121-16-001710. Heading and prose both October 31.
- Purported December 31, 2016 cutoff: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412117000345/sl20170301-8k_20031.htm), report/signature and stated furnishing March 3, 2017, Item 8.01 and exhibit index; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412117000345/sl20170301-ex99_1.htm), accession 0000914121-17-000345, Annex A pp. A-1/A-2/A-10. Heading and 8-K say December 31, but Annex A opening statistical-date sentence specifies July 31, 2016. Both original dates retained: 153-day disagreement. Prior July and October separately filed exhibits provide independent contemporaneous control records; SEC search and direct open agree on the March exhibit text. Independent mirror not recovered; actual source tape, exact EDGAR acceptance, first availability and QIB receipt not recovered.

| Stated cutoff (heading) | Pool USD | Segments | Borrowers | Accrued interest designated for capitalization USD | Subsidized USD / printed share | Unsubsidized USD / printed share |
|---|---:|---:|---:|---:|---:|---:|
| 2016-07-31 | 649856706 | 30159 | 17406 | 2504606 | 288983884 / 44.5% | 360872822 / 55.5% |
| 2016-10-31 | 631591674 | 29144 | 16790 | 2425809 | 280365636 / 44.4% | 351226038 / 55.6% |
| 2016-12-31 (disputed prose) | 619620585 | 28499 | 16404 | 2213042 | 274843508 / 44.5% | 344777077 / 55.6% |

All loan-type dollar sums reconcile exactly. The March exhibit pool differs by $30,236,121, 1,660 segments and $291,564 designated accrued interest from the actual July exhibit; it also differs by $11,971,089 from October. These are differences between reported stocks, not cash flows or losses. This supports an inference of stale July prose, not proof of the December measurement date. March subsidized share recomputes to 44.3567426%, or 44.4% at the displayed precision, vs original 44.5%; printed components sum to 100.1%. July and October shares round correctly. July's 44.5% recurs in March; coincidence, manual entry or copy-forward remain alternatives. No issuer correction established.

## Correction lineage

The [previous IDR record](2026-12-20-slm-2003-1-2017-idr-and-furnishing-vintages.md), at 3d8f85e28164fdcdd3d66015d4a4b4e673420874, treated December 2016 as an unqualified cutoff. Qualify that row and all its date-dependent comparisons: date is represented by heading/8-K, conflicting July prose; exact measurement date null pending tape. The December row's reported balance, categories and absence of separate IDR row remain as transcribed; do not set IDR to zero. April–October 2017 arithmetic and December 2017 furnishing inversion unaffected. Do not use December 2016 values as a verified contemporaneous input, or add the difference across vintages to other overlapping discrepancies.

## Reproduction

Tuple order: pool, segments, borrowers, accrued interest designation, subsidized dollars, unsubsidized dollars, printed share in tenths of a percent (subsidized, unsubsidized).
```js
const a=[[649856706,30159,17406,2504606,288983884,360872822,445,555],[631591674,29144,16790,2425809,280365636,351226038,444,556],[619620585,28499,16404,2213042,274843508,344777077,445,556]];
const day=(x,y)=>(Date.parse(y)-Date.parse(x))/86400000;
const checks=[day("2016-07-31","2016-12-31")===153,a.every(r=>r[4]+r[5]===r[0]),a[0][0]-a[2][0]===30236121,a[1][0]-a[2][0]===11971089,a[0][1]-a[2][1]===1660,a[0][3]-a[2][3]===291564,a.map(r=>Math.round(1000*r[4]/r[0])-r[6]).join()==="0,0,-1",a.every(r=>Math.round(1000*r[5]/r[0])===r[7]),a[2][6]+a[2][7]===1001];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Nine assertions executed and passed; full app suite not run; source bytes not hashed. 

## Accountability gates

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating unchanged. Require actual dated servicer export, cutoff metadata, capitalization posting and instruction, eligible lender/guaranty agreements, trustee/administrator reconciliation and final memorandum plus distribution and correction history. Classification and timing inform materiality and the total mix, not standing, scienter, purchase/sale, reliance, loss causation or actual borrower loss. SEC disclosure competence distinct from ED FFEL oversight and Delaware contractual recourse. No market spread or Treasury incidence computed.

## Coverage

README, major-answers including correction ledger, evidence inventory and recent eight commits, both spot files inspected. Targeted Supreme Court, Havens, professional-degree, SEC, FSA, DOJ, advocacy, OIG/GAO and six-state searches did not verify additional urgent developments; direct live appellate, Missouri §1082 and December 18 reply access and full state/issuer coverage incomplete. [26A734](https://www.supremecourt.gov/docket/docketfiles/html/public/26a734.html) remains at December 18 application with no new grant; [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) checked. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) still December 17 4.99% / December 18 release; FRED next release December 21. [ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; observation, vintage and availability remain null. No spot input changed. Independent tasks untouched.
