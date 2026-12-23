# SLM 2003-1 — 2019 delinquency negative controls and discrepancy localization

Reviewed December 23, 2026 (Central); historical reconciliation, not a new issuer event. Parent 989a0f195636ed54b3e4e8c45643e78f4583ac87. Extends [2019 guarantor vintage](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md) and [2018 delinquency total rollover](2026-12-22-slm-2003-1-2018-delinquency-total-rollover.md). CIK 1321778, Class A-5C Reset Rate Notes, CUSIP 78442GFM3 per previously documented instrument crosswalk. Preserve separate distributions of the same pool.

## Sources and original values

- Jan 31, 2019 cutoff; March 5 preliminary memorandum furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119004405/form8k.htm), Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119004405/ex99_1.htm), Annex A-5 delinquency and A-2 composition, accession 0001140361-19-004405.
- Apr 30 cutoff; June 5 furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/form8k.htm), Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/ex99_1.htm), Annex A-5 and A-2, accession 0001140361-19-010443.
- Jul 31 cutoff; Sept 4 furnishing: [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/form8k.htm), Item 8.01; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/ex99_1.htm), Annex A-4 and A-2, accession 0001140361-19-016054.
- Oct 31 cutoff; Dec 4 furnishing per prior linked record; [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/ex99_1.htm), Annex A-4 and A-2, accession 0001140361-19-021937.

Four separate original exhibits recovered again, compared with previously independently transcribed composition totals and guarantor comparison. Not independent collateral audit. Exact acceptance timestamp, first availability, final memorandum, QIB receipt, settlement and original byte hashes unrecovered. Fitch direct instrument page inaccessible this run; no new instrument identifier inferred.

| Cutoff | Printed pool USD | Printed segments | Detail USD less printed total | Detail count less total | Share mismatches |
|---|---:|---:|---:|---:|---:|
| Jan 31 | 491206160 | 21624 | 0 | 0 | 0/8 |
| Apr 30 | 474599980 | 20592 | -2 | 0 | 0/8 |
| Jul 31 | 460978856 | 19862 | 0 | 0 | 0/8 |
| Oct 31 | 449018750 | 19131 | 1 | 0 | 0/8 |

All 32 detail shares agree with the corresponding contemporaneous total at printed precision (0.1 percentage point). Dollar differences within rounding envelope (4.5 USD for 8 rounded rows plus total); October printed detail shares sum to 99.9%, also consistent with rounding. No inferred changes to source values. July delinquency table agrees with composition and previously checked payment status, while the previously recorded July guarantor distribution sums to $473,510,247, or $12,531,391 above the same composition total. This is a cross-table negative control favoring localized stale columns over a common wrong pool denominator; does not establish production lineage or disprove other faults. Do not add the earlier discrepancy to the negative control as damages. Neither this check nor October's different cutoff is a corrective disclosure.

## Reproduction

Each tuple is printed count, USD and share in tenths of a percentage point; bucket order 0–30, 31–60, 61–90, 91–120, 121–150, 151–180, 181–210, >210 days. All original printed totals retained. No missing field coerced to zero.

```js
const rows=[[[20581,456419591,929],[420,12752564,26],[156,6043463,12],[99,3280268,7],[74,3335548,7],[41,1600815,3],[45,1464651,3],[208,6309260,13]],[[19550,438891614,925],[370,11510621,24],[210,8391597,18],[130,4623470,10],[87,3081838,6],[78,2410449,5],[35,1433950,3],[132,4256439,9]],[[18824,424826611,922],[331,9474946,21],[172,6477168,14],[87,3856067,8],[105,4688780,10],[95,4118025,9],[71,2000640,4],[177,5536619,12]],[[18146,415906172,926],[346,11410804,25],[149,4667031,10],[110,5108289,11],[86,2609820,6],[61,2358070,5],[23,870777,2],[210,6087788,14]]];
const totals=[491206160,474599980,460978856,449018750], counts=[21624,20592,19862,19131];
const diffs=[0,-2,0,1], shares=[1000,1000,1000,999];
const sum=a=>a.reduce((s,v)=>s+v,0);
const checks=rows.flatMap((r,i)=>[
sum(r.map(x=>x[0]))===counts[i],
sum(r.map(x=>x[1]))-totals[i]===diffs[i],
sum(r.map(x=>x[2]))===shares[i],
...r.map(x=>Math.round(x[1]*1000/totals[i])===x[2])
]);
checks.push(460978856+12531391===473510247);
if(!checks.every(Boolean))throw Error("reconciliation");
```

45 deterministic assertions passed; no application code changed or full application suite run.

## Rights-first accountability

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83/Î_N; separate lawful contingent claims, market claims, operational payments, theta uncertainty, gamma allocation and legal constraints. Delta Bingo: dated borrower status and authorization -> servicer data -> actual trust ownership/guarantee/recourse -> administrator table generation and QIB delivery -> security pricing/settlement -> liability and correction. Round 7 no backdating. Evidence favors narrowing the source of the discrepancy to a table-specific vintage/perimeter issue, not a finding of fraud, scienter, reliance, purchase/sale, standing or loss. No capitalized interest, actual pricing effects, cash or facility spread inferred. Next: same-cutoff source tape, guarantor assignments, independently versioned final memo and correction/recipient delivery. SEC structured-finance oversight and ED FFEL oversight distinct; no external action.

Coverage: README, major answers and corrections, evidence inventory, recent ten commits, relevant prior records and spot JSON/HTML inspected. Targeted public judicial/DOJ/SG/circuit, agency, issuer/SEC, OIG/GAO, advocacy and separate Kansas, Missouri, Nebraska, Arkansas, Iowa and South Carolina AG searches attempted, incomplete direct docket/issuer/state coverage. Supreme Court index latest visible Dec 16; Havens GovInfo latest visible Nov 18. Dec 22 Murray and Gillibrand announcements reiterate previously logged Dec 17 PSLF letter with Jan 18 requested response; not a new letter or statutory deadline. December 22 SAVE/Sweet reporting overlaps prior records; professional-degree reply reporting already recorded, original docket and current Missouri order unverified. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) reconfirm Dec 21 observation 5.02%, Dec 22 release, FRED 15:16 CST. Separate [Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202612&type=daily_treasury_yield_curve) renders loading shell; [dated secondary curve](https://www.treasuryratewatch.com/daily/treasury-yield-curve) confirms previously logged Dec 22 5.02%, not independent measurement. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) separately checked; workbook inaccessible, numeric observation and release remain null. No new spot inputs or imputation. No independent task changes.
