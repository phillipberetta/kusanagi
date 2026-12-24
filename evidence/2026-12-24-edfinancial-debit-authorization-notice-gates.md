# Edfinancial — debit authorization, notice and forbearance gates

Reviewed 2026-12-24 (Central date). Base 944234a157f42999fceb0161bd945e8739d6cfb2. Historical/undated public-form recovery and new cross-document reconciliation, not a newly effective rule or demonstrated account failure. Extends [December 23 registration/cancellation gates](2026-12-23-autopay-servicer-enrollment-and-cancellation-gates.md), [December 24 RAP incidence](2026-12-24-rap-autopay-marginal-incidence.md) and [December 7 notice/routing](2026-12-07-servicer-notice-payment-routing.md).

## Source and predicate separation

- [FSA SAVE FAQ](https://studentaid.gov/articles/save/), Q3, rendered lines 60–65: automatic withdrawal increases with the required installment for enrolled borrowers; servicer notification of the new installment is at least 21 days before the first due date on the new plan. [FSA payment preparation](https://studentaid.gov/articles/prepare-for-payments/), billing section, separately describes a minimum 21 days from sending the bill to its due date. Exact publication/update and first availability of the rendered versions unrecovered.
- [15 USC 1693e(a)–(b)](https://uscode.house.gov/us/usc/t15/s1693e/), House codification through December 12, 2026 subject to its stated exception; statute requires authorization and advance varying-transfer notice and provides a stop-payment right. [12 CFR 1005.10(b)–(d)](https://www.law.cornell.edu/cfr/text/12/1005.10), lines 19–23, corroborates [CFPB indexed regulation and interpretation](https://www.consumerfinance.gov/rules-policy/regulations/1005/10/) (direct rendering redirected to general CFR page). For covered varying debits, send written amount and scheduled-date notice at least ten days before transfer; preserve the elected range/threshold option and its prerequisites. Bank stop-payment notice at least three business days before scheduled transfer is a separate right; written confirmation may be required. This is not a determination of applicability, violation, waiver or defendant liability for any particular debit.
- [Edfinancial Auto Pay Authorization](https://edfinancial.studentaid.gov/auto-pay-authorization), lines 78–88, directly rendered December 24: the public form calls for receipt of ten days' notice before implementing a changed withdrawal; manual or other payments satisfying the installment do not by themselves stop scheduled drafts. It includes discretionary voluntary forbearance for arrears while enrollment is processed, temporary suspension/resumption for fully postponed payments, a separate branch for interest-only/fixed-payment relief, and termination for specified returned/unapproved debits or bank notices, with written termination notice. The form says cancellation requests received at least three business days before withdrawal will be honored. [Edfinancial Auto Pay FAQ](https://edfinancial.studentaid.gov/auto-pay), cancellation/change section, instead directs online cancellation more than three business days before payment due date, and changes at least five business days before scheduled payment. The exact-three-day boundary and potentially differing due/withdrawal dates merit reconciliation, not a finding of denied cancellation. [MOHELA FAQ](https://mohela.studentaid.gov/DL/FAQs/FAQ.aspx) uses a five-business-day change/cancellation request window and distinguishes scheduled, withdrawn, posted and effective dates; do not transfer one servicer's terms to another. Form/FAQ publication, effective version, first availability and executed account-specific authorizations unknown.
- [FSA GENERAL-26-82](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-16/christmas-and-new-years-day-processing-and-customer-service-hours), posted Dec 16, and [December 22 independent coverage](https://mappingyourfuture.org/holiday-hours-for-federal-student-aid-and-mapping-your-future/) corroborate scheduled servicer phone closure at 17:00 ET Dec 31, with websites remaining operational on holidays. This is not a new holiday announcement or measured uptime. Enhanced enrollment cutoff remains 23:59 ET Dec 31 and is distinct from payment authorization or actual draft.

## Deterministic synthetic dates

For illustration only, same due date and scheduled transfer January 25, 2027; a changed debit with no elected range exception, otherwise sufficient content and authorization. The 21-day billing-send fixture uses the general FSA payment-preparation guidance; SAVE Q3 does not itself specify the method of delivery. The ten-day receipt gate models the public Edfinancial form, not a universal statutory receipt requirement.

| Bill sent | Debit notice sent | Debit notice received | 21-day bill | 10-day send | 10-day receipt |
|---|---|---|---|---|---|
| Jan 4 | Jan 4 | Jan 16 | true | true | false |
| Jan 5 | Jan 5 | Jan 10 | false | true | true |
| Jan 4 | Jan 15 | unknown | true | true | unknown |

A single notice could satisfy multiple predicates if its content, dates and applicable rules permit it. Do not require duplicate notices merely because the predicates differ. A completed plan transition does not establish debit authorization, actual settlement or correct principal/interest posting.

```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const gate=(a,b,n)=>a===null||b===null?null:days(a,b)>=n;
const f=(bill,send,receipt,due,draft)=>[gate(bill,due,21),gate(send,draft,10),gate(receipt,draft,10)];
const d="2027-01-25";
const checks=[days("2027-01-04",d)===21,days("2027-01-16",d)===9,days("2027-01-15",d)===10,
JSON.stringify(f("2027-01-04","2027-01-04","2027-01-16",d,d))==="[true,true,false]",
JSON.stringify(f("2027-01-05","2027-01-05","2027-01-10",d,d))==="[false,true,true]",
JSON.stringify(f("2027-01-04","2027-01-15",null,d,d))==="[true,true,null]",3>=3,!(3>3)];
if(!checks.every(Boolean))throw Error("fixture");
```

Eight synthetic assertions plus parsed spot-data parity and ACM10 null checks passed. The numeric cancellation comparison assumes the same reference date and exactly three business days, not an actual ACH calendar. No actual claim or amount inferred.

## Rights-first accountability

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83/Î_N / Round 7 ATM/no-backdating: entitlement → plan notice and authorized transition → executed debit authorization and amount/date notice → receipt and exceptions → voluntary forbearance or suspension versus cancellation → ACH instruction, return, bank settlement and effective loan posting → rate/subsidy eligibility and correction. Do not infer that bank stop-payment automatically cancels the loan-side authorization, that discretionary forbearance always defeats enhanced eligibility, or that contractual authorization alone establishes legal compliance. No double counting of manual and automatic payments as distinct obligations. Actual failures, overdraft charges, benefit loss, refund, capitalized interest, exposure, beneficiaries and liability bearers remain unknown; no security/CUSIP assigned. ED/FSA contracting officer/COR reconciliation of approved terms, authorization versions, receipt evidence, cancellation classifications and actual matched ACH/loan ledger performance; consumer EFT oversight separately applicable subject to actor and coverage. No outreach.

## Coverage

README, major-answers correction ledger, evidence inventory, recent six commits, related holiday, repayment, registration and RAP records, spot JSON and HTML reviewed. Fresh targeted public-index searches for judicial/DOJ, FSA, OIG/GAO, SEC, advocacy and six-state institutions did not establish another urgent operative event. Havens November 18 preliminary-relief denial is not new; later dismissal disposition remains unrecovered. Kansas and Iowa queries sparse; direct live docket, issuer, legislative and state coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10), Dec 22 observation 5.02%, Dec 23 update 15:16 CST, next release Dec 28. [Treasury](https://home.treasury.gov/) Dec 23 CMT10 5.03%, separately published observation. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible, numeric input and observed/published dates remain null. No spot changes, original-source byte fingerprints or other task changes. No private data.
