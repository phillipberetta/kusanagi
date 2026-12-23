# SLM 2003-1 — 2019 status-duration bridge

Reviewed December 23, 2026; historical recovery, not new issuer event. Parent 5bb1bffb38813d818b1421b59e95739087161541. Extends [2019 delinquency negative control](2026-12-23-slm-2003-1-2019-delinquency-negative-control.md) and [2020 pre-pandemic capitalization bridge](2026-12-21-slm-2003-1-2020-pre-pandemic-capitalization-bridge.md); distinct duration fields, no additive exposure. CIK 1321778, A-5C reset rate notes, CUSIP 78442GFM3 per earlier instrument crosswalk.

## Sources
Each report Item 8.01 describes Navient Solutions LLC as administrator furnishing a preliminary memorandum to the remarketing agent for QIB distribution. Four separately filed Annex A exhibits:
- April 30, 2019 measurement; June 5 report/furnishing, accession 0001140361-19-010443, [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119010443/ex99_1.htm) A-2/A-7/A-8.
- July 31 measurement; September 4 report/furnishing, accession 0001140361-19-016054, [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119016054/ex99_1.htm) A-2/A-6/A-7.
- October 31 measurement; December 4 report/furnishing, accession 0001140361-19-021937, [8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/form8k.htm), [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036119021937/ex99_1.htm) A-2/A-6/A-7.
- January 31, 2020 measurement; March 4 report/furnishing, accession 0001140361-20-004773, [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036120004773/ex99_1.htm) A-2/A-6/A-7; report linked in prior 2020 record.
October duration values confirmed in SEC indexed and opened representations; independent archive exhibit inaccessible. Cross-vintage checks are not independent servicing audit. Exact acceptance, first availability, final memo delivery, actual remarketing settlement and original-byte hashes unrecovered.

## Original and derived data
USD balances include designated interest per Annex A. No missing cells converted to zero. Repayment-column weights below use pool minus deferment and forbearance, not individual status transitions. Assume the status averages are balance-weighted; exact production weighting not recovered.

| Cutoff | Pool USD | Deferment USD | Forbearance USD | Deferment months | Forbearance months | Repayment months (D/F/R) | Printed overall maturity months |
|---|---:|---:|---:|---:|---:|---|---:|
| Apr 2019 | 474599980 | 18169358 | 48918080 | 15.8 | 5.5 | 210.4 / 203.6 / 174.0 | 180 |
| Jul 2019 | 460978856 | 18511899 | 48615553 | 16.5 | 5.0 | 215.3 / 202.2 / 171.8 | 178 |
| Oct 2019 | 449018750 | 16156445 | 44169401 | 52.5 | 42.0 | 191.3 / 199.7 / 167.2 | 177 |
| Jan 2020 | 437500626 | 14293683 | 46251039 | 16.4 | 6.2 | 198.5 / 202.5 / 161.4 | 168 |

Under this weighting, repayment component alone yields 178.444, 176.753, 171.264 and 166.957 months; scheduled status time contributes 1.172, 1.190, 6.021 and 1.191 months. Their sums round to all four published overall maturities. October's 42-month forbearance field is 8.4 times July's 5.0, then falls to 6.2 in January. Its corresponding overall status-time contribution is 4.831 months higher than July. This supports an internally coherent duration representation despite the unusual field, not a finding of an isolated typo or a verified extension. Changes in cohort, weighting, status definition, administrative coding or actual terms are alternative explanations. No borrower-level duration or cash-flow estimate inferred. April A-7 prints deferment share 3.7%, calculated 3.8% at displayed precision, with no corresponding dollar correction inferred. Do not add to earlier guarantor or delinquency findings.

## Reproduction
```js
const r=[[474599980,18169358,48918080,15.8,5.5,210.4,203.6,174,180],[460978856,18511899,48615553,16.5,5,215.3,202.2,171.8,178],[449018750,16156445,44169401,52.5,42,191.3,199.7,167.2,177],[437500626,14293683,46251039,16.4,6.2,198.5,202.5,161.4,168]];
const calc=([p,d,f,dm,fm,dr,fr,rr,term])=>[(d*dr+f*fr+(p-d-f)*rr)/p,(d*dm+f*fm)/p,term];
const v=r.map(calc);
const checks=[...v.map(([a,b,t])=>Math.round(a+b)===t),Math.round(v[2][0])===171,Math.round(v[2][1]*1000)===6021,Math.round((v[2][1]-v[1][1])*1000)===4831,Math.round(18169358*1000/474599980)===38,Math.round(42/5*10)===84,Math.round((42-6.2)*10)===358];
if(!checks.every(Boolean))throw Error("reconciliation");
```
Ten assertions passed on transcribed data; no application change or full suite.

## Entitlement and materiality gate
[34 CFR 682.211(c), (h), (i)](https://www.law.cornell.edu/cfr/text/34/682.211) distinguishes ordinary agreed forbearance increments, mandatory categories and administrative authority; exact 2019 CFR vintage not recovered here, so no retrospective violation finding. Obtain contemporaneous rule and operative agreements, dated authorization/renewals, status and term field definitions, actual journals, trustee asset tape, guaranty/reinsurance and recourse, final memorandum and recipient delivery. The reported status-duration field concerns $44.169m of forbearance balance in October, not loss, actual payments or a note WAL. HPK–GER, HM87/JM76, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no backdating: preserve distinct lawful contingent claims, market claims, operational payments, theta stripping, gamma steering and legal constraints. No finding of material misstatement, scienter, standing, purchase/sale, reliance, loss causation or misconduct. SEC structured-finance and ED FFEL oversight distinct.

## Coverage
README, major-answers corrections, spot pair, evidence inventory and recent commits inspected. Fresh targeted court/DOJ, ED/FSA, SEC/issuer, OIG/GAO, advocacy and six state AG searches; complete dockets, direct issuer coverage and state records not established. SCOTUS 26A734 last granted Jan 6, no newer grant visible; Havens GovInfo November 18 opinion only; December 22 secondary SAVE/Sweet and professional-degree coverage previously logged. FRED DGS10 Dec 21 5.02%, Dec 22 update 15:16 CST; Treasury separately renders loading shell. NY Fed ACM landing and daily workbook checked separately; workbook inaccessible, primary observation/release null. No new spot input, no proxy, no application or task changes.
