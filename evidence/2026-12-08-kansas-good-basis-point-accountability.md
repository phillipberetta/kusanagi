# Kansas coalition: borrower dependence, immunity and basis-point accountability

**Reviewed December 8, 2026 (America/Chicago).** Historical public-record synthesis and illustrative calculations; no new December judicial disposition is claimed. Parent checkpoint: 31706cbe1bd5bd7529ed84928469d6bb64b62841.

Extends [MOHELA immunity and recourse](2026-12-07-mohela-immunity-recourse-bridge.md) and [servicer notice and payment routing](2026-12-07-servicer-notice-payment-routing.md). [Structured evidence and full-precision scenarios](2026-12-08-kansas-good-basis-point-accountability.json) accompany this memo. This evidence JSON is a research record, not an import file for the current app.

## Finding

The defensible criticism is an institutional allocation of advantages and burdens: the original Kansas SAVE coalition treated reduced borrower indebtedness as a recruitment disadvantage; every one of those eleven states later supported MOHELA's request for broader immunity from private suit. The economic interpretation is that borrower dependence received protective attention while borrower redress was treated as a cost to governmental organization. This inference does not establish intent, account misconduct or a quantified transfer. [S1–S4]

Kansas Solicitor General Anthony J. Powell was counsel of record on the nineteen-state amicus. His attributable conduct is advocacy for the immunity position. The request did not secure Supreme Court review. An observed rate error, the institution financially benefiting from it, and Powell's causal responsibility would each require additional evidence. They remain unresolved, rather than zero. [S1–S2]

## 1. Coalition and legal outcomes

| Group | States |
| --- | --- |
| Original Kansas SAVE plaintiffs; all also joined the Good brief | Alabama, Alaska, Idaho, Iowa, Kansas, Louisiana, Montana, Nebraska, South Carolina, Texas, Utah |
| Additional states on the Good brief | Arkansas, Florida, Georgia, Indiana, Ohio, Oklahoma, Tennessee, Virginia |
| Separate Good amicus | Missouri |

The intersection is calculated from the original SAVE plaintiff list in ECF 113 and the Good brief's cover; it is not a merger of the proceedings. [S2, S4]

The SAVE recruitment theory appears in ECF 68, pp. 37–42. The court rejected it for lack of concrete employee evidence and dismissed Kansas and seven states for lack of standing. That rejection did not establish that retention effects are economically impossible. [S3]

The Good brief argues for stronger weight on state dignity and organizational flexibility despite separate finances. That is a dispute over the governing test and priority of considerations; the Tenth Circuit did discuss dignity. [S2, S5] Its November 12, 2024 decision permitted Good's FCRA claims to proceed and held that MOHELA lacked Eleventh Amendment immunity. It did not adjudicate the alleged reporting violations or damages. Certiorari was denied March 23, 2026; denial is not a Supreme Court merits endorsement. [S1, S5]

Galette, decided March 4, 2026, emphasizes corporate separateness and formal responsibility for judgments, and distinguishes Nebraska's standing analysis. Its concrete holding concerns NJ Transit and interstate immunity, not MOHELA. Its reasoning supplies a substantial answer to the coalition's preferred framework. [S6]

Recourse remains claim-specific. In Joy, September 29, 2026, MOHELA withdrew its Eleventh Amendment defense after Galette, but borrowers encountered state-law immunity, third-party-beneficiary and federal monetary-jurisdiction barriers; dismissal was without prejudice. This illustrates surviving obstacles, not a Powell-attributable outcome. [S12]

## 2. The rate entitlement must be stated correctly

ED announced a temporary total auto-pay reduction of 100 annual basis points, consisting of the existing 25 bp plus another 75 bp. The September 29 extension moved enrollment to December 31, 2026; the benefit runs through June 30, 2028 subject to eligibility and continued participation. [S7–S8]

Eligible loan types, disbursement dates, enrollment effectiveness and repayment status must be established for each period. Published eligibility covers qualifying Direct Loans disbursed on or after July 1, 2012; nonrepayment periods cannot simply be counted as eligible auto-pay exposure. [S9–S10]

| Reduction actually implemented, measured from the undiscounted contractual rate | Shortfall if the account was entitled to 100 bp total |
| ---: | ---: |
| 0 bp | 100 bp |
| 25 bp | 75 bp |
| 75 bp | 25 bp |
| 100 bp | 0 bp |

These are conditional arithmetic statements, not observed failures. A rate already reduced by 25 bp should decline a further 75 bp when the enhanced benefit becomes applicable. Deducting another 100 bp from that rate would imply 125 bp total.

