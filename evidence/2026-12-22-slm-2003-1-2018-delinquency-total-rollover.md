# SLM 2003-1 — July 2018 delinquency total-row rollover

Reviewed December 22, 2026 (Central); historical discovery, not a new issuer event. Parent c01a3718f5f51d72c9d8a8da2d734861d419cfef. Extends [January 2018 percentage reconciliation](2026-12-22-slm-2003-1-2018-delinquency-share-vintage.md); distinct cutoff and row error, not additive exposure. CIK 1321778, Class A-5C Reset Rate Notes, CUSIP 78442GFM3 per prior crosswalk.

## Source and date lineage

- [June 5, 2018 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118027340/form8k.htm), Item 8.01, accession 0001140361-18-027340; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118027340/ex99_1.htm), Annex A-1, A-2 composition, A-4 delinquency, A-6 payment status, A-8 geography. Statistical cutoff April 30, 2018; reported preliminary memorandum furnishing June 5.
- [September 5, 2018 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118037814/form8k.htm), Item 8.01, accession 0001140361-18-037814; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118037814/ex99_1.htm), Annex A-1, A-2, A-4, A-6, A-8. Statistical cutoff July 31, 2018; reported preliminary memorandum furnishing September 5. Separate exhibit retrieval and cross-document totals independently checked; separate search rendering confirms July total row. No independent loan tape or external mirror recovered. Accession index pages inaccessible; exact acceptance timestamp, first availability, actual QIB receipt and final remarketing settlement unverified.

## Original versus inferred

| Cutoff | Composition USD | Composition segments | Delinquency printed total USD | Delinquency printed segments | Sum of delinquency detail USD | Sum of detail segments |
|---|---:|---:|---:|---:|---:|---:|
| 2018-04-30 | 532209342 | 23664 | 532209342 | 23664 | 532209342 | 23664 |
| 2018-07-31 | 515889824 | 22887 | 532209342 | 23664 | 515889825 | 22887 |

July delinquency grand total repeats BOTH April totals exactly: $16,319,518 and 777 segments above July composition (3.16% of July composition dollars). July payment-status and geography grand totals agree with July composition; benchmark components sum exactly. All eight July detail percentages agree at displayed precision with July composition, not the printed total; the 0–30-day balance divided by the printed total is 88.4%, versus printed 91.2% and 91.2298% using July composition. July detail dollars differ from July composition by $1, consistent with rounding; share sum 99.9% within rounding. Thus the inferred July delinquency total is $515,889,824 and 22,887 segments, supported by internal and prior-quarter cross-checks. Stale total-row hypothesis is strongly supported, not proof of production lineage, intent or actual asset balance. January stale share and July stale totals are distinct representations of one trust, not additive losses. Prior December 2018 exhibit (see linked record) is a later cutoff, not an amendment to July. No issuer correction recovered.

April designated accrued interest $2,333,809; July $2,342,329 (Annex A-1); increase $8,520 while pool declines. Not actual cash or proof of capitalization authority/performance. Segments are not unique loans or borrowers (composition borrower counts 13,539 and 13,087). Greater-than-210-day balance share rises from 1.6660% to 2.2270% across these snapshots; not a matched transition or default probability.

## Deterministic reproduction

Rows in ascending delinquency buckets (0–30, 31–60, 61–90, 91–120, 121–150, 151–180, 181–210, >210). USD integers; n segments; p tenths of a percentage point. Original printed totals retained separately.
```js
const A={"usd":[486772990,10441544,7259802,5411269,6564673,3020779,3871527,8866758],"n":[22370,357,207,170,157,82,83,238],"p":[915,20,14,10,12,6,7,17],"pool":532209342,"count":23664};
const J={"usd":[470645090,14664937,7174953,3368732,1667533,3701140,3178390,11489050],"n":[21539,456,227,123,69,98,94,281],"p":[912,28,14,7,3,7,6,22],"pool":515889824,"count":22887,"printedTotal":532209342,"printedCount":23664};
const sum=a=>a.reduce((x,y)=>x+y,0);
const checks=[sum(A.usd)===A.pool,sum(A.n)===A.count,sum(J.usd)-J.pool===1,sum(J.n)===J.count,A.pool===J.printedTotal,A.count===J.printedCount,J.printedTotal-J.pool===16319518,J.printedCount-J.count===777,A.usd.every((x,i)=>Math.round(1000*x/A.pool)===A.p[i]),J.usd.every((x,i)=>Math.round(1000*x/J.pool)===J.p[i]),Math.round(1000*J.usd[0]/J.printedTotal)===884,sum(J.p)===999,69993097+462216245===A.pool,67786610+448103214===J.pool];
if(!checks.every(Boolean))throw Error("arithmetic");
```
14 assertions executed and passed.

## Evidence gates

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating: preserve dated entitlement and input, authorized servicing/classification, trust ownership, guarantee/reinsurance, administrator representation, remarketing agent and QIB delivery, pricing and settlement, recourse and correction separately. Distinguish θ uncertainty, γ allocation and operative legal constraints. Total-mix materiality: a 3.16% difference in displayed collateral total may affect interpretation of delinquency, coverage and waterfall inputs; other consistent tables may mitigate the discrepancy. Need final memorandum, actual recipient delivery, source tape, version control, note balance/terms and correction record before linking to realized pricing, payment, injury or remedy. No finding of scienter, purchase/sale, reliance, loss causation, fraud or breach. SEC disclosure competence distinct from ED FFEL oversight; no external action.

Coverage: README, major answers including correction ledger, spot JSON/HTML, recursive evidence inventory, relevant previous record and recent commits inspected. Targeted indexed searches across court/DOJ, FSA/ED, SEC, GAO/OIG, advocacy and six state AG subjects; not complete direct docket/issuer coverage. Havens GovInfo latest visible November 18 order, December 22 reporting on SAVE and Sweet overlaps earlier records. FSA index December 22 FAFSA update and December 21 CIO routing already recorded. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) confirm Dec 21 observation 5.02%, Dec 22 publication FRED 15:16 CST. Separate Treasury Dec 22 daily 5.02% corroborated by [secondary dated curve](https://arcane.markets/markets/rates), no new spot input. [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked; workbook inaccessible, numeric observation/date/release remain null. No spot/application changes, no full application suite run, no source-byte fingerprints, no independent task changes.
