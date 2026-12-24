# FDCPA annual report — denominators, supervision closure and student-loan remedy

Reviewed December 24, 2026; parent f9877cee63314aa066424065b3155b2df832f5a9. Supplements [December 9 CFPB complaint/supervision bridge](2026-12-09-cfpb-complaint-supervision-bridge.md). Historical measurement and newly recovered reporting, not new borrower harm or a new enforcement order.

## Source and vintage

- [CFPB 2026 FDCPA Annual Report](https://files.consumerfinance.gov/f/documents/cfpb_2026_FDCPA_Annual_Report_12.16.26.pdf), cover December 2026, pp.4–6 (n.9, Figures 1–2), p.9 (supervision), p.13 (FTC remedies). Pertinent page images inspected. [December 23 independent legal-industry report](https://www.consumerfinancemonitor.com/2026/12/23/cfpb-releases-2026-fdcpa-annual-report-complaints-remain-high-but-bureaus-debt-collection-enforcement-and-regulatory-activities-have-changed-significantly/) dates release December 17; exact primary posting timestamp and first availability unknown. Complaint measurement Jan–Dec 2025, status cutoff March 2, 2026; supervisory activity during 2025. Not a December 24 event.
- [CFPB 2025 Consumer Response Annual Report](https://files.consumerfinance.gov/f/documents/cfpb_2025-cr-annual-report_2026-03.pdf), [published March 31, 2026](https://www.consumerfinance.gov/data-research/research-reports/2025-consumer-response-annual-report/), pp.20–21, Fig.11 (image inspected), confirms all eleven debt-type counts and complaint routing. Same underlying reporting population, not independent new complaints. [December 23 Credit Union Times](https://cutimes.com/2026/12/23/cfpb-scales-back-debt-collection-oversight/) independently reports supervisory closure ambiguity.
- [FTC SL Finance July 24, 2025 refund release](https://www.ftc.gov/news-events/news/press-releases/2025/07/ftc-sends-money-consumers-harmed-student-loan-forgiveness-scam), [FTC BCO August 5, 2025 release](https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-sends-money-student-loan-borrowers-harmed-debt-relief-scam), [SL Finance refund page](https://www.ftc.gov/enforcement/refunds/sl-finance-refunds); dated independent agency records for separate cases, not new December disbursements.

## Reconciliation

FDCPA report p.6 Fig.1, original rounded counts in chart order:

| Response | Count |
|---|---:|
| Explanation | 202600 |
| Nonmonetary relief | 71500 |
| Administrative response | 21500 |
| No timely response | 8400 |
| Monetary relief | 400 |
| Company reviewing | 300 |

Total 304700 equals routed count (received 387400). Substantive responses 274500 = explanation + nonmonetary + monetary. Fig.2 restricts to confirmed commercial relationship and final substantive response; debt-type counts in chart order (also March report Fig.11): 149500, 43700, 38100, 11100, 11000, 8300, 8000, 2600, 900 (private student), 800 (federal student), 700. Sum 274700, +200 relative to Fig.1 substantive subtotal; compatible with stated rounding to hundreds (conservative combined envelope 700); no inferred correction. Private + federal student-debt types 1700, about 0.619% of the rounded substantive-response subtotal, not of all borrowers, all student-loan complaints or total receipts. Unknown debt type plus other debt 193200, about 70.4% of that subtotal; do not allocate either to student debt. All-debt monetary response 400/304700 = 0.131%; reported monetary or nonmonetary responses 71900/304700 = 23.6%. Neither is actual performance or an applicable student-loan-specific relief rate. The published margins do not identify the student-debt monetary response count; no imputation, cross-tab or extrapolation. November PELO report (July 2025–June 2026) has a different window and product/routing scope, including student loans and student-loan collections; do not sum these reports or compare as matched cohorts.

P.5 nn.12–15 distinguish explanation, administrative response, and relief that may be prospective. P.9 reports 32 supervisory actions closed following a priority-alignment and remediation review; no split by reason, loan type or state. This does not establish 32 verified cures, 32 uncured actions, or 32 institutions. The prior GAO report on state allocation is distinct. FDCPA reporting takes first-party complaints too; jurisdiction and statutory debt-collector status require separate determination. No new enforcement or liability finding.

P.13 distinguishes $24,651,765 in 2025 judgments for three student-debt relief matters from over $1.1m in reported refunds for two other named matters. The FTC original releases say more than $356900 (SL Finance, 7150 checks) and $743230 (BCO), sum strictly greater than $1100130. CFPB's refund wording and FTC announced dispatch amounts do not establish all checks cleared; no recovery percentage using a different judgment cohort, no assumption of loan-principal credit. Do not double count repeated agency announcements. 

## Reproduction

```js
const a=[202600,71500,21500,8400,400,300], b=[149500,43700,38100,11100,11000,8300,8000,2600,900,800,700];
const sum=x=>x.reduce((p,q)=>p+q,0), s=a[0]+a[1]+a[4], round=(x,n)=>Number(x.toFixed(n));
const checks=[sum(a)===304700,s===274500,sum(b)===274700,sum(b)-s===200,Math.abs(sum(b)-s)<=50*(b.length+3),b[8]+b[9]===1700,round(100*1700/s,3)===0.619,round(100*(b[0]+b[1])/s,1)===70.4,round(100*a[4]/sum(a),3)===0.131,round(100*(a[1]+a[4])/sum(a),1)===23.6,356900+743230===1100130];
if(!checks.every(Boolean))throw Error("fixture failed");
```

11 arithmetic checks and 2 spot integrity checks passed. Values rounded as in source; no source bytes or fingerprints recovered. No code changes or full-suite/browser tests.

HPK–GER / HM87 / JM76; GH83 / Î_N; rights-first Delta Bingo; Round 7 ATM/no-backdating: separate claim routing, closure reason, actual receipt and ledger/credit correction. Next evidence gate: deidentified debt-type × closure × actual remedy cross-tab, supervisory closeout reason split, FTC check clearing/reissue and unclaimed funds, state-specific referral outcomes and governing contract/owner/servicer/guarantor. ED/FSA, CFPB/FTC and applicable state AG/financial regulator competence distinct. No actual loss, security linkage, scienter, purchase/sale, reliance, loss causation or other liability inferred.

## Coverage

Current main, README, major-answers correction ledger excerpts, evidence inventory, recent eight commits, related evidence and spot files checked. Targeted public searches for Havens, Missouri §1082, professional-degree docket, Supreme Court, DOJ/SG, ED/FSA, GAO/OIG, SEC/issuer, advocacy and six state AG domains did not recover a new urgent disposition; incomplete primary docket and state/issuer coverage. December 31 auto-pay cutoff remains unchanged; today's press coverage is not a new instruction. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 observation 5.02%, Dec 23 update 15:16 CST, next release Dec 28. [Treasury](https://home.treasury.gov/) Dec 23 separate CMT10 5.03%. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked independently; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible. No market rollover or forward fill; spot untouched. No other monitoring settings changed.