The September extension also states that existing auto-pay participants' rates had been adjusted. That assertion is a testable program representation; published wording is not account-level verification. [S8]

## 3. Reproducible monetary schedule

The following assumes unchanged eligible principal, a full-period annual rate discrepancy, no subsidy or correction, and a 20-day Actual/365 interval. Dollar displays are rounded to three significant figures; the JSON retains exact fractions, higher-precision decimals and Actual/365.25 sensitivity.

| Annual rate discrepancy | One normalized year on $1,000 | Twenty days on $1 million |
| ---: | ---: | ---: |
| 25 bp | $2.50 | about $137 |
| 75 bp | $7.50 | about $411 |
| 100 bp | $10.0 | about $548 |

A 100-bp annual discrepancy lasting twenty days produces a cumulative amount equal to approximately 5.48 bp of unchanged principal under Actual/365. Annual rate bp and cumulative value bp have different denominators.

MOHELA's explanatory daily-interest example uses 365.25 days. This memo's Actual/365 column is an explicit scenario convention, not a claim about every loan's required accrual method. For a 75-bp discrepancy on $1 million over twenty days, the two conventions produce approximately $410.96 and $410.68 respectively before ledger-specific rounding. Reproduce the actual contract and servicing convention before asserting cents owed. [S11]

For loan-period records, with annual rates expressed as decimals:

$$
b_{ij}=10{,}000\left(r_{ij}^{\mathrm{posted}}-r_{ij}^{\mathrm{due}}\right)
$$

$$
\Delta I_{\mathrm{rate}}=\sum_{i,j} P_{ij}\frac{b_{ij}}{10{,}000}\frac{d_{ij}}{Y_{ij}},
\qquad
E=\sum_{i,j}P_{ij}\frac{d_{ij}}{Y_{ij}},
\qquad
\bar b=10{,}000\frac{\Delta I_{\mathrm{rate}}}{E}.
$$

Here P is eligible principal, d is covered days, Y is the applicable day-count divisor, and E is principal-year exposure. Positive b means a rate above the properly applicable rate. Split intervals when principal, eligibility or rate changes. Report overcharge and undercharge exposures separately as well as any net figure; an aggregate net should not hide affected borrowers.

This calculation holds the principal path constant to isolate the rate effect. A full correction must replay payment allocation, applicable subsidies, interest buckets, permissible capitalization, effective dates, rounding and later credits. Accrued balance, cash collected and expected lifetime payment loss are different measures. Income-driven payments or eventual forgiveness can prevent an accrual difference from becoming an equal cash loss.

## 4. Timing, reporting and enforceability

Aidvantage's indexed public notice gives December 2, 2026 as the revised mailed-payment routing date, replacing November 12: a twenty-calendar-day revision. The live text extraction returned navigation only, so this checkpoint preserves the indexed-source limitation. The public instruction establishes neither the actual lockbox transition nor twenty days of additional interest. [S13]

MOHELA's separate notice promises six months of forwarding for payments sent to the old address and posting effective the date received. That supplies an additional operational test. It is MOHELA's representation and cannot be imputed to Aidvantage. [S10]

A delayed principal reduction Q at annual rate r has a simple direct timing effect of Q times r times d/Y. Q is the principal reduction actually deferred, not necessarily the entire payment or loan balance. Record initiation, receipt, posting and effective credit separately.

Credit-score points cannot be converted directly into interest-rate basis points. A refinancing effect requires comparable dated offers or a documented pricing rule, with the same term, amount, fees and borrower characteristics. A present-value loss divided by principal is a value percentage; converting it to an annual rate equivalent requires a stated cash-flow sensitivity.

A proposed immunity expansion can be modeled through reduced expected recovery, conditional on a valid underlying claim and the proposed rule taking effect. Good's unsuccessful petition supplies no realized immunity gain to book. Neither gross harm and foregone recovery nor overlapping rate and timing effects should be added without a counterfactual reconciliation.

## 5. Portfolio accountability questions

This record creates four concrete tests:

1. **Entitlement and implementation:** reconcile dated ED instructions, eligible principal-days, correct and posted rates, exceptions, and completed credits.
2. **Operational causation:** reconcile servicer receipt and effective-credit records, routing exceptions, inaccurate furnishing, corrective submissions and repair timing.
3. **Institutional accountability:** compare each state's advocated protection with its actual oversight and remedial performance. A brief documents advocacy; an announcement documents a representation; performance requires evidence.
4. **Financial incidence and disclosure:** identify the actual lender, servicer, contractual fee recipient, guarantor, security, pledged cash flow, representation and liability bearer before assigning a financial benefit or investor loss.

