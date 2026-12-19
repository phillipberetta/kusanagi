# VFA projected-cost horizon and administrative closure — historical comparator

Reviewed December 19, 2026. Parent 2230898cd83628356f7e6f5eef0876f8fd9a8af3. Supplements [NSLP VFA incentives](2026-12-09-nslp-vfa-incentive-assignment-vintages.md), [ECMC authority](2026-12-07-ecmc-vfa-authority-bridge.md) and [VFA performance controls](2026-12-14-vfa-performance-and-outsourcing-controls.md). Historical recovery, not a new collection directive, actual loss or current finding against a guarantor.

## Source and original projections

[GAO-02-254](https://www.gao.gov/products/gao-02-254), published and publicly released January 31, 2002; [original report](https://www.gao.gov/assets/gao-02-254.pdf), printed pp.10–11, 18–20, 27 (p.10 and p.27 images inspected, [accessible text](https://www.gao.gov/assets/a233368.html) cross-checked). Table 2 reproduces Education's cumulative projected net federal cost changes beginning FY2001 (USD, not realized expense):

| Guarantor | 3-year | 4-year | 5-year |
|---|---:|---:|---:|
| California Student Aid Commission | 0 | 0 | 0 |
| American Student Assistance | -122184 | 101886 | 259849 |
| Texas Guaranteed Student Loan Corporation | 2972499 | 4624526 | 6206608 |
| Great Lakes Higher Education Guaranty Corporation | -1000000 | 5000000 | 11000000 |
| Printed total | 1850315 | 9726412 | 17466457 |

All columns reconcile. The extra two years add $15,616,142 in projected cost, not incremental actual payments. ED/OMB explained the shorter demonstration horizon by the anticipated FY2003 reauthorization; three agreements lacked specified termination dates. GAO questioned the cost test and assumptions holding performance constant. These historical model outputs cannot be applied to August 2026 restatements without their contemporaneous projections and bases.

Table 3 (FY2001 PV, millions of USD; excluding interest subsidy): at 3.0% trigger default rate, costs with/without VFA both 106.8; at 2.6%, without 92.1 and with 109.4. The latter includes a 17.3 incentive fee. The no-VFA saving across trigger states is 14.7; the with-VFA cost increase across trigger states is 2.6; the same-trigger contract difference is 17.3. These are alternative comparisons, not additive damages. The report records a 2.6% California FY2001 trigger outcome but does not establish the fee was actually paid. The fee is calculated on claims avoided, not discounted net federal savings. Table 3 footnote A describes March 2000 subsidy estimates using 6.77%, while the applicable FY2001 rate cited was 6.25%; preserve both and do not use either as current spot. No substitution for unrecovered actual remittances.

## Independent institutional evidence and contrary posture

[GAO-03-348](https://www.gao.gov/assets/a237349.html), appendix goal 7, published February 14, 2003 ([product](https://www.gao.gov/products/gao-03-348)): interim report released; draft not cleared as of January 10, 2003. This follows the earlier audit's report that the September 30, 2001 statutory reporting deadline had passed without a report. Neither establishes current annual report noncompliance.

[California State Auditor 2005-120](https://information.auditor.ca.gov/pdfs/reports/2005-120.pdf), April 20, 2006 transmittal (image checked): documents delayed renegotiation and conditional state revenue estimate of at least $24m for FY2005. State revenue is a different perimeter from federal projected cost. [California State Auditor 2010-041](https://information.auditor.ca.gov/pdfs/reports/2010-041.pdf), January 13, 2011, printed p.26 (image checked), reproduces the Commission's response: it reports no renegotiation following Pub. L.110-84, termination effective January 1, 2008, receipt of VFA revenue through termination, and an unexecuted replacement proposal after March 2008. GAO's product page marks Texas and California renegotiation recommendations closed/implemented but describes suspensions and ongoing negotiation, including intended October 1, 2006 California effective date. Do not infer an executed replacement or actual fee settlement from closure. [FSA registry](https://fsapartners.ed.gov/knowledge-center/topics/financial-partners/voluntary-flexible-agreements) confirms the 2001 four-agency cohort and last historical VFA expiry September 30, 2008 (not necessarily the California expiry). Exact closure decision date, agreement-level effective dates, termination instruments, actual revenue amounts and first availability of later responses remain unrecovered. No source-byte hashes.

## Reproduction

```js
const rows=[[0,0,0],[-122184,101886,259849],[2972499,4624526,6206608],[-1000000,5000000,11000000]];
const totals=[1850315,9726412,17466457];
const checks=[...totals.map((v,i)=>rows.reduce((s,r)=>s+r[i],0)===v),totals[1]-totals[0]===7876097,totals[2]-totals[1]===7740045,totals[2]-totals[0]===15616142,1113+12-57===1068,967+3+14-63===921,921+173===1094,1068-921===147,1094-1068===26,1094-921===173,173-147===26];
if(!checks.every(Boolean))throw Error("fixture");
```

13 assertions passed; Table 3 arithmetic uses integer tenths of a million. No code changes. Null for actual remittances, borrower refunds, loss, CUSIP, exposure, capitalization, funding spread and liability.

## Application and missing records

[20 USC 1078-1](https://uscode.house.gov/us/usc/119-120/t20/s1078-1/), (a)(3), (b)(2)(B): obtain agreement-specific contemporary with/without VFA cost forecasts over operative term including extension/termination and performance sensitivity; annual outcome reports, actual fee/claim ledger, national trend comparator, dated written collection authority, assignment and refund records. ED/FSA financial partner oversight, OIG/GAO and congressional authorizing committees distinct; California audit is an institutional historical comparator, not attribution to ECMC, NSLP or current trust. HPK–GER, HM87 pp.312–313/JM76 Figs.2/4: separate performance incentive from rights and actual cash; GH83/Î_N: no imputed capitalization; Delta Bingo rights-first; Round 7 no backdating; preserve theta uncertainty and gamma allocation apart from legal constraints. No inference of scienter, standing, securities loss, or misconduct.

## Coverage

Current main head, README, major-answers corrections, evidence listing, related VFA and oversight records, recent commits and spot files inspected. Targeted fresh searches for SCOTUS, Havens (November 18 GovInfo), professional-degree cases (December 18 Maryland hearing scheduled; outcome unrecovered), ED/FSA index (latest December 16), DOJ/SG, SEC, GAO/OIG, advocacy and each named state's AG domain did not yield a newly verified urgent operative change; direct appellate, Missouri docket, issuer, advocacy and six-state coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) December 17 observation 4.99%, December 18 15:16 CST displayed update, next release December 21. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) independently checked; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible, value/observation/release null. No spot change, no external action, no independent task changes.
