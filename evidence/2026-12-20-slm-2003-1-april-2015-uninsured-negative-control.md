# SLM 2003-1 — April 2015 uninsured negative control and capitalization perimeter

Reviewed 2026-12-20; historical recovery, not a new transaction. Parent 18e38d4750db118804317cce7143f0e478dbf98b. Supplements [uninsured recourse vintages](2026-12-20-slm-2003-1-uninsured-recourse-vintages.md), specifically its explicitly unrecovered April row. Class A-5C, CUSIP 78442GFM3, is the remarketing context; pool values are not the class balance.

## Primary and corroborating sources

- [SEC Form 8-K, accession 0000914121-15-000278, Item 8.01](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000278/sl332762501-8k_20031.htm): report and stated furnishing date June 3, 2015; collateral cutoff April 30, 2015; Navient Solutions, Inc. as administrator furnished preliminary memorandum to remarketing agents for QIB distribution. Actual recipient delivery, first public availability and exact EDGAR acceptance timestamp unknown (filing index inaccessible).
- [Original Exhibit 99.1, Annex A](https://www.sec.gov/Archives/edgar/data/1321778/000091412115000278/sl332762501-3x99_1.htm), A-1/2 composition, A-6/7 status and narrative, A-12 guarantor table. [Separately hosted filing reproduction](https://getfilings.com/sec-filings/150603/SLM-Student-Loan-Trust-2003-1_8-K/sl332762501-3x99_1.htm) agrees on those values and the 17 named guarantor rows; independent hosting is not independent verification of the collateral tape. Both recovered December 20. Original source bytes/hash not recovered.
- January, July, October sources and September 15 optional purchase amendment as located in the linked preceding record; not reinterpreted as actual transfers.

## Recovered control

| Cutoff | Pool USD | Printed segment count | Printed uninsured balance USD | Printed uninsured segment count |
|---|---:|---:|---:|---:|
| 2015-01-31 | 754278982 | 36358 | 15117 | 1 |
| 2015-04-30 | 738735467 | 35304 | null (no row) | null (no row) |
| 2015-07-31 | 720465138 | 34280 | 17068 | 1 |
| 2015-10-31 | 703234795 | 33297 | null (no row) | null (no row) |

April's 17 named guarantor rows total $738,735,465, just $2 below the printed total; segment counts reconcile exactly. The $2 residual is within displayed-dollar rounding tolerance, not a recovered uninsured amount. April omission precedes the September amendment, and the category reappears in July. This negative control weakens any explanation treating the October omission as evidence of exercise of the new discretionary purchase authority. It does not rule out an actual purchase, cure or repayment in any period; different segments, reclassification and disclosure variation remain possible. No same-loan continuity. Preserve absent values as null; no correction by issuer or actual guarantee-status or cash ledger recovered. This supplements rather than overwrites the prior unknown April row.

April composition gives accrued interest designated for capitalization $3,085,970 (0.418% of reported pool); subtracting it yields $735,649,497 by arithmetic, not independently measured outstanding principal. No actual lawful capitalization or posting established. ECMC $26,662,457 (3.6%) and USA Funds $358,077,634 (48.5%) are reported collateral classifications, not reserve amounts, claim payments, or current exposures. The A-14 USA Funds narrative separately describes September 30, 2014 institution-wide guarantees and reserves, not the April trust pool; no allocation of those reserves inferred. The A-6 status table sums exactly, and A-7 deferment prose agrees with the $55,514,591 table amount. This is a negative control for the separate July $270 discrepancy, not its correction.

## Deterministic checks

JS below uses printed rows in order (ASA, College Assist, ECMC, Great Lakes, ISAC, KHEAA, LOSFA, Michigan, Montana, NJ, NY, NELA, Oklahoma, PHEAA, Tennessee, Texas, USAF); status in printed order. Twelve assertions passed before commit.

```js
const a=[31945432,2068720,26662457,27709090,28705734,3042587,8848845,15860697,103858,7017993,38712529,24186809,19208158,72510930,11046276,63027716,358077634],c=[2329,113,1080,1227,1626,166,521,784,8,357,1895,1376,1061,3515,620,3164,15462],s=[55514591,80345712,35687477,27796007,28584584,510807096];
const sum=x=>x.reduce((a,b)=>a+b,0),p=738735467,u=null;
const checks=[sum(a)===p-2,sum(c)===35304,sum(s)===p,98835673+639899794===p,p-3085970===735649497,Math.round(a[16]/p*1000)===485,Math.round(a[2]/p*1000)===36,u===null,754278982-p===15543515,p-720465138===18270329,Math.round(27083555/55514591*1000)===488,Math.round(3085970/p*100000)===418];
if(!checks.every(Boolean))throw Error("fixture");
```

## Accountability and coverage

HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating retained. Keep lawful entitlement, market claims and operational payments distinct; θ uncertainty, γ allocation and operative law are not interchangeable. Next gate: original dated guarantee status and claim/rejection/reinstatement records, notices and applicable purchase authority, actual trustee deposit/transfer and capitalization postings, borrower and security-level remedy allocation. The original selection criterion and later classification are distinct. SEC disclosure, ED/FSA FFEL oversight, New York servicing contract and Delaware trust competence separate. Quantitatively small reported uninsured balances and disclosed categories are contrary evidence to concealment; neither actual loss, material misstatement, scienter, standing, purchase/sale, reliance, loss causation nor unauthorized collections established. No aggregate exposure or Basel weight inferred.

Fresh targeted federal court, DOJ/SG, ED/FSA, SEC/issuer, OIG/GAO, advocacy and six-state searches did not establish an additional urgent operative change. Supreme Court orders index latest December 16; Havens Justia reproduction last retrieved Nov 18; December 18 professional-degree replies and Missouri §1082 December 16 order still unrecovered. FSA index direct retrieval failed; guidance separately reached. Direct appellate and comprehensive state coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 17 4.99%, Dec 18 15:16 CST update, next release Dec 21; first availability unknown. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) reached separately, daily workbook inaccessible, observation and release unknown. No spot input changed. No personal data, external action, application code changes or independent monitoring settings changes. Full app suite not run.
