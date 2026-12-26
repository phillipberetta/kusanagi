# D.D.C. AFT — March/April queue reconciliation and May disclosure correction

Recovered December 26, 2026; historical evidence, not a newly filed event. Expected parent 9792582739817a911190c7f4d570efebbd4a2e5a. Supplements [December 10](2026-12-10-pslf-restart-oversight-window.md), [December 18](2026-12-18-pslf-congressional-response-date-reconciliation.md) and [December 26 historical throughput](2026-12-26-pslf-buyback-2025-throughput-vintages.md); not a second observation of the December class-certification docket activity.

## Original dated filings and correction lineage

D.D.C. 1:25-cv-00802-RBW, ED data reported through DOJ under the October 23, 2025 order (ECF 55). [ECF 63, April 15, 2026, pp.1–2](https://storage.courtlistener.com/recap/gov.uscourts.dcd.278527/gov.uscourts.dcd.278527.63.0.pdf), [ECF 64, May 13, 2026, p.2](https://storage.courtlistener.com/recap/gov.uscourts.dcd.278527/gov.uscourts.dcd.278527.64.0.pdf), [ECF 65, May 19, 2026, pp.1–3](https://storage.courtlistener.com/recap/gov.uscourts.dcd.278527/gov.uscourts.dcd.278527.65.0.pdf), court-stamped copies; cited pages visually inspected. ECF 65 expressly supersedes 64, supplying three previously TBA categories. The measurement month does not change. First public availability timestamps and source-byte hashes unrecovered. [Clearinghouse docket](https://clearinghouse.net/case/46244/) corroborates filing dates; [May 27 congressional letter](https://debbiedingell.house.gov/uploadedfiles/5.27.26_pslf_letter.pdf), p.1 image, corroborates April figures but n.1 cites ECF 63 (March), not the April reports ECF 64–65. Preserve that locator discrepancy; no inference about author's intent.

| Reported count | March, ECF 63 | April, ECF 64 | April, ECF 65 |
|---|---:|---:|---:|
| PSLF buyback received | 4,660 | 4,790 | 4,790 |
| Buyback total reported as decided | 3,280 | 6,870 | 6,870 |
| Approved | 2,710 | TBA (null) | 6,600 |
| Denied | 440 | TBA (null) | 200 |
| Closed without decision, missing info | 130 | TBA (null) | 70 |
| Pending | 89,720 | 88,000 | 88,000 |
| PSLF discharges, all reported | 10,050 | 11,500 | 11,500 |
| IDR received | 321,481 | 444,692 | 444,692 |
| IDR decided | 424,583 | 456,594 | 456,594 |
| IDR approved | 374,572 | 401,561 | 401,561 |
| IDR denied | 50,011 | 55,033 | 55,033 |
| IDR pending | 553,966 | 530,295 | 530,295 |
| IDR discharges | 21,200 | 0 | 0 |

ECF 63's buyback pending label refers to March 1–31 rather than expressly March 31. Conditional bridge below treats it as end-month stock, consistent with subsequent reporting; no silent correction to original. ECF 65 n.1 reports rounded March identification of 3,600 IBR, 1,400 original ICR and 300 PAYE eligible borrowers; validation delayed final list transmission until mid-April. No March-batch discharges processed in April; May processing was prospective. Its footnote discloses pre-2007 PAYE enrollment system error; do not infer any individual entitlement or actual May discharge from identification. The April zero is explicitly reported, not an imputation. March IDR discharges (rounded to hundreds) are a distinct performance series.

## Reproducible reconciliation

Assuming same-perimeter endpoint stocks, April opening + receipts − reported total exits gives PSLF 87,640 vs 88,000 reported, residual +360. IDR gives 542,064 vs 530,295, residual −11,769. These are signed unexplained stock-flow residuals, not counts of harmed people, financial losses or proven errors. Rounding/stock vintage, reopened cases, deduplication, classification, unmatched transfers and other transitions are candidate explanations, not imputations. The buyback total includes 70 non-merits closures; 6,800 approvals + denials, so approval share 97.1% of merits dispositions versus 96.1% of all recorded exits. ED estimates 18,000–19,000 duplicate pending requests (ECF 65 p.3), implying 69,000–70,000 after hypothetical subtraction, not a verified unique-borrower count or actual removal. Historical administrative denials of duplicates and prospective advance deduplication are distinct; ED represents that processing order will not change.

[D.D.C. 1:26-cv-03826 ECF 1, filed October 30, 2026, p.18 ¶¶62–63](https://storage.courtlistener.com/recap/gov.uscourts.dcd.298208/gov.uscourts.dcd.298208.1.0.pdf#page=18) reproduces April gross flow but asserts over 18 months to clear 88,000 at fastest rate with zero new arrivals. Using its displayed 6,870 total exits/month yields 12.8 months, or 12.9 using 6,800 merits dispositions; April net exits less receipts gives 42.3 months if constant. None is a forecast or a matched borrower wait. The original pleading arithmetic is not reproduced by the stated assumptions; an alternative denominator or definition may explain it. [Independent August reporting](https://thecollegeinvestor.com/54865/) also computes roughly 13 months. Do not attribute the October pleading's statement to ED or assume it persists in the amended complaint.

```js
const tests=[89720+4790-6870===87640,88000-87640===360,
553966+444692-456594===542064,530295-542064===-11769,
6600+200+70===6870,401561+55033===456594,
(88000/6870).toPrecision(3)==="12.8",(88000/6800).toPrecision(3)==="12.9",
(88000/(6870-4790)).toPrecision(3)==="42.3",88000-19000===69000,
88000-18000===70000,(6600/6800*100).toPrecision(3)==="97.1",
(6600/6870*100).toPrecision(3)==="96.1"];
if(!tests.every(Boolean))throw Error("reconciliation failure");
```

13 deterministic assertions executed successfully. No application changes. October original complaint pp.40–41 ¶141 identifies three proposed classes (buyback delay beyond 90 days, qualifying credits removed at cancellation threshold, withheld credits affecting cancellation or buyback eligibility); p.43 ¶¶156–158 asserts final agency actions, not a court finding. The proposed class clock is distinct from a payment deadline on an agreement and from an independently established statutory deadline. [CaseMagic feed](https://casemagic.ai/case/dcd/1-26-cv-03826) corroborates ECF 9 Nov 13, ECF 15 Dec 1, ECF 18 Dec 4 and Dec 7 extension-order metadata previously logged; latest entry Dec 11 appearance. [Secondary account](https://openclassactions.com/lawsuits/government/pslf-buyback-student-loan-forgiveness-class-action-lawsuit.php) reports requested Jan 18, 2027 response date; order text, amended complaint, class motion and granted deadline not recovered; direct RECAP docket access failed. NASFAA tracker saying no motions filed conflicts with indexed docket metadata. Do not assume class certified or legal merits resolved. No individual data copied.

## Competence and next gate

ED/FSA and COR: reconcile matched monthly stock/flow, reason codes, receipt and authorized processing order, duplicate identity at loan/request level, agreement delivery, payments, posted qualifying months, actual discharge/refund; DOJ/D.D.C. compare docket representations, legal authority, exact relief and deadlines; congressional/OIG oversight separate. Rights-first Delta Bingo, HM87/JM76, HPK–GER, GH83/Î_N, Round 7: preserve legitimate contingent claims, market claims, operational collections and actual value transfers separately; no CUSIP, facility allocation, actual borrower loss, scienter, standing or liability inferred. No private-account access.

## Current priority coverage

December 26 production [Aidvantage repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center), [FSA IDR FAQ Q14](https://studentaid.gov/articles/faqs-idr-plan/) and indexed [ED Sept 29 announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction): December 31 23:59 ET cutoff and June 30 2028 duration unchanged. Aidvantage retains processing/display prerequisite; no new late-processing cure established. Direct ED announcement retrieval failed; indexed official text recovered, PA Dec 21 and Ohio Dec 23 AG alerts corroborate dates, not actual performance. No rate, enrollment or account inference.

[FRED DGS10](https://fred.stlouisfed.org/series/DGS10) December 22 5.02%, December 23 release 15:16 CST, next Dec 28, first availability unknown. Separate [Treasury](https://home.treasury.gov/) checked; no new CMT release recovered. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; primary daily workbook inaccessible, null retained. San Francisco Fed CR model is not ACM. No spot update. Supreme Court 26A734 further request remains not shown granted; Havens Nov 18 order still recovered; targeted judicial, ED/FSA, DOJ, oversight, SEC/issuer, advocacy and six-state search incomplete; no new urgent operative event verified. No changes to independent monitoring tasks.
