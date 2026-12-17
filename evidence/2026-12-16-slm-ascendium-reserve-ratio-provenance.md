# SLM 2003-4 / 2003-1 — guarantor reserve ratio source reconciliation

Reviewed 2026-12-16; historical recovery, not a newly issued reserve report, correction, payment or remarketing outcome. Parent 1622fd8839952843e4b96d1eb819a318e029d396. Extends [GAFR compensation reconciliation](2026-12-07-ecmc-gafr-compensation-reconciliation.md) and [historical remarketing performance](2026-12-13-slm-2003-1-historical-remarketing-performance.md). No earlier record replaced.

## Original regulator and issuer records

- [FSA FY18 reserve report](https://fsapartners.ed.gov/sites/default/files/attachments/2019-08/FY14FY15FY16FY17FY18ReserveRatioPublicReport.pdf), p.1, GA 755 Wisconsin; source as of 2018-09-30. [FY19 report](https://fsapartners.ed.gov/sites/default/files/attachments/2020-09/FY15-16-17-18-19ReserveRatio.pdf), p.1, GA 755 Ascendium; source as of 2019-09-30. [FY20 report](https://fsapartners.ed.gov/sites/default/files/2021-11/FY16-17-18-19-20ReserveRatio.pdf), p.1, same code; [FSA publication index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications) dates this release November 5, 2021. All three page images inspected. Exact publication days of FY18/FY19 and first availability of all three unrecovered; URL directories alone do not establish release dates. FY18 report footnotes distinguish FY2014 formula including AR-56 from FY2015–18 formula using AR-26 alone; all three use original principal outstanding (AR-1 through AR-12).
- [2003-4 8-K](https://www.sec.gov/Archives/edgar/data/1321767/000091412121005939/sl56606711-8k_20034.htm), accession 0000914121-21-005939, Item 8.01, signed and memorandum furnished September 2, 2021, for A-5A/A-5D/A-5E; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321767/000091412121005939/sl56606711-ex99_1.htm), Annex A-12 and Significant Guarantor Information, Reserve Ratio. Pool cutoff July 31, 2021.
- [2003-1 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121007579/sl56606710-8k_20031.htm), accession 0000914121-21-007579, Item 8.01, signed and memorandum furnished December 3, 2021, A-5C; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412121007579/sl56606710-ex99_1.htm), A-1, A-12, A-14. Header and 8-K specify October 31, 2021; A-1 body instead specifies July 31. Preserve both; October is the better-supported intended cutoff but actual extract date unknown. Exact EDGAR acceptance and investor receipt dates unrecovered for both trusts.
- [North Texas HEA 2023-1 offering memorandum](https://www.nthea.com/investors/2023-1/2023-1%20Offering%20Memorandum.pdf#page=84), guarantor Reserve Ratio section, corroborates alternative displayed figures (parsed text only; image check pending). Not independent audit of Ascendium's calculation.

| FY | FSA FY19 report | FSA FY20 report | 2003-4 September 2021 quoted ED | 2003-1 December 2021 quoted ED | Guarantor's stated alternative in both exhibits |
|---|---:|---:|---:|---:|---:|
| 2018 | 1.148% | 1.15% | 1.480% | 1.480% | 2.21% |
| 2019 | 0.486% | 0.49% | 4.9% | 0.49% | 0.64% |
| 2020 | — (outside scope) | 0.59% | — | — | — |

FY18 report independently prints 1.148% under Wisconsin/code 755. The September 2003-4 2019 quote is ten times the rounded ED value and differs by 441.4 bp from the more precise official FY19 report. The December 2003-1 quote agrees at its displayed precision. This is evidence of a cross-issuer disclosure difference, likely a decimal-place error, not proof of a formal correction to 2003-4. The 2018 quoted ED value remains discrepant in both exhibits (+33.2 bp vs both FY18/FY19 originals). Keep the guarantor's alternative separate: it explicitly contests the ED methodology and uses a portfolio including former USAF/NELA for FY19, with stated exclusions including Arkansas and Kansas transfers. The 2023-1 document reports 2020 alternative 0.96%, vs official 0.59%; FY19 0.64% and official rounded 0.49%; and FY2018 official 1.15%. These are later cross-document corroborations, not proof of original input delivery, statutory compliance or a formal correction.

## Link to instruments; limits

2003-4 Annex A-12 reports Great Lakes Higher Education Corporation row 10,010 segments, $222,196,125 of $379,141,048 pool, printed 58.6%. 2003-1 A-12 reports same legacy label 7,010 segments, $203,232,533 of $366,753,412, printed 55.4%; separately USAF row 1 segment, -$543, marked with a positive-small-percentage footnote. Preserve signed amount; no actual correction established. Significant guarantor prose identifies Ascendium formerly Great Lakes Higher Education Guaranty Corporation and separately identifies former USAF/NELA. Do not combine the legacy labels with GA code 755 absent actual agreement and transfer mapping. Both exhibits state the guarantor information was not independently audited/verified by the listed transaction parties. Pool ratios are collateral concentration measures, not guarantor reserve ratios or tranche loss. [Fitch 2003-1](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409) independently maps A-5C 144A CUSIP 78442GFM3 (later rating vintage, not proof of 2021 trade); 2003-4 class CUSIPs not recovered in this run.

FSA report calculates AR-26 / original principal outstanding. Statutory reserve, operating funds, federal reinsurance and trust credit support are different objects. [FSA index](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/publications) expressly states FY21–25 ratios not published because of waivers; no extrapolation of historical values to current reserve adequacy or actual collection authorization. No inference of loss, liability, fraud, scienter, reliance or purchase/sale; date and denominator discrepancies matter to total-mix assessment, but actual contemporary distribution and correction records remain missing.

## Reproduction

Integer units 0.001 percentage point unless ratio calculation:
```js
const checks=[4900-486===4414,4900-490===4410,1480-1148===332,
Math.round(486/10)===49,Math.round(1148/10)===115,640-486===154,
960-590===370,Math.round(222196125/379141048*1000)===586,
Math.round(203232533/366753412*1000)===554];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Nine assertions executed and passed. 4414 thousandths of a percentage point = 441.4 bp. No dollar loss calculation. Original byte hashes unrecovered.

HPK–GER / HM87 / JM76: distinguish source measurement, actor's representation, memorandum delivery, contemporaneous authority and actual payments. GH83/Î_N: pool includes interest to be capitalized, not proof of actual capitalization. Rights-first Delta Bingo and Round 7: no retroactive assignment or strike authorization. Next gate: original guarantor calculation workpapers (AR-26, AR-56, original principal, portfolio exclusions), ED methodology letter, executed guarantee/transfer agreements, original 2003-4 correction and dissemination if any, 2003-1 dated extract and actual settlement, beneficiary payment/refund. ED/FSA financial-partner oversight and SEC disclosure review distinct; no automatic external action.

Coverage: README, major-answers correction ledger, evidence inventory, related evidence, recent commits and spot files reviewed. FRED DGS10 independently rechecked December 15 observation 4.84%, displayed December 16 15:16 CST; NY Fed ACM landing and workbook separately attempted, primary numerical file unrecovered. No spot changes. Supreme Court orders index through December 16; Havens November 18 opinion and docket reproduction checked; ED/FSA, OIG, DOJ, issuer/SEC, advocacy and combined six-state searches did not verify new urgent development. Live dockets, separate state sources, OIG December 15 report body and SEC filing indexes incomplete. No personal records or task changes.
