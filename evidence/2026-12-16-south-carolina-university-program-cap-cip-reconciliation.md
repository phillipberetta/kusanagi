# South Carolina — published institutional program caps and CIP reconciliation

Reviewed 2026-12-16; parent b6e9348bd32b3d5f89baa1b73940d996b9ea071b. Historical public-page recovery, not a newly dated adoption of the policy. Extends [parallel professional-degree litigation](2026-12-14-professional-degree-parallel-dec18-calendar.md) and [COD reporting clock](2026-12-16-cod-disbursement-reporting-clock-discrepancy.md). No earlier record overwritten.

## Primary institutional representation versus federal classification

[University of South Carolina financial aid OBBBA FAQ](https://www.sc.edu/about/offices_and_divisions/financial_aid/loans/obbba/index.php), heading “What are institutionally determined loan limits?”: the university states that, pending court decisions, the annual limit remains $20,500 for six named programs. Preserve original printed six-digit strings, including the physical therapy discrepancy. Publication, policy approval, effective adoption and first availability dates unknown; page refers to June 24, 2026 court order. This is evidence of a publicly represented institutional cap, not proof of individual notice, uniform application or actual origination.

| Program (USC) | Original USC CIP string | Federal interim comparator (credential required) |
|---|---|---|
| Athletic Training | 510913 | 51.0913 MSAT/MAT |
| Physical Therapy | 513208 | 51.2308 PT/DPT (inferred intended comparator, not a verified USC record correction) |
| Speech-Language Pathology | 510203 | 51.0203 SLP |
| Physician Assistant Studies | 510912 | 51.0912 MSPA/PA |
| Critical Incident Management & PC in AT | 510913 | 51.0913 MSAT/MAT; credential unknown |
| Master’s Entry to Practice Nursing | 513801 | 51.3801 MSN; same four-digit group if same credential |

[FSA GENERAL-26-42](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-29/update-list-professional-degree-programs-due-court-order-updated-oct-30-2026), published June 29, updated July 10 and October 30, table of interim professional programs and Institutional Reporting Guidance: federal designation is conditional on CIP and credential; ED allows consideration of graduate-level institutional caps while litigation is pending. [NCES CIP 2020](https://nces.ed.gov/ipeds/cipCode/cipdetail.aspx?cipid=91141&y=56), detail for 51.2308, independently confirms Physical Therapy/Therapist and DPT example. USC's printed 513208 differs; actual USC assigned CIP and COD records not recovered. No silent repair; the inference is only the intended comparator. Six program names are not six unique CIPs and do not identify student counts.

[RISE final rule](https://www.federalregister.gov/d/2026-08556), 91 FR 23768, published May 1, effective July 1, 34 CFR 685.203(m)(2)(i)-(iv), printed p. 23885: consistent application, decision documentation and retention, clear program and rationale information including catalog/web/award notices, and advance student notification. A public FAQ alone cannot establish these gates. No finding of violation from a missing record. Federal $50,000 professional annual ceiling minus represented $20,500 cap = $29,500 nominal annual difference before other constraints; not denial, entitlement to the difference, loss, private loan demand or facility exposure. $200,000 aggregate is not a PLUS limit. Prior-loan and same-program interim exceptions separately tested.

## Published arithmetic diagnostic

USC FAQ heading “What if I'm enrolled less than full-time?” gives 12/18 credits, rounded 67%, $20,500 initial limit, $13,735 annual reduced limit, $6,868 each of two terms. [FSA 2026–27 Handbook Vol 8 Ch 4](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8/ch4-annual-aggregate-and-lifetime-loan-limits), Schedule of Reductions example 1 independently corroborates the annual computation. [FSA July 2026 FAQ](https://fsapartners.ed.gov/sites/default/files/2026-08/FAQReducingAnnualLoanLimitsLessthanFullTimeEnrollment.pdf), p. 6 Q11–13 (page image inspected), confirms percentage and dollar rounding and eligibility measurement/recalculation at disbursement. Final rule preamble at 23829 requires total disbursed not exceed reduced annual limit. Two displayed rounded installments total $13,736, one dollar above the displayed annual limit. A purely arithmetic reconciled pair is $6,868 and $6,867; actual payment or required installment order unknown. No claim the example was implemented or that a borrower received an excess dollar. At 67%, counterfactual federal professional maximum before other limits is $33,500, difference $19,765; not an observed award.

```js
const pct=Math.round(12/18*100), annual=20500*pct/100;
const checks=[50000-20500===29500,pct===67,annual===13735,
6868*2-annual===1,6868+6867===annual,50000*pct/100-annual===19765];
if(!checks.every(Boolean))throw Error("arithmetic");
```
Six assertions executed. No executable changes.

## Related public guidance and performance gates

[South Carolina CHE Paying for College](https://www.che.sc.gov/node/12), FAFSA and Student Loans headings, retrieved Dec 16: still uses Expected Family Contribution and lists a graduate PLUS application without describing the July 2026 exception. The same page links newer FAFSA resources and separately describes PAL private loans. [FSA GEN-23-11](https://fsapartners.ed.gov/knowledge-center/library/dear-colleague-letters/2023-08-04/fafsa-simplification-act-changes-implementation-2024-25), August 4, 2023, transition section, dates replacement of EFC by SAI to award year 2024–25. [FSA Handbook Vol 8 Ch 1](https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol8/ch1-student-and-parent-eligibility-direct-loans), Graduate or Professional Direct PLUS Loans, confirms interim exception. CHE page publication and update history unknown. These are public-information gaps, not evidence of unlawful award calculation. USC's separate FAQ contains the legacy exception and directs students to payment plans or private education loans; no evidence of a PAL referral, application, contract, takeup or funding.

HPK–GER/HM87/JM76, rights-first Delta Bingo and Round 7: separate legal designation, local cap decision, notice, current CIP/credential and enrollment, aggregate/COA/OFA test, actual COD grade-level/award amount, disbursement, servicing and correction. GH83/Î_N does not impute interest or capitalization from the nominal gap; θ uncertainty, γ operational allocation and rights remain separate. No ownership, security/CUSIP, actual private origination, liability or injury assigned. Next gate: USC dated program-cap decision, rationale and advance notices, official CIP/credential master, applicable court posture, COD/NSLDS grade-level and origination/disbursement totals, institutional ledgers and corrections; institutional financial aid, CHE and ED/FSA oversight distinct. No external contact.

## Coverage

README, major-answers protocol and correction ledger, evidence inventory, recent eight commits, prior term-premium and holiday records and both spot files reviewed. Indexed Supreme Court, Havens (Nov 18 opinion in GovInfo), Missouri, DOJ/SG, agency, issuer/SEC, advocacy and six-state searches did not establish additional urgent operative change. Not complete docket/issuer or state coverage. ED OIG Dec 15 report body still inaccessible. [FRED](https://fred.stlouisfed.org/series/DGS10) and [H.15](https://www.federalreserve.gov/releases/h15/) still display Dec 14 4.86%, published Dec 15. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) and daily XLS attempted separately; numerical vintage remains null. [SF Fed CR model](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/) Dec 16 update separately displays Dec 15 premium 1.24%, CSV inaccessible; not ACM and not independently replicated. No spot or independent task changes. Source-byte hashes not recovered.
