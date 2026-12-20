# SLM 2003-1 — January 2022 rate-share placement and 2021 controls

Reviewed 2026-12-19. Historical recovery only. Parent 0fd88e61ad59df0c81da3cc675e0fde4c249d7bf. Extends [2022 guarantor vintage](2026-12-19-slm-2003-1-isac-cutover-and-stale-column.md), [reserve ratio provenance](2026-12-16-slm-ascendium-reserve-ratio-provenance.md) and [GSE perimeter](2026-12-19-slm-2003-1-gse-defeasance-perimeter.md); does not replace them.

## Sources and dates

CIK 1321778, Class A-5C, CUSIP 78442GFM3 independently identified on [Fitch deal page](https://www.fitchratings.com/entity/slm-student-loan-trust-2003-1-80430409). Exhibit 99.1 Annex A-1 (dates), A-2 (composition), A-3 (borrower interest rate distribution), A-4 (delinquency) and A-12 (guarantor distribution):
- [April 30 2021](https://www.sec.gov/Archives/edgar/data/1321778/000091412121004108/sl20210603-ex99_1.htm), [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121004108/sl20210603-8k_20031.htm) report/furnishing June 3.
- [July 31 2021](https://www.sec.gov/Archives/edgar/data/1321778/000091412121005937/sl56606710-ex99_1.htm), [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121005937/sl56606710-8k_20031.htm) report/furnishing September 2.
- [October 31 2021](https://www.sec.gov/Archives/edgar/data/1321778/000091412121007579/sl56606710-ex99_1.htm), [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412121007579/sl56606710-8k_20031.htm) report/furnishing December 3.
- [January 31 2022](https://www.sec.gov/Archives/edgar/data/1321778/000091412122001806/sl57565396-ex99_1.htm), [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412122001806/sl57565396-8k_20031.htm) report/furnishing March 3 (previously recovered).
- [April 30 2022](https://www.sec.gov/Archives/edgar/data/1321778/000091412122003911/sl57873518-ex99_1.htm), [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000091412122003911/sl57873518-8k_20031.htm) report/furnishing June 3 (previously recovered).

Dates of furnishing mean delivery to remarketing agent as represented by administrator, not proof of investor receipt or settlement. 2021 SEC index fetches failed; exact filing acceptance, original HTML bytes, first public availability and rendering-level verification not recovered. HTML text parsed rows inspected; independent arithmetic and adjacent filed exhibits corroborate pattern, not independent audit of collateral.

## Rate-share reconciliation

| Intended cutoff | Pool USD | A-3 sum minus pool | Percentage predicate failures (13 rows) |
|---|---:|---:|---:|
| 2021-10-31 | 366753412 | 0 | 0 |
| 2022-01-31 | 356925842 | 0 | 10 |
| 2022-04-30 | 341587043 | 0 | 0 |

January A-3, 8.01–8.50% row: 2450 segments, $93,221,041, printed share 0.0%, implied 26.1%. The 7.51–8.00% row shows $61,315,236, printed 26.1%, implied 17.2%. Contiguous January rows show a displaced-share pattern; positive-small marker appears on zero balance. Printed numeric shares sum to 99.9% notwithstanding placement errors. All three dollar distributions reconcile exactly. A plausible explanation is row alignment in the source or text extraction rather than incorrect principal. Adjacent quarters are controls, not formal correction. April A-4 separately prints 1.3% for >210 days delinquent, $2,715,821, implied 0.8%; no causal link to January or April guarantor stale cell. Do not aggregate these overlapping representations into losses.

## Guarantor and date controls

April, July and intended October 2021 A-12 row sums less pool are -1, 0, -1 dollars. USAF residual -543 appears in all three, with segment counts 2,2,1; positive-small marker does not describe a negative share. April uninsured $403 (2 segments) row is absent in July/October, not zero. October negative balance previously recorded December 16; this extends its observed chronology only; January 2022 USAF row absent and April 2022 -543 reappears (previously recorded), not evidence of a new charge or cash flow. Same guarantee identity or transaction not established. Narrative references Ascendium designation including Arkansas/Iowa and predecessor USAF Kansas; actual signed assignments remain missing.

October 2021 A-1 header and 8-K identify October 31; body uses July 31, already recorded December 16. Additional date discrepancy: October 2021 exhibit claims SLMA dissolution October 31, 2004, whereas April/July 2021 and January 2022 state December 31, 2004. [Treasury JS-2173](https://home.treasury.gov/news/press-releases/js2173) independently dates formal dissolution December 29, 2004. This is a new variant of the existing dissolution-date issue, not another independent dissolution or proof of legal succession. Preserve all three representations; obtain signed dissolution/assumption instruments. A-1 stated accrued interest to be capitalized: April 2021 2803549, July 2595084, intended October 2631362, January 2022 2368503, April 2199176. Not actual cash or proof of lawful capitalization.

## Reproduction

A-3 rows in printed rate-band order: <=3, 3.01–3.50, 3.51–4, 4.01–4.50, 4.51–5, 5.01–5.50, 5.51–6, 6.01–6.50, 6.51–7, 7.01–7.50, 7.51–8, 8.01–8.50, >=8.51. Shares in tenths of percentage point; asterisk retained as literal. Guarantor balances in original table order, excluding total: ASA, College Assist, ECMC, Great Lakes, ISAC, Kentucky, Louisiana, Michigan, New York, Oklahoma, PHEAA, Texas, uninsured (April only), USAF. No missing row imputed.
```js
const p=[366753412,356925842,341587043];
const amounts=[[0,31986,0,0,54703,2477273,22413917,50724369,89176175,23465530,62429420,95332019,20648020],[0,31614,0,0,53762,2423220,21858789,48503926,86145853,22959815,61315236,93221041,20412586],[0,30863,0,0,40466,2241743,20571761,45474073,82177879,21924054,59321833,89472363,20332008]];
const printed=[[0,"*",0,0,"*",7,61,138,243,64,170,260,56],[0,0,0,"*",7,61,136,241,64,172,261,0,57],[0,"*",0,0,"*",7,60,133,241,64,174,262,60]];
const sum=a=>a.reduce((x,y)=>x+y,0);
const expected=amounts.map((a,i)=>a.map(v=>v===0?0:v*2000<p[i]?"*":Math.round(v*1000/p[i])));
const bad=printed.map((r,i)=>r.filter((v,j)=>v!==expected[i][j]).length);
const g=[[13209196,672858,20766778,214096401,15715676,5894672,5029791,7085184,19390410,9697056,42475636,32567997,403,-543],[12837833,645718,19973172,209705367,15004846,5753652,5004977,6733714,18943788,9634712,41843806,31776799,-543],[12599653,642950,19352229,203232533,14918148,5586734,4946625,6560361,18860525,9120782,40460962,30472452,-543]];
const gp=[386601516,377857841,366753412];
const checks=[...amounts.map((a,i)=>sum(a)===p[i]),...bad.map((v,i)=>v===[0,10,0][i]),expected[1][11]===261,printed[1][11]===0,Math.round(2715821*1000/p[2])===8,...g.map((a,i)=>sum(a)-gp[i]===[-1,0,-1][i]),g.every(a=>a.at(-1)===-543)];
if(!checks.every(Boolean))throw Error("reconciliation");
console.log(checks.length);
```
13 assertions executed and passed; no application code change or full suite run.

HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating: trace lawful entitlement, dated payment/input, authorized servicer, trust ownership/guarantee/reinsurance, representation and investor receipt, actual correction and payment/refund. No inference of scienter, purchase/sale, reliance, loss causation, standing, or fraud. Quantitative disclosure placement matters to total mix, not necessarily financial loss. SEC structured-finance disclosure competence distinct from ED/FSA oversight and Delaware contractual recourse. Next gate original rendered HTML and memorandum versions, same-cutoff tape, executed assumption and guarantee agreements, actual notice/receipt, settlement and correction records.

Coverage: README, protocol/corrections, evidence inventory, related records, spot files and recent commits inspected. FRED DGS10 remains 4.99%, Dec 17 observation, Dec 18 release, next Dec 21; NY Fed ACM landing accessible, XLS inaccessible, primary value/dates unknown. No spot change. Supreme Court orders index through Dec 16, Eighth Circuit Dec 18 opinions index, Havens Nov 18 opinion, professional-degree docket reproduction through Nov 12, FSA, SEC, OIG, advocacy and six-state targeted searches yielded no newly verified urgent change; direct filings including Dec 18 professional-degree replies, full DOJ/GAO, state-specific and SEC coverage incomplete. No independent task settings changed.
