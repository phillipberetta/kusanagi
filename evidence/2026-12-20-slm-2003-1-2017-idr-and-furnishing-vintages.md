# SLM 2003-1 — 2017 IDR classification and furnishing-date vintages

Reviewed 2026-12-20; historical discovery, not new 2017 event or fresh correction. Parent 2ad48dc759336ae90a2923ca2ef89d269772929a. Extends [2019 guarantor-vintage reconciliation](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md) and [2022 rate-share/date controls](2026-12-19-slm-2003-1-2022-rate-share-and-date-controls.md). CIK 1321778; Class A-5C, CUSIP 78442GFM3 per [Fitch instrument record](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), not an assertion of contemporaneous rating or outstanding note balance.

## Original records

- 2016-12-31 cutoff; 2017-03-03 report and stated furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412117000345/sl20170301-8k_20031.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412117000345/sl20170301-ex99_1.htm), accession 0000914121-17-000345, Annex A, A-1/A-2/A-10. Two repayment categories; separate IDR row absent, not zero.
- 2017-04-30 cutoff; 2017-06-05 report and stated furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000119312517194413/d357122d8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000119312517194413/d357122dex991.htm), accession 0001193125-17-194413, Annex A heading prints April 30, 3017; operative statistical-date prose and 8-K both say 2017. Repayment terms table and footnotes 1–2 supply three categories. Treat 2017 as inferred heading correction supported by two explicit dates, not an issuer correction.
- 2017-07-31 cutoff; 2017-09-05 report and stated furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036117034232/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036117034232/ex99_1.htm), accession 0001140361-17-034232, Annex A A-1/A-2/A-10. [Independent filing reproduction](https://getfilings.com/sec-filings/170905/SLM-Student-Loan-Trust-2003-1_8-K/) and [exhibit reproduction](https://getfilings.com/sec-filings/170905/SLM-Student-Loan-Trust-2003-1_8-K/ex99_1.htm) corroborate date and July cohort, not source tape.
- 2017-10-31 cutoff; 2017-12-05 report/signature: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036117045011/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036117045011/ex99_1.htm), accession 0001140361-17-045011, Item 8.01 and Annex A A-1/A-2/A-10. Item 8.01 instead prints September 5 as furnishing date, 56 days before October cutoff and 91 days before report date. September's actual separately filed 8-K describes July cutoff and September furnishing. Copy-forward hypothesis is supported, actual December delivery date unknown (December 5 is a candidate, not verified). Preserve both original representations. Exact EDGAR acceptance, first public availability and first QIB delivery unrecovered; SEC accession index unavailable for December. No final memorandum, corrected dissemination or settlement recovered.

## Repayment-term observability

| Statistical cutoff | Pool USD | Segments | Level USD | Other USD | IDR USD | IDR segments | Printed IDR share | Accrued interest designated for capitalization USD |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2016-12-31 | 619620585 | 28499 | 228577256 | 391043329 | null | null | null | 2213042 |
| 2017-04-30 | 593277616 | 27128 | 222140092 | 237739520 | 133398004 | 3061 | 22.5% | 2443367 |
| 2017-07-31 | 576249841 | 26160 | 212032892 | 226390202 | 137826746 | 3138 | 23.9% | 2260594 |
| 2017-10-31 | 561241854 | 25312 | 203794418 | 218304759 | 139142677 | 3201 | 24.8% | 2342218 |

April–October reported IDR balance rose $5,744,673 and 140 segments while aggregate pool declined $32,035,762. Share rose 2.3 displayed percentage points; not just denominator contraction. July and October balances differ $15,007,987; October accrued-interest designation is $81,624 higher than July. These are stocks, not cash flows or incremental loss. Footnote 2 groups income-sensitive and income-based repayment, not solely statutory IBR, SAVE or federal Direct Loans. December 2016 classification uses two categories and does not permit an IDR baseline. The 2017 split is a disclosure/observability change, not evidence of new enrollment from zero. July row sum differs by -$1, within rounding; others reconcile. Segment counts are not unique borrowers. GH83/Î_N designated accrued interest is included in reported pool; actual capitalization, payment, entitlement, or timing unknown. No additive exposure across vintages.

## Deterministic reproduction

Tuples: pool USD, segments, level USD/count, other USD/count, IDR USD/count (null when absent), interest designation. Sum only present categories (null contributes no separately printed row, not an IDR zero).
```js
const a=[[619620585,28499,228577256,13044,391043329,15455,null,null,2213042],[593277616,27128,222140092,12396,237739520,11671,133398004,3061,2443367],[576249841,26160,212032892,11894,226390202,11128,137826746,3138,2260594],[561241854,25312,203794418,11391,218304759,10720,139142677,3201,2342218]];
const day=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[a[0][6]===null,a.map(r=>r[2]+r[4]+(r[6]??0)-r[0]).join() === "0,0,-1,0",a.every(r=>r[3]+r[5]+(r[7]??0)===r[1]),a[3][6]-a[1][6]===5744673,a[3][7]-a[1][7]===140,a[1][0]-a[3][0]===32035762,a[2][0]-a[3][0]===15007987,a[3][8]-a[2][8]===81624,day("2017-09-05","2017-10-31")===56,day("2017-09-05","2017-12-05")===91,day("2017-10-31","2017-12-05")===35,[1,2,3].map(i=>Math.round(1000*a[i][6]/a[i][0])).join()==="225,239,248"];
if(!checks.every(Boolean))throw Error("reconciliation");
```
12 assertions executed and passed; no full application suite or original source-byte hashes. No application code changed.

## Accountability and missing records

HPK–GER, HM87 pp.312–313 / JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating remain operative design constraints. Distinguish borrower entitlement and plan input, actual authorized actor and posting, eligible lender/guarantor and ED reinsurance, trust, administrator and remarketing agent, holder and actual transaction, correction/remedy. The date contradictions matter to contemporaneous total mix and prevent dating disclosure knowledge from the collateral cutoff or an inferred furnishing date. Alternative explanations include template errors and different preliminary versions. Recover dated servicer plan-code dictionary and transition tape, approved capitalization postings, executed guarantee/recourse records, original and corrected distribution logs and final remarketing documents. SEC structured-finance disclosure oversight distinct from ED FFEL program and Delaware contractual recourse. No standing, scienter, sale, reliance, causation, damages or unauthorized collection established; no facility spread or Treasury effect inferred. Public institutional source material only.

## Checkpoint coverage

README, major-answers correction ledger, evidence inventory, 12 commits and both spot files inspected. Targeted public searches for court/agency/advocacy, SEC, and six state AG domains did not verify a new urgent disposition; direct appellate, professional-degree December 18 replies, Missouri §1082 and comprehensive state/issuer/oversight coverage remain incomplete. Supreme Court 26A734 still shows Dec 18 extension application, not grant. FRED DGS10 4.99% observed Dec 17, updated Dec 18 15:16 CST, next release Dec 21 ([source](https://fred.stlouisfed.org/series/DGS10)). NY Fed [ACM landing](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately checked, [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; primary numerical observation, release and availability remain null; no substitution. Spot and independent monitoring settings unchanged.
