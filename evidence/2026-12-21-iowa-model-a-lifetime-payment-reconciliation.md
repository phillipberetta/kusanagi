# Iowa Model A — in-school payment / lifetime-cost reconciliation

Review 2026-12-21; historical source recovery, not a new issuance or actual loan event. Parent beeb6824b198ff1552c98d165bb66a006ddea548. Extends [Form B classification review](2026-12-16-iowa-model-disclosure-discharge-classification.md) and [HF703 review chain](2026-12-21-iowa-hf703-plus-disclosure-review-chain.md), neither of which quantified the Model A lifetime-cost arithmetic. No earlier finding overwritten.

## Sources and scope

- [Iowa AG Model A](https://www.iowaattorneygeneral.gov/media/cms/Model_Student_Loan_Disclosure_Form__45D94CACB8209.pdf), printed pp.2–4, section F, especially four example tables; text and rendered pp.3–4 independently compared, matching. Form attributes itself to HF2690 (2008); issuance/revision/first availability unknown. [Current AG listing](https://www.iowaattorneygeneral.gov/for-businesses/iowa-consumer-credit-code/model-student-loan-disclosure), accessed Dec 21, identifies Model A as standalone form including lifetime cost examples; [Library of Congress archived AG page, capture locator 20240224035358](https://webarchive-beta.loc.gov/playback-services/general/20240224035358mp_/https%3A/www.iowaattorneygeneral.gov/for-businesses/model-student-loan-disclosure/) corroborates historical model-form program, not byte identity. [Indexed Form A commentary](https://www.iowaattorneygeneral.gov/media/cms/Model_Student_Loan_Disclosure_Form__B1CC8FA1D0B9B.pdf#page=1), section F, provides no extra explanation; source bytes not recovered.
- [Iowa Code 2026 §261F.5](https://www.legis.iowa.gov/docs/code/2026/261F.5.pdf), p.1 image checked, (3)(i), lifetime cost example at maximum rate offered and both capitalization alternatives if available; (4), model use consistent with chapter satisfies subsection 3. Deadline to develop form was Jan 31, 2009, not a current deadline. [§261F.8](https://www.legis.iowa.gov/docs/code/2026/261F.8.pdf), conditional penalties after notice and hearing; no enforcement outcome inferred. Separate from new ch.261M's annual comparative review chain.
- [Regulation Z §1026.47(a)(4) and official interpretation](https://www.consumerfinance.gov/rules-policy/regulations/1026/47/), [dated Apr 8 2026 interpretation](https://www.consumerfinance.gov/rules-policy/regulations/1026/2026-04-08/interp-47/), and [§1026.18(h)](https://www.consumerfinance.gov/rules-policy/regulations/1026/18/): federal application-stage cost example uses total scheduled payments, highest applicable disclosed rate, actual capitalization method, generally $10,000 amount financed rather than face value. Distinguish state model from H-18 and actual federally required disclosures. The fee-deducted Model A example advances $9,500 on $10,000 face; this is not the federal $10,000 amount-financed illustration. No conclusion about applicability or preemption of any individual state/federal requirement.

## Original table values and reconciliation

All amounts USD, whole dollars as printed. Principal 10,000, nominal interest 10%, monthly payment shown rounded. Both zero-fee and 5% fee tables repeat the following payment values. Original in-school interest paid 4,255 in each pay-interest column, 0 in deferred column. No fee case advance 10,000; 5% fee case advance 9,500, prepaid finance charge 500. The stated total in each column is unchanged with the fee; this alone is coherent if withheld, not an additional repayment.

| Term (months) | Published pay-interest monthly | Published pay-interest total | Published deferred total | Derived pay-interest lifetime cash including separately shown in-school interest | Printed advantage of paying interest | Reconciled advantage |
|---:|---:|---:|---:|---:|---:|---:|
|120|132|15,858|23,806|20,113|7,948|3,693|
|240|97|23,161|34,768|27,416|11,607|7,352|

With monthly rate 0.10/12, standard ordinary-annuity repayment of $10,000 produces $132.1507368818 and $96.5021645074 per month, $15,858.0884 and $23,160.5195 respectively. Rounded values match both printed pay-interest repayment totals **before** adding $4,255 of separately displayed in-school payments. The same exclusion appears in the printed finance charges: $5,858/$13,161 without fee, $6,358/$13,661 with fee. Under the same assumptions, inferred lifetime finance charges are $10,113/$17,416 without fee, $10,613/$17,916 with fee. The deferred totals are retained as printed (not independently validated as schedules); no inferred term or timing of capitalization, no actual interest posting.

Strong contrary consideration: the form separately displays the $4,255, so it may intend the total row to represent only repayment-period payments. But the section introduces examples as lifetime cost comparisons and the row is not labeled repayment-period-only. Under either reading the full-life comparison requires the additional cash flow; the discrepancy is $4,255 per illustrative branch, not four additive losses. It overstates the modeled comparative benefit of paying in-school interest by that amount, without reversing the ranking. Do not infer that paying interest while enrolled is undesirable, or that a lender actually delivered this example unmodified. Timing of in-school payments and precise effective annual cost unknown; no APR derived. Example maximum rate not established as any lender's actual maximum.

GH83/Î_N: actual interest paid vs accrued vs capitalized must remain separate. HPK–GER/HM87 pp.312–313/JM76 Figs.2/4: eligibility/available Title IV aid → dated preferred-lender listing and application disclosure → actual lender/borrower acceptance and institutional certification → disbursement/net proceeds → actual payment, capitalization and ownership/servicing/support/recourse → security/CUSIP only if established → beneficiary and remedy. No actual agreements, amounts, affected borrower count, security exposure, liability, injury or corrective payment recovered. Preserve theta, gamma and operative constraints; rights-first Delta Bingo and Round 7 ATM/no backdating. State model inconsistency is not securities fraud; no standing, scienter, purchase/sale, reliance or loss causation finding. Next gate: original model revision/worksheet, corrected state template, dated lender-delivered disclosures and actual cash schedules. Iowa AG consumer-credit office has model clarification and chapter 261F competence; federal disclosure oversight separate. No filing or contact.

## Deterministic reproduction (Node)

```js
const rows=[[120,132,15858,5858,23806,13806],[240,97,23161,13161,34768,24768]];
const checks=[];
for(const [n,monthly,total,interest,deferredTotal,deferredInterest] of rows){
 const p=10000*.1/12/(1-(1+.1/12)**(-n));
 checks.push(Math.round(p)===monthly,Math.round(p*n)===total,
 total-10000===interest,deferredTotal-10000===deferredInterest,
 Math.round(p*n+4255)===total+4255,
 (deferredTotal-total)-(deferredTotal-(total+4255))===4255,
 9500+(interest+500)===total,9500+(deferredInterest+500)===deferredTotal);
}
if(!checks.every(Boolean))throw Error("reconciliation");
```

16 assertions passed in independent JS execution. No app code or spot changes. Full application suite not run. Source hashes unavailable.

## Current coverage

README, major-answers correction ledger, both spot files, evidence directory, prior Iowa records and recent commit list inspected at parent. Fresh targeted SCOTUS, Havens, Missouri §1082, DOJ/SG, ED/FSA, OIG/GAO, SEC/issuer, advocacy and six-state searches yielded no newly verified urgent operative development; direct current dockets and comprehensive coverage unavailable. Justia 26-1780 remains retrieved Nov 12 (Dec 18 reply schedule, actual filing unknown). NASFAA's Dec 21 litigation page describes Havens as pending; its §1082 closed summary conflicts with earlier November litigation reporting, so no new closure inferred without docket. OIG Dec 15 performance report metadata recovered again, report body unavailable. DGS10 [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 18 4.98%, release Dec 21 15:17 CST, unchanged; next release Dec 22. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily workbook separately attempted, unavailable numerical observation and release, retain null. No spot updates, no other task settings changed.
