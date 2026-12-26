# FFEL guarantor review — conflict controls, residual oversight and repayment gates

Reviewed December 26, 2026. Historical cross-document reconciliation, not a new staffing event, collection authorization or finding of misconduct. Extends [December 14 VFA controls](2026-12-14-vfa-performance-and-outsourcing-controls.md) and December 16 staffing record (commit 1bac21c2a2ceb5fb4e54f80918648027deafbdc9). No prior observation counted twice.

## Distinct control layers

* [OIG FY2027 management challenges](https://oig.ed.gov/sites/default/files/reports/2026-11/FY27_Fiscal%20Year%202027%20Management%20Challenges%20Facing%20the%20U.S.%20Department%20of%20Education%2811.16.26%29v100_508_SECURED.pdf), report dated Nov 13, 2026, printed p.12 (image checked), n.21: FSA reported no remaining staff in the unit reviewing guarantors and lenders, while asserting substitute external controls. [FY2026 AFR](https://www.oversight.gov/sites/default/files/documents/reports/2026-11/fy-2026-agency-financial-report-114872.pdf#page=139), printed p.137, repeats this OIG text, not an independent measurement. Exact statement date and first availability unknown. [OIG A26DC0288 index](https://oig.ed.gov/reports/inspection-evaluation/us-department-educations-compliance-payment-integrity-information), Aug 4, 2026, confirms reduced-scale controls and ED's contrary view on compliance capacity; underlying audit body not recovered.
* [FSA program-review submission page](https://fsapartners.ed.gov/title-iv-program-eligibility/guaranty-agency-program-review) expressly provides a reporting channel for guarantor reviews under 34 CFR 682.410(c). Public page has no established publication date. No submission, receipt, review, staffing, acceptance or correction inferred from existence of the channel.
* [ECMC amended VFA](https://fsapartners.ed.gov/sites/default/files/2026-10/EducationalCreditManagementCorporation%28ECMC%29Redacted2026.pdf), effective Aug 1, 2026, printed pp.1 and 3 (images checked), §§2,7(a–e): preserves reinsurance terms except where modified; the enumerated waivers include reserve minimum, consolidation proceeds cap, reinsurance triggers, specified DAF payment/refund provisions and rehabilitation effective date. They do not expressly waive 682.410(b)(10) or (c). Do not infer other waivers absent the complete operative instrument set. Registry confirms effective date; exact first public availability unknown.

## Concrete control and enforcement tests

[Current eCFR 34 CFR 682.410](https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-682/subpart-D/section-682.410), corroborated by [LII](https://www.law.cornell.edu/cfr/text/34/682.410), retrieved Dec 26:

- (b)(10)(i)(A)–(C): reserve-supported contracting conflict controls (including the stated state-employee exception), separation of claims processing from lending/servicing, and audit evidence of no preferential treatment for affiliate/internal claims. Under (b)(10)(ii), restructuring is a conditional Secretary remedy, not an automatic finding. This is a specific comparative control, not a generic prohibition inferred from an IAA or a PSLF arrangement.
- (c)(1)(i)(A): the lender selection tests are disjunctive: share at least 2%, top ten by the specified measure, or at least $10m in the most recent FY. Other school/lender categories in (B)–(C) and an approved alternative selection method in (ii) remain separate. Biennial review and statistically valid liability estimation are distinct from guarantee or asset ownership.
- (c)(2): repayment demands can benefit borrowers, lenders, agency or Secretary, including for loans the guarantor does not hold. Corrective action monitoring extends beyond a decision.
- (c)(3): the 60-day referral trigger specifically concerns funds owed to the Secretary not paid in full after the written demand. Not a general borrower refund deadline. (c)(4)–(10) distinguish investigation, state/licensing referrals, Secretary reporting and protection of borrower rights/fiscal interest.

Synthetic lender selection gate (only (c)(1)(i)(A), complete hypothetical inputs; no actual selection implied):

```js
const qualifies=(share,rank,fyDollars)=>share>=0.02||rank<=10||fyDollars>=10000000;
const tests=[qualifies(.02,11,1),qualifies(.01,10,1),qualifies(.01,11,10000000),!qualifies(.019,11,9999999)];
if(!tests.every(Boolean))throw Error("threshold");
```

Four assertions executed. Unknown or incomparable inputs, alternate methodologies and actual review dates must remain separate; no imputed zero.

## Evidence gate

For ECMC and each separately identified guarantor, recover dated selection population and approved methodology; affiliate/control and matched claims samples, independent audit work and actual review reports; ED receipt, reviewer delegation and acceptance records; written demands with distinct payee, payment and refund postings; Secretary referrals and responses. ED's claim of external controls is not evidence of equivalence of detection probability, correction or cash recovery. No new entity-specific breach, exposure, CUSIP, borrower loss or finding of intent. HPK–GER/HM87/JM76: separate control rights, measurement and performance; GH83/Î_N and Round 7: do not infer capitalization or backdate authority; Delta Bingo: retain entitlement and correction branches. ED/FSA financial partner oversight and OIG competence; state referrals only on identified facts. No external action.

## Standing checks

Dec 26 production Aidvantage [repayment center](https://aidvantage.studentaid.gov/federal-loan-repayment-center) indexed text still distinguishes 15-business-day typical processing, plan/payment posting before AutoPay access, Dec 31 23:59 ET cutoff and June 30 2028 benefit end. Direct retrieval returns navigation shell; indexed content not raw snapshot. [ED Sept 29](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction), [FSA FAQ](https://studentaid.gov/articles/faqs-idr-plan/) and [PA AG Dec 21 alert](https://www.attorneygeneral.gov/taking-action/consumer-alert-deadline-extended-to-dec-31-for-federal-student-loan-borrowers-eligible-for-interest-rate-deduction-through-autopay/) corroborate cutoff/duration, not a late-processing cure. No extension or cure verified. [FRED](https://fred.stlouisfed.org/series/DGS10) Dec 22 5.02%, Dec 23 15:16 CST release, next Dec 28; [NY Fed ACM landing](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily workbook separately retried; numerical observation and vintage unrecovered, null retained. No spot change. SCOTUS 26A734 still shows Jan 6 granted extension and pending further request; Havens original Nov 18 order remains latest recovered; AFT docket secondary feed through Dec 11, later original order unrecovered. Targeted judicial, agency, oversight, issuer, advocacy and six-state searches incomplete; no new urgent event verified. No source-byte hashes, no private data, no application changes or full suite run; other tasks unchanged.
