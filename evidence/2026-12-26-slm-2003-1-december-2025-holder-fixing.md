# SLM 2003-1 — December 2025 holder fixing and reporting dates

Reviewed December 26, 2026; base 48a3f04d1155a297eb62f4608df8f8ab7d060b2c. Historical source recovery, not a new December 2026 transaction. Extends [June 2026 holder fixing](2026-12-15-slm-2003-1-holder-fixing-vintage.md) and [December 2026 fixing](2026-12-24-slm-2003-1-december-fixing-vintage.md). No prior values overwritten.

- [Dodge & Cox Global Bond Fund N-PORT](https://www.sec.gov/Archives/edgar/data/29440/000119312526080192/xslFormNPORT-P_X01/primary_doc.xml), accession 0001193125-26-080192, series S000045260, A.2–3 and C.1–9 keyed by CUSIPs below. Measurement 2025-12-31. [Filing index](https://www.sec.gov/Archives/edgar/data/29440/000119312526080192/0001193125-26-080192-index.html) reports filing 2026-02-27, accepted 11:04:59 that day (displayed time; timezone not printed). Rendered rows verified; direct raw XML retrieval failed. First public availability and source-byte fingerprints unknown.
- [N-CSR](https://www.sec.gov/Archives/edgar/data/29440/000002944026000002/8de7a3fff0d1081.htm), accession 0000029440-26-000002, Global Bond Fund portfolio under 90-day average SOFR, same measurement. [Index](https://www.sec.gov/Archives/edgar/data/29440/000002944026000002/0000029440-26-000002-index.htm) reports filing and effectiveness 2026-03-05, accepted 2026-03-04 19:01:19 (displayed time). Acceptance and filing dates differ; neither is the observation date or verified first availability. Same holder and positions, not additional exposure.

| CUSIP / class | N-PORT principal USD | N-PORT fair value USD | Coupon % | N-CSR principal USD | N-CSR value USD |
|---|---:|---:|---:|---:|---:|
| 78442GFK7 / A-5A | 1156753.83 | 1100654.62 | 4.50412 | 1156754 | 1100655 |
| 78442GFL5 / A-5B | 415103.05 | 400187.82 | 4.84412 | 415103 | 400188 |

Both N-PORT rows report floating, long, ABS-other, level 2, not in default, not in interest arrears or legally deferred, not paid in kind, maturity 2032-12-15. These are holder representations. All four whole-dollar N-CSR values round from the N-PORT values; coupons 4.504% and 4.844% also round. December total par $1,571,856.88, fair value $1,500,842.44, difference $71,014.44 (valuation-to-par difference, not realized loss, damages or collateral shortfall). Do not add the reports or subsequent measurement dates.

## Benchmark reconstruction

[ALFRED release 483](https://alfred.stlouisfed.org/release?rd=2025-12-11&rid=483), observation and release 2025-12-11, SOFR90DAYAVG 4.13251%; [FRED historical table](https://fred.stlouisfed.org/data/SOFR90DAYAVG) agrees (same underlying NY Fed measure). December 11 is two weekdays before Monday December 15, consistent with original quarterly determination convention subject to operative calendar. Original terms [A-5A](https://www.sec.gov/Archives/edgar/data/1321778/000110465905029659/a05-11377_1ex99d1.htm), [A-5B](https://www.sec.gov/Archives/edgar/data/1321778/000119312507202799/dex991.htm) and [June 20 2023 benchmark notice](https://images.navient.com/Investors/debtasset/Benchmark-Replacement-Legacy.pdf) were recovered in earlier evidence (not newly reverified here). The exact reported coupons minus 26.161 bp tenor adjustment and 11/45 bp legacy margins both equal 4.13251%; independent benchmark supports the earlier contractual reconstruction in a distinct year-end vintage. No authorized trustee fixing, trade, actual distribution or A-5C reset outcome recovered.

Reproduce in cents and 0.00001 percentage-point units:
```js
const rows=[[115675383,110065462,450412,1156754,1100655],[41510305,40018782,484412,415103,400188]];
const p=rows.reduce((s,x)=>s+x[0],0),v=rows.reduce((s,x)=>s+x[1],0);
const checks=[450412-11000-26161===413251,484412-45000-26161===413251,484412-450412===34000,...rows.flatMap(x=>[Math.round(x[0]/100)===x[3],Math.round(x[1]/100)===x[4]]),p===157185688,v===150084244,p-v===7101444];
if(!checks.every(Boolean))throw Error("fixture");
```
Ten deterministic assertions executed. HPK–GER, HM87/JM76, GH83 Î_N, rights-first Delta Bingo and Round 7: dated public knowledge is distinct from measurement, lawful borrower entitlement and actual settlement; no backdating, no borrower capitalization, market execution, facility spread, or scienter inference. Next gate: trustee fixing notice and custody/distribution ledger, final A-5C tender/hold/call settlement, corrective dissemination. Delaware trust and SEC fund-reporting competence distinct.

## Checkpoint coverage

README, major-answers corrections, recent twelve commits, targeted evidence search, both spot files inspected; directory fetch failed. FSA SAVE FAQ and production Aidvantage indexed FAQ recovered, direct expanded Aidvantage rendering navigation only. ED September 29 indexed release and FSA confirm Dec 31 cutoff and June 30 2028 duration; Aidvantage index preserves 23:59 ET, processing prerequisite, typical 15 business days, volume delay, and December 31 support closing at 17:00 ET. No additional extension or cure verified. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 15:16 CST update, next release Dec 28; [Treasury](https://home.treasury.gov/) Dec 24 5.04%, separate release. [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked; workbook inaccessible, primary values/dates null. Targeted federal docket, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and six-state queries incomplete; no fresh operative development verified. No spot or application changes, no private data or independent task changes.
