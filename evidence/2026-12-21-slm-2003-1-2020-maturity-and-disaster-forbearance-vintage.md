# SLM 2003-1 — October 2020 maturity total and disaster-forbearance vintage

Reviewed 2026-12-21; base c98566c323bbe9c72996f5165b8f0970bdee3fa6. Historical source recovery, not a new issuer event. Supplements the 2026 remarketing reconciliation and [2016 cutoff correction](2026-12-20-slm-2003-1-2016-cutoff-correction.md). Directory inspection (340 entries) and exact-text searches found no matching record; search indexing is not exhaustive.

## Source and security
- [December 3, 2020 Form 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036120027231/brhc10017325_8k.htm), Item 8.01, accession 0001140361-20-027231: Navient Solutions, LLC as administrator furnished a preliminary memorandum to the remarketing agent for qualified institutional buyer distribution of Class A-5C reset-rate notes. Measurement date October 31, 2020. [Filing index](https://www.sec.gov/Archives/edgar/data/1321778/0001140361-20-027231-index.htm) reports filing and acceptance December 3, 2020, 14:28:38 (SEC displayed clock); precise first public availability and actual recipient delivery unknown.
- [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036120027231/brhc10017325_ex99-1.htm), Annex A pp. A-1–A-2, A-5–A-6; original [complete submission text](https://www.sec.gov/Archives/edgar/data/1321778/000114036120027231/0001140361-20-027231.txt), A-5 raw HTML total and A-6 footnote independently retrieved, confirming source literals rather than rendering artifacts. No byte hash recovered.
- [September 2, 2020 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036120019628/brhc10014784_8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036120019628/brhc10014784_ex99-1.htm), accession 0001140361-20-019628, July 31, 2020 statistical date, A-2, A-5–A-6. Exact acceptance/first availability unrecovered.
- [June 2021 Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000091412121004108/sl20210603-ex99_1.htm), accession 0000914121-21-004108, April 30, 2021 statistical date, A-2, A-5–A-6. Exact filing/acceptance time not recovered here.
- [Fitch trust security directory](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409), Class A-5C, 144A CUSIP 78442GFM3; separately corroborated in [2021 NPORT filing](https://www.sec.gov/Archives/edgar/data/756913/000114554921013238/primary_doc.xml), security entry. Neither establishes a 2020 purchase, sale, holder, price or reliance.

## Exact discrepancies and controls
| Measurement | Pool composition balance | Segment count | A-5 printed total balance | A-5 printed count |
|---|---:|---:|---:|---:|
| July 31 2020 | 416630787 | 16946 | 416630787 | 16946 |
| October 31 2020 | 406253121 | 16268 | 416630787 | 16946 |
| April 30 2021 | 386601516 | 14854 | 386601516 | 14854 |

October A-5's 32 maturity bucket rows sum to 16,268 segments and $406,253,122, one dollar above the composition balance, consistent with rounding. Printed total exceeds row sum by 678 segments and $10,377,665; exceeds composition by $10,377,666 (2.554% of composition). Exact agreement with the July total supports a stale-total inference, not a second asset pool. The April 2021 printed total matches its own composition; no explicit corrective filing recovered. Segment counts are not distinct borrowers; no loss or exposure assigned.

A-6 October reports $51,382,266 in forbearance versus July $80,438,222 (change -$29,055,956). Both footnotes repeat 1,165 segments, $47,239,669 and 11% of pool for coronavirus disaster forbearance. July implied pool share 11.3385%, October 11.6281% (nearest integer 12%, not 11%). The repeated numerator would imply 58.73% and 91.94% of their respective forbearance balances. These are arithmetic diagnostics of printed values, not actual cohort migration. Approximate reporting, truncation, unchanged subset balances or stale footnote are alternatives; October actual disaster subset remains unknown. April 2021 reports a changed footnote (333 segments, $13,440,929, 3%) and $52,276,115 total forbearance; this later vintage is not a correction of October or proof of an earlier individual transition.

## Reproduction (Node or browser JS)
```js
const rows = [[61,109808],[367,1688133],[1117,2961911],[883,5432995],[735,5025632],[770,6781523],[803,8970974],[1395,14199091],[790,10385655],[624,9772280],[685,12967896],[1197,29538539],[1450,36662699],[851,25956452],[703,24129561],[564,21492794],[543,23160815],[440,17936286],[363,17108800],[283,14451755],[253,13726468],[192,10672677],[133,7275747],[120,9263480],[92,5999280],[248,18953407],[522,41000101],[15,1262655],[16,1720442],[6,824217],[33,5319092],[14,1501957]]; // A-5 in printed bucket order, [segments, USD]
const s = rows.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);
const oct=406253121,jul=416630787;
const checks=[rows.length===32,s[0]===16268,s[1]===406253122,
16946-s[0]===678,jul-s[1]===10377665,jul-oct===10377666,
Math.abs(s[1]-oct)<=16.5,Math.round(47239669/jul*100)===11,
Math.round(47239669/oct*100)===12,51382266-80438222===-29055956,
Math.round(47239669/51382266*1000)===919];
if(!checks.every(Boolean)) throw Error("reconciliation failed");
```
Eleven checks passed in this review. Raw total and row-derived candidate both preserved; no correction to issuer data asserted.

## Materiality and rights
Maturity distribution and forbearance inputs can matter to projected duration and remarketing total mix. A-1 identifies $2,827,426 accrued interest designated for capitalization within the October displayed balance; this is neither verified actual posting nor collection and must not be added to that balance again. GH83/Î_N remains distinct from legal entitlement. Rights-first sequence: actual FFEL forbearance eligibility and dated request/notice -> authorized servicer decision and posting -> trust asset and guarantor/reinsurance terms -> A-5C representation -> holders and liability bearers -> corrected tape/notice/remedy. Original prospectus and contemporary amendments, account transitions, final memorandum and delivery, servicing tape and actual transactions/payments remain required. No assumption that commercial FFEL disaster forbearance equals federally held Direct Loan payment pause. No finding of material misstatement as a legal conclusion, duty breach, scienter, standing, reliance, purchase/sale, loss causation or fraud. HM87/JM76 incentives are hypotheses, not proved intent; HPK–GER nonmonetization, theta uncertainty, gamma allocation, operative law and Round 7 no-backdating preserved.

## Coverage and market inputs
Targeted fresh court, ED/FSA, DOJ, SEC, GAO/OIG, advocacy and six-state institutional searches did not verify a further urgent operative change. SCOTUS direct docket and comprehensive appellate/state coverage incomplete; OIG Dec 15 report body inaccessible. FSA index unchanged relative to recent findings. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) remains Dec 18 4.98%, updated Dec 21 3:17 PM CST. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) landing page available, workbook inaccessible; no numerical input recovered. Two secondary Treasury CMT reports ([Dorworth](https://dorworth.com/business/data/treasury-10y), [MariaCare](https://maria.care/markets/rates/)) display Dec 21 5.02%, +4 bp, but [primary Treasury table](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202612&type=daily_treasury_yield_curve) returned loading shell and XML inaccessible. Treat as secondary lead, not verified primary row or new DGS10 observation; release timestamp unknown. Retain prior spot values with their actual dates, not forward-filled. No facility spread or causal Treasury effect inferred. No spot, application or independent task changes; no external action.
