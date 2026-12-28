# SLM 2003-1 — 2013 delinquency tail and denominator controls

Reviewed December 27, 2026 (Central); historical recovery, not a new delinquency event, rating action or corrective filing. Parent a70589de2e96988275890f6be4dfa5811c0d33e9. Extends [January 2013 guarantor control](2026-12-24-slm-2003-1-2013-guarantor-control-concentration.md) and [2015 repayment mix](2026-12-20-slm-2003-1-2015-repayment-mix-capitalization.md); do not count their observations again.

## Source vintages

- SEC CIK 1321778, [March 5, 2013 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-8k20031.htm), accession 0000914121-13-000174, Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000174/sl20130305-ex99_20031.htm), Annex A-1/2, delinquency and repayment-option tables and accompanying narrative. Measurement January 31, 2013; stated furnishing March 5.
- [December 4, 2013 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000800/sl20131204-8k_20031.htm), accession 0000914121-13-000800, Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412113000800/sl20131204-ex99_1.htm), corresponding Annex A tables. Measurement October 31; stated furnishing December 4.
- Separate cover filings corroborate the furnishing dates; separate searches reproduced the exhibit rows. These are distinct reporting vintages, not independent audits of collateral. No original bytes, acceptance timestamps, exact first availability, investor receipt, actual remarketing performance or independent loan-level records recovered. Class A-5C CUSIP 78442GFM3 per later Fitch crosswalk in the January guarantor record, not a measure of class exposure or proof of a 2013 sale.

## Original delinquency rows (USD and reported loan segments)

| Days past due | Jan USD | Jan segments | Oct USD | Oct segments |
|---|---:|---:|---:|---:|
| 0–30 | 775391087 | 40108 | 733808204 | 37648 |
| 31–60 | 42508762 | 1561 | 33819717 | 1202 |
| 61–90 | 20058637 | 714 | 16519664 | 542 |
| 91–120 | 11606858 | 401 | 14567134 | 440 |
| 121–150 | 8427954 | 318 | 8286071 | 294 |
| 151–180 | 6105171 | 238 | 7424867 | 237 |
| 181–210 | 5142555 | 170 | 4870431 | 191 |
| >210 | 16510420 | 579 | 17591851 | 570 |
| Printed total | 885751443 | 44089 | 836887939 | 41124 |

January dollars sum to printed total plus $1; October exactly; counts both reconcile. Benign displayed-dollar rounding comparator. Pool decreases $48,863,504 while >210-day balance rises $1,081,431 and reported segments fall 9. Tail balance share 1.86400% to 2.10206% (+23.8054 bp); segment share 1.31325% to 1.38605% (+7.27992 bp); mean balance per tail segment $28,515 to $30,863 (rounded). These are composition stocks, not matched loan transitions or a default rate. Runoff, aging, mix, accruals and reporting changes remain alternative explanations. Original selection criterion of no more than 210 days delinquent does not establish an ongoing covenant breached by these later observations.

Other repayment options: $498,332,914 to $494,032,949 (56.2610% to 59.0322% of pool), not separate IDR data. Interest-only component $74,576,850 to $59,325,663, nested within other options. Do not add these populations. Designated accrued interest for capitalization $3,857,502 and $3,676,902 respectively, not verified capitalization events, realized losses or actual cash. No identified borrower or loan-level authorization.

## Reproduction

```js
const p=[885751443,836887939],n=[44089,41124];
const b=[[775391087,42508762,20058637,11606858,8427954,6105171,5142555,16510420],[733808204,33819717,16519664,14567134,8286071,7424867,4870431,17591851]];
const c=[[40108,1561,714,401,318,238,170,579],[37648,1202,542,440,294,237,191,570]];
const s=x=>x.reduce((t,v)=>t+v,0);
const checks=[s(b[0])-p[0]===1,s(b[1])-p[1]===0,s(c[0])===n[0],s(c[1])===n[1],p[1]-p[0]===-48863504,b[1][7]-b[0][7]===1081431,c[1][7]-c[0][7]===-9,Math.round((b[1][7]/p[1]-b[0][7]/p[0])*1e6)===2381,Math.round(b[0][7]/c[0][7])===28515,Math.round(b[1][7]/c[1][7])===30863,498332914+387418529===p[0],494032949+342854990===p[1]];
if(!checks.every(Boolean))throw Error("fixture");
```

Twelve assertions executed; main head, path absence and spot parity checked before write. No application changes or full regression suite run.

## Accountability gate

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4: population shrinkage does not establish improvement in the residual tail; neither establishes an agency violation. GH83/Î_N: distinguish accrued, designated, authorized, posted and paid interest. Rights-first Delta Bingo and Round 7 ATM/no-backdating: preserve the dated entitlement, notice, servicing decision, matched segment transition, actual guarantee claim/cure, trustee allocation, beneficiary and corrective payment, then security-specific representation. Need dated matched segment tape, status and capitalization authority, guarantor claim/receipt and trustee distribution records, correction and remarketing dissemination. No actual loss, standing, scienter, reliance or purchase/sale inferred; no Basel weight assigned. SEC disclosure review, ED/FSA FFEL oversight and trust contract recourse distinct. No external enforcement action.

## Current coverage

README, protocol/correction ledger, recent commits, evidence inventory and both spot files inspected. Targeted federal court, ED/FSA, DOJ, oversight, SEC, advocacy and Kansas/Missouri/Nebraska/Arkansas/Iowa/South Carolina searches did not verify a new urgent operative event; coverage incomplete. [Aidvantage production center](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed instructions and [FSA IDR FAQ](https://studentaid.gov/articles/faqs-idr-plan/) and [CRI](https://cri.studentaid.gov/content/autodebit) reconfirm December 31 23:59 ET cutoff, 100 bp total through June 30 2028; no delayed-processing cure verified. Direct expanded production FAQ and ED announcement retrieval incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) December 22 observation 5.02%, December 23 release/update, next December 28; [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked, workbook inaccessible, no primary numeric vintage recovered. Treasury CMT10 December 24 5.04% separately checked, unchanged. No spot update, no substitution or forward-fill. Independent tasks untouched.
