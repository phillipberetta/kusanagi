# PSLF buyback: historical throughput versus completed discharge

Recovered 2026-12-26; historical source recovery, not a December 2026 operating change. Expected parent e20faa9a30677563d113f2eb275d0ebc9c37eec7. Extends [December 10 restart oversight](2026-12-10-pslf-restart-oversight-window.md), [December 15 counter correction](2026-12-15-pslf-counter-correction-performance-gates.md), and [December 18 oversight dates](2026-12-18-pslf-congressional-response-date-reconciliation.md).

## Source and date ledger

- [S. Hrg. 119-68, GPO CHRG-119shrg60270](https://www.govinfo.gov/content/pkg/CHRG-119shrg60270/html/CHRG-119shrg60270.htm), HTML lines 13226–13266, additional written questions and answers following the Education hearing. Cover bears 2026; hearing held June 3, 2025 (independently confirmed by [committee calendar](https://www.appropriations.senate.gov/meetings/hearings-a-review-of-the-presidents-fiscal-year-2026-budget-request-for-the-department-of-education/)). Written answer date, exact publication day and earliest public availability unknown. Do not date these written answers to the oral hearing. [Separate reproduction](https://www.oneclickpolitics.com/hearings/292) corroborates text, not independent measurement.
- [ED July 21, 2025 response](https://www.warren.senate.gov/wp-content/uploads/media/doc/ed_response.pdf), printed p.3, page image and text verified. Date from p.1 text; p.1 screenshot failed. First availability unknown. The reply provides distinct May flow counts, a mid-June cumulative count and an explicit receipt-order processing representation. The hearing record independently contains a similar queue discipline representation; both ultimately derive from ED, not an external performance audit.
- [Subsequent congressional follow-up](https://www.warren.senate.gov/wp-content/uploads/media/doc/response_letter_to_secretary_mcmahon.pdf#page=5), question 11, indexed text: requests approvals rather than merely processed applications. Separate verification of this PDF is not needed for the numerical findings; use only as a locator for future follow-up.

| Measurement / scope as reported | Original value | Source |
|---|---:|---|
| May 2025, buyback cases received during month | 8,713 | July response |
| May 2025, cases processed during month | 6,875 | July response |
| Mid-June 2025, cumulative applications received | 65,595 | July response |
| As of May 2025, cumulative unduplicated requests received | approximately 65,000 | hearing written answer |
| Approved since Jan 20 2025 and subsequently discharged | more than 200 borrowers; approximately $27 million | hearing written answer, end date unknown |
| First-time PSLF recipients since end of January 2025 | approximately 63,000 | hearing written answer |
| All PSLF forms closed since end of January 2025 | approximately 390,000; more than 75% incomplete | hearing written answer |

Do not identify the approximately 65,000 as an unresolved stock or subtract it from the later 65,595: duplicate handling, precision and vintage differ. More than 200 is neither an exact denominator nor the total number approved; do not divide by 65,000 to claim an approval rate or by 200 to claim mean discharge. Do not count incomplete forms as merits denials, borrowers or additive buyback cases. The 63,000 and >200 may overlap. No independent beneficiary confirmation, payment data, complete cohort reconciliation or subsequent correction recovered.

## Deterministic throughput check

May received minus processed = 1,838 cases; processed/received = 78.9% (three significant figures). These are same-month reported flows, not a matched application cohort, approval fraction or observed change in pending stock; initial stock, reopenings, duplicates, transfers and processing definitions unknown. Synthetic check only:
```js
const received = 8713, processed = 6875;
if (received - processed !== 1838) throw Error("flow difference");
if ((100*processed/received).toPrecision(3) !== "78.9") throw Error("flow ratio");
```

## Operative and performance perimeter

[34 CFR 685.219(d), (e)(8), (f), (g)(1), (3)–(6)](https://www.law.cornell.edu/cfr/text/34/685.219); [May 1, 2026 published final rule text](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), lines 15093–15178. Keep eligibility, dispatch of denial, reconsideration decision, additional evidence, buyback payment and actual discharge distinct. Statutory/regulatory authority and operative court orders must be checked independently of codification. The [FSA buyback guidance](https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service/public-service-loan-forgiveness-buyback?os=fdf), indexed text retrieved Dec 26 (direct page JS shell), further distinguishes payment due on an agreement, void conditions, and reallocation of paid funds as ordinary monthly payments on voiding rather than refund. This is public guidance, not proof of correct actual allocation or an authenticated agreement. Preserve the dated notice, send/receipt, agreement version, amount and each payment, posting, valid/void decision, qualifying month credit, discharge, refund or correction. Distinguish denial-reconsideration 90-day period from agreement payment window. Do not infer capitalization or extinguishment from closure.

HM87 pp.312–313/JM76 Figs.2/4; HPK–GER/GH83 Î_N: queue discipline representation is testable against receipt timestamp, authorized actor, exception and completion code, not proof of actual FIFO. Request matched aggregate state transitions, original approved instructions and oversight records; ED/FSA, OIG and congressional oversight are separate from D.D.C. Weingarten litigation. No private account, CUSIP, security/funding allocation, borrower loss, scienter, standing or legal remedy inferred. Round 7 contemporaneous dates; no backdating.

## Checkpoint boundary

No new operative event established in targeted court, federal program, SEC/issuer, oversight, advocacy and six-state searches; coverage incomplete. December 24 congressional response not publicly recovered; no inference of nonresponse. Prior January 17/18 deadline discrepancy is already documented in December 18 record; no duplicate finding. AutoPay Dec 31 2026 23:59 ET cutoff and June 30 2028 duration unchanged in recovered [FSA guidance](https://studentaid.gov/articles/save/) and [ED Sept 29 extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction); [Aidvantage](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed processing conditions unchanged, direct expanded rendering unavailable; no further extension or delayed-processing cure verified. DGS10 and Treasury CMT separately checked, prior observation dates unchanged; ACM10 source workbook unavailable, null retained. No spot or application changes.
