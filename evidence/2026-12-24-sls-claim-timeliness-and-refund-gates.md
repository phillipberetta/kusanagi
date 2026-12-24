# Student Loan Solutions — notice timeliness and refund-performance gates

Reviewed December 24, 2026. Parent 0ab3e799e04e433d5cc1410300fccd9d5a6449b2. Supplements [December 7 settlement record](2026-12-07-sls-settlement-performance.md); historical document recovery and cross-document reconciliation, not new order or proof of nonperformance.

## Sources and exact posture
- SDNY 1:23-cv-09690, [ECF 137-2](https://nylag.org/wp-content/uploads/2026/12/137-2-SLS-stip.pdf), agreement dated October 20, 2026 per order, filed November 6. ECF-stamped pp. 5–11; §I.O/V, §II, §III.A.1–9, §III.B.1–2, §III.C.1. [Separate public reproduction](https://www.classaction.org/media/student-loan-solutions-settlement-2026_1.pdf) corroborates agreement; same underlying instrument, not independent performance evidence. Both copies' pertinent page images inspected.
- [ECF 141](https://nylag.org/wp-content/uploads/2026/12/141-amended-preliminary-approval-order.pdf), amended preliminary approval signed/filed November 25, §§4, 6(d), 7(b), 10–12; p.8 visually inspected. [Class counsel case page](https://nylag.org/dawson/) confirms preliminary posture, March 10 fairness hearing and links the two filings; page update date and first public availability unknown.
- [Public notice/claim template](https://www.classaction.org/media/student-loans-solutions-settlement-collections-notice-2026.pdf), pp.3, 5–6 visually checked; linked from [December 21 report](https://www.classaction.org/news/student-loan-solutions-new-york-settlement-645k-deal-ends-lawsuit-over-student-loan-debt). Exact template version, actual dispatch/receipt, original docket exhibit linkage and administrator implementation not verified. Settlement site inaccessible in this run. The reproduction contains placeholder fields only; no personal data transcribed.

## Notice conflict
ECF 141 §§7(b),10 and agreement §I.V specify timely postmark or electronic submission by February 2, 2027. Public notice p.3 instead describes receipt by February 2; its own claim form p.6 specifies postmark or online submission. A valid mailed claim postmarked Feb 2 and received Feb 5 is timely under the order but would fail a literal receipt-date test. The form's correct text may mitigate confusion; no rejected claim or actual misleading mailing established. §6(d) permits ministerial amendments only if not materially inconsistent and not materially limiting class rights. Late-claim discretion under §10 is not the same as timely submission. SDNY Rule 23 notice/administration review: compare exact distributed version and claim adjudication timestamps; reconcile any receipt-based filters against the order before final approval. No contact or submission.

## Performance clocks and money
Agreement §III.B.1 and n.1: SLS represents provisional compliance from August 15, 2026 through execution, including nonacceptance of payments, no new suits/dunning, no transfer or specified tax/credit reporting. Representation is not ledger verification. §I.O defines Final Settlement Date as when Final Approval Order becomes nonappealable, not the March 10 hearing. §III.B.2(b,c,g) requires dismissals and judgment satisfactions within 21 days of that date, termination of automatic payments, return of payments within seven days of receipt under final-settlement provision and immediate return after final date of accepted post-August-15 payments not already returned. §III.C.1 requires written certifications within 30 days of final date or identification of affected members and corrective steps. Final date and actual performance unknown. No individual data or inferred refund.
- $645,000 gross; §III.A.3 nominal $330,000 class awards, $10,000 representative award, $15,000 admin, up to $290,000 fees. §§III.A.6–9 permit additional $10,000 admin without further approval, further expenses with approval, unused fee/admin allocations to awards, possible later distribution or court-approved cy pres and conditional return on failed settlement. The prior $320,000 residual remains a scenario, not base allocation or floor. No cash receipt verified; deposit proof and original November 13 order clock remain unresolved, not an assertion of delinquency.
- Notice pp.3,5–6 prepopulate payments since 2017 to SLS or Williams & Fudge and provide a dispute field. Preserve source amounts, claimed correction, adjudication, approved award, actual cash and later refund independently; do not double-count collector remittance as borrower payment or infer actual award formula without allocation plan. Cohort is specified Bank of America October 31, 2017 private-loan purchase with NY litigation approval and purported acceleration; other loans/states outside this settlement. No CUSIP, upstream recourse or asset carrying value established.

## Deterministic synthetic tests
```js
function run(){
const due="2027-02-02";
const cases=[["2027-02-02","2027-02-05",true,false],["2027-02-01","2027-02-02",true,true],["2027-02-03","2027-02-05",false,false],["2027-02-02",null,true,null]];
const timely=(post,received)=>[post===null?null:post<=due,received===null?null:received<=due];
const checks=cases.map(([p,r,a,b])=>JSON.stringify(timely(p,r))===JSON.stringify([a,b]));
const residual=(fees,admin)=>645000-10000-fees-admin;
checks.push(residual(290000,15000)===330000,residual(290000,25000)===320000,residual(280000,15000)===340000,residual(290000,10000)===335000);
if(!checks.every(Boolean))throw Error("fixture failed");
return checks.length;
}
console.log(run());
```
8 assertions executed and passed; two spot integrity checks (parsed full equality and ACM10 null) passed. Unknown receipt remains null. Dates are synthetic ISO date comparisons, not jurisdictional time-of-day or holiday rules. No application modifications, full-suite or browser tests.

Rights-first Delta Bingo / Round 7: dispatch, receipt, legal timeliness, discretionary relief and actual cash performance are different events. HPK–GER / HM87 / JM76: preserve contingent claim versus operational payment and liability bearer. GH83 / Î_N: no inferred principal capitalization or portfolio loss; no inference of securities purchase/sale, scienter, reliance, loss causation, fraud or good faith. Missing-record gates: actual distributed notice and correction lineage, allocation plan, deposit/receipt, postmark and adjudication records, payment and refund reconciliation, dated dismissal/satisfaction and certifications (aggregate or privacy-screened only).

## Coverage
Current main, README, major-answers correction ledger, evidence inventory/related records, recent commits and spot files inspected. Targeted court, ED/FSA, DOJ, SEC/issuer, OIG/GAO, advocacy and six individual state searches returned no additional verified urgent operative change; full primary docket and state coverage incomplete. DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) December 22 observation 5.02%, updated Dec 23 15:16 CST, next release Dec 28; [H.15](https://www.federalreserve.gov/releases/h15/) corroborates. [Treasury](https://home.treasury.gov/) December 23 CMT10 5.03%, separate release; no newer dated row recovered. [NY Fed](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily ACM workbook separately checked; workbook inaccessible, no numerical observation or vintage recovered. No market changes; no forward fill. No source-byte hashes recovered. Other tasks untouched.
