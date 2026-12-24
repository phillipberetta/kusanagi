# ECMC reinstatement — status and numeric sentinel provenance

Reviewed December 24, 2026 (Central date); parent 30bda486cd3d6d973482eb80db5993a567ad585d. Historical source recovery, not a new rule or observed erroneous collection. Extends [ECMC VFA authority](2026-12-07-ecmc-vfa-authority-bridge.md) and [FFEL reserve/Form 2000](2026-12-21-ecmc-reserve-vintage-form2000-bridge.md). No previous values overwritten.

## Distinct authorization and reporting gates

- ECMC [lender forms index](https://www.ecmc.org/lenders/forms) separately lists paid reversal and guarantee reinstatement. [F0107 01/05, Paid Reversal Request](https://www.ecmc.org/doc/paid-reversal-request.pdf), p.1 (page image checked), limits its reactivation request to a previously processed PAID update and inactivity of no more than five years; requires payment history evidencing outstanding balance and authorized agency signature. P.2 refers to ECMC Update #3, November 8, 1995, not recovered. The five-year predicate is a form-specific request condition, not a statute of limitations or independent collection authority.
- [F0043 01/05, Borrower and Loan Information Update](https://www.ecmc.org/doc/borrower-and-loan-information-update.pdf), p.2 §III (image checked), confines PAID to payoff by borrower or consolidation and excludes guarantor claim payment, cancellation and sale to another lender/secondary market. Lenders and servicers, rather than schools, are authorized to submit these status codes under the form. A holder's receipt of claim or sale proceeds therefore cannot by itself establish borrower payoff.
- [F0030 01/05, Request for Reinstatement of Guarantee](https://www.ecmc.org/doc/request-for-reinstatement-of-guarantee.pdf), pp.1–2 (p.2 image checked): requires original guarantee, complete payment history, both sides of canceled disbursement checks and original application; separates lender-transfer date, servicing-responsibility date, balance quarter-end and request signature; permits scope of entire loan or specified disbursements. Instructions direct zero entry for unavailable or inapplicable numeric fields and NA for unavailable/inapplicable alpha fields. Principal includes capitalized interest; separate current interest excludes already capitalized and government-owed interest. These are reporting instructions, not proof of lawful capitalization, reactivation or guarantee payment. The three forms carry 01/05 revision markings; first publication, effective dates, intervening changes and actual contemporary use are not established by continued public listing.
- Independent government comparator: [FSA June 19, 2020 announcement](https://fsapartners.ed.gov/knowledge-center/library/nslds-user-resources/2020-06-19/guaranty-agency-ga-data-provider-instructions-version-60), [GA Data Provider Instructions v6.0](https://fsapartners.ed.gov/sites/default/files/attachments/2020-06/GADPIMainText.pdf), printed pp.60–61, §6.1 (PDF pp.70–71, images checked). A previously loaded closed loan is omitted from subsequent extracts unless reopened for correction; acceptance depends on edits. Correct validation errors in the source database, not the generated extract. For an open account with a positive sub-dollar balance, or a credit balance kept open pending closure, the instructions prescribe a one-dollar reporting amount. The [OMB repository reproduction](https://omb.report/icr/202512-1845-004/doc/165123100.pdf#page=71) corroborates the text, not a second independent measurement. Later technical updates, field-specific dictionary and applicable current implementation not fully reconciled.

## Non-injective encodings — synthetic only

| Underlying value/reason | Public instruction encoded value | Layer |
|---|---:|---|
| Unknown numeric input | 0 | ECMC reinstatement form |
| Inapplicable numeric input | 0 | ECMC reinstatement form |
| Actual zero numeric input | 0 | ECMC reinstatement form |
| Open account credit of $25.00 | 1 dollar | NSLDS v6 reporting |
| Open positive balance $0.40 | 1 dollar | NSLDS v6 reporting |
| Open ordinary balance $1.00 | 1 dollar | NSLDS v6 reporting |

The one-dollar display in the credit fixture differs from signed economic balance by $26.00; this is representational, not a $26 loss, debt, refund or exposure. The zero-entry instruction is not a universal NSLDS missing-value rule. No demonstrated propagation between the two interfaces. Preserve source raw value, missingness reason, underlying signed amount, field units, status, data version, reporting transformation, subsequent correction and actual cash separately.

```js
const encodeForm=(v)=>v===null||v==="not_applicable"?0:v;
// restricted fixture in integer cents, not a general NSLDS encoder
const encodeOpen=(cents)=>cents===null?null:cents<0||(cents>0&&cents<100)?100:cents===100?100:null;
const checks=[encodeForm(null)===0,encodeForm("not_applicable")===0,encodeForm(0)===0,
encodeOpen(-2500)===100,encodeOpen(40)===100,encodeOpen(100)===100,
encodeOpen(null)===null,100-(-2500)===2600];
if(!checks.every(Boolean))throw Error("fixture failure");
```

Eight synthetic assertions, full parsed spot JSON parity and ACM10-null assertions passed before commit. No application code changed. No full-suite/browser tests.

## Accountability and next evidence

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / GH83/Î_N / rights-first Delta Bingo / Round 7 ATM/no backdating. Entitlement → original guarantee and dated disbursement → authorized actor and status notice → paid reversal/reinstatement request and approved scope → dated guarantee/servicing/owner records → source ledger and reporting transformation → edit/load acceptance → actual claim, collections, credits/refunds and remedy. Distinguish guarantee reinstatement from reinstatement of a borrower's lawful liability; do not infer retroactive entitlement from a report correction. Unknown CUSIP, specific asset owner, facility recourse, authorized collection and actual payment. No aggregation to federal portfolio or inference of misconduct, standing, scienter or loss. ED/FSA guaranty-agency data oversight and OIG reconciliation competence distinct from judicial entitlement determination. Next evidence: Update #3, active policy and executed authorizations, field-level mapping and null/sentinel flags, signed source ledgers and status history, claim/reversal/NSLDS load receipts and actual refund performance, with dates and scope. No private records sought or committed.

## Current coverage

README, protocol and correction ledger, evidence inventory, relevant prior records, recent commits, branch head and spot files reviewed. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) still Dec 22 observation 5.02%, Dec 23 15:16 CST displayed release; next listed Dec 28. [Treasury](https://home.treasury.gov/) Dec 23 CMT10 5.03% separately confirmed; no intraday inference. [NY Fed ACM page](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) checked separately; daily workbook retrieval failed, ACM10 remains null. No spot change. [Havens ECF 36](https://www.govinfo.gov/app/details/USCOURTS-dcd-1_26-cv-00816/USCOURTS-dcd-1_26-cv-00816-0) remains latest recovered opinion; no new disposition verified. Targeted Supreme Court, Missouri §1082, professional-degree and appellate/DOJ/SG searches not exhaustive; original Dec 23 filings remain coverage gaps. FSA What's New through Dec 21, targeted ED/OIG/GAO/SEC/issuer and advocacy searches, and six-state institutional searches attempted; no additional urgent operative event recovered, not a certification of no change. No independent monitoring settings changed.
