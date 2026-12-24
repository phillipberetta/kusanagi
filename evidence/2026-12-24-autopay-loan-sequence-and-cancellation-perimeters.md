# AutoPay: loan-sequence coverage, cancellation clocks and bank-side remedies

Reviewed December 24, 2026. Parent 1eed679afa1673748b1d4028a3e2d65f62c6f663. Newly reconciled undated production instructions, not a new rule or demonstrated failure. Supplements [transfer continuity](2026-12-24-autopay-servicer-transfer-continuity.md), [Edfinancial debit gates](2026-12-24-edfinancial-debit-authorization-notice-gates.md) and [Aidvantage processing](2026-12-24-aidvantage-autopay-processing-window.md).

## Loan-level enrollment, not borrower-wide coverage

- [MOHELA federal FAQ](https://mohela.studentaid.gov/DL/FAQs/FAQ.aspx?topic=LT), rendered lines 130–179, December 24: approval notice identifies included loans; loans in an ineligible status may be excluded at application and added later. Additional loans require a request at least three business days before due date, with one to two billing cycles for processing. Extra automatic payments allocated to enrolled loans do not satisfy bills on unenrolled loans. A bank-account change may interrupt drafts for one to two cycles; separately, the FAQ expects automatic resumption after deferment or forbearance. These are operational representations, not a guarantee of enhanced-rate retention.
- [Edfinancial online account guide](https://edfinancial.studentaid.gov/using-your-online-account), Auto Pay subsection, directly rendered December 24: enrollment is selectable for individual or all loans, including allocation to separate bank accounts. Independently corroborates non-equivalence of borrower-level enrollment and loan-level coverage, not identical MOHELA rules.
- [ED September 29 extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA payment preparation](https://studentaid.gov/articles/prepare-for-payments/), [Aidvantage production homepage](https://aidvantage.studentaid.gov/), [CRI Auto Debit Advantage](https://cri.studentaid.gov/content/autodebit): cutoff remains December 31 23:59 ET, duration through June 30 2028, eligible active repayment; 100 annual bp total, 75 incremental. CRI's cancellation warning is not an express rule for adding an excluded loan. Whether a pre-cutoff borrower enrollment covers a loan first added after cutoff remains unknown. The current Aidvantage production FAQ and repayment-center direct renderings are navigation-only; do not substitute the separately indexed SIT environment or infer that production terms changed.

## Correction / qualification of earlier MOHELA locator

The [Edfinancial debit-gates record](2026-12-24-edfinancial-debit-authorization-notice-gates.md) cites a five-business-day MOHELA change/cancellation window. The same MOHELA production FAQ retrieved today contains both:
- Auto Pay / cancellation, lines 178–180: at least three business days before withdrawal.
- Payments / cancellation, lines 531–534: at least five business days before due date for Auto Pay; separate 24-hour clock for scheduled one-time payment.

Preserve both instructions and distinct reference dates, not a newly established change in policy. A request four business days before a coincident due/withdrawal date satisfies the three-day wording but not five-day wording. Where dates differ, calculate separately. No conclusion about operative agreement or actual rejection.

## Separate bank-side remedy

[12 CFR 1005.10(c), (e)(1) and official comments](https://www.consumerfinance.gov/rules-policy/regulations/1005/10/) and [Cornell reproduction](https://www.law.cornell.edu/cfr/text/12/1005.10): covered bank stop-payment right at least three business days before transfer; optional written confirmation and revocation are distinct. Comment 10(e)(1)-4 permits cost incentives subject to availability of a nonautomatic alternative program. [12 CFR 1005.11(a)–(c)](https://www.consumerfinance.gov/rules-policy/regulations/1005/11/) and [Cornell reproduction](https://www.law.cornell.edu/cfr/text/12/1005.11): for covered EFT errors, ordinary consumer notice receipt within 60 days of sending first relevant bank statement; ordinary determination within ten business days, correction within one business day of finding error, and results within three business days of investigation completion. Longer investigation and provisional-credit exceptions apply under the rule. [CFPB consumer guidance](https://www.consumerfinance.gov/ask-cfpb/how-do-i-stop-automatic-payments-from-my-bank-account-en-2023/), reviewed Aug 28 2026, separates revoking debit authorization from extinguishing loan debt. A bank EFT correction does not by itself establish restored loan-side enrollment, interest rate, payment credit, waiver, or match. These are conditional legal predicates, not universal exhaustion requirements or a finding of applicability to a given dispute.

## Reproduction

Synthetic examples only: a borrower with two eligible loans, only one enrolled, cannot be coded as fully enrolled; an unknown flag is not false. At fixed eligible principal of $1,000, gross annual 100 bp is $10, incremental 75 bp is $7.50 before accrual conventions, amortization and RAP assistance. No actual principal or loss inferred. Nine assertions executed:

```js
function classify(loans){if(loans.some(l=>l.enrolled===null))return null;return loans.every(l=>l.enrolled)}
function gate(days,n){return days===null?null:days>=n}
function interest(p,bp){return p===null||bp===null?null:p*bp/10000}
const checks=[classify([{enrolled:true},{enrolled:false}])===false,classify([{enrolled:true},{enrolled:null}])===null,classify([{enrolled:true},{enrolled:true}])===true,gate(4,3)===true,gate(4,5)===false,gate(null,3)===null,interest(1000,100)===10,interest(1000,75)===7.5,interest(null,75)===null];
if(!checks.every(Boolean))throw Error("fixture");
```

ED/FSA contracting officer/COR: obtain loan-sequence eligibility at submission, included/excluded loan list and reason codes, first usable opportunity to add, receipt and decision, authorization version, cancellation/withdrawal and due dates, effective rate and matched bank/loan ledger adjustments. CFPB/bank error resolution competence separately conditional on actor and coverage. Keep notice, receipt, decision and actual correction separate. HPK–GER, HM87 pp.312–313/JM76 Figs.2/4, GH83/Î_N, rights-first Delta Bingo and Round 7 ATM/no-backdating: actual payment and capitalization separate from lawful entitlement and market claims; no security/CUSIP or facility exposure inferred. All performance, source first availability and raw source hashes unknown. No outreach or account access.

## Coverage

README, major-answers corrections, spot files, recursive inventory (416 tree entries), eight recent commits and related evidence reviewed. Targeted public-index queries for Supreme Court, Havens/Missouri, DOJ, ED/FSA, OIG/GAO, SEC, advocacy and six-state AGs yielded incomplete docket and institutional coverage; no new urgent operative judgment verified. FSA What's New includes Dec 22 update to FAFSA fraud reprocessing, not a newly verified AutoPay change. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, updated Dec 23 15:16 CST, next release Dec 28; Treasury homepage Dec 23 CMT10 5.03% unchanged from prior record. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; numerical observation/publication null. No spot or application changes or independent task changes.