Federal Direct Loan interest, servicer compensation and private-refinance or SLABS cash flows must be traced as different objects. The annualized borrower discrepancy does not establish a facility spread, Treasury-yield movement or securities loss.

For the Rule 10b-5(b) lane, identify an actual statement and the facts making it misleading; Macquarie rejects treating a pure omission as sufficient under that subsection. Other legal elements and any actual transaction require separate proof. [S14] No claim, referral or trade is initiated by this research entry.

**Current monetary findings:** observed borrower rate shortfall, actual overaccrual, cash overcollection, completed restitution, affected cohort size, security-level loss, and Powell-attributable loss all remain null. The published 25/75/100-bp arithmetic and coalition intersection are reproducible. No account sample has been audited here.

## Sources and provenance

All source-byte SHA-256 fields are null because original documents were not downloaded as byte-preserved snapshots. The accompanying SHA-256 file fingerprints the authored memo and JSON only; it does not authenticate the linked sources.

| ID | Primary source and locator | Relevant dates |
| --- | --- | --- |
| S1 | [Supreme Court docket 24-992](https://www.supremecourt.gov/docket/docketfiles/html/public/24-992.html) | Kansas amicus filed 2025-04-17; cert denied 2026-03-23 |
| S2 | [Kansas-led Good amicus](https://www.supremecourt.gov/DocketPDF/24/24-992/355924/20250417160017276_24-992_Amicus%20Brief.pdf), cover; printed pp. 10, 16–23 | Filed 2025-04-17 |
| S3 | [Kansas SAVE, ECF 68](https://ecf.ksd.uscourts.gov/cgi-bin/show_public_doc?2024cv1057-68=), printed pp. 37–42, 46 | Decided 2024-06-07 |
| S4 | [Kansas/Alaska SAVE, ECF 113](https://ecf.ksd.uscourts.gov/cgi-bin/show_public_doc?2024cv1057-113=), printed pp. 2–5 | Decided 2025-02-13 |
| S5 | [Good, Tenth Circuit 22-3286](https://www.ca10.uscourts.gov/sites/ca10/files/opinions/010111143328.pdf), printed pp. 2–4, 28–31, 76–82 | Decided 2024-11-12 |
| S6 | [Galette, Supreme Court 24-1021](https://www.supremecourt.gov/opinions/25pdf/24-1021_p860.pdf), opinion pp. 10–13, 22–23 | Decided 2026-03-04 |
| S7 | [ED interest-reduction announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-announces-student-loan-interest-rate-reduction) | Published 2026-06-18; benefit begins 2026-07-01 |
| S8 | [ED enrollment extension](https://www.ed.gov/about/news/press-release/us-department-of-education-extends-enrollment-period-student-loan-interest-rate-reduction) | Published 2026-09-29; enroll by 2026-12-31; benefit ends 2028-06-30 |
| S9 | [South Carolina AG consumer alert](https://www.scag.gov/about-the-office/news/consumer-alert-act-now-to-lower-your-student-loan-interest-rate-deadline-is-december-31-2026/) | Publication date not independently recovered in this checkpoint |
| S10 | [MOHELA auto-pay terms](https://mohela.studentaid.gov/DL/resourceCenter/AutoPayInterestRateReduction.aspx) | Publication/update date unrecovered |
| S11 | [MOHELA interest explanation](https://mohela.studentaid.gov/DL/resourceCenter/StudentLoanInterest.aspx), daily-interest formula | Publication/update date unrecovered |
| S12 | [Joy, E.D. Mo. 4:23-cv-01590, ECF 73](https://docs.justia.com/cases/federal/district-courts/missouri/moedce/4%3A2023cv01590/208239/73), pp. 4, 13–18; court opinion reproduced by Justia | Decided 2026-09-29 |
| S13 | [Aidvantage public notices](https://aidvantage.studentaid.gov/notices), indexed Payment Address Update | Revised effective date 2026-12-02; prior stated date 2026-11-12; publication date unrecovered |
| S14 | [Macquarie v. Moab, Supreme Court opinion](https://www.law.cornell.edu/supremecourt/text/22-1165), Part II; opinion reproduced by Cornell | Decided 2024-04-12 |

Sources reviewed during this checkpoint on December 8, 2026 in America/Chicago (December 9 UTC). Historical dates describe the sources and events; the new synthesis is recorded contemporaneously.

