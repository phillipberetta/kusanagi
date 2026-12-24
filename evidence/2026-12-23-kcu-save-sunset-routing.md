# KCU institutional guidance — SAVE notice versus PAYE/ICR sunset routing

Reviewed December 23, 2026. Base ac011203bc24587c519a4069f9985c4e0f0aa946. Previously unrecorded institutional disclosure, not a newly dated policy change. Supplements [SAVE notice and remedy](2026-12-07-save-notice-pslf-remedy-bridge.md) and [December 22 counter correction](2026-12-22-save-response-counter-correction-gates.md).

## Primary records and distinction

- [Kansas City University Federal Loan Updates FAQs](https://www.kansascity.edu/admissions/financial-aid/federal-loan-updates-faqs), "What changes are happening with loan repayment options?", closing two paragraphs (retrieved Dec 23, 2026; page publication, modification and first availability unknown). The school groups SAVE, PAYE and ICR under the July 1, 2028 transition and describes automatic RAP placement if no choice is made. The following note directs readers to federal SAVE litigation information and refers to the proposed settlement. The page footer identifies Kansas City and Joplin. This is public institutional guidance, not an actual servicer notice or enrollment.
- [ED March 27, 2026 announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-announces-next-steps-borrowers-enrolled-unlawful-save-plan), opening paragraphs and Next Steps: individualized servicer outreach commencing July 1 and automatic fixed-plan assignment after the specified notice clock.
- [FSA SAVE FAQs](https://studentaid.gov/articles/save/), questions 2–3 and 4, retrieved December 23; exact publication/update and first availability unknown. Separates servicer notice from FSA email, a 90-day selection period from a final 30-day notice, and Standard from Tiered Standard (new loan on/after July 1, 2026 that has entered repayment). It also describes a 21-day advance new-payment notification and distinguishes PAYE/ICR sunset. The earlier ED release does not expressly describe the later final notice; preserve both vintages rather than backdating.
- [Pub. L. 119-21 §82001(a)(1)–(3), reproduced in House US Code note to §1087e](https://uscode.house.gov/us/usc/119-118/t20/s1087e/), enacted July 4, 2025; statutory July 1, 2028 no-selection routing distinguishes RAP-eligible covered loans from ineligible covered loans (IBR).
- [Final rule FR Doc 2026-08556](https://www.govinfo.gov/content/pkg/FR-2026-05-01/html/2026-08556.htm), published May 1, effective July 1, 2026, §685.209(c)(7)(iii) and (d); [Cornell LII reproduction](https://www.law.cornell.edu/cfr/text/34/685.209), (c)(7)(iii)(A)–(B), independently confirms the two branches. This text is not a new disposition of Havens or a claim that every provision is free of litigation.
- [FSA OBBBA updates](https://studentaid.gov/announcements-events/big-updates), parent-consolidation IBR section, requires qualifying pre-July 2026 consolidation and at least one ICR payment before sunset. The statutory no-selection branch should not be read as proof of any particular account's eligibility or waiver of the payment predicate.

The discrepancy is twofold: the institutional wording conflates the current SAVE-specific administrative transition with the separate 2028 statutory sunset; and it omits the IBR branch for RAP-ineligible covered loans. Alternative explanation: the page was prepared against an earlier statutory or settlement posture and retained a general warning directing readers to federal guidance. No date of original drafting, intent, readership, reliance or actual account harm established. No claim that the institution controls plan assignment.

## Deterministic branch fixture

This is a comparison of the published federal routing descriptions, not software for assigning real borrowers. The trigger is assumed established, including cohort and no-selection condition, not inferred from elapsed time or page publication. For the SAVE old-loan branch the fixture assumes all loans predate July 1; mixed portfolios not satisfying the stated new-loan-entered-repayment predicate are left to separate eligibility review. For sunset the fixture assumes covered loans and applicable eligibility requirements; additional IBR eligibility facts remain necessary.

```js
const route=(cohort,trigger,newEntered,rapEligible)=>trigger!==true?null:
 cohort==="SAVE-notice"?(newEntered===null?null:newEntered?"Tiered Standard":"Standard"):
 cohort==="PAYE/ICR-sunset"?(rapEligible===null?null:rapEligible?"RAP":"IBR"):null;
const checks=[route("SAVE-notice",true,false,null)==="Standard",
 route("SAVE-notice",true,true,null)==="Tiered Standard",
 route("SAVE-notice",null,false,true)===null,
 route("SAVE-notice",true,null,true)===null,
 route("PAYE/ICR-sunset",true,false,true)==="RAP",
 route("PAYE/ICR-sunset",true,false,false)==="IBR",
 route("PAYE/ICR-sunset",true,false,null)===null,
 route("PAYE/ICR-sunset",false,false,true)===null];
if(!checks.every(Boolean))throw Error("fixture");
```

Eight branch checks and standalone/embedded spot parsed parity passed. No new balances, cash flows, charges, rights, facilities, securities or CUSIPs inferred. HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4; GH83/Î_N separates actual accrual and authorized capitalization; Delta Bingo rights first and Round 7 no backdating. Preserve lawful contingent claims, market claims, operational payments, theta uncertainty and gamma allocation independently. Trace dated disclosure and actual receipt -> valid election or notice clock -> authorized ED/servicer actor -> plan transition -> correct bill, credits, payment, discharge or refund -> asset owner and any actual guarantee/recourse -> representation and beneficiary/liability bearer. Next gate: institutional publication/correction history, cohort-specific notice receipt, final deadline, actual plan assignment and corrected billing/counts, plus any subsequent judicial or administrative change. Missouri institutional disclosure/consumer protection and federal FSA oversight are distinct; no assertion of violation, scienter, standing, reliance, purchase/sale, loss causation or actual injury. No external action.

## Coverage

README, protocol/corrections, evidence inventory, six recent commits, spot files and related evidence inspected at base. Fresh targeted Supreme Court, Havens, Missouri §1082, court-feed, DOJ, ED/FSA, OIG/GAO, SEC/issuer, advocacy and six-state AG searches incomplete; no additional urgent operative change verified. December 23 Maldonado reconsideration order remains index-only, not a verified disposition. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) confirms December 22 5.02%, displayed December 23 15:16 CST, next release December 28. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately checked; [daily workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; numeric primary input remains null. No original source bytes or hashes recovered. No spot or application changes, no full-suite or browser test, no independent monitoring changes.
